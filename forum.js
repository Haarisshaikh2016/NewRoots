// =====================================================
// NEWROOTS FORUM SYSTEM (Communities + Posts + DM)
// Works fully standalone on forum.html
// =====================================================

document.addEventListener("DOMContentLoaded", () => {

  // ==========================
  // 1. STORAGE KEYS
  // ==========================
  const KEYS = {
    communities: "nr_forum_communities",
    posts: "nr_forum_posts",
    dms: "nr_forum_dms",
    people: "nr_forum_people"
  };

  // ==========================
  // 2. DEFAULT STARTER DATA
  // ==========================
  const DEFAULT_COMMUNITIES = [
    { id: "housing", name: "Housing", desc: "Rent, bills, landlords & legal rights" },
    { id: "evisas", name: "eVisas", desc: "Immigration, visa rules, expiry questions" },
    { id: "finance", name: "Finance", desc: "Banking, taxes, savings & budgeting" },
    { id: "unilife", name: "UniLife", desc: "General questions & student life" }
  ];

  const DEFAULT_PEOPLE = [
    { id: "aisha", name: "Aisha Khan", handle: "@aishaK", bio: "International student from Pakistan, 2nd year CS." },
    { id: "leo", name: "Leo Martins", handle: "@leoM", bio: "1st year Business student, loves accounting." },
    { id: "mia", name: "Mia Chen", handle: "@mchen", bio: "3rd year Law, helpful with legal questions." },
    { id: "omar", name: "Omar Yusuf", handle: "@omarY", bio: "Into visas & immigration rules." }
  ];

  // ==========================
  // 3. LOAD & SAVE HELPERS
  // ==========================
  const load = (key, fallback) =>
    JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback));

  const save = (key, data) =>
    localStorage.setItem(key, JSON.stringify(data));

  // ==========================
  // 4. LOAD INITIAL DATA
  // ==========================
  let communities = load(KEYS.communities, DEFAULT_COMMUNITIES);
  let posts = load(KEYS.posts, []);
  let people = load(KEYS.people, DEFAULT_PEOPLE);
  let dms = load(KEYS.dms, {});

  // ==========================
  // 5. DOM ELEMENTS
  // ==========================
  const communityList = document.getElementById("communityList");
  const communitySelect = document.getElementById("communitySelect");
  const communitySearch = document.getElementById("communitySearch");
  const communityForm = document.getElementById("communityForm");

  const postList = document.getElementById("postList");
  const postForm = document.getElementById("postForm");
  const postSort = document.getElementById("postSort");
  const postSearch = document.getElementById("postSearch");

  const peopleList = document.getElementById("peopleList");
  const dmUserName = document.getElementById("dmUserName");
  const dmUserHandle = document.getElementById("dmUserHandle");
  const dmProfile = document.getElementById("dmProfile");
  const dmMessages = document.getElementById("dmMessages");
  const dmForm = document.getElementById("dmForm");
  const dmInput = document.getElementById("dmInput");

  // ==========================
  // 6. RENDER COMMUNITIES LIST (LEFT SIDEBAR)
  // ==========================
  function renderCommunities(filter = "") {
    communityList.innerHTML = "";

    const term = filter.toLowerCase();

    communities
      .filter(c => c.name.toLowerCase().includes(term))
      .forEach(c => {
        const li = document.createElement("li");
        li.className = "community-item";
        li.textContent = c.name;
        li.dataset.id = c.id;

        li.addEventListener("click", () => {
          communitySelect.value = c.id;
          renderPosts();
        });

        communityList.appendChild(li);
      });
  }

  // render main dropdown
  function renderCommunitySelect() {
    communitySelect.innerHTML = "";

    communities.forEach(c => {
      const opt = document.createElement("option");
      opt.value = c.id;
      opt.textContent = c.name;
      communitySelect.appendChild(opt);
    });
  }

  // ==========================
  // 7. CREATE NEW COMMUNITY
  // ==========================
  communityForm.addEventListener("submit", e => {
    e.preventDefault();

    const name = document.getElementById("communityName").value.trim();
    const desc = document.getElementById("communityDesc").value.trim();

    if (!name) return alert("Community name required.");

    const id = name.toLowerCase().replace(/\s+/g, "-");

    communities.push({ id, name, desc });
    save(KEYS.communities, communities);

    communityForm.reset();
    renderCommunities();
    renderCommunitySelect();
  });

  // ==========================
  // 8. SEARCH COMMUNITIES
  // ==========================
  communitySearch.addEventListener("input", () => {
    renderCommunities(communitySearch.value);
  });

  // ==========================
  // 9. CREATE NEW POST
  // ==========================
  postForm.addEventListener("submit", e => {
    e.preventDefault();

    const title = document.getElementById("postTitle").value.trim();
    const body = document.getElementById("postBody").value.trim();
    const communityId = communitySelect.value;

    if (!title) return alert("Title required");

    const post = {
      id: Date.now(),
      title,
      body,
      community: communityId,
      upvotes: 0,
      created: Date.now()
    };

    posts.push(post);
    save(KEYS.posts, posts);

    postForm.reset();
    renderPosts();
  });

  // ==========================
  // 10. SORT + SEARCH POSTS
  // ==========================
  function renderPosts() {
    postList.innerHTML = "";

    let filtered = posts.filter(p => p.community === communitySelect.value);

    // search filter
    const term = postSearch.value.toLowerCase();
    if (term) {
      filtered = filtered.filter(p =>
        p.title.toLowerCase().includes(term) ||
        p.body.toLowerCase().includes(term)
      );
    }

    // sorting
    const sort = postSort.value;
    if (sort === "new") {
      filtered = filtered.sort((a, b) => b.created - a.created);
    } else if (sort === "top") {
      filtered = filtered.sort((a, b) => b.upvotes - a.upvotes);
    } else {
      filtered = filtered.sort((a, b) => (b.upvotes + b.created) - (a.upvotes + a.created));
    }

    // Render each post
    filtered.forEach(p => {
      const card = document.createElement("article");
      card.className = "forum-post-card";
      card.innerHTML = `
        <h4>${p.title}</h4>
<p class="muted small">
  ${new Date(p.created).toLocaleString()} • Posted by <strong>${p.authorName}</strong>
</p>
<p>${p.body || ""}</p>


        <div class="forum-post-actions">
          <button class="vote-btn up">⬆</button>
          <span class="score">${p.upvotes}</span>
          <button class="vote-btn down">⬇</button>
        </div>
      `;

      // voting
      const up = card.querySelector(".up");
      const down = card.querySelector(".down");
      const scoreEl = card.querySelector(".score");

      up.addEventListener("click", () => {
        p.upvotes++;
        save(KEYS.posts, posts);
        scoreEl.textContent = p.upvotes;
      });

      down.addEventListener("click", () => {
        p.upvotes--;
        save(KEYS.posts, posts);
        scoreEl.textContent = p.upvotes;
      });

      postList.appendChild(card);
    });
  }

  postSort.addEventListener("change", renderPosts);
  postSearch.addEventListener("input", renderPosts);

  // ==========================
  // 11. RENDER PEOPLE LIST
  // ==========================
  function renderPeople() {
    peopleList.innerHTML = "";

    people.forEach(p => {
      const li = document.createElement("li");
      li.className = "person-item";
      li.textContent = p.name;
      li.dataset.id = p.id;

      li.addEventListener("click", () => openDm(p.id));

      peopleList.appendChild(li);
    });
  }

  // ==========================
  // 12. OPEN DM WITH PERSON
  // ==========================
  function openDm(personId) {
    const person = people.find(p => p.id === personId);
    if (!person) return;

    dmUserName.textContent = person.name;
    dmUserHandle.textContent = person.handle;
    dmProfile.textContent = person.bio;

    if (!dms[personId]) dms[personId] = [];
    save(KEYS.dms, dms);

    renderDmMessages(personId);

    dmForm.onsubmit = (e) => {
      e.preventDefault();

      const msg = dmInput.value.trim();
      if (!msg) return;

      dms[personId].push({
        text: msg,
        time: Date.now(),
        fromMe: true
      });

      save(KEYS.dms, dms);

      dmInput.value = "";
      renderDmMessages(personId);
    };
  }

  // ==========================
  // 13. RENDER DM MESSAGES
  // ==========================
  function renderDmMessages(personId) {
    dmMessages.innerHTML = "";

    const messages = dms[personId] || [];

    if (!messages.length) {
      dmMessages.innerHTML = `<div class="dm-empty muted small">No conversation yet.</div>`;
      return;
    }

    messages.forEach(m => {
      const div = document.createElement("div");
      div.className = m.fromMe ? "dm-msg me" : "dm-msg other";

      div.innerHTML = `
        <div class="dm-text">${m.text}</div>
        <div class="dm-time">${new Date(m.time).toLocaleString()}</div>
      `;

      dmMessages.appendChild(div);
    });

    dmMessages.scrollTop = dmMessages.scrollHeight;
  }

  // ==========================
  // 14. INITIAL RENDER
  // ==========================
  renderCommunities();
  renderCommunitySelect();
  renderPosts();
  renderPeople();

});

