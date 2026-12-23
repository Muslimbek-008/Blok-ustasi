(function () {
  'use strict';

  /* =========================================================
     1. O'ZGARMAS KONSTANTALAR (Object.freeze bilan himoyalangan)
     ========================================================= */
  const GRID_SIZE = 8;
  const PROFILE_KEY = 'blok_ustasi_pro_profile_v1';
  const SIGN_SALT = 'BU-PRO-2026-SEC-SALT-v1';
  const MAX_AUDIO_BYTES = 25 * 1024 * 1024;
  const BLITZ_DURATION_MS = 120000;
  const BLITZ_LINE_BONUS_MS = 2000;
  const AD_DURATION_MS = 3000;

  const TOOL_COSTS = Object.freeze({
    rotate: 15,
    shuffle: 25,
    bomb: 40
  });

  const ALLOWED_EXTS = Object.freeze(['.mp3', '.wav', '.ogg', '.m4a']);
  const ALLOWED_MIMES = Object.freeze([
    'audio/mpeg', 'audio/mp3', 'audio/wav', 'audio/x-wav',
    'audio/ogg', 'audio/mp4', 'audio/x-m4a', 'audio/aac', ''
  ]);

  const THEMES = Object.freeze([
    Object.freeze({ id: 'neon', name: 'Kiber Neon', desc: 'Tungi yorqin uslub', price: 0, swatch: 'linear-gradient(135deg,#00f5d4,#3a86ff)' }),
    Object.freeze({ id: 'minimal', name: "Yorug' Minimal", desc: 'Kunduzgi toza dizayn', price: 100, swatch: 'linear-gradient(135deg,#ffffff,#2563eb)' }),
    Object.freeze({ id: 'gold', name: 'Oltin Qirol', desc: 'Shohona qora va oltin', price: 120, swatch: 'linear-gradient(135deg,#2b210e,#ffd166)' }),
    Object.freeze({ id: 'ice', name: 'Muz Kristallari', desc: 'Sovuq arktika ko‘ki', price: 150, swatch: 'linear-gradient(135deg,#0d263b,#90e0ef)' }),
    Object.freeze({ id: 'lava', name: 'Olovli Lava', desc: 'Qaynoq magma uslubi', price: 180, swatch: 'linear-gradient(135deg,#260d10,#ff6b35)' })
  ]);

  const THEME_PALETTES = Object.freeze({
    neon: Object.freeze(['#00f5d4', '#ff4d8d', '#ffbe0b', '#9b5de5', '#3a86ff', '#06d6a0']),
    minimal: Object.freeze(['#2563eb', '#e11d48', '#f59e0b', '#7c3aed', '#0ea5e9', '#10b981']),
    gold: Object.freeze(['#ffd166', '#f4a261', '#e9c46a', '#e76f51', '#ffb703', '#c9a227']),
    ice: Object.freeze(['#90e0ef', '#00b4d8', '#48cae4', '#caf0f8', '#0096c7', '#72efdd']),
    lava: Object.freeze(['#ff6b35', '#ffbe0b', '#ff3b5c', '#fb5607', '#ff9f1c', '#e63946'])
  });

  const QUEST_TEMPLATES = Object.freeze([
    Object.freeze({ id: 'q_lines', title: '10 ta qator/ustun tozala', target: 10, reward: 40 }),
    Object.freeze({ id: 'q_combo', title: '3 marta 2x+ kombo qil', target: 3, reward: 50 }),
    Object.freeze({ id: 'q_score', title: "Bitta o'yinda 500 ball to'pla", target: 500, reward: 60 })
  ]);

  const SHAPES = Object.freeze([
    Object.freeze([[1]]),
    Object.freeze([[1, 1]]),
    Object.freeze([[1], [1]]),
    Object.freeze([[1, 1, 1]]),
    Object.freeze([[1], [1], [1]]),
    Object.freeze([[1, 1, 1, 1]]),
    Object.freeze([[1], [1], [1], [1]]),
    Object.freeze([[1, 1, 1, 1, 1]]),
    Object.freeze([[1], [1], [1], [1], [1]]),
    Object.freeze([[1, 1], [1, 1]]),
    Object.freeze([[1, 1, 1], [1, 1, 1], [1, 1, 1]]),
    Object.freeze([[1, 0], [1, 1]]),
    Object.freeze([[0, 1], [1, 1]]),
    Object.freeze([[1, 1], [1, 0]]),
    Object.freeze([[1, 1], [0, 1]]),
    Object.freeze([[1, 1, 1], [0, 1, 0]]),
    Object.freeze([[1, 0], [1, 0], [1, 1]]),
    Object.freeze([[1, 1, 0], [0, 1, 1]])
  ]);

  /* =========================================================
     2. YASHIRIN KRIPTOGRAFIYA VA ANTI-CHEAT (ORQA FONDA)
     ========================================================= */
  const HAS_SUBTLE = Boolean(window.crypto && window.crypto.subtle);

  const SHA256_K = Object.freeze([
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
  ]);

  function sha256Fallback(message) {
    const bytes = new TextEncoder().encode(message);
    const bitLen = bytes.length * 8;
    const withOne = bytes.length + 1;
    const padLen = ((withOne + 8) % 64 === 0) ? 0 : (64 - ((withOne + 8) % 64));
    const totalLen = withOne + padLen + 8;
    const data = new Uint8Array(totalLen);
    data.set(bytes);
    data[bytes.length] = 0x80;

    const view = new DataView(data.buffer);
    view.setUint32(totalLen - 8, Math.floor(bitLen / 0x100000000), false);
    view.setUint32(totalLen - 4, bitLen >>> 0, false);

    let h0 = 0x6a09e667, h1 = 0xbb67ae85, h2 = 0x3c6ef372, h3 = 0xa54ff53a;
    let h4 = 0x510e527f, h5 = 0x9b05688c, h6 = 0x1f83d9ab, h7 = 0x5be0cd19;
    const w = new Uint32Array(64);

    for (let offset = 0; offset < totalLen; offset += 64) {
      for (let i = 0; i < 16; i++) w[i] = view.getUint32(offset + i * 4, false);
      for (let i = 16; i < 64; i++) {
        const s0 = ((w[i - 15] >>> 7) | (w[i - 15] << 25)) ^ ((w[i - 15] >>> 18) | (w[i - 15] << 14)) ^ (w[i - 15] >>> 3);
        const s1 = ((w[i - 2] >>> 17) | (w[i - 2] << 15)) ^ ((w[i - 2] >>> 19) | (w[i - 2] << 13)) ^ (w[i - 2] >>> 10);
        w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
      }

      let a = h0, b = h1, c = h2, d = h3, e = h4, f = h5, g = h6, h = h7;
      for (let i = 0; i < 64; i++) {
        const S1 = ((e >>> 6) | (e << 26)) ^ ((e >>> 11) | (e << 21)) ^ ((e >>> 25) | (e << 7));
        const ch = (e & f) ^ (~e & g);
        const temp1 = (h + S1 + ch + SHA256_K[i] + w[i]) >>> 0;
        const S0 = ((a >>> 2) | (a << 30)) ^ ((a >>> 13) | (a << 19)) ^ ((a >>> 22) | (a << 10));
        const maj = (a & b) ^ (a & c) ^ (b & c);
        const temp2 = (S0 + maj) >>> 0;

        h = g; g = f; f = e; e = (d + temp1) >>> 0;
        d = c; c = b; b = a; a = (temp1 + temp2) >>> 0;
      }

      h0 = (h0 + a) >>> 0; h1 = (h1 + b) >>> 0; h2 = (h2 + c) >>> 0; h3 = (h3 + d) >>> 0;
      h4 = (h4 + e) >>> 0; h5 = (h5 + f) >>> 0; h6 = (h6 + g) >>> 0; h7 = (h7 + h) >>> 0;
    }

    return [h0, h1, h2, h3, h4, h5, h6, h7]
      .map(function (v) { return v.toString(16).padStart(8, '0'); })
      .join('');
  }

  async function sha256Hex(str) {
    if (HAS_SUBTLE) {
      try {
        const digest = await window.crypto.subtle.digest('SHA-256', new TextEncoder().encode(str));
        return Array.from(new Uint8Array(digest))
          .map(function (b) { return b.toString(16).padStart(2, '0'); })
          .join('');
      } catch (_) {
        return sha256Fallback(str);
      }
    }
    return sha256Fallback(str);
  }

  function generateCryptoSeed() {
    const buf = new Uint32Array(1);
    if (window.crypto && window.crypto.getRandomValues) {
      window.crypto.getRandomValues(buf);
      return buf[0] >>> 0;
    }
    return ((Date.now() ^ 0x9e3779b9) >>> 0);
  }

  function createMulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function getTodayKey() {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  /* =========================================================
     3. SOF O'YIN MANTIG'I
     ========================================================= */
  function cloneShape(shape) {
    return shape.map(function (row) { return row.slice(); });
  }

  function rotateShapeCW(shape) {
    const rows = shape.length;
    const cols = shape[0].length;
    const out = [];
    for (let c = 0; c < cols; c++) {
      const newRow = [];
      for (let r = rows - 1; r >= 0; r--) newRow.push(shape[r][c]);
      out.push(newRow);
    }
    return out;
  }

  function createEmptyBoard() {
    const b = [];
    for (let r = 0; r < GRID_SIZE; r++) b.push(new Array(GRID_SIZE).fill(null));
    return b;
  }

  function generateTray(rng) {
    const tray = [];
    for (let i = 0; i < 3; i++) {
      const shapeIdx = Math.floor(rng() * SHAPES.length);
      const colorIdx = Math.floor(rng() * 6);
      tray.push({
        shape: cloneShape(SHAPES[shapeIdx]),
        colorIdx: colorIdx,
        used: false
      });
    }
    return tray;
  }

  function setupLevelDiamonds(board, rng, level) {
    const target = Math.min(4 + (level - 1) * 2, 16);
    const obstacleCount = Math.min(2 + level, 10);
    let placed = 0, guard = 0;

    while (placed < target && guard < 200) {
      guard++;
      const r = Math.floor(rng() * GRID_SIZE);
      const c = Math.floor(rng() * GRID_SIZE);
      if (board[r][c] === null) {
        board[r][c] = { colorIdx: Math.floor(rng() * 6), diamond: true };
        placed++;
      }
    }

    let obs = 0;
    guard = 0;
    while (obs < obstacleCount && guard < 200) {
      guard++;
      const r = Math.floor(rng() * GRID_SIZE);
      const c = Math.floor(rng() * GRID_SIZE);
      if (board[r][c] === null) {
        board[r][c] = { colorIdx: Math.floor(rng() * 6), diamond: false };
        obs++;
      }
    }
    return placed;
  }

  function canPlace(board, shape, row, col) {
    for (let r = 0; r < shape.length; r++) {
      for (let c = 0; c < shape[r].length; c++) {
        if (!shape[r][c]) continue;
        const nr = row + r, nc = col + c;
        if (nr < 0 || nr >= GRID_SIZE || nc < 0 || nc >= GRID_SIZE) return false;
        if (board[nr][nc] !== null) return false;
      }
    }
    return true;
  }

  function hasAnyValidMove(board, tray) {
    for (let i = 0; i < tray.length; i++) {
      const item = tray[i];
      if (!item || item.used) continue;
      for (let r = 0; r < GRID_SIZE; r++) {
        for (let c = 0; c < GRID_SIZE; c++) {
          if (canPlace(board, item.shape, r, c)) return true;
        }
      }
    }
    return false;
  }

  function findDensest3x3(board) {
    let bestR = 2, bestC = 2, bestCount = -1;
    for (let r = 0; r <= GRID_SIZE - 3; r++) {
      for (let c = 0; c <= GRID_SIZE - 3; c++) {
        let count = 0;
        for (let dr = 0; dr < 3; dr++) {
          for (let dc = 0; dc < 3; dc++) {
            if (board[r + dr][c + dc] !== null) count++;
          }
        }
        if (count > bestCount) {
          bestCount = count;
          bestR = r;
          bestC = c;
        }
      }
    }
    return { r: bestR, c: bestC };
  }

  function applyMovePure(sim, move) {
    if (move.type === 'ROTATE') {
      const slotItem = sim.tray[move.slot];
      if (!slotItem || slotItem.used) return { ok: false };
      slotItem.shape = rotateShapeCW(slotItem.shape);
      return { ok: true, clearedCells: [], linesCleared: 0, pointsGained: 0, diamondsFound: 0 };
    }

    if (move.type === 'SHUFFLE') {
      sim.tray = generateTray(sim.rng);
      return { ok: true, clearedCells: [], linesCleared: 0, pointsGained: 0, diamondsFound: 0 };
    }

    if (move.type === 'BOMB') {
      if (move.row < 0 || move.row >= GRID_SIZE || move.col < 0 || move.col >= GRID_SIZE) return { ok: false };
      const clearedCells = [];
      let diamondsFound = 0;
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          const rr = move.row + dr, cc = move.col + dc;
          if (rr >= 0 && rr < GRID_SIZE && cc >= 0 && cc < GRID_SIZE && sim.board[rr][cc] !== null) {
            if (sim.board[rr][cc].diamond) diamondsFound++;
            clearedCells.push({ r: rr, c: cc, colorIdx: sim.board[rr][cc].colorIdx });
            sim.board[rr][cc] = null;
          }
        }
      }
      sim.diamondsCollected += diamondsFound;
      return { ok: true, clearedCells: clearedCells, linesCleared: 0, pointsGained: clearedCells.length * 2, diamondsFound: diamondsFound };
    }

    if (move.type === 'REVIVE') {
      if (sim.reviveUsed) return { ok: false };
      sim.reviveUsed = true;
      const area = findDensest3x3(sim.board);
      const clearedCells = [];
      let diamondsFound = 0;
      for (let dr = 0; dr < 3; dr++) {
        for (let dc = 0; dc < 3; dc++) {
          const rr = area.r + dr, cc = area.c + dc;
          if (sim.board[rr][cc] !== null) {
            if (sim.board[rr][cc].diamond) diamondsFound++;
            clearedCells.push({ r: rr, c: cc, colorIdx: sim.board[rr][cc].colorIdx });
            sim.board[rr][cc] = null;
          }
        }
      }
      sim.diamondsCollected += diamondsFound;
      return { ok: true, clearedCells: clearedCells, linesCleared: 0, pointsGained: 0, diamondsFound: diamondsFound };
    }

    if (move.type !== 'PLACE') return { ok: false };
    const item = sim.tray[move.slot];
    if (!item || item.used) return { ok: false };
    if (!canPlace(sim.board, item.shape, move.row, move.col)) return { ok: false };

    let placedCount = 0;
    for (let r = 0; r < item.shape.length; r++) {
      for (let c = 0; c < item.shape[r].length; c++) {
        if (item.shape[r][c]) {
          sim.board[move.row + r][move.col + c] = { colorIdx: item.colorIdx, diamond: false };
          placedCount++;
        }
      }
    }
    item.used = true;

    const fullRows = [], fullCols = [];
    for (let r = 0; r < GRID_SIZE; r++) {
      let full = true;
      for (let c = 0; c < GRID_SIZE; c++) if (sim.board[r][c] === null) { full = false; break; }
      if (full) fullRows.push(r);
    }
    for (let c = 0; c < GRID_SIZE; c++) {
      let full = true;
      for (let r = 0; r < GRID_SIZE; r++) if (sim.board[r][c] === null) { full = false; break; }
      if (full) fullCols.push(c);
    }

    const clearedMap = new Set();
    const clearedCells = [];
    let diamondsFound = 0;

    function clearCell(r, c) {
      const key = r + ',' + c;
      if (clearedMap.has(key)) return;
      clearedMap.add(key);
      const cellObj = sim.board[r][c];
      if (cellObj) {
        if (cellObj.diamond) diamondsFound++;
        clearedCells.push({ r: r, c: c, colorIdx: cellObj.colorIdx });
      }
      sim.board[r][c] = null;
    }

    fullRows.forEach(function (r) { for (let c = 0; c < GRID_SIZE; c++) clearCell(r, c); });
    fullCols.forEach(function (c) { for (let r = 0; r < GRID_SIZE; r++) clearCell(r, c); });

    const linesCleared = fullRows.length + fullCols.length;
    let pointsGained = placedCount;
    if (linesCleared > 0) {
      sim.combo += 1;
      pointsGained += linesCleared * 10 * linesCleared + (sim.combo - 1) * 15 + diamondsFound * 25;
    } else {
      sim.combo = 0;
    }

    sim.score += pointsGained;
    sim.diamondsCollected += diamondsFound;

    if (sim.tray.every(function (t) { return t.used; })) {
      sim.tray = generateTray(sim.rng);
    }

    return {
      ok: true,
      clearedCells: clearedCells,
      linesCleared: linesCleared,
      pointsGained: pointsGained,
      diamondsFound: diamondsFound
    };
  }

  /* =========================================================
     4. IMZOLI PROFIL (YASHIRIN SHA-256 HIMOYA)
     ========================================================= */
  function createDefaultProfile() {
    return {
      coins: 100,
      best: { classic: 0, levels: 0, blitz: 0 },
      level: 1,
      activeTheme: 'neon',
      unlockedThemes: ['neon'],
      dailyClaimDate: '',
      dailyStreak: 0,
      questDate: getTodayKey(),
      quests: QUEST_TEMPLATES.map(function (q) {
        return { id: q.id, progress: 0, claimed: false };
      })
    };
  }

  let profile = createDefaultProfile();

  async function signProfile(data) {
    return sha256Hex(SIGN_SALT + '|' + JSON.stringify(data));
  }

  function ensureDailyQuestsFresh() {
    const today = getTodayKey();
    if (profile.questDate !== today) {
      profile.questDate = today;
      profile.quests = QUEST_TEMPLATES.map(function (q) {
        return { id: q.id, progress: 0, claimed: false };
      });
    }
  }

  async function loadProfile() {
    try {
      const raw = window.localStorage.getItem(PROFILE_KEY);
      if (!raw) {
        profile = createDefaultProfile();
        await saveProfile();
        return;
      }
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed.data !== 'object' || typeof parsed.sig !== 'string') {
        throw new Error('Invalid');
      }
      const expected = await signProfile(parsed.data);
      if (expected !== parsed.sig) {
        // Soxta o'zgartirish aniqlansa, jimgina asl holatga qaytariladi
        profile = createDefaultProfile();
        window.localStorage.removeItem(PROFILE_KEY);
        await saveProfile();
      } else {
        profile = Object.assign(createDefaultProfile(), parsed.data);
        ensureDailyQuestsFresh();
      }
    } catch (_) {
      profile = createDefaultProfile();
      try { window.localStorage.removeItem(PROFILE_KEY); } catch (e) {}
    }
    applyTheme(profile.activeTheme);
  }

  async function saveProfile() {
    try {
      const sig = await signProfile(profile);
      window.localStorage.setItem(PROFILE_KEY, JSON.stringify({ data: profile, sig: sig }));
    } catch (_) {}
    updateQuestBadge();
  }

  function getActivePalette() {
    return THEME_PALETTES[profile.activeTheme] || THEME_PALETTES.neon;
  }

  function colorFromIdx(idx) {
    const pal = getActivePalette();
    return pal[idx % pal.length];
  }

  function applyTheme(themeId) {
    const valid = THEMES.some(function (t) { return t.id === themeId; });
    const chosen = valid ? themeId : 'neon';
    profile.activeTheme = chosen;
    document.documentElement.setAttribute('data-theme', chosen);
    renderBoard();
    renderTray();
  }

  /* =========================================================
     5. ZARRACHALAR (PARTICLES) VA SILKINISH
     ========================================================= */
  const fx = { particles: [], rafId: null };

  function syncCanvasSize() {
    const wrap = els.boardWrap;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = wrap.clientWidth;
    const h = wrap.clientHeight;
    if (els.fxCanvas.width !== Math.floor(w * dpr) || els.fxCanvas.height !== Math.floor(h * dpr)) {
      els.fxCanvas.width = Math.floor(w * dpr);
      els.fxCanvas.height = Math.floor(h * dpr);
    }
  }

  function spawnCellParticles(r, c, color, count) {
    const wrapRect = els.boardWrap.getBoundingClientRect();
    const cellRect = cellNodes[r][c].getBoundingClientRect();
    const cx = cellRect.left - wrapRect.left + cellRect.width / 2;
    const cy = cellRect.top - wrapRect.top + cellRect.height / 2;

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1.6 + Math.random() * 4.5;
      fx.particles.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.3,
        size: 3 + Math.random() * 4.5,
        color: color,
        alpha: 1,
        decay: 0.024 + Math.random() * 0.02
      });
    }
    if (!fx.rafId) {
      syncCanvasSize();
      fx.rafId = requestAnimationFrame(stepParticles);
    }
  }

  function stepParticles() {
    const ctx = els.fxCanvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, els.boardWrap.clientWidth, els.boardWrap.clientHeight);

    for (let i = fx.particles.length - 1; i >= 0; i--) {
      const p = fx.particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.14;
      p.alpha -= p.decay;
      if (p.alpha <= 0) {
        fx.particles.splice(i, 1);
        continue;
      }
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    if (fx.particles.length > 0) fx.rafId = requestAnimationFrame(stepParticles);
    else fx.rafId = null;
  }

  function triggerShake(heavy) {
    els.boardWrap.classList.remove('shake', 'shake-heavy');
    void els.boardWrap.offsetWidth;
    els.boardWrap.classList.add(heavy ? 'shake-heavy' : 'shake');
  }

  /* =========================================================
     6. UMUMIY OVOZ (MASTER MUTE), OVOZLI TABRIK VA MUSIQA
     ========================================================= */
  let audioCtx = null;
  let musicGain = null;
  let masterMuted = false;
  let voiceDuckTimer = null;

  function ensureAudioCtx() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      audioCtx = new Ctx();
      musicGain = audioCtx.createGain();
      musicGain.gain.value = masterMuted ? 0 : (musicState.volume * 0.25);
      musicGain.connect(audioCtx.destination);
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(function () {});
    }
    return audioCtx;
  }

  function playTone(freq, duration, type, volume, delay) {
    if (masterMuted) return;
    const ctx = ensureAudioCtx();
    if (!ctx) return;
    const start = ctx.currentTime + (delay || 0);
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(volume || 0.12, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + duration);
  }

  const SFX = {
    pick: function () { playTone(520, 0.05, 'sine', 0.08, 0); },
    place: function () { playTone(260, 0.08, 'triangle', 0.11, 0); },
    tool: function () {
      playTone(640, 0.09, 'sine', 0.1, 0);
      playTone(820, 0.11, 'sine', 0.09, 0.06);
    },
    bomb: function () {
      playTone(130, 0.24, 'sawtooth', 0.16, 0);
      playTone(85, 0.3, 'triangle', 0.16, 0.08);
    },
    clear: function (tier) {
      const chords = [
        [440, 554, 659],
        [523, 659, 784, 1046],
        [587, 740, 880, 1175],
        [659, 831, 988, 1319],
        [784, 988, 1175, 1568]
      ];
      const notes = chords[Math.min(tier, chords.length - 1)];
      notes.forEach(function (f, i) {
        playTone(f, 0.18 + i * 0.03, i === 0 ? 'triangle' : 'sine', 0.13, i * 0.055);
      });
    },
    win: function () {
      [523, 659, 784, 1046].forEach(function (f, i) {
        playTone(f, 0.18, 'triangle', 0.13, i * 0.09);
      });
    },
    gameover: function () {
      playTone(310, 0.18, 'sawtooth', 0.09, 0);
      playTone(230, 0.22, 'sawtooth', 0.09, 0.16);
      playTone(165, 0.35, 'sawtooth', 0.09, 0.34);
    }
  };

  /* Ovozli tabrik (GREAT!, EXCELLENT!, AMAZING!, UNBELIEVABLE!) */
  let cachedEnVoice = null;
  function pickEnglishVoice() {
    if (!('speechSynthesis' in window)) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    if (voices.length === 0) return null;
    cachedEnVoice =
      voices.find(function (v) { return v.lang === 'en-US' && /google|aria|guy|zira|david|samantha/i.test(v.name); }) ||
      voices.find(function (v) { return v.lang && v.lang.toLowerCase().startsWith('en'); }) ||
      voices[0];
    return cachedEnVoice;
  }

  if ('speechSynthesis' in window && typeof window.speechSynthesis.addEventListener === 'function') {
    window.speechSynthesis.addEventListener('voiceschanged', pickEnglishVoice);
    pickEnglishVoice();
  }

  function speakCallout(text) {
    if (masterMuted || !text) return;
    if (!('speechSynthesis' in window) || typeof window.SpeechSynthesisUtterance !== 'function') return;

    try {
      window.speechSynthesis.cancel();
      const utter = new window.SpeechSynthesisUtterance(text);
      const voice = cachedEnVoice || pickEnglishVoice();
      if (voice) utter.voice = voice;
      utter.lang = 'en-US';
      utter.rate = 1.06;
      utter.pitch = 1.15;
      utter.volume = 1.0;

      // Ovoz chiqayotganda fon musiqasini qisqa pasaytirib turish
      musicState.voiceDucked = true;
      applyMusicVolume();

      const restoreDuck = function () {
        if (voiceDuckTimer) { clearTimeout(voiceDuckTimer); voiceDuckTimer = null; }
        musicState.voiceDucked = false;
        applyMusicVolume();
      };

      utter.onend = restoreDuck;
      utter.onerror = restoreDuck;
      if (voiceDuckTimer) clearTimeout(voiceDuckTimer);
      voiceDuckTimer = setTimeout(restoreDuck, 1500);

      window.speechSynthesis.speak(utter);
    } catch (_) {}
  }

  function getClearCallout(linesCleared, combo) {
    const level = Math.max(linesCleared, combo);
    if (level >= 5) return { word: 'UNBELIEVABLE!', voice: 'Unbelievable!', tier: 4, heavy: true };
    if (level === 4) return { word: 'AMAZING!', voice: 'Amazing!', tier: 3, heavy: true };
    if (level === 3) return { word: 'EXCELLENT!', voice: 'Excellent!', tier: 2, heavy: true };
    if (level === 2) return { word: 'GREAT!', voice: 'Great!', tier: 1, heavy: false };
    return { word: null, voice: null, tier: 0, heavy: false };
  }

  const BUILTIN_TRACKS = [
    { id: 'builtin-1', name: 'Neon Chill (Oflayn)', type: 'synth', tempoMs: 420, notes: [220, 261.6, 329.6, 392, 329.6, 293.7, 261.6, 196], wave: 'sine' },
    { id: 'builtin-2', name: 'Kiber Ritm (Oflayn)', type: 'synth', tempoMs: 260, notes: [146.8, 220, 293.7, 220, 174.6, 261.6, 349.2, 261.6], wave: 'triangle' },
    { id: 'builtin-3', name: 'Tinch Fokus (Oflayn)', type: 'synth', tempoMs: 600, notes: [196, 246.9, 293.7, 370, 293.7, 246.9, 220, 164.8], wave: 'sine' }
  ];

  const musicState = {
    tracks: BUILTIN_TRACKS.slice(),
    currentIndex: 0,
    playing: false,
    volume: 0.45,
    adDucked: false,
    voiceDucked: false,
    synthTimer: null,
    step: 0,
    audioEl: new Audio()
  };
  musicState.audioEl.addEventListener('ended', nextTrack);

  function effectiveVolume() {
    if (masterMuted) return 0;
    let v = musicState.volume;
    if (musicState.adDucked) v *= 0.18;
    else if (musicState.voiceDucked) v *= 0.35;
    return v;
  }

  function applyMusicVolume() {
    const v = effectiveVolume();
    musicState.audioEl.muted = masterMuted;
    musicState.audioEl.volume = v;
    if (musicGain && audioCtx) {
      musicGain.gain.setTargetAtTime(v * 0.25, audioCtx.currentTime, 0.04);
    }
  }

  function stopSynthLoop() {
    if (musicState.synthTimer !== null) {
      clearInterval(musicState.synthTimer);
      musicState.synthTimer = null;
    }
  }

  function startSynthLoop(track) {
    stopSynthLoop();
    const ctx = ensureAudioCtx();
    if (!ctx || !musicGain) return;
    applyMusicVolume();
    musicState.step = 0;

    function playStep() {
      if (!musicState.playing || masterMuted) return;
      const freq = track.notes[musicState.step % track.notes.length];
      musicState.step++;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = track.wave;
      osc.frequency.setValueAtTime(freq, now);
      env.gain.setValueAtTime(0.001, now);
      env.gain.linearRampToValueAtTime(0.55, now + 0.04);
      env.gain.exponentialRampToValueAtTime(0.001, now + (track.tempoMs / 1000) * 0.9);
      osc.connect(env);
      env.connect(musicGain);
      osc.start(now);
      osc.stop(now + (track.tempoMs / 1000));
    }

    playStep();
    musicState.synthTimer = setInterval(playStep, track.tempoMs);
  }

  function playCurrentTrack() {
    const track = musicState.tracks[musicState.currentIndex];
    if (!track) return;
    musicState.playing = true;
    stopSynthLoop();
    musicState.audioEl.pause();

    if (track.type === 'synth') {
      startSynthLoop(track);
    } else {
      musicState.audioEl.src = track.url;
      applyMusicVolume();
      musicState.audioEl.play().catch(function () {
        musicState.playing = false;
        updateMusicUI();
      });
    }
    updateMusicUI();
  }

  function pauseMusic() {
    musicState.playing = false;
    stopSynthLoop();
    musicState.audioEl.pause();
    updateMusicUI();
  }

  function toggleMusic() {
    if (musicState.playing) pauseMusic();
    else playCurrentTrack();
  }

  function nextTrack() {
    if (musicState.tracks.length === 0) return;
    musicState.currentIndex = (musicState.currentIndex + 1) % musicState.tracks.length;
    if (musicState.playing) playCurrentTrack();
    else updateMusicUI();
  }

  function toggleMasterMute() {
    masterMuted = !masterMuted;
    els.btnSfx.textContent = masterMuted ? '🔇' : '🔊';
    els.btnSfx.classList.toggle('is-muted', masterMuted);
    applyMusicVolume();

    if (masterMuted) {
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    } else {
      ensureAudioCtx();
      SFX.pick();
    }
  }

  function validateAndAddFiles(fileList) {
    let added = 0;
    const errors = [];
    for (let i = 0; i < fileList.length; i++) {
      const file = fileList[i];
      const lower = file.name.toLowerCase();
      const hasExt = ALLOWED_EXTS.some(function (ext) { return lower.endsWith(ext); });
      const hasMime = ALLOWED_MIMES.indexOf(file.type) !== -1;

      if (!hasExt || !hasMime) {
        errors.push(file.name + ': ruxsat etilmagan format');
        continue;
      }
      if (file.size > MAX_AUDIO_BYTES) {
        errors.push(file.name + ': 25 MB dan katta');
        continue;
      }

      musicState.tracks.push({
        id: 'user-' + Date.now() + '-' + i,
        name: file.name,
        type: 'file',
        url: URL.createObjectURL(file)
      });
      added++;
    }

    if (added > 0) {
      musicState.currentIndex = musicState.tracks.length - 1;
      playCurrentTrack();
      showMusicStatus(added + ' ta qo‘shiq qo‘shildi.', false);
    } else if (errors.length > 0) {
      showMusicStatus('Rad etildi: ' + errors.join('; '), true);
    }
    renderTrackList();
  }

  function removeUserTrack(idx) {
    const track = musicState.tracks[idx];
    if (!track || track.type !== 'file') return;
    const wasCurrent = idx === musicState.currentIndex;
    if (wasCurrent) {
      musicState.audioEl.pause();
      musicState.audioEl.removeAttribute('src');
    }
    URL.revokeObjectURL(track.url);
    musicState.tracks.splice(idx, 1);

    if (musicState.currentIndex >= musicState.tracks.length) musicState.currentIndex = 0;
    if (wasCurrent && musicState.playing) playCurrentTrack();
    else updateMusicUI();
    renderTrackList();
  }

  window.addEventListener('beforeunload', function () {
    musicState.tracks.forEach(function (t) {
      if (t.type === 'file' && t.url) URL.revokeObjectURL(t.url);
    });
  });

  /* =========================================================
     7. O'YIN HOLATI VA DOM BOG'LASH
     ========================================================= */
  const state = {
    mode: 'classic',
    level: 1,
    diamondsTarget: 0,
    diamondsCollected: 0,
    seed: 0,
    rng: null,
    board: createEmptyBoard(),
    tray: [],
    score: 0,
    combo: 0,
    sessionCoins: 0,
    reviveUsed: false,
    gameOver: false,
    activeTool: null,
    moveLog: [],
    chainHash: 'GENESIS',
    blitzRemainingMs: BLITZ_DURATION_MS,
    blitzLastTick: 0,
    blitzTimerId: null
  };

  const els = {
    modeTabs: document.getElementById('modeTabs'),
    modeInfoBar: document.getElementById('modeInfoBar'),
    modeInfoText: document.getElementById('modeInfoText'),
    modeInfoRight: document.getElementById('modeInfoRight'),
    scoreVal: document.getElementById('scoreVal'),
    bestVal: document.getElementById('bestVal'),
    comboVal: document.getElementById('comboVal'),
    coinsVal: document.getElementById('coinsVal'),
    btnQuests: document.getElementById('btnQuests'),
    questBadge: document.getElementById('questBadge'),
    btnShop: document.getElementById('btnShop'),
    btnSfx: document.getElementById('btnSfx'),
    btnRestart: document.getElementById('btnRestart'),
    musicDot: document.getElementById('musicDot'),
    musicTitle: document.getElementById('musicTitle'),
    btnMusicToggle: document.getElementById('btnMusicToggle'),
    btnMusicNext: document.getElementById('btnMusicNext'),
    btnMusicModal: document.getElementById('btnMusicModal'),
    boardWrap: document.getElementById('boardWrap'),
    board: document.getElementById('board'),
    fxCanvas: document.getElementById('fxCanvas'),
    toastLayer: document.getElementById('toastLayer'),
    btnToolRotate: document.getElementById('btnToolRotate'),
    btnToolShuffle: document.getElementById('btnToolShuffle'),
    btnToolBomb: document.getElementById('btnToolBomb'),
    toolHint: document.getElementById('toolHint'),
    tray: document.getElementById('tray'),
    dragGhost: document.getElementById('dragGhost'),
    modalGameOver: document.getElementById('modalGameOver'),
    gameOverTitle: document.getElementById('gameOverTitle'),
    finalScore: document.getElementById('finalScore'),
    finalBest: document.getElementById('finalBest'),
    finalCoins: document.getElementById('finalCoins'),
    btnRevive: document.getElementById('btnRevive'),
    btnPlayAgain: document.getElementById('btnPlayAgain'),
    modalLevelWin: document.getElementById('modalLevelWin'),
    winLevelTitle: document.getElementById('winLevelTitle'),
    winLevelCoins: document.getElementById('winLevelCoins'),
    btnNextLevel: document.getElementById('btnNextLevel'),
    modalAd: document.getElementById('modalAd'),
    adTimer: document.getElementById('adTimer'),
    btnAdClaim: document.getElementById('btnAdClaim'),
    modalShop: document.getElementById('modalShop'),
    btnCloseShop: document.getElementById('btnCloseShop'),
    shopCoinsVal: document.getElementById('shopCoinsVal'),
    themeGrid: document.getElementById('themeGrid'),
    modalQuests: document.getElementById('modalQuests'),
    btnCloseQuests: document.getElementById('btnCloseQuests'),
    dailyStreakText: document.getElementById('dailyStreakText'),
    btnClaimDaily: document.getElementById('btnClaimDaily'),
    questList: document.getElementById('questList'),
    modalMusic: document.getElementById('modalMusic'),
    btnCloseMusic: document.getElementById('btnCloseMusic'),
    musicVol: document.getElementById('musicVol'),
    musicVolLabel: document.getElementById('musicVolLabel'),
    trackList: document.getElementById('trackList'),
    musicStatus: document.getElementById('musicStatus'),
    audioFileInput: document.getElementById('audioFileInput'),
    btnAddTrack: document.getElementById('btnAddTrack')
  };

  const cellNodes = [];
  function initBoardDOM() {
    els.board.textContent = '';
    for (let r = 0; r < GRID_SIZE; r++) {
      const rowNodes = [];
      for (let c = 0; c < GRID_SIZE; c++) {
        const cell = document.createElement('div');
        cell.className = 'cell';
        cell.setAttribute('role', 'gridcell');
        cell.dataset.r = String(r);
        cell.dataset.c = String(c);
        cell.addEventListener('pointerenter', onBoardCellHover);
        cell.addEventListener('click', onBoardCellClick);
        els.board.appendChild(cell);
        rowNodes.push(cell);
      }
      cellNodes.push(rowNodes);
    }
    els.board.addEventListener('pointerleave', clearBombPreview);
  }

  function isAnyModalOpen() {
    return Boolean(document.querySelector('.modal-backdrop.open'));
  }

  function openModal(el) { el.classList.add('open'); }
  function closeModal(el) { el.classList.remove('open'); }

  function renderBoard() {
    for (let r = 0; r < GRID_SIZE; r++) {
      for (let c = 0; c < GRID_SIZE; c++) {
        const cell = cellNodes[r][c];
        const data = state.board[r][c];
        cell.classList.remove('preview-valid', 'preview-clear', 'preview-bomb', 'clearing', 'diamond-cell');
        if (data) {
          cell.classList.add('filled');
          cell.style.backgroundColor = colorFromIdx(data.colorIdx);
          if (data.diamond) {
            cell.classList.add('diamond-cell');
            cell.textContent = '💎';
          } else {
            cell.textContent = '';
          }
        } else {
          cell.classList.remove('filled');
          cell.style.backgroundColor = '';
          cell.textContent = '';
        }
      }
    }
  }

  function buildPieceElement(shape, colorIdx, cellPx) {
    const color = colorFromIdx(colorIdx);
    const grid = document.createElement('div');
    grid.className = 'piece-grid';
    grid.style.gridTemplateColumns = 'repeat(' + shape[0].length + ', ' + cellPx + 'px)';
    grid.style.gridTemplateRows = 'repeat(' + shape.length + ', ' + cellPx + 'px)';

    for (let r = 0; r < shape.length; r++) {
      for (let c = 0; c < shape[r].length; c++) {
        const pc = document.createElement('div');
        pc.className = 'piece-cell';
        if (shape[r][c]) {
          pc.classList.add('solid');
          pc.style.backgroundColor = color;
        }
        grid.appendChild(pc);
      }
    }
    return grid;
  }

  function renderTray() {
    els.tray.textContent = '';
    for (let i = 0; i < state.tray.length; i++) {
      const item = state.tray[i];
      const slot = document.createElement('div');
      slot.className = 'slot' + (item.used ? ' empty' : '') + (state.activeTool === 'rotate' && !item.used ? ' rotate-target' : '');
      slot.dataset.slot = String(i);

      if (!item.used) {
        const maxDim = Math.max(item.shape.length, item.shape[0].length);
        const cellPx = maxDim >= 5 ? 13 : (maxDim === 4 ? 16 : 19);
        slot.appendChild(buildPieceElement(item.shape, item.colorIdx, cellPx));
        slot.addEventListener('pointerdown', onSlotPointerDown);
      }
      els.tray.appendChild(slot);
    }
  }

  function updateScoreUI() {
    els.scoreVal.textContent = String(state.score);
    els.bestVal.textContent = String(profile.best[state.mode] || 0);
    els.comboVal.textContent = state.combo >= 2 ? (state.combo + 'x 🔥') : (state.combo + 'x');
    els.comboVal.classList.toggle('combo-hot', state.combo >= 2);
    els.coinsVal.textContent = String(profile.coins);
  }

  function formatTimeMs(ms) {
    const totalSec = Math.max(0, Math.ceil(ms / 1000));
    const m = Math.floor(totalSec / 60);
    const s = totalSec % 60;
    return m + ':' + String(s).padStart(2, '0');
  }

  function updateModeInfoUI() {
    if (state.mode === 'classic') {
      els.modeInfoBar.classList.add('hidden');
      return;
    }
    els.modeInfoBar.classList.remove('hidden');
    if (state.mode === 'levels') {
      els.modeInfoBar.classList.remove('urgent');
      els.modeInfoText.textContent = state.level + '-bosqich maqsadi';
      els.modeInfoRight.textContent = '💎 ' + state.diamondsCollected + ' / ' + state.diamondsTarget;
    } else if (state.mode === 'blitz') {
      els.modeInfoText.textContent = 'Tezkor rejim (+2s har qator)';
      els.modeInfoRight.textContent = '⏱️ ' + formatTimeMs(state.blitzRemainingMs);
      els.modeInfoBar.classList.toggle('urgent', state.blitzRemainingMs <= 15000);
    }
  }

  function showCallout(mainWord, subText, tier) {
    const box = document.createElement('div');
    box.className = 'callout-box';

    if (mainWord) {
      const wordEl = document.createElement('div');
      wordEl.className = 'callout-word tier-' + (tier || 0);
      wordEl.textContent = mainWord;
      box.appendChild(wordEl);
    }

    if (subText) {
      const subEl = document.createElement('div');
      subEl.className = 'callout-sub';
      subEl.textContent = subText;
      box.appendChild(subEl);
    }

    els.toastLayer.textContent = '';
    els.toastLayer.appendChild(box);
    setTimeout(function () {
      if (box.parentNode) box.parentNode.removeChild(box);
    }, 1160);
  }

  function updateMusicUI() {
    const track = musicState.tracks[musicState.currentIndex];
    els.musicTitle.textContent = '🎵 ' + (track ? track.name : 'Musiqa yo‘q');
    els.btnMusicToggle.textContent = musicState.playing ? '⏸' : '▶';
    els.musicDot.classList.toggle('playing', musicState.playing && !masterMuted);
  }

  function showMusicStatus(msg, isError) {
    els.musicStatus.textContent = msg;
    els.musicStatus.className = 'status-msg show' + (isError ? ' error' : '');
  }

  function renderTrackList() {
    els.trackList.textContent = '';
    musicState.tracks.forEach(function (track, idx) {
      const row = document.createElement('div');
      row.className = 'track-item' + (idx === musicState.currentIndex ? ' active' : '');

      const title = document.createElement('div');
      title.className = 'track-title';
      title.textContent = (idx === musicState.currentIndex && musicState.playing ? '▶ ' : '♪ ') + track.name;
      title.addEventListener('click', function () {
        musicState.currentIndex = idx;
        playCurrentTrack();
        renderTrackList();
      });
      row.appendChild(title);

      if (track.type === 'file') {
        const del = document.createElement('button');
        del.type = 'button';
        del.className = 'icon-btn';
        del.textContent = '🗑';
        del.addEventListener('click', function () { removeUserTrack(idx); });
        row.appendChild(del);
      }
      els.trackList.appendChild(row);
    });
  }

  /* =========================================================
     8. DO'KON VA KUNDALIK VAZIFALAR
     ========================================================= */
  function updateQuestBadge() {
    ensureDailyQuestsFresh();
    const canDaily = profile.dailyClaimDate !== getTodayKey();
    const canQuest = profile.quests.some(function (q, idx) {
      return !q.claimed && q.progress >= QUEST_TEMPLATES[idx].target;
    });
    els.questBadge.classList.toggle('hidden', !(canDaily || canQuest));
  }

  function recordQuestProgress(linesCleared, combo, currentScore) {
    ensureDailyQuestsFresh();
    if (linesCleared > 0) {
      profile.quests[0].progress = Math.min(QUEST_TEMPLATES[0].target, profile.quests[0].progress + linesCleared);
    }
    if (combo >= 2 && linesCleared > 0) {
      profile.quests[1].progress = Math.min(QUEST_TEMPLATES[1].target, profile.quests[1].progress + 1);
    }
    if (currentScore > profile.quests[2].progress) {
      profile.quests[2].progress = Math.min(QUEST_TEMPLATES[2].target, currentScore);
    }
    updateQuestBadge();
  }

  function renderShopModal() {
    els.shopCoinsVal.textContent = profile.coins + ' 🪙';
    els.themeGrid.textContent = '';

    THEMES.forEach(function (t) {
      const unlocked = profile.unlockedThemes.indexOf(t.id) !== -1;
      const isActive = profile.activeTheme === t.id;

      const card = document.createElement('div');
      card.className = 'theme-card' + (isActive ? ' active' : '');

      const left = document.createElement('div');
      left.className = 'theme-left';

      const swatch = document.createElement('div');
      swatch.className = 'theme-swatch';
      swatch.style.background = t.swatch;

      const meta = document.createElement('div');
      const name = document.createElement('div');
      name.className = 'theme-name';
      name.textContent = t.name;
      const desc = document.createElement('div');
      desc.className = 'theme-desc';
      desc.textContent = t.desc;
      meta.appendChild(name);
      meta.appendChild(desc);

      left.appendChild(swatch);
      left.appendChild(meta);
      card.appendChild(left);

      const actionBtn = document.createElement('button');
      actionBtn.type = 'button';
      actionBtn.className = 'btn btn-sm' + (!unlocked ? ' btn-accent' : '');

      if (isActive) {
        actionBtn.textContent = '✓ Faol';
        actionBtn.disabled = true;
      } else if (unlocked) {
        actionBtn.textContent = 'Tanlash';
        actionBtn.addEventListener('click', async function () {
          applyTheme(t.id);
          await saveProfile();
          renderShopModal();
        });
      } else {
        actionBtn.textContent = t.price + ' 🪙';
        actionBtn.disabled = profile.coins < t.price;
        actionBtn.addEventListener('click', async function () {
          if (profile.coins < t.price) return;
          profile.coins -= t.price;
          profile.unlockedThemes.push(t.id);
          applyTheme(t.id);
          SFX.win();
          await saveProfile();
          updateScoreUI();
          renderShopModal();
        });
      }

      card.appendChild(actionBtn);
      els.themeGrid.appendChild(card);
    });
  }

  function renderQuestsModal() {
    ensureDailyQuestsFresh();
    const today = getTodayKey();
    const claimedToday = profile.dailyClaimDate === today;
    const nextStreak = claimedToday ? profile.dailyStreak : Math.min(profile.dailyStreak + 1, 7);
    const rewardCoins = 40 + nextStreak * 15;

    els.dailyStreakText.textContent = nextStreak + '-kun seriyasi (maks. 7 kun)';
    els.btnClaimDaily.textContent = claimedToday ? '✓ Olindi' : ('+' + rewardCoins + ' 🪙 Olish');
    els.btnClaimDaily.disabled = claimedToday;

    els.questList.textContent = '';
    QUEST_TEMPLATES.forEach(function (tpl, idx) {
      const qState = profile.quests[idx];
      const pct = Math.min(100, Math.round((qState.progress / tpl.target) * 100));

      const item = document.createElement('div');
      item.className = 'quest-item';

      const top = document.createElement('div');
      top.className = 'quest-top';

      const title = document.createElement('span');
      title.textContent = tpl.title + ' (' + qState.progress + '/' + tpl.target + ')';
      top.appendChild(title);

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn btn-sm' + (!qState.claimed && qState.progress >= tpl.target ? ' btn-accent' : '');
      if (qState.claimed) {
        btn.textContent = '✓ Olindi';
        btn.disabled = true;
      } else if (qState.progress >= tpl.target) {
        btn.textContent = '+' + tpl.reward + ' 🪙';
        btn.addEventListener('click', async function () {
          qState.claimed = true;
          profile.coins += tpl.reward;
          SFX.win();
          await saveProfile();
          updateScoreUI();
          renderQuestsModal();
        });
      } else {
        btn.textContent = tpl.reward + ' 🪙';
        btn.disabled = true;
      }
      top.appendChild(btn);

      const bar = document.createElement('div');
      bar.className = 'progress-track';
      const fill = document.createElement('div');
      fill.className = 'progress-fill';
      fill.style.width = pct + '%';
      bar.appendChild(fill);

      item.appendChild(top);
      item.appendChild(bar);
      els.questList.appendChild(item);
    });
  }

  /* =========================================================
     9. KUCHAYTIRGICHLAR (ROTATE, SHUFFLE, BOMB)
     ========================================================= */
  function setActiveTool(toolName) {
    state.activeTool = state.activeTool === toolName ? null : toolName;
    els.btnToolRotate.classList.toggle('active', state.activeTool === 'rotate');
    els.btnToolBomb.classList.toggle('active', state.activeTool === 'bomb');
    els.board.classList.toggle('bomb-mode', state.activeTool === 'bomb');
    clearBombPreview();

    if (state.activeTool === 'rotate') {
      els.toolHint.textContent = '🔄 Burish faol: pastdagi istalgan blokni bosing (15 🪙)';
      els.toolHint.classList.remove('hidden');
    } else if (state.activeTool === 'bomb') {
      els.toolHint.textContent = '💣 Bomba faol: taxtadagi portlatiladigan katakni bosing (40 🪙)';
      els.toolHint.classList.remove('hidden');
    } else {
      els.toolHint.classList.add('hidden');
    }
    renderTray();
  }

  function clearBombPreview() {
    for (let r = 0; r < GRID_SIZE; r++) {
      for (let c = 0; c < GRID_SIZE; c++) {
        cellNodes[r][c].classList.remove('preview-bomb');
      }
    }
  }

  function onBoardCellHover(e) {
    if (state.activeTool !== 'bomb' || state.gameOver) return;
    clearBombPreview();
    const r = Number(e.currentTarget.dataset.r);
    const c = Number(e.currentTarget.dataset.c);
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        const rr = r + dr, cc = c + dc;
        if (rr >= 0 && rr < GRID_SIZE && cc >= 0 && cc < GRID_SIZE) {
          cellNodes[rr][cc].classList.add('preview-bomb');
        }
      }
    }
  }

  async function onBoardCellClick(e) {
    if (state.activeTool !== 'bomb' || state.gameOver) return;
    if (profile.coins < TOOL_COSTS.bomb) {
      showCallout(null, '40 🪙 kerak!', 0);
      setActiveTool(null);
      return;
    }

    const r = Number(e.currentTarget.dataset.r);
    const c = Number(e.currentTarget.dataset.c);
    const move = { type: 'BOMB', row: r, col: c };
    const res = applyMovePure(state, move);
    if (!res.ok) return;

    profile.coins -= TOOL_COSTS.bomb;
    state.score += res.pointsGained;
    state.moveLog.push(move);
    await appendMoveHash(move);
    await saveProfile();

    SFX.bomb();
    triggerShake(true);
    res.clearedCells.forEach(function (cl) {
      spawnCellParticles(cl.r, cl.c, colorFromIdx(cl.colorIdx), 8);
    });

    setActiveTool(null);
    renderBoard();
    updateScoreUI();
    updateModeInfoUI();
    showCallout('BOOM!', '3x3 tozalandi', 3);
    speakCallout('Boom!');
    await checkLevelVictory();
  }

  async function triggerShuffleTool() {
    if (state.gameOver) return;
    setActiveTool(null);
    if (profile.coins < TOOL_COSTS.shuffle) {
      showCallout(null, '25 🪙 kerak!', 0);
      return;
    }
    const move = { type: 'SHUFFLE' };
    const res = applyMovePure(state, move);
    if (!res.ok) return;

    profile.coins -= TOOL_COSTS.shuffle;
    state.moveLog.push(move);
    await appendMoveHash(move);
    await saveProfile();

    SFX.tool();
    renderTray();
    updateScoreUI();
    showCallout(null, '🎲 Yangi bloklar!', 0);
  }

  /* =========================================================
     10. SEANS BOSHLASH, BLITZ TAYMER VA YASHIRIN HASH-CHAIN
     ========================================================= */
  async function appendMoveHash(move) {
    const payload = state.chainHash + '|' + state.moveLog.length + '|' + JSON.stringify(move) + '|' + state.score;
    state.chainHash = await sha256Hex(payload);
  }

  function stopBlitzTimer() {
    if (state.blitzTimerId !== null) {
      clearInterval(state.blitzTimerId);
      state.blitzTimerId = null;
    }
  }

  function startBlitzTimer() {
    stopBlitzTimer();
    state.blitzRemainingMs = BLITZ_DURATION_MS;
    state.blitzLastTick = performance.now();

    state.blitzTimerId = setInterval(function () {
      const now = performance.now();
      const delta = now - state.blitzLastTick;
      state.blitzLastTick = now;

      if (state.gameOver || isAnyModalOpen()) return;
      state.blitzRemainingMs = Math.max(0, state.blitzRemainingMs - delta);
      updateModeInfoUI();

      if (state.blitzRemainingMs <= 0) {
        stopBlitzTimer();
        triggerGameOver('⏱️ Vaqt tugadi!');
      }
    }, 150);
  }

  async function startNewGame(keepLevel) {
    stopBlitzTimer();
    setActiveTool(null);
    closeModal(els.modalGameOver);
    closeModal(els.modalLevelWin);

    state.level = keepLevel ? state.level : profile.level;
    state.seed = generateCryptoSeed();
    state.rng = createMulberry32(state.seed);
    state.board = createEmptyBoard();
    state.diamondsCollected = 0;
    state.diamondsTarget = state.mode === 'levels'
      ? setupLevelDiamonds(state.board, state.rng, state.level)
      : 0;
    state.tray = generateTray(state.rng);
    state.score = 0;
    state.combo = 0;
    state.sessionCoins = 0;
    state.reviveUsed = false;
    state.gameOver = false;
    state.moveLog = [];
    state.chainHash = await sha256Hex('GENESIS|' + state.mode + '|' + state.level + '|' + state.seed);

    if (state.mode === 'blitz') startBlitzTimer();

    renderBoard();
    renderTray();
    updateScoreUI();
    updateModeInfoUI();
    syncCanvasSize();
  }

  async function checkLevelVictory() {
    if (state.mode !== 'levels' || state.gameOver) return false;
    if (state.diamondsCollected >= state.diamondsTarget) {
      state.gameOver = true;
      const bonus = 30 + state.level * 10;
      profile.coins += bonus;
      state.sessionCoins += bonus;
      profile.level = state.level + 1;
      if (state.score > (profile.best.levels || 0)) {
        profile.best.levels = state.score;
      }
      await saveProfile();
      updateScoreUI();

      SFX.win();
      speakCallout('Level complete!');
      els.winLevelTitle.textContent = '🎉 ' + state.level + '-bosqich yakunlandi!';
      els.winLevelCoins.textContent = '+' + bonus + ' 🪙';
      openModal(els.modalLevelWin);
      return true;
    }
    return false;
  }

  function triggerGameOver(customTitle) {
    state.gameOver = true;
    stopBlitzTimer();
    SFX.gameover();
    els.gameOverTitle.textContent = customTitle || "O'yin tugadi!";
    els.finalScore.textContent = String(state.score);
    els.finalBest.textContent = String(profile.best[state.mode] || 0);
    els.finalCoins.textContent = '+' + state.sessionCoins + ' 🪙';
    els.btnRevive.style.display = (state.reviveUsed || state.mode === 'blitz') ? 'none' : 'inline-flex';
    openModal(els.modalGameOver);
  }

  /* =========================================================
     11. DRAG & DROP
     ========================================================= */
  const drag = {
    active: false,
    slotIndex: -1,
    pointerId: null,
    offsetY: 0,
    lastRow: -1,
    lastCol: -1
  };

  function getBoardMetrics() {
    const rect = els.board.getBoundingClientRect();
    const gap = 5;
    const cellSize = (rect.width - gap * (GRID_SIZE - 1)) / GRID_SIZE;
    return { rect: rect, gap: gap, cellSize: cellSize };
  }

  function clearBoardPreview() {
    for (let r = 0; r < GRID_SIZE; r++) {
      for (let c = 0; c < GRID_SIZE; c++) {
        const cell = cellNodes[r][c];
        cell.classList.remove('preview-valid', 'preview-clear');
        if (state.board[r][c] === null) cell.style.backgroundColor = '';
      }
    }
  }

  function showBoardPreview(shape, colorIdx, row, col) {
    clearBoardPreview();
    if (!canPlace(state.board, shape, row, col)) return false;

    const color = colorFromIdx(colorIdx);
    const tempFilled = function (rr, cc) {
      if (state.board[rr][cc] !== null) return true;
      const sr = rr - row, sc = cc - col;
      if (sr >= 0 && sr < shape.length && sc >= 0 && sc < shape[0].length) {
        return Boolean(shape[sr][sc]);
      }
      return false;
    };

    for (let r = 0; r < shape.length; r++) {
      for (let c = 0; c < shape[r].length; c++) {
        if (shape[r][c]) {
          const cell = cellNodes[row + r][col + c];
          cell.classList.add('preview-valid');
          cell.style.backgroundColor = color;
        }
      }
    }

    for (let r = 0; r < GRID_SIZE; r++) {
      let full = true;
      for (let c = 0; c < GRID_SIZE; c++) if (!tempFilled(r, c)) { full = false; break; }
      if (full) for (let c = 0; c < GRID_SIZE; c++) cellNodes[r][c].classList.add('preview-clear');
    }

    for (let c = 0; c < GRID_SIZE; c++) {
      let full = true;
      for (let r = 0; r < GRID_SIZE; r++) if (!tempFilled(r, c)) { full = false; break; }
      if (full) for (let r = 0; r < GRID_SIZE; r++) cellNodes[r][c].classList.add('preview-clear');
    }
    return true;
  }

  function positionGhost(clientX, clientY) {
    const item = state.tray[drag.slotIndex];
    if (!item) return;
    const m = getBoardMetrics();
    const ghostW = item.shape[0].length * m.cellSize + (item.shape[0].length - 1) * 3;
    const ghostH = item.shape.length * m.cellSize + (item.shape.length - 1) * 3;
    const left = clientX - ghostW / 2;
    const top = clientY - ghostH / 2 - drag.offsetY;

    els.dragGhost.style.transform = 'translate3d(' + left + 'px, ' + top + 'px, 0)';

    const step = m.cellSize + m.gap;
    const col = Math.round((left - m.rect.left) / step);
    const row = Math.round((top - m.rect.top) / step);

    if (row !== drag.lastRow || col !== drag.lastCol) {
      drag.lastRow = row;
      drag.lastCol = col;
      showBoardPreview(item.shape, item.colorIdx, row, col);
    }
  }

  async function onSlotPointerDown(e) {
    if (state.gameOver || drag.active) return;
    const slotEl = e.currentTarget;
    const slotIdx = Number(slotEl.dataset.slot);
    const item = state.tray[slotIdx];
    if (!item || item.used) return;

    e.preventDefault();
    ensureAudioCtx();

    if (state.activeTool === 'rotate') {
      if (profile.coins < TOOL_COSTS.rotate) {
        showCallout(null, '15 🪙 kerak!', 0);
        setActiveTool(null);
        return;
      }
      const move = { type: 'ROTATE', slot: slotIdx };
      const res = applyMovePure(state, move);
      if (res.ok) {
        profile.coins -= TOOL_COSTS.rotate;
        state.moveLog.push(move);
        await appendMoveHash(move);
        await saveProfile();
        SFX.tool();
        setActiveTool(null);
        updateScoreUI();
        showCallout(null, '🔄 Blok burildi!', 0);
      }
      return;
    }

    if (state.activeTool === 'bomb') setActiveTool(null);

    SFX.pick();
    const m = getBoardMetrics();
    drag.active = true;
    drag.slotIndex = slotIdx;
    drag.pointerId = e.pointerId;
    drag.offsetY = e.pointerType === 'touch' ? 68 : 10;
    drag.lastRow = -99;
    drag.lastCol = -99;

    slotEl.classList.add('dragging');
    els.dragGhost.textContent = '';
    els.dragGhost.appendChild(buildPieceElement(item.shape, item.colorIdx, Math.floor(m.cellSize)));
    els.dragGhost.style.display = 'block';

    positionGhost(e.clientX, e.clientY);
    window.addEventListener('pointermove', onPointerMove, { passive: false });
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);
  }

  function onPointerMove(e) {
    if (!drag.active || e.pointerId !== drag.pointerId) return;
    e.preventDefault();
    positionGhost(e.clientX, e.clientY);
  }

  async function onPointerUp(e) {
    if (!drag.active || e.pointerId !== drag.pointerId) return;

    const slotIdx = drag.slotIndex;
    const row = drag.lastRow;
    const col = drag.lastCol;

    drag.active = false;
    drag.slotIndex = -1;
    drag.pointerId = null;

    els.dragGhost.style.display = 'none';
    els.dragGhost.textContent = '';
    clearBoardPreview();

    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('pointerup', onPointerUp);
    window.removeEventListener('pointercancel', onPointerUp);

    const move = { type: 'PLACE', slot: slotIdx, row: row, col: col };
    const res = applyMovePure(state, move);

    if (!res.ok) {
      renderTray();
      return;
    }

    state.moveLog.push(move);
    await appendMoveHash(move);

    let coinsEarned = 0;
    if (res.linesCleared > 0) {
      coinsEarned += res.linesCleared * 2 + (state.combo >= 2 ? 4 : 0) + res.diamondsFound * 5;
      profile.coins += coinsEarned;
      state.sessionCoins += coinsEarned;

      if (state.mode === 'blitz') {
        state.blitzRemainingMs += res.linesCleared * BLITZ_LINE_BONUS_MS;
      }

      const callout = getClearCallout(res.linesCleared, state.combo);
      SFX.clear(callout.tier);

      if (callout.tier >= 1) {
        triggerShake(callout.heavy);
      }

      const particleCount = callout.tier >= 2 ? 9 : 6;
      res.clearedCells.forEach(function (cl) {
        spawnCellParticles(cl.r, cl.c, colorFromIdx(cl.colorIdx), particleCount);
      });

      const subParts = ['+' + res.pointsGained];
      if (state.combo >= 2) subParts.push('KOMBO ' + state.combo + 'x 🔥');
      if (coinsEarned > 0) subParts.push('+' + coinsEarned + ' 🪙');

      showCallout(callout.word || ('+' + res.pointsGained), callout.word ? subParts.join(' • ') : ('+' + coinsEarned + ' 🪙'), callout.tier);
      if (callout.voice) speakCallout(callout.voice);
    } else {
      SFX.place();
    }

    recordQuestProgress(res.linesCleared, state.combo, state.score);

    if (state.score > (profile.best[state.mode] || 0)) {
      profile.best[state.mode] = state.score;
    }
    await saveProfile();

    renderBoard();
    if (res.clearedCells.length > 0) {
      res.clearedCells.forEach(function (cl) {
        cellNodes[cl.r][cl.c].classList.add('clearing');
      });
      setTimeout(renderBoard, 250);
    }
    renderTray();
    updateScoreUI();
    updateModeInfoUI();

    const won = await checkLevelVictory();
    if (!won && !hasAnyValidMove(state.board, state.tray)) {
      triggerGameOver();
    }
  }

  /* =========================================================
     12. MONOTONIK REKLAMA VA REVIVE
     ========================================================= */
  let adInterval = null;
  let adStartMono = 0;

  function startAdRevive() {
    if (state.reviveUsed) return;
    closeModal(els.modalGameOver);
    openModal(els.modalAd);

    musicState.adDucked = true;
    applyMusicVolume();

    adStartMono = performance.now();
    els.btnAdClaim.disabled = true;
    els.btnAdClaim.textContent = 'Kutilmoqda...';
    els.adTimer.textContent = '3';

    if (adInterval) clearInterval(adInterval);
    adInterval = setInterval(function () {
      const elapsed = performance.now() - adStartMono;
      const remaining = Math.max(0, Math.ceil((AD_DURATION_MS - elapsed) / 1000));
      els.adTimer.textContent = String(remaining);

      if (elapsed >= AD_DURATION_MS) {
        clearInterval(adInterval);
        adInterval = null;
        els.btnAdClaim.disabled = false;
        els.btnAdClaim.textContent = '✅ 3x3 ni tozalab davom etish';
      }
    }, 120);
  }

  async function claimAdRevive() {
    if (performance.now() - adStartMono < AD_DURATION_MS) return;
    closeModal(els.modalAd);
    musicState.adDucked = false;
    applyMusicVolume();

    const move = { type: 'REVIVE' };
    const res = applyMovePure(state, move);
    if (res.ok) {
      state.gameOver = false;
      state.moveLog.push(move);
      await appendMoveHash(move);
      SFX.tool();
      triggerShake(false);
      res.clearedCells.forEach(function (cl) {
        spawnCellParticles(cl.r, cl.c, colorFromIdx(cl.colorIdx), 7);
      });
      renderBoard();
      renderTray();
      updateModeInfoUI();
      showCallout('DAVOM ETAMIZ!', '3x3 tozalandi', 1);
      await checkLevelVictory();
    }
  }

  /* =========================================================
     13. HODISALARNI ULASH VA ISHGA TUSHIRISH
     ========================================================= */
  els.modeTabs.addEventListener('click', function (e) {
    const btn = e.target.closest('.mode-tab');
    if (!btn) return;
    const newMode = btn.dataset.mode;
    if (!newMode || newMode === state.mode) return;
    state.mode = newMode;
    els.modeTabs.querySelectorAll('.mode-tab').forEach(function (t) {
      t.classList.toggle('active', t.dataset.mode === newMode);
    });
    startNewGame(false);
  });

  els.btnSfx.addEventListener('click', function () {
    toggleMasterMute();
    updateMusicUI();
  });

  els.btnRestart.addEventListener('click', function () { startNewGame(true); });
  els.btnPlayAgain.addEventListener('click', function () { startNewGame(true); });
  els.btnNextLevel.addEventListener('click', function () {
    state.level = profile.level;
    startNewGame(true);
  });

  els.btnRevive.addEventListener('click', startAdRevive);
  els.btnAdClaim.addEventListener('click', claimAdRevive);

  els.btnToolRotate.addEventListener('click', function () { setActiveTool('rotate'); });
  els.btnToolShuffle.addEventListener('click', triggerShuffleTool);
  els.btnToolBomb.addEventListener('click', function () { setActiveTool('bomb'); });

  els.btnShop.addEventListener('click', function () {
    renderShopModal();
    openModal(els.modalShop);
  });
  els.btnCloseShop.addEventListener('click', function () { closeModal(els.modalShop); });

  els.btnQuests.addEventListener('click', function () {
    renderQuestsModal();
    openModal(els.modalQuests);
  });
  els.btnCloseQuests.addEventListener('click', function () { closeModal(els.modalQuests); });

  els.btnClaimDaily.addEventListener('click', async function () {
    const today = getTodayKey();
    if (profile.dailyClaimDate === today) return;
    profile.dailyStreak = Math.min(profile.dailyStreak + 1, 7);
    const reward = 40 + profile.dailyStreak * 15;
    profile.dailyClaimDate = today;
    profile.coins += reward;
    SFX.win();
    await saveProfile();
    updateScoreUI();
    renderQuestsModal();
    showCallout('BONUS!', '+' + reward + ' 🪙 olindi', 2);
  });

  els.btnMusicToggle.addEventListener('click', toggleMusic);
  els.btnMusicNext.addEventListener('click', nextTrack);
  els.btnMusicModal.addEventListener('click', function () {
    els.musicStatus.className = 'status-msg';
    renderTrackList();
    openModal(els.modalMusic);
  });
  els.btnCloseMusic.addEventListener('click', function () { closeModal(els.modalMusic); });
  els.btnAddTrack.addEventListener('click', function () { els.audioFileInput.click(); });
  els.audioFileInput.addEventListener('change', function (e) {
    if (e.target.files && e.target.files.length > 0) {
      validateAndAddFiles(e.target.files);
      e.target.value = '';
    }
  });
  els.musicVol.addEventListener('input', function () {
    const val = Number(els.musicVol.value);
    musicState.volume = val / 100;
    els.musicVolLabel.textContent = val + '%';
    applyMusicVolume();
  });

  [els.modalShop, els.modalQuests, els.modalMusic].forEach(function (backdrop) {
    backdrop.addEventListener('click', function (e) {
      if (e.target === backdrop) closeModal(backdrop);
    });
  });

  window.addEventListener('resize', syncCanvasSize);

  initBoardDOM();
  updateMusicUI();
  loadProfile().then(function () {
    updateQuestBadge();
    return startNewGame(false);
  });
})();