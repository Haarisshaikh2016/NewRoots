/* ============================================================
   NewRoots Authentication — FINAL VERSION
============================================================ */

/* ============================================================
   0) ADMIN INITIALISATION
============================================================ */
(function initAdmins() {
  let users = JSON.parse(localStorage.getItem("users") || "[]");

  const admins = [
    {
      name: "Miljan",
      surname: "Pupovac",
      email: "miljan@newroots.com",
      password: "password",
      preferred_language: "en",
      role: "admin",
      status: "Active"
    },
    {
      name: "Qaizar",
      surname: "Admin",
      email: "qaizar@newroots.com",
      password: "password",
      preferred_language: "en",
      role: "admin",
      status: "Active"
    },
    {
      name: "Fazal",
      surname: "Admin",
      email: "fazal@newroots.com",
      password: "password",
      preferred_language: "en",
      role: "admin",
      status: "Active"
    },
    {
      name: "Haaris",
      surname: "Shaikh",
      email: "haaris@newroots.com",
      password: "password",
      preferred_language: "en",
      role: "admin",
      status: "Active"
    }
  ];

  let changed = false;

  admins.forEach(adm => {
    if (!users.some(u => u.email === adm.email)) {
      users.push(adm);
      changed = true;
    }
  });

  if (changed) localStorage.setItem("users", JSON.stringify(users));
})();

/* ============================================================
   1) REGISTRATION
============================================================ */
window.submitForm = function () {
  const first = document.getElementById("reg_first")?.value.trim();
  const last = document.getElementById("reg_last")?.value.trim();
  const phone = document.getElementById("reg_phone")?.value.trim();
  const email = document.getElementById("reg_email")?.value.trim();
  const password = document.getElementById("reg_password")?.value.trim();
  const repPassword = document.getElementById("reg_password2")?.value.trim();
  const tos = document.getElementById("reg_tos")?.checked;

  if (!first || !last || !email || !password || !repPassword)
    return alert("Please fill in all required fields.");

  if (password !== repPassword)
    return alert("Passwords do not match.");

  if (!tos) return alert("Please accept the Terms.");

  let users = JSON.parse(localStorage.getItem("users") || "[]");

  if (users.some(u => u.email.toLowerCase() === email.toLowerCase()))
    return alert("Email already registered.");

  const pending = {
    name: first,
    surname: last,
    phone: phone || "",
    email,
    password,
    role: "user"
  };

  localStorage.setItem("pendingRegistration", JSON.stringify(pending));
  window.location.href = "verify.html";
};

/* ============================================================
   2) LOGIN
============================================================ */
window.loginForm = function () {
  const email = document.getElementById("loginEmail")?.value.trim();
  const password = document.getElementById("loginPassword")?.value.trim();

  let users = JSON.parse(localStorage.getItem("users") || "[]");
  let user = users.find(u => u.email.toLowerCase() === email.toLowerCase());

  if (!user) return alert("No account found.");
  if (user.password !== password) return alert("Wrong password.");

  localStorage.setItem("currentUser", user.email);
  localStorage.setItem("nr_isLoggedIn", "true");
  localStorage.setItem("nr_role", user.role);

  window.location.href = "index.html";
};

/* ============================================================
   3) LOGOUT
============================================================ */
window.nrWireLogoutButton = function () {
  const btn = document.getElementById("logoutBtn");
  if (!btn) return;

  btn.addEventListener("click", () => {
    localStorage.removeItem("currentUser");
    localStorage.setItem("nr_isLoggedIn", "false");
    localStorage.removeItem("nr_role");
    window.location.href = "login.html";
  });
};

/* ============================================================
   4) NAVIGATION & SUSPENSION LOGIC
============================================================ */

function updateNav() {
  const loggedIn = localStorage.getItem("nr_isLoggedIn") === "true";
  const currentUser = localStorage.getItem("currentUser");
  const role = localStorage.getItem("nr_role") || "guest";

  const PUBLIC_PAGES = ["index.html", "faq.html", "embassy.html"];

  const authRight = document.getElementById("authRight");
  if (authRight) {
    if (loggedIn) {
      authRight.textContent = "Profile";
      authRight.href = "profile.html";
    } else {
      authRight.textContent = "Login";
      authRight.href = "login.html";
    }
  }

  // ============================
  // SUSPENSION HANDLING
  // ============================
  let users = JSON.parse(localStorage.getItem("users") || "[]");
  let user = users.find(u => u.email === currentUser);

  let isSuspended = user && user.status === "Suspended";
  const SUSPENDED_ALLOWED = ["index.html", "faq.html", "embassy.html"];
  let currentPage = window.location.pathname.split("/").pop().toLowerCase();

  if (isSuspended && !SUSPENDED_ALLOWED.includes(currentPage)) {
    alert("Your account is suspended.");
    window.location.href = "index.html";
    return;
  }

  // ============================
  // SIDEBAR LINK LOCKING
  // ============================
  document.querySelectorAll("#sidebar a").forEach(link => {
    const href = link.getAttribute("href");

    const isAdminPage = href === "admin.html";
    const isPublic = PUBLIC_PAGES.includes(href);

    if (!loggedIn) {
      link.classList.toggle("locked", !isPublic);
      return;
    }

    if (isSuspended) {
      link.classList.toggle("locked", !SUSPENDED_ALLOWED.includes(href));
      return;
    }

    if (role === "admin") {
      link.classList.remove("locked");
      return;
    }

    if (isAdminPage) link.classList.add("locked");
    else link.classList.remove("locked");
  });
}

document.addEventListener("DOMContentLoaded", updateNav);
