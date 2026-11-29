// ============================================================
// EASY CUSTOMIZATION CONFIG - Edit these details for P M Rehan!
// ============================================================
const CONFIG = {
  name: "P M Rehan",
  handle: "REHAN • STAR HQ",
  avatarUrl: "photos/avatar.jpg", // 3D Star HQ avatar
  avatarEmoji: "😎",
  tagline: "6th Grade Champ • 3-Game Arcade Boss • Dec 10 Birthday Star",
  birthdayISO: "2026-12-10T00:00:00",
  enableBirthdayLock: false, // Set to true only if you want the whole site locked before Dec 10
  birthdaySurpriseMessage: "Happy 12th Birthday, P M Rehan! You officially leveled up to LVL 12 today — keep shining, gaming, and leading the squad!",
  birthdayMythicCard: {
    id: "p7_mythic",
    rarity: "MYTHIC",
    featured: true,
    title: "Level 12 Mythic Crown",
    emoji: "👑",
    image: "photos/birthday.jpg",
    caption: "Secret Dec 10 Birthday Drop unlocked! Official Level 12 Champion card.",
    likes: 120
  },
  powerStats: [
    { label: "🎮 Arcade Rank", value: "#1 Champ" },
    { label: "⚡ Speed", value: "99 MAX" },
    { label: "🕹️ Mini-Games", value: "3 Modes" },
    { label: "🎂 Level Up", value: "Dec 10" }
  ],
  photos: [
    { id: "p1", rarity: "LEGENDARY", featured: true, title: "Arcade Champion", emoji: "🕹️", image: "photos/gaming.jpg", caption: "Victory streak unlocked! Beat P M Rehan's score in the 3-Game Arcade.", likes: 64 },
    { id: "p2", rarity: "EPIC", title: "Neon City Drip", emoji: "📸", image: "photos/selfie.jpg", caption: "Main-character vibes under the city lights.", likes: 48 },
    { id: "p3", rarity: "LEGENDARY", title: "Level 12 Drop", emoji: "👑", image: "photos/birthday.jpg", caption: "Level 12 birthday crown mode activated for Dec 10!", likes: 72 },
    { id: "p4", rarity: "RARE", title: "Player #01 Avatar", emoji: "😎", image: "photos/avatar.jpg", caption: "Official P M Rehan Star HQ profile card.", likes: 49 },
    { id: "p5", rarity: "EPIC", title: "Street Vibes", emoji: "🤙", image: "photos/squad.jpg", caption: "Neon street mode activated!", likes: 58 },
    { id: "p6", rarity: "RARE", title: "Skyline Adventure", emoji: "✈️", image: "photos/trip.jpg", caption: "Sunset lookout over the futuristic skyline.", likes: 51 }
  ],
  starterLeaderboards: {
    catcher: [
      { name: "P M Rehan", score: 180, isStar: true },
      { name: "Aarav", score: 130 },
      { name: "Zayn", score: 110 },
      { name: "Kabir", score: 85 }
    ],
    racing: [
      { name: "P M Rehan", score: 320, isStar: true },
      { name: "Aarav", score: 250 },
      { name: "Kabir", score: 190 },
      { name: "Zayn", score: 140 }
    ],
    shooter: [
      { name: "P M Rehan", score: 350, isStar: true },
      { name: "Zayn", score: 270 },
      { name: "Aarav", score: 210 },
      { name: "Kabir", score: 150 }
    ]
  },
  starterWishes: [
    { author: "Uncle", emoji: "⚡", text: "Happy 12th Birthday P M Rehan! Built this Star HQ just for you — challenge your friends!" },
    { author: "Family", emoji: "🎂", text: "Level 12 unlocked on Dec 10! Keep shining and winning!" }
  ]
};

