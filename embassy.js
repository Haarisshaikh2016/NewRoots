/* ==========================================
   NewRoots - Embassy & Legal Advice Finder
   - Built-in locations (embassies)
   - Admin-added locations from localStorage
   - Search + type filters (All / Embassies / Legal advice)
   - "Get directions" opens Google Maps search
========================================== */

const CUSTOM_LOCATION_KEY = "nr_locations_custom";

/* Built-in default locations (embassies only to start) */
const DEFAULT_LOCATIONS = [
  {
    type: "embassy",
    country: "Pakistan",
    name: "High Commission for Pakistan",
    city: "London",
    address: "34–36 Lowndes Square, London SW1X 9JN",
    phone: "+44 20 7664 9270",
    query: "Pakistan High Commission London"
  },
  {
    type: "embassy",
    country: "India",
    name: "High Commission of India",
    city: "London",
    address: "India House, Aldwych, London WC2B 4NA",
    phone: "+44 20 7836 8484",
    query: "High Commission of India London"
  },
  {
    type: "embassy",
    country: "Nigeria",
    name: "High Commission of Nigeria",
    city: "London",
    address: "9 Northumberland Ave, London WC2N 5BX",
    phone: "+44 20 7839 1244",
    query: "Nigeria High Commission London"
  }
];

/* ---- Helpers to load custom locations ---- */
function loadCustomLocations() {
  try {
    const raw = localStorage.getItem(CUSTOM_LOCATION_KEY);
    const arr = raw ? JSON.parse(raw) : [];
    return Array.isArray(arr) ? arr : [];
  } catch {
    return [];
  }
}

/* Combine defaults + custom */
function getAllLocations() {
  const custom = loadCustomLocations();
  return [...DEFAULT_LOCATIONS, ...custom];
}

/* ---- Rendering ---- */
function createLocationCard(loc) {
  const card = document.createElement("div");
  card.className = "emb-card";
  card.dataset.type = loc.type || "embassy";

  const badgeLabel = loc.type === "advice" ? "Legal advice" : "Embassy";

  const query = loc.query && loc.query.trim()
    ? loc.query.trim()
    : `${loc.name} ${loc.city || ""} ${loc.country || ""}`.trim();

  card.innerHTML = `
    <div>
      <h3>${loc.name}</h3>
      <p class="emb-meta">
        <span class="emb-country">${loc.country || "Unknown country"}</span>
        ${loc.city ? " • " + loc.city : ""}
      </p>
      ${loc.address ? `<p class="small">${loc.address}</p>` : ""}
      ${loc.phone ? `<p class="small">Phone: ${loc.phone}</p>` : ""}
      <span class="badge">${badgeLabel}</span>
    </div>
    <div class="emb-actions">
      <button class="btn get-directions-btn" data-query="${encodeURIComponent(query)}">
        Get directions
      </button>
    </div>
  `;

  const btn = card.querySelector(".get-directions-btn");
  btn.addEventListener("click", () => {
    const q = decodeURIComponent(btn.dataset.query || "");
    if (!q) {
      alert("No map query available for this location.");
      return;
    }
    // Open Google Maps search in a new tab
    window.open("https://www.google.com/maps/search/" + encodeURIComponent(q), "_blank");
  });

  return card;
}

function renderEmbassyList(locations) {
  const list = document.getElementById("embassyList");
  if (!list) return;

  if (!locations.length) {
    list.innerHTML = `<p class="muted small">No locations match your filters.</p>`;
    return;
  }

  list.innerHTML = "";
  locations.forEach(loc => {
    list.appendChild(createLocationCard(loc));
  });
}

/* ---- Filter + search logic ---- */

let currentTypeFilter = "all";
let currentSearchTerm = "";

function applyEmbassyFilters() {
  const all = getAllLocations();

  const filteredByType = all.filter(loc => {
    if (currentTypeFilter === "all") return true;
    return (loc.type || "embassy") === currentTypeFilter;
  });

  const term = currentSearchTerm.trim().toLowerCase();
  const fullyFiltered = term
    ? filteredByType.filter(loc => {
        const haystack = [
          loc.country,
          loc.name,
          loc.city,
          loc.address
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        return haystack.includes(term);
      })
    : filteredByType;

  renderEmbassyList(fullyFiltered);
}

function setupEmbassyFinder() {
  const searchInput = document.getElementById("embassySearchInput");
  const searchBtn = document.getElementById("embassySearchBtn");
  const clearBtn = document.getElementById("embassyClearBtn");
  const filterBtns = document.querySelectorAll(".embassy-filters button");

  // Type filters (All / Embassies / Legal advice)
  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      currentTypeFilter = btn.dataset.type || "all";
      applyEmbassyFilters();
    });
  });

  // Search
  if (searchInput && searchBtn) {
    searchBtn.addEventListener("click", () => {
      currentSearchTerm = searchInput.value || "";
      applyEmbassyFilters();
    });

    searchInput.addEventListener("keydown", e => {
      if (e.key === "Enter") {
        e.preventDefault();
        currentSearchTerm = searchInput.value || "";
        applyEmbassyFilters();
      }
    });
  }

  // Clear search
  if (clearBtn && searchInput) {
    clearBtn.addEventListener("click", () => {
      searchInput.value = "";
      currentSearchTerm = "";
      applyEmbassyFilters();
      searchInput.focus();
    });
  }

  // Initial render
  applyEmbassyFilters();
}

document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("embassyList")) {
    setupEmbassyFinder();
  }
});
