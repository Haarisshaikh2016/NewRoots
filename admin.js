/* ==========================================
   Admin Dashboard
   - Users (suspend / delete)
   - Posts to review (demo)
   - FAQ management (add / delete)
   - Location management for Embassy Finder
========================================== */

/* ============= USERS ============= */

const USERS_KEY = "users";

function loadUsers() {
  return JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function renderAdminUsers() {
  const container = document.getElementById("adminUsers");
  if (!container) return;

  const users = loadUsers();

  if (!users.length) {
    container.innerHTML = `
      <tr><td colspan="5" class="muted small">No users found.</td></tr>
    `;
    return;
  }

  container.innerHTML = users
    .map((u, index) => `
      <tr data-index="${index}">
        <td>${u.name || ""} ${u.surname || ""}</td>
        <td>${u.email}</td>
        <td>${u.role}</td>
        <td>
          <span class="status-pill ${u.status === "Suspended" ? "status-suspended" : "status-active"}">
            ${u.status || "Active"}
          </span>
        </td>
        <td style="display:flex; gap:6px; flex-wrap:wrap;">
          ${
            u.role === "admin"
              ? `<span class="small muted">Admin (cannot modify)</span>`
              : `
              <button class="btn-outline toggleUserBtn">
                ${u.status === "Suspended" ? "Activate" : "Suspend"}
              </button>
              <button class="btn-outline deleteUserBtn">
                Delete
              </button>
            `
          }
        </td>
      </tr>
    `)
    .join("");

  // Suspend/activate
  container.querySelectorAll(".toggleUserBtn").forEach(btn => {
    btn.addEventListener("click", () => {
      const row = btn.closest("tr");
      const index = Number(row.dataset.index);
      const users = loadUsers();
      const user = users[index];

      user.status = user.status === "Suspended" ? "Active" : "Suspended";
      saveUsers(users);
      renderAdminUsers();
    });
  });

  // Delete
  container.querySelectorAll(".deleteUserBtn").forEach(btn => {
    btn.addEventListener("click", () => {
      const row = btn.closest("tr");
      const index = Number(row.dataset.index);
      const users = loadUsers();
      const user = users[index];

      if (user.role === "admin") {
        alert("Admin accounts cannot be deleted.");
        return;
      }

      if (!confirm(`Delete account for ${user.email}?`)) return;

      users.splice(index, 1);
      saveUsers(users);
      renderAdminUsers();
    });
  });
}

/* ============= POSTS TO REVIEW (demo) ============= */

const POSTS_TO_REVIEW = [
  {
    id: 1,
    userName: "Haaris",
    email: "haaris@brunel.ac.uk",
    question: "My landlord ignores mould",
    details: "Mould for 6 weeks, no repairs despite repeated messages."
  },
  {
    id: 2,
    userName: "Sara",
    email: "sara@brunel.ac.uk",
    question: "Deposit kept unfairly",
    details: "Letting agent kept part of my deposit for 'cleaning' but I have photos."
  },
  {
    id: 3,
    userName: "Omar",
    email: "omar@brunel.ac.uk",
    question: "Register with police?",
    details: "Conflicting info online about whether I still need to register."
  }
];

function renderAdminReviews() {
  const list = document.getElementById("adminReviews");
  if (!list) return;

  if (!POSTS_TO_REVIEW.length) {
    list.innerHTML = `<p class="muted small">No posts waiting for review.</p>`;
    return;
  }

  list.innerHTML = POSTS_TO_REVIEW
    .map(
      (post) => `
    <article class="rev-card">
      <div class="rev-main">
        <h3>${post.question}</h3>
        <div class="rev-meta">${post.userName} • ${post.email}</div>
        <p class="rev-body">${post.details}</p>
      </div>
      <div class="rev-actions">
        <button class="btn-outline dismissBtn">Dismiss</button>
        <button class="btn forwardBtn">Forward</button>
      </div>
    </article>
  `
    )
    .join("");

  list.querySelectorAll(".dismissBtn").forEach((btn, index) => {
    btn.addEventListener("click", () => {
      POSTS_TO_REVIEW.splice(index, 1);
      renderAdminReviews();
    });
  });

  list.querySelectorAll(".forwardBtn").forEach(btn => {
    btn.addEventListener("click", () => {
      alert("Forwarded to advisor (demo only).");
      btn.disabled = true;
      btn.textContent = "Forwarded";
    });
  });
}

/* ============= FAQ MANAGEMENT ============= */

const FAQ_KEY = "nr_faq_custom";

function loadFaqs() {
  return JSON.parse(localStorage.getItem(FAQ_KEY) || "[]");
}

function saveFaqs(faqs) {
  localStorage.setItem(FAQ_KEY, JSON.stringify(faqs));
}

function renderAdminFaqList() {
  const list = document.getElementById("adminFaqList");
  if (!list) return;

  const faqs = loadFaqs();

  if (!faqs.length) {
    list.innerHTML = `<p class="muted small">No custom FAQs yet.</p>`;
    return;
  }

  list.innerHTML = faqs
    .map(
      (f) => `
    <div class="card slim" data-id="${f.id}">
      <strong>${f.question}</strong>
      <p class="small muted">${(f.category || "general").toUpperCase()}</p>
      <button class="btn-outline deleteFaqBtn" style="margin-top:0.5rem;">Delete</button>
    </div>
  `
    )
    .join("");

  list.querySelectorAll(".deleteFaqBtn").forEach(btn => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".card");
      const id = Number(card.dataset.id);
      let faqs = loadFaqs();
      faqs = faqs.filter(f => f.id !== id);
      saveFaqs(faqs);
      renderAdminFaqList();
    });
  });
}