// ============================================================
// STATE & STORAGE HELPERS
// ============================================================
const STORAGE_KEYS = {
  leaderboards: "rehan_star_hq_leaderboards_v3",
  wishes: "rehan_star_hq_wishes_v2",
  likes: "rehan_star_hq_likes_v2",
  surpriseSeen: "rehan_star_hq_surprise_seen_v1"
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

let leaderboards = loadJSON(STORAGE_KEYS.leaderboards, CONFIG.starterLeaderboards);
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
// PLAYER HERO & BENTO COLLECTIBLE CARDS
// ============================================================
function initProfile() {
  document.title = `${CONFIG.name} • Level 12 Star HQ`;
  document.getElementById("nav-handle").textContent = CONFIG.handle;
  document.getElementById("profile-name").textContent = CONFIG.name;
  document.getElementById("profile-tagline").textContent = CONFIG.tagline;
  document.getElementById("wish-target-name").textContent = CONFIG.name;
  document.getElementById("vault-count").textContent = `${CONFIG.photos.length} Cards Unlocked`;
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
  statsEl.innerHTML = "";
  CONFIG.powerStats.forEach((stat) => {
    const tile = document.createElement("div");
    tile.className = "bento-stat-tile";

    const lbl = document.createElement("span");
    lbl.textContent = stat.label;

    const val = document.createElement("strong");
    val.textContent = stat.value;

    tile.append(lbl, val);
    statsEl.appendChild(tile);
  });
}

function getLikes(item) {
  return typeof savedLikes[item.id] === "number" ? savedLikes[item.id] : item.likes;
}

function isBirthdayUnlocked() {
  const params = new URLSearchParams(window.location.search);
  if (params.get("bday") === "1") return true;
  return Date.now() >= new Date(CONFIG.birthdayISO).getTime();
}

function getVisibleCards() {
  return isBirthdayUnlocked()
    ? [CONFIG.birthdayMythicCard, ...CONFIG.photos]
    : CONFIG.photos;
}

function rarityClass(rarity) {
  if (rarity === "MYTHIC") return "rarity-pill is-mythic";
  if (rarity === "LEGENDARY") return "rarity-pill is-legendary";
  if (rarity === "EPIC") return "rarity-pill is-epic";
  return "rarity-pill";
}

function renderCards() {
  const grid = document.getElementById("bento-grid");
  grid.innerHTML = "";
  const cards = getVisibleCards();
  document.getElementById("vault-count").textContent = `${cards.length} Cards Unlocked`;

  cards.forEach((card) => {
    const btn = document.createElement("button");
    btn.className = `bento-card${card.featured ? " is-featured" : ""}`;
    btn.type = "button";

    const img = document.createElement("img");
    img.src = card.image;
    img.alt = card.title;
    btn.appendChild(img);

    const overlay = document.createElement("div");
    overlay.className = "bento-card-overlay";

    const meta = document.createElement("div");
    const rarity = document.createElement("span");
    rarity.className = rarityClass(card.rarity);
    rarity.textContent = card.rarity || "RARE";

    const title = document.createElement("span");
    title.className = "card-title-text";
    title.textContent = card.title;

    meta.append(rarity, title);

    const hype = document.createElement("span");
    hype.className = "card-hype-badge";
    hype.textContent = `⚡ ${getLikes(card)}`;

    overlay.append(meta, hype);
    btn.appendChild(overlay);
    btn.addEventListener("click", () => openLightbox(card));
    grid.appendChild(btn);
  });
}

// ============================================================
// COLLECTIBLE CARD SHOWCASE MODAL
// ============================================================
let activeLightboxItem = null;

function openLightbox(item) {
  activeLightboxItem = item;
  const media = document.getElementById("lightbox-media");
  media.innerHTML = "";

  const img = document.createElement("img");
  img.src = item.image;
  img.alt = item.title;
  media.appendChild(img);

  const rarityEl = document.getElementById("lightbox-rarity");
  rarityEl.className = rarityClass(item.rarity);
  rarityEl.textContent = item.rarity || "RARE";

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
    renderCards();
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

  document.getElementById("wa-share-btn").addEventListener("click", () => {
    const cleanUrl = `${window.location.origin}${window.location.pathname}`;
    const msg = `🔥⚡ *P M REHAN's LEVEL 12 STAR HQ IS LIVE!* ⚡🔥\n\n🎮 *3 EPIC ARCADE GAMES:*\n🏎️ *Neon Turbo* (Speed Racing)\n🚀 *Star Blaster* (Space Shooter)\n⭐ *Star Catcher* (Reflex Challenge)\n\n🃏 *Collectible 3D Avatar Vault*\n📣 *Drop a Birthday Shoutout*\n🎁 *SECRET DEC 10 BIRTHDAY DROP* inside! 🎂👑\n\n💥 Can YOU beat my *#1 High Score*? Play now 👇\n${cleanUrl}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
  });

  document.getElementById("copy-link-btn").addEventListener("click", async () => {
    const shareUrl = `${window.location.origin}${window.location.pathname}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: `${CONFIG.name} • Star HQ`, url: shareUrl });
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
// DEC 10 BIRTHDAY COUNTDOWN + AUTOMATIC SURPRISE DROP
// ============================================================
function launchConfetti() {
  const c = document.getElementById("confetti-canvas");
  const cctx = c.getContext("2d");
  c.width = window.innerWidth;
  c.height = window.innerHeight;
  c.classList.remove("hidden");

  const colors = ["#00f0ff", "#a3e635", "#facc15", "#ff4d8d", "#ffffff"];
  const pieces = Array.from({ length: 90 }, () => ({
    x: Math.random() * c.width,
    y: -20 - Math.random() * c.height * 0.4,
    w: 6 + Math.random() * 6,
    h: 10 + Math.random() * 8,
    vx: (Math.random() - 0.5) * 3.5,
    vy: 2.8 + Math.random() * 4,
    rot: Math.random() * Math.PI,
    vr: (Math.random() - 0.5) * 0.16,
    color: colors[Math.floor(Math.random() * colors.length)]
  }));

  let frames = 0;
  function tick() {
    cctx.clearRect(0, 0, c.width, c.height);
    pieces.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vr;
      cctx.save();
      cctx.translate(p.x, p.y);
      cctx.rotate(p.rot);
      cctx.fillStyle = p.color;
      cctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      cctx.restore();
    });
    frames += 1;
    if (frames < 170) {
      requestAnimationFrame(tick);
    } else {
      cctx.clearRect(0, 0, c.width, c.height);
      c.classList.add("hidden");
    }
  }
  requestAnimationFrame(tick);
}

