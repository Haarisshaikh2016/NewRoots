/* Sidebar toggle */
const sidebar = document.getElementById("sidebar");
const pageContent = document.getElementById("pageContent");
const hamburger = document.getElementById("hamburgerBtn");

// helper: are we on a portrait-ish phone/tablet?
function isPortraitMobile() {
  return window.innerHeight > window.innerWidth && window.innerWidth <= 900;
}

if (hamburger) {
  hamburger.addEventListener("click", () => {
    // MOBILE / PORTRAIT BEHAVIOUR
    if (isPortraitMobile()) {
      // body class controls the slide-in menu on small portrait screens
      document.body.classList.toggle("sidebar-open");
      return;
    }

    // DESKTOP / LANDSCAPE BEHAVIOUR (what you already had)
    if (sidebar) {
      sidebar.classList.toggle("collapsed");
    }
    if (pageContent) {
      pageContent.classList.toggle("expanded");
    }
  });
}

// keep desktop layout clean when resizing between orientations
window.addEventListener("resize", () => {
  if (!isPortraitMobile()) {
    // leaving mobile → reset mobile state but keep desktop behaviour
    document.body.classList.remove("sidebar-open");
  }
});


/* Search */
const search = document.getElementById("navSearch");

const pageMap = {
  "forum": "index.html",
  "home": "index.html",
  "faq": "faq.html",
  "visa": "visa.html",
  "embassy": "embassy.html",
  "games": "games.html",
  "documents": "documents.html",
  "generator": "generator.html",
  "admin": "admin.html"
};

if (search) {
  search.addEventListener("keydown", e => {
    if (e.key !== "Enter") return;
    const q = search.value.trim().toLowerCase();
    for (const key in pageMap) {
      if (q.includes(key)) {
        window.location.href = pageMap[key];
        return;
      }
    }
    alert("No matching page.");
  });
}

/* Theme Toggle */
const themeToggleBtn = document.getElementById("themeToggle");

function applyTheme(theme) {
  document.body.setAttribute("data-theme", theme);
  localStorage.setItem("theme", theme);

  // Only update button text if the button exists
  if (themeToggleBtn) {
    themeToggleBtn.textContent =
      theme === "dark" ? "Switch to light mode" : "Switch to dark mode";
  }

  if (typeof updateArrowTheme === "function") {
    setTimeout(updateArrowTheme, 50);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const saved = localStorage.getItem("theme") || "light";
  applyTheme(saved);

  // Initialise navbar avatar once DOM is ready
  initNavbarAvatar();
});

if (themeToggleBtn) {
  themeToggleBtn.addEventListener("click", () => {
    const current = document.body.getAttribute("data-theme");
    applyTheme(current === "dark" ? "light" : "dark");
  });
}

/* Navbar avatar */
function initNavbarAvatar() {
  const navUser = document.getElementById("navUser");
  const navAvatar = document.getElementById("navAvatar");

  if (!navAvatar || !navUser) return;

  // Read current user (may be null if not logged in)
  let currentUser = null;
  try {
    currentUser = JSON.parse(localStorage.getItem("currentUser"));
  } catch (e) {
    console.warn("Navbar: could not read currentUser", e);
  }

  // Default display name + key
  let displayName = "Guest";
  let userKey = "newrootsAvatar_default";

  if (currentUser) {
    displayName = currentUser.name || currentUser.email || "User";
    if (currentUser.email) {
      userKey = `newrootsAvatar_${currentUser.email}`;
    }
  }

  const raw = localStorage.getItem(userKey);

  navAvatar.innerHTML = "";

  // If no avatar saved yet, show initial in the circle (even if guest)
  if (!raw) {
    const initial =
      (displayName || "G")
        .trim()
        .charAt(0)
        .toUpperCase() || "G";

    navAvatar.textContent = initial;
    // background / border is handled by .nav-avatar CSS
    return;
  }

  try {
    const avatar = JSON.parse(raw);

    if (avatar.mode === "image" && avatar.imageData) {
      const img = document.createElement("img");
      img.src = avatar.imageData;
      img.alt = "User avatar";
      navAvatar.appendChild(img);
    } else {
      // Simple coloured circle for builder mode
      const initial =
        (displayName || "U")
          .trim()
          .charAt(0)
          .toUpperCase() || "U";

      navAvatar.textContent = initial;
      navAvatar.style.background = avatar.shirtColor || "#2f6fed";
    }
  } catch (e) {
    console.warn("Could not load avatar for navbar.", e);
    // Fallback to initial if parsing fails
    const initial =
      (displayName || "G")
        .trim()
        .charAt(0)
        .toUpperCase() || "G";
    navAvatar.textContent = initial;
  }
}