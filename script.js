window.RufflePlayer = window.RufflePlayer || {};
window.RufflePlayer.config = {
  autoplay: "on",
  unmuteOverlay: "hidden",
  backgroundColor: "#000000",
  letterbox: "on",
  scale: "showAll",
  quality: "high",
  allowScriptAccess: true,
  warnOnUnsupportedContent: false,
  logLevel: "error"
};

// Oyun Kataloğu Verileri
const GAMES = [
  {
    id: "badicecream2",
    title: "Bad Ice-Cream 2 (Nitrome)",
    category: "ikikisilik",
    categoryLabel: "2 Kişilik",
    isNew: true,
    swfPath: "oyunlar/bad-ice-cream-2.swf",
    icon: "🍦",
    bg: "linear-gradient(135deg, #0284c7 0%, #ec4899 100%)",
    rating: "★★★★★ (5.0)",
    plays: "612.400",
    desc: "Nitrome klasiği! 1 veya 2 kişilik oynayın: Düşmanlardan kaçın, buz blokları kırıp örün ve bölümdeki tüm meyveleri toplayın!",
    controls: "1. Oyuncu (Vanilya): YÖN TUŞLARI + BOŞLUK (Buz) | 2. Oyuncu (Çikolata): W,A,S,D + Q veya F (Buz)"
  },
  {
    id: "atesvesu",
    title: "Ateş ve Su: Tapınak Macerası",
    category: "ikikisilik",
    categoryLabel: "2 Kişilik",
    icon: "🔥💧",
    bg: "linear-gradient(135deg, #991b1b 0%, #1e3a8a 100%)",
    rating: "★★★★★ (5.0)",
    plays: "489.200",
    desc: "2 Kişilik efsane! Ateş sadece kırmızı elmasları, Su sadece mavi elmasları toplar. Zıt havuzlara düşmeden kapılara ulaşın!",
    controls: "💧 SU: W, A, D tuşları | 🔥 ATEŞ: Yön Tuşları (Yukarı, Sol, Sağ)"
  },
  {
    id: "uzay",
    title: "Uzay İstila 2006",
    category: "aksiyon",
    categoryLabel: "Aksiyon & Uzay",
    icon: "🚀",
    bg: "linear-gradient(135deg, #0f172a, #1e3a8a)",
    rating: "★★★★★ (4.9)",
    plays: "142.850",
    desc: "Galaksiyi istila eden uzaylı gemilerini lazer topunla yok et! Klasik atari salonu heyecanı.",
    controls: "Sol/Sağ Yön Tuşları (veya A/D) ile hareket et, BOŞLUK (Space) tuşu ile ateş et."
  },
  {
    id: "araba",
    title: "Otoban Makas Ustası",
    category: "araba",
    categoryLabel: "Araba & Yarış",
    icon: "🏎️",
    bg: "linear-gradient(135deg, #7f1d1d, #dc2626)",
    rating: "★★★★★ (4.8)",
    plays: "218.410",
    desc: "Yoğun trafikte şerit değiştirerek araçlara çarpmadan en yüksek hıza ve puana ulaş!",
    controls: "Sol/Sağ Yön Tuşları (veya A/D) ile şerit değiştir."
  },
  {
    id: "tugla",
    title: "Süper Tuğla Kırıcı",
    category: "beceri",
    categoryLabel: "Beceri & Refleks",
    icon: "🧱",
    bg: "linear-gradient(135deg, #065f46, #059669)",
    rating: "★★★★☆ (4.7)",
    plays: "96.320",
    desc: "Topu düşürmeden renkli tuğlaların tamamını parçala. Reflekslerini test et!",
    controls: "Sol/Sağ Yön Tuşları veya Fare (Mouse) ile raketi kontrol et."
  },
  {
    id: "yilan",
    title: "Efsane Yılan Oyunu",
    category: "klasik",
    categoryLabel: "Klasik Atari",
    icon: "🐍",
    bg: "linear-gradient(135deg, #78350f, #d97706)",
    rating: "★★★★★ (4.9)",
    plays: "310.900",
    desc: "Kırmızı elmaları topla, yılanı büyüt ve kendi kuyruğuna ya da duvarlara çarpma!",
    controls: "Yön Tuşları (Yukarı, Aşağı, Sol, Sağ) veya WASD ile yön ver."
  }
];

// Ses Efektleri (Web Audio API)
let soundEnabled = true;
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playBeep(freq = 440, duration = 0.08, type = "square") {
  if (!soundEnabled) return;
  try {
    if (audioCtx.state === "suspended") audioCtx.resume();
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
  } catch (e) {}
}

// Yüksek Skor Yönetimi
function getHighScores() {
  const saved = localStorage.getItem("flash_kutusu_scores");
  return saved ? JSON.parse(saved) : { badicecream2: 0, atesvesu: 0, uzay: 0, araba: 0, tugla: 0, yilan: 0 };
}

function saveHighScore(gameId, score) {
  const scores = getHighScores();
  if (score > (scores[gameId] || 0)) {
    scores[gameId] = score;
    localStorage.setItem("flash_kutusu_scores", JSON.stringify(scores));
    renderHighScores();
  }
}

function renderHighScores() {
  const scores = getHighScores();
  document.getElementById("hs-badicecream2").textContent = scores.badicecream2 || 0;
  document.getElementById("hs-atesvesu").textContent = scores.atesvesu || 0;
  document.getElementById("hs-uzay").textContent = scores.uzay || 0;
  document.getElementById("hs-araba").textContent = scores.araba || 0;
  document.getElementById("hs-tugla").textContent = scores.tugla || 0;
  document.getElementById("hs-yilan").textContent = scores.yilan || 0;
}

// DOM Elemanları
const gamesGrid = document.getElementById("gamesGrid");
const catalogSection = document.getElementById("catalogSection");
const playerSection = document.getElementById("playerSection");
const preloaderScreen = document.getElementById("preloaderScreen");
const loadingBar = document.getElementById("loadingBar");
const loadingText = document.getElementById("loadingText");
const startFlashBtn = document.getElementById("startFlashBtn");
const canvas = document.getElementById("gameCanvas");
const ruffleContainer = document.getElementById("ruffleContainer");
const loadSwfBtn = document.getElementById("loadSwfBtn");
const swfFileInput = document.getElementById("swfFileInput");
const ctx = canvas.getContext("2d");
const liveScoreEl = document.getElementById("liveScore");

let currentCategory = "hepsi";
let searchQuery = "";
let activeGameId = null;
let gameLoopId = null;
let loaderInterval = null;

