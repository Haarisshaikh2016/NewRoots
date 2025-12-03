// ========================= VISA TRACKER + PASSPORT HELPER ========================= //
// Uses localStorage ("visaRecords") to store visa entries.
// Powers the Visa Tracker UI + the Passport Travel Helper prototype.

document.addEventListener("DOMContentLoaded", () => {
  // ---------------------------------------------------------------------------
  // VISA TRACKER
  // ---------------------------------------------------------------------------
  const form = document.getElementById("visaForm");
  const table = document.getElementById("visaTable");
  const tableBody = table ? table.querySelector("tbody") : null;

  const totalEl = document.getElementById("totalVisas");
  const nextExpiryEl = document.getElementById("nextExpiry");
  const avgDurationEl = document.getElementById("avgDuration");

  const visaEmptyState = document.getElementById("visaEmptyState");
  const visaAlert = document.getElementById("visaAlert");

  const searchInput = document.getElementById("visaSearch");
  const statusFilter = document.getElementById("statusFilter");
  const sortBySelect = document.getElementById("sortBy");
  const exportCalendarBtn = document.getElementById("exportCalendarBtn");

  const STORAGE_KEY = "visaRecords";

  // Only initialise the tracker if the main elements exist (visa.html)
  if (form && tableBody && totalEl && nextExpiryEl && avgDurationEl) {
    let visas = loadVisas();

    // ---------- Storage helpers ----------
    function loadVisas() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return [];
        const parsed = JSON.parse(raw);
        // Ensure each entry has an id (for delete actions)
        return parsed.map((v, index) => ({
          id: v.id || String(index) + "-" + (v.start || "") + "-" + (v.expiry || ""),
          type: v.type || "",
          country: v.country || "",
          start: v.start || "",
          expiry: v.expiry || "",
          reminderDays: v.reminderDays || null,
          notes: v.notes || ""
        }));
      } catch (e) {
        console.error("Failed to parse visaRecords from localStorage", e);
        return [];
      }
    }

    function saveVisas() {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(visas));
    }

    // ---------- Date helpers ----------
    function daysBetween(start, end) {
      const startDate = new Date(start);
      const endDate = new Date(end);
      if (isNaN(startDate) || isNaN(endDate)) return 0;
      const diff = endDate - startDate;
      return Math.round(diff / (1000 * 60 * 60 * 24));
    }

    function daysLeft(end) {
      const endDate = new Date(end);
      if (isNaN(endDate)) return NaN;
      const diff = endDate - new Date();
      return Math.ceil(diff / (1000 * 60 * 60 * 24));
    }

    function getStatusTag(expiry) {
      const left = daysLeft(expiry);
      if (isNaN(left)) return "unknown";
      if (left < 0) return "expired";
      if (left <= 30) return "urgent";
      if (left <= 90) return "warning";
      return "safe";
    }

    function getStatusInfo(expiry) {
      const tag = getStatusTag(expiry);
      switch (tag) {
        case "expired":
          return { label: "Expired", className: "badge status-urgent" };
        case "urgent":
          return { label: "Urgent", className: "badge status-urgent" };
        case "warning":
          return { label: "Warning", className: "badge status-warning" };
        case "safe":
          return { label: "Safe", className: "badge status-safe" };
        default:
          return { label: "Unknown", className: "badge" };
      }
    }

    // ---------- Stats & alert ----------
    function getNextExpiringVisa(allVisas) {
      if (!allVisas || allVisas.length === 0) return null;
      // Sort by expiry date ascending
      const sorted = [...allVisas].sort(
        (a, b) => new Date(a.expiry) - new Date(b.expiry)
      );
      return sorted[0];
    }

    function updateStats() {
      totalEl.textContent = String(visas.length);

      if (visas.length === 0) {
        nextExpiryEl.textContent = "N/A";
        avgDurationEl.textContent = "0";
        if (visaAlert) visaAlert.classList.add("hidden");
        return;
      }

      const next = getNextExpiringVisa(visas);
      if (next) {
        const left = daysLeft(next.expiry);
        nextExpiryEl.textContent = `${next.expiry} (${isNaN(left) ? "unknown" : left + " days"})`;
      } else {
        nextExpiryEl.textContent = "N/A";
      }

      const durations = visas.map(v => daysBetween(v.start, v.expiry));
      const sum = durations.reduce((a, b) => a + b, 0);
      const avg = Math.round(sum / visas.length) || 0;
      avgDurationEl.textContent = String(avg);

      // Alert if any visa is expiring soon (<= 30 days)
      if (visaAlert) {
        const hasSoon =
          visas.some(v => {
            const left = daysLeft(v.expiry);
            return !isNaN(left) && left <= 30;
          });
        if (hasSoon) {
          visaAlert.classList.remove("hidden");
        } else {
          visaAlert.classList.add("hidden");
        }
      }
    }

    // ---------- Empty state vs table visibility ----------
    function updateVisibility() {
      if (!table || !visaEmptyState) return;

      if (visas.length === 0) {
        table.classList.add("hidden");
        visaEmptyState.classList.remove("hidden");
      } else {
        table.classList.remove("hidden");
        visaEmptyState.classList.add("hidden");
      }
    }

    // ---------- Filtering & sorting ----------
    function getFilteredAndSortedVisas() {
      let result = [...visas];

      // Search: type, country, notes
      const query = (searchInput?.value || "").toLowerCase().trim();
      if (query) {
        result = result.filter(v => {
          const fields = [v.type, v.country, v.notes];
          return fields.some(
            field =>
              field &&
              field.toString().toLowerCase().includes(query)
          );
        });
      }

      // Status filter
      const statusValue = statusFilter?.value || "all";
      if (statusValue !== "all") {
        result = result.filter(v => {
          const tag = getStatusTag(v.expiry);
          if (statusValue === "urgent") {
            // treat urgent + expired as "urgent-ish"
            return tag === "urgent" || tag === "expired";
          }
          return tag === statusValue;
        });
      }

      // Sort by expiry
      const sortValue = sortBySelect?.value || "expiryAsc";
      result.sort((a, b) => new Date(a.expiry) - new Date(b.expiry));
      if (sortValue === "expiryDesc") {
        result.reverse();
      }

      return result;
    }

    // ---------- Rendering ----------
    function renderTable(viewVisas) {
      if (!tableBody) return;

      tableBody.innerHTML = "";

      if (visas.length === 0) {
        // nothing at all; table is hidden by updateVisibility()
        return;
      }

      if (viewVisas.length === 0) {
        const tr = document.createElement("tr");
        tr.innerHTML = `
          <td colspan="8" style="text-align:center;">
            No visas match your current search or filters.
          </td>
        `;
        tableBody.appendChild(tr);
        return;
      }

      viewVisas.forEach(v => {
        const tr = document.createElement("tr");
        tr.dataset.id = v.id;

        const left = daysLeft(v.expiry);
        if (!isNaN(left)) {
          if (left < 0) {
            tr.classList.add("expired");
          } else if (left <= 30) {
            tr.classList.add("expiring");
          }
        }

        const statusInfo = getStatusInfo(v.expiry);

        tr.innerHTML = `
          <td>${v.type || "-"}</td>
          <td>${v.country || "-"}</td>
          <td>${v.start || "-"}</td>
          <td>${v.expiry || "-"}</td>
          <td>${isNaN(left) ? "Unknown" : (left >= 0 ? left : "Expired")}</td>
          <td><span class="${statusInfo.className}">${statusInfo.label}</span></td>
          <td>${v.notes ? escapeHtml(v.notes) : "-"}</td>
          <td>
            <button type="button" class="btn-ghost btn-sm js-delete-visa">Delete</button>
          </td>
        `;

        tableBody.appendChild(tr);
      });
    }

    function escapeHtml(str) {
      return str
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
    }

    function refreshUI() {
      saveVisas();
      updateStats();
      updateVisibility();
      const view = getFilteredAndSortedVisas();
      renderTable(view);
    }

    // ---------- Form submit ----------
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const type = document.getElementById("visaType")?.value.trim() || "";
      const country = document.getElementById("visaCountry")?.value.trim() || "";
      const start = document.getElementById("visaStart")?.value || "";
      const expiry = document.getElementById("visaEnd")?.value || "";
      const reminderDays = document.getElementById("reminderDays")?.value || null;
      const notes = document.getElementById("visaNotes")?.value.trim() || "";

      if (!type || !start || !expiry) {
        alert("Please fill in all required fields.");
        return;
      }

      const id =
        (window.crypto && crypto.randomUUID && crypto.randomUUID()) ||
        Date.now().toString();

      const newVisa = { id, type, country, start, expiry, reminderDays, notes };
      visas.push(newVisa);
      form.reset();
      refreshUI();
    });

    // ---------- Delete actions (event delegation) ----------
    if (tableBody) {
      tableBody.addEventListener("click", (e) => {
        const btn = e.target.closest(".js-delete-visa");
        if (!btn) return;
        const row = btn.closest("tr");
        if (!row || !row.dataset.id) return;

        const id = row.dataset.id;
        visas = visas.filter(v => v.id !== id);
        refreshUI();
      });
    }

    // ---------- Toolbar listeners ----------
    if (searchInput) {
      searchInput.addEventListener("input", () => {
        const view = getFilteredAndSortedVisas();
        renderTable(view);
      });
    }

    if (statusFilter) {
      statusFilter.addEventListener("change", () => {
        const view = getFilteredAndSortedVisas();
        renderTable(view);
      });
    }

    if (sortBySelect) {
      sortBySelect.addEventListener("change", () => {
        const view = getFilteredAndSortedVisas();
        renderTable(view);
      });
    }

    // ---------- Export next expiry as .ics ----------
    if (exportCalendarBtn) {
      exportCalendarBtn.addEventListener("click", () => {
        if (!visas.length) {
          alert("No visas to export. Add a visa first.");
          return;
        }

        const next = getNextExpiringVisa(visas);
        if (!next) {
          alert("Could not find a valid expiry date.");
          return;
        }

        const expiryDate = new Date(next.expiry);
        if (isNaN(expiryDate)) {
          alert("Next expiry date is invalid.");
          return;
        }

        const icsContent = buildIcsForVisa(next);
        const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
        const url = URL.createObjectURL(blob);

        const a = document.createElement("a");
        a.href = url;
        a.download = "visa-expiry.ics";
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
      });
    }

    function buildIcsForVisa(visa) {
      const now = new Date();
      const dtStamp = formatAsIcsDateTime(now);
      const dtStart = formatAsIcsDateTime(new Date(visa.expiry));

      return [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//NewRoots//VisaTracker//EN",
        "BEGIN:VEVENT",
        `UID:${Date.now()}@newroots`,
        `DTSTAMP:${dtStamp}`,
        `DTSTART:${dtStart}`,
        `SUMMARY:Visa expiry - ${visa.type}`,
        `DESCRIPTION:Check renewal options for your ${visa.type} visa.`,
        "END:VEVENT",
        "END:VCALENDAR"
      ].join("\r\n");
    }

    function pad2(num) {
      return String(num).padStart(2, "0");
    }

    function formatAsIcsDateTime(date) {
      const year = date.getUTCFullYear();
      const month = pad2(date.getUTCMonth() + 1);
      const day = pad2(date.getUTCDate());
      const hours = pad2(date.getUTCHours());
      const minutes = pad2(date.getUTCMinutes());
      const seconds = pad2(date.getUTCSeconds());
      // UTC time
      return `${year}${month}${day}T${hours}${minutes}${seconds}Z`;
    }

    // ---------- Initial render ----------
    refreshUI();
  }

  // ---------------------------------------------------------------------------
  // PASSPORT TRAVEL HELPER (prototype)
  // ---------------------------------------------------------------------------
  const passportSelect = document.getElementById("passportSelect");
  const passportPreview = document.getElementById("passportPreview");
  const passportFlag = document.getElementById("passportFlag");
  const passportCountryName = document.getElementById("passportCountryName");
  const passportResults = document.getElementById("passportResults");

  if (
    passportSelect &&
    passportPreview &&
    passportFlag &&
    passportCountryName &&
    passportResults
  ) {
    // Example mapping from passport to example destinations.
    // All entries here are placeholders for your project demo.
    const passportAccessMap = {
      in: {
        name: "India",
        flag: "🇮🇳",
        destinations: [
          { country: "Country A (example)", access: "Visa-free", maxStay: "up to 30 days", tag: "visa-free" },
          { country: "Country B (example)", access: "eVisa", maxStay: "apply online", tag: "evisa" },
          { country: "Country C (example)", access: "Visa required", maxStay: "check embassy", tag: "visa-required" }
        ]
      },
      cn: {
        name: "China",
        flag: "🇨🇳",
        destinations: [
          { country: "Country X (example)", access: "Visa-free", maxStay: "14 days", tag: "visa-free" },
          { country: "Country Y (example)", access: "Visa on arrival", maxStay: "pay at border", tag: "voa" }
        ]
      },
      ng: {
        name: "Nigeria",
        flag: "🇳🇬",
        destinations: [
          { country: "Country D (example)", access: "Visa-free", maxStay: "up to 90 days", tag: "visa-free" }
        ]
      },
      pk: { name: "Pakistan", flag: "🇵🇰", destinations: [] },
      bd: { name: "Bangladesh", flag: "🇧🇩", destinations: [] },
      sa: { name: "Saudi Arabia", flag: "🇸🇦", destinations: [] },
      ae: { name: "United Arab Emirates", flag: "🇦🇪", destinations: [] },
      us: { name: "United States", flag: "🇺🇸", destinations: [] },
      eu: { name: "EU / EEA", flag: "🇪🇺", destinations: [] },
      tr: { name: "Turkey", flag: "🇹🇷", destinations: [] },
      my: { name: "Malaysia", flag: "🇲🇾", destinations: [] },
      hk: { name: "Hong Kong", flag: "🇭🇰", destinations: [] },
      sg: { name: "Singapore", flag: "🇸🇬", destinations: [] },
      gh: { name: "Ghana", flag: "🇬🇭", destinations: [] },
      lk: { name: "Sri Lanka", flag: "🇱🇰", destinations: [] },
      ke: { name: "Kenya", flag: "🇰🇪", destinations: [] },
      qa: { name: "Qatar", flag: "🇶🇦", destinations: [] },
      kw: { name: "Kuwait", flag: "🇰🇼", destinations: [] },
      om: { name: "Oman", flag: "🇴🇲", destinations: [] },
      eg: { name: "Egypt", flag: "🇪🇬", destinations: [] }
    };

    function getAccessBadgeClass(tag) {
      switch (tag) {
        case "visa-free":
          return "badge status-safe";
        case "evisa":
        case "voa":
          return "badge status-warning";
        case "visa-required":
        default:
          return "badge status-urgent";
      }
    }

    function renderPassportResults(passportKey) {
      const config = passportAccessMap[passportKey];

      if (!config) {
        passportPreview.classList.add("hidden");
        passportResults.innerHTML = `
          <p class="muted small">
            No data configured yet for this passport. This feature is still in development.
          </p>
        `;
        return;
      }

      // Show passport "card"
      passportPreview.classList.remove("hidden");
      passportFlag.textContent = config.flag;
      passportCountryName.textContent = config.name;

      if (!config.destinations || config.destinations.length === 0) {
        passportResults.innerHTML = `
          <p class="muted small">
            Example travel access for ${config.name} is coming soon.
          </p>
        `;
        return;
      }

      const itemsHtml = config.destinations
        .map(d => {
          const badgeClass = getAccessBadgeClass(d.tag);
          return `
            <li class="passport-destination">
              <div>
                <strong>${d.country}</strong><br>
                <span class="${badgeClass}">${d.access}</span>
                <span class="muted tiny">${d.maxStay}</span>
              </div>
            </li>
          `;
        })
        .join("");

      passportResults.innerHTML = `
        <ul class="passport-destination-list">
          ${itemsHtml}
        </ul>
      `;
    }

    passportSelect.addEventListener("change", (e) => {
      const key = e.target.value;
      if (!key) {
        passportPreview.classList.add("hidden");
        passportResults.innerHTML = `
          <p class="muted small">
            Select a passport above to see example travel access.
          </p>
        `;
        return;
      }
      renderPassportResults(key);
    });
  }
});