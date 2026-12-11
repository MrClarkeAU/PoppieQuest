/* Builds the four regions and turns the data files into playable units */
(function () {
  var U = window.LQU, rnd = U.rnd, pick = U.pick, shuffle = U.shuffle;

  /* ---------- Spelling helpers ---------- */
  function parse(marked) {
    var parts = [];
    marked.replace(/\[([^\]]+)\]|([^\[]+)/g, function (all, hi, lo) { parts.push(hi ? { t: hi, h: true } : { t: lo, h: false }); });
    return { word: marked.replace(/[\[\]]/g, ''), parts: parts, segs: parts.filter(function (p) { return p.h; }).map(function (p) { return p.t; }) };
  }
  function hl(p) { return p.parts.map(function (x) { return x.h ? '<mark>' + x.t + '</mark>' : x.t; }).join(''); }
  function gapped(p) {
    var done = false;
    return p.parts.map(function (x) {
      if (x.h && !done) { done = true; return '<span class="gap">' + x.t.split('').map(function () { return '_'; }).join(' ') + '</span>'; }
      return x.t;
    }).join('');
  }
  function masked(p) {
    return p.parts.map(function (x) { return x.t.split('').map(function (ch) { return x.h ? '_' : ch; }).join(' '); }).join(' ');
  }
  function reWord(w) { return new RegExp('\\b' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'i'); }
  function blankIn(sentence, word, repl) {
    return sentence.replace(reWord(word), function (m) {
      if (repl === undefined) return '<span class="blank">______</span>';
      if (typeof repl === 'function') return repl(m);
      return repl;
    });
  }
  function capLike(src, w) { return src.charAt(0) === src.charAt(0).toUpperCase() && /[A-Za-z]/.test(src.charAt(0)) ? w.charAt(0).toUpperCase() + w.slice(1) : w; }

  function makeSpellingUnit(def) {
    var words = (def.words || []).map(function (w) {
      var p = parse(w[0]);
      return { p: p, word: p.word, sentence: w[1], wrong: [w[2], w[3]], extra: w[4] || {} };
    });
    var unit = { id: def.id, title: def.title, icon: def.icon, treasure: def.treasure, kind: 'spelling', def: def, words: words };

    function choicesFor(w) {
      if (def.gapMode === 'double') { var s = w.p.segs[0]; return [s, s.charAt(0)]; }
      return def.choices || null;
    }
    function explainFor(w) {
      var extra = w.extra.why || w.extra.tip || def.hint;
      return 'It\'s spelt <b class="spelt">' + hl(w.p) + '</b>. ' + extra;
    }
    function key(w) { return { unit: def.id, item: w.word }; }

    unit.question = function (w, type) {
      var ex = explainFor(w);
      if (type === 'gap' && !choicesFor(w)) type = 'pick';
      if (type === 'build' && !w.extra.base) type = 'pick';
      if (type === 'listen') {
        return {
          type: 'input', listen: true, prompt: 'Listen, then spell the word.',
          html: '<p class="sentence">' + blankIn(w.sentence, w.word) + '</p>',
          dictate: w.word + '. ' + w.sentence + ' ' + w.word + '.', say: w.word + '. ' + w.sentence + ' ' + w.word + '.',
          flash: w.word, answer: w.word,
          hint: 'Here\'s a clue: <span class="mask">' + masked(w.p) + '</span><br>' + def.hint, explain: ex, key: key(w)
        };
      }
      if (type === 'pick') {
        return {
          type: 'choice', prompt: 'Which word is spelt correctly?',
          html: '<p class="sentence">' + blankIn(w.sentence, w.word) + '</p>',
          say: 'Which word is spelt correctly? ' + w.sentence,
          options: shuffle([w.word].concat(w.wrong)), answer: w.word, hint: def.hint, explain: ex, key: key(w)
        };
      }
      if (type === 'fix') {
        var bad = pick(w.wrong);
        return {
          type: 'input', prompt: 'One word is spelt wrong. Write it correctly.',
          html: '<p class="sentence">' + blankIn(w.sentence, w.word, function (m) { return '<span class="wrong-word">' + capLike(m, bad) + '</span>'; }) + '</p>',
          say: 'One word is spelt wrong. Write it correctly. ' + w.sentence,
          answer: w.word, hint: 'The word with the wavy line is wrong. ' + def.hint, explain: ex, key: key(w)
        };
      }
      if (type === 'gap') {
        return {
          type: 'choice', prompt: 'Which letters fill the gap?',
          html: '<p class="sentence">' + blankIn(w.sentence, w.word, function (m) { return '<span class="gapped">' + capLike(m, gapped(w.p)) + '</span>'; }) + '</p>',
          say: 'Which letters fill the gap? ' + w.sentence,
          options: choicesFor(w).slice(), keepOrder: true, answer: w.p.segs[0], hint: def.hint, explain: ex, key: key(w)
        };
      }
      // build: add a suffix or make a plural
      var base = w.extra.base, suf = w.extra.suf;
      var prompt = def.type === 'plural' ? 'One ' + base + '. Lots of…?' : 'Add -' + suf + ' to "' + base + '".';
      return {
        type: 'input', prompt: prompt,
        html: '<div class="build"><span class="chip">' + base + '</span><span class="plus">+</span><span class="chip suf">' + suf + '</span><span class="plus">=</span><span class="chip q">?</span></div><p class="sentence">' + blankIn(w.sentence, w.word) + '</p>',
        say: (def.type === 'plural' ? 'One ' + base + '. Lots of what? ' : 'Add ' + suf + ' to ' + base + '. ') + w.sentence,
        answer: w.word, hint: def.hint, explain: ex, key: key(w)
      };
    };

    var hasGap = !!(def.choices || def.gapMode);
    var isBuild = def.type === 'suffix' || def.type === 'plural';
    var pools = {
      try: isBuild ? ['build', 'pick', 'build', 'listen', 'pick', 'build'] : hasGap ? ['gap', 'pick', 'listen', 'gap', 'pick', 'listen'] : ['pick', 'pick', 'listen', 'pick', 'listen', 'fix'],
      trial: isBuild ? ['build', 'listen', 'build', 'fix', 'listen', 'build', 'listen', 'fix'] : ['listen', 'listen', 'fix', 'listen', 'pick', 'fix', 'listen', hasGap ? 'gap' : 'listen']
    };

    if (def.type === 'homophone') {
      unit.items = def.items;
      unit.question = function (it) {
        var meanings = it[2].map(function (o) { return '<b>' + o + '</b>: ' + def.meanings[o.toLowerCase()]; }).join('<br>');
        var full = it[0].replace('___', it[1]);
        return {
          type: 'choice', prompt: 'Choose the right word.', html: '<p class="sentence">' + it[0].replace('___', '<span class="blank">______</span>') + '</p>',
          say: full, options: it[2].slice(), keepOrder: true, answer: it[1], hint: meanings,
          explain: '<b>' + it[1] + '</b> means ' + def.meanings[it[1].toLowerCase()] + '. "' + full + '"', key: { unit: def.id, item: it[1].toLowerCase() + ':' + it[0] }
        };
      };
      unit.buildSet = function (mode, n) { return shuffle(def.items).slice(0, n).map(unit.question); };
      unit.randomQuestion = function () { return unit.question(pick(def.items)); };
      unit.questionForItem = function (item) {
        var it = def.items.find(function (x) { return x[1].toLowerCase() + ':' + x[0] === item; });
        return it ? unit.question(it) : null;
      };
      unit.learnHTML = function () {
        return '<p>' + def.rule + '</p><div class="homo-grid">' + def.groups.map(function (g) {
          return '<div class="homo">' + g.map(function (w) { return '<div><b>' + w + '</b><span>' + def.meanings[w] + '</span></div>'; }).join('') + '</div>';
        }).join('') + '</div>';
      };
      unit.examples = [];
      return unit;
    }

    unit.buildSet = function (mode, n) {
      var pool = pools[mode === 'try' ? 'try' : 'trial'], picked = shuffle(words);
      while (picked.length < n) picked = picked.concat(shuffle(words));
      return shuffle(pool.slice(0, n).concat(pool).slice(0, n)).map(function (type, i) { return unit.question(picked[i], type); });
    };
    unit.randomQuestion = function (type) { return unit.question(pick(words), type || pick(isBuild ? ['build', 'listen', 'fix'] : ['listen', 'listen', 'fix'])); };
    unit.questionForItem = function (item) {
      var w = words.find(function (x) { return x.word === item; });
      return w ? unit.question(w, 'listen') : null;
    };
    unit.learnHTML = function () {
      return '<p class="rule">' + def.rule + '</p>';
    };
    unit.examples = words.slice(0, 6).map(function (w) { return { html: hl(w.p), say: w.word, tip: w.extra.tip || '' }; });
    if (def.id === 'sp-tricky') unit.examples = words.map(function (w) { return { html: hl(w.p), say: w.word, tip: w.extra.tip || '' }; });
    return unit;
  }

  function makeNumeracyUnit(def) {
    var unit = { id: def.id, title: def.title, icon: def.icon, treasure: def.treasure, kind: 'numeracy', def: def, stretch: true };
    function tag(q) { q.key = { unit: def.id, item: def.id }; return q; }
    unit.buildSet = function (mode, n) {
      var level = mode === 'try' ? 1 : mode === 'stretch' ? 3 : 2, out = [], seen = {}, guard = 0;
      while (out.length < n && guard++ < 200) {
        var q = def.gen(level);
        if (seen[q.prompt + '|' + q.answer] && guard < 150) continue;
        seen[q.prompt + '|' + q.answer] = 1; out.push(tag(q));
      }
      return out;
    };
    unit.randomQuestion = function () { return tag(def.gen(2)); };
    unit.questionForItem = function () { return tag(def.gen(2)); };
    unit.learnHTML = function () { return def.learn; };
    unit.examples = [];
    return unit;
  }

  /* ---------- Grammar and punctuation (fixed question bank) ---------- */
  function makeGrammarUnit(def) {
    var unit = { id: def.id, title: def.title, icon: def.icon, treasure: def.treasure, kind: 'grammar', def: def };
    function q(it) {
      var marks = it[3].every(function (o) { return o.length === 1; });
      return {
        type: 'choice', prompt: it[0], html: it[1] ? '<p class="sentence">' + it[1].replace('___', '<span class="blank">______</span>') + '</p>' : '',
        say: it[0] + (it[1] ? ' ' + it[1].replace('___', 'blank') : ''),
        options: marks ? it[3].slice() : shuffle(it[3]), keepOrder: marks, bigOptions: marks,
        answer: it[2], hint: hintFor(it), explain: it[4], key: { unit: def.id, item: it[0] + '|' + it[1] }
      };
    }
    function hintFor(it) { return U.stripTags(def.learn).split('. ')[0].replace(/\s+/g, ' ') + '.'; }
    unit.items = def.items;
    unit.buildSet = function (mode, n) { var pool = shuffle(def.items); while (pool.length < n) pool = pool.concat(shuffle(def.items)); return pool.slice(0, n).map(q); };
    unit.randomQuestion = function () { return q(pick(def.items)); };
    unit.questionForItem = function (item) { var it = def.items.find(function (x) { return x[0] + '|' + x[1] === item; }); return it ? q(it) : null; };
    unit.learnHTML = function () { return def.learn; };
    unit.examples = [];
    return unit;
  }

  /* ---------- Reading (passages with questions) ---------- */
  function makeReadingUnit(def) {
    var unit = { id: def.id, title: def.title, icon: def.icon, treasure: def.treasure, kind: 'reading', def: def, fixedSets: true };
    function q(p, it, pi, qi) {
      return {
        type: 'choice', prompt: it[0], html: '', say: it[0], options: shuffle(it[2]), answer: it[1], hint: it[3], explain: it[4],
        passage: { title: p.title, html: p.html, type: p.type, id: def.id + ':' + pi }, key: { unit: def.id, item: pi + ':' + qi }, longOptions: true
      };
    }
    unit.buildSet = function (mode) {
      var pi = mode === 'try' ? 0 : 1, p = def.passages[pi];
      return p.questions.map(function (it, qi) { return q(p, it, pi, qi); });
    };
    unit.randomQuestion = function () { var pi = rnd(0, def.passages.length - 1), p = def.passages[pi], qi = rnd(0, p.questions.length - 1); return q(p, p.questions[qi], pi, qi); };
    unit.questionForItem = function (item) { var a = item.split(':'), p = def.passages[+a[0]]; return p && p.questions[+a[1]] ? q(p, p.questions[+a[1]], +a[0], +a[1]) : null; };
    unit.learnHTML = function () { return def.learn; };
    unit.examples = [];
    return unit;
  }

  var units = {};
  var spellIds = window.LQ_SPELLING.map(function (d) { var u = makeSpellingUnit(d); units[u.id] = u; return u.id; });
  var numIds = window.LQ_NUMERACY.map(function (d) { var u = makeNumeracyUnit(d); units[u.id] = u; return u.id; });
  var readIds = window.LQ_READING.map(function (d) { var u = makeReadingUnit(d); units[u.id] = u; return u.id; });
  var gramIds = window.LQ_GRAMMAR.map(function (d) { var u = makeGrammarUnit(d); units[u.id] = u; return u.id; });

  var regions = [
    { id: 'spell', name: 'Spellbound Caves', subject: 'Spelling', color: '#2BA79A', lanternColor: '#5FE0D0',
      guardian: 'Wizard Thistlewick', guardianIcon: '🧙', units: spellIds, fastTrack: false,
      blurb: 'Deep in the caves, every spelling pattern is a magic spell. Learn them all, and Wizard Thistlewick will relight the sea-blue lantern.',
      words: { unit: 'spell', learn: 'Learn the spell', try: 'Practise the spell', trial: 'Take the spell trial' } },
    { id: 'num', name: 'Number Peaks', subject: 'Maths', color: '#8B6FD6', lanternColor: '#FFC145',
      guardian: 'Grumbold the Mountain Troll', guardianIcon: '🧌', units: numIds, fastTrack: true,
      blurb: 'Each mountain path has a number puzzle. Clear them all, and Grumbold the Mountain Troll will relight the golden lantern.',
      words: { unit: 'skill', learn: 'Learn the skill', try: 'Practise', trial: 'Take the trial' } },
    { id: 'read', name: 'Storywood', subject: 'Reading', color: '#4E9A52', lanternColor: '#9BE38F',
      guardian: 'Willowmere the Tree Spirit', guardianIcon: '🌳', units: readIds, fastTrack: false,
      blurb: 'The trees of Storywood whisper tales. Read their stories carefully, and Willowmere the Tree Spirit will relight the green lantern.',
      words: { unit: 'story path', learn: 'Learn the reading trick', try: 'Practise with a story', trial: 'Take the reading trial' } },
    { id: 'write', name: 'Inkwell Tower', subject: 'Writing and grammar', color: '#D9668B', lanternColor: '#FF9EBB',
      guardian: 'Lady Quillfeather', guardianIcon: '🪶', units: gramIds, fastTrack: false, studio: true,
      blurb: 'At the top of Inkwell Tower, Lady Quillfeather trains young writers. Master every punctuation and grammar skill, and she will relight the rose lantern. Visit the Writing Studio to practise writing on paper.',
      words: { unit: 'skill', learn: 'Learn the skill', try: 'Practise', trial: 'Take the trial' } }
  ];

  /* ---------- Word Well (school tricky words) ---------- */
  var tricky = { groups: [], words: [], byWord: {} };
  (window.LQ_TRICKY || []).forEach(function (g) {
    var grp = { id: g.id, name: g.name, words: [] };
    g.words.forEach(function (w) {
      var p = parse(w[0]);
      if (tricky.byWord[p.word]) return; // keep the first time a word appears
      var item = { word: p.word, p: p, sentence: w[1], tip: w[2] || '', group: g.id, html: hl(p) };
      item.dictate = p.word + '. ' + w[1] + ' ' + p.word + '.';
      tricky.byWord[p.word] = item; tricky.words.push(item); grp.words.push(item);
    });
    tricky.groups.push(grp);
  });
  tricky.question = function (item) {
    return {
      type: 'input', listen: true, tricky: true, prompt: 'Listen, then spell the word.',
      html: '<p class="sentence">' + blankIn(item.sentence, item.word) + '</p>',
      dictate: item.dictate, say: item.dictate, flash: item.word, answer: item.word, alts: [item.word.replace(/'/g, '’')],
      hint: item.tip, explain: 'It\'s spelt <b class="spelt">' + item.html + '</b>.' + (item.tip ? ' ' + item.tip : ''), item: item
    };
  };

  var intro = [
    'Long ago, four great lanterns lit up the land of Emberfall. Their light kept everyone safe and happy.',
    'One stormy night, a great wind blew all four lanterns out. Now the land is growing dark.',
    'The four guardians of Emberfall will only relight a lantern for a hero who proves their skill. That hero is you! And your dragon egg is ready to help.'
  ];
  function guardianLine(r) {
    var C = window.LQ_CONFIG;
    return r.guardian + ' says: "Show me what you have learnt. Get ' + C.guardianPassMark + ' of ' + C.guardianLength + ' right and I will relight the lantern."';
  }
  function passageText(p) { return p.title + '. ' + U.stripTags(p.html.replace(/<\/(p|li|h4)>/g, '. ')).replace(/\.\s*\./g, '.').replace(/\s+/g, ' ').trim(); }

  /* Every fixed sentence the game reads aloud. tools/make-audio.mjs records these with ElevenLabs. */
  function speakables() {
    var out = [];
    function add(t) { t = String(t || '').replace(/\s+/g, ' ').trim(); if (t && out.indexOf(t) < 0) out.push(t); }
    intro.forEach(add);
    regions.forEach(function (r) { add(r.blurb); if (r.units.length) add(guardianLine(r)); });
    ['narrative', 'persuasive'].forEach(function (k) { (window.LQ_WRITING[k] || []).forEach(function (p) { add(p.text); }); });
    Object.keys(units).forEach(function (id) {
      var u = units[id];
      add(U.stripTags(u.learnHTML()));
      u.examples.forEach(function (e) { add(e.say); });
      if (u.kind === 'spelling') {
        if (u.items) u.items.forEach(function (it) { add(it[0].replace('___', it[1])); });
        else u.words.forEach(function (w) { add(w.word + '. ' + w.sentence + ' ' + w.word + '.'); });
      }
      if (u.kind === 'reading') u.def.passages.forEach(function (p) { add(passageText(p)); });
    });
    tricky.words.forEach(function (w) { add(w.dictate); add(w.word); });
    return out;
  }

  window.LQ_CONTENT = { regions: regions, units: units, intro: intro, guardianLine: guardianLine, passageText: passageText, speakables: speakables, writing: window.LQ_WRITING, tricky: tricky, helpers: { parse: parse, hl: hl, blankIn: blankIn } };
})();
