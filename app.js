const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
const STORE = "libraryos-demo-v1";
const seed = {
 books:[
  {id:1,title:"The Psychology of Money",author:"Morgan Housel",isbn:"978-0857197689",category:"Business",total:8,available:5},
  {id:2,title:"Atomic Habits",author:"James Clear",isbn:"978-0735211292",category:"Self Growth",total:10,available:7},
  {id:3,title:"Sapiens",author:"Yuval Noah Harari",isbn:"978-0062316097",category:"History",total:6,available:4},
  {id:4,title:"The Alchemist",author:"Paulo Coelho",isbn:"978-0061122415",category:"Fiction",total:7,available:5},
  {id:5,title:"Clean Code",author:"Robert C. Martin",isbn:"978-0132350884",category:"Technology",total:4,available:2},
  {id:6,title:"A Brief History of Time",author:"Stephen Hawking",isbn:"978-0553380163",category:"Science",total:5,available:5},
  {id:7,title:"Deep Work",author:"Cal Newport",isbn:"978-1455586691",category:"Self Growth",total:6,available:5}
 ],
 members:[
  {id:1,name:"Aarav Sharma",email:"aarav.sharma@email.com",phone:"+880 1712-345678",joined:"2026-01-12"},
  {id:2,name:"Nusrat Jahan",email:"nusrat.j@email.com",phone:"+880 1812-456789",joined:"2026-02-03"},
  {id:3,name:"Tanvir Ahmed",email:"tanvir.a@email.com",phone:"+880 1912-567890",joined:"2026-02-18"},
  {id:4,name:"Maliha Rahman",email:"maliha.r@email.com",phone:"+880 1612-678901",joined:"2026-03-04"}
 ],
 transactions:[
  {id:1,bookId:1,memberId:1,issue:"2026-12-20",due:"2026-12-30",status:"issued"},
  {id:2,bookId:2,memberId:2,issue:"2026-12-12",due:"2026-12-22",status:"issued"},
  {id:3,bookId:3,memberId:3,issue:"2026-12-15",due:"2026-12-25",status:"returned"},
  {id:4,bookId:5,memberId:4,issue:"2026-12-23",due:"2027-01-02",status:"issued"}
 ]
};
let db = load();
let modalMode = "";
let toastTimer;
function load(){try{return JSON.parse(localStorage.getItem(STORE))||structuredClone(seed)}catch{return structuredClone(seed)}}
function save(){localStorage.setItem(STORE,JSON.stringify(db));renderAll()}
function esc(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function book(id){return db.books.find(x=>x.id===id)}
function member(id){return db.members.find(x=>x.id===id)}
function fmt(d){return new Date(d+"T00:00:00").toLocaleDateString("en-GB",{day:"2-digit",month:"short",year:"numeric"})}
function overdue(t){return t.status==="issued" && new Date(t.due+"T23:59:59")<new Date()}
function initials(name){return name.split(/\s+/).slice(0,2).map(x=>x[0]).join("").toUpperCase()}
function showToast(msg){const el=$("#toast");el.textContent=msg;el.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),2500)}
function statusTag(t){return overdue(t)?'<span class="status overdue">Overdue</span>':`<span class="status ${t.status}">${t.status==="issued"?"Issued":"Returned"}</span>`}
function empty(cols,msg="Nothing here yet"){return `<tr><td colspan="${cols}"><div class="empty-state"><b>${msg}</b>Try adding a record to get started.</div></td></tr>`}
function renderDashboard(){
 const issued=db.transactions.filter(t=>t.status==="issued"), late=issued.filter(overdue);
 $("#statBooks").textContent=db.books.reduce((a,b)=>a+b.total,0);
 $("#statMembers").textContent=db.members.length;$("#statIssued").textContent=issued.length;$("#statOverdue").textContent=late.length;
 $("#recentActivity").innerHTML=[...db.transactions].sort((a,b)=>b.id-a.id).slice(0,4).map(t=>`<div class="activity-item"><div class="activity-symbol">${t.status==="returned"?"✓":"⇄"}</div><div class="activity-copy"><b>${esc(book(t.bookId)?.title||"Deleted book")}</b><small>${esc(member(t.memberId)?.name||"Deleted member")} · ${t.status==="returned"?"Book returned":"Book issued"}</small></div><span class="activity-time">${fmt(t.issue)}</span></div>`).join("")||'<div class="empty-state">No recent activity yet.</div>';
 const cats={};db.books.forEach(b=>cats[b.category]=(cats[b.category]||0)+b.total);const max=Math.max(1,...Object.values(cats));
 $("#categoryOverview").innerHTML=Object.entries(cats).sort((a,b)=>b[1]-a[1]).slice(0,5).map(([c,n])=>`<div class="cat-row"><span>${esc(c)}</span><div class="bar-track"><div class="bar-fill" style="width:${n/max*100}%"></div></div><b class="cat-count">${n}</b></div>`).join("")||'<div class="empty-state">Add books to see categories.</div>';
 $("#popularBooks").innerHTML=db.books.slice(0,5).map(b=>`<tr><td>${bookCell(b)}</td><td>${esc(b.author)}</td><td>${esc(b.category)}</td><td>${b.available} / ${b.total}</td><td><span class="status ${b.available?"available":"issued"}">${b.available?"Available":"All issued"}</span></td></tr>`).join("")||empty(5);
}
function bookCell(b){return `<div class="book-cell"><div class="book-cover">${esc(b.title.slice(0,1).toUpperCase())}</div><div><b>${esc(b.title)}</b><small>ISBN ${esc(b.isbn)}</small></div></div>`}
function renderBooks(){
 const q=($("#bookSearch")?.value||"").toLowerCase(),f=$("#bookFilter")?.value||"all";
 const cats=[...new Set(db.books.map(b=>b.category))];$("#bookFilter").innerHTML='<option value="all">All categories</option>'+cats.map(c=>`<option ${c===f?"selected":""}>${esc(c)}</option>`).join("");
 const arr=db.books.filter(b=>(f==="all"||b.category===f)&&[b.title,b.author,b.isbn].some(x=>x.toLowerCase().includes(q)));
 $("#bookCount").textContent=`${arr.length} titles`;
 $("#booksTable").innerHTML=arr.map(b=>`<tr><td>${bookCell(b)}</td><td>${esc(b.author)}</td><td>${esc(b.category)}</td><td>${b.available} available <small style="color:#a0aaa4">/ ${b.total} total</small></td><td><span class="status ${b.available?"available":"issued"}">${b.available?"Available":"All issued"}</span></td><td><button class="action-btn" data-edit-book="${b.id}">Edit</button><button class="action-btn danger" data-delete-book="${b.id}">Delete</button></td></tr>`).join("")||empty(6,"No books found");
}
function renderMembers(){
 const q=($("#memberSearch")?.value||"").toLowerCase();const arr=db.members.filter(m=>[m.name,m.email,m.phone].some(x=>x.toLowerCase().includes(q)));
 $("#memberCount").textContent=`${arr.length} members`;
 $("#membersTable").innerHTML=arr.map(m=>`<tr><td><div class="member-cell"><span class="member-avatar">${initials(m.name)}</span><b>${esc(m.name)}</b></div></td><td>${esc(m.email)}</td><td>${esc(m.phone)}</td><td>${fmt(m.joined)}</td><td>${db.transactions.filter(t=>t.memberId===m.id&&t.status==="issued").length}</td><td><button class="action-btn danger" data-delete-member="${m.id}">Remove</button></td></tr>`).join("")||empty(6,"No members found");
}
function renderCirculation(){
 const filter=$("#cirFilter")?.value||"all";const arr=[...db.transactions].filter(t=>filter==="all"||(filter==="overdue"?overdue(t):t.status===filter)).sort((a,b)=>b.id-a.id);
 $("#cirIssued").textContent=db.transactions.filter(t=>t.status==="issued").length;$("#cirReturned").textContent=db.transactions.filter(t=>t.status==="returned").length;$("#cirOverdue").textContent=db.transactions.filter(overdue).length;
 $("#circulationTable").innerHTML=arr.map(t=>`<tr><td>${esc(book(t.bookId)?.title||"Deleted book")}</td><td>${esc(member(t.memberId)?.name||"Deleted member")}</td><td>${fmt(t.issue)}</td><td>${fmt(t.due)}</td><td>${statusTag(t)}</td><td>${t.status==="issued"?`<button class="action-btn" data-return="${t.id}">Mark returned</button>`:"—"}</td></tr>`).join("")||empty(6,"No transactions found");
}
function renderReports(){
 const total=db.books.reduce((a,b)=>a+b.total,0),returned=db.transactions.filter(t=>t.status==="returned").length;
 $("#reportBooks").textContent=total;$("#reportMembers").textContent=db.members.length;$("#reportCirculation").textContent=db.transactions.length;$("#reportRate").textContent=(db.transactions.length?Math.round(returned/db.transactions.length*100):0)+"%";
 const cats={};db.books.forEach(b=>cats[b.category]=(cats[b.category]||0)+b.total);const max=Math.max(1,...Object.values(cats));
 $("#reportCategories").innerHTML=Object.entries(cats).map(([c,n])=>`<div class="report-bar-row"><span>${esc(c)}</span><div class="bar-track"><div class="bar-fill" style="width:${n/max*100}%"></div></div><b>${n}</b></div>`).join("")||'<div class="empty-state">No catalogue data.</div>';
 $("#snapshot").innerHTML=[["Total book copies",total],["Available copies",db.books.reduce((a,b)=>a+b.available,0)],["Currently borrowed",db.transactions.filter(t=>t.status==="issued").length],["Overdue returns",db.transactions.filter(overdue).length],["Registered members",db.members.length]].map(([a,b])=>`<div class="snapshot-row"><span>${a}</span><b>${b}</b></div>`).join("");
}
function renderAll(){renderDashboard();renderBooks();renderMembers();renderCirculation();renderReports()}
function navigate(view){$$(".view").forEach(v=>v.classList.toggle("active",v.id==="view-"+view));$$(".nav-link").forEach(n=>n.classList.toggle("active",n.dataset.view===view));const labels={dashboard:"Overview",books:"Book collection",members:"Members",circulation:"Issue & return",reports:"Reports"};$("#crumb").textContent=labels[view];$("#sidebar").classList.remove("open");}
function field(label,name,placeholder="",type="text",full=false,options=null){return `<div class="field ${full?"full":""}"><label for="f-${name}">${label}</label>${options?`<select id="f-${name}" name="${name}" required>${options.map(x=>`<option value="${esc(x)}">${esc(x)}</option>`).join("")}</select>`:`<input id="f-${name}" name="${name}" type="${type}" placeholder="${esc(placeholder)}" required></div>`}`}
function openModal(mode,id=null){
 modalMode=mode;let title="",fields="";
 if(mode==="book"||mode==="edit-book"){const b=id?book(id):{};title=id?"Edit book":"Add new book";fields=field("BOOK TITLE","title","Enter book title","text",true)+field("AUTHOR","author","Author name")+field("ISBN","isbn","ISBN number")+field("CATEGORY","category","e.g. Fiction")+field("TOTAL COPIES","total","Number of copies","number")+field("AVAILABLE COPIES","available","Available copies","number");$("#modalForm").dataset.id=id||"";$("#saveModal").textContent=id?"Update book":"Add book";}
 if(mode==="member"){title="Add new member";fields=field("FULL NAME","name","Member name","text",true)+field("EMAIL ADDRESS","email","name@example.com","email")+field("PHONE NUMBER","phone","+880 1XXX-XXXXXX")+field("JOIN DATE","joined",new Date().toISOString().slice(0,10),"date");$("#saveModal").textContent="Add member";}
 if(mode==="issue"){title="Issue a book";const available=db.books.filter(b=>b.available>0);if(!available.length){showToast("No available books to issue.");return}if(!db.members.length){showToast("Add a member first.");return}fields=field("SELECT BOOK","bookId","", "text",true,available.map(b=>String(b.id)+" — "+b.title).map((v,i)=>String(available[i].id)))+field("SELECT MEMBER","memberId","","text",true,db.members.map(m=>String(m.id)+" — "+m.name).map((v,i)=>String(db.members[i].id)))+field("DUE DATE","due",new Date(Date.now()+14*86400000).toISOString().slice(0,10),"date",true);$("#saveModal").textContent="Issue book";}
 $("#modalTitle").textContent=title;$("#modalFields").innerHTML=fields;$("#modalBackdrop").classList.add("show");$("#modalBackdrop").setAttribute("aria-hidden","false");
 if(mode==="book"||mode==="edit-book"){const b=id?book(id):{total:1,available:1};Object.entries(b).forEach(([k,v])=>{const el=$("#f-"+k);if(el)el.value=v})}
 if(mode==="issue"){$("#f-bookId").innerHTML=db.books.filter(b=>b.available>0).map(b=>`<option value="${b.id}">${esc(b.title)} (${b.available} available)</option>`).join("");$("#f-memberId").innerHTML=db.members.map(m=>`<option value="${m.id}">${esc(m.name)}</option>`).join("");$("#f-due").value=new Date(Date.now()+14*86400000).toISOString().slice(0,10)}
}
function closeModal(){$("#modalBackdrop").classList.remove("show");$("#modalBackdrop").setAttribute("aria-hidden","true")}
$("#modalForm").addEventListener("submit",e=>{
 e.preventDefault();const data=Object.fromEntries(new FormData(e.currentTarget).entries());
 if(modalMode==="book"||modalMode==="edit-book"){const total=Number(data.total),available=Number(data.available);if(total<1||available<0||available>total){showToast("Check total and available copies.");return}const item={title:data.title.trim(),author:data.author.trim(),isbn:data.isbn.trim(),category:data.category.trim(),total,available};if(modalMode==="edit-book"){const old=book(Number(e.currentTarget.dataset.id));Object.assign(old,item)}else db.books.unshift({id:Date.now(),...item});}
 if(modalMode==="member"){db.members.unshift({id:Date.now(),...data})}
 if(modalMode==="issue"){const b=book(Number(data.bookId));if(!b||b.available<1){showToast("This book is not available.");return}b.available--;db.transactions.unshift({id:Date.now(),bookId:b.id,memberId:Number(data.memberId),issue:new Date().toISOString().slice(0,10),due:data.due,status:"issued"})}
 closeModal();save();showToast(modalMode==="issue"?"Book issued successfully.":"Record saved successfully.");
});
document.addEventListener("click",e=>{
 const nav=e.target.closest("[data-view]");if(nav){navigate(nav.dataset.view);return}
 const act=e.target.closest("[data-action]");if(act){const a=act.dataset.action;openModal(a==="add-book"?"book":a==="add-member"?"member":"issue");return}
 const eb=e.target.closest("[data-edit-book]");if(eb){openModal("edit-book",Number(eb.dataset.editBook));return}
 const dbtn=e.target.closest("[data-delete-book]");if(dbtn){const id=Number(dbtn.dataset.deleteBook);if(db.transactions.some(t=>t.bookId===id&&t.status==="issued")){showToast("Return issued copies before deleting.");return}if(confirm("Delete this book from the catalogue?")){db.books=db.books.filter(b=>b.id!==id);save();showToast("Book deleted.");}return}
 const dm=e.target.closest("[data-delete-member]");if(dm){const id=Number(dm.dataset.deleteMember);if(db.transactions.some(t=>t.memberId===id&&t.status==="issued")){showToast("This member has an active issue.");return}if(confirm("Remove this member?")){db.members=db.members.filter(m=>m.id!==id);save();showToast("Member removed.");}return}
 const ret=e.target.closest("[data-return]");if(ret){const t=db.transactions.find(x=>x.id===Number(ret.dataset.return));if(t&&t.status==="issued"){t.status="returned";const b=book(t.bookId);if(b)b.available=Math.min(b.total,b.available+1);save();showToast("Book marked as returned.");}return}
});
$("#bookSearch").addEventListener("input",renderBooks);$("#bookFilter").addEventListener("change",renderBooks);$("#memberSearch").addEventListener("input",renderMembers);$("#cirFilter").addEventListener("change",renderCirculation);
$("#closeModal").onclick=closeModal;$("#cancelModal").onclick=closeModal;$("#modalBackdrop").addEventListener("click",e=>{if(e.target===$("#modalBackdrop"))closeModal()});
$("#mobileMenu").onclick=()=>$("#sidebar").classList.toggle("open");
$("#exportCsv").onclick=()=>{const rows=[["Title","Author","ISBN","Category","Total copies","Available copies"],...db.books.map(b=>[b.title,b.author,b.isbn,b.category,b.total,b.available])];const csv=rows.map(r=>r.map(v=>'"'+String(v).replace(/"/g,'""')+'"').join(",")).join("\n");const a=document.createElement("a");a.href=URL.createObjectURL(new Blob(["\ufeff"+csv],{type:"text/csv;charset=utf-8"}));a.download="library-books-report.csv";a.click();URL.revokeObjectURL(a.href);showToast("CSV report exported.");};
$("#today").textContent=new Date().toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric",year:"numeric"});
renderAll();
