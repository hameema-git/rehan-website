// ============================================================
// EASY CUSTOMIZATION CONFIG - Edit these details for your nephew!
// ============================================================
const CONFIG = {
  name: "Rehux",
  handle: "@pvt.rehux__",
  avatarUrl: "photos/avatar.jpg", // Replace with his real photo anytime
  avatarEmoji: "😎",
  tagline: "6th Grade Legend • Photo Collector • Arcade Champ 🎮📸",
  birthdayISO: "2026-12-10T00:00:00",
  enableBirthdayLock: false, // Set to true before Dec 10 if you want it locked until midnight
  powerStats: [
    "⚡ Speed: 99",
    "📸 Camera: MAX",
    "🎮 Gaming: 100",
    "🍕 Snack Power: ∞"
  ],
  stories: [
    { id: "trips", label: "Drip", emoji: "🕶️", gradient: "linear-gradient(135deg, #2563eb, #06b6d4)", image: "photos/selfie.jpg", caption: "City lights & main-character selfie vibes!" },
    { id: "gaming", label: "Gaming", emoji: "🎮", gradient: "linear-gradient(135deg, #7c3aed, #ec4899)", image: "photos/gaming.jpg", caption: "Late-night victory royales & #1 high scores." },
    { id: "squad", label: "Profile", emoji: "⚡", gradient: "linear-gradient(135deg, #f59e0b, #ef4444)", image: "photos/avatar.jpg", caption: "Official @pvt.rehux__ Star Zone avatar!" },
    { id: "bday", label: "Dec 10", emoji: "🎂", gradient: "linear-gradient(135deg, #10b981, #3b82f6)", image: "photos/birthday.jpg", caption: "Level 12 unlocked on December 10!" }
  ],
  photos: [
    { id: "p1", title: "Main Character Energy", emoji: "📸", gradient: "linear-gradient(135deg, #ff4d8d, #7c3aed)", image: "photos/selfie.jpg", caption: "Neon city selfie mode ON.", likes: 42 },
    { id: "p2", title: "Arcade Champion", emoji: "🕹️", gradient: "linear-gradient(135deg, #8b5cf6, #06b6d4)", image: "photos/gaming.jpg", caption: "Victory streak unlocked! Try beating my score.", likes: 55 },
    { id: "p3", title: "Level 12 Incoming", emoji: "👑", gradient: "linear-gradient(135deg, #ec4899, #f59e0b)", image: "photos/birthday.jpg", caption: "Birthday mode activated for Dec 10!", likes: 64 },
    { id: "p4", title: "Official Star Avatar", emoji: "😎", gradient: "linear-gradient(135deg, #0ea5e9, #6366f1)", image: "photos/avatar.jpg", caption: "Verified @pvt.rehux__ profile drop.", likes: 49 },
    { id: "p5", title: "Add Squad Pic", emoji: "🤙", gradient: "linear-gradient(135deg, #14b8a6, #3b82f6)", image: "", caption: "Swap in a real squad photo here!", likes: 38 },
    { id: "p6", title: "Add Trip Pic", emoji: "✈️", gradient: "linear-gradient(135deg, #f97316, #eab308)", image: "", caption: "Swap in a favourite family trip photo here!", likes: 29 }
  ],
  starterLeaderboard: [
    { name: "Rehux", score: 180, isStar: true },
    { name: "Aarav", score: 130 },
    { name: "Zayn", score: 110 },
    { name: "Kabir", score: 85 }
  ],
  starterWishes: [
    { author: "Uncle", emoji: "⚡", text: "Happy 12th Birthday! Built this Star Zone just for you — show your squad!" },
    { author: "Family", emoji: "🎂", text: "Level 12 unlocked! Keep shining and smiling!" }
  ]
};

// ============================================================
// STATE & STORAGE HELPERS
// ============================================================
const STORAGE_KEYS = {
  leaderboard: "rehux_star_leaderboard_v1",
  wishes: "rehux_star_wishes_v1",
  likes: "rehux_star_likes_v1"
};