function playBirthdayFanfare() {
  [523, 659, 784, 1046].forEach((freq, i) => {
    setTimeout(() => playTone(freq, 0.14, "triangle"), i * 110);
  });
}

function openBirthdaySurprise() {
  document.getElementById("surprise-title").textContent = `HAPPY 12TH BIRTHDAY, ${CONFIG.name.toUpperCase()}! 👑`;
  document.getElementById("surprise-message").textContent = CONFIG.birthdaySurpriseMessage;
  document.getElementById("surprise-modal").classList.remove("hidden");
  launchConfetti();
  playBirthdayFanfare();
}

function applyUnlockedBirthdayUI() {
  document.getElementById("level-tag").textContent = "LVL 12 👑";
  document.getElementById("hq-badge").textContent = "🎂 BIRTHDAY STAR";
  document.getElementById("xp-title").textContent = "LEVEL 12 UNLOCKED!";
  document.getElementById("xp-percent").textContent = "100%";
  document.getElementById("xp-fill").style.width = "100%";

  const dropBtn = document.getElementById("bday-drop-btn");
  dropBtn.textContent = "🎂 Open Gift!";
  dropBtn.classList.add("is-unlocked");

  const bar = document.getElementById("bday-teaser-bar");
  bar.classList.add("is-unlocked");
  document.getElementById("bday-teaser-text").textContent = `👑 LEVEL 12 UNLOCKED • Happy Birthday ${CONFIG.name}!`;
  document.getElementById("bday-mini-cd").textContent = "OPEN 🎁";
}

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

  if (!isBirthdayUnlocked()) {
    const shortTimer = `${days}d ${String(hours).padStart(2, "0")}h ${String(mins).padStart(2, "0")}m`;
    document.getElementById("bday-drop-btn").textContent = `🎁 ${days}d ${String(hours).padStart(2, "0")}h`;
    document.getElementById("bday-mini-cd").textContent = shortTimer;
  }

  return diff === 0;
}

function initLockOverlay() {
  const overlay = document.getElementById("lock-overlay");
  const isUnlocked = isBirthdayUnlocked();

  updateCountdown();
  if (CONFIG.enableBirthdayLock && !isUnlocked) {
    overlay.classList.remove("hidden");
  }

  const dropBtn = document.getElementById("bday-drop-btn");
  const teaserBar = document.getElementById("bday-teaser-bar");
  const surpriseModal = document.getElementById("surprise-modal");

  const handleDropTrigger = () => {
    if (isBirthdayUnlocked()) {
      openBirthdaySurprise();
    } else {
      playTone(480, 0.08);
      showToast("🤫 Secret Level 12 Birthday Drop unlocks Dec 10 at midnight!");
    }
  };

  dropBtn.addEventListener("click", handleDropTrigger);
  teaserBar.addEventListener("click", handleDropTrigger);

  document.getElementById("surprise-close").addEventListener("click", () => {
    surpriseModal.classList.add("hidden");
  });
  document.getElementById("claim-surprise-btn").addEventListener("click", () => {
    surpriseModal.classList.add("hidden");
    renderCards();
    switchTab("cards");
    launchConfetti();
    playBirthdayFanfare();
    showToast("👑 Level 12 Mythic Card added to your Vault!");
  });

  document.getElementById("unlock-preview-btn").addEventListener("click", () => {
    overlay.classList.add("hidden");
    playTone(680, 0.09, "triangle");
  });

  let surpriseAutoShown = false;
  if (isUnlocked) {
    applyUnlockedBirthdayUI();
    renderCards();
    const forcePreview = new URLSearchParams(window.location.search).get("bday") === "1";
    const alreadySeen = loadJSON(STORAGE_KEYS.surpriseSeen, false);
    if (forcePreview || !alreadySeen) {
      surpriseAutoShown = true;
      if (!forcePreview) saveJSON(STORAGE_KEYS.surpriseSeen, true);
      setTimeout(openBirthdaySurprise, 450);
    }
  }

  setInterval(() => {
    const reachedZero = updateCountdown();
    if ((reachedZero || isBirthdayUnlocked()) && !surpriseAutoShown) {
      surpriseAutoShown = true;
      applyUnlockedBirthdayUI();
      renderCards();
      saveJSON(STORAGE_KEYS.surpriseSeen, true);
      openBirthdaySurprise();
    }
  }, 1000);
}

