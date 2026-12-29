// LibraryOS demonstration login for static GitHub Pages hosting.
// This is client-side validation only, not secure production authentication.
(() => {
  const USERNAME = "admin";
  const PASSWORD = "Admin@2026";
  const form = document.getElementById("loginForm");
  if (form) {
    if (sessionStorage.getItem("libraryos_admin_auth") === "true") {
      window.location.replace("index.html");
      return;
    }
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const username = document.getElementById("username").value.trim();
      const password = document.getElementById("password").value;
      const error = document.getElementById("loginError");
      if (username === USERNAME && password === PASSWORD) {
        sessionStorage.setItem("libraryos_admin_auth", "true");
        window.location.href = "index.html";
      } else {
        error.style.display = "block";
        document.getElementById("password").focus();
      }
    });
  }
  const logout = document.getElementById("logoutButton");
  if (logout) logout.addEventListener("click", () => {
    sessionStorage.removeItem("libraryos_admin_auth");
    window.location.replace("login.html");
  });
})();
