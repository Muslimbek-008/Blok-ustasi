(function () {
  'use strict';

  /* =========================================================
     1. KONSTANTALAR VA 3 TILLI LUG'AT (UZ / RU / EN)
     ========================================================= */
  const GRID_SIZE = 8;
  const PROFILE_KEY = 'blok_ustasi_pro_profile_v1';
  const SIGN_SALT = 'BU-PRO-2026-SEC-SALT-v1';
  const ADSGRAM_BLOCK_ID = '68178';
  const MAX_AUDIO_BYTES = 25 * 1024 * 1024;
  const BLITZ_DURATION_MS = 120000;
  const BLITZ_LINE_BONUS_MS = 2000;
  const AD_DURATION_MS = 3000;
  const AD_COIN_REWARD = 50;
  const MAX_PARTICLES = 48;

  const TOOL_COSTS = Object.freeze({ rotate: 15, shuffle: 25, bomb: 40 });
  const ALLOWED_EXTS = Object.freeze(['.mp3', '.wav', '.ogg', '.m4a']);
  const ALLOWED_MIMES = Object.freeze([
    'audio/mpeg', 'audio/mp3', 'audio/wav', 'audio/x-wav',
    'audio/ogg', 'audio/mp4', 'audio/x-m4a', 'audio/aac', ''
  ]);

  const I18N = Object.freeze({
    uz: Object.freeze({
      title: 'BLOK USTASI',
      subtitle: "Mantiqiy blok o'yini",
      modeClassic: '♾️ Klassik',
      modeLevels: '💎 Bosqichlar',
      modeBlitz: '⏱️ Tezkor 2:00',
      score: 'Ball',
      best: 'Rekord',
      combo: 'Kombo',
      coins: 'Tanga',
      playlistBtn: '🎵 Pleylist',
      toolRotate: 'Burish',
      toolShuffle: 'Almashtirish',
      toolBomb: 'Bomba 3x3',
      yourScore: 'Sizning ballingiz:',
      modeBest: 'Rejim rekordi:',
      earnedCoins: 'Topilgan tangalar:',
      reviveBtn: '🎬 Davom etish (3x3 tozalash)',
      playAgainBtn: "↻ Yangi o'yin boshlash",
      reward: 'Mukofot:',
      nextLevelBtn: "Keyingi bosqichga o'tish →",
      adTitle: '🎬 Mukofotli reklama',
      adDesc: 'Taymer tugagach mukofotingiz avtomatik beriladi.',
      adWait: 'Kutilmoqda...',
      adClaim: '✅ Mukofotni olish',
      shopTitle: "🎨 Mavzular Do'koni",
      balance: 'Balansingiz:',
      adCoinsBtn: "🎬 Reklama ko'rish (+50 🪙)",
      questsTitle: "🎁 Kundalik Sovg'a va Vazifalar",
      dailyTitle: 'Kundalik kirish bonusi',
      musicTitle: '🎵 Musiqa Pleyeri',
      volume: 'Ovoz:',
      addTrackBtn: "+ Qo'shiq qo'shish (MP3, WAV)",
      musicNote: 'Fayllar serverga yuborilmaydi, faqat qurilmangizda ijro etiladi (maks. 25 MB).',
      gameOver: "O'yin tugadi!",
      timeUp: '⏱️ Vaqt tugadi!',
      levelGoal: '{n}-bosqich maqsadi',
      levelWin: '🎉 {n}-bosqich yakunlandi!',
      blitzInfo: 'Tezkor rejim (+2s har qator)',
      hintRotate: '🔄 Burish faol: pastdagi istalgan blokni bosing (15 🪙)',
      hintBomb: '💣 Bomba faol: taxtadagi portlatiladigan katakni bosing (40 🪙)',
      needCoins: '{n} 🪙 kerak!',
      rotated: '🔄 Blok burildi!',
      shuffled: '🎲 Yangi bloklar!',
      cleared3x3: '3x3 tozalandi',
      continueWord: 'DAVOM ETAMIZ!',
      bonusWord: 'BONUS!',
      bonusSub: '+{n} 🪙 olindi',
      streakText: '{n}-kun seriyasi (maks. 7 kun)',
      claimed: '✓ Olindi',
      claimBtn: '+{n} 🪙 Olish',
      activeTheme: '✓ Faol',
      selectTheme: 'Tanlash',
      comboLabel: 'KOMBO {n}x 🔥',
      qLines: '10 ta qator/ustun tozala',
      qCombo: '3 marta 2x+ kombo qil',
      qScore: "Bitta o'yinda 500 ball to'pla",
      tracksAdded: '{n} ta qo‘shiq qo‘shildi.',
      tracksRejected: 'Rad etildi: {msg}',
      badFormat: 'ruxsat etilmagan format',
      tooBig: '25 MB dan katta',
      themes: {
        neon: ['Kiber Neon', 'Tungi yorqin uslub'],
        minimal: ["Yorug' Minimal", 'Kunduzgi toza dizayn'],
        gold: ['Oltin Qirol', 'Shohona qora va oltin'],
        ice: ['Muz Kristallari', 'Sovuq arktika ko‘ki'],
        lava: ['Olovli Lava', 'Qaynoq magma uslubi']
      }
    }),
    ru: Object.freeze({
      title: 'МАСТЕР БЛОКОВ',
      subtitle: 'Логическая головоломка',
      modeClassic: '♾️ Классика',
      modeLevels: '💎 Уровни',
      modeBlitz: '⏱️ Блиц 2:00',
      score: 'Счёт',
      best: 'Рекорд',
      combo: 'Комбо',
      coins: 'Монеты',
      playlistBtn: '🎵 Плейлист',
      toolRotate: 'Поворот',
      toolShuffle: 'Обновить',
      toolBomb: 'Бомба 3x3',
      yourScore: 'Ваш счёт:',
      modeBest: 'Рекорд режима:',
      earnedCoins: 'Заработано монет:',
      reviveBtn: '🎬 Продолжить (очистка 3x3)',
      playAgainBtn: '↻ Новая игра',
      reward: 'Награда:',
      nextLevelBtn: 'Следующий уровень →',
      adTitle: '🎬 Реклама за награду',
      adDesc: 'Награда будет выдана сразу после таймера.',
      adWait: 'Ожидание...',
      adClaim: '✅ Получить награду',
      shopTitle: '🎨 Магазин тем',
      balance: 'Ваш баланс:',
      adCoinsBtn: '🎬 Смотреть рекламу (+50 🪙)',
      questsTitle: '🎁 Ежедневные задания',
      dailyTitle: 'Ежедневный бонус',
      musicTitle: '🎵 Музыкальный плеер',
      volume: 'Громкость:',
      addTrackBtn: '+ Добавить трек (MP3, WAV)',
      musicNote: 'Файлы воспроизводятся локально на устройстве (макс. 25 МБ).',
      gameOver: 'Игра окончена!',
      timeUp: '⏱️ Время вышло!',
      levelGoal: 'Цель уровня {n}',
      levelWin: '🎉 Уровень {n} пройден!',
      blitzInfo: 'Блиц-режим (+2с за линию)',
      hintRotate: '🔄 Поворот: нажмите на любой блок внизу (15 🪙)',
      hintBomb: '💣 Бомба: нажмите на клетку на поле (40 🪙)',
      needCoins: 'Нужно {n} 🪙!',
      rotated: '🔄 Блок повёрнут!',
      shuffled: '🎲 Новые блоки!',
      cleared3x3: 'Зона 3x3 очищена',
      continueWord: 'ПРОДОЛЖАЕМ!',
      bonusWord: 'БОНУС!',
      bonusSub: 'Получено +{n} 🪙',
      streakText: 'Серия: день {n} (макс. 7)',
      claimed: '✓ Получено',
      claimBtn: 'Забрать +{n} 🪙',
      activeTheme: '✓ Активна',
      selectTheme: 'Выбрать',
      comboLabel: 'КОМБО {n}x 🔥',
      qLines: 'Очистите 10 линий',
      qCombo: 'Сделайте 3 комбо 2x+',
      qScore: 'Наберите 500 очков за игру',
      tracksAdded: 'Добавлено треков: {n}.',
      tracksRejected: 'Отклонено: {msg}',
      badFormat: 'неверный формат',
      tooBig: 'больше 25 МБ',
      themes: {
        neon: ['Кибер Неон', 'Яркий ночной стиль'],
        minimal: ['Светлый Минимал', 'Чистый дневной дизайн'],
        gold: ['Золотой Король', 'Чёрный и золотой'],
        ice: ['Ледяные Кристаллы', 'Холодный арктический'],
        lava: ['Огненная Лава', 'Горячий стиль магмы']
      }
    }),
    en: Object.freeze({
      title: 'BLOCK MASTER',
      subtitle: 'Block puzzle game',
      modeClassic: '♾️ Classic',
      modeLevels: '💎 Levels',
      modeBlitz: '⏱️ Blitz 2:00',
      score: 'Score',
      best: 'Best',
      combo: 'Combo',
      coins: 'Coins',
      playlistBtn: '🎵 Playlist',
      toolRotate: 'Rotate',
      toolShuffle: 'Shuffle',
      toolBomb: 'Bomb 3x3',
      yourScore: 'Your score:',
      modeBest: 'Mode best:',
      earnedCoins: 'Coins earned:',
      reviveBtn: '🎬 Continue (Clear 3x3)',
      playAgainBtn: '↻ New Game',
      reward: 'Reward:',
      nextLevelBtn: 'Next Level →',
      adTitle: '🎬 Rewarded Ad',
      adDesc: 'Your reward will unlock when the timer finishes.',
      adWait: 'Please wait...',
      adClaim: '✅ Claim Reward',
      shopTitle: '🎨 Theme Shop',
      balance: 'Your balance:',
      adCoinsBtn: '🎬 Watch Ad (+50 🪙)',
      questsTitle: '🎁 Daily Bonus & Quests',
      dailyTitle: 'Daily Login Bonus',
      musicTitle: '🎵 Music Player',
      volume: 'Volume:',
      addTrackBtn: '+ Add Music (MP3, WAV)',
      musicNote: 'Files play locally on your device and are never uploaded (max 25 MB).',
      gameOver: 'Game Over!',
      timeUp: "⏱️ Time's Up!",
      levelGoal: 'Level {n} Goal',
      levelWin: '🎉 Level {n} Complete!',
      blitzInfo: 'Blitz Mode (+2s per line)',
      hintRotate: '🔄 Rotate active: tap any block below (15 🪙)',
      hintBomb: '💣 Bomb active: tap any cell on the board (40 🪙)',
      needCoins: 'Need {n} 🪙!',
      rotated: '🔄 Rotated!',
      shuffled: '🎲 New blocks!',
      cleared3x3: '3x3 area cleared',
      continueWord: 'KEEP GOING!',
      bonusWord: 'BONUS!',
      bonusSub: 'Claimed +{n} 🪙',
      streakText: 'Day {n} streak (max 7)',
      claimed: '✓ Claimed',
      claimBtn: 'Claim +{n} 🪙',
      activeTheme: '✓ Active',
      selectTheme: 'Select',
      comboLabel: 'COMBO {n}x 🔥',
      qLines: 'Clear 10 rows or columns',
      qCombo: 'Score 3 combos (2x+)',
      qScore: 'Reach 500 points in one game',
      tracksAdded: 'Added {n} track(s).',
      tracksRejected: 'Rejected: {msg}',
      badFormat: 'unsupported format',
      tooBig: 'larger than 25 MB',
      themes: {
        neon: ['Cyber Neon', 'Glowing night style'],
        minimal: ['Light Minimal', 'Clean daylight look'],
        gold: ['Golden King', 'Royal black & gold'],
        ice: ['Ice Crystals', 'Cool arctic blue'],
        lava: ['Molten Lava', 'Fiery magma theme']
      }
    })
  });

  let currentLang = 'uz';
  function t(key, vars) {
    const dict = I18N[currentLang] || I18N.en;
    let str = dict[key] || I18N.en[key] || key;
    if (vars) {
      Object.keys(vars).forEach(function (k) {
        str = str.replace('{' + k + '}', String(vars[k]));
      });
    }
    return str;
  }

  function detectLang(rawCode) {
    const code = String(rawCode || '').toLowerCase().slice(0, 2);
    if (code === 'ru' || code === 'be' || code === 'kk' || code === 'uk') return 'ru';
    if (code === 'en') return 'en';
    return 'uz';
  }

  const THEMES = Object.freeze([
    Object.freeze({ id: 'neon', price: 0, swatch: 'linear-gradient(135deg,#00f5d4,#3a86ff)' }),
    Object.freeze({ id: 'minimal', price: 100, swatch: 'linear-gradient(135deg,#ffffff,#2563eb)' }),
    Object.freeze({ id: 'gold', price: 120, swatch: 'linear-gradient(135deg,#2b210e,#ffd166)' }),
    Object.freeze({ id: 'ice', price: 150, swatch: 'linear-gradient(135deg,#0d263b,#90e0ef)' }),
    Object.freeze({ id: 'lava', price: 180, swatch: 'linear-gradient(135deg,#260d10,#ff6b35)' })
  ]);

  const THEME_PALETTES = Object.freeze({
    neon: Object.freeze(['#00f5d4', '#ff4d8d', '#ffbe0b', '#9b5de5', '#3a86ff', '#06d6a0']),
    minimal: Object.freeze(['#2563eb', '#e11d48', '#f59e0b', '#7c3aed', '#0ea5e9', '#10b981']),
    gold: Object.freeze(['#ffd166', '#f4a261', '#e9c46a', '#e76f51', '#ffb703', '#c9a227']),
    ice: Object.freeze(['#90e0ef', '#00b4d8', '#48cae4', '#caf0f8', '#0096c7', '#72efdd']),
    lava: Object.freeze(['#ff6b35', '#ffbe0b', '#ff3b5c', '#fb5607', '#ff9f1c', '#e63946'])
  });

  const QUEST_TEMPLATES = Object.freeze([
    Object.freeze({ id: 'q_lines', key: 'qLines', target: 10, reward: 40 }),
    Object.freeze({ id: 'q_combo', key: 'qCombo', target: 3, reward: 50 }),
    Object.freeze({ id: 'q_score', key: 'qScore', target: 500, reward: 60 })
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
     2. TELEGRAM + ADSGRAM (63270) + YANDEX KO'PRIGI
     ========================================================= */
  const PlatformBridge = {
    tg: null,
    isTelegram: false,
    adsgram: null,
    sdk: null,
    readySent: false,
    gameplayActive: false,

    async init() {
     // 1. Telegram Mini App ulash
      const tg = window.Telegram && window.Telegram.WebApp;
      if (tg) {
        this.tg = tg;
        this.isTelegram = Boolean(tg.initData || (tg.platform && tg.platform !== 'unknown'));
        try {
          tg.ready();
          tg.expand();
          if (typeof tg.requestFullscreen === 'function') {
            tg.requestFullscreen();
          }
          if (typeof tg.disableVerticalSwipes === 'function') {
            tg.disableVerticalSwipes();
          }
          if (typeof tg.setHeaderColor === 'function') {
            tg.setHeaderColor('#0b1021');
          }
          if (typeof tg.setBackgroundColor === 'function') {
            tg.setBackgroundColor('#0b1021');
          }
          if (typeof tg.setBottomBarColor === 'function') {
            tg.setBottomBarColor('#0b1021');
          }
          if (tg.initDataUnsafe && tg.initDataUnsafe.user && tg.initDataUnsafe.user.language_code) {
            currentLang = detectLang(tg.initDataUnsafe.user.language_code);
          }
        } catch (_) {}
      }
      // 2. Adsgram SDK ulash (Block ID: 63270)
      if (window.Adsgram) {
        try {
          this.adsgram = window.Adsgram.init({ blockId: ADSGRAM_BLOCK_ID });
        } catch (_) {
          this.adsgram = null;
        }
      }

      // 3. Yandex Games SDK (agar Yandex ichida ochilsa)
      if (typeof window.YaGames !== 'undefined') {
        try {
          this.sdk = await window.YaGames.init();
          if (this.sdk && this.sdk.environment && this.sdk.environment.i18n) {
            currentLang = detectLang(this.sdk.environment.i18n.lang);
          }
          if (this.sdk && typeof this.sdk.on === 'function') {
            this.sdk.on('game_api_pause', function () { setSystemPause(true); });
            this.sdk.on('game_api_resume', function () { setSystemPause(false); });
          }
        } catch (_) {
          this.sdk = null;
        }
      }
    },

    signalReady() {
      if (this.readySent) return;
      this.readySent = true;
      try {
        if (this.sdk && this.sdk.features && this.sdk.features.LoadingAPI) {
          this.sdk.features.LoadingAPI.ready();
        }
      } catch (_) {}
    },

    gameplayStart() {
      if (this.gameplayActive) return;
      this.gameplayActive = true;
      try {
        if (this.sdk && this.sdk.features && this.sdk.features.GameplayAPI) {
          this.sdk.features.GameplayAPI.start();
        }
      } catch (_) {}
    },

    gameplayStop() {
      if (!this.gameplayActive) return;
      this.gameplayActive = false;
      try {
        if (this.sdk && this.sdk.features && this.sdk.features.GameplayAPI) {
          this.sdk.features.GameplayAPI.stop();
        }
      } catch (_) {}
    },

    showFullscreenAd(onDone) {
      const done = typeof onDone === 'function' ? onDone : function () {};
      if (!this.sdk || !this.sdk.adv) {
        done();
        return;
      }
      let finished = false;
      const finishOnce = function () {
        if (finished) return;
        finished = true;
        setAdPause(false);
        done();
      };
      try {
        this.sdk.adv.showFullscreenAdv({
          callbacks: {
            onOpen: function () { setAdPause(true); },
            onClose: finishOnce,
            onError: finishOnce
          }
        });
      } catch (_) {
        finishOnce();
      }
    },

    showRewardedAd(onRewarded, onClosedWithoutReward) {
      const rewardFn = typeof onRewarded === 'function' ? onRewarded : function () {};
      const cancelFn = typeof onClosedWithoutReward === 'function' ? onClosedWithoutReward : function () {};

      if (!this.adsgram && window.Adsgram) {
        try {
          this.adsgram = window.Adsgram.init({ blockId: ADSGRAM_BLOCK_ID });
        } catch (_) {}
      }

      // 1. Telegram Mini App ichida — HAQIQIY Adsgram reklamasi (63270)
      if (this.isTelegram && this.adsgram) {
        setAdPause(true);
        this.adsgram.show()
          .then(function (result) {
            setAdPause(false);
            if (!result || result.done !== false) {
              rewardFn();
            } else {
              cancelFn();
            }
          })
          .catch(function (err) {
            console.warn('Adsgram reklama xatosi yoki yopildi:', err);
            setAdPause(false);
            cancelFn();
          });
        return;
      }

      // 2. Yandex Games ichida bo'lsa — Yandex video reklamasi
      if (this.sdk && this.sdk.adv) {
        let gotReward = false;
        let closed = false;
        const handleClose = function () {
          if (closed) return;
          closed = true;
          setAdPause(false);
          if (gotReward) rewardFn();
          else cancelFn();
        };
        try {
          this.sdk.adv.showRewardedVideo({
            callbacks: {
              onOpen: function () { setAdPause(true); },
              onRewarded: function () { gotReward = true; },
              onClose: handleClose,
              onError: handleClose
            }
          });
          return;
        } catch (_) {
          handleClose();
          return;
        }
      }

      // 3. Oddiy brauzerda sinash uchun 3 soniyalik demo oyna
      openMockAdModal(rewardFn);
    }
  };

  /* =========================================================
     3. ORQA FON KRIPTOGRAFIYASI (SHA-256)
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
     4. SOF O'YIN MANTIG'I
     ========================================================= */
  function cloneShape(shape) {
    return shape.map(function (row) { return row.slice(); });
  }

  function rotateShapeCW(shape) {
    const rows = shape.length, cols = shape[0].length, out = [];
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
      tray.push({
        shape: cloneShape(SHAPES[Math.floor(rng() * SHAPES.length)]),
        colorIdx: Math.floor(rng() * 6),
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
        if (count > bestCount) { bestCount = count; bestR = r; bestC = c; }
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
      const key = r * 8 + c;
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

    if (sim.tray.every(function (tItem) { return tItem.used; })) {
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
     5. IMZOLI PROFIL (ASINXRON)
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
  let savePending = false;
  let saveRunning = false;
  let hashQueue = Promise.resolve();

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
        scheduleSaveProfile();
        return;
      }
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed.data !== 'object' || typeof parsed.sig !== 'string') {
        throw new Error('Invalid');
      }
      const expected = await signProfile(parsed.data);
      if (expected !== parsed.sig) {
        profile = createDefaultProfile();
        window.localStorage.removeItem(PROFILE_KEY);
        scheduleSaveProfile();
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

  function scheduleSaveProfile() {
    updateQuestBadge();
    savePending = true;
    if (saveRunning) return;
    saveRunning = true;

    function flush() {
      savePending = false;
      const snapshot = JSON.parse(JSON.stringify(profile));
      signProfile(snapshot).then(function (sig) {
        try {
          window.localStorage.setItem(PROFILE_KEY, JSON.stringify({ data: snapshot, sig: sig }));
        } catch (_) {}
      }).catch(function () {}).finally(function () {
        if (savePending) flush();
        else saveRunning = false;
      });
    }
    setTimeout(flush, 0);
  }

  function queueMoveHash(move, scoreSnapshot, moveCount) {
    hashQueue = hashQueue.then(function () {
      const payload = state.chainHash + '|' + moveCount + '|' + JSON.stringify(move) + '|' + scoreSnapshot;
      return sha256Hex(payload).then(function (h) { state.chainHash = h; });
    }).catch(function () {});
  }

  function colorFromIdx(idx) {
    const pal = THEME_PALETTES[profile.activeTheme] || THEME_PALETTES.neon;
    return pal[idx % pal.length];
  }

  function applyTheme(themeId) {
    const valid = THEMES.some(function (th) { return th.id === themeId; });
    profile.activeTheme = valid ? themeId : 'neon';
    document.documentElement.setAttribute('data-theme', profile.activeTheme);
    renderBoard();
    renderTray();
  }

  /* =========================================================
     6. YENGIL 60 FPS ZARRACHALAR
     ========================================================= */
  const fx = { particles: [], rafId: null, ctx: null, w: 0, h: 0 };

  function syncCanvasSize() {
    const w = els.boardWrap.clientWidth;
    const h = els.boardWrap.clientHeight;
    if (w <= 0 || h <= 0) return;
    if (fx.w !== w || fx.h !== h) {
      fx.w = w;
      fx.h = h;
      els.fxCanvas.width = w;
      els.fxCanvas.height = h;
      fx.ctx = els.fxCanvas.getContext('2d', { alpha: true });
    }
  }

  function spawnClearedParticles(clearedCells, perCell) {
    if (!clearedCells || clearedCells.length === 0) return;
    syncCanvasSize();
    const wrapRect = els.boardWrap.getBoundingClientRect();
    const boardRect = els.board.getBoundingClientRect();
    const gap = 5;
    const cellSize = (boardRect.width - gap * (GRID_SIZE - 1)) / GRID_SIZE;
    const offsetX = boardRect.left - wrapRect.left;
    const offsetY = boardRect.top - wrapRect.top;

    for (let j = 0; j < clearedCells.length; j++) {
      const cl = clearedCells[j];
      const cx = offsetX + cl.c * (cellSize + gap) + cellSize * 0.5;
      const cy = offsetY + cl.r * (cellSize + gap) + cellSize * 0.5;
      const color = colorFromIdx(cl.colorIdx);

      for (let i = 0; i < perCell; i++) {
        if (fx.particles.length >= MAX_PARTICLES) fx.particles.shift();
        const angle = Math.random() * 6.283;
        const speed = 1.8 + Math.random() * 4.2;
        fx.particles.push({
          x: cx, y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1.2,
          size: 5 + Math.random() * 4,
          color: color,
          alpha: 1,
          decay: 0.032 + Math.random() * 0.02
        });
      }
    }

    if (!fx.rafId) fx.rafId = requestAnimationFrame(stepParticles);
  }

  function stepParticles() {
    const ctx = fx.ctx;
    if (!ctx) { fx.rafId = null; return; }
    ctx.clearRect(0, 0, fx.w, fx.h);

    for (let i = fx.particles.length - 1; i >= 0; i--) {
      const p = fx.particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.16;
      p.alpha -= p.decay;
      if (p.alpha <= 0) { fx.particles.splice(i, 1); continue; }
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      ctx.fillRect(p.x - p.size * 0.5, p.y - p.size * 0.5, p.size, p.size);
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
     7. OVOZ, MUSIQA VA AVTO-PAUZA
     ========================================================= */
  let audioCtx = null;
  let musicGain = null;
  let masterMuted = false;
  let adPaused = false;
  let systemPaused = false;
  let voiceDuckTimer = null;

  function isAudioBlocked() {
    return masterMuted || adPaused || systemPaused;
  }

  function setAdPause(paused) {
    adPaused = paused;
    if (paused) {
      PlatformBridge.gameplayStop();
      suspendAllAudio();
    } else {
      resumeAllAudio();
      if (!state.gameOver && !isAnyModalOpen()) PlatformBridge.gameplayStart();
    }
  }

  function setSystemPause(paused) {
    systemPaused = paused;
    if (paused) {
      PlatformBridge.gameplayStop();
      suspendAllAudio();
    } else {
      resumeAllAudio();
      if (!state.gameOver && !isAnyModalOpen()) PlatformBridge.gameplayStart();
    }
  }

  function suspendAllAudio() {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    musicState.audioEl.pause();
    stopSynthLoop();
    if (audioCtx && audioCtx.state === 'running') {
      audioCtx.suspend().catch(function () {});
    }
  }

  function resumeAllAudio() {
    if (isAudioBlocked()) return;
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(function () {});
    }
    applyMusicVolume();
    if (musicState.playing) {
      const track = musicState.tracks[musicState.currentIndex];
      if (track && track.type === 'synth') {
        startSynthLoop(track);
      } else if (track && track.type === 'file') {
        musicState.audioEl.play().catch(function () {});
      }
    }
  }

  document.addEventListener('visibilitychange', function () {
    setSystemPause(document.hidden);
  });

  function ensureAudioCtx() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      audioCtx = new Ctx();
      musicGain = audioCtx.createGain();
      musicGain.gain.value = isAudioBlocked() ? 0 : (musicState.volume * 0.25);
      musicGain.connect(audioCtx.destination);
    }
    if (!isAudioBlocked() && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(function () {});
    }
    return audioCtx;
  }

  function playTone(freq, duration, type, volume, delay) {
    if (isAudioBlocked()) return;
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
      playTone(130, 0.22, 'sawtooth', 0.15, 0);
      playTone(85, 0.28, 'triangle', 0.15, 0.07);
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
        playTone(f, 0.17 + i * 0.03, i === 0 ? 'triangle' : 'sine', 0.12, i * 0.05);
      });
    },
    win: function () {
      [523, 659, 784, 1046].forEach(function (f, i) {
        playTone(f, 0.16, 'triangle', 0.12, i * 0.085);
      });
    },
    gameover: function () {
      playTone(310, 0.16, 'sawtooth', 0.09, 0);
      playTone(230, 0.2, 'sawtooth', 0.09, 0.15);
      playTone(165, 0.32, 'sawtooth', 0.09, 0.32);
    }
  };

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
    if (isAudioBlocked() || !text) return;
    if (!('speechSynthesis' in window) || typeof window.SpeechSynthesisUtterance !== 'function') return;

    setTimeout(function () {
      if (isAudioBlocked()) return;
      try {
        window.speechSynthesis.cancel();
        const utter = new window.SpeechSynthesisUtterance(text);
        const voice = cachedEnVoice || pickEnglishVoice();
        if (voice) utter.voice = voice;
        utter.lang = 'en-US';
        utter.rate = 1.06;
        utter.pitch = 1.15;
        utter.volume = 1.0;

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
        voiceDuckTimer = setTimeout(restoreDuck, 1400);

        window.speechSynthesis.speak(utter);
      } catch (_) {}
    }, 45);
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
    { id: 'builtin-1', name: 'Neon Chill', type: 'synth', tempoMs: 420, notes: [220, 261.6, 329.6, 392, 329.6, 293.7, 261.6, 196], wave: 'sine' },
    { id: 'builtin-2', name: 'Cyber Rhythm', type: 'synth', tempoMs: 260, notes: [146.8, 220, 293.7, 220, 174.6, 261.6, 349.2, 261.6], wave: 'triangle' },
    { id: 'builtin-3', name: 'Calm Focus', type: 'synth', tempoMs: 600, notes: [196, 246.9, 293.7, 370, 293.7, 246.9, 220, 164.8], wave: 'sine' }
  ];

  const musicState = {
    tracks: BUILTIN_TRACKS.slice(),
    currentIndex: 0,
    playing: false,
    volume: 0.45,
    voiceDucked: false,
    synthTimer: null,
    step: 0,
    audioEl: new Audio()
  };
  musicState.audioEl.addEventListener('ended', nextTrack);

  function effectiveVolume() {
    if (isAudioBlocked()) return 0;
    return musicState.voiceDucked ? musicState.volume * 0.35 : musicState.volume;
  }

  function applyMusicVolume() {
    const v = effectiveVolume();
    musicState.audioEl.muted = isAudioBlocked();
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
      if (!musicState.playing || isAudioBlocked()) return;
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

    if (isAudioBlocked()) {
      updateMusicUI();
      return;
    }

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
      resumeAllAudio();
      SFX.pick();
    }
    updateMusicUI();
  }

  function validateAndAddFiles(fileList) {
    let added = 0;
    const errors = [];
    for (let i = 0; i < fileList.length; i++) {
      const file = fileList[i];
      const lower = file.name.toLowerCase();
      const hasExt = ALLOWED_EXTS.some(function (ext) { return lower.endsWith(ext); });
      const hasMime = ALLOWED_MIMES.indexOf(file.type) !== -1;

      if (!hasExt || !hasMime) { errors.push(file.name + ': ' + t('badFormat')); continue; }
      if (file.size > MAX_AUDIO_BYTES) { errors.push(file.name + ': ' + t('tooBig')); continue; }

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
      showMusicStatus(t('tracksAdded', { n: added }), false);
    } else if (errors.length > 0) {
      showMusicStatus(t('tracksRejected', { msg: errors.join('; ') }), true);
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
    musicState.tracks.forEach(function (tr) {
      if (tr.type === 'file' && tr.url) URL.revokeObjectURL(tr.url);
    });
  });

  /* =========================================================
     8. O'YIN HOLATI, DOM VA TARJIMANI QO'LLASH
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
    btnLang: document.getElementById('btnLang'),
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
    btnAdCoins: document.getElementById('btnAdCoins'),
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

  function applyTranslations() {
    document.documentElement.lang = currentLang;
    document.title = t('title') + ' PRO';
    els.btnLang.textContent = currentLang.toUpperCase();

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      const key = el.getAttribute('data-i18n');
      if (key) el.textContent = t(key);
    });

    updateModeInfoUI();
    if (state.activeTool === 'rotate') els.toolHint.textContent = t('hintRotate');
    else if (state.activeTool === 'bomb') els.toolHint.textContent = t('hintBomb');
    if (els.modalShop.classList.contains('open')) renderShopModal();
    if (els.modalQuests.classList.contains('open')) renderQuestsModal();
  }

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

  function openModal(el) {
    el.classList.add('open');
    PlatformBridge.gameplayStop();
  }

  function closeModal(el) {
    el.classList.remove('open');
    if (!state.gameOver && !isAnyModalOpen() && !adPaused && !systemPaused) {
      PlatformBridge.gameplayStart();
    }
  }

  function renderBoard() {
    for (let r = 0; r < GRID_SIZE; r++) {
      for (let c = 0; c < GRID_SIZE; c++) {
        const cell = cellNodes[r][c];
        const data = state.board[r][c];
        cell.className = 'cell';
        if (data) {
          cell.classList.add('filled');
          cell.style.backgroundColor = colorFromIdx(data.colorIdx);
          if (data.diamond) {
            cell.classList.add('diamond-cell');
            cell.textContent = '💎';
          } else if (cell.textContent !== '') {
            cell.textContent = '';
          }
        } else {
          cell.style.backgroundColor = '';
          if (cell.textContent !== '') cell.textContent = '';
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
    return Math.floor(totalSec / 60) + ':' + String(totalSec % 60).padStart(2, '0');
  }

  function updateModeInfoUI() {
    if (state.mode === 'classic') {
      els.modeInfoBar.classList.add('hidden');
      return;
    }
    els.modeInfoBar.classList.remove('hidden');
    if (state.mode === 'levels') {
      els.modeInfoBar.classList.remove('urgent');
      els.modeInfoText.textContent = t('levelGoal', { n: state.level });
      els.modeInfoRight.textContent = '💎 ' + state.diamondsCollected + ' / ' + state.diamondsTarget;
    } else if (state.mode === 'blitz') {
      els.modeInfoText.textContent = t('blitzInfo');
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
    }, 1020);
  }

  function updateMusicUI() {
    const track = musicState.tracks[musicState.currentIndex];
    els.musicTitle.textContent = '🎵 ' + (track ? track.name : '—');
    els.btnMusicToggle.textContent = musicState.playing ? '⏸' : '▶';
    els.musicDot.classList.toggle('playing', musicState.playing && !isAudioBlocked());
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
     9. DO'KON VA KUNDALIK VAZIFALAR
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
  }

  function renderShopModal() {
    els.shopCoinsVal.textContent = profile.coins + ' 🪙';
    els.themeGrid.textContent = '';
    const themeTexts = (I18N[currentLang] || I18N.en).themes;

    THEMES.forEach(function (th) {
      const unlocked = profile.unlockedThemes.indexOf(th.id) !== -1;
      const isActive = profile.activeTheme === th.id;
      const pair = themeTexts[th.id] || [th.id, ''];

      const card = document.createElement('div');
      card.className = 'theme-card' + (isActive ? ' active' : '');

      const left = document.createElement('div');
      left.className = 'theme-left';

      const swatch = document.createElement('div');
      swatch.className = 'theme-swatch';
      swatch.style.background = th.swatch;

      const meta = document.createElement('div');
      const name = document.createElement('div');
      name.className = 'theme-name';
      name.textContent = pair[0];
      const desc = document.createElement('div');
      desc.className = 'theme-desc';
      desc.textContent = pair[1];
      meta.appendChild(name);
      meta.appendChild(desc);

      left.appendChild(swatch);
      left.appendChild(meta);
      card.appendChild(left);

      const actionBtn = document.createElement('button');
      actionBtn.type = 'button';
      actionBtn.className = 'btn btn-sm' + (!unlocked ? ' btn-accent' : '');

      if (isActive) {
        actionBtn.textContent = t('activeTheme');
        actionBtn.disabled = true;
      } else if (unlocked) {
        actionBtn.textContent = t('selectTheme');
        actionBtn.addEventListener('click', function () {
          applyTheme(th.id);
          scheduleSaveProfile();
          renderShopModal();
        });
      } else {
        actionBtn.textContent = th.price + ' 🪙';
        actionBtn.disabled = profile.coins < th.price;
        actionBtn.addEventListener('click', function () {
          if (profile.coins < th.price) return;
          profile.coins -= th.price;
          profile.unlockedThemes.push(th.id);
          applyTheme(th.id);
          SFX.win();
          scheduleSaveProfile();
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

    els.dailyStreakText.textContent = t('streakText', { n: nextStreak });
    els.btnClaimDaily.textContent = claimedToday ? t('claimed') : t('claimBtn', { n: rewardCoins });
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
      title.textContent = t(tpl.key) + ' (' + qState.progress + '/' + tpl.target + ')';
      top.appendChild(title);

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn btn-sm' + (!qState.claimed && qState.progress >= tpl.target ? ' btn-accent' : '');
      if (qState.claimed) {
        btn.textContent = t('claimed');
        btn.disabled = true;
      } else if (qState.progress >= tpl.target) {
        btn.textContent = '+' + tpl.reward + ' 🪙';
        btn.addEventListener('click', function () {
          qState.claimed = true;
          profile.coins += tpl.reward;
          SFX.win();
          scheduleSaveProfile();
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
     10. KUCHAYTIRGICHLAR
     ========================================================= */
  let bombPreviewCells = [];

  function setActiveTool(toolName) {
    state.activeTool = state.activeTool === toolName ? null : toolName;
    els.btnToolRotate.classList.toggle('active', state.activeTool === 'rotate');
    els.btnToolBomb.classList.toggle('active', state.activeTool === 'bomb');
    els.board.classList.toggle('bomb-mode', state.activeTool === 'bomb');
    clearBombPreview();

    if (state.activeTool === 'rotate') {
      els.toolHint.textContent = t('hintRotate');
      els.toolHint.classList.remove('hidden');
    } else if (state.activeTool === 'bomb') {
      els.toolHint.textContent = t('hintBomb');
      els.toolHint.classList.remove('hidden');
    } else {
      els.toolHint.classList.add('hidden');
    }
    renderTray();
  }

  function clearBombPreview() {
    for (let i = 0; i < bombPreviewCells.length; i++) {
      bombPreviewCells[i].classList.remove('preview-bomb');
    }
    bombPreviewCells.length = 0;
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
          const cell = cellNodes[rr][cc];
          cell.classList.add('preview-bomb');
          bombPreviewCells.push(cell);
        }
      }
    }
  }

  function onBoardCellClick(e) {
    if (state.activeTool !== 'bomb' || state.gameOver) return;
    if (profile.coins < TOOL_COSTS.bomb) {
      showCallout(null, t('needCoins', { n: TOOL_COSTS.bomb }), 0);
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

    SFX.bomb();
    triggerShake(true);
    spawnClearedParticles(res.clearedCells, 5);

    setActiveTool(null);
    renderBoard();
    updateScoreUI();
    updateModeInfoUI();
    showCallout('BOOM!', t('cleared3x3'), 3);
    speakCallout('Boom!');

    queueMoveHash(move, state.score, state.moveLog.length);
    scheduleSaveProfile();
    checkLevelVictory();
  }

  function triggerShuffleTool() {
    if (state.gameOver) return;
    setActiveTool(null);
    if (profile.coins < TOOL_COSTS.shuffle) {
      showCallout(null, t('needCoins', { n: TOOL_COSTS.shuffle }), 0);
      return;
    }
    const move = { type: 'SHUFFLE' };
    const res = applyMovePure(state, move);
    if (!res.ok) return;

    profile.coins -= TOOL_COSTS.shuffle;
    state.moveLog.push(move);

    SFX.tool();
    renderTray();
    updateScoreUI();
    showCallout(null, t('shuffled'), 0);

    queueMoveHash(move, state.score, state.moveLog.length);
    scheduleSaveProfile();
  }

  /* =========================================================
     11. SEANS VA TAYMER
     ========================================================= */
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

      if (state.gameOver || isAnyModalOpen() || adPaused || systemPaused) return;
      state.blitzRemainingMs = Math.max(0, state.blitzRemainingMs - delta);
      updateModeInfoUI();

      if (state.blitzRemainingMs <= 0) {
        stopBlitzTimer();
        triggerGameOver(t('timeUp'));
      }
    }, 200);
  }

  function startNewGame(keepLevel) {
    stopBlitzTimer();
    setActiveTool(null);
    els.modalGameOver.classList.remove('open');
    els.modalLevelWin.classList.remove('open');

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
    state.chainHash = 'GENESIS';

    sha256Hex('GENESIS|' + state.mode + '|' + state.level + '|' + state.seed).then(function (h) {
      state.chainHash = h;
    });

    if (state.mode === 'blitz') startBlitzTimer();

    renderBoard();
    renderTray();
    updateScoreUI();
    updateModeInfoUI();
    syncCanvasSize();
    PlatformBridge.gameplayStart();
  }

  function checkLevelVictory() {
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
      scheduleSaveProfile();
      updateScoreUI();

      SFX.win();
      speakCallout('Level complete!');
      els.winLevelTitle.textContent = t('levelWin', { n: state.level });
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
    els.gameOverTitle.textContent = customTitle || t('gameOver');
    els.finalScore.textContent = String(state.score);
    els.finalBest.textContent = String(profile.best[state.mode] || 0);
    els.finalCoins.textContent = '+' + state.sessionCoins + ' 🪙';
    els.btnRevive.style.display = (state.reviveUsed || state.mode === 'blitz') ? 'none' : 'inline-flex';
    openModal(els.modalGameOver);
  }

  /* =========================================================
     12. ULTRA-SILLIQ DRAG & DROP
     ========================================================= */
  const drag = {
    active: false,
    slotIndex: -1,
    pointerId: null,
    offsetY: 0,
    lastRow: -99,
    lastCol: -99,
    clientX: 0,
    clientY: 0,
    rafPending: false,
    boardLeft: 0,
    boardTop: 0,
    step: 45,
    ghostHalfW: 0,
    ghostHalfH: 0
  };

  let previewedCells = [];

  function clearBoardPreview() {
    for (let i = 0; i < previewedCells.length; i++) {
      const item = previewedCells[i];
      item.node.classList.remove('preview-valid', 'preview-clear');
      if (state.board[item.r][item.c] === null) item.node.style.backgroundColor = '';
    }
    previewedCells.length = 0;
  }

  function showBoardPreview(shape, colorIdx, row, col) {
    clearBoardPreview();
    if (!canPlace(state.board, shape, row, col)) return false;

    const color = colorFromIdx(colorIdx);
    const touched = new Set();

    function markCell(r, c, cls, setBg) {
      const key = r * 8 + c;
      const node = cellNodes[r][c];
      node.classList.add(cls);
      if (setBg) node.style.backgroundColor = color;
      if (!touched.has(key)) {
        touched.add(key);
        previewedCells.push({ r: r, c: c, node: node });
      }
    }

    for (let r = 0; r < shape.length; r++) {
      for (let c = 0; c < shape[r].length; c++) {
        if (shape[r][c]) markCell(row + r, col + c, 'preview-valid', true);
      }
    }

    const tempFilled = function (rr, cc) {
      if (state.board[rr][cc] !== null) return true;
      const sr = rr - row, sc = cc - col;
      return sr >= 0 && sr < shape.length && sc >= 0 && sc < shape[0].length && Boolean(shape[sr][sc]);
    };

    for (let r = 0; r < GRID_SIZE; r++) {
      let full = true;
      for (let c = 0; c < GRID_SIZE; c++) if (!tempFilled(r, c)) { full = false; break; }
      if (full) for (let c = 0; c < GRID_SIZE; c++) markCell(r, c, 'preview-clear', false);
    }

    for (let c = 0; c < GRID_SIZE; c++) {
      let full = true;
      for (let r = 0; r < GRID_SIZE; r++) if (!tempFilled(r, c)) { full = false; break; }
      if (full) for (let r = 0; r < GRID_SIZE; r++) markCell(r, c, 'preview-clear', false);
    }
    return true;
  }

  function updateDragFrame() {
    drag.rafPending = false;
    if (!drag.active) return;

    const item = state.tray[drag.slotIndex];
    if (!item) return;

    const left = drag.clientX - drag.ghostHalfW;
    const top = drag.clientY - drag.ghostHalfH - drag.offsetY;
    els.dragGhost.style.transform = 'translate3d(' + Math.round(left) + 'px,' + Math.round(top) + 'px,0)';

    const col = Math.round((left - drag.boardLeft) / drag.step);
    const row = Math.round((top - drag.boardTop) / drag.step);

    if (row !== drag.lastRow || col !== drag.lastCol) {
      drag.lastRow = row;
      drag.lastCol = col;
      showBoardPreview(item.shape, item.colorIdx, row, col);
    }
  }

  function onSlotPointerDown(e) {
    if (state.gameOver || drag.active) return;
    const slotEl = e.currentTarget;
    const slotIdx = Number(slotEl.dataset.slot);
    const item = state.tray[slotIdx];
    if (!item || item.used) return;

    e.preventDefault();
    ensureAudioCtx();

    if (state.activeTool === 'rotate') {
      if (profile.coins < TOOL_COSTS.rotate) {
        showCallout(null, t('needCoins', { n: TOOL_COSTS.rotate }), 0);
        setActiveTool(null);
        return;
      }
      const move = { type: 'ROTATE', slot: slotIdx };
      const res = applyMovePure(state, move);
      if (res.ok) {
        profile.coins -= TOOL_COSTS.rotate;
        state.moveLog.push(move);
        SFX.tool();
        setActiveTool(null);
        updateScoreUI();
        showCallout(null, t('rotated'), 0);
        queueMoveHash(move, state.score, state.moveLog.length);
        scheduleSaveProfile();
      }
      return;
    }

    if (state.activeTool === 'bomb') setActiveTool(null);

    SFX.pick();

    const rect = els.board.getBoundingClientRect();
    const gap = 5;
    const cellSize = (rect.width - gap * (GRID_SIZE - 1)) / GRID_SIZE;
    const cols = item.shape[0].length;
    const rows = item.shape.length;

    drag.active = true;
    drag.slotIndex = slotIdx;
    drag.pointerId = e.pointerId;
    drag.offsetY = e.pointerType === 'touch' ? 68 : 10;
    drag.boardLeft = rect.left;
    drag.boardTop = rect.top;
    drag.step = cellSize + gap;
    drag.ghostHalfW = (cols * cellSize + (cols - 1) * 3) * 0.5;
    drag.ghostHalfH = (rows * cellSize + (rows - 1) * 3) * 0.5;
    drag.lastRow = -99;
    drag.lastCol = -99;
    drag.clientX = e.clientX;
    drag.clientY = e.clientY;
    drag.rafPending = false;

    slotEl.classList.add('dragging');
    els.dragGhost.textContent = '';
    els.dragGhost.appendChild(buildPieceElement(item.shape, item.colorIdx, Math.floor(cellSize)));
    els.dragGhost.style.display = 'block';

    updateDragFrame();
    window.addEventListener('pointermove', onPointerMove, { passive: false });
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);
  }

  function onPointerMove(e) {
    if (!drag.active || e.pointerId !== drag.pointerId) return;
    e.preventDefault();
    drag.clientX = e.clientX;
    drag.clientY = e.clientY;
    if (!drag.rafPending) {
      drag.rafPending = true;
      requestAnimationFrame(updateDragFrame);
    }
  }

  function onPointerUp(e) {
    if (!drag.active || e.pointerId !== drag.pointerId) return;

    const left = e.clientX - drag.ghostHalfW;
    const top = e.clientY - drag.ghostHalfH - drag.offsetY;
    const col = Math.round((left - drag.boardLeft) / drag.step);
    const row = Math.round((top - drag.boardTop) / drag.step);
    const slotIdx = drag.slotIndex;

    drag.active = false;
    drag.slotIndex = -1;
    drag.pointerId = null;
    drag.rafPending = false;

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

    let coinsEarned = 0;
    if (res.linesCleared > 0) {
      coinsEarned = res.linesCleared * 2 + (state.combo >= 2 ? 4 : 0) + res.diamondsFound * 5;
      profile.coins += coinsEarned;
      state.sessionCoins += coinsEarned;

      if (state.mode === 'blitz') {
        state.blitzRemainingMs += res.linesCleared * BLITZ_LINE_BONUS_MS;
      }

      const callout = getClearCallout(res.linesCleared, state.combo);
      SFX.clear(callout.tier);
      if (callout.tier >= 1) triggerShake(callout.heavy);

      spawnClearedParticles(res.clearedCells, callout.tier >= 2 ? 5 : 4);

      const subParts = ['+' + res.pointsGained];
      if (state.combo >= 2) subParts.push(t('comboLabel', { n: state.combo }));
      if (coinsEarned > 0) subParts.push('+' + coinsEarned + ' 🪙');

      showCallout(
        callout.word || ('+' + res.pointsGained),
        callout.word ? subParts.join(' • ') : ('+' + coinsEarned + ' 🪙'),
        callout.tier
      );
      if (callout.voice) speakCallout(callout.voice);
    } else {
      SFX.place();
    }

    recordQuestProgress(res.linesCleared, state.combo, state.score);
    if (state.score > (profile.best[state.mode] || 0)) {
      profile.best[state.mode] = state.score;
    }

    renderBoard();
    renderTray();
    updateScoreUI();
    updateModeInfoUI();

    queueMoveHash(move, state.score, state.moveLog.length);
    scheduleSaveProfile();

    const won = checkLevelVictory();
    if (!won && !hasAnyValidMove(state.board, state.tray)) {
      triggerGameOver();
    }
  }

  /* =========================================================
     13. REKLAMA MUKOFOTLARI (ADSGRAM + YANDEX + LOKAL DEMO)
     ========================================================= */
  let mockAdInterval = null;
  let mockAdStartMono = 0;
  let pendingMockRewardFn = null;

  function openMockAdModal(onReward) {
    pendingMockRewardFn = onReward;
    setAdPause(true);
    openModal(els.modalAd);

    mockAdStartMono = performance.now();
    els.btnAdClaim.disabled = true;
    els.btnAdClaim.textContent = t('adWait');
    els.adTimer.textContent = '3';

    if (mockAdInterval) clearInterval(mockAdInterval);
    mockAdInterval = setInterval(function () {
      const elapsed = performance.now() - mockAdStartMono;
      const remaining = Math.max(0, Math.ceil((AD_DURATION_MS - elapsed) / 1000));
      els.adTimer.textContent = String(remaining);

      if (elapsed >= AD_DURATION_MS) {
        clearInterval(mockAdInterval);
        mockAdInterval = null;
        els.btnAdClaim.disabled = false;
        els.btnAdClaim.textContent = t('adClaim');
      }
    }, 150);
  }

  function applyReviveReward() {
    const move = { type: 'REVIVE' };
    const res = applyMovePure(state, move);
    if (res.ok) {
      state.gameOver = false;
      state.moveLog.push(move);
      SFX.tool();
      triggerShake(false);
      spawnClearedParticles(res.clearedCells, 5);
      renderBoard();
      renderTray();
      updateModeInfoUI();
      showCallout(t('continueWord'), t('cleared3x3'), 1);
      queueMoveHash(move, state.score, state.moveLog.length);
      PlatformBridge.gameplayStart();
      checkLevelVictory();
    }
  }

  function startReviveFlow() {
    if (state.reviveUsed) return;
    els.modalGameOver.classList.remove('open');
    PlatformBridge.showRewardedAd(
      function () { applyReviveReward(); },
      function () { openModal(els.modalGameOver); }
    );
  }

  function startShopCoinsAdFlow() {
    PlatformBridge.showRewardedAd(function () {
      profile.coins += AD_COIN_REWARD;
      SFX.win();
      scheduleSaveProfile();
      updateScoreUI();
      renderShopModal();
      showCallout(t('bonusWord'), t('bonusSub', { n: AD_COIN_REWARD }), 2);
    });
  }

  /* =========================================================
     14. HODISALAR VA ISHGA TUSHIRISH
     ========================================================= */
  document.addEventListener('contextmenu', function (e) { e.preventDefault(); });

  els.btnLang.addEventListener('click', function () {
    const order = ['uz', 'ru', 'en'];
    currentLang = order[(order.indexOf(currentLang) + 1) % order.length];
    applyTranslations();
  });

  els.modeTabs.addEventListener('click', function (e) {
    const btn = e.target.closest('.mode-tab');
    if (!btn) return;
    const newMode = btn.dataset.mode;
    if (!newMode || newMode === state.mode) return;
    state.mode = newMode;
    els.modeTabs.querySelectorAll('.mode-tab').forEach(function (tab) {
      tab.classList.toggle('active', tab.dataset.mode === newMode);
    });
    startNewGame(false);
  });

  els.btnSfx.addEventListener('click', toggleMasterMute);

  els.btnRestart.addEventListener('click', function () {
    if (state.score > 0) {
      PlatformBridge.showFullscreenAd(function () { startNewGame(true); });
    } else {
      startNewGame(true);
    }
  });

  els.btnPlayAgain.addEventListener('click', function () {
    PlatformBridge.showFullscreenAd(function () { startNewGame(true); });
  });

  els.btnNextLevel.addEventListener('click', function () {
    PlatformBridge.showFullscreenAd(function () {
      state.level = profile.level;
      startNewGame(true);
    });
  });

  els.btnRevive.addEventListener('click', startReviveFlow);
  els.btnAdCoins.addEventListener('click', startShopCoinsAdFlow);

  els.btnAdClaim.addEventListener('click', function () {
    if (performance.now() - mockAdStartMono < AD_DURATION_MS) return;
    closeModal(els.modalAd);
    setAdPause(false);
    const cb = pendingMockRewardFn;
    pendingMockRewardFn = null;
    if (cb) cb();
  });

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

  els.btnClaimDaily.addEventListener('click', function () {
    const today = getTodayKey();
    if (profile.dailyClaimDate === today) return;
    profile.dailyStreak = Math.min(profile.dailyStreak + 1, 7);
    const reward = 40 + profile.dailyStreak * 15;
    profile.dailyClaimDate = today;
    profile.coins += reward;
    SFX.win();
    scheduleSaveProfile();
    updateScoreUI();
    renderQuestsModal();
    showCallout(t('bonusWord'), t('bonusSub', { n: reward }), 2);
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

  PlatformBridge.init().then(function () {
    return loadProfile();
  }).then(function () {
    applyTranslations();
    updateQuestBadge();
    startNewGame(false);
    PlatformBridge.signalReady();
  });
})();