// ============================================================
// MINI-GAMES: CATCHER + NEON TURBO RACING + STAR BLASTER
// ============================================================
const canvas = document.getElementById("game-canvas");
const ctx = canvas.getContext("2d");

const GAME_MODES = {
  catcher: {
    title: "⚡ Star Catcher",
    shortLabel: "Catcher",
    desc: "Tap the falling stars & crowns in 20s. Avoid the bombs!",
    statLabel: "Time",
    initialStat: "20s",
    touchPad: false
  },
  racing: {
    title: "🏎️ Neon Turbo",
    shortLabel: "Neon Turbo",
    desc: "Switch lanes to dodge cars & grab ⚡ boosts! (Tap sides or ◀ ▶)",
    statLabel: "Shields",
    initialStat: "❤️❤️❤️",
    touchPad: true
  },
  shooter: {
    title: "🚀 Star Blaster",
    shortLabel: "Star Blaster",
    desc: "Slide or use ◀ ▶ to steer your starfighter & blast alien waves!",
    statLabel: "Shields",
    initialStat: "❤️❤️❤️",
    touchPad: true
  }
};

const CATCHER_ITEMS = [
  { emoji: "⭐", points: 10, radius: 22, speed: 2.3, weight: 0.62 },
  { emoji: "👑", points: 25, radius: 24, speed: 3.1, weight: 0.18 },
  { emoji: "💣", points: -20, radius: 22, speed: 2.7, weight: 0.20 }
];

const LANES = [105, 210, 315];

let currentMode = "catcher";
let inputState = { left: false, right: false, pointerActive: false };

let gameState = {
  running: false,
  score: 0,
  timeLeft: 20,
  lives: 3,
  invulnUntil: 0,
  items: [],
  popups: [],
  bullets: [],
  starsBg: Array.from({ length: 28 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    s: 1 + Math.random() * 2
  })),
  roadOffset: 0,
  lane: 1,
  playerX: 210,
  lastSpawn: 0,
  lastShot: 0,
  lastTickScore: 0,
  timerInterval: null,
  rafId: null
};

function getBoard(mode = currentMode) {
  if (!Array.isArray(leaderboards[mode])) {
    leaderboards[mode] = [...(CONFIG.starterLeaderboards[mode] || [])];
  }
  return leaderboards[mode];
}

function getTopScore(mode = currentMode) {
  const sorted = [...getBoard(mode)].sort((a, b) => b.score - a.score);
  return sorted.length ? sorted[0].score : 0;
}

function addPopup(x, y, text, color = "#00e5ff") {
  gameState.popups.push({ x, y, text, color, alpha: 1 });
}

function updatePopups() {
  gameState.popups = gameState.popups.filter((p) => {
    p.y -= 1.2;
    p.alpha -= 0.03;
    ctx.save();
    ctx.globalAlpha = Math.max(0, p.alpha);
    ctx.font = "bold 18px sans-serif";
    ctx.fillStyle = p.color;
    ctx.textAlign = "center";
    ctx.fillText(p.text, p.x, p.y);
    ctx.restore();
    return p.alpha > 0;
  });
}

function renderLives(lives) {
  return lives > 0 ? "❤️".repeat(lives) : "💔";
}