// Kataloğu Ekrana Bas
function renderCatalog() {
  gamesGrid.innerHTML = "";
  const filtered = GAMES.filter(g => {
    const matchCat = currentCategory === "hepsi" || g.category === currentCategory;
    const matchSearch = g.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        g.desc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  if (filtered.length === 0) {
    gamesGrid.innerHTML = `<p style="padding:20px; color:#555;">Aradığın kriterlere uygun flash oyun bulunamadı.</p>`;
    return;
  }

  filtered.forEach(game => {
    const card = document.createElement("div");
    card.className = "game-card";
    card.innerHTML = `
      <div class="game-thumb" style="background: ${game.bg}">
        ${game.isNew ? '<span class="game-new-badge">YENİ!</span>' : ''}
        <span>${game.icon}</span>
        <span class="game-tag">${game.categoryLabel}</span>
      </div>
      <div class="game-info">
        <div>
          <h3>${game.title}</h3>
          <p>${game.desc}</p>
        </div>
        <div class="game-meta">
          <span>${game.rating}</span>
          <span class="play-pill">▶ OYNA</span>
        </div>
      </div>
    `;
    card.addEventListener("click", () => openGame(game));
    gamesGrid.appendChild(card);
  });
}

// Ruffle ile Orijinal .SWF Yükleme Yardımcısı (AS3 / Nitrome Uyumlu)
async function tryLoadRuffleSwf(swfSource) {
  if (!window.RufflePlayer) return false;
  try {
    stopCurrentGame();
    preloaderScreen.classList.add("hidden");
    canvas.classList.add("hidden");
    ruffleContainer.innerHTML = "";
    ruffleContainer.classList.remove("hidden");

    const ruffle = window.RufflePlayer.newest();
    const player = ruffle.createPlayer();
    player.style.width = "100%";
    player.style.height = "100%";
    ruffleContainer.appendChild(player);

    const loadOptions = typeof swfSource === "string"
      ? { url: swfSource, allowScriptAccess: true }
      : { data: swfSource.data, allowScriptAccess: true };

    await player.load(loadOptions);
    return true;
  } catch (e) {
    console.warn("Ruffle SWF yükleme hatası:", e);
    ruffleContainer.classList.add("hidden");
    ruffleContainer.innerHTML = "";
    return false;
  }
}

// Oyunu Aç ve Sahte Flash Preloader Başlat
function openGame(game) {
  playBeep(520, 0.08);
  stopCurrentGame();
  activeGameId = game.id;

  catalogSection.classList.add("hidden");
  playerSection.classList.remove("hidden");
  document.getElementById("activeGameTitle").textContent = game.title;
  document.getElementById("activeGameBadge").textContent = game.categoryLabel;
  document.getElementById("gameControlsText").innerHTML = `<strong>Kontroller:</strong> ${game.controls}`;
  liveScoreEl.textContent = "0";

  // Bad Ice-Cream 2 için harici .SWF seçme butonunu göster
  if (game.id === "badicecream2") {
    loadSwfBtn.classList.remove("hidden");
  } else {
    loadSwfBtn.classList.add("hidden");
  }

  ruffleContainer.classList.add("hidden");
  ruffleContainer.innerHTML = "";
  canvas.classList.add("hidden");
  preloaderScreen.classList.remove("hidden");
  startFlashBtn.classList.add("hidden");

  let progress = 0;
  loadingBar.style.width = "0%";
  loadingText.textContent = "Macromedia Flash Yükleniyor... %0";

  loaderInterval = setInterval(() => {
    progress += Math.floor(Math.random() * 18) + 12;
    if (progress >= 100) {
      progress = 100;
      clearInterval(loaderInterval);
      loadingBar.style.width = "100%";
      loadingText.textContent = "Yükleme Tamamlandı! (%100)";
      startFlashBtn.classList.remove("hidden");
      playBeep(780, 0.12);
    } else {
      loadingBar.style.width = progress + "%";
      loadingText.textContent = `Macromedia Flash Yükleniyor... %${progress}`;
    }
  }, 90);
}

function base64ToUint8Array(base64) {
  const binaryStr = atob(base64);
  const len = binaryStr.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryStr.charCodeAt(i);
  }
  return bytes;
}

startFlashBtn.addEventListener("click", async () => {
  playBeep(660, 0.1);
  const gameObj = GAMES.find(g => g.id === activeGameId);

  // Ruffle betiği henüz yükleniyorsa kısa süre bekle (en fazla 2.5 sn)
  if (gameObj && gameObj.id === "badicecream2" && !window.RufflePlayer) {
    loadingText.textContent = "Ruffle Flash Motoru Hazırlanıyor...";
    for (let i = 0; i < 25; i++) {
      if (window.RufflePlayer) break;
      await new Promise(r => setTimeout(r, 100));
    }
  }

  // 1. Öncelik: Gömülü orijinal SWF verisi (file:// ve http:// üzerinde CORS takılmadan Ruffle ile çalışır)
  if (gameObj && window.EMBEDDED_SWF_DATA && window.EMBEDDED_SWF_DATA[gameObj.id] && window.RufflePlayer) {
    try {
      const swfBytes = base64ToUint8Array(window.EMBEDDED_SWF_DATA[gameObj.id]);
      if (await tryLoadRuffleSwf({ data: swfBytes })) {
        return;
      }
    } catch (e) {
      console.warn("Gömülü SWF Ruffle ile başlatılamadı, dosya yoluna geçiliyor:", e);
    }
  }

  // 2. Öncelik: HTTP sunucusu üzerinden doğrudan .swf dosyası
  if (gameObj && gameObj.swfPath && window.RufflePlayer && window.location.protocol !== "file:") {
    try {
      const res = await fetch(gameObj.swfPath, { method: "HEAD" });
      if (res.ok && await tryLoadRuffleSwf(gameObj.swfPath)) {
        return;
      }
    } catch (e) {}
  }

  // 3. Yedek (Çevrimdışı / Ruffle CDN erişilemezse): Yerleşik HTML5 Canvas motoru
  preloaderScreen.classList.add("hidden");
  ruffleContainer.classList.add("hidden");
  canvas.classList.remove("hidden");
  startSelectedGame(activeGameId);
});

// Kullanıcının bilgisayarından doğrudan .swf seçmesi için
loadSwfBtn.addEventListener("click", () => {
  swfFileInput.click();
});

swfFileInput.addEventListener("change", e => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = async function () {
    const ok = await tryLoadRuffleSwf({ data: new Uint8Array(reader.result) });
    if (!ok) {
      alert("Ruffle Flash motoru yüklenemedi. İnternet bağlantısını kontrol et veya yerleşik sürümü oyna.");
    }
  };
  reader.readAsArrayBuffer(file);
});

function stopCurrentGame() {
  if (loaderInterval) clearInterval(loaderInterval);
  if (gameLoopId) cancelAnimationFrame(gameLoopId);
  gameLoopId = null;
}

// Klavye & Fare Durumu
const keys = {};
let mouseX = canvas.width / 2;

window.addEventListener("keydown", e => {
  if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Space"].includes(e.code) && !playerSection.classList.contains("hidden")) {
    e.preventDefault();
  }
  keys[e.code] = true;
});

