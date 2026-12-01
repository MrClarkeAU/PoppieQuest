/* Read-aloud (browser speech) and small synthesised sound effects */
(function () {
  var A = {};
  var ctx = null, voices = [], chosen = null;
  A.settings = { sound: true, rate: 0.9, voiceURI: null };

  function hasAPI() { return 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window; }
  function loadVoices() {
    if (!hasAPI()) return;
    voices = window.speechSynthesis.getVoices().filter(function (v) { return /^en/i.test(v.lang); });
    pickVoice();
  }
  function pickVoice() {
    chosen = voices.find(function (v) { return v.voiceURI === A.settings.voiceURI; }) ||
      voices.find(function (v) { return /en[-_]AU/i.test(v.lang); }) ||
      voices.find(function (v) { return /en[-_]GB/i.test(v.lang); }) ||
      voices[0] || null;
  }
  if (hasAPI()) {
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }

  A.voices = function () { return voices; };
  A.canSpeak = function () { return hasAPI() && voices.length > 0; };
  /* Pre-recorded clips (made with tools/make-audio.mjs) are used when they exist. */
  var current = null;
  function norm(t) { return String(t || '').replace(/\s+/g, ' ').trim(); }
  function keyFor(t) { return window.LQU.sha256(norm(t)).slice(0, 16); }
  A.hasFile = function (text) { var m = window.LQ_AUDIO_FILES || {}; return !!m[keyFor(text)]; };
  A.speak = function (text, rate) {
    if (!text) return false;
    A.stop();
    if (A.hasFile(text)) {
      current = new Audio('audio/' + keyFor(text) + '.mp3');
      var p = current.play();
      if (p && p.catch) p.catch(function () { tts(text, rate); });
      return true;
    }
    return tts(text, rate);
  };
  function tts(text, rate) {
    if (!hasAPI() || !text) return false;
    window.speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(text);
    if (chosen) { u.voice = chosen; u.lang = chosen.lang; } else { u.lang = 'en-AU'; }
    u.rate = rate || A.settings.rate;
    window.speechSynthesis.speak(u);
    return true;
  };
  A.stop = function () { if (current) { try { current.pause(); } catch (e) { } current = null; } if (hasAPI()) window.speechSynthesis.cancel(); };
  A.canSpeakOrFiles = function () { return A.canSpeak() || Object.keys(window.LQ_AUDIO_FILES || {}).length > 0; };
  A.setVoice = function (uri) { A.settings.voiceURI = uri; pickVoice(); };

  function ac() {
    if (!ctx) {
      var C = window.AudioContext || window.webkitAudioContext;
      if (!C) return null;
      try { ctx = new C(); } catch (e) { return null; }
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  function tone(freq, start, dur, type, vol) {
    var c = ac(); if (!c) return;
    var o = c.createOscillator(), g = c.createGain();
    o.type = type || 'sine'; o.frequency.value = freq;
    var t = c.currentTime + start, v = vol || 0.14;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(v, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(c.destination);
    o.start(t); o.stop(t + dur + 0.05);
  }
  A.sfx = function (name) {
    if (!A.settings.sound) return;
    switch (name) {
      case 'correct': tone(659, 0, 0.18, 'triangle'); tone(988, 0.09, 0.3, 'triangle'); break;
      case 'wrong': tone(247, 0, 0.2, 'sine', 0.1); tone(208, 0.12, 0.3, 'sine', 0.09); break;
      case 'coin': tone(1319, 0, 0.08, 'square', 0.04); tone(1760, 0.06, 0.14, 'square', 0.04); break;
      case 'level': [523, 659, 784, 1047].forEach(function (f, i) { tone(f, i * 0.1, 0.32, 'triangle'); }); break;
      case 'lantern': [392, 523, 659, 784, 1047, 1319].forEach(function (f, i) { tone(f, i * 0.12, 0.7, 'sine', 0.09); }); break;
      case 'hatch': [330, 440, 554, 659, 880].forEach(function (f, i) { tone(f, i * 0.08, 0.25, 'triangle', 0.12); }); break;
      case 'tap': tone(880, 0, 0.05, 'sine', 0.04); break;
    }
  };
  A.unlock = ac;
  window.LQAudio = A;
})();
