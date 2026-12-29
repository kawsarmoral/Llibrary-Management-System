/* LibraryOS Advanced Features — browser-only, no external database */
(() => {
  const money = n => "৳" + Number(n || 0).toLocaleString("en-BD");
  const todayISO = () => new Date().toISOString().slice(0,10);
  const getPrefs = () => {
    try { return JSON.parse(localStorage.getItem("libraryos-prefs-v1")) || {name:"LibraryOS",dailyFine:5,loanPeriod:14}; }
    catch { return {name:"LibraryOS",dailyFine:5,loanPeriod:14}; }
  };
  let prefs = getPrefs();
  if (!Array.isArray(db.reservations)) db.reservations = [];
  if (!Array.isArray(db.audit)) db.audit = [];
  const oldSave = window.save;
  function logAction(action, detail) {
    db.audit.unshift({id:Date.now()+Math.random(),date:new Date().toISOString(),action,detail});
    db.audit = db.audit.slice(0,100);
  }
  window.save = function() { oldSave(); renderAdvanced(); };
  const nav = document.querySelector(".nav");
  const labels = {reservations:"Reservations",fines:"Fines & dues",settings:"Settings & backup"};
  window.navigate = function(view) {
    document.querySelectorAll(".view").forEach(v=>v.classList.toggle("active",v.id==="view-"+view));
    document.querySelectorAll(".nav-link").forEach(n=>n.classList.toggle("active",n.dataset.view===view));
    document.querySelector("#crumb").textContent = ({dashboard:"Overview",books:"Book collection",members:"Members",circulation:"Issue & return",reports:"Reports",...labels})[view] || view;
    document.querySelector("#sidebar").classList.remove("open");
    if (view==="reservations"||view==="fines"||view==="settings") renderAdvanced();
  };
  function addNavHandlers() {
    document.querySelector("#newReservation").addEventListener("click", createReservation);
    document.querySelector("#reservationFilter").addEventListener("change", renderReservations);
    document.querySelector("#backupJson").addEventListener("click", backup);
    document.querySelector("#restoreJson").addEventListener("change", restore);
    document.querySelector("#preferencesForm").addEventListener("submit", savePreferences);
    document.querySelector("#resetDemo").addEventListener("click", resetDemo);
    document.querySelector("#exportFines").addEventListener("click", exportFines);
    document.querySelector("#printReport").addEventListener("click", printSummary);
    document.querySelector("#printPage").addEventListener("click",()=>window.print());
    document.querySelector("#themeToggle").addEventListener("click",toggleTheme);
    document.querySelector("#notificationButton").addEventListener("click",showNotifications);
  }
  function createReservation() {
    if (!db.members.length) return showToast("Add a member before creating a reservation.");
    if (!db.books.length) return showToast("Add a book before creating a reservation.");
    const bookId = prompt("Enter the book ID to reserve:\n"+db.books.map(b=>`${b.id}: ${b.title}`).join("\n"));
    if (bookId===null) return;
    const b = book(Number(bookId)); if(!b) return showToast("Book ID not found.");
    const memberId = prompt("Enter the member ID:\n"+db.members.map(m=>`${m.id}: ${m.name}`).join("\n"));
    if (memberId===null) return;
    const m = member(Number(memberId)); if(!m) return showToast("Member ID not found.");
    if(db.reservations.some(r=>r.bookId===b.id&&r.memberId===m.id&&["waiting","ready"].includes(r.status))) return showToast("This member already has an active reservation.");
    const status = b.available>0 ? "ready" : "waiting";
    db.reservations.unshift({id:Date.now(),bookId:b.id,memberId:m.id,requested:todayISO(),status});
    logAction("Reservation created",`${m.name} — ${b.title}`);
    save(); showToast(status==="ready"?"Reservation ready for pickup.":"Added to waiting list.");
  }
  function renderReservations() {
    const filter=document.querySelector("#reservationFilter").value;
    const list=db.reservations.filter(r=>filter==="all"||r.status===filter);
    document.querySelector("#reservationTotal").textContent=db.reservations.filter(r=>["waiting","ready"].includes(r.status)).length;
    document.querySelector("#reservationReady").textContent=db.reservations.filter(r=>r.status==="ready").length;
    document.querySelector("#reservationWaiting").textContent=db.reservations.filter(r=>r.status==="waiting").length;
    document.querySelector("#reservationsTable").innerHTML=list.map(r=>`<tr><td>${esc(book(r.bookId)?.title||"Deleted book")}</td><td>${esc(member(r.memberId)?.name||"Deleted member")}</td><td>${fmt(r.requested)}</td><td><span class="status ${r.status==="ready"?"available":r.status==="waiting"?"issued":r.status==="fulfilled"?"returned":"overdue"}">${r.status}</span></td><td>${r.status==="ready"?`<button class="action-btn" data-res-fulfil="${r.id}">Issue book</button>`:""}${["waiting","ready"].includes(r.status)?`<button class="action-btn danger" data-res-cancel="${r.id}">Cancel</button>`:"—"}</td></tr>`).join("")||`<tr><td colspan="5"><div class="empty-state"><b>No reservations found</b>Create a reservation to start a waitlist.</div></td></tr>`;
  }
  function fineRows() {
    return db.transactions.filter(t=>(t.status==="issued"&&new Date(t.due+"T23:59:59")<new Date())||Number(t.fineAmount)>0).map(t=>{
      const days=Number(t.fineDays)||Math.max(1,Math.floor((Date.now()-new Date(t.due+"T23:59:59"))/86400000)+1);
      const paid=!!t.finePaid;
      const amount=Number(t.fineAmount)||days*Number(prefs.dailyFine||0);
      return {t,days,amount,paid};
    });
  }
  function renderFines() {
    const rows=fineRows(),outstanding=rows.filter(x=>!x.paid).reduce((a,x)=>a+x.amount,0),paid=rows.filter(x=>x.paid).reduce((a,x)=>a+x.amount,0);
    document.querySelector("#fineOutstanding").textContent=money(outstanding);
    document.querySelector("#finePaid").textContent=money(paid);
    document.querySelector("#fineOverdue").textContent=rows.length;
    document.querySelector("#fineRateLabel").textContent=money(prefs.dailyFine)+" / day";
    document.querySelector("#finesTable").innerHTML=rows.map(({t,days,amount,paid})=>`<tr><td>${esc(member(t.memberId)?.name||"Deleted member")}</td><td>${esc(book(t.bookId)?.title||"Deleted book")}</td><td>${days}</td><td><b>${money(amount)}</b></td><td><span class="status ${paid?"returned":"overdue"}">${paid?"Paid":"Unpaid"}</span></td><td>${paid?"—":`<button class="action-btn" data-pay-fine="${t.id}">Mark paid</button>`}</td></tr>`).join("")||`<tr><td colspan="6"><div class="empty-state"><b>No overdue fines</b>Great! All current loans are within their due dates.</div></td></tr>`;
  }
  function renderAdvanced(){
    renderReservations();renderFines();
    const audit=document.querySelector("#auditLog");
    audit.innerHTML=(db.audit||[]).slice(0,8).map(a=>`<div class="audit-item"><span class="audit-dot"></span><div><b>${esc(a.action)}</b><small>${esc(a.detail)} · ${new Date(a.date).toLocaleString()}</small></div></div>`).join("")||'<div class="empty-state">No changes recorded yet.</div>';
  }
  function savePreferences(e) {
    e.preventDefault();
    prefs={name:document.querySelector("#libraryName").value.trim()||"LibraryOS",dailyFine:Math.max(0,Number(document.querySelector("#dailyFine").value)||0),loanPeriod:Math.min(365,Math.max(1,Number(document.querySelector("#loanPeriod").value)||14))};
    localStorage.setItem("libraryos-prefs-v1",JSON.stringify(prefs));document.title=prefs.name+" — Library Management System";
    logAction("Preferences updated","Library settings changed");save();showToast("Preferences saved.");
  }
  function backup() {
    const payload={app:"LibraryOS",version:2,exportedAt:new Date().toISOString(),preferences:prefs,data:db};
    const blob=new Blob([JSON.stringify(payload,null,2)],{type:"application/json"});
    const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="libraryos-backup-"+todayISO()+".json";a.click();URL.revokeObjectURL(a.href);
    document.querySelector("#backupNote").textContent="Last backup downloaded: "+new Date().toLocaleString();showToast("Full backup downloaded.");
  }
  function restore(e) {
    const file=e.target.files[0];if(!file)return;
    const reader=new FileReader();
    reader.onload=()=>{
      try {
        const parsed=JSON.parse(reader.result), incoming=parsed.data||parsed;
        if(!incoming||!Array.isArray(incoming.books)||!Array.isArray(incoming.members)||!Array.isArray(incoming.transactions)) throw new Error("Invalid backup structure");
        if(!confirm("Restore this backup? Current browser data will be replaced."))return;
        db={...incoming,reservations:Array.isArray(incoming.reservations)?incoming.reservations:[],audit:Array.isArray(incoming.audit)?incoming.audit:[]};
        if(parsed.preferences){prefs=parsed.preferences;localStorage.setItem("libraryos-prefs-v1",JSON.stringify(prefs));}
        save();showToast("Backup restored successfully.");
      } catch(err){showToast("Could not restore: invalid JSON backup.");}
      finally{e.target.value="";}
    };reader.readAsText(file);
  }
  function resetDemo(){if(!confirm("Replace all current records with the original sample data? Download a backup first if needed."))return;localStorage.removeItem("libraryos-demo-v1");localStorage.removeItem("libraryos-prefs-v1");location.reload();}
  function csvDownload(name,rows){const csv=rows.map(row=>row.map(v=>'"'+String(v??"").replace(/"/g,'""')+'"').join(",")).join("\n");const a=document.createElement("a");a.href=URL.createObjectURL(new Blob(["\ufeff"+csv],{type:"text/csv;charset=utf-8"}));a.download=name;a.click();URL.revokeObjectURL(a.href);}
  function exportFines(){const rows=[["Member","Book","Days late","Fine","Paid"],...fineRows().map(x=>[member(x.t.memberId)?.name,book(x.t.bookId)?.title,x.days,x.amount,x.paid?"Yes":"No"])];csvDownload("library-fines.csv",rows);showToast("Fine report exported.");}
  function printSummary(){navigate("reports");setTimeout(()=>window.print(),100);}
  function toggleTheme(){document.body.classList.toggle("dark-mode");const on=document.body.classList.contains("dark-mode");localStorage.setItem("libraryos-theme",on?"dark":"light");document.querySelector("#themeToggle").textContent=on?"☀":"☾";}
  function showNotifications(){const late=db.transactions.filter(t=>t.status==="issued"&&new Date(t.due+"T23:59:59")<new Date());const soon=db.transactions.filter(t=>t.status==="issued"&&t.due>=todayISO()&&((new Date(t.due)-new Date(todayISO()))/86400000)<=3);const msg=[`${late.length} overdue loan(s)`,`${soon.length} loan(s) due within 3 days`,`${db.reservations.filter(r=>r.status==="ready").length} reservation(s) ready for pickup`].join("\n");alert("Library notifications\n\n"+msg);}
  document.addEventListener("click",e=>{
    const fulfil=e.target.closest("[data-res-fulfil]");
    if(fulfil){const r=db.reservations.find(x=>x.id===Number(fulfil.dataset.resFulfil));if(!r)return;const b=book(r.bookId);if(!b||!b.available)return showToast("No available copy right now.");b.available--;db.transactions.unshift({id:Date.now(),bookId:b.id,memberId:r.memberId,issue:todayISO(),due:new Date(Date.now()+prefs.loanPeriod*86400000).toISOString().slice(0,10),status:"issued"});r.status="fulfilled";logAction("Reservation fulfilled",`${member(r.memberId)?.name} — ${b.title}`);save();showToast("Reserved book issued.");}
    const cancel=e.target.closest("[data-res-cancel]");
    if(cancel){const r=db.reservations.find(x=>x.id===Number(cancel.dataset.resCancel));if(r){r.status="cancelled";logAction("Reservation cancelled",book(r.bookId)?.title||"Book");save();showToast("Reservation cancelled.");}}
    const pay=e.target.closest("[data-pay-fine]");
    if(pay){const t=db.transactions.find(x=>x.id===Number(pay.dataset.payFine));if(t){t.finePaid=true;t.fineAmount=Number(t.fineAmount)||fineRows().find(x=>x.t.id===t.id)?.amount||0;logAction("Fine marked paid",`${member(t.memberId)?.name||"Member"} — ${book(t.bookId)?.title||"Book"}`);save();showToast("Fine payment recorded.");}}
    const returned=e.target.closest("[data-return]");
    if(returned){const t=db.transactions.find(x=>x.id===Number(returned.dataset.return));if(t&&t.status==="returned"&&new Date(t.due+"T23:59:59")<new Date()&&!t.fineAmount){const days=Math.max(1,Math.floor((Date.now()-new Date(t.due+"T23:59:59"))/86400000)+1);t.fineDays=days;t.fineAmount=days*Number(prefs.dailyFine||0);logAction("Overdue book returned",`${book(t.bookId)?.title||"Book"} · Fine ${money(t.fineAmount)}`);save();showToast("Return recorded with overdue fine.");}}
  });
  function boot(){prefs=getPrefs();document.querySelector("#libraryName").value=prefs.name;document.querySelector("#dailyFine").value=prefs.dailyFine;document.querySelector("#loanPeriod").value=prefs.loanPeriod;document.title=prefs.name+" — Library Management System";if(localStorage.getItem("libraryos-theme")==="dark"){document.body.classList.add("dark-mode");document.querySelector("#themeToggle").textContent="☀";}addNavHandlers();renderAdvanced();}
  boot();
})();