// =====================================================
// NEWROOTS FORUM (Communities + Posts + DM)
// =====================================================

document.addEventListener("DOMContentLoaded", () => {
  // ---------- Storage keys ----------
  const KEYS = {
    communities: "nr_forum_communities_v1",
    posts: "nr_forum_posts_v1",
    people: "nr_forum_people_v1",
    dms: "nr_forum_dms_v1",
  };

  // ---------- Default data (matches screenshot) ----------
  const DEFAULT_COMMUNITIES = [
    {
      id: "general",
      name: "General",
      desc: "Anything NewRoots.",
    },
    {
      id: "evisas",
      name: "eVisas",
      desc: "Digital visa discussions and timelines.",
    },
    {
      id: "housing",
      name: "Housing",
      desc: "Renting, deposits, repairs, inspections.",
    },
  ];

  const DEFAULT_POSTS = [
    {
      id: "welcome",
      title: "Welcome to the NewRoots forum!",
      body: "Be kind, stay helpful, and remember: this is not formal legal advice.",
      community: "general",
      upvotes: 5,
      created: Date.now() - 1000 * 60 * 60 * 24, // ~1 day ago
    },
  ];

  const DEFAULT_PEOPLE = [
    {
      id: "you",
      name: "You",
      role: "International Student",
      handle: "@NewRootsStudent",
      bio: "This is your own profile card. Ask questions and share your experiences.",
    },
    {
      id: "mentor",
      name: "NewRoots Mentor",
      role: "Student Mentor",
      handle: "@NewRootsMentor",
      bio: "Experienced student mentor, here to help you navigate uni & life in the UK.",
    },
    {
      id: "housing_helper",
      name: "Housing Helper",
      role: "Community volunteer",
      handle: "@HousingHelper",
      bio: "Helps students with landlord issues, deposits, and tenancy questions.",
    },
    {
      id: "visa_advisor",
      name: "Visa & Law Advisor (Demo)",
      role: "Demo legal advisor",
      handle: "@VisaLawAdvisor",
      bio: "Demo advisor specialising in visas and basic legal information for students.",
    },
  ];

  // ---------- Helpers ----------
  const load = (key, fallback) => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : structuredClone(fallback);
    } catch {
      return structuredClone(fallback);
    }
  };

  const save = (key, value) => {
    localStorage.setItem(key, JSON.stringify(value));
  };

  const formatTimeAgo = (timestamp) => {
    const diffMs = Date.now() - timestamp;
    const diffMins = Math.floor(diffMs / 60000);
    if (diffMins < 1) return "Just now";
    if (diffMins < 60) return `${diffMins} min ago`;
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return `${diffHours}h ago`;
    const diffDays = Math.floor(diffHours / 24);
    if (diffDays === 1) return "1d ago";
    return `${diffDays}d ago`;
  };

  const findCommunityName = (id, communities) => {
    const c = communities.find((x) => x.id === id);
    return c ? c.name : "General";
  };

  // ---------- State ----------
  let communities = load(KEYS.communities, DEFAULT_COMMUNITIES);
  let posts = load(KEYS.posts, DEFAULT_POSTS);
  let people = load(KEYS.people, DEFAULT_PEOPLE);
  let dms = load(KEYS.dms, {});
  let activeCommunityId = communities[0]?.id || "general";
  let activePersonId = null;

  // ---------- DOM refs ----------
  const communityList = document.getElementById("communityList");
  const communitySearch = document.getElementById("communitySearch");
  const communityForm = document.getElementById("communityForm");
  const communityNameInput = document.getElementById("communityName");
  const communityDescInput = document.getElementById("communityDesc");
  const communitySelect = document.getElementById("communitySelect");

  const postForm = document.getElementById("postForm");
  const postTitleInput = document.getElementById("postTitle");
  const postBodyInput = document.getElementById("postBody");
  const postSortSelect = document.getElementById("postSort");
  const postSearchInput = document.getElementById("postSearch");
  const postList = document.getElementById("postList");

  const peopleList = document.getElementById("peopleList");
  const dmUserName = document.getElementById("dmUserName");
  const dmUserHandle = document.getElementById("dmUserHandle");
  const dmProfile = document.getElementById("dmProfile");
  const dmMessages = document.getElementById("dmMessages");
  const dmForm = document.getElementById("dmForm");
  const dmInput = document.getElementById("dmInput");

  if (!communityList || !postList || !peopleList) {
    // Something is wrong with the HTML, bail out.
    return;
  }

  // =====================================================
  // Communities
  // =====================================================

  function renderCommunities(filterTerm = "") {
    communityList.innerHTML = "";
    const term = filterTerm.trim().toLowerCase();

    communities
      .filter(
        (c) =>
          !term ||
          c.name.toLowerCase().includes(term) ||
          (c.desc || "").toLowerCase().includes(term)
      )
      .forEach((c) => {
        const li = document.createElement("li");
        li.className =
          "community-item" + (c.id === activeCommunityId ? " active" : "");
        li.dataset.id = c.id;

        li.innerHTML = `
          <div class="community-item-title">${c.name}</div>
          <div class="community-item-meta">${c.desc || ""}</div>
        `;

        li.addEventListener("click", () => {
          activeCommunityId = c.id;
          communitySelect.value = c.id;
          renderCommunities(communitySearch.value);
          renderPosts();
        });

        communityList.appendChild(li);
      });
  }

  function renderCommunitySelect() {
    communitySelect.innerHTML = "";
    communities.forEach((c) => {
      const opt = document.createElement("option");
      opt.value = c.id;
      opt.textContent = c.name;
      communitySelect.appendChild(opt);
    });
    communitySelect.value = activeCommunityId;
  }

  communitySearch?.addEventListener("input", () => {
    renderCommunities(communitySearch.value);
  });

  communityForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = communityNameInput.value.trim();
    const desc = communityDescInput.value.trim();

    if (!name) {
      alert("Community name is required.");
      return;
    }

    const id = name.toLowerCase().replace(/\s+/g, "-").slice(0, 32);
    if (communities.some((c) => c.id === id)) {
      alert("A community with a similar name already exists.");
      return;
    }

    const newCommunity = { id, name, desc };
    communities.push(newCommunity);
    save(KEYS.communities, communities);

    communityNameInput.value = "";
    communityDescInput.value = "";

    activeCommunityId = id;
    renderCommunitySelect();
    renderCommunities(communitySearch.value);
    renderPosts();
  });

  communitySelect?.addEventListener("change", () => {
    activeCommunityId = communitySelect.value;
    renderCommunities(communitySearch.value);
    renderPosts();
  });

  // =====================================================
  // Posts
  // =====================================================

  function filteredAndSortedPosts() {
    const term = postSearchInput.value.trim().toLowerCase();
    const sort = postSortSelect.value;

    let filtered = posts.filter((p) => p.community === activeCommunityId);

    if (term) {
      filtered = filtered.filter(
        (p) =>
          p.title.toLowerCase().includes(term) ||
          (p.body || "").toLowerCase().includes(term)
      );
    }

    if (sort === "new") {
      filtered.sort((a, b) => b.created - a.created);
    } else if (sort === "top") {
      filtered.sort((a, b) => b.upvotes - a.upvotes);
    } else {
      // hot = upvotes + time factor
      filtered.sort(
        (a, b) =>
          b.upvotes + b.created / 1_000_000_000 -
          (a.upvotes + a.created / 1_000_000_000)
      );
    }

    return filtered;
  }

  function renderPosts() {
    postList.innerHTML = "";

    const items = filteredAndSortedPosts();
    if (!items.length) {
      postList.innerHTML =
        '<p class="muted small">No posts yet. Be the first to ask something!</p>';
      return;
    }

    const communityName = findCommunityName(activeCommunityId, communities);

    items.forEach((p) => {
      const article = document.createElement("article");
      article.className = "post-card";
      article.setAttribute("role", "listitem");

      article.innerHTML = `
        <div class="vote-col">
          <button class="vote-btn" aria-label="Upvote">▲</button>
          <div class="vote-score">${p.upvotes}</div>
          <button class="vote-btn" aria-label="Downvote">▼</button>
        </div>
        <div class="post-col">
          <h4>${p.title}</h4>
          <div class="post-meta">
            Posted ${formatTimeAgo(p.created)}
            <span class="pill">${communityName}</span>
          </div>
          ${p.body
          ? `<p class="post-body">${p.body.replace(/\n/g, "<br>")}</p>`
          : ""
        }
        </div>
      `;

      const [upBtn, downBtn] = article.querySelectorAll(".vote-btn");
      const scoreEl = article.querySelector(".vote-score");

      upBtn.addEventListener("click", () => {
        p.upvotes++;
        save(KEYS.posts, posts);
        scoreEl.textContent = p.upvotes;
      });

      downBtn.addEventListener("click", () => {
        p.upvotes--;
        save(KEYS.posts, posts);
        scoreEl.textContent = p.upvotes;
      });

      postList.appendChild(article);
    });
  }

  postForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = postTitleInput.value.trim();
    const body = postBodyInput.value.trim();

    if (!title) {
      alert("Please enter a title for your post.");
      return;
    }

    const anon = document.getElementById("postAnon").checked;

    const allUsers = JSON.parse(localStorage.getItem("users") || "[]");
    const currentEmail = localStorage.getItem("currentUser");
    const theUser = allUsers.find(u => u.email === currentEmail);

    const newPost = {
      id,
      title,
      body,
      community: activeCommunityId,
      created: Date.now(),
      upvotes: 0,
      authorName: anon ? "Anonymous" : (theUser?.name || "Unknown"),
      anonymous: anon
    };


    posts.push(newPost);
    save(KEYS.posts, posts);

    postTitleInput.value = "";
    postBodyInput.value = "";

    renderPosts();
  });

  postSortSelect?.addEventListener("change", renderPosts);
  postSearchInput?.addEventListener("input", renderPosts);

  // =====================================================
  // People + DM
  // =====================================================

  function renderPeople() {
    peopleList.innerHTML = "";

    people.forEach((p) => {
      const li = document.createElement("li");
      li.className = "people-item";
      li.dataset.id = p.id;

      const initials = p.name
        .split(" ")
        .map((x) => x[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();

      li.innerHTML = `
        <div class="people-avatar">${initials}</div>
        <div class="people-text">
          <div class="people-name">${p.name}</div>
          <div class="people-role">${p.role}</div>
        </div>
      `;

      li.addEventListener("click", () => openDm(p.id));

      peopleList.appendChild(li);
    });
  }

  function ensureDmThread(personId) {
    if (!dms[personId]) {
      dms[personId] = [];
      save(KEYS.dms, dms);
    }
    return dms[personId];
  }

  function openDm(personId) {
    activePersonId = personId;
    const person = people.find((p) => p.id === personId);
    if (!person) return;

    dmUserName.textContent = person.name;
    dmUserHandle.textContent = person.handle;
    dmProfile.textContent = person.bio;

    renderDmMessages();
  }

  function renderDmMessages() {
    dmMessages.innerHTML = "";

    if (!activePersonId) {
      dmMessages.innerHTML =
        '<div class="dm-empty muted small">Select someone from the list to start a DM.</div>';
      return;
    }

    const thread = ensureDmThread(activePersonId);
    if (!thread.length) {
      dmMessages.innerHTML =
        '<div class="dm-empty muted small">No messages yet. Say hi!</div>';
      return;
    }

    thread.forEach((m) => {
      const wrapper = document.createElement("div");
      wrapper.className = "dm-message " + (m.fromMe ? "me" : "them");

      wrapper.innerHTML = `
        <div class="dm-bubble">${m.text.replace(/\n/g, "<br>")}</div>
        <div class="dm-time">${new Date(m.time).toLocaleString()}</div>
      `;

      dmMessages.appendChild(wrapper);
    });

    dmMessages.scrollTop = dmMessages.scrollHeight;
  }

  dmForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = dmInput.value.trim();
    if (!text || !activePersonId) return;

    const thread = ensureDmThread(activePersonId);
    thread.push({
      text,
      time: Date.now(),
      fromMe: true,
    });

    save(KEYS.dms, dms);
    dmInput.value = "";
    renderDmMessages();
  });

  // =====================================================
  // Initial render
  // =====================================================
  renderCommunitySelect();
  renderCommunities();
  renderPosts();
  renderPeople();
  renderDmMessages();
});