let soundEnabled = true;
let audioCtx = null;

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in private mode
  }
}

let leaderboard = loadJSON(STORAGE_KEYS.leaderboard, CONFIG.starterLeaderboard);
let wishes = loadJSON(STORAGE_KEYS.wishes, CONFIG.starterWishes);
let savedLikes = loadJSON(STORAGE_KEYS.likes, {});

// ============================================================
// SOUND EFFECTS (Web Audio API - Zero external files)
// ============================================================
function playTone(freq, duration = 0.08, type = "sine") {
  if (!soundEnabled) return;
  try {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  } catch {
    // Audio blocked or unsupported
  }
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.remove("hidden");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toast.classList.add("hidden"), 2300);
}

// ============================================================
// PROFILE, STORIES & PHOTO GRID
// ============================================================
function initProfile() {
  document.title = `${CONFIG.name} Star Zone ★ Official Page`;
  document.getElementById("nav-handle").textContent = CONFIG.handle;
  document.getElementById("profile-name").textContent = CONFIG.name;
  document.getElementById("profile-tagline").textContent = CONFIG.tagline;
  document.getElementById("wish-target-name").textContent = CONFIG.name;
  document.getElementById("stat-posts").textContent = CONFIG.photos.length;
  document.getElementById("game-overlay-title").textContent = `Can you beat ${CONFIG.name}?`;

  const avatarEl = document.getElementById("avatar-display");
  if (CONFIG.avatarUrl) {
    const img = document.createElement("img");
    img.src = CONFIG.avatarUrl;
    img.alt = CONFIG.name;
    avatarEl.appendChild(img);
  } else {
    avatarEl.textContent = CONFIG.avatarEmoji;
  }

  const statsEl = document.getElementById("power-stats");
  CONFIG.powerStats.forEach((label) => {
    const pill = document.createElement("span");
    pill.className = "power-pill";
    pill.textContent = label;
    statsEl.appendChild(pill);
  });
}

function renderStories() {
  const row = document.getElementById("stories-row");
  row.innerHTML = "";
  CONFIG.stories.forEach((story) => {
    const btn = document.createElement("button");
    btn.className = "story-btn";
    btn.type = "button";

    const ring = document.createElement("div");
    ring.className = "story-circle";

    const inner = document.createElement("div");
    inner.className = "story-circle-inner";
    if (story.image) {
      const img = document.createElement("img");
      img.src = story.image;
      img.alt = story.label;
      inner.appendChild(img);
    } else {
      inner.textContent = story.emoji;
    }

    const label = document.createElement("span");
    label.textContent = story.label;

    ring.appendChild(inner);
    btn.append(ring, label);
    btn.addEventListener("click", () => openLightbox({
      id: `story_${story.id}`,
      title: `${story.label} Highlight`,
      emoji: story.emoji,
      gradient: story.gradient,
      image: story.image,
      caption: story.caption,
      likes: 25
    }));
    row.appendChild(btn);
  });
}

function getLikes(item) {
  return typeof savedLikes[item.id] === "number" ? savedLikes[item.id] : item.likes;
}

function renderPhotos() {
  const grid = document.getElementById("photo-grid");
  grid.innerHTML = "";
  CONFIG.photos.forEach((photo) => {
    const tile = document.createElement("button");
    tile.className = "photo-tile";
    tile.type = "button";

    if (photo.image) {
      const img = document.createElement("img");
      img.src = photo.image;
      img.alt = photo.title;
      tile.appendChild(img);
    } else {
      const ph = document.createElement("div");
      ph.className = "photo-placeholder";
      ph.style.background = photo.gradient;

      const em = document.createElement("span");
      em.className = "ph-emoji";
      em.textContent = photo.emoji;

      const lb = document.createElement("span");
      lb.className = "ph-label";
      lb.textContent = photo.title;

      ph.append(em, lb);
      tile.appendChild(ph);
    }

    const badge = document.createElement("span");
    badge.className = "photo-like-badge";
    badge.textContent = `❤️ ${getLikes(photo)}`;
    tile.appendChild(badge);

    tile.addEventListener("click", () => openLightbox(photo));
    grid.appendChild(tile);
  });
}

