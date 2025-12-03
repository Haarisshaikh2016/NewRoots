/* ==========================================
   FAQ system — accordion, voting, filters,
   + load custom admin FAQs
   + theme-based vote arrow colour
========================================== */

const FAQ_KEY = "nr_faq_custom";

/* Escape */
function escapeHTML(str) {
  return str.replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

/* Load custom FAQs */
function loadCustomFaqs() {
  const list = document.getElementById("faq-list");
  if (!list) return;

  let faqs = JSON.parse(localStorage.getItem(FAQ_KEY) || "[]");

  faqs.forEach(f => {
    const card = document.createElement("div");
    card.className = "faq-card";
    card.dataset.category = f.category;

    card.innerHTML = `
      <div class="faq-header">
        <h3>${escapeHTML(f.question)}</h3>
        <div class="votes">
          <button class="vote-btn up">⬆</button>
          <span class="score">${f.score}</span>
          <button class="vote-btn down">⬇</button>
        </div>
      </div>
      <div class="faq-body">${escapeHTML(f.answer)}</div>
    `;

    list.appendChild(card);
  });
}

/* Voting + Accordion */
function setupFaqLogic() {
  document.querySelectorAll(".faq-header").forEach(header => {
    header.addEventListener("click", e => {
      if (!e.target.classList.contains("vote-btn")) {
        header.parentElement.classList.toggle("active");
      }
    });
  });

  document.querySelectorAll(".faq-card").forEach(card => {
    const up = card.querySelector(".up");
    const down = card.querySelector(".down");
    const scoreEl = card.querySelector(".score");

    let score = parseInt(scoreEl.textContent);
    let vote = 0;

    up.addEventListener("click", e => {
      e.stopPropagation();
      if (vote === 1) {
        score--; vote = 0; up.classList.remove("active");
      } else if (vote === -1) {
        score += 2; vote = 1; down.classList.remove("active"); up.classList.add("active");
      } else {
        score++; vote = 1; up.classList.add("active");
      }
      scoreEl.textContent = score;
    });

    down.addEventListener("click", e => {
      e.stopPropagation();
      if (vote === -1) {
        score++; vote = 0; down.classList.remove("active");
      } else if (vote === 1) {
        score -= 2; vote = -1; up.classList.remove("active"); down.classList.add("active");
      } else {
        score--; vote = -1; down.classList.add("active");
      }
      scoreEl.textContent = score;
    });
  });

  const filterBtns = document.querySelectorAll(".filters button");
  const cards = document.querySelectorAll(".faq-card");

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const cat = btn.dataset.category;

      cards.forEach(c => {
        c.style.display = cat === "all" || c.dataset.category === cat
          ? ""
          : "none";
      });
    });
  });
}

/* Theme arrow colours */
function updateArrowTheme() {
  const isDark = document.body.getAttribute("data-theme") === "dark";
  const color = isDark ? "#fff" : "#111";

  document.querySelectorAll(".vote-btn").forEach(btn => {
    btn.style.color = color;
  });
}

document.addEventListener("DOMContentLoaded", () => {
  loadCustomFaqs();
  setupFaqLogic();
  updateArrowTheme();
});