function setupAdminFaqForm() {
  const form = document.getElementById("adminFaqForm");
  if (!form) return;

  const titleInput = document.getElementById("faqQuestionTitle");
  const answerInput = document.getElementById("faqQuestionAnswer");
  const categorySelect = document.getElementById("faqQuestionCategory");
  const messageEl = document.getElementById("adminFaqMessage");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const question = titleInput.value.trim();
    const answer = answerInput.value.trim();
    const category = (categorySelect.value || "general").toLowerCase();

    if (!question || !answer) {
      alert("Please fill in both the question and answer.");
      return;
    }

    const faqs = loadFaqs();

    faqs.push({
      id: Date.now(),
      question,
      answer,
      category,
      score: 0
    });

    saveFaqs(faqs);
    form.reset();
    categorySelect.value = "general";

    messageEl.textContent = "FAQ added.";
    setTimeout(() => (messageEl.textContent = ""), 3000);

    renderAdminFaqList();
  });
}

/* ============= LOCATION MANAGEMENT (EMBASSY FINDER) ============= */

const LOCATION_KEY = "nr_locations_custom";

function loadLocations() {
  return JSON.parse(localStorage.getItem(LOCATION_KEY) || "[]");
}

function saveLocations(locs) {
  localStorage.setItem(LOCATION_KEY, JSON.stringify(locs));
}

function renderAdminLocationList() {
  const list = document.getElementById("adminLocationList");
  if (!list) return;

  const locs = loadLocations();

  if (!locs.length) {
    list.innerHTML = `<p class="muted small">No custom locations yet.</p>`;
    return;
  }

  list.innerHTML = locs
    .map(
      (loc) => `
    <div class="card slim" data-id="${loc.id}">
      <strong>${loc.name}</strong>
      <p class="small muted">
        ${(loc.type === "advice" ? "Legal advice" : "Embassy").toUpperCase()}
        • ${loc.country || "Unknown"}${loc.city ? " — " + loc.city : ""}
      </p>
      ${loc.address ? `<p class="small">${loc.address}</p>` : ""}
      <button class="btn-outline deleteLocationBtn" style="margin-top:0.5rem;">Delete</button>
    </div>
  `
    )
    .join("");

  list.querySelectorAll(".deleteLocationBtn").forEach(btn => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".card");
      const id = Number(card.dataset.id);

      let locs = loadLocations();
      locs = locs.filter(l => l.id !== id);
      saveLocations(locs);
      renderAdminLocationList();
    });
  });
}

function setupAdminLocationForm() {
  const form = document.getElementById("adminLocationForm");
  if (!form) return;

  const typeSelect = document.getElementById("locationType");
  const countryInput = document.getElementById("locationCountry");
  const nameInput = document.getElementById("locationName");
  const cityInput = document.getElementById("locationCity");
  const addressInput = document.getElementById("locationAddress");
  const phoneInput = document.getElementById("locationPhone");
  const queryInput = document.getElementById("locationQuery");
  const msg = document.getElementById("adminLocationMessage");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const type = typeSelect.value || "embassy";
    const country = countryInput.value.trim();
    const name = nameInput.value.trim();
    const city = cityInput.value.trim();
    const address = addressInput.value.trim();
    const phone = phoneInput.value.trim();
    const query = queryInput.value.trim();

    if (!country || !name) {
      alert("Please enter at least a country and a name.");
      return;
    }

    const locs = loadLocations();
    locs.push({
      id: Date.now(),
      type,
      country,
      name,
      city,
      address,
      phone,
      query
    });

    saveLocations(locs);
    form.reset();
    typeSelect.value = "embassy";

    msg.textContent = "Location added to Embassy Finder.";
    setTimeout(() => (msg.textContent = ""), 3000);

    renderAdminLocationList();
  });
}

/* ============= INIT ============= */

document.addEventListener("DOMContentLoaded", () => {
  renderAdminUsers();
  renderAdminReviews();
  setupAdminFaqForm();
  renderAdminFaqList();
  setupAdminLocationForm();
  renderAdminLocationList();
});
