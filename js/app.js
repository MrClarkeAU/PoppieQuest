/* Quest for the Four Lanterns: game screens, progress and rewards */
(function () {
  var C = window.LQ_CONFIG, A = window.LQAudio, ART = window.LQART, U = window.LQU, CT = window.LQ_CONTENT;
  var esc = U.esc, pick = U.pick, shuffle = U.shuffle, rnd = U.rnd;
  var app = document.getElementById('app');
  var SAVE_KEY = 'lq-save-v1', UNLOCK_KEY = 'lq-unlock';

  /* ================= Save data ================= */
  function fresh() {
    return {
      v: 1, hero: null, dragon: null, xp: 0, level: 1, gold: 0,
      units: {}, lanterns: {}, missed: {}, owned: [], equip: { hat: null, held: null, dacc: [], cloak: null, pattern: null, dskin: null },
      home: { wall: 'wall-cream', bed: 'bed-basic' }, homeOwned: ['wall-cream', 'bed-basic'], stickers: {}, pendingRelight: null, tricky: {},
      daily: { last: null, days: [] }, log: [], writing: [], introSeen: false, pin: null,
      settings: { autoRead: true, sound: true, rate: 0.9, voiceURI: null, spellMode: 'auto', handwriting: true }, handwriting: 0,
      created: U.today()
    };
  }
  function load() {
    try { var raw = localStorage.getItem(SAVE_KEY); if (raw) { var d = JSON.parse(raw), f = fresh(); d.settings = Object.assign(f.settings, d.settings || {}); d.equip = Object.assign(f.equip, d.equip || {}); d.home = Object.assign(f.home, d.home || {});
      d.homeOwned = (d.homeOwned || []).concat(f.homeOwned.filter(function (x) { return (d.homeOwned || []).indexOf(x) < 0; }));
      var out = Object.assign(f, d);
      if (out.hero && out.hero.baseCloak) { if (out.hero.cloak !== out.hero.baseCloak) out.equip.cloak = out.hero.cloak; out.hero.cloak = out.hero.baseCloak; delete out.hero.baseCloak; }
      return out; } } catch (e) { }
    return fresh();
  }
  var S = load();
  function save() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(S)); } catch (e) { } }
  function applySettings() { A.settings.sound = S.settings.sound; A.settings.rate = S.settings.rate; A.setVoice(S.settings.voiceURI); }
  applySettings();

  function us(id) { return S.units[id] || (S.units[id] = { learn: false, tried: false, mastered: false, best: 0, trials: 0, stretch: false, right: 0, total: 0 }); }
  function region(id) { return CT.regions.find(function (r) { return r.id === id; }); }
  function regionOf(unitId) { return CT.regions.find(function (r) { return r.units.indexOf(unitId) > -1; }); }
  function unitOpen(r, i) { return i === 0 || us(r.units[i - 1]).mastered; }
  function masteredCount(r) { return r.units.filter(function (id) { return us(id).mastered; }).length; }
  function guardianOpen(r) { return r.units.length > 0 && masteredCount(r) === r.units.length; }
  function litCount() { return CT.regions.filter(function (r) { return S.lanterns[r.id]; }).length; }
  function xpNeeded(l) { return 80 + l * 40; }
  function dragonStage() { if (!S.dragon || !S.dragon.hatched) return 0; return S.level >= 12 ? 3 : S.level >= 6 ? 2 : 1; }
  function dragonData() { return { color: S.dragon ? S.dragon.color : '#4FB3A9', stage: dragonStage(), acc: S.equip.dacc, traits: Object.keys(S.lanterns), skin: S.equip.dskin }; }
  function heroLook() { var e = S.equip; return Object.assign({}, S.hero, { hat: e.hat, held: e.held, pattern: e.pattern, cloak: e.cloak || S.hero.cloak }); }
  function pairHTML(mood) { return ART.hero(heroLook(), 'pair-hero', mood) + ART.dragon(dragonData(), mood === 'cheer' ? 'jump' : 'bob', mood); }
  function setPair(mood) { var el = document.getElementById('pair'); if (el) el.innerHTML = pairHTML(mood); }
  function dragonName() { return S.dragon && S.dragon.name ? S.dragon.name : 'your dragon'; }
  function spellMode() { if (S.settings.spellMode !== 'auto') return S.settings.spellMode; return A.canSpeak() ? 'listen' : 'look'; }
  function heroName() { return S.hero ? esc(S.hero.name) : 'Hero'; }

  /* ================= Shop ================= */
  var SHOP = [];
  ['hero', 'dragon'].forEach(function (t) { window.LQ_SHOP[t].forEach(function (g) { g.items.forEach(function (it) { it.tab = t; SHOP.push(it); }); }); });
  var HOME = window.LQ_HOME;
  function homeItem(id) { var f = null; HOME.forEach(function (sl) { sl.items.forEach(function (it) { if (it.id === id) f = { item: it, slot: sl }; }); }); return f; }
  var STICKERS = window.LQ_STICKERS.concat(Object.keys(CT.units).map(function (id) { var u = CT.units[id]; return { id: 'perfect-' + id, emoji: u.icon, name: 'Perfect: ' + u.title, hint: 'Get every question right in the ' + u.title + ' trial', perfect: true }; }));

  /* ================= Stickers ================= */
  function award(id, list) { if (!S.stickers[id]) { S.stickers[id] = U.today(); var st = STICKERS.find(function (x) { return x.id === id; }); if (st && list) list.push(st); } }
  function checkStickers() {
    var got = [];
    if (S.dragon && S.dragon.hatched) award('first-hatch', got);
    if (S.owned.length || S.homeOwned.length > 2) award('first-shop', got);
    if (Object.keys(S.units).some(function (k) { return S.units[k].stretch; })) award('hero-mode', got);
    [5, 20, 50].forEach(function (n) { if (S.daily.days.length >= n) award('daily-' + n, got); });
    [1, 5, 10].forEach(function (n) { if (S.writing.length >= n) award('writer-' + n, got); });
    if (S.writing.some(function (w) { return w.stars >= 3; })) award('stars-3', got);
    [5, 10, 15].forEach(function (n) { if (S.level >= n) award('level-' + n, got); });
    var filled = Object.keys(S.home).filter(function (k) { return S.home[k] && S.home[k] !== 'wall-cream' && S.home[k] !== 'bed-basic'; }).length;
    if (filled >= 5) award('decorator', got);
    CT.regions.forEach(function (r) { if (S.lanterns[r.id]) award('lantern-' + r.id, got); });
    if (litCount() >= 4) award('all-lanterns', got);
    var twm = TW.words.filter(function (w) { return twBox(w.word) === 3; }).length;
    if (Object.keys(S.tricky).length) award('tricky-first', got);
    if (twm >= 10) award('tricky-10', got);
    if (TW.words.length && twm >= TW.words.length) award('tricky-all', got);
    return got;
  }
  function stickerToasts(list) { list.forEach(function (st, i) { setTimeout(function () { toast('New sticker: ' + st.emoji + ' ' + st.name + '!'); A.sfx('coin'); }, 300 + i * 1900); }); }

  /* ================= Helpers ================= */
  function speakBtn(text, label) { return '<button class="speak" data-act="say" data-say="' + esc(text) + '" aria-label="' + (label || 'Read aloud') + '">🔊</button>'; }
  function say(text) { if (text) A.speak(U.stripTags(text)); }
  function topbar(back) {
    var need = xpNeeded(S.level), pct = Math.min(100, Math.round(S.xp / need * 100));
    return '<header class="topbar">' +
      (back ? '<button class="btn small ghost" data-act="' + back + '">⟵ ' + (back === 'map' ? 'Map' : 'Back') + '</button>' : '') +
      '<div class="tb-hero"><div class="tb-avatar">' + ART.hero(heroLook()) + '</div><div><div class="tb-name">' + heroName() + '</div>' +
      '<div class="tb-level">Level ' + S.level + '<span class="xpbar" role="progressbar" aria-valuenow="' + pct + '" aria-valuemin="0" aria-valuemax="100"><span style="width:' + pct + '%"></span></span></div></div></div>' +
      '<div class="tb-stats"><span class="stat" title="Gold">🪙 ' + S.gold + '</span><span class="stat" title="Lanterns lit">🏮 ' + litCount() + '/4</span></div>' +
      '<button class="parent-btn" data-act="parent" aria-label="Parent corner">⚙</button>' +
      '</header>';
  }
  function modal(html, cls) {
    closeModal();
    var m = document.createElement('div');
    m.className = 'modal-wrap'; m.innerHTML = '<div class="modal ' + (cls || '') + '" role="dialog" aria-modal="true">' + html + '</div>';
    document.body.appendChild(m);
    var f = m.querySelector('input, button'); if (f) setTimeout(function () { f.focus(); }, 30);
  }
  function closeModal() { var m = document.querySelector('.modal-wrap'); if (m) m.remove(); }
  function toast(t) {
    var n = document.querySelectorAll('.toast').length;
    var el = document.createElement('div'); el.className = 'toast'; el.textContent = t; el.style.bottom = (24 + n * 58) + 'px'; document.body.appendChild(el);
    setTimeout(function () { el.classList.add('out'); }, 1800); setTimeout(function () { el.remove(); }, 2300);
  }
  function floatReward(text, anchor) {
    var el = document.createElement('div'); el.className = 'float-reward'; el.textContent = text;
    var r = anchor ? anchor.getBoundingClientRect() : { left: window.innerWidth / 2, top: window.innerHeight / 2, width: 0 };
    el.style.left = (r.left + r.width / 2) + 'px'; el.style.top = (r.top + window.scrollY) + 'px';
    document.body.appendChild(el); setTimeout(function () { el.remove(); }, 1200);
  }
  function addXP(n) {
    S.xp += n; var ups = 0;
    while (S.xp >= xpNeeded(S.level)) { S.xp -= xpNeeded(S.level); S.level++; ups++; }
    return ups;
  }
  function logSession(entry) { entry.date = U.today(); S.log.push(entry); if (S.log.length > 300) S.log = S.log.slice(-300); }
  function recordMiss(q) { if (!q.key) return; var k = q.key.unit + '|' + q.key.item; var m = S.missed[k] || { unit: q.key.unit, item: q.key.item, n: 0, total: 0 }; m.n++; m.total++; S.missed[k] = m; }
  function recordHit(q) { if (!q.key) return; var k = q.key.unit + '|' + q.key.item; if (S.missed[k] && S.missed[k].n > 0) S.missed[k].n--; }

  /* ================= Router ================= */
  var view = { name: 'map' };
  function go(name, data) { A.stop(); closeModal(); clearInterval(writeTimer); document.querySelectorAll('.confetti, .float-reward, .toast').forEach(function (x) { x.remove(); }); view = Object.assign({ name: name }, data || {}); render(); window.scrollTo(0, 0); }
  function render() {
    var unlocked = false;
    try { unlocked = localStorage.getItem(UNLOCK_KEY) === C.passwordHash; } catch (e) { }
    if (!unlocked) return renderGate();
    if (!S.hero) return renderCreate();
    if (!S.introSeen) return renderIntro();
    var f = { map: renderMap, region: renderRegion, learn: renderLearn, quiz: renderQuiz, results: renderResults, shop: renderShop, treasures: renderTreasures, parent: renderParent, studio: renderStudio, write: renderWrite, home: renderHome, mirror: renderMirror, tricky: renderTricky }[view.name] || renderMap;
    f();
  }

  /* ================= Gate ================= */
  function renderGate() {
    app.innerHTML = '<main class="screen gate"><div class="panel gate-panel">' + ART.lantern('#FFC145', true, 0, 0, 1).replace('<g', '<svg viewBox="-50 -50 100 100" class="gate-lantern"><g') + '</svg>' +
      '<h1>Quest for the Four Lanterns</h1><form id="gateForm"><label for="pw">Password</label>' +
      '<input id="pw" type="password" autocomplete="current-password" required><button class="btn primary" type="submit">Enter</button>' +
      '<p class="err" id="gateErr" aria-live="polite"></p></form></div></main>';
    document.getElementById('gateForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var v = document.getElementById('pw').value;
      if (U.sha256('lq:' + v) === C.passwordHash) { try { localStorage.setItem(UNLOCK_KEY, C.passwordHash); } catch (x) { } render(); }
      else document.getElementById('gateErr').textContent = 'That password doesn\'t match. Try again.';
    });
  }

  /* ================= Create hero ================= */
  var PAL = {
    skin: ['#FBE0C3', '#F2C9A0', '#D9A27A', '#B07850', '#7A4E33', '#5A3826'],
    hair: ['#2B1D14', '#5A3825', '#9B5B2E', '#E3B25A', '#F2D37A', '#C8452F', '#8E7CC3'],
    hairStyle: [['short', 'Short'], ['long', 'Long'], ['bun', 'Bun'], ['curly', 'Curly'], ['pigtails', 'Pigtails'], ['braid', 'Braid'], ['puffs', 'Puffs'], ['scarf', 'Headscarf']],
    cloak: ['#7B5CD6', '#2BA79A', '#EF5D60', '#3C7DD9', '#F08A3C', '#D9668B'],
    eyes: ['#5A3825', '#2F6FB0', '#3F8A4A', '#8A6A3B', '#3A2E4F', '#6E7F8C'],
    tunic: ['#F6E7C8', '#FFFFFF', '#BFE3FF', '#FFD6E0', '#D9F2E6', '#FFE9A8'],
    egg: ['#4FB3A9', '#8E7CC3', '#EF7D5D', '#5C9DE0', '#F2B84B', '#E07AA8']
  };
  var draft = { step: 1, name: '', skin: PAL.skin[1], hair: PAL.hair[1], hairStyle: 'long', cloak: PAL.cloak[0], egg: PAL.egg[0], eyes: PAL.eyes[0], tunic: PAL.tunic[0], freckles: false, glasses: false };
  var mirror = null;
  function lookEditor(o) {
    function toggle(k, label) { return '<button class="btn small' + (o[k] ? ' on' : '') + '" data-act="draft" data-k="' + k + '" data-v="' + (!o[k]) + '">' + label + (o[k] ? ' ✓' : '') + '</button>'; }
    return '<div class="create-grid"><div class="create-preview">' + ART.hero(o, '', 'happy') + '</div><div class="create-opts">' +
      '<h3>Skin</h3>' + swatches('skin', PAL.skin, o.skin) +
      '<h3>Hairstyle</h3><div class="seg">' + PAL.hairStyle.map(function (h) { return '<button class="btn small' + (o.hairStyle === h[0] ? ' on' : '') + '" data-act="draft" data-k="hairStyle" data-v="' + h[0] + '">' + h[1] + '</button>'; }).join('') + '</div>' +
      '<h3>' + (o.hairStyle === 'scarf' ? 'Headscarf colour' : 'Hair colour') + '</h3>' + swatches('hair', PAL.hair.concat(o.hairStyle === 'scarf' ? ['#2BA79A', '#EF5D60', '#3C7DD9', '#FFF4D6'] : []), o.hair) +
      '<h3>Eyes</h3>' + swatches('eyes', PAL.eyes, o.eyes) +
      '<h3>Extras</h3><div class="seg">' + toggle('freckles', 'Freckles') + toggle('glasses', 'Glasses') + '</div>' +
      '<h3>Tunic</h3>' + swatches('tunic', PAL.tunic, o.tunic) +
      '<h3>Cloak</h3>' + swatches('cloak', PAL.cloak, o.cloak) +
      '</div></div>';
  }
  function renderMirror() {
    app.innerHTML = '<main class="screen create">' + topbar('home') + '<div class="panel"><h1>🪞 The magic mirror</h1><p>Change how your hero looks. It\'s free!</p>' + lookEditor(mirror) +
      '<div class="row end"><button class="btn ghost" data-act="home">Cancel</button><button class="btn primary" data-act="mirrorSave">Save my look</button></div></div></main>';
  }
  function swatches(key, list, current) {
    return '<div class="swatches" role="radiogroup">' + list.map(function (c) {
      return '<button class="swatch' + (c === current ? ' on' : '') + '" style="background:' + c + '" data-act="draft" data-k="' + key + '" data-v="' + c + '" role="radio" aria-checked="' + (c === current) + '" aria-label="' + key + ' colour"></button>';
    }).join('') + '</div>';
  }
  function renderCreate() {
    var body;
    if (draft.step === 1) {
      body = '<h1>A new hero arrives</h1><p class="lead">What is your hero\'s name?</p>' +
        '<form id="nameForm" class="row"><input id="heroName" maxlength="16" value="' + esc(draft.name) + '" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="Type a name" required>' +
        '<button class="btn primary" type="submit">Next</button></form>';
    } else if (draft.step === 2) {
      body = '<h1>Make your hero</h1>' + lookEditor(draft) + '<div class="row end"><button class="btn ghost" data-act="draftStep" data-v="1">Back</button><button class="btn primary" data-act="draftStep" data-v="3">Next</button></div>';
    } else {
      body = '<h1>A mysterious egg</h1><p class="lead">You find a dragon egg outside your door. Which one is yours?</p>' +
        '<div class="eggs">' + PAL.egg.map(function (c) { return '<button class="egg-pick' + (draft.egg === c ? ' on' : '') + '" data-act="draft" data-k="egg" data-v="' + c + '" aria-label="Egg">' + ART.dragon({ color: c, stage: 0 }) + '</button>'; }).join('') + '</div>' +
        '<div class="row end"><button class="btn ghost" data-act="draftStep" data-v="2">Back</button><button class="btn primary" data-act="createDone">Start my adventure</button></div>';
    }
    app.innerHTML = '<main class="screen create"><div class="panel">' + body + '</div></main>';
    var nf = document.getElementById('nameForm');
    if (nf) {
      var inp = document.getElementById('heroName'); inp.focus();
      nf.addEventListener('submit', function (e) { e.preventDefault(); var v = inp.value.trim(); if (!v) return; draft.name = v; draft.step = 2; renderCreate(); });
    }
  }

  /* ================= Intro ================= */
  var INTRO = CT.intro;
  var introPage = 0;
  function renderIntro() {
    var t = INTRO[introPage];
    app.innerHTML = '<main class="screen intro"><div class="panel story">' +
      '<div class="story-art">' + (introPage === 2 ? ART.hero(draftLook()) + ART.dragon({ color: S.dragon.color, stage: 0 }) : '<svg viewBox="-60 -60 120 120">' + ART.lantern('#FFC145', introPage === 0, 0, 0, 1.4) + '</svg>') + '</div>' +
      '<p class="story-text">' + speakBtn(t) + ' ' + t + '</p>' +
      '<div class="row end">' + (introPage < 2 ? '<button class="btn primary" data-act="introNext">Next</button>' : '<button class="btn primary" data-act="introDone">Begin the quest</button>') + '</div>' +
      '</div></main>';
    if (S.settings.autoRead) setTimeout(function () { say(t); }, 300);
  }
  function draftLook() { return heroLook(); }

  /* ================= Map ================= */
  function nextStepTip() {
    if (!S.dragon.hatched) return 'Pass your first trial and I\'ll hatch! I can feel it! 🥚';
    var dueDaily = S.daily.last !== U.today();
    if (dueDaily && Math.random() < 0.5) return 'There\'s a daily quest waiting! It has a treasure chest at the end.';
    var open = CT.regions.filter(function (r) { return r.units.length && !S.lanterns[r.id]; });
    var twToday = twTodayList().length;
    if (twToday && Math.random() < 0.3) return 'The Word Well has ' + twToday + ' tricky word' + (twToday > 1 ? 's' : '') + ' ready for you today!';
    var clearing = open.filter(function (r) { var m = masteredCount(r); return m > 0 && m < r.units.length; });
    if (clearing.length && Math.random() < 0.35) { var cr = pick(clearing); return 'Look! The storm over ' + cr.name + ' is starting to clear. Keep going!'; }
    if (!litCount() && Math.random() < 0.25) return 'Brrr, it\'s stormy out there. Every spell and skill you master pushes the clouds away!';
    if (!open.length) return 'All four lanterns shine! You\'re a true hero, ' + heroName() + '. Keep practising to earn more gold!';
    var r = open.indexOf(region('spell')) > -1 && Math.random() < 0.5 ? region('spell') : pick(open);
    var i = r.units.findIndex(function (id) { return !us(id).mastered; });
    if (i > -1) { var t = CT.units[r.units[i]].title; return 'In ' + r.name + ', next up: ' + t + (/[.?!]$/.test(t) ? '' : '.'); }
    return r.guardian + ' is waiting for you in ' + r.name + '!';
  }
  function renderMap() {
    var relight = S.pendingRelight;
    var regs = CT.regions.map(function (r) { return Object.assign({}, r, { lit: !!S.lanterns[r.id], progress: r.units.length ? masteredCount(r) / r.units.length : 0, relighting: relight === r.id }); });
    var dueDaily = S.daily.last !== U.today();
    app.innerHTML = '<main class="screen map-screen">' + topbar() +
      '<div class="map-wrap">' + ART.map(regs) +
      '<div class="buddy map-buddy"><div class="bubble">' + nextStepTip() + '</div>' + ART.dragon(dragonData(), 'bob') + '</div></div>' +
      '<nav class="map-actions">' +
      '<button class="btn big primary' + (dueDaily ? ' sparkle' : '') + '" data-act="daily">✨ Daily quest</button>' +
      '<button class="btn big" data-act="tricky">🔤 Tricky words</button>' +
      '<button class="btn big" data-act="home">🏠 My house</button>' +
      '<button class="btn big" data-act="shop">🛍️ Shop</button>' +
      '<button class="btn big" data-act="treasures">🧰 Treasures</button>' +
      '</nav></main>';
    if (relight) {
      var rr = region(relight); S.pendingRelight = null; save();
      setTimeout(function () { A.sfx('lantern'); confetti(); }, 500);
      app.querySelector('.map-wrap').insertAdjacentHTML('beforeend', '<div class="relight-banner" role="status">✨ The ' + rr.name + ' lantern is lit! The storm has cleared! ✨</div>');
      say('The ' + rr.name + ' lantern is lit! The storm has cleared!');
    }
    app.querySelectorAll('.region, .village').forEach(function (g) {
      g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); g.dispatchEvent(new MouseEvent('click', { bubbles: true })); } });
    });
  }

  /* ================= Region ================= */
  function nodeStars(id, r) {
    var s = us(id);
    return '<span class="pips"><span class="pip' + (s.learn ? ' on' : '') + '" title="Learnt">📖</span><span class="pip' + (s.tried ? ' on' : '') + '" title="Practised">✏️</span><span class="pip' + (s.mastered ? ' on' : '') + '" title="Mastered">⭐</span>' + (r.id === 'num' && s.stretch ? '<span class="pip on" title="Hero mode">🏅</span>' : '') + '</span>';
  }
  function renderRegion() {
    var r = region(view.id);
    var done = masteredCount(r);
    var nodes = r.units.map(function (id, i) {
      var u = CT.units[id], open = unitOpen(r, i), s = us(id);
      var cls = 'node' + (s.mastered ? ' mastered' : open ? ' open' : ' locked') + (i % 2 ? ' right' : ' left');
      var isNext = open && !s.mastered;
      return '<li class="' + cls + (isNext ? ' next' : '') + '"><button data-act="unit" data-id="' + id + '" ' + (open ? '' : 'aria-disabled="true"') + '>' +
        '<span class="node-icon">' + (open ? u.icon : '🔒') + '</span><span class="node-text"><span class="node-title">' + u.title + '</span>' + (open ? nodeStars(id, r) : '<span class="node-sub">Master the one before to open</span>') + '</span></button></li>';
    }).join('');
    var gOpen = guardianOpen(r), lit = S.lanterns[r.id];
    nodes += '<li class="node guardian' + (lit ? ' mastered' : gOpen ? ' open next' : ' locked') + '"><button data-act="guardian" data-id="' + r.id + '">' +
      '<span class="node-icon">' + (lit ? '🏮' : r.guardianIcon) + '</span><span class="node-text"><span class="node-title">' + (lit ? 'Lantern relit!' : r.guardian + '\'s challenge') + '</span>' +
      '<span class="node-sub">' + (lit ? 'You did it. Replay any time for gold.' : gOpen ? 'Pass the final challenge to relight the lantern' : 'Master every ' + r.words.unit + ' to face the guardian') + '</span></span></button></li>';
    app.innerHTML = '<main class="screen region-screen" style="--region:' + r.color + '">' + topbar('map') +
      '<section class="region-head"><h1>' + r.name + '</h1><p>' + speakBtn(r.blurb) + ' ' + r.blurb + '</p><div class="progress-line"><span style="width:' + Math.round(done / r.units.length * 100) + '%"></span></div><p class="small">' + done + ' of ' + r.units.length + ' ' + r.words.unit + 's mastered</p></section>' +
      (r.studio ? '<div class="row center"><button class="btn big gold" data-act="studio">✍️ Writing Studio</button></div>' : '') +
      '<ol class="path">' + nodes + '</ol></main>';
    var nx = app.querySelector('.node.next'); if (nx) setTimeout(function () { nx.scrollIntoView({ block: 'center', behavior: 'smooth' }); }, 200);
  }
  function openUnit(id) {
    var r = regionOf(id), u = CT.units[id], s = us(id), w = r.words;
    var canTrial = s.tried || (r.fastTrack && s.learn);
    var html = '<div class="unit-sheet" style="--region:' + r.color + '"><div class="unit-icon">' + u.icon + '</div><h2>' + u.title + '</h2>' +
      '<p class="treasure-line">Master it to win: <b>' + u.treasure.emoji + ' ' + u.treasure.name + '</b>' + (s.mastered ? ' ✓' : '') + '</p>' +
      '<div class="steps">' +
      '<button class="btn step" data-act="learn" data-id="' + id + '"><span>📖</span>' + w.learn + (s.learn ? ' ✓' : '') + '</button>' +
      '<button class="btn step" data-act="start" data-mode="try" data-id="' + id + '" ' + (s.learn ? '' : 'disabled') + '><span>✏️</span>' + w.try + (s.tried ? ' ✓' : '') + '</button>' +
      '<button class="btn step primary" data-act="start" data-mode="trial" data-id="' + id + '" ' + (canTrial ? '' : 'disabled') + '><span>⭐</span>' + w.trial + (s.mastered ? ' ✓' : '') + '</button>' +
      (u.stretch ? '<button class="btn step gold" data-act="start" data-mode="stretch" data-id="' + id + '" ' + (s.mastered ? '' : 'disabled') + '><span>🏅</span>Hero mode (extra hard, double gold)' + (s.stretch ? ' ✓' : '') + '</button>' : '') +
      '</div>' +
      (!s.learn ? '<p class="small">Start with step 1. Each step opens the next one.</p>' : (r.fastTrack && !s.tried ? '<p class="small">Feeling confident? You can go straight to the trial.</p>' : '')) +
      '<button class="btn ghost small" data-act="close">Close</button></div>';
    modal(html, 'sheet');
  }

  /* ================= Learn ================= */
  function renderLearn() {
    var u = CT.units[view.id], r = regionOf(view.id);
    var ex = u.examples.length ? '<div class="examples">' + u.examples.map(function (e) {
      return '<div class="example">' + speakBtn(e.say, 'Hear ' + e.say) + '<span class="ex-word">' + e.html + '</span>' + (e.tip ? '<span class="ex-tip">' + e.tip + '</span>' : '') + '</div>';
    }).join('') + '</div>' : '';
    var text = U.stripTags(u.learnHTML());
    app.innerHTML = '<main class="screen learn-screen" style="--region:' + r.color + '">' + topbar('back-region') +
      '<article class="panel learn-card"><div class="learn-head"><span class="unit-icon">' + u.icon + '</span><h1>' + u.title + '</h1>' + speakBtn(text) + '</div>' +
      '<div class="learn-body">' + u.learnHTML() + '</div>' + ex +
      '<div class="row end"><button class="btn primary big" data-act="learnDone" data-id="' + u.id + '">I\'m ready to practise</button></div></article></main>';
    if (S.settings.autoRead) setTimeout(function () { say(text); }, 300);
  }

  /* ================= Quiz engine ================= */
  var Q = null; // current session
  var PRAISE = ['Brilliant!', 'Nailed it!', 'Yes!', 'Superb!', 'Spot on!', 'Wonderful!', 'Too easy!', 'Great thinking!'];
  var SPELL_PRAISE = ['Spell cast!', 'Magic!', 'Sparkling!', 'Perfect spelling!'];
  var BUDDY_HAPPY = ['Woohoo!', 'You\'re on fire! (That\'s usually my job.)', 'I knew you could!', 'High five! 🐾', 'Rawr-some!'];
  var BUDDY_CALM = ['That one was tricky. Now you know it!', 'Mistakes help your brain grow.', 'Shake it off. Next one!', 'Even wizards practise.'];

  function startSession(mode, opts) {
    var qs = [], title, unitId = opts.unitId, regionId = opts.regionId;
    if (mode === 'try' || mode === 'trial' || mode === 'stretch') {
      var n = mode === 'try' ? C.tryLength : mode === 'trial' ? C.trialLength : C.stretchLength;
      qs = CT.units[unitId].buildSet(mode, n);
      title = CT.units[unitId].title;
      regionId = regionOf(unitId).id;
    } else if (mode === 'guardian') {
      var r = region(regionId), seen = {};
      while (qs.length < C.guardianLength) {
        var u = CT.units[pick(r.units)], q = u.randomQuestion();
        var k = q.prompt + q.answer; if (seen[k] && Object.keys(seen).length < 40) continue; seen[k] = 1; qs.push(q);
      }
      title = r.guardian + '\'s challenge';
    } else if (mode === 'tricky') {
      qs = shuffle(opts.words).map(TW.question); title = opts.title || 'Word Well';
    } else if (mode === 'daily') {
      var missed = Object.keys(S.missed).map(function (k) { return S.missed[k]; }).filter(function (m) { return m.n > 0 && CT.units[m.unit]; })
        .sort(function (a, b) { return b.n - a.n; }).slice(0, 4);
      missed.forEach(function (m) { var q = CT.units[m.unit].questionForItem(m.item); if (q) { q.review = true; qs.push(q); } });
      var pool = [];
      CT.regions.forEach(function (r) { r.units.forEach(function (id, i) { if (unitOpen(r, i) && (us(id).learn || us(id).mastered)) pool.push(id); }); });
      if (!pool.length) pool = [region('spell').units[0], region('num').units[0]];
      var guard = 0;
      while (qs.length < C.dailyLength && guard++ < 60) { qs.push(CT.units[pick(pool)].randomQuestion()); }
      qs = shuffle(qs);
      title = 'Daily quest';
    }
    Q = { twGood: [], twMiss: [], stage0: dragonStage(), mode: mode, unitId: unitId, regionId: regionId, title: title, qs: qs, i: 0, right: 0, attempts: 0, gold: 0, xp: 0, ups: 0, answered: false, firstTry: true };
    go('quiz');
  }
  var MODE_LABEL = { tricky: 'Word Well', try: 'Practice', trial: 'Trial', stretch: 'Hero mode', guardian: 'Guardian challenge', daily: 'Daily quest' };
  var flashTimer = null;
  function renderQuiz() {
    if (!Q) return go('map');
    var q = Q.qs[Q.i], r = region(Q.regionId) || region('spell');
    var lookMode = q.listen && (S.settings.spellMode === 'look' || (S.settings.spellMode === 'auto' && !A.canSpeak() && !A.hasFile(q.dictate)));
    var dots = Q.qs.map(function (_, i) { return '<span class="dot' + (i < Q.i ? ' done' : i === Q.i ? ' now' : '') + '"></span>'; }).join('');
    var answer;
    if (q.type === 'choice') {
      var opts = q.options;
      var longOpt = q.longOptions || opts.some(function (o) { return o.length > 26; });
      answer = '<div class="choices' + (q.bigOptions ? ' marks' : (!longOpt && (opts.length > 3 || q.fmt === 'frac')) ? ' grid2' : '') + (longOpt ? ' long' : '') + '">' + opts.map(function (o, i) {
        var label = q.fmt === 'frac' && /^\d+\/\d+$/.test(o) ? '<span class="frac"><span>' + o.split('/')[0] + '</span><span>' + o.split('/')[1] + '</span></span>' : esc(o);
        return '<button class="choice" data-act="choose" data-i="' + i + '">' + label + '</button>';
      }).join('') + '</div>';
    } else {
      answer = '<form id="ansForm" class="answer-row"><input id="ans" type="text" ' + (q.inputmode === 'numeric' ? 'inputmode="numeric" pattern="[0-9]*"' : 'inputmode="text"') +
        ' autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="done" aria-label="Your answer"' + (lookMode ? ' disabled placeholder="Look first"' : '') + '>' +
        '<button class="btn primary" type="submit"' + (lookMode ? ' disabled' : '') + '>Check</button></form>';
    }
    var listenBox = '';
    if (q.listen) {
      listenBox = lookMode
        ? '<div class="listen"><button class="btn big" data-act="flash">👀 Look at the word</button><div id="flashWord" class="flash-word" aria-live="polite"></div><p class="small">Look, cover, then write it from memory.</p></div>'
        : '<div class="listen"><button class="btn big listen-btn" data-act="dictate">🔊 Hear the word</button></div>';
    }
    var passage = '';
    if (q.passage) {
      var canHear = Q.mode === 'try';
      passage = '<section class="panel passage" aria-label="Text to read"><div class="passage-head"><h3>' + q.passage.title + '</h3>' + (canHear ? speakBtn(CT.passageText(q.passage), 'Read the text aloud') : '') + '</div>' +
        '<div class="passage-body type-' + q.passage.type + '">' + q.passage.html + '</div>' + (canHear ? '' : '<p class="small">Read it yourself, like in the real test.</p>') + '</section>';
    }
    app.innerHTML = '<main class="screen quiz-screen' + (q.passage ? ' reading' : '') + '" style="--region:' + r.color + '">' +
      '<header class="quiz-top"><button class="btn small ghost" data-act="quit">✕ Leave</button><div class="dots" aria-label="Question ' + (Q.i + 1) + ' of ' + Q.qs.length + '">' + dots + '</div><span class="mode-tag">' + MODE_LABEL[Q.mode] + '</span></header>' +
      '<div class="quiz-stage' + (q.passage ? ' with-passage' : '') + '">' + passage + '<section class="panel q-card">' +
      (q.review ? '<p class="review-tag">Review: you found this one tricky before</p>' : '') +
      '<div class="q-prompt">' + (q.listen ? '' : speakBtn(q.say || (q.prompt + ' ' + U.stripTags(q.html)))) + '<h2>' + q.prompt + '</h2></div>' +
      listenBox + '<div class="q-visual">' + (q.html || '') + '</div>' +
      '<div class="q-answer">' + answer + '</div><div class="q-feedback" id="fb" aria-live="polite"></div></section>' +
      (q.passage ? '<div id="buddyTalk" hidden></div>' : '') + '<aside class="buddy quiz-buddy"' + (q.passage ? ' hidden' : '') + '><div class="bubble" id="' + (q.passage ? 'buddyTalk2' : 'buddyTalk') + '">' + (Q.i === 0 ? 'Let\'s go, ' + heroName() + '!' : 'You can do it!') + '</div><div class="pair" id="pair">' + (q.passage ? '' : pairHTML('happy')) + '</div></aside></div></main>';
    Q.answered = false; Q.firstTry = true;
    var pb = app.querySelector('.passage-body');
    if (pb && Q.passageScroll && Q.passageScroll.id === q.passage.id) pb.scrollTop = Q.passageScroll.top;
    if (pb) pb.addEventListener('scroll', function () { Q.passageScroll = { id: q.passage.id, top: pb.scrollTop }; });
    var form = document.getElementById('ansForm');
    if (form) {
      form.addEventListener('submit', function (e) { e.preventDefault(); var v = document.getElementById('ans').value; if (v.trim()) submit(v); });
      if (!lookMode && !q.listen) setTimeout(function () { var a = document.getElementById('ans'); if (a && window.innerWidth > 700) a.focus(); }, 50);
    }
    if (q.listen && !lookMode) setTimeout(function () { A.speak(q.dictate, Math.max(0.7, S.settings.rate - 0.1)); var a = document.getElementById('ans'); if (a && window.innerWidth > 700) a.focus(); }, 350);
    else if (S.settings.autoRead && !q.listen) setTimeout(function () { say(q.say || q.prompt); }, 300);
  }
  function norm(s) { return String(s).trim().toLowerCase().replace(/\s+/g, ' ').replace(/[’‘`]/g, "'").replace(/\.$/, ''); }
  function isRight(q, given) {
    var g = norm(given), answers = [q.answer].concat(q.alts || []).map(norm);
    if (q.inputmode === 'numeric') { g = g.replace(/[,\s]/g, ''); return answers.some(function (a) { return a.replace(/[,\s]/g, '') === g; }); }
    return answers.indexOf(g) > -1;
  }
  function submit(given, btn) {
    if (Q.answered) return;
    var q = Q.qs[Q.i], ok = isRight(q, given), fb = document.getElementById('fb'), talk = document.getElementById('buddyTalk');
    var hintsOn = Q.mode === 'try' || Q.mode === 'daily';
    var spell = q.key && /^sp-/.test(q.key.unit);
    if (q.tricky && Q.firstTry) twResult(q.item.word, ok);
    if (q.tricky && Q.firstTry && !ok) {
      Q.firstTry = false; Q.twMiss.push(q.item);
      A.sfx('wrong'); setPair('oops');
      var ti = document.getElementById('ans'); ti.disabled = true; ti.classList.add('shake');
      var fbBtn = document.querySelector('#ansForm button'); if (fbBtn) fbBtn.disabled = true;
      fb.innerHTML = '<div class="fb hint"><b>Nearly! Look carefully:</b><p class="tw-look">' + q.item.html + '</p>' + (q.item.tip ? '<p>' + esc(q.item.tip) + '</p>' : '') + '</div>';
      talk.textContent = 'Look at the tricky part. Then I\'ll hide it!';
      setTimeout(function () {
        if (!Q || Q.qs[Q.i] !== q) return;
        fb.innerHTML = '<div class="fb hint"><b>Now spell it from memory.</b></div>';
        ti.classList.remove('shake'); ti.value = ''; ti.disabled = false; if (fbBtn) fbBtn.disabled = false; ti.focus(); setPair('think');
        talk.textContent = 'You can do it!';
      }, 3200 + q.item.word.length * 150);
      save(); return;
    }
    if (ok) {
      if (q.tricky && Q.firstTry) Q.twGood.push(q.item);
      Q.answered = true;
      var xp = Q.firstTry ? 10 : 5, gold = Q.firstTry ? (Q.mode === 'stretch' ? 4 : 2) : 1;
      if (Q.firstTry) Q.right++;
      Q.xp += xp; Q.gold += gold; S.gold += gold; Q.ups += addXP(xp);
      recordHit(q); bumpUnit(q, true);
      A.sfx('correct'); setTimeout(function () { A.sfx('coin'); }, 180);
      if (btn) btn.classList.add('right');
      var inp = document.getElementById('ans'); if (inp) { inp.classList.add('right'); inp.disabled = true; }
      var pad = q.tricky && S.settings.handwriting !== false;
      fb.innerHTML = '<div class="fb good"><b>' + pick(spell || q.tricky ? SPELL_PRAISE : PRAISE) + '</b>' + (q.explain && !Q.firstTry ? '<p>' + q.explain + '</p>' : '') + '</div>' + (pad ? padHTML(q.answer) : '') + nextBtn();
      if (pad) setTimeout(function () { initPad(q.answer); }, 30);
      talk.textContent = pick(BUDDY_HAPPY); setPair('cheer');
      floatReward('+' + gold + ' 🪙', btn || inp);
      save(); focusNext();
      return;
    }
    A.sfx('wrong');
    if (hintsOn && Q.firstTry) {
      Q.firstTry = false;
      if (btn) { btn.classList.add('wrong'); btn.disabled = true; }
      if (q.type === 'choice') {
        var wrongs = Array.prototype.filter.call(document.querySelectorAll('.choice:not([disabled])'), function (b) { return q.options[+b.dataset.i] !== q.answer; });
        if (wrongs.length > 1) { var w = pick(wrongs); w.disabled = true; w.classList.add('faded'); }
      } else { var i2 = document.getElementById('ans'); i2.classList.add('shake'); setTimeout(function () { i2.classList.remove('shake'); }, 500); i2.select(); }
      fb.innerHTML = '<div class="fb hint"><b>Not quite. Here\'s a clue:</b><p>' + q.hint + '</p></div>';
      talk.textContent = 'Have another go!'; setPair('oops');
      return;
    }
    Q.answered = true;
    recordMiss(q); bumpUnit(q, false);
    if (btn) btn.classList.add('wrong');
    document.querySelectorAll('.choice').forEach(function (b) { if (q.options[+b.dataset.i] === q.answer) b.classList.add('right'); b.disabled = true; });
    var inp2 = document.getElementById('ans'); if (inp2) inp2.disabled = true;
    var shown = q.fmt === 'frac' ? q.answer : esc(q.answer);
    fb.innerHTML = '<div class="fb calm"><b>The answer is ' + shown + '.</b><p>' + (q.explain || '') + '</p></div>' + nextBtn();
    talk.textContent = pick(BUDDY_CALM); setPair('oops');
    save(); focusNext();
  }
  function bumpUnit(q, ok) { if (!q.key) return; var s = us(q.key.unit); s.total++; if (ok) s.right++; }
  function nextBtn() { return '<button class="btn primary big next-btn" data-act="next">' + (Q.i === Q.qs.length - 1 ? 'Finish' : 'Next') + '</button>'; }
  function focusNext() { setTimeout(function () { var b = document.querySelector('.next-btn'); if (b) { b.focus({ preventScroll: true }); b.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } }, 60); }
  function nextQuestion() { document.querySelectorAll('.float-reward').forEach(function (x) { x.remove(); }); if (Q.i < Q.qs.length - 1) { Q.i++; renderQuiz(); window.scrollTo(0, 0); } else finishSession(); }

  /* ================= Handwriting pad (Word Well) ================= */
  var hw = null;
  function padHTML(word) {
    return '<div class="hw"><p class="hw-title">✍️ Now write <b>' + esc(word) + '</b> with your finger or a stylus.</p><div class="hw-box"><canvas id="hwGuide"></canvas><canvas id="hwInk" aria-label="Writing space"></canvas></div>' +
      '<div class="row center hw-tools"><button class="btn small" data-act="hwTrace">Show a dotted word to trace</button><button class="btn small" data-act="hwClear">Clear</button><button class="btn small gold" data-act="hwDone" disabled>I\'ve written it</button></div></div>';
  }
  function initPad(word) {
    var box = document.querySelector('.hw-box'); if (!box) return;
    var g = document.getElementById('hwGuide'), k = document.getElementById('hwInk'), dpr = window.devicePixelRatio || 1;
    var w = box.clientWidth, h = box.clientHeight;
    [g, k].forEach(function (c) { c.width = Math.round(w * dpr); c.height = Math.round(h * dpr); c.style.width = w + 'px'; c.style.height = h + 'px'; c.getContext('2d').setTransform(dpr, 0, 0, dpr, 0, 0); });
    hw = { word: word, g: g, k: k, w: w, h: h, trace: false, strokes: 0, done: false };
    drawGuide();
    var ctx = k.getContext('2d'), down = false, last = null;
    ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = '#2A1E3B'; ctx.fillStyle = '#2A1E3B'; ctx.lineWidth = Math.max(4, h / 34);
    function pos(e) { var r = k.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
    k.addEventListener('pointerdown', function (e) { down = true; last = pos(e); try { k.setPointerCapture(e.pointerId); } catch (x) { } ctx.beginPath(); ctx.arc(last[0], last[1], ctx.lineWidth / 2, 0, Math.PI * 2); ctx.fill(); e.preventDefault(); });
    k.addEventListener('pointermove', function (e) { if (!down) return; var p2 = pos(e); ctx.beginPath(); ctx.moveTo(last[0], last[1]); ctx.lineTo(p2[0], p2[1]); ctx.stroke(); last = p2; e.preventDefault(); });
    function up() { if (!down) return; down = false; hw.strokes++; var b = document.querySelector('[data-act="hwDone"]'); if (b && !hw.done) b.disabled = false; }
    k.addEventListener('pointerup', up); k.addEventListener('pointercancel', up);
  }
  /* School-style lines: top line, dotted middle line, baseline, faint tail line. The dotted word sits on the same lines. */
  function drawGuide() {
    var c = hw.g.getContext('2d'), w = hw.w, h = hw.h, F = h * 0.56;
    c.font = F + 'px Andika, Verdana, sans-serif';
    var tw = c.measureText(hw.word).width;
    if (tw > w * 0.9) { F = F * (w * 0.9) / tw; c.font = F + 'px Andika, Verdana, sans-serif'; }
    var base = h * 0.66, top = base - F * 0.74, mid = base - F * 0.52, tail = base + F * 0.24;
    c.clearRect(0, 0, w, h);
    function line(y, col, dash, lw) { c.beginPath(); c.setLineDash(dash || []); c.strokeStyle = col; c.lineWidth = lw || 2; c.moveTo(12, y); c.lineTo(w - 12, y); c.stroke(); }
    line(top, '#9FB0D4'); line(mid, '#9FB0D4', [8, 8]); line(base, '#EF5D60', [], 2.5); line(tail, '#C9D2E6', [3, 9]);
    c.setLineDash([]);
    if (hw.trace) { c.fillStyle = 'rgba(42,30,59,.16)'; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.fillText(hw.word, w / 2, base); }
  }

  /* ================= Results ================= */
  var moments = [];
  function finishSession() {
    var res = { mode: Q.mode, title: Q.title, right: Q.right, total: Q.qs.length, gold: Q.gold, xp: Q.xp, passed: null, extraGold: 0, treasure: null };
    var s = Q.unitId ? us(Q.unitId) : null;
    moments = [];
    if (Q.mode === 'try') { s.tried = true; res.extraGold = 5; }
    if (Q.mode === 'trial') {
      s.trials++; s.best = Math.max(s.best, Q.right);
      res.need = Math.ceil(Q.qs.length * C.trialPassMark / C.trialLength); res.passed = Q.right >= res.need;
      if (res.passed && !s.mastered) {
        s.mastered = true; s.tried = true; res.treasure = CT.units[Q.unitId].treasure; res.extraGold = 20;
        if (!S.dragon.hatched) moments.push('hatch');
        if (Q.right === Q.qs.length) award('perfect-' + Q.unitId, res.stickers = res.stickers || []);
        var r = regionOf(Q.unitId); if (guardianOpen(r) && !S.lanterns[r.id]) moments.push('guardianReady');
      } else if (res.passed) { res.extraGold = 8; if (Q.right === Q.qs.length) award('perfect-' + Q.unitId, res.stickers = res.stickers || []); }
    }
    if (Q.mode === 'stretch') {
      res.passed = Q.right >= C.stretchPassMark; res.need = C.stretchPassMark;
      if (res.passed) { res.extraGold = s.stretch ? 10 : 30; s.stretch = true; }
    }
    if (Q.mode === 'guardian') {
      res.passed = Q.right >= C.guardianPassMark; res.need = C.guardianPassMark;
      if (res.passed && !S.lanterns[Q.regionId]) { S.lanterns[Q.regionId] = U.today(); S.pendingRelight = Q.regionId; res.extraGold = 60; moments.push('lantern'); }
      else if (res.passed) res.extraGold = 15;
    }
    if (Q.mode === 'tricky') { res.extraGold = 5; res.twGood = Q.twGood; res.twMiss = Q.twMiss; }
    if (Q.mode === 'daily') {
      if (S.daily.last !== U.today()) { res.extraGold = 15; res.chest = true; S.daily.last = U.today(); S.daily.days.push(U.today()); if (S.daily.days.length > 120) S.daily.days = S.daily.days.slice(-120); }
    }
    S.gold += res.extraGold; res.gold += res.extraGold;
    var lvl0 = S.level; var bonusUps = addXP(res.passed ? 20 : 5); Q.ups += bonusUps;
    if (Q.ups > 0) moments.push('level');
    res.stickers = (res.stickers || []).concat(checkStickers());
    if (res.stickers.length) moments.push('sticker');
    var hadStage = res.hadStage = dragonStage();
    logSession({ mode: Q.mode, unit: Q.unitId || Q.regionId, right: Q.right, total: Q.qs.length });
    save();
    res.levelNow = S.level;
    res.grew = dragonStage() === 2 && Q.stage0 === 1;
    view = { name: 'results', res: res }; render();
  }
  function renderResults() {
    var res = view.res, r = region(Q.regionId) || region('spell');
    var head, sub, cls = '';
    if (res.mode === 'tricky') { head = 'Word Well practice done!'; sub = 'You spelt ' + res.right + ' of ' + res.total + ' words right first time. ' + (res.right ? 'That\'s ' + res.right + ' gem' + (res.right > 1 ? 's' : '') + ' in the well!' : ''); cls = res.right === res.total ? 'win' : ''; }
    else if (res.mode === 'try') { head = 'Practice complete!'; sub = 'You got ' + res.right + ' of ' + res.total + ' first time. The trial is now open.'; }
    else if (res.mode === 'daily') { head = res.chest ? 'Daily quest complete!' : 'Quest complete!'; sub = res.chest ? 'You opened today\'s treasure chest.' : 'You\'ve already opened today\'s chest. Come back tomorrow for another!'; }
    else if (res.passed) { head = res.mode === 'guardian' ? 'Challenge passed!' : res.mode === 'stretch' ? 'Hero mode conquered!' : 'Trial passed!'; sub = 'You got ' + res.right + ' of ' + res.total + '.'; cls = 'win'; }
    else { head = 'So close!'; sub = 'You got ' + res.right + ' of ' + res.total + '. You need ' + res.need + ' to pass. Practise a little more, then try again. You keep all your gold!'; }
    var twList = res.mode === 'tricky' && res.twMiss.length ? '<div class="moment"><b>Words to keep practising</b><p class="tw-again">' + res.twMiss.map(function (w) { return '<span>' + w.html + '</span>'; }).join('') + '</p><p class="small">They\'ll come back tomorrow.</p></div>' : '';
    var treasure = (res.treasure ? '<div class="won-treasure"><span>' + res.treasure.emoji + '</span><p>You won the <b>' + res.treasure.name + '</b>!</p></div>' : '') + twList;
    app.innerHTML = '<main class="screen results-screen ' + cls + '" style="--region:' + r.color + '">' +
      '<section class="panel results"><h1>' + head + '</h1><p class="lead">' + sub + '</p>' + treasure +
      '<div class="loot"><div><span>🪙</span><b>+' + res.gold + '</b><small>gold</small></div><div><span>✨</span><b>+' + (res.xp + (res.passed ? 20 : 5)) + '</b><small>XP</small></div></div>' +
      '<div id="moment"></div>' +
      '<div class="row center"><button class="btn big" data-act="resultsBack">Back to ' + (res.mode === 'daily' ? 'the map' : res.mode === 'tricky' ? 'the Word Well' : r.name) + '</button>' +
      (res.mode === 'trial' && !res.passed ? '<button class="btn big primary" data-act="start" data-mode="try" data-id="' + Q.unitId + '">Practise again</button>' : '') +
      (res.mode === 'guardian' && !res.passed ? '<button class="btn big primary" data-act="guardian" data-id="' + Q.regionId + '">Try again</button>' : '') +
      '</div></section>' +
      '<aside class="buddy results-buddy"><div class="pair">' + pairHTML(res.passed || res.mode === 'try' || res.mode === 'daily' ? 'cheer' : 'happy') + '</div></aside></main>';
    if (cls === 'win' || res.chest) { A.sfx('level'); confetti(); }
    playMoments(res);
  }
  function playMoments(res) {
    var box = document.getElementById('moment'); if (!box || !moments.length) return;
    var m = moments.shift();
    if (m === 'level') {
      A.sfx('level');
      box.innerHTML = '<div class="moment level-up"><b>Level up!</b> You are now level ' + res.levelNow + '.' + (res.grew ? '<br>' + esc(dragonName()) + ' has grown wings! 🐉' : '') + '</div>';
      setTimeout(function () { playMoments(res); }, 1400);
    } else if (m === 'hatch') {
      S.dragon.hatched = true; checkStickers(); save(); A.sfx('hatch');
      box.innerHTML = '<div class="moment hatch"><div class="hatch-art">' + ART.dragon(dragonData(), 'pop') + '</div><b>Your egg hatched!</b><p>What will you call your dragon?</p>' +
        '<form id="dragonForm" class="row center"><input id="dragonName" maxlength="14" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="Dragon\'s name" required><button class="btn primary" type="submit">Name my dragon</button></form></div>';
      document.querySelector('.results-buddy').innerHTML = '';
      document.getElementById('dragonForm').addEventListener('submit', function (e) {
        e.preventDefault(); var v = document.getElementById('dragonName').value.trim(); if (!v) return;
        S.dragon.name = v; save();
        box.innerHTML = '<div class="moment hatch"><div class="hatch-art">' + ART.dragon(dragonData(), 'jump') + '</div><b>Hello, ' + esc(v) + '!</b><p>' + esc(v) + ' will grow as you level up.</p></div>';
        say('Hello, ' + v + '!');
        setTimeout(function () { playMoments(res); }, 1600);
      });
    } else if (m === 'lantern') {
      A.sfx('lantern'); confetti();
      var r = region(Q.regionId);
      box.innerHTML = '<div class="moment lantern-moment"><svg viewBox="-60 -60 120 120" class="big-lantern">' + ART.lantern(r.lanternColor, true, 0, 0, 1.5) + '</svg><b>The ' + r.name + ' lantern shines again!</b><p>' + r.guardian + ' bows to you, ' + heroName() + '. ' + esc(dragonName()) + ' has gained a new power! Go back to the map to see the storm clear.</p></div>';
      setTimeout(function () { playMoments(res); }, 1600);
    } else if (m === 'sticker') {
      A.sfx('coin');
      box.insertAdjacentHTML('beforeend', '<div class="moment sticker-moment"><b>New sticker' + (res.stickers.length > 1 ? 's' : '') + '!</b><div class="sticker-row">' + res.stickers.map(function (st) { return '<span class="sticker got"><span>' + st.emoji + '</span><small>' + st.name + '</small></span>'; }).join('') + '</div></div>');
      playMoments(res);
    } else if (m === 'guardianReady') {
      box.insertAdjacentHTML('beforeend', '<div class="moment">Every ' + regionOf(Q.unitId).words.unit + ' is mastered! ' + regionOf(Q.unitId).guardian + ' is waiting for you.</div>');
      playMoments(res);
    }
  }
  function confetti() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var wrap = document.createElement('div'); wrap.className = 'confetti';
    var cols = ['#FFC145', '#EF5D60', '#2BA79A', '#8B6FD6', '#9BD7FF'];
    for (var i = 0; i < 40; i++) {
      var p = document.createElement('i'); p.style.left = rnd(0, 100) + '%'; p.style.background = pick(cols);
      p.style.animationDelay = (Math.random() * 0.6) + 's'; p.style.animationDuration = (1.6 + Math.random()) + 's'; wrap.appendChild(p);
    }
    document.body.appendChild(wrap); setTimeout(function () { wrap.remove(); }, 3200);
  }

  /* ================= Shop ================= */
  function renderShop() {
    var tab = view.tab || 'hero';
    var groups = window.LQ_SHOP[tab].map(function (g) {
      return '<h2 class="shop-group">' + g.group + '</h2><ul class="shop-grid">' + g.items.map(function (it) {
        var owned = S.owned.indexOf(it.id) > -1, e = S.equip;
        var on = (it.kind === 'hat' && e.hat === it.val) || (it.kind === 'held' && e.held === it.val) || (it.kind === 'pattern' && e.pattern === it.val) ||
          (it.kind === 'cloak' && e.cloak === it.val) || (it.kind === 'dacc' && e.dacc.indexOf(it.val) > -1) || (it.kind === 'dskin' && e.dskin === it.val);
        var preview;
        if (it.kind === 'dacc' || it.kind === 'dskin') preview = ART.dragon({ color: S.dragon.color, stage: Math.max(1, dragonStage()), acc: it.kind === 'dacc' ? [it.val] : [], skin: it.kind === 'dskin' ? it.val : null, traits: [] });
        else { var o = {}; o[it.kind] = it.val; if (it.kind !== 'hat') o.hat = null; preview = ART.hero(Object.assign({}, S.hero, { held: null, pattern: null }, o)); }
        var btn = owned ? '<button class="btn small' + (on ? ' on' : '') + '" data-act="equip" data-id="' + it.id + '">' + (on ? 'Wearing ✓' : 'Wear') + '</button>'
          : '<button class="btn small primary" data-act="buy" data-id="' + it.id + '"' + (S.gold < it.price ? ' disabled' : '') + '>🪙 ' + it.price + '</button>';
        return '<li class="shop-item' + (owned ? ' owned' : '') + '"><div class="shop-art">' + preview + '</div><span>' + it.name + '</span>' + btn + '</li>';
      }).join('') + '</ul>';
    }).join('');
    app.innerHTML = '<main class="screen shop-screen">' + topbar('map') +
      '<section class="panel"><div class="shop-head"><div class="shop-hero">' + ART.hero(heroLook()) + ART.dragon(dragonData()) + '</div><div><h1>Pip\'s Trading Post</h1><p>Spend your gold on gear for you and ' + esc(dragonName()) + '. Tap "Wear" to put things on or take them off.</p></div></div>' +
      '<div class="tabs"><button class="btn' + (tab === 'hero' ? ' on' : '') + '" data-act="shopTab" data-tab="hero">🧝 For me</button><button class="btn' + (tab === 'dragon' ? ' on' : '') + '" data-act="shopTab" data-tab="dragon">🐉 For ' + esc(dragonName()) + '</button><button class="btn" data-act="home">🏠 Decorate my house</button></div>' +
      (tab === 'dragon' && !S.dragon.hatched ? '<p class="small">Dragon gear will fit once your egg hatches, but you can buy it now.</p>' : '') +
      groups + '</section></main>';
  }
  function buy(id) {
    var it = SHOP.find(function (x) { return x.id === id; }); if (!it || S.gold < it.price || S.owned.indexOf(id) > -1) return;
    S.gold -= it.price; S.owned.push(id); equip(id, true); A.sfx('coin'); save(); renderShop(); toast('You bought: ' + it.name);
    stickerToasts(checkStickers()); save();
  }
  function equip(id, quiet) {
    var it = SHOP.find(function (x) { return x.id === id; }); if (!it) return;
    var e = S.equip;
    if (it.kind === 'hat') e.hat = e.hat === it.val ? null : it.val;
    if (it.kind === 'held') e.held = e.held === it.val ? null : it.val;
    if (it.kind === 'pattern') e.pattern = e.pattern === it.val ? null : it.val;
    if (it.kind === 'cloak') e.cloak = e.cloak === it.val ? null : it.val;
    if (it.kind === 'dskin') e.dskin = e.dskin === it.val ? null : it.val;
    if (it.kind === 'dacc') { var i = e.dacc.indexOf(it.val); if (i > -1) e.dacc.splice(i, 1); else e.dacc.push(it.val); }
    save(); if (!quiet) { var y = window.scrollY; renderShop(); window.scrollTo(0, y); }
  }

  /* ================= House ================= */
  function homeData(decorate) {
    return {
      items: S.home, decorate: decorate, lit: litCount(), heroName: S.hero.name,
      heroSvg: ART.hero(heroLook(), '', 'happy'), dragonSvg: ART.dragon(dragonData()), dragonPortrait: ART.dragon(Object.assign(dragonData(), { acc: [] })),
      treasures: Object.keys(CT.units).filter(function (id) { return us(id).mastered; }).map(function (id) { return CT.units[id].treasure.emoji; }),
      blanket: S.hero.cloak
    };
  }
  function renderHome() {
    var filled = HOME.filter(function (sl) { return S.home[sl.slot]; }).length;
    app.innerHTML = '<main class="screen home-screen">' + topbar('map') +
      '<section class="panel home-panel"><div class="home-head"><div><h1>Your house in Hearthvale</h1><p>Tap a <b>+</b> or anything in the room to decorate it.</p></div>' +
      '<div class="row wrap"><button class="btn" data-act="mirror">🪞 Change my look</button><button class="btn" data-act="shop">🛍️ Shop</button></div></div>' +
      '<div class="home-wrap">' + ART.home(homeData(true)) + '</div>' +
      '<div class="slot-row">' + HOME.map(function (sl) { return '<button class="btn small' + (S.home[sl.slot] ? ' on' : '') + '" data-act="slot" data-slot="' + sl.slot + '">' + sl.name + '</button>'; }).join('') + '</div>' +
      '<p class="small center">' + filled + ' of ' + HOME.length + ' spots decorated</p></section></main>';
    app.querySelectorAll('.hotspot').forEach(function (h) { h.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openSlot(h.getAttribute('data-slot')); } }); });
  }
  function openSlot(slot) {
    var sl = HOME.find(function (x) { return x.slot === slot; }); if (!sl) return;
    var H = homeData(false), cur = S.home[slot];
    var list = sl.items.map(function (it) {
      var owned = S.homeOwned.indexOf(it.id) > -1, using = cur === it.id;
      var btn = using ? '<button class="btn small on" disabled>In your house ✓</button>'
        : owned ? '<button class="btn small" data-act="homeUse" data-id="' + it.id + '">Put it here</button>'
          : '<button class="btn small primary" data-act="homeBuy" data-id="' + it.id + '"' + (S.gold < it.price ? ' disabled' : '') + '>🪙 ' + it.price + '</button>';
      return '<li class="home-opt' + (using ? ' using' : '') + '">' + ART.homePreview(slot, it.id, H) + '<span>' + it.name + '</span>' + btn + '</li>';
    }).join('');
    var canRemove = cur && slot !== 'wall' && slot !== 'bed';
    modal('<h2>' + sl.name + '</h2><p class="small">You have 🪙 ' + S.gold + '</p><ul class="home-opts">' + list + '</ul><div class="row center">' +
      (canRemove ? '<button class="btn small ghost" data-act="homeRemove" data-slot="' + slot + '">Take it away</button>' : '') + '<button class="btn small" data-act="close">Done</button></div>', 'wide');
  }
  function homeBuy(id) {
    var f = homeItem(id); if (!f || S.gold < f.item.price || S.homeOwned.indexOf(id) > -1) return;
    S.gold -= f.item.price; S.homeOwned.push(id); S.home[f.slot.slot] = id; A.sfx('coin'); save();
    closeModal(); renderHome(); toast('You bought: ' + f.item.name);
    stickerToasts(checkStickers()); save();
  }

  /* ================= Treasures ================= */
  function renderTreasures() {
    var html = CT.regions.filter(function (r) { return r.units.length; }).map(function (r) {
      return '<section class="treasure-region" style="--region:' + r.color + '"><h2>' + r.name + '</h2><ul class="treasure-grid">' + r.units.map(function (id) {
        var u = CT.units[id], got = us(id).mastered;
        return '<li class="treasure' + (got ? ' got' : '') + '"><span class="t-emoji">' + (got ? u.treasure.emoji : '❔') + '</span><span>' + (got ? u.treasure.name : 'Not found yet') + '</span>' + (got && us(id).stretch ? '<span class="t-medal">🏅</span>' : '') + (S.stickers['perfect-' + id] ? '<span class="t-perfect" title="Perfect score">💯</span>' : '') + '</li>';
      }).join('') + '</ul></section>';
    }).join('');
    var lanterns = '<div class="lantern-row">' + CT.regions.map(function (r) {
      return '<div><svg viewBox="-50 -50 100 100">' + ART.lantern(r.lanternColor, !!S.lanterns[r.id], 0, 0, 1) + '</svg><small>' + r.name + '</small></div>';
    }).join('') + '</div>';
    var pieces = S.writing || [], stars = pieces.reduce(function (a, w) { return a + (w.stars || 0); }, 0);
    var writing = '<section class="treasure-region" style="--region:#D9668B"><h2>Writing Studio</h2><p>' + (pieces.length ? '✍️ ' + pieces.length + ' piece' + (pieces.length > 1 ? 's' : '') + ' written, ⭐ ' + stars + ' stars from your grown-up' : 'Visit the Writing Studio in Inkwell Tower to start writing.') + '</p></section>';
    var mile = STICKERS.filter(function (st) { return !st.perfect; }), got = mile.filter(function (st) { return S.stickers[st.id]; }).length;
    var perfects = STICKERS.filter(function (st) { return st.perfect && S.stickers[st.id]; }).length;
    var book = '<section class="treasure-region" style="--region:#FFC145"><h2>Sticker book (' + got + ' of ' + mile.length + ')</h2><p class="small">Perfect scores so far: 💯 ' + perfects + '. Get every question right in a trial to add a 💯 to that treasure.</p><ul class="sticker-grid">' + mile.map(function (st) {
      var has = !!S.stickers[st.id];
      return '<li class="sticker' + (has ? ' got' : '') + '" title="' + esc(st.hint) + '"><span>' + (has ? st.emoji : '?') + '</span><small>' + (has ? st.name : st.hint) + '</small></li>';
    }).join('') + '</ul></section>';
    app.innerHTML = '<main class="screen treasures-screen">' + topbar('map') + '<section class="panel"><h1>Treasure chest</h1>' + lanterns + book + html + writing + '</section></main>';
  }

  /* ================= Parent corner ================= */
  var parentOK = false;
  function renderParent() {
    if (!parentOK) {
      app.innerHTML = '<main class="screen parent-screen">' + topbar('map') + '<section class="panel narrow"><h1>Parent corner</h1>' +
        '<p>' + (S.pin ? 'Enter your 4-digit parent PIN.' : 'Create a 4-digit parent PIN. It keeps this page for grown-ups.') + '</p>' +
        '<form id="pinForm" class="row"><input id="pin" type="password" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" autocomplete="off" required aria-label="PIN">' +
        '<button class="btn primary" type="submit">' + (S.pin ? 'Open' : 'Save PIN') + '</button></form><p class="err" id="pinErr" aria-live="polite"></p></section></main>';
      document.getElementById('pinForm').addEventListener('submit', function (e) {
        e.preventDefault(); var v = document.getElementById('pin').value;
        if (!/^\d{4}$/.test(v)) { document.getElementById('pinErr').textContent = 'Use exactly 4 digits.'; return; }
        var h = U.sha256('pin:' + v);
        if (!S.pin) { S.pin = h; save(); parentOK = true; renderParent(); }
        else if (S.pin === h) { parentOK = true; renderParent(); }
        else document.getElementById('pinErr').textContent = 'That PIN doesn\'t match.';
      });
      return;
    }
    var days = Math.ceil((new Date(C.naplanStart + 'T00:00:00') - new Date()) / 86400000);
    var week = S.log.filter(function (l) { return (new Date() - new Date(l.date + 'T12:00:00')) / 86400000 < 7; });
    var activeDays = {}; S.log.forEach(function (l) { activeDays[l.date] = 1; });
    var tables = CT.regions.filter(function (r) { return r.units.length; }).map(function (r) {
      return '<h3>' + r.name + ' (' + r.subject + '): ' + masteredCount(r) + '/' + r.units.length + ' mastered' + (S.lanterns[r.id] ? ', lantern lit ' + S.lanterns[r.id] : '') + '</h3>' +
        '<div class="table-wrap"><table><thead><tr><th>' + (r.words.unit === 'spell' ? 'Spell' : 'Skill') + '</th><th>Learnt</th><th>Practised</th><th>Best trial</th><th>Accuracy</th></tr></thead><tbody>' +
        r.units.map(function (id) {
          var s = us(id), acc = s.total ? Math.round(s.right / s.total * 100) + '% (' + s.total + ')' : '–';
          return '<tr class="' + (s.mastered ? 'ok' : '') + '"><td>' + CT.units[id].title + '</td><td>' + (s.learn ? '✓' : '') + '</td><td>' + (s.tried ? '✓' : '') + '</td><td>' + (s.trials ? s.best + '/' + (CT.units[id].fixedSets ? CT.units[id].def.passages[1].questions.length : C.trialLength) + (s.mastered ? ' ⭐' : '') : '–') + '</td><td>' + acc + '</td></tr>';
        }).join('') + '</tbody></table></div>';
    }).join('');
    var missed = Object.keys(S.missed).map(function (k) { return S.missed[k]; }).sort(function (a, b) { return b.total - a.total; });
    var words = missed.filter(function (m) { return /^sp-/.test(m.unit); }).slice(0, 20);
    var maths = missed.filter(function (m) { return /^nu-/.test(m.unit); }).slice(0, 9);
    var voiceOpts = A.voices().map(function (v) { return '<option value="' + esc(v.voiceURI) + '"' + (v.voiceURI === S.settings.voiceURI ? ' selected' : '') + '>' + esc(v.name) + ' (' + esc(v.lang) + ')</option>'; }).join('');
    app.innerHTML = '<main class="screen parent-screen">' + topbar('map') + '<section class="panel parent">' +
      '<h1>Parent corner</h1>' +
      '<div class="stat-row"><div><b>' + S.level + '</b><span>hero level</span></div><div><b>' + Object.keys(activeDays).length + '</b><span>days played</span></div><div><b>' + week.length + '</b><span>sessions this week</span></div><div><b>' + (days > 0 ? days : 0) + '</b><span>days to NAPLAN window</span></div><div><b>' + (S.handwriting || 0) + '</b><span>words handwritten</span></div></div>' +
      '<h2>Progress</h2>' + tables +
      '<h2>Words to practise</h2>' + (words.length ? '<p class="small">Missed words, most often first. The number shows how many times. The daily quest brings these back until she gets them right.</p><div class="word-cloud">' +
        words.map(function (m) { var label = m.item.indexOf(':') > -1 ? m.item.split(':')[0] : m.item; return '<span class="wc' + (m.n === 0 ? ' fixed' : '') + '">' + esc(label) + ' <small>×' + m.total + (m.n === 0 ? ' ✓' : '') + '</small></span>'; }).join('') + '</div>' : '<p class="small">No missed words yet.</p>') +
      '<h2>Maths slips</h2>' + (maths.length ? '<div class="word-cloud">' + maths.map(function (m) { return '<span class="wc">' + CT.units[m.unit].title + ' <small>×' + m.total + '</small></span>'; }).join('') + '</div>' : '<p class="small">No maths slips yet.</p>') +
      '<h2>School tricky words</h2>' + (function () {
        var c = twCounts(), learning = TW.words.filter(function (w) { var b = twBox(w.word); return b === 1 || b === 2; }).sort(function (a, b) { return (S.tricky[b.word].wrong || 0) - (S.tricky[a.word].wrong || 0); });
        var mastered = TW.words.filter(function (w) { return twBox(w.word) === 3; });
        return '<p class="small">' + c.mastered + ' mastered, ' + c.learning + ' learning, ' + c.fresh + ' not started yet, out of ' + TW.words.length + '. A word is mastered after it is spelt right first time on three different days. Edit the list in js/data/tricky.js.</p>' +
          (learning.length ? '<h3>Still learning (most mistakes first)</h3><div class="word-cloud">' + learning.map(function (w) { return '<span class="wc">' + esc(w.word) + ' <small>×' + (S.tricky[w.word].wrong || 0) + '</small></span>'; }).join('') + '</div>' : '') +
          (mastered.length ? '<h3>Mastered</h3><div class="word-cloud">' + mastered.map(function (w) { return '<span class="wc fixed">' + esc(w.word) + '</span>'; }).join('') + '</div>' : '');
      })() +
      '<h2>Writing pieces</h2>' + (S.writing.length ? '<p class="small">Read each piece with her, then give 1 to 3 stars. Each new star gives her 5 gold.</p><div class="table-wrap"><table><thead><tr><th>Date</th><th>Prompt</th><th>Self-check</th><th>Your stars</th></tr></thead><tbody>' +
        S.writing.map(function (w, i) { return { w: w, i: i }; }).reverse().map(function (o) {
          var w = o.w; return '<tr><td>' + w.date + '</td><td>' + esc(w.title) + ' <small>(' + (w.kind === 'narrative' ? 'story' : 'persuasive') + ')</small></td><td>' + w.ticks + '/' + w.total + '</td><td class="stars">' +
            [1, 2, 3].map(function (n) { return '<button class="star' + (w.stars >= n ? ' on' : '') + '" data-act="star" data-i="' + o.i + '" data-n="' + n + '" aria-label="' + n + ' stars">★</button>'; }).join('') + '</td></tr>';
        }).join('') + '</tbody></table></div>' : '<p class="small">No writing pieces yet. They appear here after she finishes one in the Writing Studio.</p>') +
      '<h2>Settings</h2><div class="settings">' +
      '<label class="toggle"><input type="checkbox" id="setAuto"' + (S.settings.autoRead ? ' checked' : '') + '> Read questions aloud automatically</label>' +
      '<label class="toggle"><input type="checkbox" id="setSound"' + (S.settings.sound ? ' checked' : '') + '> Sound effects</label>' +
      '<label class="toggle"><input type="checkbox" id="setHw"' + (S.settings.handwriting !== false ? ' checked' : '') + '> Handwriting pad after each correct Word Well word</label>' +
      '<label>Spelling dictation <select id="setSpell"><option value="auto"' + (S.settings.spellMode === 'auto' ? ' selected' : '') + '>Automatic (spoken if this device has a voice)</option><option value="listen"' + (S.settings.spellMode === 'listen' ? ' selected' : '') + '>Always spoken</option><option value="look"' + (S.settings.spellMode === 'look' ? ' selected' : '') + '>Look, cover, write (no sound)</option></select></label>' +
      '<label>Voice <select id="setVoice"><option value="">Default</option>' + voiceOpts + '</select></label>' +
      '<label>Speaking speed <input type="range" id="setRate" min="0.6" max="1.1" step="0.05" value="' + S.settings.rate + '"></label>' +
      '<p class="small">This device has ' + (A.canSpeak() ? A.voices().length + ' English voice(s).' : 'no voices detected yet. If "Test voice" is silent, choose Look, cover, write.') + '</p>' +
      '<button class="btn small" data-act="testVoice">Test voice</button></div>' +
      '<h2>Move progress to another device</h2><p class="small">Progress is saved in this browser only. To continue on the laptop or tablet, copy this code there and load it.</p>' +
      '<textarea id="saveCode" readonly rows="3"></textarea><div class="row"><button class="btn small" data-act="copySave">Copy save code</button></div>' +
      '<textarea id="loadCode" rows="3" placeholder="Paste a save code here"></textarea><div class="row"><button class="btn small" data-act="loadSave">Load save code</button></div>' +
      '<h2>Bonus gold</h2><p class="small">Reward real-world effort, like reading a book together or practising spelling on paper.</p><div class="row wrap"><button class="btn small" data-act="giftGold" data-n="20">+20 gold</button><button class="btn small" data-act="giftGold" data-n="50">+50 gold</button><button class="btn small" data-act="giftGold" data-n="100">+100 gold</button></div>' +
      '<h2>Other</h2><div class="row wrap"><button class="btn small" data-act="changePin">Change PIN</button><button class="btn small" data-act="lockSite">Lock site on this device</button><button class="btn small danger" data-act="reset">Reset all progress</button></div>' +
      '</section></main>';
    document.getElementById('saveCode').value = exportCode();
    function bind(id, ev, fn) { document.getElementById(id).addEventListener(ev, fn); }
    bind('setAuto', 'change', function (e) { S.settings.autoRead = e.target.checked; save(); });
    bind('setHw', 'change', function (e) { S.settings.handwriting = e.target.checked; save(); });
    bind('setSound', 'change', function (e) { S.settings.sound = e.target.checked; applySettings(); save(); });
    bind('setSpell', 'change', function (e) { S.settings.spellMode = e.target.value; save(); });
    bind('setVoice', 'change', function (e) { S.settings.voiceURI = e.target.value || null; applySettings(); save(); });
    bind('setRate', 'change', function (e) { S.settings.rate = +e.target.value; applySettings(); save(); });
  }
  function exportCode() { try { return btoa(unescape(encodeURIComponent(JSON.stringify(S)))); } catch (e) { return ''; } }
  function importCode(code) {
    try { var d = JSON.parse(decodeURIComponent(escape(atob(code.trim())))); if (!d || !d.v) throw 0; S = Object.assign(fresh(), d); save(); applySettings(); return true; } catch (e) { return false; }
  }

  /* ================= Word Well (school tricky words) ================= */
  var TW = CT.tricky, TW_GAP = { 1: 1, 2: 2, 3: 5 };
  function tw(word) { return S.tricky[word] || (S.tricky[word] = { box: 0, due: null, right: 0, wrong: 0 }); }
  function twBox(word) { return S.tricky[word] ? S.tricky[word].box : 0; }
  function addDays(n) { var d = new Date(); d.setDate(d.getDate() + n); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  /* Spaced practice: right first time moves a word up one box (once per day), a mistake sends it back to box 1.
     Box 1 comes back tomorrow, box 2 in two days, box 3 (mastered) in five days. */
  function twResult(word, ok) {
    var s = tw(word), t = U.today();
    if (ok) { s.right++; if (s.up !== t || s.box === 0) { s.box = Math.min(3, (s.box || 0) + 1); s.up = t; } }
    else { s.wrong++; s.box = 1; }
    s.due = addDays(TW_GAP[s.box]); s.last = t;
  }
  function twCounts() { var c = { fresh: 0, learning: 0, mastered: 0 }; TW.words.forEach(function (w) { var b = twBox(w.word); if (b === 0) c.fresh++; else if (b === 3) c.mastered++; else c.learning++; }); return c; }
  function twDue() { var t = U.today(); return TW.words.filter(function (w) { var s = S.tricky[w.word]; return s && s.box > 0 && s.due && s.due <= t; }).sort(function (a, b) { return twBox(a.word) - twBox(b.word); }); }
  function twTodayList() {
    var due = twDue().slice(0, 10), fresh = TW.words.filter(function (w) { return twBox(w.word) === 0; });
    return due.concat(fresh.slice(0, Math.max(0, Math.min(6, 10 - due.length))));
  }
  function wellSVG(frac, gems) {
    var water = ART.shade('#2BA79A', -0.5 + frac * 0.8), out = '<svg class="well-svg" viewBox="0 0 240 230" aria-hidden="true">';
    out += '<path d="M56 74 V150 M184 74 V150" stroke="' + ART.INK + '" stroke-width="12" stroke-linecap="round"/><path d="M56 74 V150 M184 74 V150" stroke="#B5793F" stroke-width="6" stroke-linecap="round"/>';
    out += '<path d="M28 80 L120 24 L212 80 Z" fill="#D9668B" stroke="' + ART.INK + '" stroke-width="4" stroke-linejoin="round"/><path d="M60 80 L120 44 L180 80" fill="none" stroke="#B55277" stroke-width="3"/>';
    out += '<path d="M120 80 V112" stroke="' + ART.INK + '" stroke-width="2.5"/><path d="M108 112 H132 L128 130 H112 Z" fill="#B5793F" stroke="' + ART.INK + '" stroke-width="3" stroke-linejoin="round"/>';
    if (frac > 0) out += '<ellipse cx="120" cy="150" rx="' + (70 + frac * 40) + '" ry="' + (20 + frac * 14) + '" fill="#5FE0D0" opacity="' + (0.15 + frac * 0.35).toFixed(2) + '" class="well-glow"/>';
    out += '<ellipse cx="120" cy="150" rx="82" ry="20" fill="#1C2541" stroke="' + ART.INK + '" stroke-width="4"/><ellipse cx="120" cy="151" rx="70" ry="14" fill="' + water + '"/>';
    for (var i = 0; i < Math.min(gems, 16); i++) out += ART.star(70 + (i * 37) % 100, 146 + (i % 3) * 4, 3.5, ['#FFE38A', '#FF9EBB', '#9BD7FF'][i % 3]);
    out += '<path d="M38 150 V202 Q120 226 202 202 V150 Q120 172 38 150 Z" fill="#9AA3B5" stroke="' + ART.INK + '" stroke-width="4" stroke-linejoin="round"/>';
    [[60, 170], [100, 178], [140, 178], [180, 170], [78, 194], [120, 200], [162, 194]].forEach(function (p) { out += '<rect x="' + (p[0] - 16) + '" y="' + (p[1] - 7) + '" width="32" height="14" rx="5" fill="#B8C0CF" stroke="' + ART.INK + '" stroke-width="2"/>'; });
    return out + '</svg>';
  }
  function renderTricky() {
    var c = twCounts(), total = TW.words.length, today = twTodayList(), frac = total ? c.mastered / total : 0;
    var groups = TW.groups.map(function (g) {
      var m = g.words.filter(function (w) { return twBox(w.word) === 3; }).length;
      return '<section class="tw-group"><div class="tw-group-head"><h3>' + g.name + '</h3><span class="small">' + m + ' of ' + g.words.length + ' mastered</span><span class="spacer"></span>' +
        '<button class="btn small" data-act="twLearn" data-g="' + g.id + '">👂 Hear the words</button><button class="btn small" data-act="twGroup" data-g="' + g.id + '">Practise these</button></div>' +
        '<div class="tw-chips">' + g.words.map(function (w) { return '<span class="tw-chip b' + twBox(w.word) + '">' + esc(w.word) + '</span>'; }).join('') + '</div></section>';
    }).join('');
    app.innerHTML = '<main class="screen tricky-screen">' + topbar('map') + '<section class="panel">' +
      '<div class="tw-head">' + wellSVG(frac, c.mastered) + '<div class="tw-intro"><h1>The Word Well</h1><p>Your school tricky words. Listen, spell the word, and drop a gem in the well. Words keep coming back until you know them by heart.</p>' +
      '<div class="tw-stats"><span class="tw-chip b0">New: ' + c.fresh + '</span><span class="tw-chip b1">Learning: ' + c.learning + '</span><span class="tw-chip b3">Mastered: ' + c.mastered + ' of ' + total + '</span></div>' +
      (today.length ? '<button class="btn big primary" data-act="twToday">✨ Today\'s words (' + today.length + ')</button>'
        : '<p class="lead">All done for today! Your review words come back tomorrow.</p><button class="btn big" data-act="twExtra">Extra practice</button>') +
      '</div></div>' +
      '<p class="small">Grey means new, gold means learning, and green means mastered. A word is mastered once you spell it right on three different days.</p>' + groups + '</section></main>';
  }
  function twLearn(gid) {
    var g = TW.groups.find(function (x) { return x.id === gid; }); if (!g) return;
    modal('<h2>' + g.name + '</h2><p class="small">Tap 🔊 to hear a word. The coloured letters are the tricky part to learn by heart.</p><div class="tw-learn">' + g.words.map(function (w) {
      return '<div class="example">' + speakBtn(w.word, 'Hear ' + w.word) + '<span class="ex-word">' + w.html + '</span>' + (w.tip ? '<span class="ex-tip">' + esc(w.tip) + '</span>' : '') + '</div>';
    }).join('') + '</div><div class="row center"><button class="btn" data-act="close">Close</button><button class="btn primary" data-act="twGroup" data-g="' + g.id + '">Practise these</button></div>', 'wide');
  }
  function twStart(list, title) {
    if (!list.length) { toast('No words to practise right now.'); return; }
    startSession('tricky', { words: list, title: title });
  }

  /* ================= Writing Studio ================= */
  var W = CT.writing, writeTimer = null, wDraft = null;
  function renderStudio() {
    var tab = view.tab || 'narrative';
    var list = W[tab].map(function (p) {
      var done = S.writing.filter(function (w) { return w.id === p.id; });
      var best = done.reduce(function (a, w) { return Math.max(a, w.stars || 0); }, 0);
      return '<li><button class="prompt-card" data-act="pickPrompt" data-kind="' + tab + '" data-id="' + p.id + '"><span class="pc-icon">' + p.icon + '</span><span class="pc-title">' + p.title + '</span>' +
        (done.length ? '<span class="pc-done">Written' + (done.length > 1 ? ' ' + done.length + ' times' : '') + ' ' + '⭐'.repeat(best) + '</span>' : '<span class="pc-new">New</span>') + '</button></li>';
    }).join('');
    app.innerHTML = '<main class="screen studio-screen" style="--region:#D9668B">' + topbar('back-tower') +
      '<section class="panel"><div class="studio-head"><span class="g-icon">🪶</span><div><h1>The Writing Studio</h1><p>Lady Quillfeather says: "Choose a writing task. Plan it, write it on paper, then check it. A grown-up will give you stars!"</p></div></div>' +
      '<div class="tabs" role="tablist"><button class="btn' + (tab === 'narrative' ? ' on' : '') + '" data-act="studioTab" data-tab="narrative" role="tab">📖 Stories</button><button class="btn' + (tab === 'persuasive' ? ' on' : '') + '" data-act="studioTab" data-tab="persuasive" role="tab">📣 Persuasive</button></div>' +
      '<p class="small">' + (tab === 'narrative' ? 'A story entertains the reader. It has characters, a setting, a problem and an ending.' : 'Persuasive writing tries to convince the reader to agree with your opinion.') + '</p>' +
      '<ul class="prompt-grid">' + list + '</ul></section></main>';
  }
  function promptById(kind, id) { return W[kind].find(function (p) { return p.id === id; }); }
  function renderWrite() {
    if (!wDraft) return go('studio');
    var d = wDraft, p = promptById(d.kind, d.id), steps = ['prompt', 'plan', 'write', 'check'];
    var stepper = '<ol class="stepper">' + ['Read the task', 'Plan', 'Write', 'Check'].map(function (t, i) { return '<li class="' + (steps.indexOf(d.step) === i ? 'now' : steps.indexOf(d.step) > i ? 'done' : '') + '">' + t + '</li>'; }).join('') + '</ol>';
    var body = '';
    if (d.step === 'prompt') {
      body = '<div class="task-card"><span class="task-icon">' + p.icon + '</span><h2>' + p.title + '</h2><p class="task-text">' + speakBtn(p.text) + ' ' + p.text + '</p></div>' +
        '<p>' + (d.kind === 'narrative' ? 'Write a <b>story</b> for this task.' : 'Write a <b>persuasive</b> text. Decide what you think first!') + '</p>' +
        '<div class="row end"><button class="btn big primary" data-act="wStep" data-step="plan">Start planning</button></div>';
    } else if (d.step === 'plan') {
      body = '<p>Jot down a few words for each part. Short notes are fine! You can also plan on paper.</p><div class="planner">' +
        W.planners[d.kind].map(function (b, i) { return '<label class="plan-box"><b>' + b[0] + '</b><span>' + b[1] + '</span><textarea data-plan="' + i + '" rows="2">' + esc(d.plan[i] || '') + '</textarea></label>'; }).join('') + '</div>' +
        '<div class="row end"><button class="btn ghost" data-act="wStep" data-step="prompt">Back</button><button class="btn big primary" data-act="wStep" data-step="write">Ready to write</button></div>';
    } else if (d.step === 'write') {
      var planNotes = W.planners[d.kind].map(function (b, i) { return d.plan[i] ? '<li><b>' + b[0] + ':</b> ' + esc(d.plan[i]) + '</li>' : ''; }).join('');
      var fresh = d.left === d.total;
      body = '<div class="write-grid"><div class="timer-box"><div class="timer" id="timer">' + fmtTime(d.left) + '</div>' +
        (d.running ? '<button class="btn" data-act="wPause">⏸ Pause</button>'
          : (fresh ? '<div class="seg center">' + [10, 20, 30, 40].map(function (m) { return '<button class="btn small' + (d.total === m * 60 ? ' on' : '') + '" data-act="wMins" data-m="' + m + '">' + m + ' min</button>'; }).join('') + '</div>' : '') +
            '<button class="btn big primary" data-act="wStart">▶ ' + (fresh ? 'Start the timer' : 'Keep going') + '</button>') +
        '<p class="small">Write on paper with a pencil. Take your time and do your best.</p></div>' +
        '<div class="write-notes"><h3>' + p.icon + ' ' + p.title + '</h3><p>' + p.text + '</p>' + (planNotes ? '<h3>My plan</h3><ul>' + planNotes + '</ul>' : '') + '</div></div>' +
        '<div class="row end"><button class="btn ghost" data-act="wStep" data-step="plan">Back to plan</button><button class="btn big primary" data-act="wStep" data-step="check">I\'ve finished writing</button></div>';
    } else {
      body = '<p>Read your writing again. Tick each one you can honestly say yes to. If you can\'t tick one yet, go back and fix it!</p><ul class="checklist">' +
        W.checklists[d.kind].map(function (c, i) { return '<li><label><input type="checkbox" data-check="' + i + '"' + (d.ticks[i] ? ' checked' : '') + '> ' + c + '</label></li>'; }).join('') + '</ul>' +
        '<div class="row end"><button class="btn ghost" data-act="wStep" data-step="write">Back</button><button class="btn big primary" data-act="wFinish">Finish</button></div>';
    }
    app.innerHTML = '<main class="screen write-screen" style="--region:#D9668B">' + topbar('studio') + '<section class="panel write-panel">' + stepper + body + '</section></main>';
    app.querySelectorAll('[data-plan]').forEach(function (t) { t.addEventListener('input', function () { d.plan[+t.dataset.plan] = t.value; }); });
    app.querySelectorAll('[data-check]').forEach(function (c) { c.addEventListener('change', function () { d.ticks[+c.dataset.check] = c.checked; }); });
    if (d.step === 'prompt' && S.settings.autoRead && !d.readOnce) { d.readOnce = true; setTimeout(function () { say(p.text); }, 300); }
  }
  function fmtTime(sec) { return Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0'); }
  function tick() {
    var d = wDraft; if (!d || !d.running) return;
    d.left = Math.max(0, d.left - 1);
    var el = document.getElementById('timer'); if (el) el.textContent = fmtTime(d.left);
    if (d.left === 0) { clearInterval(writeTimer); d.running = false; A.sfx('level'); renderWrite(); toast('Time\'s up! Finish your sentence, then check your writing.'); }
  }

  /* ================= Actions ================= */
  var ACT = {
    draft: function (el) {
      var k = el.dataset.k, v = el.dataset.v; if (v === 'true') v = true; else if (v === 'false') v = false;
      if (view.name === 'mirror' && mirror) { mirror[k] = v; renderMirror(); } else { draft[k] = v; renderCreate(); }
    },
    mirrorSave: function () { ['skin', 'hair', 'hairStyle', 'eyes', 'freckles', 'glasses', 'tunic', 'cloak'].forEach(function (k) { S.hero[k] = mirror[k]; }); save(); toast('Looking great!'); go('home'); },
    home: function () { go('home'); },
    tricky: function () { go('tricky'); },
    hwTrace: function (el) { if (!hw) return; hw.trace = !hw.trace; drawGuide(); el.textContent = hw.trace ? 'Hide the dotted word' : 'Show a dotted word to trace'; },
    hwClear: function () { if (!hw) return; var c = hw.k.getContext('2d'); c.clearRect(0, 0, hw.w, hw.h); hw.strokes = 0; var b = document.querySelector('[data-act="hwDone"]'); if (b && !hw.done) b.disabled = true; },
    hwDone: function (el) {
      if (!hw || hw.done || !hw.strokes) return;
      hw.done = true; el.disabled = true; el.textContent = 'Beautiful writing! ✓';
      S.handwriting = (S.handwriting || 0) + 1; S.gold += 1; if (Q) Q.gold += 1; save();
      A.sfx('coin'); floatReward('+1 🪙', el); setPair('cheer');
      var t = document.getElementById('buddyTalk'); if (t) t.textContent = 'Lovely handwriting!';
    },
    twToday: function () { twStart(twTodayList(), 'Today\'s words'); },
    twExtra: function () { var pool = TW.words.filter(function (w) { return twBox(w.word) > 0; }); pool = shuffle(pool).sort(function (a, b) { return twBox(a.word) - twBox(b.word); }); twStart((pool.length ? pool : shuffle(TW.words)).slice(0, 10), 'Extra practice'); },
    twLearn: function (el) { twLearn(el.dataset.g); },
    twGroup: function (el) { var g = TW.groups.find(function (x) { return x.id === el.dataset.g; }); if (!g) return; closeModal(); twStart(shuffle(g.words).sort(function (a, b) { return (twBox(a.word) === 3) - (twBox(b.word) === 3); }).slice(0, 10), g.name); },
    mirror: function () { mirror = Object.assign({}, S.hero); go('mirror'); },
    slot: function (el) { openSlot(el.getAttribute('data-slot')); },
    homeBuy: function (el) { homeBuy(el.dataset.id); },
    homeUse: function (el) { var f = homeItem(el.dataset.id); if (!f) return; S.home[f.slot.slot] = f.item.id; save(); closeModal(); renderHome(); stickerToasts(checkStickers()); save(); },
    homeRemove: function (el) { S.home[el.dataset.slot] = null; save(); closeModal(); renderHome(); },
    shopTab: function (el) { go('shop', { tab: el.dataset.tab }); },
    giftGold: function (el) { var n = +el.dataset.n; S.gold += n; save(); toast('+' + n + ' gold for her'); renderParent(); },
    draftStep: function (el) { draft.step = +el.dataset.v; renderCreate(); },
    createDone: function () {
      S.hero = { name: draft.name, skin: draft.skin, hair: draft.hair, hairStyle: draft.hairStyle, cloak: draft.cloak, eyes: draft.eyes, tunic: draft.tunic, freckles: draft.freckles, glasses: draft.glasses };
      S.dragon = { color: draft.egg, hatched: false, name: '' }; save(); introPage = 0; render();
    },
    introNext: function () { introPage++; renderIntro(); },
    introDone: function () { S.introSeen = true; save(); go('map'); },
    say: function (el) { say(el.dataset.say); },
    region: function (el) {
      var r = region(el.dataset.id);
      if (r.comingSoon) { modal('<h2>' + r.name + '</h2><p>' + r.blurb + '</p><button class="btn primary" data-act="close">OK</button>'); say(r.blurb); return; }
      go('region', { id: r.id });
    },
    map: function () { go('map'); },
    'back-region': function () { var uid = view.id, r = regionOf(uid); go('region', { id: r.id }); setTimeout(function () { openUnit(uid); }, 0); },
    unit: function (el) {
      var id = el.dataset.id, r = regionOf(id), i = r.units.indexOf(id);
      if (!unitOpen(r, i)) { toast('Master the ' + r.words.unit + ' before this one first.'); return; }
      openUnit(id);
    },
    close: function () { closeModal(); },
    learn: function (el) { go('learn', { id: el.dataset.id }); },
    learnDone: function (el) { us(el.dataset.id).learn = true; save(); startSession('try', { unitId: el.dataset.id }); },
    start: function (el) { if (el.disabled) return; startSession(el.dataset.mode, { unitId: el.dataset.id }); },
    guardian: function (el) {
      var r = region(el.dataset.id);
      if (!guardianOpen(r)) { toast('Master every ' + r.words.unit + ' first.'); return; }
      var txt = CT.guardianLine(r);
      modal('<div class="guardian-intro"><span class="g-icon">' + r.guardianIcon + '</span><p>' + speakBtn(txt) + ' ' + txt + '</p><div class="row center"><button class="btn ghost" data-act="close">Not yet</button><button class="btn primary" data-act="guardianGo" data-id="' + r.id + '">I\'m ready!</button></div></div>');
      if (S.settings.autoRead) say(txt);
    },
    guardianGo: function (el) { startSession('guardian', { regionId: el.dataset.id }); },
    daily: function () { startSession('daily', {}); },
    choose: function (el) { if (el.disabled) return; submit(Q.qs[Q.i].options[+el.dataset.i], el); },
    dictate: function () { var q = Q.qs[Q.i]; A.speak(q.dictate, Math.max(0.7, S.settings.rate - 0.1)); },
    flash: function (el) {
      var q = Q.qs[Q.i], box = document.getElementById('flashWord'), inp = document.getElementById('ans');
      box.textContent = q.flash; el.disabled = true; clearTimeout(flashTimer);
      flashTimer = setTimeout(function () { box.textContent = ''; el.disabled = false; el.textContent = '👀 Look again'; if (inp) { inp.disabled = false; inp.placeholder = ''; inp.focus(); document.querySelector('#ansForm button').disabled = false; } }, 2500);
    },
    next: function () { nextQuestion(); },
    quit: function () {
      modal('<h2>Leave this quest?</h2><p>You keep the gold and XP you have earned so far.</p><div class="row center"><button class="btn" data-act="close">Keep going</button><button class="btn primary" data-act="quitYes">Leave</button></div>');
    },
    quitYes: function () { var rid = Q && Q.regionId, md = Q && Q.mode; Q = null; if (md === 'tricky') go('tricky'); else if (md === 'daily' || !rid) go('map'); else go('region', { id: rid }); },
    resultsBack: function () { var res = view.res; if (res.mode === 'tricky') go('tricky'); else if (res.mode === 'daily') go('map'); else go('region', { id: Q.regionId }); },
    shop: function () { go('shop'); },
    studio: function () { go('studio', { tab: view.tab || (wDraft && wDraft.kind) || 'narrative' }); },
    'back-tower': function () { go('region', { id: 'write' }); },
    studioTab: function (el) { go('studio', { tab: el.dataset.tab }); },
    pickPrompt: function (el) { wDraft = { kind: el.dataset.kind, id: el.dataset.id, step: 'prompt', plan: [], ticks: [], total: 20 * 60, left: 20 * 60, running: false }; go('write'); },
    wStep: function (el) { if (wDraft.running) { clearInterval(writeTimer); wDraft.running = false; } wDraft.step = el.dataset.step; renderWrite(); window.scrollTo(0, 0); },
    wMins: function (el) { wDraft.total = wDraft.left = +el.dataset.m * 60; renderWrite(); },
    wStart: function () { wDraft.running = true; clearInterval(writeTimer); writeTimer = setInterval(tick, 1000); renderWrite(); },
    wPause: function () { wDraft.running = false; clearInterval(writeTimer); renderWrite(); },
    wFinish: function () {
      var d = wDraft, p = promptById(d.kind, d.id), n = W.checklists[d.kind].length, ticks = d.ticks.filter(Boolean).length;
      var gold = 10 + ticks * 2;
      S.writing.push({ id: d.id, kind: d.kind, title: p.title, date: U.today(), ticks: ticks, total: n, stars: 0, plan: d.plan.filter(Boolean).slice(0, 5) });
      S.gold += gold; var ups = addXP(30); logSession({ mode: 'writing', unit: d.id, right: ticks, total: n }); save();
      A.sfx('level'); confetti(); var kind = d.kind; wDraft = null; view.tab = kind; stickerToasts(checkStickers()); save();
      modal('<div class="guardian-intro"><span class="g-icon">🪶</span><h2>Wonderful writing!</h2><p>You earned <b>🪙 ' + gold + '</b> gold' + (ups ? ' and reached <b>level ' + S.level + '</b>' : '') + '.</p><p>Now show your writing to a grown-up. They can give you up to 3 stars, and each star is worth more gold!</p><button class="btn primary" data-act="studio">Back to the studio</button></div>');
    },
    star: function (el) {
      var w = S.writing[+el.dataset.i], n = +el.dataset.n; if (!w) return;
      var gain = Math.max(0, n - (w.stars || 0)) * 5; w.stars = n; S.gold += gain; save();
      checkStickers(); save(); renderParent(); if (gain) toast('+' + gain + ' gold for her');
    },
    buy: function (el) { buy(el.dataset.id); },
    equip: function (el) { equip(el.dataset.id); },
    treasures: function () { go('treasures'); },
    parent: function () { parentOK = false; go('parent'); },
    testVoice: function () { if (!A.speak('Hello! This is how I will read the spelling words. Rain. The rain made big puddles. Rain.')) toast('This browser has no speech.'); },
    copySave: function () { var t = document.getElementById('saveCode'); t.select(); try { navigator.clipboard.writeText(t.value).then(function () { toast('Save code copied'); }, function () { document.execCommand('copy'); toast('Save code copied'); }); } catch (e) { document.execCommand('copy'); toast('Save code copied'); } },
    loadSave: function () {
      var v = document.getElementById('loadCode').value; if (!v.trim()) return;
      modal('<h2>Replace progress on this device?</h2><p>The progress here will be replaced by the pasted save.</p><div class="row center"><button class="btn" data-act="close">Cancel</button><button class="btn danger" data-act="loadYes">Replace</button></div>');
      ACT._pending = v;
    },
    loadYes: function () { if (importCode(ACT._pending)) { toast('Progress loaded'); parentOK = true; go('parent'); } else { closeModal(); toast('That code didn\'t work. Copy it again.'); } },
    changePin: function () { S.pin = null; save(); parentOK = false; renderParent(); },
    lockSite: function () { try { localStorage.removeItem(UNLOCK_KEY); } catch (e) { } parentOK = false; render(); },
    reset: function () {
      modal('<h2>Reset all progress?</h2><p>This deletes the hero, dragon, gold and all progress on this device. Type <b>RESET</b> to confirm.</p><input id="resetTxt" autocomplete="off"><div class="row center"><button class="btn" data-act="close">Cancel</button><button class="btn danger" data-act="resetYes">Delete everything</button></div>');
    },
    resetYes: function () {
      if ((document.getElementById('resetTxt').value || '').trim() !== 'RESET') { toast('Type RESET to confirm'); return; }
      S = fresh(); save(); applySettings(); parentOK = false; closeModal(); draft.step = 1; render();
    }
  };
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-act]'); if (!el) return;
    if (el.closest('.modal-wrap') === null && document.querySelector('.modal-wrap') && !el.closest('.modal')) return;
    A.unlock();
    var f = ACT[el.dataset.act]; if (f) { if (el.tagName === 'BUTTON' && el.dataset.act !== 'choose') A.sfx('tap'); f(el, e); }
  });
  document.addEventListener('click', function (e) { if (e.target.classList && e.target.classList.contains('modal-wrap')) closeModal(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeModal(); });

  // Expose a tiny hook for automated testing (no effect on play)
  window.LQ_DEBUG = { current: function () { return Q && Q.qs[Q.i]; }, state: function () { return S; } };
  render();
})();