window.addEventListener("keyup", e => {
  keys[e.code] = false;
});

canvas.addEventListener("mousemove", e => {
  const rect = canvas.getBoundingClientRect();
  mouseX = ((e.clientX - rect.left) / rect.width) * canvas.width;
});

canvas.addEventListener("click", () => {
  if (window.restartCurrentGame) {
    window.restartCurrentGame();
  }
});

// ==========================================
// 6 OYNANABİLİR MİNİ OYUN MOTORU
// ==========================================
function startSelectedGame(id) {
  window.restartCurrentGame = null;
  if (id === "badicecream2") runBadIceCream2Game();
  else if (id === "atesvesu") runFireAndWaterGame();
  else if (id === "uzay") runSpaceGame();
  else if (id === "araba") runCarGame();
  else if (id === "tugla") runBreakoutGame();
  else if (id === "yilan") runSnakeGame();
}

function drawEndOverlay(title, titleColor, subtitle, score, gameId) {
  saveHighScore(gameId, score);
  ctx.fillStyle = "rgba(0, 0, 0, 0.80)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = titleColor;
  ctx.font = "bold 34px Tahoma";
  ctx.textAlign = "center";
  ctx.fillText(title, canvas.width / 2, 165);

  ctx.fillStyle = "#e2e8f0";
  ctx.font = "16px Tahoma";
  ctx.fillText(subtitle, canvas.width / 2, 205);

  ctx.fillStyle = "#ffea00";
  ctx.font = "bold 22px Tahoma";
  ctx.fillText(`Toplam Skor: ${score}`, canvas.width / 2, 245);

  ctx.fillStyle = "#ffffff";
  ctx.font = "15px Tahoma";
  ctx.fillText("Tekrar oynamak için ekrana tıkla veya ENTER'a bas", canvas.width / 2, 295);

  window.restartCurrentGame = () => {
    window.restartCurrentGame = null;
    startSelectedGame(gameId);
  };
}

function drawGameOver(score, gameId) {
  drawEndOverlay("OYUN BİTTİ!", "#ff4444", "Bir dahaki sefere daha dikkatli ol!", score, gameId);
}

