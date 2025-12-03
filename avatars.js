//avatar.js

document.addEventListener("DOMContentLoaded", () => {
  // --- Grab main pieces of the cartoon avatar ---
  const avatarBase =
    document.getElementById("avatarBase") ||
    document.querySelector(".avatar-base");
  const avatarFace = document.querySelector(".avatar-face");
  const avatarHair = document.querySelector(".avatar-hair");
  const avatarBody = document.querySelector(".avatar-body");
  const avatarImagePreview = document.getElementById("avatarImagePreview");
  const avatarImageInput = document.getElementById("avatarImageInput");

  const resetBtn = document.getElementById("resetAvatarBtn");
  const saveAvatarBtn = document.getElementById("saveAvatarBtn");

  if (!avatarBase || !avatarFace || !avatarHair || !avatarBody) {
    console.warn("Avatar builder: missing base elements");
    return;
  }

  // ----------------- helpers: storage key -----------------
  function getCurrentUser() {
    // In your app, currentUser is an email string
    try {
      const raw = localStorage.getItem("currentUser");
      if (!raw) return null;
      // might be just "email@x.com" or JSON, so parse carefully
      try {
        const parsed = JSON.parse(raw);
        return parsed;
      } catch {
        // plain string
        return raw;
      }
    } catch {
      return null;
    }
  }

  function getAvatarStorageKey() {
    const user = getCurrentUser();
    if (user && typeof user === "object" && user.email) {
      return `newrootsAvatar_${user.email}`;
    }
    // default for guest / email-string case
    return "newrootsAvatar_default";
  }

  const STORAGE_KEY = getAvatarStorageKey();

  // ----------------- helpers: UI ↔ state -----------------
  function getCheckedValue(name) {
    const el = document.querySelector(`input[name="${name}"]:checked`);
    return el ? el.value : null;
  }

  function setRadioChecked(name, value) {
    const radios = document.querySelectorAll(`input[name="${name}"]`);
    radios.forEach((r) => {
      if (r.value === value) r.checked = true;
    });
  }

  function getCurrentState(overrides = {}) {
    const complexion = getCheckedValue("complexion") || "#f5c6a5";
    const hairColor = getCheckedValue("hairColor") || "#2d2b29";
    const outfit = getCheckedValue("outfit") || "#2f6fed";
    const hairstyle = getCheckedValue("hairstyle") || "short";
    const baseModel = getCheckedValue("baseModel") || "neutral";

    const usingImage = avatarImagePreview && avatarImagePreview.style.display === "block";

    return {
      mode: usingImage ? "image" : "builder",
      imageData: usingImage ? avatarImagePreview.src : null,
      skinColor: complexion,
      hairColor,
      shirtColor: outfit,
      hairstyle,
      baseModel,
      ...overrides,
    };
  }

  function applyState(state) {
    const skin = state.skinColor || "#f5c6a5";
    const hair = state.hairColor || "#2d2b29";
    const shirt = state.shirtColor || "#2f6fed";

    avatarFace.style.background = skin;
    avatarHair.style.background = hair;
    avatarBody.style.background = shirt;

    // builder vs image mode
    if (state.mode === "image" && state.imageData) {
      avatarBase.style.display = "none";
      avatarImagePreview.style.display = "block";
      avatarImagePreview.src = state.imageData;
    } else {
      avatarBase.style.display = "flex";
      avatarImagePreview.style.display = "none";
      avatarImagePreview.src = "";
    }

    // update radios to match state (if they exist)
    setRadioChecked("complexion", skin);
    setRadioChecked("hairColor", hair);
    setRadioChecked("outfit", shirt);
    setRadioChecked("hairstyle", state.hairstyle || "short");
    setRadioChecked("baseModel", state.baseModel || "neutral");
  }

  // ----------------- load / save -----------------
  function saveState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn("Avatar builder: failed to save state", e);
    }
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch (e) {
      console.warn("Avatar builder: failed to load state", e);
      return null;
    }
  }

  // ----------------- initialise -----------------
  const existing = loadState();
  if (existing) {
    applyState(existing);
  } else {
    const defaultState = {
      mode: "builder",
      imageData: null,
      skinColor: "#f5c6a5",
      hairColor: "#2d2b29",
      shirtColor: "#2f6fed",
      hairstyle: "short",
      baseModel: "neutral",
    };
    applyState(defaultState);
    saveState(defaultState);
  }

  // ----------------- event wiring -----------------
  function handleOptionsChange() {
    const state = getCurrentState({ mode: "builder", imageData: null });
    applyState(state);
    saveState(state);
  }

  ["baseModel", "complexion", "hairstyle", "hairColor", "outfit"].forEach(
    (group) => {
      const radios = document.querySelectorAll(`input[name="${group}"]`);
      radios.forEach((r) => {
        r.addEventListener("change", handleOptionsChange);
      });
    }
  );

  // Image upload
  if (avatarImageInput && avatarImagePreview) {
    avatarImageInput.addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = (ev) => {
        avatarBase.style.display = "none";
        avatarImagePreview.style.display = "block";
        avatarImagePreview.src = ev.target.result;

        const state = getCurrentState({
          mode: "image",
          imageData: ev.target.result,
        });
        saveState(state);
      };
      reader.readAsDataURL(file);
    });
  }

  // Reset button → default cartoon
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      const defaultState = {
        mode: "builder",
        imageData: null,
        skinColor: "#f5c6a5",
        hairColor: "#2d2b29",
        shirtColor: "#2f6fed",
        hairstyle: "short",
        baseModel: "neutral",
      };
      applyState(defaultState);
      saveState(defaultState);
      if (avatarImageInput) avatarImageInput.value = "";
    });
  }

  // Save Avatar (Coming Soon) → just info for now
  if (saveAvatarBtn) {
    saveAvatarBtn.disabled = true;
    saveAvatarBtn.addEventListener("click", () => {
      alert("Avatar sync to your account is coming soon.");
    });
  }
});