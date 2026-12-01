/* The house in Hearthvale, drawn as one SVG room. Each slot's item is drawn by DRAW[id]. */
(function () {
  var ART = window.LQART, INK = ART.INK, shade = ART.shade;
  function st(w) { return ' stroke="' + INK + '" stroke-width="' + (w || 3) + '" stroke-linejoin="round" stroke-linecap="round"'; }
  function star(x, y, r, f) { return ART.star(x, y, r, f); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  var BOX = {
    bed: [30, 320, 320, 225], rug: [360, 495, 320, 85], dbed: [750, 460, 220, 105], shelf: [715, 100, 200, 165],
    lamp: [335, 360, 75, 190], plant: [625, 400, 90, 150], art: [75, 80, 200, 145], curtains: [345, 40, 310, 260], lights: [10, 8, 980, 56]
  };
  ART.HOME_BOX = BOX;

  function wall(id) {
    var o = '';
    if (id === 'wall-mint') { o = '<rect width="1000" height="424" fill="#D9F2E6"/>'; for (var x = 20; x < 1000; x += 70) o += '<rect x="' + x + '" y="0" width="32" height="424" fill="#C4E9D8"/>'; }
    else if (id === 'wall-lilac') { o = '<rect width="1000" height="424" fill="#ECE4FA"/>'; for (var i = 0; i < 40; i++) o += star(40 + (i % 10) * 100 + (Math.floor(i / 10) % 2) * 50, 50 + Math.floor(i / 10) * 95, 9, '#D3C4F2'); }
    else if (id === 'wall-sun') { o = '<rect width="1000" height="424" fill="#FFF4C2"/>'; for (var j = 0; j < 50; j++) o += '<circle cx="' + (30 + (j % 10) * 100 + (Math.floor(j / 10) % 2) * 50) + '" cy="' + (40 + Math.floor(j / 10) * 85) + '" r="10" fill="#FFE38A"/>'; }
    else if (id === 'wall-night') { o = '<rect width="1000" height="424" fill="#27315F"/>'; for (var k = 0; k < 60; k++) o += '<circle cx="' + ((k * 173) % 1000) + '" cy="' + ((k * 97) % 400 + 10) + '" r="' + (k % 3 ? 1.6 : 2.6) + '" fill="#fff" opacity=".85"/>'; o += '<circle cx="880" cy="80" r="30" fill="#FFF4C2"/><circle cx="895" cy="70" r="26" fill="#27315F"/>'; }
    else o = '<rect width="1000" height="424" fill="#FFF1D6"/>';
    return o + '<rect x="0" y="410" width="1000" height="16" fill="#E3C9A0"' + st(2) + '/>';
  }
  function floor() {
    var o = '<rect x="0" y="424" width="1000" height="176" fill="#D9A66C"/>';
    [468, 516, 564].forEach(function (y, r) { o += '<path d="M0 ' + y + ' H1000" stroke="#B9864F" stroke-width="2"/>'; for (var x = (r % 2) * 90 + 40; x < 1000; x += 180) o += '<path d="M' + x + ' ' + (y - 46) + ' V' + y + '" stroke="#B9864F" stroke-width="2"/>'; });
    return o;
  }
  function windowView(lit) {
    var sky = lit >= 4 ? '#8FD0FF' : ['#5E6684', '#7B8BAE', '#8FA9D0', '#9DC0E6'][lit], o = '';
    o += '<rect x="400" y="70" width="200" height="190" rx="10" fill="' + sky + '"' + st(5) + '/>';
    if (lit >= 4) o += '<circle cx="555" cy="112" r="20" fill="#FFE38A"/>' + ['#EF5D60', '#FFD25A', '#66C27A', '#3C7DD9'].map(function (c, i) { return '<path d="M' + (420 + i * 8) + ' 250 A' + (80 - i * 8) + ' 70 0 0 1 ' + (580 - i * 8) + ' 250" fill="none" stroke="' + c + '" stroke-width="7" opacity=".7"/>'; }).join('');
    else {
      var cc = lit < 2 ? '#3E4562' : '#C9CFE0';
      o += '<g fill="' + cc + '"><circle cx="440" cy="115" r="22"/><circle cx="470" cy="105" r="26"/><circle cx="500" cy="118" r="20"/><circle cx="545" cy="130" r="20"/><circle cx="570" cy="122" r="18"/></g>';
      if (lit === 0) for (var i = 0; i < 8; i++) o += '<path class="rain" d="M' + (420 + i * 22) + ' ' + (150 + (i % 3) * 18) + ' l-6 20" stroke="#B8CCF0" stroke-width="2.5" stroke-linecap="round"/>';
    }
    o += '<path d="M500 70 V260 M400 165 H600" stroke="' + INK + '" stroke-width="5"/><rect x="388" y="258" width="224" height="14" rx="4" fill="#E3C9A0"' + st(3) + '/>';
    return o;
  }

  var DRAW = {
    // curtains
    'cur-red': function () { return curtains('#E0565B', ''); },
    'cur-blue': function () { return curtains('#4C7FD6', ''); },
    'cur-starry': function () { return curtains('#2B3A67', 'stars'); },
    // lights
    'lights-warm': function () { return lights(['#FFD25A']); },
    'lights-rainbow': function () { return lights(['#EF5D60', '#FFD25A', '#66C27A', '#5C9DE0', '#C77DFF']); },
    // wall pictures
    'art-map': function () { return frame('#F4E2B8') + '<path d="M120 150 Q120 115 160 112 Q200 108 225 128 Q240 150 220 170 Q190 190 150 182 Q118 175 120 150 Z" fill="#7CC07A"' + st(2.5) + '/><circle cx="148" cy="135" r="6" fill="#8B6FD6"/><circle cx="200" cy="130" r="6" fill="#2BA79A"/><circle cx="150" cy="165" r="6" fill="#4E9A52"/><circle cx="200" cy="165" r="6" fill="#D9668B"/>'; },
    'art-rainbow': function () { return frame('#BFE3FF') + ['#EF5D60', '#F08A3C', '#FFD25A', '#66C27A', '#3C7DD9'].map(function (c, i) { return '<path d="M' + (110 + i * 9) + ' 195 A' + (65 - i * 9) + ' 70 0 0 1 ' + (240 - i * 9) + ' 195" fill="none" stroke="' + c + '" stroke-width="9"/>'; }).join(''); },
    'art-dragon': function (H) { return frame('#E6DDF7') + ART.embed(H.dragonPortrait, 120, 100, 110, 105); },
    'art-banner': function (H) {
      var o = '<path d="M90 112 H260 L248 135 L260 158 H90 L102 135 Z" fill="#EF5D60"' + st() + '/><text x="175" y="145" text-anchor="middle" class="home-banner">' + esc(H.heroName) + '</text>';
      for (var i = 0; i < 6; i++) o += '<path d="M' + (90 + i * 30) + ' 170 l15 28 l15 -28 Z" fill="' + ['#FFD25A', '#5FE0D0', '#C77DFF'][i % 3] + '"' + st(2) + '/>';
      return o + '<path d="M85 170 H275" stroke="' + INK + '" stroke-width="2"/>';
    },
    // shelf
    'shelf-books': function () {
      var o = plank(720, 175) + plank(720, 250), cols = ['#EF5D60', '#3C7DD9', '#FFD25A', '#66C27A', '#8B6FD6', '#F08A3C'];
      for (var i = 0; i < 9; i++) o += '<rect x="' + (735 + i * 18) + '" y="' + (128 + (i % 3) * 4) + '" width="15" height="' + (47 - (i % 3) * 4) + '" rx="2" fill="' + cols[i % 6] + '"' + st(2) + '/>';
      for (var j = 0; j < 7; j++) o += '<rect x="' + (740 + j * 22) + '" y="' + (205 + (j % 2) * 5) + '" width="18" height="' + (45 - (j % 2) * 5) + '" rx="2" fill="' + cols[(j + 3) % 6] + '"' + st(2) + '/>';
      return o;
    },
    'shelf-trophy': function (H) {
      var o = plank(720, 175) + plank(720, 250), t = H.treasures.slice(0, 12);
      if (!t.length) return o + '<text x="815" y="165" text-anchor="middle" class="home-small">Win treasures to fill me!</text>';
      t.forEach(function (e, i) { o += '<text x="' + (742 + (i % 6) * 29) + '" y="' + (i < 6 ? 168 : 243) + '" text-anchor="middle" font-size="26">' + e + '</text>'; });
      return o;
    },
    // beds
    'bed-basic': function (H) { return bedBase(H.blanket || '#7FB7E6'); },
    'bed-canopy': function (H) {
      return '<path d="M48 330 V520 M322 330 V520" stroke="' + INK + '" stroke-width="10"/><path d="M48 330 V520 M322 330 V520" stroke="#E9D8C4" stroke-width="5"/>' + bedBase(H.blanket || '#FF9EBB') +
        '<path d="M38 322 Q185 290 332 322 L332 345 Q185 315 38 345 Z" fill="#FF8FB1"' + st() + '/><path d="M42 345 Q60 400 52 450" fill="none" stroke="#FFB3C7" stroke-width="8" opacity=".8"/><path d="M328 345 Q310 400 318 450" fill="none" stroke="#FFB3C7" stroke-width="8" opacity=".8"/>';
    },
    'bed-castle': function (H) {
      var o = '<path d="M40 520 V360 H62 V344 H78 V360 H94 V344 H110 V360 H126 V344 H142 V360 H150 V430 H40 Z" fill="#8B6FD6"' + st() + '/>' +
        '<rect x="30" y="330" width="30" height="190" fill="#7559C7"' + st() + '/><path d="M24 332 L45 292 L66 332 Z" fill="#D9668B"' + st() + '/><path d="M45 292 V276 L60 282 L45 288" fill="#FFC145"' + st(2) + '/>';
      return o + bedBase(H.blanket || '#4B3F9E', true) + star(200, 440, 7, '#FFE38A') + star(260, 455, 6, '#FFE38A') + star(300, 430, 5, '#FFE38A');
    },
    // rugs
    'rug-round': function () { return '<ellipse cx="520" cy="538" rx="150" ry="36" fill="#5C9DE0"' + st() + '/><ellipse cx="520" cy="538" rx="105" ry="24" fill="#9BD7FF"/><ellipse cx="520" cy="538" rx="55" ry="12" fill="#5C9DE0"/>'; },
    'rug-rainbow': function () { return ['#8B6FD6', '#3C7DD9', '#66C27A', '#FFD25A', '#F08A3C', '#EF5D60'].map(function (c, i) { return '<ellipse cx="520" cy="538" rx="' + (155 - i * 24) + '" ry="' + (38 - i * 6) + '" fill="' + c + '"' + (i === 0 ? st() : '') + '/>'; }).join(''); },
    'rug-star': function () { return '<ellipse cx="520" cy="538" rx="155" ry="38" fill="#2B3A67"' + st() + '/><g transform="translate(520 538) scale(1 .3) translate(-520 -538)">' + star(520, 538, 85, '#FFD25A') + '</g>'; },
    // dragon beds
    'dbed-basket': function () { var o = '<ellipse cx="860" cy="525" rx="95" ry="32" fill="#B5793F"' + st() + '/><ellipse cx="860" cy="515" rx="80" ry="20" fill="#E9C9A0"/>'; for (var x = 780; x < 945; x += 18) o += '<path d="M' + x + ' 530 l9 20" stroke="#8A5A3B" stroke-width="2"/>'; return o; },
    'dbed-cushion': function () { return '<ellipse cx="860" cy="522" rx="98" ry="34" fill="#8B6FD6"' + st() + '/><ellipse cx="860" cy="512" rx="82" ry="22" fill="#A493E0"/><circle cx="860" cy="512" r="5" fill="#FFE38A"' + st(2) + '/>'; },
    'dbed-gold': function () {
      var o = '';
      for (var i = 0; i < 26; i++) { var x = 780 + (i * 37) % 160, y = 540 - Math.floor(i / 7) * 11 - ((i * 13) % 7); o += '<circle cx="' + x + '" cy="' + y + '" r="11" fill="#FFC145"' + st(2) + '/>'; }
      return o + '<path d="M820 510 l10 -14 l10 14 l-10 10 Z" fill="#EF5D60"' + st(2) + '/><path d="M900 515 l9 -12 l9 12 l-9 9 Z" fill="#5FE0D0"' + st(2) + '/>';
    },
    // lamps
    'lamp-lantern': function () { return '<rect x="360" y="530" width="30" height="10" rx="3" fill="#3A2E4F"' + st(2) + '/><path d="M375 530 V430 Q375 410 392 412" fill="none" stroke="' + INK + '" stroke-width="4"/>' + ART.lantern('#FFC145', true, 392, 440, 0.8); },
    'lamp-mushroom': function () { return '<circle cx="372" cy="470" r="60" fill="#FFE38A" opacity=".25"/><path d="M362 540 Q358 500 366 480 H380 Q388 500 384 540 Z" fill="#FFF4D6"' + st() + '/><path d="M330 482 Q372 420 414 482 Z" fill="#EF5D60"' + st() + '/><circle cx="355" cy="465" r="6" fill="#fff"/><circle cx="380" cy="452" r="5" fill="#fff"/><circle cx="396" cy="472" r="5" fill="#fff"/>'; },
    'lamp-star': function () { return '<circle cx="372" cy="410" r="55" fill="#FFE38A" opacity=".3"/><rect x="357" y="530" width="30" height="10" rx="3" fill="#3A2E4F"' + st(2) + '/><path d="M372 530 V432" stroke="' + INK + '" stroke-width="4"/>' + star(372, 410, 26, '#FFD25A').replace('/>', st(3) + '/>'); },
    // plants
    'plant-fern': function () { var o = ''; [[-40, -60], [-20, -80], [5, -88], [28, -75], [42, -55]].forEach(function (p) { o += '<path d="M670 470 Q' + (670 + p[0] / 2) + ' ' + (470 + p[1] / 2 - 10) + ' ' + (670 + p[0]) + ' ' + (470 + p[1]) + '" fill="none" stroke="#3F8A4A" stroke-width="7" stroke-linecap="round"/>'; }); return o + pot(); },
    'plant-cactus': function () { return '<path d="M658 470 V420 Q658 404 670 404 Q682 404 682 420 V470 Z" fill="#5DB067"' + st() + '/><path d="M658 445 H645 V428" fill="none" stroke="' + INK + '" stroke-width="11" stroke-linecap="round"/><path d="M658 445 H645 V428" fill="none" stroke="#5DB067" stroke-width="5" stroke-linecap="round"/><path d="M682 438 H695 V420" fill="none" stroke="' + INK + '" stroke-width="11" stroke-linecap="round"/><path d="M682 438 H695 V420" fill="none" stroke="#5DB067" stroke-width="5" stroke-linecap="round"/><circle cx="670" cy="402" r="5" fill="#FF8FB1"' + st(2) + '/>' + pot(); },
    'plant-sunflower': function () { var o = '<path d="M670 470 V410" stroke="#3F8A4A" stroke-width="6"/><path d="M670 445 Q650 430 645 440 Q655 452 670 448" fill="#5DB067"' + st(2) + '/>'; for (var i = 0; i < 12; i++) { var a = i * Math.PI / 6; o += '<ellipse cx="' + (670 + 18 * Math.cos(a)).toFixed(1) + '" cy="' + (408 + 18 * Math.sin(a)).toFixed(1) + '" rx="9" ry="5" transform="rotate(' + (i * 30) + ' ' + (670 + 18 * Math.cos(a)).toFixed(1) + ' ' + (408 + 18 * Math.sin(a)).toFixed(1) + ')" fill="#FFD25A"' + st(1.5) + '/>'; } return o + '<circle cx="670" cy="408" r="11" fill="#8A5A3B"' + st(2) + '/>' + pot(); }
  };
  function pot() { return '<path d="M645 470 H695 L688 540 H652 Z" fill="#D9773F"' + st() + '/><rect x="640" y="464" width="60" height="12" rx="3" fill="#E89260"' + st(2.5) + '/>'; }
  function plank(x, y) { return '<rect x="' + x + '" y="' + y + '" width="190" height="10" rx="3" fill="#B5793F"' + st(2.5) + '/>'; }
  function frame(inner) { return '<rect x="90" y="92" width="170" height="125" rx="6" fill="#B5793F"' + st() + '/><rect x="104" y="106" width="142" height="97" fill="' + inner + '"' + st(2) + '/>'; }
  function curtains(col, pattern) {
    var o = '<path d="M352 50 H648" stroke="' + INK + '" stroke-width="6" stroke-linecap="round"/><circle cx="350" cy="50" r="8" fill="#FFC145"' + st(2) + '/><circle cx="650" cy="50" r="8" fill="#FFC145"' + st(2) + '/>';
    o += '<path d="M358 52 Q400 170 372 292 L428 292 Q418 170 432 52 Z" fill="' + col + '"' + st() + '/><path d="M642 52 Q600 170 628 292 L572 292 Q582 170 568 52 Z" fill="' + col + '"' + st() + '/>';
    o += '<path d="M380 90 Q392 170 388 260 M620 90 Q608 170 612 260" fill="none" stroke="' + shade(col, -0.25) + '" stroke-width="3"/>';
    if (pattern === 'stars') [[385, 100], [395, 170], [388, 240], [612, 120], [605, 200], [615, 260]].forEach(function (p) { o += star(p[0], p[1], 6, '#FFE38A'); });
    return o;
  }
  function lights(cols) {
    var pts = [], o = '';
    for (var x = 20; x <= 980; x += 10) pts.push(x + ',' + (30 + 14 * Math.sin(Math.PI * ((x - 20) % 240) / 240)).toFixed(1));
    o += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="' + INK + '" stroke-width="2"/>';
    for (var i = 0, bx = 40; bx < 970; bx += 40, i++) {
      var by = 30 + 14 * Math.sin(Math.PI * ((bx - 20) % 240) / 240) + 8, c = cols[i % cols.length];
      o += '<g class="twinkle" style="animation-delay:' + ((i % 5) * 0.35) + 's"><circle cx="' + bx + '" cy="' + by.toFixed(1) + '" r="9" fill="' + c + '" opacity=".35"/><circle cx="' + bx + '" cy="' + by.toFixed(1) + '" r="5" fill="' + c + '"' + st(1.5) + '/></g>';
    }
    return o;
  }
  function bedBase(blanket, noHead) {
    return (noHead ? '' : '<rect x="40" y="350" width="32" height="170" rx="6" fill="#A8754A"' + st() + '/>') +
      '<rect x="60" y="440" width="270" height="70" rx="8" fill="#A8754A"' + st() + '/><rect x="62" y="414" width="266" height="40" rx="10" fill="#FFF8EC"' + st() + '/>' +
      '<ellipse cx="102" cy="414" rx="32" ry="16" fill="#fff"' + st(2.5) + '/><path d="M150 405 H322 Q332 405 332 418 V470 H150 Z" fill="' + blanket + '"' + st() + '/><path d="M150 425 H332" stroke="' + shade(blanket, 0.35) + '" stroke-width="5"/>' +
      '<rect x="66" y="508" width="14" height="22" fill="#8A5A3B"' + st(2) + '/><rect x="310" y="508" width="14" height="22" fill="#8A5A3B"' + st(2) + '/>';
  }
  function empty(slot) {
    var b = BOX[slot], cx = b[0] + b[2] / 2, cy = b[1] + b[3] / 2;
    if (slot === 'rug') { cx = 650; cy = 537; }
    if (slot === 'lights') { cx = 180; cy = 34; }
    return '<g class="slot-empty"><rect x="' + (b[0] + 4) + '" y="' + (b[1] + 4) + '" width="' + (b[2] - 8) + '" height="' + (b[3] - 8) + '" rx="16" fill="#fff" fill-opacity=".35" stroke="' + INK + '" stroke-width="3" stroke-dasharray="10 8"/><circle cx="' + cx + '" cy="' + cy + '" r="18" fill="#FFC145"' + st(2.5) + '/><path d="M' + (cx - 8) + ' ' + cy + ' H' + (cx + 8) + ' M' + cx + ' ' + (cy - 8) + ' V' + (cy + 8) + '" stroke="' + INK + '" stroke-width="3.5" stroke-linecap="round"/></g>';
  }

  /* H: { items: {slot: id}, heroSvg, dragonSvg, dragonPortrait, heroName, treasures, lit, decorate } */
  ART.home = function (H) {
    var it = H.items, o = '<svg class="home-svg" viewBox="0 0 1000 600" role="group" aria-label="Your house">';
    o += wall(it.wall || 'wall-cream') + floor() + windowView(H.lit || 0);
    ['curtains', 'lights', 'art', 'shelf', 'rug', 'bed', 'lamp', 'plant', 'dbed'].forEach(function (slot) {
      if (it[slot] && DRAW[it[slot]]) o += '<g class="slot-item">' + DRAW[it[slot]](H) + '</g>';
      else if (H.decorate) o += empty(slot);
    });
    o += ART.embed(H.heroSvg, 445, 356, 140, 194);
    o += it.dbed ? ART.embed(H.dragonSvg, 800, 400, 120, 120) : ART.embed(H.dragonSvg, 640 + 150, 445, 105, 105);
    if (H.decorate) Object.keys(BOX).forEach(function (slot) { var b = BOX[slot]; o += '<rect class="hotspot" data-act="slot" data-slot="' + slot + '" x="' + b[0] + '" y="' + b[1] + '" width="' + b[2] + '" height="' + b[3] + '" fill="transparent" role="button" tabindex="0" aria-label="Change ' + slot + '"/>'; });
    return o + '</svg>';
  };
  /* A small picture of one item for the decorate menu */
  ART.homePreview = function (slot, id, H) {
    var b = BOX[slot] || [0, 0, 1000, 424], pad = 12;
    var inner = slot === 'wall' ? wall(id) : (slot === 'curtains' ? windowView(H.lit || 0) : '') + (DRAW[id] ? DRAW[id](H) : '');
    var vb = slot === 'wall' ? '0 0 1000 424' : (b[0] - pad) + ' ' + (b[1] - pad) + ' ' + (b[2] + pad * 2) + ' ' + (b[3] + pad * 2);
    return '<svg class="home-preview" viewBox="' + vb + '" aria-hidden="true">' + (slot === 'wall' ? '' : '<rect x="-100" y="-100" width="1200" height="800" fill="#FFF8EC"/>') + inner + '</svg>';
  };
})();