// ==========================================
// BAD ICE-CREAM 2 (NITROME TARZI BUZ KIRMA & MEYVE TOPLAMA)
// ==========================================
function runBadIceCream2Game() {
  // 16 x 11 ızgara (40px kareler -> 640x440)
  const TILE = 40;
  const COLS = 16;
  const ROWS = 11;

  let level = 1;
  let score = 0;
  let twoPlayerMode = false;
  let gameState = "menu"; // menu | playing | ended
  let frame = 0;

  // Harita hücre tipleri: 0 = boş kar, 1 = kırılmaz taş duvar, 2 = kırılabilir buz bloğu
  let grid = [];
  let fruits = [];
  let enemies = [];
  let p1 = null;
  let p2 = null;

  const FRUIT_TYPES = [
    { icon: "🍌", name: "Muz", pts: 50 },
    { icon: "🍉", name: "Karpuz", pts: 75 },
    { icon: "🍇", name: "Üzüm", pts: 100 },
    { icon: "🍓", name: "Çilek", pts: 125 }
  ];

  function initLevel(lvl) {
    grid = Array.from({ length: ROWS }, (_, r) =>
      Array.from({ length: COLS }, (_, c) => {
        if (r === 0 || r === ROWS - 1 || c === 0 || c === COLS - 1) return 1;
        return 0;
      })
    );

    // İç taş sütunlar ve başlangıç buz labirenti
    const rockCoords = [
      [2, 2], [2, 13], [8, 2], [8, 13],
      [5, 5], [5, 10]
    ];
    rockCoords.forEach(([r, c]) => { grid[r][c] = 1; });

    // Buz duvarları
    for (let c = 4; c <= 11; c++) {
      if (c !== 7 && c !== 8) {
        grid[3][c] = 2;
        grid[7][c] = 2;
      }
    }
    for (let r = 3; r <= 7; r++) {
      grid[r][3] = 2;
      grid[r][12] = 2;
    }

    // Oyuncu 1 (Vanilya)
    p1 = {
      x: 1, y: 1,
      dir: { x: 0, y: 1 },
      moveCd: 0,
      iceCd: 0,
      alive: true,
      color: "#fffbeb",
      cone: "#d97706"
    };

    // Oyuncu 2 (Çikolata - 2 kişilik modda aktif)
    p2 = {
      x: COLS - 2, y: 1,
      dir: { x: 0, y: 1 },
      moveCd: 0,
      iceCd: 0,
      alive: twoPlayerMode,
      color: "#78350f",
      cone: "#f59e0b"
    };

    // Meyveleri yerleştir
    fruits = [];
    const fruitMeta = FRUIT_TYPES[(lvl - 1) % FRUIT_TYPES.length];
    const spots = [
      [2, 5], [2, 10], [4, 7], [4, 8],
      [6, 7], [6, 8], [8, 5], [8, 10],
      [5, 2], [5, 13], [9, 7], [9, 8]
    ];
    spots.forEach(([r, c]) => {
      if (grid[r][c] === 0) {
        fruits.push({ x: c, y: r, icon: fruitMeta.icon, pts: fruitMeta.pts, collected: false });
      }
    });

    // Düşman canavarlar (Troller / İnekler)
    enemies = [
      { x: 7, y: 9, dir: { x: 1, y: 0 }, moveCd: 0, type: "cow" },
      { x: 4, y: 5, dir: { x: 0, y: 1 }, moveCd: 0, type: "troll" }
    ];
    if (lvl >= 2) {
      enemies.push({ x: 11, y: 5, dir: { x: 0, y: -1 }, moveCd: 0, type: "cow" });
    }
  }

  // Buz üfleme / kırma mekaniği (Bad Ice-Cream'in imzası!)
  function toggleIceLine(player) {
    if (!player.alive || player.iceCd > 0) return;
    player.iceCd = 12;

    const nx = player.x + player.dir.x;
    const ny = player.y + player.dir.y;
    if (nx <= 0 || nx >= COLS - 1 || ny <= 0 || ny >= ROWS - 1) return;

    // Önündeki hücre buz ise sırayla kır, boş ise sırayla buz ör!
    const targetState = grid[ny][nx];
    if (targetState === 2) {
      playBeep(640, 0.06, "triangle");
      let cx = nx, cy = ny;
      while (cx > 0 && cx < COLS - 1 && cy > 0 && cy < ROWS - 1 && grid[cy][cx] === 2) {
        grid[cy][cx] = 0;
        cx += player.dir.x;
        cy += player.dir.y;
      }
    } else if (targetState === 0) {
      playBeep(480, 0.07, "sine");
      let cx = nx, cy = ny;
      while (
        cx > 0 && cx < COLS - 1 && cy > 0 && cy < ROWS - 1 &&
        grid[cy][cx] === 0 &&
        !(p1.alive && p1.x === cx && p1.y === cy) &&
        !(p2.alive && p2.x === cx && p2.y === cy) &&
        !enemies.some(en => en.x === cx && en.y === cy)
      ) {
        grid[cy][cx] = 2;
        cx += player.dir.x;
        cy += player.dir.y;
      }
    }
  }

  function handlePlayerMove(player, up, down, left, right, actionKeys) {
    if (!player.alive) return;
    if (player.moveCd > 0) player.moveCd--;
    if (player.iceCd > 0) player.iceCd--;

    if (actionKeys.some(k => keys[k])) {
      toggleIceLine(player);
    }

    if (player.moveCd > 0) return;

    let dx = 0, dy = 0;
    if (keys[up]) dy = -1;
    else if (keys[down]) dy = 1;
    else if (keys[left]) dx = -1;
    else if (keys[right]) dx = 1;

    if (dx !== 0 || dy !== 0) {
      player.dir = { x: dx, y: dy };
      const nx = player.x + dx;
      const ny = player.y + dy;
      if (nx >= 0 && nx < COLS && ny >= 0 && ny < ROWS && grid[ny][nx] === 0) {
        player.x = nx;
        player.y = ny;
        player.moveCd = 7;
      }
    }
  }

  function updateEnemies() {
    enemies.forEach(en => {
      if (en.moveCd > 0) {
        en.moveCd--;
        return;
      }
      en.moveCd = Math.max(9, 15 - level);

      // Basit takip + devriye yapay zekası
      const target = p1.alive ? p1 : p2;
      const dirs = [
        { x: 1, y: 0 }, { x: -1, y: 0 }, { x: 0, y: 1 }, { x: 0, y: -1 }
      ];

      // Mevcut yönde devam etmeyi dene
      let nx = en.x + en.dir.x;
      let ny = en.y + en.dir.y;

      // İnek düşman buz kırabilir
      if (en.type === "cow" && nx > 0 && nx < COLS - 1 && ny > 0 && ny < ROWS - 1 && grid[ny][nx] === 2 && Math.random() < 0.25) {
        grid[ny][nx] = 0;
        playBeep(260, 0.05);
        return;
      }

      if (nx <= 0 || nx >= COLS - 1 || ny <= 0 || ny >= ROWS - 1 || grid[ny][nx] !== 0 || Math.random() < 0.2) {
        const valid = dirs.filter(d => {
          const tx = en.x + d.x;
          const ty = en.y + d.y;
          return tx > 0 && tx < COLS - 1 && ty > 0 && ty < ROWS - 1 && grid[ty][tx] === 0;
        });
        if (valid.length > 0) {
          // Hedefe yaklaşan yönü tercih et
          valid.sort((a, b) => {
            const da = Math.hypot((en.x + a.x) - target.x, (en.y + a.y) - target.y);
            const db = Math.hypot((en.x + b.x) - target.x, (en.y + b.y) - target.y);
            return da - db;
          });
          en.dir = Math.random() < 0.65 ? valid[0] : valid[Math.floor(Math.random() * valid.length)];
        }
      }

      const fx = en.x + en.dir.x;
      const fy = en.y + en.dir.y;
      if (fx > 0 && fx < COLS - 1 && fy > 0 && fy < ROWS - 1 && grid[fy][fx] === 0) {
        en.x = fx;
        en.y = fy;
      }
    });
  }

  function drawIceCreamCharacter(p, label) {
    if (!p.alive) return;
    const cx = p.x * TILE + TILE / 2;
    const cy = p.y * TILE + TILE / 2;

    // Külah
    ctx.fillStyle = p.cone;
    ctx.beginPath();
    ctx.moveTo(cx - 10, cy + 2);
    ctx.lineTo(cx + 10, cy + 2);
    ctx.lineTo(cx, cy + 17);
    ctx.closePath();
    ctx.fill();

    // Dondurma topu
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(cx, cy - 3, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#1e293b";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Gözler
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(cx - 5, cy - 6, 3, 4);
    ctx.fillRect(cx + 2, cy - 6, 3, 4);

    // Bakış yönü oku
    ctx.fillStyle = "#ef4444";
    ctx.fillRect(cx + p.dir.x * 12 - 2, cy + p.dir.y * 12 - 2, 4, 4);
  }

  function loop() {
    frame++;

    // Başlangıç Nitrome Tarzı Menü Ekranı
    if (gameState === "menu") {
      ctx.fillStyle = "#bae6fd";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Kar desenleri
      ctx.fillStyle = "#e0f2fe";
      for (let i = 0; i < 30; i++) {
        ctx.beginPath();
        ctx.arc((i * 53) % canvas.width, (i * 37 + frame) % canvas.height, 4, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = "#0369a1";
      ctx.font = "bold 36px Tahoma";
      ctx.textAlign = "center";
      ctx.fillText("🍦 BAD ICE-CREAM 2 🍦", canvas.width / 2, 115);

      ctx.fillStyle = "#be185d";
      ctx.font = "bold 16px Tahoma";
      ctx.fillText("NITROME KLASİĞİ • BUZ KIR & MEYVELERİ TOPLA!", canvas.width / 2, 150);

      // Mod Seçim Kutuları
      ctx.fillStyle = "#0284c7";
      ctx.fillRect(140, 195, 360, 48);
      ctx.strokeStyle = "#fff";
      ctx.lineWidth = 3;
      ctx.strokeRect(140, 195, 360, 48);
      ctx.fillStyle = "#fff";
      ctx.font = "bold 18px Tahoma";
      ctx.fillText("1️⃣  1 KİŞİLİK OYNA (1 Tuşuna Bas)", canvas.width / 2, 225);

      ctx.fillStyle = "#db2777";
      ctx.fillRect(140, 260, 360, 48);
      ctx.strokeRect(140, 260, 360, 48);
      ctx.fillStyle = "#fff";
      ctx.fillText("2️⃣  2 KİŞİLİK OYNA (2 Tuşuna Bas)", canvas.width / 2, 290);

      ctx.fillStyle = "#1e293b";
      ctx.font = "12px Tahoma";
      ctx.fillText("1. Oyuncu: Yön Tuşları + BOŞLUK  |  2. Oyuncu: WASD + Q", canvas.width / 2, 355);

      if (keys["Digit1"] || keys["Numpad1"] || keys["Enter"]) {
        twoPlayerMode = false;
        level = 1;
        score = 0;
        initLevel(level);
        gameState = "playing";
        playBeep(660, 0.1);
      } else if (keys["Digit2"] || keys["Numpad2"]) {
        twoPlayerMode = true;
        level = 1;
        score = 0;
        initLevel(level);
        gameState = "playing";
        playBeep(740, 0.1);
      }

      gameLoopId = requestAnimationFrame(loop);
      return;
    }

    if (gameState === "ended") {
      if (keys["Enter"]) { startSelectedGame("badicecream2"); return; }
      gameLoopId = requestAnimationFrame(loop);
      return;
    }

    // Oynanış Mantığı
    handlePlayerMove(p1, "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", ["Space"]);
    if (twoPlayerMode) {
      handlePlayerMove(p2, "KeyW", "KeyS", "KeyA", "KeyD", ["KeyQ", "KeyF"]);
    }
    updateEnemies();

    // Meyve Toplama Kontrolü
    let remainingFruits = 0;
    fruits.forEach(f => {
      if (f.collected) return;
      remainingFruits++;
      if ((p1.alive && p1.x === f.x && p1.y === f.y) || (p2.alive && p2.x === f.x && p2.y === f.y)) {
        f.collected = true;
        remainingFruits--;
        score += f.pts;
        liveScoreEl.textContent = score;
        playBeep(820, 0.06);
      }
    });

    // Düşman Çarpışma Kontrolü
    enemies.forEach(en => {
      if (p1.alive && p1.x === en.x && p1.y === en.y) {
        p1.alive = false;
        playBeep(160, 0.25, "sawtooth");
      }
      if (p2.alive && p2.x === en.x && p2.y === en.y) {
        p2.alive = false;
        playBeep(160, 0.25, "sawtooth");
      }
    });

    if (!p1.alive && !p2.alive) {
      gameState = "ended";
      drawEndOverlay("DONDURMA ERİDİ!", "#ef4444", `Bölüm ${level} aşamasında yakalandın!`, score, "badicecream2");
      return;
    }

    if (remainingFruits === 0) {
      level++;
      score += 250;
      liveScoreEl.textContent = score;
      playBeep(920, 0.2);
      initLevel(level);
    }

    // ÇİZİM: Kar zemini
    ctx.fillStyle = "#e0f2fe";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Izgara çizgileri
    ctx.strokeStyle = "#bae6fd";
    ctx.lineWidth = 1;
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        ctx.strokeRect(c * TILE, r * TILE, TILE, TILE);
        const cell = grid[r][c];
        if (cell === 1) {
          // Taş duvar
          ctx.fillStyle = "#475569";
          ctx.fillRect(c * TILE + 1, r * TILE + 1, TILE - 2, TILE - 2);
          ctx.fillStyle = "#64748b";
          ctx.fillRect(c * TILE + 4, r * TILE + 4, TILE - 8, TILE - 8);
        } else if (cell === 2) {
          // Kırılabilir Buz Bloğu
          ctx.fillStyle = "#38bdf8";
          ctx.fillRect(c * TILE + 2, r * TILE + 2, TILE - 4, TILE - 4);
          ctx.fillStyle = "#bae6fd";
          ctx.fillRect(c * TILE + 5, r * TILE + 5, 10, 10);
        }
      }
    }

    // Meyveleri çiz
    ctx.font = "24px Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    fruits.forEach(f => {
      if (!f.collected) {
        ctx.fillText(f.icon, f.x * TILE + TILE / 2, f.y * TILE + TILE / 2 + 2);
      }
    });

    // Düşmanları çiz
    enemies.forEach(en => {
      ctx.font = "26px Arial";
      ctx.fillText(en.type === "cow" ? "🐮" : "👾", en.x * TILE + TILE / 2, en.y * TILE + TILE / 2 + 2);
    });

    // Oyuncuları çiz
    drawIceCreamCharacter(p1, "P1");
    drawIceCreamCharacter(p2, "P2");

    // Üst HUD
    ctx.fillStyle = "rgba(15, 23, 42, 0.85)";
    ctx.fillRect(8, 6, 210, 26);
    ctx.fillStyle = "#ffea00";
    ctx.font = "bold 13px Tahoma";
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
    ctx.fillText(`BÖLÜM ${level} • KALAN MEYVE: ${remainingFruits}`, 16, 23);

    gameLoopId = requestAnimationFrame(loop);
  }
  loop();
}