// ============================================================
// LIGHTBOX MODAL
// ============================================================
let activeLightboxItem = null;

function openLightbox(item) {
  activeLightboxItem = item;
  const media = document.getElementById("lightbox-media");
  media.innerHTML = "";
  media.style.background = item.gradient || "#1c2238";

  if (item.image) {
    const img = document.createElement("img");
    img.src = item.image;
    img.alt = item.title;
    media.appendChild(img);
  } else {
    const wrap = document.createElement("div");
    wrap.className = "photo-placeholder";
    const em = document.createElement("span");
    em.style.fontSize = "4rem";
    em.textContent = item.emoji || "★";
    const lb = document.createElement("span");
    lb.style.fontSize = "1rem";
    lb.style.fontWeight = "700";
    lb.textContent = item.title;
    wrap.append(em, lb);
    media.appendChild(wrap);
  }

  document.getElementById("lightbox-title").textContent = item.title;
  document.getElementById("lightbox-caption").textContent = item.caption;
  document.getElementById("lightbox-likes").textContent = getLikes(item);
  document.getElementById("lightbox").classList.remove("hidden");
  playTone(540, 0.06);
}

function initLightbox() {
  const modal = document.getElementById("lightbox");
  document.getElementById("lightbox-close").addEventListener("click", () => {
    modal.classList.add("hidden");
  });
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.add("hidden");
  });
  document.getElementById("lightbox-like-btn").addEventListener("click", () => {
    if (!activeLightboxItem) return;
    const next = getLikes(activeLightboxItem) + 1;
    savedLikes[activeLightboxItem.id] = next;
    saveJSON(STORAGE_KEYS.likes, savedLikes);
    document.getElementById("lightbox-likes").textContent = next;
    renderPhotos();
    playTone(760, 0.08, "triangle");
  });
}

// ============================================================
// TABS & SHARE
// ============================================================
function switchTab(tabName) {
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    const active = btn.dataset.tab === tabName;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-selected", String(active));
  });
  document.querySelectorAll(".tab-panel").forEach((panel) => {
    panel.classList.toggle("active", panel.id === `tab-${tabName}`);
  });
}

function initNavigation() {
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });
  document.querySelectorAll("[data-jump-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      switchTab(btn.dataset.jumpTab);
      document.querySelector(".tabs").scrollIntoView({ behavior: "smooth" });
    });
  });

  document.getElementById("sound-toggle").addEventListener("click", (e) => {
    soundEnabled = !soundEnabled;
    e.currentTarget.textContent = soundEnabled ? "🔊" : "🔇";
    if (soundEnabled) playTone(620, 0.06);
  });

  document.getElementById("copy-link-btn").addEventListener("click", async () => {
    const shareUrl = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: `${CONFIG.name} Star Zone`, url: shareUrl });
        return;
      }
      await navigator.clipboard.writeText(shareUrl);
      showToast("Link copied! Ready to send to friends 🎉");
    } catch {
      showToast("Share this page URL with friends!");
    }
  });
}

