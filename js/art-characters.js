/* Hero and dragon art. Every part is drawn as SVG so it can be mixed and matched.
   Moods: 'happy' (default), 'cheer' (right answer), 'oops' (wrong answer, kind face), 'think'. */
(function () {
  var ART = window.LQART, INK = ART.INK, shade = ART.shade;
  var uid = 0;
  function st(extra) { return ' stroke="' + INK + '" stroke-width="' + (extra || 3) + '" stroke-linejoin="round" stroke-linecap="round"'; }
  function star(x, y, r, fill) {
    var p = [];
    for (var i = 0; i < 10; i++) { var a = Math.PI / 5 * i - Math.PI / 2, rr = i % 2 ? r * 0.45 : r; p.push((x + rr * Math.cos(a)).toFixed(1) + ',' + (y + rr * Math.sin(a)).toFixed(1)); }
    return '<polygon points="' + p.join(' ') + '" fill="' + fill + '"/>';
  }
  ART.star = star;

  /* ================= HERO ================= */
  var HATS = {
    wizard: '<path d="M33 35 L63 -16 L87 35 Z" fill="#4B3F9E"' + st() + '/><ellipse cx="60" cy="34" rx="35" ry="7" fill="#4B3F9E"' + st() + '/>' + star(62, 10, 6, '#FFC145') + star(54, 24, 3, '#FFE38A'),
    crown: '<path d="M37 30 L39 6 L50 19 L60 2 L70 19 L81 6 L83 30 Z" fill="#FFC145"' + st() + '/><circle cx="60" cy="21" r="3.6" fill="#EF5D60"/><circle cx="45" cy="24" r="2.6" fill="#2BA79A"/><circle cx="75" cy="24" r="2.6" fill="#2BA79A"/>',
    flowers: [[36, 34, '#FF8FB1'], [46, 25, '#FFD25A'], [60, 21, '#FF8FB1'], [74, 25, '#9BD7FF'], [84, 34, '#FFD25A']].map(function (f) {
      return '<circle cx="' + f[0] + '" cy="' + f[1] + '" r="7" fill="' + f[2] + '"' + st(2.5) + '/><circle cx="' + f[0] + '" cy="' + f[1] + '" r="2.4" fill="#fff"/>';
    }).join(''),
    helmet: '<path d="M31 47 Q31 12 60 12 Q89 12 89 47 L82 47 Q82 22 60 22 Q38 22 38 47 Z" fill="#B8C4D6"' + st() + '/><path d="M60 12 L60 -2"' + st() + '/><path d="M60 -3 Q78 -2 72 12 Q66 4 60 6 Z" fill="#EF5D60"' + st(2.5) + '/>',
    star: star(84, 30, 9, '#FFC145').replace('/>', st(2.2) + '/>'),
    bandana: '<path d="M32 40 Q60 22 88 40 L88 46 Q60 32 32 46 Z" fill="#EF5D60"' + st() + '/><path d="M86 42 L100 36 L98 48 Z" fill="#EF5D60"' + st(2.5) + '/>',
    beanie: '<path d="M32 42 Q32 12 60 12 Q88 12 88 42 Z" fill="#2BA79A"' + st() + '/><rect x="30" y="36" width="60" height="10" rx="5" fill="#1F7F75"' + st(2.5) + '/><circle cx="60" cy="10" r="7" fill="#FFF4D6"' + st(2.5) + '/>',
    headphones: '<path d="M30 52 Q30 16 60 16 Q90 16 90 52" fill="none" stroke="' + INK + '" stroke-width="7"/><path d="M30 52 Q30 16 60 16 Q90 16 90 52" fill="none" stroke="#EF5D60" stroke-width="3"/><rect x="22" y="44" width="12" height="20" rx="5" fill="#EF5D60"' + st(2.5) + '/><rect x="86" y="44" width="12" height="20" rx="5" fill="#EF5D60"' + st(2.5) + '/>',
    bunny: '<ellipse cx="46" cy="6" rx="7" ry="20" fill="#fff"' + st(2.5) + '/><ellipse cx="46" cy="8" rx="3" ry="13" fill="#FFB3C7"/><ellipse cx="74" cy="6" rx="7" ry="20" fill="#fff"' + st(2.5) + '/><ellipse cx="74" cy="8" rx="3" ry="13" fill="#FFB3C7"/><path d="M33 30 Q60 18 87 30" fill="none" stroke="' + INK + '" stroke-width="5"/><path d="M33 30 Q60 18 87 30" fill="none" stroke="#FFB3C7" stroke-width="2.5"/>',
    pirate: '<path d="M26 36 Q60 4 94 36 Q60 26 26 36 Z" fill="#3A2E4F"' + st() + '/><path d="M40 28 Q60 20 80 28" fill="none" stroke="#FFC145" stroke-width="2.5"/><path d="M78 14 Q96 0 100 10 Q90 12 82 22 Z" fill="#EF5D60"' + st(2.2) + '/>',
    tiara: '<path d="M40 30 Q60 22 80 30 L76 20 L68 26 L60 12 L52 26 L44 20 Z" fill="#E9F0FF"' + st(2.4) + '/><circle cx="60" cy="20" r="3.4" fill="#C77DFF"/><circle cx="47" cy="25" r="2" fill="#5FE0D0"/><circle cx="73" cy="25" r="2" fill="#5FE0D0"/>'
  };
  ART.HATS = Object.keys(HATS);

  function hairBack(L) {
    var c = L.hair, s = st();
    switch (L.hairStyle) {
      case 'long': return '<path d="M31 52 Q27 18 60 18 Q93 18 89 52 L93 94 Q84 100 76 91 L78 60 L42 60 L44 91 Q36 100 27 94 Z" fill="' + c + '"' + s + '/>';
      case 'bun': return '<circle cx="60" cy="15" r="12" fill="' + c + '"' + s + '/>';
      case 'curly': return [[37, 34], [48, 23], [62, 19], [76, 23], [85, 34], [31, 50], [89, 50], [33, 64], [87, 64]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="11" fill="' + c + '"' + s + '/>'; }).join('');
      case 'pigtails': return '<ellipse cx="24" cy="60" rx="10" ry="16" transform="rotate(18 24 60)" fill="' + c + '"' + s + '/><ellipse cx="96" cy="60" rx="10" ry="16" transform="rotate(-18 96 60)" fill="' + c + '"' + s + '/><circle cx="31" cy="46" r="4" fill="#EF5D60"' + st(2) + '/><circle cx="89" cy="46" r="4" fill="#EF5D60"' + st(2) + '/>';
      case 'braid': return '<path d="M34 52 Q28 30 60 20 Q92 30 86 52 Z" fill="' + c + '"' + s + '/>' + [[33, 66], [30, 79], [28, 92]].map(function (p) { return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="7" ry="8" fill="' + c + '"' + s + '/>'; }).join('') + '<circle cx="28" cy="101" r="3.5" fill="#FFC145"' + st(2) + '/>';
      case 'puffs': return '<circle cx="31" cy="24" r="15" fill="' + c + '"' + s + '/><circle cx="89" cy="24" r="15" fill="' + c + '"' + s + '/>';
      case 'scarf': return '<path d="M27 56 Q24 12 60 12 Q96 12 93 56 L97 92 Q60 104 23 92 Z" fill="' + c + '"' + s + '/>';
      default: return '';
    }
  }
  function hairFront(L) {
    var c = L.hair;
    if (L.hairStyle === 'curly' || L.hairStyle === 'puffs') return [[41, 31], [53, 25], [67, 25], [79, 31]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="9.5" fill="' + c + '"/>'; }).join('');
    if (L.hairStyle === 'scarf') return '<path d="M32 52 Q31 20 60 20 Q89 20 88 52 Q86 30 60 30 Q34 30 32 52 Z" fill="' + c + '"' + st(2.5) + '/>';
    return '<path d="M33 49 Q33 21 60 21 Q87 21 87 49 Q80 37 67 35 Q62 41 52 38 Q40 38 33 49 Z" fill="' + c + '"' + st() + '/>';
  }
  function heroFace(L, mood) {
    var out = '', s = INK;
    // eyebrows
    if (mood === 'oops') out += '<path d="M44 43 L54 40" stroke="' + s + '" stroke-width="2.2" stroke-linecap="round"/><path d="M76 43 L66 40" stroke="' + s + '" stroke-width="2.2" stroke-linecap="round"/>';
    else out += '<path d="M45 42 Q49 39.5 54 40.5" fill="none" stroke="' + s + '" stroke-width="2" stroke-linecap="round" opacity=".75"/><path d="M75 42 Q71 39.5 66 40.5" fill="none" stroke="' + s + '" stroke-width="2" stroke-linecap="round" opacity=".75"/>';
    // eyes
    if (mood === 'cheer') {
      out += '<path d="M45 54 Q50 47 55 54" fill="none" stroke="' + s + '" stroke-width="3" stroke-linecap="round"/><path d="M65 54 Q70 47 75 54" fill="none" stroke="' + s + '" stroke-width="3" stroke-linecap="round"/>';
    } else {
      var dy = mood === 'think' ? -1.6 : 0, dx = mood === 'think' ? 1.2 : 0;
      [50, 70].forEach(function (x) {
        out += '<ellipse cx="' + x + '" cy="52" rx="4.4" ry="5.3" fill="' + (L.eyes || '#5A3825') + '"/><ellipse cx="' + (x + dx) + '" cy="' + (52.6 + dy) + '" rx="2.5" ry="3.1" fill="' + s + '"/><circle cx="' + (x + 1.6 + dx) + '" cy="' + (50.2 + dy) + '" r="1.3" fill="#fff"/>';
      });
    }
    if (L.freckles) [[41, 59], [44, 61.5], [38.5, 61.5], [79, 59], [76, 61.5], [81.5, 61.5]].forEach(function (p) { out += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="1" fill="#A0603A" opacity=".75"/>'; });
    out += '<circle cx="44" cy="60" r="4" fill="#FF7D95" opacity=".4"/><circle cx="76" cy="60" r="4" fill="#FF7D95" opacity=".4"/>';
    // mouth
    if (mood === 'cheer') out += '<path d="M52 60 Q60 73 68 60 Z" fill="#7A2E3B" stroke="' + s + '" stroke-width="2.4" stroke-linejoin="round"/><path d="M55.5 65.5 Q60 70 64.5 65.5 Q60 63.5 55.5 65.5 Z" fill="#FF8FA3"/>';
    else if (mood === 'oops') out += '<path d="M55 64 Q57.5 61.5 60 64 Q62.5 66.5 65 64" fill="none" stroke="' + s + '" stroke-width="2.4" stroke-linecap="round"/>';
    else if (mood === 'think') out += '<path d="M55 63.5 Q60 62 65 62.5" fill="none" stroke="' + s + '" stroke-width="2.4" stroke-linecap="round"/>';
    else out += '<path d="M54 61 Q60 67 66 61" stroke="' + s + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
    if (L.glasses) out += '<circle cx="50" cy="52" r="8" fill="#fff" fill-opacity=".15" stroke="' + s + '" stroke-width="2.4"/><circle cx="70" cy="52" r="8" fill="#fff" fill-opacity=".15" stroke="' + s + '" stroke-width="2.4"/><path d="M58 51.5 Q60 49.5 62 51.5" fill="none" stroke="' + s + '" stroke-width="2.2"/>';
    return out;
  }
  function held(item, hx, hy, lx, ly) {
    switch (item) {
      case 'wand': return '<path d="M' + hx + ' ' + hy + ' L' + (hx + 12) + ' ' + (hy - 24) + '" stroke="' + INK + '" stroke-width="6" stroke-linecap="round"/><path d="M' + hx + ' ' + hy + ' L' + (hx + 12) + ' ' + (hy - 24) + '" stroke="#8A5A3B" stroke-width="3" stroke-linecap="round"/>' + star(hx + 13, hy - 28, 8, '#FFC145').replace('/>', st(2) + '/>');
      case 'staff': return '<path d="M' + hx + ' ' + (hy + 28) + ' L' + hx + ' ' + (hy - 40) + '" stroke="' + INK + '" stroke-width="7" stroke-linecap="round"/><path d="M' + hx + ' ' + (hy + 28) + ' L' + hx + ' ' + (hy - 40) + '" stroke="#8A5A3B" stroke-width="3.5" stroke-linecap="round"/><circle cx="' + hx + '" cy="' + (hy - 46) + '" r="8" fill="#5FE0D0"' + st(2.5) + '/><circle cx="' + (hx - 2.5) + '" cy="' + (hy - 49) + '" r="2.4" fill="#fff"/>';
      case 'book': return '<rect x="' + (hx - 4) + '" y="' + (hy - 10) + '" width="20" height="16" rx="2" fill="#EF5D60"' + st(2.4) + '/><path d="M' + (hx + 6) + ' ' + (hy - 10) + ' L' + (hx + 6) + ' ' + (hy + 6) + '" stroke="' + INK + '" stroke-width="1.6"/>' + star(hx + 11, hy - 2, 3, '#FFC145');
      case 'lantern': return '<path d="M' + hx + ' ' + hy + ' L' + hx + ' ' + (hy + 6) + '" stroke="' + INK + '" stroke-width="2"/><g transform="translate(' + hx + ' ' + (hy + 18) + ') scale(.42)"><rect x="-13" y="-26" width="26" height="7" rx="2" fill="#3A2E4F"' + st(3) + '/><path d="M-12 -19 L12 -19 L15 18 L-15 18 Z" fill="#FFC145"' + st(4) + '/><path d="M0 -8 Q7 2 0 11 Q-7 2 0 -8 Z" fill="#FFF4C2"/><rect x="-17" y="18" width="34" height="7" rx="2" fill="#3A2E4F"' + st(3) + '/></g>';
      case 'bouquet': return '<path d="M' + hx + ' ' + hy + ' L' + (hx - 4) + ' ' + (hy - 14) + ' M' + hx + ' ' + hy + ' L' + (hx + 6) + ' ' + (hy - 16) + ' M' + hx + ' ' + hy + ' L' + hx + ' ' + (hy - 18) + '" stroke="#3F8A4A" stroke-width="2.4"/>' + [[-5, -17, '#FF8FB1'], [7, -19, '#FFD25A'], [0, -22, '#C77DFF']].map(function (f) { return '<circle cx="' + (hx + f[0]) + '" cy="' + (hy + f[1]) + '" r="5" fill="' + f[2] + '"' + st(2) + '/>'; }).join('');
      case 'shield': return '<path d="M' + (lx - 12) + ' ' + (ly - 14) + ' L' + (lx + 12) + ' ' + (ly - 14) + ' L' + (lx + 12) + ' ' + (ly + 2) + ' Q' + (lx + 12) + ' ' + (ly + 14) + ' ' + lx + ' ' + (ly + 18) + ' Q' + (lx - 12) + ' ' + (ly + 14) + ' ' + (lx - 12) + ' ' + (ly + 2) + ' Z" fill="#3C7DD9"' + st(2.6) + '/>' + star(lx, ly, 6, '#FFC145');
      default: return '';
    }
  }
  function cloakFill(L, id) {
    if (L.cloak === 'starry') return { fill: '#1F2B5C', extra: [[34, 110], [92, 104], [26, 128], [98, 126], [86, 82], [32, 86]].map(function (p) { return star(p[0], p[1], 3.4, '#FFE38A'); }).join(''), defs: '' };
    if (L.cloak === 'rainbow') return { fill: 'url(#rb' + id + ')', extra: '', defs: '<linearGradient id="rb' + id + '" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#EF5D60"/><stop offset=".2" stop-color="#F08A3C"/><stop offset=".4" stop-color="#FFD25A"/><stop offset=".6" stop-color="#66C27A"/><stop offset=".8" stop-color="#3C7DD9"/><stop offset="1" stop-color="#8B6FD6"/></linearGradient>' };
    return { fill: L.cloak, extra: '', defs: '' };
  }
  function tunicPattern(L) {
    if (L.pattern === 'stars') return star(50, 87, 3.2, '#FFC145') + star(70, 92, 3.2, '#FFC145') + star(56, 115, 3.2, '#FFC145') + star(72, 116, 3.2, '#FFC145');
    if (L.pattern === 'stripes') return [86, 94, 112, 120].map(function (y) { var w = (y - 74) * 6 / 50; return '<path d="M' + (44 - w + 1).toFixed(1) + ' ' + y + ' L' + (76 + w - 1).toFixed(1) + ' ' + y + '" stroke="' + shade(L.tunic, -0.25) + '" stroke-width="3.5"/>'; }).join('');
    return '';
  }

  ART.hero = function (look, cls, mood) {
    var L = Object.assign({ skin: '#F2C9A0', hair: '#5A3825', hairStyle: 'short', cloak: '#7B5CD6', tunic: '#F6E7C8', eyes: '#5A3825', freckles: false, glasses: false, hat: null, held: null, pattern: null }, look || {});
    mood = mood || 'happy';
    var id = ++uid, s = INK, sw = 3, cf = cloakFill(L, id);
    var up = mood === 'cheer', lh = up ? [29, 76] : [37, 104], rh = up ? [91, 76] : [83, 104];
    var tun = L.tunic, arm = function (from, to) {
      return '<path d="M' + from + ' L' + to.join(' ') + '" stroke="' + s + '" stroke-width="11" stroke-linecap="round"/><path d="M' + from + ' L' + to.join(' ') + '" stroke="' + tun + '" stroke-width="5.5" stroke-linecap="round"/>';
    };
    var cloakBase = L.cloak === 'starry' || L.cloak === 'rainbow' ? '#3A2E4F' : L.cloak;
    return '<svg class="hero-svg ' + (cls || '') + '" viewBox="0 -22 120 166" aria-hidden="true"><defs>' + cf.defs + '</defs>' +
      '<path d="M28 72 Q60 62 92 72 L104 134 Q60 142 16 134 Z" fill="' + cf.fill + '" stroke="' + s + '" stroke-width="' + sw + '" stroke-linejoin="round"/>' + cf.extra +
      '<path d="M30 74 Q60 65 90 74 L91 82 Q60 74 29 82 Z" fill="' + shade(cloakBase, -0.25) + '" opacity=".6"/>' +
      '<path d="M44 74 L76 74 L82 124 L38 124 Z" fill="' + tun + '" stroke="' + s + '" stroke-width="' + sw + '" stroke-linejoin="round"/>' + tunicPattern(L) +
      '<rect x="39" y="100" width="42" height="7" fill="#8A5A3B" stroke="' + s + '" stroke-width="2.5"/>' +
      '<rect x="56" y="99" width="8" height="9" rx="1" fill="#FFC145" stroke="' + s + '" stroke-width="2"/>' +
      '<rect x="43" y="122" width="14" height="14" rx="5" fill="#5B3A29" stroke="' + s + '" stroke-width="' + sw + '"/>' +
      '<rect x="63" y="122" width="14" height="14" rx="5" fill="#5B3A29" stroke="' + s + '" stroke-width="' + sw + '"/>' +
      hairBack(L) +
      arm('46 80', lh) + arm('74 80', rh) +
      (L.held === 'shield' ? '' : held(L.held, rh[0], rh[1], lh[0], lh[1])) +
      '<circle cx="' + lh[0] + '" cy="' + lh[1] + '" r="7" fill="' + L.skin + '" stroke="' + s + '" stroke-width="' + sw + '"/>' +
      '<circle cx="' + rh[0] + '" cy="' + rh[1] + '" r="7" fill="' + L.skin + '" stroke="' + s + '" stroke-width="' + sw + '"/>' +
      (L.held === 'shield' ? held('shield', rh[0], rh[1], lh[0] + 2, lh[1] + 4) : '') +
      '<circle cx="60" cy="73" r="5" fill="#FFC145" stroke="' + s + '" stroke-width="2.5"/>' +
      '<circle cx="60" cy="48" r="27" fill="' + L.skin + '" stroke="' + s + '" stroke-width="' + sw + '"/>' +
      hairFront(L) + heroFace(L, mood) +
      (L.hat && HATS[L.hat] ? HATS[L.hat] : '') +
      '</svg>';
  };

  /* ================= DRAGON ================= */
  function dragonAcc(acc) {
    var out = '';
    if (acc.indexOf('scarf') > -1) out += '<path d="M39 61 Q60 71 81 61 L81 69 Q60 79 39 69 Z" fill="#EF5D60"' + st(2.5) + '/><path d="M70 70 L77 88 L66 85 Z" fill="#EF5D60"' + st(2.5) + '/>';
    if (acc.indexOf('bowtie') > -1) out += '<path d="M60 66 L48 59 L48 73 Z M60 66 L72 59 L72 73 Z" fill="#3C7DD9"' + st(2.2) + '/><circle cx="60" cy="66" r="3.6" fill="#3C7DD9"' + st(2) + '/>';
    if (acc.indexOf('glasses') > -1) out += '<circle cx="51" cy="42" r="8.5" fill="none"' + st(2.5) + '/><circle cx="69" cy="42" r="8.5" fill="none"' + st(2.5) + '/><path d="M59.5 42 L60.5 42"' + st(2.5) + '/>';
    if (acc.indexOf('bow') > -1) out += '<path d="M74 26 L64 18 L64 32 Z M74 26 L84 18 L84 32 Z" fill="#FF8FB1"' + st(2.2) + '/><circle cx="74" cy="25" r="3.4" fill="#FF8FB1"' + st(2) + '/>';
    if (acc.indexOf('crown') > -1) out += '<path d="M51 26 L52 14 L56 20 L60 11 L64 20 L68 14 L69 26 Z" fill="#FFC145"' + st(2.4) + '/>';
    if (acc.indexOf('partyhat') > -1) out += '<path d="M51 27 L60 2 L69 27 Z" fill="#FF8FB1"' + st(2.4) + '/><circle cx="57" cy="18" r="1.8" fill="#FFE38A"/><circle cx="62" cy="11" r="1.8" fill="#5FE0D0"/><circle cx="63" cy="22" r="1.8" fill="#FFE38A"/><circle cx="60" cy="2" r="4" fill="#FFE38A"' + st(2) + '/>';
    if (acc.indexOf('wizard') > -1) out += '<path d="M48 28 L63 -2 L74 28 Z" fill="#4B3F9E"' + st(2.4) + '/><ellipse cx="61" cy="27" rx="16" ry="4" fill="#4B3F9E"' + st(2.2) + '/>' + star(63, 12, 4, '#FFC145');
    if (acc.indexOf('flower') > -1) out += '<circle cx="45" cy="28" r="5.5" fill="#FFD25A"' + st(2) + '/><circle cx="45" cy="28" r="2" fill="#fff"/>';
    return out;
  }
  function dragonFace(mood) {
    var s = INK, out = '';
    if (mood === 'cheer') {
      out += '<path d="M45 44 Q51 37 57 44" fill="none" stroke="' + s + '" stroke-width="3" stroke-linecap="round"/><path d="M63 44 Q69 37 75 44" fill="none" stroke="' + s + '" stroke-width="3" stroke-linecap="round"/>';
      out += '<path d="M52 55 Q60 66 68 55 Z" fill="#7A2E3B" stroke="' + s + '" stroke-width="2.2" stroke-linejoin="round"/>';
      out += star(90, 22, 5, '#FFE38A') + star(28, 18, 4, '#FFE38A');
    } else if (mood === 'oops') {
      [51, 69].forEach(function (x) { out += '<circle cx="' + x + '" cy="42" r="6.2" fill="#fff" stroke="' + s + '" stroke-width="2"/><circle cx="' + x + '" cy="44.5" r="3" fill="' + s + '"/>'; });
      out += '<circle cx="60" cy="58" r="2.6" fill="none" stroke="' + s + '" stroke-width="2.2"/>';
      out += '<path d="M83 26 Q86 32 83 35 Q80 32 83 26 Z" fill="#9BD7FF" stroke="' + s + '" stroke-width="1.6"/>';
    } else {
      out += '<circle cx="51" cy="42" r="6.2" fill="#fff" stroke="' + s + '" stroke-width="2"/><circle cx="52" cy="43" r="3.6" fill="' + s + '"/><circle cx="53.2" cy="41.6" r="1.2" fill="#fff"/>';
      out += '<circle cx="69" cy="42" r="6.2" fill="#fff" stroke="' + s + '" stroke-width="2"/><circle cx="68" cy="43" r="3.6" fill="' + s + '"/><circle cx="69.2" cy="41.6" r="1.2" fill="#fff"/>';
      out += '<path d="M53 57 Q60 62 67 57" stroke="' + s + '" stroke-width="2.4" fill="none" stroke-linecap="round"/>';
    }
    out += '<circle cx="56" cy="53" r="1.6" fill="' + s + '"/><circle cx="64" cy="53" r="1.6" fill="' + s + '"/>';
    out += '<circle cx="43" cy="51" r="3.5" fill="#FF7D95" opacity=".4"/><circle cx="77" cy="51" r="3.5" fill="#FF7D95" opacity=".4"/>';
    return out;
  }

  ART.dragon = function (d, cls, mood) {
    d = d || {};
    var c = d.color || '#4FB3A9', dark = shade(c, -0.22), light = shade(c, 0.5), s = INK;
    var stage = d.stage || 0, acc = d.acc || [], tr = d.traits || [];
    mood = mood || 'happy';
    var body;
    if (stage === 0) {
      body = '<g class="egg">' +
        '<ellipse cx="60" cy="68" rx="31" ry="39" fill="' + light + '" stroke="' + s + '" stroke-width="3"/>' +
        '<circle cx="47" cy="54" r="6" fill="' + c + '"/><circle cx="72" cy="72" r="8" fill="' + c + '"/><circle cx="54" cy="88" r="5" fill="' + c + '"/><circle cx="70" cy="46" r="4" fill="' + c + '"/>' +
        '<path d="M42 40 Q46 34 52 32" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/></g>';
    } else {
      var big = stage >= 2, adult = stage >= 3;
      var wingFill = tr.indexOf('write') > -1 ? '#F7A1BE' : dark;
      var wing = adult
        ? '<path d="M40 64 Q-2 14 2 74 Q14 66 18 82 Q26 70 34 84 Q38 76 44 80 Z" fill="' + wingFill + '"' + st() + '/><path d="M38 66 Q16 44 10 66" fill="none" stroke="' + s + '" stroke-width="1.6" opacity=".5"/>'
        : big
          ? '<path d="M40 66 Q4 26 8 76 Q20 70 24 84 Q30 74 42 80 Z" fill="' + wingFill + '"' + st() + '/>'
          : '<path d="M38 70 Q18 54 22 80 Q30 82 40 80 Z" fill="' + wingFill + '"' + st() + '/>';
      var tail = (adult || big)
        ? '<path d="M82 96 Q114 102 110 74" fill="none" stroke="' + s + '" stroke-width="13" stroke-linecap="round"/><path d="M82 96 Q114 102 110 74" fill="none" stroke="' + c + '" stroke-width="7" stroke-linecap="round"/><path d="M110 74 L101 64 L118 66 Z" fill="' + dark + '"' + st(2.5) + '/>'
        : '<path d="M82 92 Q104 96 100 78" fill="none" stroke="' + s + '" stroke-width="12" stroke-linecap="round"/><path d="M82 92 Q104 96 100 78" fill="none" stroke="' + c + '" stroke-width="6" stroke-linecap="round"/>';
      if (tr.indexOf('read') > -1) tail += '<path d="M110 64 Q118 54 114 46 Q106 54 110 64 Z" fill="#66C27A"' + st(2) + '/>';
      var hornCol = tr.indexOf('num') > -1 ? '#FFC145' : '#FFE3A3';
      var horns = adult
        ? '<path d="M45 33 L36 8 L54 27 Z" fill="' + hornCol + '"' + st(2.5) + '/><path d="M75 33 L84 8 L66 27 Z" fill="' + hornCol + '"' + st(2.5) + '/>'
        : '<path d="M45 33 L40 15 L54 28 Z" fill="' + hornCol + '"' + st(2.5) + '/><path d="M75 33 L80 15 L66 28 Z" fill="' + hornCol + '"' + st(2.5) + '/>';
      var spikes = adult ? '<path d="M54 25 L57 17 L60 24 L63 17 L66 25 Z" fill="' + dark + '"' + st(2) + '/>' : '';
      var cape = acc.indexOf('cape') > -1 ? '<path d="M42 62 L78 62 L94 112 Q60 120 26 112 Z" fill="#8B6FD6"' + st(2.5) + '/>' : '';
      var bodyRx = adult ? 30 : big ? 28 : 26, bodyRy = adult ? 27 : big ? 25 : 22, bodyCy = adult ? 85 : big ? 84 : 82;
      var spots = d.skin === 'sparkle' ? star(48, 82, 3.5, '#FFE38A') + star(72, 90, 3, '#FFE38A') + star(64, 76, 2.5, '#fff') + star(44, 40, 2.5, '#FFE38A') + star(74, 50, 2.2, '#fff') : '';
      body = tail + wing + '<g transform="translate(120 0) scale(-1 1)">' + wing + '</g>' + cape +
        ((big || adult) ? '<ellipse cx="48" cy="107" rx="8" ry="5" fill="' + dark + '"' + st(2.5) + '/><ellipse cx="72" cy="107" rx="8" ry="5" fill="' + dark + '"' + st(2.5) + '/>' : '') +
        '<ellipse cx="60" cy="' + bodyCy + '" rx="' + bodyRx + '" ry="' + bodyRy + '" fill="' + c + '"' + st() + '/>' +
        '<ellipse cx="60" cy="' + (bodyCy + 6) + '" rx="15" ry="13" fill="' + light + '"/>' +
        (adult ? '<path d="M50 84 Q60 87 70 84 M51 91 Q60 94 69 91" fill="none" stroke="' + dark + '" stroke-width="1.6" opacity=".6"/>' : '') +
        horns + spikes +
        '<ellipse cx="60" cy="45" rx="25" ry="21" fill="' + c + '"' + st() + '/>' + spots +
        dragonFace(mood) +
        (stage === 1 ? '<path d="M28 98 L36 89 L44 98 L52 89 L60 98 L68 89 L76 98 L84 89 L92 98 Q93 117 60 117 Q27 117 28 98 Z" fill="#FFF3D6"' + st() + '/>' : '') +
        dragonAcc(acc) +
        (tr.indexOf('spell') > -1 ? '<g class="twinkle">' + star(14, 34, 4.5, '#5FE0D0') + star(106, 38, 4, '#5FE0D0') + star(18, 98, 3.5, '#5FE0D0') + '</g>' : '');
    }
    return '<svg class="dragon-svg ' + (cls || '') + '" viewBox="0 0 120 120" aria-hidden="true">' + body + '</svg>';
  };

  /* Put a hero or dragon inside another SVG (e.g. the house) */
  ART.embed = function (svg, x, y, w, h) {
    return svg.replace(/^<svg class="[^"]*"/, '<svg x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"');
  };
})();