function renderLeaderboard() {
  const sorted = [...getBoard()].sort((a, b) => b.score - a.score).slice(0, 7);
  const list = document.getElementById("leaderboard-list");
  list.innerHTML = "";
  document.getElementById("lb-heading").textContent = `🏆 Hall of Fame • ${GAME_MODES[currentMode].shortLabel}`;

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

function stopCurrentGame() {
  gameState.running = false;
  clearInterval(gameState.timerInterval);
  cancelAnimationFrame(gameState.rafId);
}

function selectGameMode(mode) {
  if (!GAME_MODES[mode]) return;
  stopCurrentGame();
  currentMode = mode;
  const meta = GAME_MODES[mode];

  document.querySelectorAll(".game-mode-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.game === mode);
  });

  document.getElementById("game-title").textContent = meta.title;
  document.getElementById("game-desc").textContent = meta.desc;
  document.getElementById("game-score").textContent = "0";
  document.getElementById("game-stat-label").textContent = meta.statLabel;
  document.getElementById("game-stat-value").textContent = meta.initialStat;
  document.getElementById("touch-pad").classList.toggle("hidden", !meta.touchPad);
  document.getElementById("score-form").classList.add("hidden");

  document.getElementById("game-overlay-title").textContent = `Can you beat ${CONFIG.name}?`;
  document.getElementById("game-overlay-text").textContent = `Current #1 Score: ${getTopScore(mode)} pts`;
  document.getElementById("start-game-btn").textContent = "▶ Start Round";
  document.getElementById("game-overlay").classList.remove("hidden");

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  renderLeaderboard();
}

function endGame(reasonTitle = "Round Over!") {
  stopCurrentGame();

  const overlay = document.getElementById("game-overlay");
  document.getElementById("game-overlay-title").textContent = `${reasonTitle} Score: ${gameState.score}`;
  const champ = [...getBoard()].sort((a, b) => b.score - a.score)[0];
  const beatChamp = champ && gameState.score > champ.score;
  document.getElementById("game-overlay-text").textContent = beatChamp
    ? `🔥 NEW RECORD! You beat ${champ.name}!`
    : "Save your score below or try again!";

  document.getElementById("start-game-btn").textContent = "↻ Play Again";
  overlay.classList.remove("hidden");
  document.getElementById("score-form").classList.remove("hidden");
  playTone(beatChamp ? 880 : 320, 0.16, "triangle");
}

// --- Draw Helpers for Racing & Shooter ---
function drawNeonCar(x, y, bodyColor, glowColor, isPlayer) {
  ctx.save();
  ctx.translate(x, y);
  ctx.shadowColor = glowColor;
  ctx.shadowBlur = 12;

  // Car body
  ctx.fillStyle = bodyColor;
  ctx.beginPath();
  ctx.roundRect(-18, -28, 36, 56, 9);
  ctx.fill();

  // Windshield
  ctx.shadowBlur = 0;
  ctx.fillStyle = "#0b0d17";
  ctx.beginPath();
  ctx.roundRect(-13, isPlayer ? -14 : -4, 26, 16, 4);
  ctx.fill();

  // Headlights / taillights
  ctx.fillStyle = isPlayer ? "#fef08a" : "#ff4d8d";
  const lightY = isPlayer ? -28 : 24;
  ctx.fillRect(-13, lightY, 7, 4);
  ctx.fillRect(6, lightY, 7, 4);
  ctx.restore();
}