// ============================================================
// COUNTDOWN LOCK (DEC 10)
// ============================================================
function updateCountdown() {
  const target = new Date(CONFIG.birthdayISO).getTime();
  const diff = Math.max(0, target - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);

  document.getElementById("cd-days").textContent = String(days).padStart(2, "0");
  document.getElementById("cd-hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("cd-mins").textContent = String(mins).padStart(2, "0");
  document.getElementById("cd-secs").textContent = String(secs).padStart(2, "0");

  return diff === 0;
}

function initLockOverlay() {
  const overlay = document.getElementById("lock-overlay");
  const isUnlockedByDate = updateCountdown();

  if (CONFIG.enableBirthdayLock && !isUnlockedByDate) {
    overlay.classList.remove("hidden");
  }

  setInterval(updateCountdown, 1000);

  document.getElementById("lock-preview-btn").addEventListener("click", () => {
    overlay.classList.remove("hidden");
  });
  document.getElementById("unlock-preview-btn").addEventListener("click", () => {
    overlay.classList.add("hidden");
    playTone(680, 0.09, "triangle");
  });
}

// ============================================================
// MINI-GAME: STAR CATCHER + LEADERBOARD
// ============================================================
const canvas = document.getElementById("game-canvas");
const ctx = canvas.getContext("2d");

let gameState = {
  running: false,
  score: 0,
  timeLeft: 20,
  items: [],
  popups: [],
  lastSpawn: 0,
  timerInterval: null,
  rafId: null
};

const ITEM_TYPES = [
  { emoji: "⭐", points: 10, radius: 22, speed: 2.3, weight: 0.62 },
  { emoji: "👑", points: 25, radius: 24, speed: 3.1, weight: 0.18 },
  { emoji: "💣", points: -20, radius: 22, speed: 2.7, weight: 0.20 }
];

function pickItemType() {
  const r = Math.random();
  let sum = 0;
  for (const t of ITEM_TYPES) {
    sum += t.weight;
    if (r <= sum) return t;
  }
  return ITEM_TYPES[0];
}

function spawnItem() {
  const t = pickItemType();
  gameState.items.push({
    ...t,
    x: 34 + Math.random() * (canvas.width - 68),
    y: -24,
    vy: t.speed + Math.random() * 1.4
  });
}

function renderLeaderboard() {
  const sorted = [...leaderboard].sort((a, b) => b.score - a.score).slice(0, 7);
  const list = document.getElementById("leaderboard-list");
  list.innerHTML = "";

  const topScore = sorted.length ? sorted[0].score : 0;
  document.getElementById("champ-score-label").textContent = topScore;

  sorted.forEach((entry, idx) => {
    const li = document.createElement("li");
    li.className = `lb-row${idx === 0 ? " is-champ" : ""}`;

    const left = document.createElement("div");
    left.className = "lb-left";

    const rank = document.createElement("span");
    rank.className = "lb-rank";
    rank.textContent = idx === 0 ? "👑" : `#${idx + 1}`;

    const name = document.createElement("span");
    name.textContent = entry.name;

    left.append(rank, name);

    const score = document.createElement("span");
    score.className = "lb-score";
    score.textContent = `${entry.score} pts`;

    li.append(left, score);
    list.appendChild(li);
  });
}

function gameLoop(timestamp) {
  if (!gameState.running) return;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Spawn items roughly every 460ms
  if (timestamp - gameState.lastSpawn > 460) {
    spawnItem();
    gameState.lastSpawn = timestamp;
  }

  // Update & draw falling targets
  gameState.items = gameState.items.filter((item) => {
    item.y += item.vy;
    ctx.font = "32px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(item.emoji, item.x, item.y);
    return item.y < canvas.height + 30;
  });

  // Update & draw score popups
  gameState.popups = gameState.popups.filter((p) => {
    p.y -= 1.2;
    p.alpha -= 0.03;
    ctx.save();
    ctx.globalAlpha = Math.max(0, p.alpha);
    ctx.font = "bold 18px sans-serif";
    ctx.fillStyle = p.points > 0 ? "#00e5ff" : "#ff4d8d";
    ctx.textAlign = "center";
    ctx.fillText(p.points > 0 ? `+${p.points}` : `${p.points}`, p.x, p.y);
    ctx.restore();
    return p.alpha > 0;
  });

  gameState.rafId = requestAnimationFrame(gameLoop);
}

function endGame() {
  gameState.running = false;
  clearInterval(gameState.timerInterval);
  cancelAnimationFrame(gameState.rafId);

  const overlay = document.getElementById("game-overlay");
  document.getElementById("game-overlay-title").textContent = `Time's Up! Score: ${gameState.score}`;
  const champ = [...leaderboard].sort((a, b) => b.score - a.score)[0];
  const beatChamp = champ && gameState.score > champ.score;
  document.getElementById("game-overlay-text").textContent = beatChamp
    ? `🔥 NEW RECORD! You beat ${champ.name}!`
    : `Save your score below or try again!`;

  document.getElementById("start-game-btn").textContent = "↻ Play Again";
  overlay.classList.remove("hidden");
  document.getElementById("score-form").classList.remove("hidden");
  playTone(beatChamp ? 880 : 440, 0.16, "triangle");
}

function startGame() {
  clearInterval(gameState.timerInterval);
  cancelAnimationFrame(gameState.rafId);

  gameState = {
    running: true,
    score: 0,
    timeLeft: 20,
    items: [],
    popups: [],
    lastSpawn: 0,
    timerInterval: null,
    rafId: null
  };

  document.getElementById("game-score").textContent = "0";
  document.getElementById("game-time").textContent = "20";
  document.getElementById("game-overlay").classList.add("hidden");
  document.getElementById("score-form").classList.add("hidden");
  playTone(520, 0.08, "triangle");

  gameState.timerInterval = setInterval(() => {
    gameState.timeLeft -= 1;
    document.getElementById("game-time").textContent = gameState.timeLeft;
    if (gameState.timeLeft <= 0) {
      endGame();
    }
  }, 1000);

  gameState.rafId = requestAnimationFrame(gameLoop);
}

function initGame() {
  renderLeaderboard();
  document.getElementById("start-game-btn").addEventListener("click", startGame);

  canvas.addEventListener("pointerdown", (e) => {
    if (!gameState.running) return;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY;

    for (let i = gameState.items.length - 1; i >= 0; i--) {
      const item = gameState.items[i];
      const dist = Math.hypot(item.x - x, item.y - y);
      if (dist <= item.radius + 14) {
        gameState.score = Math.max(0, gameState.score + item.points);
        document.getElementById("game-score").textContent = gameState.score;
        gameState.popups.push({ x: item.x, y: item.y, points: item.points, alpha: 1 });
        gameState.items.splice(i, 1);

        if (item.points > 0) {
          playTone(item.points >= 25 ? 920 : 660, 0.07, "triangle");
        } else {
          playTone(180, 0.14, "sawtooth");
        }
        break;
      }
    }
  });

  document.getElementById("score-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const input = document.getElementById("player-name-input");
    const name = input.value.trim();
    if (!name) return;

    leaderboard.push({ name, score: gameState.score });
    leaderboard.sort((a, b) => b.score - a.score);
    leaderboard = leaderboard.slice(0, 10);
    saveJSON(STORAGE_KEYS.leaderboard, leaderboard);

    input.value = "";
    document.getElementById("score-form").classList.add("hidden");
    renderLeaderboard();
    showToast(`Score saved for ${name}! 🏆`);
  });
}

