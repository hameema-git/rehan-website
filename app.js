// ============================================================
// EASY CUSTOMIZATION CONFIG - Edit these details for your nephew!
// ============================================================
const CONFIG = {
  name: "Rehux",
  handle: "@pvt.rehux__",
  avatarUrl: "photos/avatar.jpg", // 3D Star Zone avatar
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
    { id: "p4", title: "Official Star Avatar", emoji: "😎", gradient: "linear-gradient(135deg, #0ea5e9, #6366f1)", image: "photos/avatar.jpg", caption: "Verified @pvt.rehux__ avatar drop.", likes: 49 },
    { id: "p5", title: "Street Vibes", emoji: "🤙", gradient: "linear-gradient(135deg, #14b8a6, #3b82f6)", image: "photos/squad.jpg", caption: "Neon street mode activated!", likes: 58 },
    { id: "p6", title: "Skyline Trip", emoji: "✈️", gradient: "linear-gradient(135deg, #f97316, #eab308)", image: "photos/trip.jpg", caption: "Sunset adventure over the neon skyline.", likes: 51 }
  ],
  starterLeaderboards: {
    catcher: [
      { name: "Rehux", score: 180, isStar: true },
      { name: "Aarav", score: 130 },
      { name: "Zayn", score: 110 },
      { name: "Kabir", score: 85 }
    ],
    racing: [
      { name: "Rehux", score: 320, isStar: true },
      { name: "Aarav", score: 250 },
      { name: "Kabir", score: 190 },
      { name: "Zayn", score: 140 }
    ],
    shooter: [
      { name: "Rehux", score: 350, isStar: true },
      { name: "Zayn", score: 270 },
      { name: "Aarav", score: 210 },
      { name: "Kabir", score: 150 }
    ]
  },
  starterWishes: [
    { author: "Uncle", emoji: "⚡", text: "Happy 12th Birthday! Built this Star Zone just for you — show your squad!" },
    { author: "Family", emoji: "🎂", text: "Level 12 unlocked! Keep shining and smiling!" }
  ]
};

// ============================================================
// STATE & STORAGE HELPERS
// ============================================================
const STORAGE_KEYS = {
  leaderboards: "rehux_star_leaderboards_v2",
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