// ==========================================
// 0. ATEŞ VE SU: TAPINAK MACERASI (2 KİŞİLİK)
// ==========================================
function runFireAndWaterGame() {
  const gravity = 0.55;
  let score = 0;
  let gameEnded = false;
  let frame = 0;

  const platforms = [
    { x: 0, y: 416, w: 640, h: 24 },
    { x: 0, y: 332, w: 250, h: 16 },
    { x: 390, y: 332, w: 250, h: 16 },
    { x: 160, y: 248, w: 320, h: 16 },
    { x: 0, y: 168, w: 210, h: 16 },
    { x: 430, y: 168, w: 210, h: 16 },
    { x: 210, y: 96, w: 220, h: 16 }
  ];

  const hazards = [
    { x: 145, y: 412, w: 90, h: 8, type: "fire" },
    { x: 405, y: 412, w: 90, h: 8, type: "water" },
    { x: 275, y: 244, w: 90, h: 8, type: "acid" }
  ];

  const gems = [
    { x: 80, y: 302, type: "fire", collected: false },
    { x: 180, y: 386, type: "fire", collected: false },
    { x: 220, y: 218, type: "fire", collected: false },
    { x: 520, y: 138, type: "fire", collected: false },
    { x: 540, y: 302, type: "water", collected: false },
    { x: 440, y: 386, type: "water", collected: false },
    { x: 410, y: 218, type: "water", collected: false },
    { x: 110, y: 138, type: "water", collected: false }
  ];

  const doors = {
    fire: { x: 245, y: 46, w: 34, h: 50 },
    water: { x: 360, y: 46, w: 34, h: 50 }
  };

  const fireBoy = { x: 35, y: 375, w: 22, h: 32, vx: 0, vy: 0, onGround: false };
  const waterGirl = { x: 75, y: 375, w: 22, h: 32, vx: 0, vy: 0, onGround: false };

  function updatePlayer(p, leftKey, rightKey, upKey) {
    if (keys[leftKey]) p.vx = -3.6;
    else if (keys[rightKey]) p.vx = 3.6;
    else p.vx = 0;

    if (keys[upKey] && p.onGround) {
      p.vy = -10.5;
      p.onGround = false;
      playBeep(520, 0.05);
    }

    p.vy += gravity;
    p.x += p.vx;
    if (p.x < 0) p.x = 0;
    if (p.x + p.w > canvas.width) p.x = canvas.width - p.w;

    const prevBottom = p.y + p.h;
    p.y += p.vy;
    p.onGround = false;

    for (const plat of platforms) {
      if (
        p.x + p.w > plat.x &&
        p.x < plat.x + plat.w &&
        prevBottom <= plat.y + 6 &&
        p.y + p.h >= plat.y &&
        p.vy >= 0
      ) {
        p.y = plat.y - p.h;
        p.vy = 0;
        p.onGround = true;
      }
    }
  }

  function rectsOverlap(a, b) {
    return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
  }

  function drawCharacter(p, isFire) {
    ctx.fillStyle = isFire ? "#ef4444" : "#38bdf8";
    ctx.fillRect(p.x, p.y + 8, p.w, p.h - 8);

    ctx.beginPath();
    if (isFire) {
      ctx.fillStyle = "#f97316";
      ctx.moveTo(p.x, p.y + 10);
      ctx.lineTo(p.x + p.w / 2, p.y - 4 + Math.sin(frame * 0.3) * 2);
      ctx.lineTo(p.x + p.w, p.y + 10);
    } else {
      ctx.fillStyle = "#0284c7";
      ctx.arc(p.x + p.w / 2, p.y + 7, 10, 0, Math.PI * 2);
    }
    ctx.fill();

    ctx.fillStyle = "#fff";
    ctx.fillRect(p.x + 4, p.y + 12, 4, 4);
    ctx.fillRect(p.x + 14, p.y + 12, 4, 4);
  }

  function loop() {
    if (gameEnded) {
      if (keys["Enter"]) { startSelectedGame("atesvesu"); return; }
      gameLoopId = requestAnimationFrame(loop);
      return;
    }

    ctx.fillStyle = "#1c1917";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = "#292524";
    ctx.lineWidth = 1;
    for (let y = 0; y < canvas.height; y += 32) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
    }

    ctx.fillStyle = "#d6d3d1";
    ctx.font = "bold 12px Tahoma";
    ctx.textAlign = "left";
    ctx.fillText("💧 SU: W-A-D   |   🔥 ATEŞ: YÖN TUŞLARI", 12, 22);
    ctx.textAlign = "right";
    ctx.fillText("Zıt havuzlara ve yeşil zehire basmayın!", canvas.width - 12, 22);

    platforms.forEach(plat => {
      ctx.fillStyle = "#57534e";
      ctx.fillRect(plat.x, plat.y, plat.w, plat.h);
      ctx.fillStyle = "#78716c";
      ctx.fillRect(plat.x, plat.y, plat.w, 4);
    });

    hazards.forEach(h => {
      if (h.type === "fire") ctx.fillStyle = "#ef4444";
      else if (h.type === "water") ctx.fillStyle = "#0ea5e9";
      else ctx.fillStyle = "#22c55e";
      ctx.fillRect(h.x, h.y, h.w, h.h);
    });

    ctx.fillStyle = "#7f1d1d";
    ctx.fillRect(doors.fire.x, doors.fire.y, doors.fire.w, doors.fire.h);
    ctx.strokeStyle = "#ef4444";
    ctx.lineWidth = 3;
    ctx.strokeRect(doors.fire.x, doors.fire.y, doors.fire.w, doors.fire.h);
    ctx.fillStyle = "#fca5a5";
    ctx.font = "bold 11px Tahoma";
    ctx.textAlign = "center";
    ctx.fillText("ATEŞ", doors.fire.x + doors.fire.w / 2, doors.fire.y - 5);

    ctx.fillStyle = "#1e3a8a";
    ctx.fillRect(doors.water.x, doors.water.y, doors.water.w, doors.water.h);
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 3;
    ctx.strokeRect(doors.water.x, doors.water.y, doors.water.w, doors.water.h);
    ctx.fillStyle = "#bae6fd";
    ctx.fillText("SU", doors.water.x + doors.water.w / 2, doors.water.y - 5);

    updatePlayer(fireBoy, "ArrowLeft", "ArrowRight", "ArrowUp");
    updatePlayer(waterGirl, "KeyA", "KeyD", "KeyW");

    gems.forEach(g => {
      if (g.collected) return;
      const box = { x: g.x - 8, y: g.y - 8, w: 16, h: 16 };

      if (g.type === "fire" && rectsOverlap(fireBoy, box)) {
        g.collected = true;
        score += 50;
        liveScoreEl.textContent = score;
        playBeep(760, 0.07);
      } else if (g.type === "water" && rectsOverlap(waterGirl, box)) {
        g.collected = true;
        score += 50;
        liveScoreEl.textContent = score;
        playBeep(840, 0.07);
      }

      if (!g.collected) {
        ctx.fillStyle = g.type === "fire" ? "#f87171" : "#38bdf8";
        ctx.beginPath();
        ctx.moveTo(g.x, g.y - 8);
        ctx.lineTo(g.x + 8, g.y);
        ctx.lineTo(g.x, g.y + 8);
        ctx.lineTo(g.x - 8, g.y);
        ctx.closePath();
        ctx.fill();
      }
    });

    for (const h of hazards) {
      if ((h.type === "water" || h.type === "acid") && rectsOverlap(fireBoy, h)) {
        gameEnded = true;
        playBeep(140, 0.35, "sawtooth");
        drawEndOverlay("ATEŞ SÖNDÜ!", "#ef4444", "Ateş suya veya yeşil zehire basmamalı!", score, "atesvesu");
        return;
      }
      if ((h.type === "fire" || h.type === "acid") && rectsOverlap(waterGirl, h)) {
        gameEnded = true;
        playBeep(140, 0.35, "sawtooth");
        drawEndOverlay("SU BUHARLAŞTI!", "#38bdf8", "Su lava veya yeşil zehire basmamalı!", score, "atesvesu");
        return;
      }
    }

    drawCharacter(fireBoy, true);
    drawCharacter(waterGirl, false);

    if (rectsOverlap(fireBoy, doors.fire) && rectsOverlap(waterGirl, doors.water)) {
      score += 200;
      liveScoreEl.textContent = score;
      gameEnded = true;
      playBeep(880, 0.25);
      drawEndOverlay("TAPINAK TAMAMLANDI!", "#4ade80", "Ateş ve Su birlikte çıkışa ulaştı!", score, "atesvesu");
      return;
    }

    frame++;
    gameLoopId = requestAnimationFrame(loop);
  }
  loop();
}

