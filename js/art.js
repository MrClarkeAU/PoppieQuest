/* All game art is drawn as SVG here: hero, dragon, world map and maths visuals */
(function () {
  var ART = {};
  var INK = '#2A1E3B';

  function shade(hex, amt) {
    var c = hex.replace('#', '');
    if (c.length === 3) c = c.split('').map(function (x) { return x + x; }).join('');
    var r = parseInt(c.substr(0, 2), 16), g = parseInt(c.substr(2, 2), 16), b = parseInt(c.substr(4, 2), 16);
    var t = amt < 0 ? 0 : 255, p = Math.abs(amt);
    r = Math.round((t - r) * p + r); g = Math.round((t - g) * p + g); b = Math.round((t - b) * p + b);
    return '#' + [r, g, b].map(function (x) { return x.toString(16).padStart(2, '0'); }).join('');
  }
  ART.shade = shade;
  ART.INK = INK;

  /* Hero and dragon art live in art-characters.js */

  /* ---------- Lantern icon ---------- */
  ART.lantern = function (color, lit, x, y, scale) {
    var sc = scale || 1;
    var glass = lit ? color : '#56607A';
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + sc + ')" class="lantern' + (lit ? ' lit' : '') + '">' +
      (lit ? '<circle cx="0" cy="6" r="46" fill="url(#glow)" class="lantern-glow"/>' : '') +
      '<path d="M-6 -26 Q0 -34 6 -26" fill="none" stroke="' + INK + '" stroke-width="3"/>' +
      '<rect x="-13" y="-26" width="26" height="7" rx="2" fill="#3A2E4F" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<path d="M-12 -19 L12 -19 L15 18 L-15 18 Z" fill="' + glass + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' +
      (lit ? '<path d="M0 -8 Q7 2 0 11 Q-7 2 0 -8 Z" fill="#FFF4C2"/>' : '') +
      '<path d="M0 -19 L0 18" stroke="' + INK + '" stroke-width="2" opacity=".5"/>' +
      '<rect x="-17" y="18" width="34" height="7" rx="2" fill="#3A2E4F" stroke="' + INK + '" stroke-width="2.5"/>' +
      '</g>';
  };

  /* ---------- World map ---------- */
  ART.map = function (regions) {
    var byId = {}; regions.forEach(function (r) { byId[r.id] = r; });
    function label(x, y, text, w) {
      return '<g class="map-label"><rect x="' + (x - w / 2) + '" y="' + (y - 20) + '" width="' + w + '" height="38" rx="10" fill="#FFF4D6" stroke="' + INK + '" stroke-width="3"/>' +
        '<text x="' + x + '" y="' + (y + 7) + '" text-anchor="middle">' + text + '</text></g>';
    }
    function lock(x, y, r) {
      return r.comingSoon ? '<g><rect x="' + (x - 62) + '" y="' + (y + 22) + '" width="124" height="28" rx="14" fill="' + INK + '"/><text x="' + x + '" y="' + (y + 41) + '" text-anchor="middle" class="soon">Opens soon</text></g>' : '';
    }
    var waves = '';
    [[70, 70], [900, 90], [60, 560], [930, 590], [480, 25], [520, 625], [960, 330], [30, 330], [180, 620], [820, 20]].forEach(function (p) {
      waves += '<path d="M' + p[0] + ' ' + p[1] + ' q10 -8 20 0 t20 0" fill="none" stroke="#3B4F86" stroke-width="3" stroke-linecap="round"/>';
    });
    var island = 'M150 165 Q190 70 330 85 Q470 45 600 72 Q760 52 862 132 Q955 212 905 330 Q962 452 862 540 Q762 612 600 582 Q500 622 380 592 Q220 602 142 522 Q58 432 110 330 Q72 240 150 165 Z';

    var peaks = '<g>' +
      '<ellipse cx="285" cy="215" rx="165" ry="92" fill="#A493E0" opacity=".5"/>' +
      '<path d="M170 262 L232 150 L294 262 Z" fill="#8B6FD6" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M232 150 L250 182 L240 178 L232 188 L224 178 L214 182 Z" fill="#fff"/>' +
      '<path d="M250 262 L320 118 L392 262 Z" fill="#7559C7" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M320 118 L341 160 L330 154 L320 166 L310 154 L299 160 Z" fill="#fff"/>' +
      '<path d="M352 262 L388 196 L424 262 Z" fill="#9A84DE" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' +
      '<text x="196" y="130" class="float-glyph" fill="#FFC145">7</text><text x="380" y="150" class="float-glyph" fill="#FFC145">+</text><text x="280" y="96" class="float-glyph" fill="#FFC145">3</text>' +
      '</g>';
    var caves = '<g>' +
      '<ellipse cx="720" cy="215" rx="165" ry="92" fill="#58C9BC" opacity=".4"/>' +
      '<path d="M606 266 Q616 150 712 136 Q824 132 842 266 Z" fill="#3A4A6B" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M640 200 Q660 180 690 186" stroke="#56688F" stroke-width="5" fill="none" stroke-linecap="round"/>' +
      '<path d="M690 266 Q690 208 726 208 Q762 208 762 266 Z" fill="#1A1430" stroke="' + INK + '" stroke-width="3"/>' +
      '<ellipse cx="726" cy="252" rx="22" ry="11" fill="#5FE0D0" opacity=".55"/>' +
      '<text x="640" y="128" class="float-glyph" fill="#5FE0D0">ai</text><text x="800" y="120" class="float-glyph" fill="#5FE0D0">e</text><text x="850" y="200" class="float-glyph" fill="#5FE0D0">ck</text>' +
      '</g>';
    var trees = '';
    [[190, 445, 30], [235, 420, 36], [290, 440, 32], [340, 425, 28], [215, 490, 30], [270, 495, 34], [325, 480, 30], [375, 470, 24]].forEach(function (t) {
      trees += '<rect x="' + (t[0] - 5) + '" y="' + (t[1] + t[2] - 8) + '" width="10" height="18" fill="#7A4B2A" stroke="' + INK + '" stroke-width="2.5"/>' +
        '<circle cx="' + t[0] + '" cy="' + t[1] + '" r="' + t[2] + '" fill="#3F8A4A" stroke="' + INK + '" stroke-width="3"/>' +
        '<circle cx="' + (t[0] - t[2] / 3) + '" cy="' + (t[1] - t[2] / 3) + '" r="' + (t[2] / 4) + '" fill="#5DB067"/>';
    });
    var wood = '<g><ellipse cx="285" cy="465" rx="160" ry="92" fill="#2F6E3A" opacity=".35"/>' + trees + '</g>';
    var tower = '<g>' +
      '<ellipse cx="720" cy="465" rx="160" ry="92" fill="#F0A5BE" opacity=".45"/>' +
      '<rect x="690" y="392" width="60" height="128" fill="#E9D8C4" stroke="' + INK + '" stroke-width="3"/>' +
      '<path d="M680 396 L720 330 L760 396 Z" fill="#D9668B" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M720 330 L720 306" stroke="' + INK + '" stroke-width="3"/><path d="M720 306 L744 314 L720 322 Z" fill="#FFC145" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<path d="M710 450 Q720 436 730 450 L730 470 L710 470 Z" fill="#FFE08A" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<rect x="706" y="490" width="28" height="30" rx="12" fill="#7A4B2A" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<rect x="620" y="470" width="44" height="50" fill="#E9D8C4" stroke="' + INK + '" stroke-width="3"/><path d="M614 474 L642 440 L670 474 Z" fill="#B55277" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' +
      '</g>';
    var village = '<g>' +
      '<circle cx="500" cy="335" r="70" fill="#E8C987" opacity=".55"/>' +
      '<rect x="458" y="322" width="36" height="30" fill="#F6E7C8" stroke="' + INK + '" stroke-width="3"/><path d="M452 324 L476 300 L500 324 Z" fill="#EF5D60" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' +
      '<rect x="506" y="314" width="40" height="38" fill="#F6E7C8" stroke="' + INK + '" stroke-width="3"/><path d="M500 316 L526 288 L552 316 Z" fill="#3C7DD9" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' +
      '<rect x="520" y="332" width="12" height="20" fill="#7A4B2A"/><rect x="468" y="330" width="10" height="9" fill="#FFE08A" stroke="' + INK + '" stroke-width="2"/>' +
      '<text x="500" y="388" text-anchor="middle" class="village-name">Hearthvale</text>' +
      '</g>';
    var paths = '<g fill="none" stroke="#FFF1C9" stroke-width="7" stroke-linecap="round" stroke-dasharray="1 15">' +
      '<path d="M470 320 Q400 270 360 250"/><path d="M530 315 Q600 270 660 250"/><path d="M470 360 Q400 420 360 440"/><path d="M530 360 Q600 420 660 440"/></g>';

    function mix(a, b2, t) {
      var pa = [1, 3, 5].map(function (i) { return parseInt(a.substr(i, 2), 16); }), pb = [1, 3, 5].map(function (i) { return parseInt(b2.substr(i, 2), 16); });
      return '#' + pa.map(function (v, i) { return Math.round(v + (pb[i] - v) * t).toString(16).padStart(2, '0'); }).join('');
    }
    function cloud(x, y, sc, fill) {
      return '<g transform="translate(' + x + ' ' + y + ') scale(' + sc + ')"><circle cx="-26" cy="6" r="18" fill="' + fill + '"/><circle cx="0" cy="-4" r="24" fill="' + fill + '"/><circle cx="26" cy="6" r="18" fill="' + fill + '"/><rect x="-44" y="6" width="88" height="18" rx="9" fill="' + fill + '"/></g>';
    }
    function sparkles(cx, cy) {
      var pts = [[-120, -40], [110, -60], [-60, 50], [90, 40], [10, -80], [-140, 20]], out = '<ellipse cx="' + cx + '" cy="' + cy + '" rx="168" ry="94" fill="#FFE38A" opacity=".14"/>';
      pts.forEach(function (p, i) { out += '<g class="twinkle" style="animation-delay:' + (i * 0.4) + 's">' + (ART.star ? ART.star(cx + p[0], cy + p[1], 6, '#FFF4C2') : '') + '</g>'; });
      return out;
    }
    function weather(r, cx, cy, seed) {
      var b = r.lit && !r.relighting ? 1 : r.relighting ? 0.75 : 0.75 * (r.progress || 0);
      var out = { filter: '', over: '', glow: '' };
      if (r.lit) out.glow = sparkles(cx, cy);
      if (b >= 1) return out;
      if (!r.relighting) out.filter = 'url(#sat' + Math.min(3, Math.floor(b / 0.75 * 4)) + ')';
      var dark = b < 0.4, cloudCol = dark ? '#3B4160' : '#8A90A8', cOp = b < 0.75 ? 0.45 + 0.55 * (1 - b / 0.75) : 0.35;
      var o = '<ellipse cx="' + cx + '" cy="' + cy + '" rx="172" ry="98" fill="#0E1230" opacity="' + ((1 - b) * 0.55).toFixed(2) + '"/>';
      o += '<g class="drift" style="animation-delay:-' + seed + 's" opacity="' + cOp.toFixed(2) + '">' + cloud(cx - 60, cy - 92, 1, cloudCol) + cloud(cx + 55, cy - 104, 0.8, cloudCol) + '</g>';
      if (b < 0.45) {
        o += '<g class="rain" opacity=".75">';
        for (var i = 0; i < 11; i++) { var x = cx - 105 + i * 20 + (i % 2) * 6, y = cy - 70 + (i % 3) * 14; o += '<path d="M' + x + ' ' + y + ' l-6 22" stroke="#8FB0E6" stroke-width="2.5" stroke-linecap="round"/>'; }
        o += '</g>';
      }
      if (b < 0.2) o += '<path class="bolt" style="animation-delay:' + (seed * 1.7).toFixed(1) + 's" d="M' + (cx + 8) + ' ' + (cy - 78) + ' l-14 30 h12 l-10 28 l26 -36 h-12 l10 -22 z" fill="#FFE38A" stroke="' + INK + '" stroke-width="2"/>';
      out.over = '<g class="weather' + (r.relighting ? ' clearing' : '') + '">' + o + '</g>';
      return out;
    }
    var litCount = regions.filter(function (r) { return r.lit; }).length;
    function regionGroup(id, art, lx, ly, lw, lantX, lantY, cx, cy, seed) {
      var r = byId[id], w = weather(r, cx, cy, seed);
      return '<g class="region' + (r.comingSoon ? ' soon' : '') + '" data-act="region" data-id="' + id + '" role="button" tabindex="0" aria-label="' + r.name + (r.comingSoon ? ' (opens soon)' : '') + '">' +
        w.glow + '<g' + (w.filter ? ' filter="' + w.filter + '"' : '') + '>' + art + '</g>' + w.over + ART.lantern(r.lanternColor, r.lit, lantX, lantY, 1) + label(lx, ly, r.name, lw) + lock(lx, ly, r) + '</g>';
    }
    var tSea = litCount >= 4 ? 1 : litCount / 3 * 0.75;
    var sea1 = litCount >= 4 ? '#2B5D93' : mix('#111733', '#22305A', litCount / 3), sea2 = litCount >= 4 ? '#3C7CB8' : mix('#1A2242', '#2E3F73', litCount / 3);
    var grass = litCount >= 4 ? '#72BC66' : mix('#4E7F55', '#66AE62', litCount / 4);
    var topClouds = litCount < 4 ? '<g class="drift slow" opacity="' + ((4 - litCount) / 4 * 0.85).toFixed(2) + '">' + cloud(120, 40, 1.4, '#2E3452') + cloud(330, 22, 1.1, '#343A5A') + cloud(560, 36, 1.5, '#2E3452') + cloud(800, 20, 1.2, '#343A5A') + cloud(950, 50, 1.3, '#2E3452') + '</g>' : '';
    var rainbow = litCount >= 4 ? '<g opacity=".7" fill="none" stroke-width="16">' + ['#EF5D60', '#F08A3C', '#FFD25A', '#66C27A', '#3C7DD9', '#8B6FD6'].map(function (c, i) { return '<path d="M' + (90 + i * 16) + ' 360 A' + (410 - i * 16) + ' 320 0 0 1 ' + (910 - i * 16) + ' 360" stroke="' + c + '"/>'; }).join('') + '</g>' : '';
    var sun = litCount >= 4 ? '<circle cx="930" cy="70" r="40" fill="#FFE38A" stroke="' + INK + '" stroke-width="3"/>' : '';
    return '<svg class="world-map" viewBox="0 0 1000 650" role="group" aria-label="World map">' +
      '<defs><radialGradient id="glow"><stop offset="0" stop-color="#FFE38A" stop-opacity=".95"/><stop offset=".45" stop-color="#FFC145" stop-opacity=".45"/><stop offset="1" stop-color="#FFC145" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + sea1 + '"/><stop offset="1" stop-color="' + sea2 + '"/></linearGradient>' +
      [0.2, 0.45, 0.7, 0.85].map(function (v, i) { return '<filter id="sat' + i + '"><feColorMatrix type="saturate" values="' + v + '"/></filter>'; }).join('') + '</defs>' +
      '<rect width="1000" height="650" rx="26" fill="url(#sea)"/>' + waves + sun + rainbow +
      '<path d="' + island + '" fill="#F0D9A0" stroke="' + INK + '" stroke-width="4"/>' +
      '<path d="' + island + '" fill="' + grass + '" transform="translate(500 330) scale(.93) translate(-500 -330)"/>' +
      paths + '<g class="village" data-act="home" role="button" tabindex="0" aria-label="My house in Hearthvale">' + village + '<text x="500" y="410" text-anchor="middle" class="village-sub">🏠 My house</text></g>' +
      regionGroup('num', peaks, 285, 300, 220, 140, 205, 285, 215, 0.3) +
      regionGroup('spell', caves, 720, 300, 270, 870, 205, 720, 215, 1.1) +
      regionGroup('read', wood, 285, 562, 160, 140, 455, 285, 465, 2.2) +
      regionGroup('write', tower, 720, 562, 180, 870, 455, 720, 465, 3.4) +
      topClouds +
      '</svg>';
  };

  /* ---------- Maths visuals ---------- */
  ART.clock = function (h, m) {
    var out = '<svg class="clock" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="92" fill="#FFF8E6" stroke="' + INK + '" stroke-width="6"/>';
    for (var i = 0; i < 60; i++) {
      var a = i * 6 * Math.PI / 180, r1 = i % 5 === 0 ? 76 : 82;
      out += '<line x1="' + (100 + r1 * Math.sin(a)) + '" y1="' + (100 - r1 * Math.cos(a)) + '" x2="' + (100 + 87 * Math.sin(a)) + '" y2="' + (100 - 87 * Math.cos(a)) + '" stroke="' + INK + '" stroke-width="' + (i % 5 === 0 ? 3 : 1.2) + '"/>';
    }
    for (var n = 1; n <= 12; n++) {
      var an = n * 30 * Math.PI / 180;
      out += '<text x="' + (100 + 62 * Math.sin(an)) + '" y="' + (100 - 62 * Math.cos(an) + 7) + '" text-anchor="middle" class="clock-num">' + n + '</text>';
    }
    var ha = ((h % 12) + m / 60) * 30 * Math.PI / 180, ma = m * 6 * Math.PI / 180;
    out += '<line x1="100" y1="100" x2="' + (100 + 44 * Math.sin(ha)) + '" y2="' + (100 - 44 * Math.cos(ha)) + '" stroke="' + INK + '" stroke-width="8" stroke-linecap="round"/>';
    out += '<line x1="100" y1="100" x2="' + (100 + 70 * Math.sin(ma)) + '" y2="' + (100 - 70 * Math.cos(ma)) + '" stroke="#EF5D60" stroke-width="5" stroke-linecap="round"/>';
    out += '<circle cx="100" cy="100" r="6" fill="' + INK + '"/></svg>';
    return out;
  };

  ART.fraction = function (shape, n, k, color) {
    var col = color || '#8B6FD6', out = '<svg class="frac-svg" viewBox="0 0 200 200" aria-hidden="true">', i;
    if (shape === 'circle') {
      if (n === 1) out += '<circle cx="100" cy="100" r="88" fill="' + col + '" stroke="' + INK + '" stroke-width="4"/>';
      for (i = 0; i < n && n > 1; i++) {
        var a1 = (i / n) * 2 * Math.PI - Math.PI / 2, a2 = ((i + 1) / n) * 2 * Math.PI - Math.PI / 2;
        var x1 = 100 + 88 * Math.cos(a1), y1 = 100 + 88 * Math.sin(a1), x2 = 100 + 88 * Math.cos(a2), y2 = 100 + 88 * Math.sin(a2);
        out += '<path d="M100 100 L' + x1 + ' ' + y1 + ' A88 88 0 ' + (1 / n > 0.5 ? 1 : 0) + ' 1 ' + x2 + ' ' + y2 + ' Z" fill="' + (i < k ? col : '#FFF8E6') + '" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>';
      }
    } else {
      var w = 180 / n;
      for (i = 0; i < n; i++) {
        out += '<rect x="' + (10 + i * w) + '" y="40" width="' + w + '" height="120" fill="' + (i < k ? col : '#FFF8E6') + '" stroke="' + INK + '" stroke-width="4"/>';
      }
    }
    return out + '</svg>';
  };

  ART.polygon = function (sides, isRect) {
    var pts = [];
    if (isRect) pts = [[30, 60], [170, 60], [170, 140], [30, 140]];
    else for (var i = 0; i < sides; i++) {
      var a = (i / sides) * 2 * Math.PI - Math.PI / 2 + (sides === 4 ? Math.PI / 4 : 0);
      pts.push([100 + 80 * Math.cos(a), 105 + 80 * Math.sin(a)]);
    }
    return '<svg class="shape-svg" viewBox="0 0 200 200" aria-hidden="true"><polygon points="' + pts.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' ') + '" fill="#9BD7FF" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/></svg>';
  };

  ART.rectLabelled = function (w, h) {
    return '<svg class="shape-svg wide" viewBox="0 0 260 180" aria-hidden="true"><rect x="40" y="40" width="180" height="100" fill="#FFE08A" stroke="' + INK + '" stroke-width="5"/>' +
      '<text x="130" y="30" text-anchor="middle" class="dim">' + w + ' cm</text><text x="130" y="168" text-anchor="middle" class="dim">' + w + ' cm</text>' +
      '<text x="30" y="96" text-anchor="end" class="dim">' + h + ' cm</text><text x="230" y="96" class="dim">' + h + ' cm</text></svg>';
  };

  ART.tally = function (n) {
    var groups = Math.floor(n / 5), rest = n % 5, x = 10, out = '';
    for (var g = 0; g < groups; g++) {
      for (var i = 0; i < 4; i++) out += '<line x1="' + (x + i * 12) + '" y1="15" x2="' + (x + i * 12) + '" y2="75" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/>';
      out += '<line x1="' + (x - 6) + '" y1="62" x2="' + (x + 42) + '" y2="28" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/>';
      x += 70;
    }
    for (var j = 0; j < rest; j++) out += '<line x1="' + (x + j * 12) + '" y1="15" x2="' + (x + j * 12) + '" y2="75" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/>';
    var width = Math.max(x + rest * 12 + 10, 80);
    return '<svg class="tally-svg" viewBox="0 0 ' + width + ' 90" style="max-width:' + (width * 1.6) + 'px" aria-hidden="true">' + out + '</svg>';
  };

  window.LQART = ART;
})();