function drawStarfighter(x, y) {
  ctx.save();
  ctx.translate(x, y);
  ctx.shadowColor = "#00e5ff";
  ctx.shadowBlur = 12;

  ctx.fillStyle = "#00e5ff";
  ctx.beginPath();
  ctx.moveTo(0, -24);
  ctx.lineTo(20, 18);
  ctx.lineTo(6, 12);
  ctx.lineTo(0, 20);
  ctx.lineTo(-6, 12);
  ctx.lineTo(-20, 18);
  ctx.closePath();
  ctx.fill();

  ctx.shadowBlur = 0;
  ctx.fillStyle = "#ff4d8d";
  ctx.beginPath();
  ctx.arc(0, -4, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// --- Per-Mode Frame Loops ---
function pickCatcherItem() {
  const r = Math.random();
  let sum = 0;
  for (const t of CATCHER_ITEMS) {
    sum += t.weight;
    if (r <= sum) return t;
  }
  return CATCHER_ITEMS[0];
}

function stepCatcher(timestamp) {
  if (timestamp - gameState.lastSpawn > 460) {
    const t = pickCatcherItem();
    gameState.items.push({
      ...t,
      x: 34 + Math.random() * (canvas.width - 68),
      y: -24,
      vy: t.speed + Math.random() * 1.4
    });
    gameState.lastSpawn = timestamp;
  }

  gameState.items = gameState.items.filter((item) => {
    item.y += item.vy;
    ctx.font = "32px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(item.emoji, item.x, item.y);
    return item.y < canvas.height + 30;
  });
}

function stepRacing(timestamp) {
  const speedBoost = Math.min(3.5, gameState.score / 120);
  const roadSpeed = 4.5 + speedBoost;

  // Survival score tick every 120ms
  if (timestamp - gameState.lastTickScore > 120) {
    gameState.score += 1;
    document.getElementById("game-score").textContent = gameState.score;
    gameState.lastTickScore = timestamp;
  }

  // Draw neon highway
  ctx.fillStyle = "#11162b";
  ctx.fillRect(55, 0, 310, canvas.height);

  ctx.strokeStyle = "#00e5ff";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(55, 0);
  ctx.lineTo(55, canvas.height);
  ctx.moveTo(365, 0);
  ctx.lineTo(365, canvas.height);
  ctx.stroke();

  gameState.roadOffset = (gameState.roadOffset + roadSpeed) % 44;
  ctx.strokeStyle = "rgba(255, 255, 255, 0.25)";
  ctx.lineWidth = 3;
  ctx.setLineDash([22, 22]);
  ctx.lineDashOffset = -gameState.roadOffset;
  [158, 262].forEach((lx) => {
    ctx.beginPath();
    ctx.moveTo(lx, 0);
    ctx.lineTo(lx, canvas.height);
    ctx.stroke();
  });
  ctx.setLineDash([]);

  // Smooth lane interpolation
  const targetX = LANES[gameState.lane];
  gameState.playerX += (targetX - gameState.playerX) * 0.28;

  // Spawn cars or boost orbs (always keep at least 1 lane open)
  const spawnInterval = Math.max(520, 860 - speedBoost * 80);
  if (timestamp - gameState.lastSpawn > spawnInterval) {
    const laneIdx = Math.floor(Math.random() * 3);
    const isOrb = Math.random() < 0.25;
    gameState.items.push({
      kind: isOrb ? "orb" : "car",
      x: LANES[laneIdx],
      y: -36,
      vy: isOrb ? roadSpeed : roadSpeed * 0.92,
      color: Math.random() < 0.5 ? "#ff4d8d" : "#f59e0b"
    });
    gameState.lastSpawn = timestamp;
  }

  // Draw player racer (blink when invulnerable)
  const isInvuln = timestamp < gameState.invulnUntil;
  if (!isInvuln || Math.floor(timestamp / 90) % 2 === 0) {
    drawNeonCar(gameState.playerX, 300, "#00e5ff", "#00e5ff", true);
  }

  // Update traffic & pickups
  gameState.items = gameState.items.filter((item) => {
    item.y += item.vy;
    if (item.kind === "orb") {
      ctx.font = "28px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("⚡", item.x, item.y);
    } else {
      drawNeonCar(item.x, item.y, item.color, item.color, false);
    }

    const hitX = Math.abs(item.x - gameState.playerX) < 30;
    const hitY = Math.abs(item.y - 300) < 42;
    if (hitX && hitY) {
      if (item.kind === "orb") {
        gameState.score += 15;
        document.getElementById("game-score").textContent = gameState.score;
        addPopup(item.x, item.y, "+15 ⚡", "#fbbf24");
        playTone(840, 0.08, "triangle");
        return false;
      }
      if (!isInvuln) {
        gameState.lives -= 1;
        gameState.invulnUntil = timestamp + 1100;
        document.getElementById("game-stat-value").textContent = renderLives(gameState.lives);
        addPopup(gameState.playerX, 270, "CRASH!", "#ff4d8d");
        playTone(150, 0.18, "sawtooth");
        if (gameState.lives <= 0) {
          endGame("Crashed!");
        }
        return false;
      }
    }
    return item.y < canvas.height + 50;
  });
}

function stepShooter(timestamp) {
  // Moving starfield background
  ctx.fillStyle = "rgba(255, 255, 255, 0.55)";
  gameState.starsBg.forEach((st) => {
    st.y += st.s;
    if (st.y > canvas.height) {
      st.y = 0;
      st.x = Math.random() * canvas.width;
    }
    ctx.fillRect(st.x, st.y, st.s, st.s);
  });

  // Keyboard or touch-pad steering
  if (inputState.left) gameState.playerX = Math.max(28, gameState.playerX - 6);
  if (inputState.right) gameState.playerX = Math.min(canvas.width - 28, gameState.playerX + 6);

  // Auto-fire plasma lasers
  if (timestamp - gameState.lastShot > 210) {
    gameState.bullets.push({ x: gameState.playerX, y: 294 });
    gameState.lastShot = timestamp;
    playTone(960, 0.03, "square");
  }

  // Spawn alien wave
  const spawnRate = Math.max(460, 820 - gameState.score * 0.7);
  if (timestamp - gameState.lastSpawn > spawnRate) {
    const roll = Math.random();
    const enemy = roll < 0.2
      ? { emoji: "🛸", hp: 2, points: 30, vy: 1.5 }
      : roll < 0.65
        ? { emoji: "👾", hp: 1, points: 15, vy: 2.0 + Math.random() * 0.8 }
        : { emoji: "☄️", hp: 1, points: 10, vy: 2.4 + Math.random() * 0.9 };

    gameState.items.push({
      ...enemy,
      x: 30 + Math.random() * (canvas.width - 60),
      y: -24
    });
    gameState.lastSpawn = timestamp;
  }

  // Update bullets
  ctx.fillStyle = "#00e5ff";
  gameState.bullets = gameState.bullets.filter((b) => {
    b.y -= 7.8;
    ctx.fillRect(b.x - 2.5, b.y - 8, 5, 14);
    return b.y > -20;
  });

  // Draw player starfighter
  const isInvuln = timestamp < gameState.invulnUntil;
  if (!isInvuln || Math.floor(timestamp / 90) % 2 === 0) {
    drawStarfighter(gameState.playerX, 320);
  }

  // Update enemies & collisions
  const nextEnemies = [];
  for (const en of gameState.items) {
    en.y += en.vy;

    // Bullet collision
    let destroyed = false;
    for (let i = gameState.bullets.length - 1; i >= 0; i--) {
      const b = gameState.bullets[i];
      if (Math.hypot(b.x - en.x, b.y - en.y) < 22) {
        gameState.bullets.splice(i, 1);
        en.hp -= 1;
        if (en.hp <= 0) {
          gameState.score += en.points;
          document.getElementById("game-score").textContent = gameState.score;
          addPopup(en.x, en.y, `+${en.points}`, "#00e5ff");
          playTone(620, 0.06, "triangle");
          destroyed = true;
          break;
        } else {
          playTone(420, 0.04, "triangle");
        }
      }
    }
    if (destroyed) continue;

    // Player collision or breach
    const hitShip = !isInvuln && Math.hypot(en.x - gameState.playerX, en.y - 320) < 28;
    const breached = en.y >= canvas.height + 10;
    if (hitShip || breached) {
      gameState.lives -= 1;
      if (hitShip) gameState.invulnUntil = timestamp + 900;
      document.getElementById("game-stat-value").textContent = renderLives(gameState.lives);
      addPopup(en.x, 315, "HIT!", "#ff4d8d");
      playTone(170, 0.15, "sawtooth");
      if (gameState.lives <= 0) {
        endGame("Ship Down!");
        return;
      }
      continue;
    }

    ctx.font = "30px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(en.emoji, en.x, en.y);
    nextEnemies.push(en);
  }
  gameState.items = nextEnemies;
}

function gameLoop(timestamp) {
  if (!gameState.running) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (currentMode === "catcher") stepCatcher(timestamp);
  else if (currentMode === "racing") stepRacing(timestamp);
  else if (currentMode === "shooter") stepShooter(timestamp);

  if (!gameState.running) return;
  updatePopups();
  gameState.rafId = requestAnimationFrame(gameLoop);
}

function startGame() {
  stopCurrentGame();

  const meta = GAME_MODES[currentMode];
  gameState = {
    ...gameState,
    running: true,
    score: 0,
    timeLeft: 20,
    lives: 3,
    invulnUntil: 0,
    items: [],
    popups: [],
    bullets: [],
    roadOffset: 0,
    lane: 1,
    playerX: 210,
    lastSpawn: performance.now(),
    lastShot: 0,
    lastTickScore: performance.now(),
    timerInterval: null,
    rafId: null
  };

  document.getElementById("game-score").textContent = "0";
  document.getElementById("game-stat-label").textContent = meta.statLabel;
  document.getElementById("game-stat-value").textContent = meta.initialStat;
  document.getElementById("game-overlay").classList.add("hidden");
  document.getElementById("score-form").classList.add("hidden");
  playTone(520, 0.08, "triangle");

  if (currentMode === "catcher") {
    gameState.timerInterval = setInterval(() => {
      gameState.timeLeft -= 1;
      document.getElementById("game-stat-value").textContent = `${gameState.timeLeft}s`;
      if (gameState.timeLeft <= 0) {
        endGame("Time's Up!");
      }
    }, 1000);
  }

  gameState.rafId = requestAnimationFrame(gameLoop);
}

function shiftLane(dir) {
  if (!gameState.running || currentMode !== "racing") return;
  const next = Math.max(0, Math.min(2, gameState.lane + dir));
  if (next !== gameState.lane) {
    gameState.lane = next;
    playTone(460, 0.04, "sine");
  }
}

function initGame() {
  selectGameMode("catcher");

  document.querySelectorAll(".game-mode-btn").forEach((btn) => {
    btn.addEventListener("click", () => selectGameMode(btn.dataset.game));
  });

  document.getElementById("start-game-btn").addEventListener("click", startGame);

  // Canvas pointer controls (shared cleanly across all 3 modes)
  canvas.addEventListener("pointerdown", (e) => {
    if (!gameState.running) return;
    const rect = canvas.getBoundingClientRect();
    const x = (e.clientX - rect.left) * (canvas.width / rect.width);
    const y = (e.clientY - rect.top) * (canvas.height / rect.height);

    if (currentMode === "catcher") {
      for (let i = gameState.items.length - 1; i >= 0; i--) {
        const item = gameState.items[i];
        if (Math.hypot(item.x - x, item.y - y) <= item.radius + 14) {
          gameState.score = Math.max(0, gameState.score + item.points);
          document.getElementById("game-score").textContent = gameState.score;
          addPopup(item.x, item.y, item.points > 0 ? `+${item.points}` : `${item.points}`, item.points > 0 ? "#00e5ff" : "#ff4d8d");
          gameState.items.splice(i, 1);
          playTone(item.points >= 25 ? 920 : item.points > 0 ? 660 : 180, item.points > 0 ? 0.07 : 0.14, item.points > 0 ? "triangle" : "sawtooth");
          break;
        }
      }
    } else if (currentMode === "racing") {
      shiftLane(x < canvas.width / 2 ? -1 : 1);
    } else if (currentMode === "shooter") {
      inputState.pointerActive = true;
      gameState.playerX = Math.max(28, Math.min(canvas.width - 28, x));
    }
  });

  canvas.addEventListener("pointermove", (e) => {
    if (!gameState.running || currentMode !== "shooter" || !inputState.pointerActive) return;
    const rect = canvas.getBoundingClientRect();
    const x = (e.clientX - rect.left) * (canvas.width / rect.width);
    gameState.playerX = Math.max(28, Math.min(canvas.width - 28, x));
  });

  window.addEventListener("pointerup", () => {
    inputState.pointerActive = false;
  });

  // On-screen touch steer buttons
  const leftBtn = document.getElementById("steer-left-btn");
  const rightBtn = document.getElementById("steer-right-btn");

  leftBtn.addEventListener("pointerdown", () => {
    if (currentMode === "racing") shiftLane(-1);
    else inputState.left = true;
  });
  rightBtn.addEventListener("pointerdown", () => {
    if (currentMode === "racing") shiftLane(1);
    else inputState.right = true;
  });
  ["pointerup", "pointerleave", "pointercancel"].forEach((ev) => {
    leftBtn.addEventListener(ev, () => { inputState.left = false; });
    rightBtn.addEventListener(ev, () => { inputState.right = false; });
  });

  // Keyboard controls for desktop play
  window.addEventListener("keydown", (e) => {
    if (!gameState.running) return;
    if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
      if (currentMode === "racing" && !e.repeat) shiftLane(-1);
      else inputState.left = true;
    } else if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
      if (currentMode === "racing" && !e.repeat) shiftLane(1);
      else inputState.right = true;
    }
  });

  window.addEventListener("keyup", (e) => {
    if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") inputState.left = false;
    if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") inputState.right = false;
  });

  document.getElementById("score-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const input = document.getElementById("player-name-input");
    const name = input.value.trim();
    if (!name) return;

    const board = getBoard();
    board.push({ name, score: gameState.score });
    board.sort((a, b) => b.score - a.score);
    leaderboards[currentMode] = board.slice(0, 10);
    saveJSON(STORAGE_KEYS.leaderboards, leaderboards);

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
// PWA INSTALL BUTTON & SERVICE WORKER
// ============================================================
function initInstallApp() {
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }

  let deferredPrompt = null;
  const installBtn = document.getElementById("install-app-btn");
  const installModal = document.getElementById("install-modal");

  if (window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone) {
    installBtn.classList.add("hidden");
  }

  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredPrompt = e;
  });

  window.addEventListener("appinstalled", () => {
    deferredPrompt = null;
    installBtn.classList.add("hidden");
    showToast("Rehan HQ App installed! 📲🎉");
  });

  installBtn.addEventListener("click", async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      await deferredPrompt.userChoice;
      deferredPrompt = null;
    } else {
      installModal.classList.remove("hidden");
    }
  });

  document.getElementById("install-close").addEventListener("click", () => {
    installModal.classList.add("hidden");
  });
  document.getElementById("install-ok-btn").addEventListener("click", () => {
    installModal.classList.add("hidden");
  });
  installModal.addEventListener("click", (e) => {
    if (e.target === installModal) installModal.classList.add("hidden");
  });
}

// ============================================================
// BOOTSTRAP
// ============================================================
initProfile();
renderCards();
initLightbox();
initNavigation();
initLockOverlay();
initGame();
initWishes();
initInstallApp();