// 1. UZAY İSTİLA
function runSpaceGame() {
  let ship = { x: 300, y: 390, w: 40, h: 24, speed: 6 };
  let bullets = [];
  let enemies = [];
  let score = 0;
  let frame = 0;
  let gameOver = false;
  let shootCooldown = 0;

  function loop() {
    if (gameOver) {
      if (keys["Enter"]) { startSelectedGame("uzay"); return; }
      gameLoopId = requestAnimationFrame(loop);
      return;
    }

    ctx.fillStyle = "#060b19";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#ffffff";
    for (let i = 0; i < 25; i++) {
      ctx.fillRect((i * 73 + frame) % canvas.width, (i * 41 + frame * 2) % canvas.height, 2, 2);
    }

    if ((keys["ArrowLeft"] || keys["KeyA"]) && ship.x > 10) ship.x -= ship.speed;
    if ((keys["ArrowRight"] || keys["KeyD"]) && ship.x < canvas.width - ship.w - 10) ship.x += ship.speed;

    if (shootCooldown > 0) shootCooldown--;
    if (keys["Space"] && shootCooldown === 0) {
      bullets.push({ x: ship.x + ship.w / 2 - 2, y: ship.y, w: 4, h: 12 });
      shootCooldown = 14;
      playBeep(680, 0.05);
    }

    if (frame % 42 === 0) {
      enemies.push({
        x: Math.random() * (canvas.width - 36),
        y: -30,
        w: 32,
        h: 26,
        speed: 2 + Math.min(3.5, score / 200)
      });
    }

    ctx.fillStyle = "#ffea00";
    for (let i = bullets.length - 1; i >= 0; i--) {
      bullets[i].y -= 8;
      ctx.fillRect(bullets[i].x, bullets[i].y, bullets[i].w, bullets[i].h);
      if (bullets[i].y < 0) bullets.splice(i, 1);
    }

    for (let i = enemies.length - 1; i >= 0; i--) {
      const en = enemies[i];
      en.y += en.speed;

      ctx.fillStyle = "#ef4444";
      ctx.fillRect(en.x, en.y, en.w, en.h);
      ctx.fillStyle = "#fff";
      ctx.fillRect(en.x + 6, en.y + 8, 5, 5);
      ctx.fillRect(en.x + 21, en.y + 8, 5, 5);

      for (let j = bullets.length - 1; j >= 0; j--) {
        const b = bullets[j];
        if (b.x < en.x + en.w && b.x + b.w > en.x && b.y < en.y + en.h && b.y + b.h > en.y) {
          enemies.splice(i, 1);
          bullets.splice(j, 1);
          score += 10;
          liveScoreEl.textContent = score;
          playBeep(280, 0.07, "sawtooth");
          break;
        }
      }

      if (en.y + en.h > canvas.height) {
        gameOver = true;
        playBeep(150, 0.3, "sawtooth");
        drawGameOver(score, "uzay");
      }
    }

    ctx.fillStyle = "#38bdf8";
    ctx.beginPath();
    ctx.moveTo(ship.x + ship.w / 2, ship.y);
    ctx.lineTo(ship.x + ship.w, ship.y + ship.h);
    ctx.lineTo(ship.x, ship.y + ship.h);
    ctx.closePath();
    ctx.fill();

    frame++;
    gameLoopId = requestAnimationFrame(loop);
  }
  loop();
}