// ============================================================
// BIRTHDAY WISHES WALL
// ============================================================
function renderWishes() {
  const list = document.getElementById("wishes-list");
  list.innerHTML = "";
  wishes.forEach((w) => {
    const card = document.createElement("article");
    card.className = "wish-card";

    const top = document.createElement("div");
    top.className = "wish-top";

    const author = document.createElement("span");
    author.className = "wish-author";
    author.textContent = `${w.emoji} ${w.author}`;

    top.appendChild(author);

    const text = document.createElement("p");
    text.className = "wish-text";
    text.textContent = w.text;

    card.append(top, text);
    list.appendChild(card);
  });
}

function initWishes() {
  renderWishes();
  document.getElementById("wish-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const authorEl = document.getElementById("wish-author");
    const emojiEl = document.getElementById("wish-emoji");
    const msgEl = document.getElementById("wish-message");

    const author = authorEl.value.trim();
    const text = msgEl.value.trim();
    if (!author || !text) return;

    wishes.unshift({ author, emoji: emojiEl.value, text });
    saveJSON(STORAGE_KEYS.wishes, wishes);
    authorEl.value = "";
    msgEl.value = "";
    renderWishes();
    playTone(720, 0.08, "triangle");
    showToast("Birthday wish posted! 🎉");
  });
}

// ============================================================
// BOOTSTRAP
// ============================================================
initProfile();
renderStories();
renderPhotos();
initLightbox();
initNavigation();
initLockOverlay();
initGame();
initWishes();