// 2. OTOBAN MAKAS USTASI
function runCarGame() {
  const lanes = [170, 270, 370, 470];
  let currentLane = 1;
  let player = { x: lanes[currentLane] - 20, y: 340, w: 40, h: 70 };
  let traffic = [];
  let score = 0;
  let frame = 0;
  let gameOver = false;
  let moveLock = false;

  function loop() {
    if (gameOver) {
      if (keys["Enter"]) { startSelectedGame("araba"); return; }
      gameLoopId = requestAnimationFrame(loop);
      return;
    }

    ctx.fillStyle = "#166534";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#334155";
    ctx.fillRect(120, 0, 400, canvas.height);

    ctx.fillStyle = "#f8fafc";
    for (let y = (frame * 7) % 60 - 60; y < canvas.height; y += 60) {
      ctx.fillRect(220, y, 4, 32);
      ctx.fillRect(320, y, 4, 32);
      ctx.fillRect(420, y, 4, 32);
    }

    if ((keys["ArrowLeft"] || keys["KeyA"]) && !moveLock) {
      if (currentLane > 0) { currentLane--; playBeep(400, 0.04); }
      moveLock = true;
    } else if ((keys["ArrowRight"] || keys["KeyD"]) && !moveLock) {
      if (currentLane < lanes.length - 1) { currentLane++; playBeep(400, 0.04); }
      moveLock = true;
    }
    if (!keys["ArrowLeft"] && !keys["KeyA"] && !keys["ArrowRight"] && !keys["KeyD"]) {
      moveLock = false;
    }

    const targetX = lanes[currentLane] - 20;
    player.x += (targetX - player.x) * 0.25;

    if (frame % 48 === 0) {
      const lane = Math.floor(Math.random() * lanes.length);
      const colors = ["#ef4444", "#eab308", "#a855f7", "#06b6d4"];
      traffic.push({
        x: lanes[lane] - 20,
        y: -80,
        w: 40,
        h: 70,
        speed: 4.5 + Math.min(5, score / 150),
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }

    for (let i = traffic.length - 1; i >= 0; i--) {
      const car = traffic[i];
      car.y += car.speed;

      ctx.fillStyle = car.color;
      ctx.fillRect(car.x, car.y, car.w, car.h);
      ctx.fillStyle = "#0f172a";
      ctx.fillRect(car.x + 5, car.y + 12, 30, 16);

      if (
        player.x + 4 < car.x + car.w &&
        player.x + player.w - 4 > car.x &&
        player.y + 4 < car.y + car.h &&
        player.y + player.h - 4 > car.y
      ) {
        gameOver = true;
        playBeep(130, 0.35, "sawtooth");
        drawGameOver(score, "araba");
      }

      if (car.y > canvas.height) {
        traffic.splice(i, 1);
        score += 10;
        liveScoreEl.textContent = score;
      }
    }

    ctx.fillStyle = "#f97316";
    ctx.fillRect(player.x, player.y, player.w, player.h);
    ctx.fillStyle = "#e0f2fe";
    ctx.fillRect(player.x + 5, player.y + 15, 30, 15);

    frame++;
    gameLoopId = requestAnimationFrame(loop);
  }
  loop();
}

// 3. SÜPER TUĞLA KIRICI
function runBreakoutGame() {
  let paddle = { x: 270, y: 405, w: 100, h: 14 };
  let ball = { x: 320, y: 300, r: 8, dx: 4, dy: -4 };
  let score = 0;
  let gameOver = false;

  const rows = 5, cols = 8;
  const bricks = [];
  const rowColors = ["#ef4444", "#f97316", "#eab308", "#22c55e", "#3b82f6"];

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      bricks.push({
        x: 36 + c * 72,
        y: 45 + r * 26,
        w: 64,
        h: 18,
        alive: true,
        color: rowColors[r]
      });
    }
  }

  function loop() {
    if (gameOver) {
      if (keys["Enter"]) { startSelectedGame("tugla"); return; }
      gameLoopId = requestAnimationFrame(loop);
      return;
    }

    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    if (keys["ArrowLeft"] || keys["KeyA"]) paddle.x -= 7;
    else if (keys["ArrowRight"] || keys["KeyD"]) paddle.x += 7;
    else paddle.x = mouseX - paddle.w / 2;

    paddle.x = Math.max(0, Math.min(canvas.width - paddle.w, paddle.x));

    ball.x += ball.dx;
    ball.y += ball.dy;

    if (ball.x - ball.r < 0 || ball.x + ball.r > canvas.width) {
      ball.dx *= -1;
      playBeep(440, 0.04);
    }
    if (ball.y - ball.r < 0) {
      ball.dy *= -1;
      playBeep(440, 0.04);
    }

    if (
      ball.y + ball.r >= paddle.y &&
      ball.x >= paddle.x &&
      ball.x <= paddle.x + paddle.w &&
      ball.dy > 0
    ) {
      ball.dy *= -1;
      playBeep(560, 0.05);
    }

    let aliveCount = 0;
    bricks.forEach(b => {
      if (!b.alive) return;
      aliveCount++;
      ctx.fillStyle = b.color;
      ctx.fillRect(b.x, b.y, b.w, b.h);

      if (
        ball.x + ball.r > b.x &&
        ball.x - ball.r < b.x + b.w &&
        ball.y + ball.r > b.y &&
        ball.y - ball.r < b.y + b.h
      ) {
        b.alive = false;
        ball.dy *= -1;
        score += 20;
        liveScoreEl.textContent = score;
        playBeep(700, 0.06);
      }
    });

    if (aliveCount === 0 || ball.y - ball.r > canvas.height) {
      gameOver = true;
      playBeep(160, 0.3, "sawtooth");
      drawGameOver(score, "tugla");
    }

    ctx.fillStyle = "#38bdf8";
    ctx.fillRect(paddle.x, paddle.y, paddle.w, paddle.h);

    ctx.fillStyle = "#ffea00";
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2);
    ctx.fill();

    gameLoopId = requestAnimationFrame(loop);
  }
  loop();
}

// 4. EFSANE YILAN OYUNU
function runSnakeGame() {
  const grid = 20;
  const cols = canvas.width / grid;
  const rows = canvas.height / grid;
  let snake = [{ x: 10, y: 10 }, { x: 9, y: 10 }, { x: 8, y: 10 }];
  let dir = { x: 1, y: 0 };
  let nextDir = { x: 1, y: 0 };
  let food = { x: 18, y: 12 };
  let score = 0;
  let tick = 0;
  let gameOver = false;

  function spawnFood() {
    food = {
      x: Math.floor(Math.random() * cols),
      y: Math.floor(Math.random() * rows)
    };
  }

  function loop() {
    if (gameOver) {
      if (keys["Enter"]) { startSelectedGame("yilan"); return; }
      gameLoopId = requestAnimationFrame(loop);
      return;
    }

    if ((keys["ArrowUp"] || keys["KeyW"]) && dir.y === 0) nextDir = { x: 0, y: -1 };
    if ((keys["ArrowDown"] || keys["KeyS"]) && dir.y === 0) nextDir = { x: 0, y: 1 };
    if ((keys["ArrowLeft"] || keys["KeyA"]) && dir.x === 0) nextDir = { x: -1, y: 0 };
    if ((keys["ArrowRight"] || keys["KeyD"]) && dir.x === 0) nextDir = { x: 1, y: 0 };

    tick++;
    if (tick % 6 === 0) {
      dir = nextDir;
      const head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };

      if (
        head.x < 0 || head.x >= cols ||
        head.y < 0 || head.y >= rows ||
        snake.some(seg => seg.x === head.x && seg.y === head.y)
      ) {
        gameOver = true;
        playBeep(140, 0.3, "sawtooth");
        drawGameOver(score, "yilan");
        return;
      }

      snake.unshift(head);

      if (head.x === food.x && head.y === food.y) {
        score += 15;
        liveScoreEl.textContent = score;
        playBeep(750, 0.07);
        spawnFood();
      } else {
        snake.pop();
      }
    }

    ctx.fillStyle = "#142615";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#ef4444";
    ctx.fillRect(food.x * grid + 2, food.y * grid + 2, grid - 4, grid - 4);

    snake.forEach((seg, idx) => {
      ctx.fillStyle = idx === 0 ? "#a3e635" : "#4ade80";
      ctx.fillRect(seg.x * grid + 1, seg.y * grid + 1, grid - 2, grid - 2);
    });

    gameLoopId = requestAnimationFrame(loop);
  }
  loop();
}

// ==========================================
// PORTAL KONTROLLERİ & ETKİLEŞİMLER
// ==========================================
document.querySelectorAll(".cat-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    playBeep(480, 0.05);
    document.querySelectorAll(".cat-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentCategory = btn.dataset.cat;

    stopCurrentGame();
    ruffleContainer.classList.add("hidden");
    playerSection.classList.add("hidden");
    catalogSection.classList.remove("hidden");
    renderCatalog();
  });
});

document.getElementById("searchBtn").addEventListener("click", () => {
  searchQuery = document.getElementById("searchInput").value;
  stopCurrentGame();
  ruffleContainer.classList.add("hidden");
  playerSection.classList.add("hidden");
  catalogSection.classList.remove("hidden");
  renderCatalog();
});

document.getElementById("searchInput").addEventListener("input", e => {
  searchQuery = e.target.value;
  if (!playerSection.classList.contains("hidden")) {
    stopCurrentGame();
    ruffleContainer.classList.add("hidden");
    playerSection.classList.add("hidden");
    catalogSection.classList.remove("hidden");
  }
  renderCatalog();
});

document.getElementById("backToHomeBtn").addEventListener("click", () => {
  playBeep(360, 0.06);
  stopCurrentGame();
  ruffleContainer.classList.add("hidden");
  ruffleContainer.innerHTML = "";
  playerSection.classList.add("hidden");
  catalogSection.classList.remove("hidden");
});

document.getElementById("crtToggle").addEventListener("click", function () {
  const overlay = document.getElementById("crt-overlay");
  overlay.classList.toggle("hidden");
  const isOn = !overlay.classList.contains("hidden");
  this.textContent = `📺 CRT Modu: ${isOn ? "AÇIK" : "KAPALI"}`;
  this.classList.toggle("active", isOn);
  playBeep(500, 0.05);
});

document.getElementById("soundToggle").addEventListener("click", function () {
  soundEnabled = !soundEnabled;
  this.textContent = `🔊 Ses: ${soundEnabled ? "AÇIK" : "KAPALI"}`;
  this.classList.toggle("active", soundEnabled);
  if (soundEnabled) playBeep(600, 0.06);
});

document.getElementById("theaterBtn").addEventListener("click", function () {
  const grid = document.querySelector(".main-grid");
  grid.classList.toggle("theater-mode");
  const isTheater = grid.classList.contains("theater-mode");
  this.textContent = isTheater ? "🗗 Normal Mod" : "🖥️ Sinema Modu";
  playBeep(520, 0.05);
});

document.getElementById("fullscreenBtn").addEventListener("click", () => {
  const stage = document.getElementById("flashStage");
  if (stage.requestFullscreen) stage.requestFullscreen();
});

document.getElementById("resetScoresBtn").addEventListener("click", () => {
  localStorage.removeItem("flash_kutusu_scores");
  renderHighScores();
  playBeep(300, 0.08);
});

// Başlangıç
renderHighScores();
renderCatalog();
