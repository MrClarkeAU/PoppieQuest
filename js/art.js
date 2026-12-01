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

  /* ---------- Hero ---------- */
  var HATS = {
    wizard: '<path d="M33 35 L63 -14 L87 35 Z" fill="#4B3F9E" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' +
      '<ellipse cx="60" cy="34" rx="35" ry="7" fill="#4B3F9E" stroke="' + INK + '" stroke-width="3"/>' +
      '<path d="M62 6 l2.6 5.2 5.7 .8 -4.1 4 1 5.7 -5.2 -2.7 -5.2 2.7 1 -5.7 -4.1 -4 5.7 -.8z" fill="#FFC145"/>',
    crown: '<path d="M37 30 L39 6 L50 19 L60 2 L70 19 L81 6 L83 30 Z" fill="#FFC145" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' +
      '<circle cx="60" cy="21" r="3.6" fill="#EF5D60"/><circle cx="45" cy="24" r="2.6" fill="#2BA79A"/><circle cx="75" cy="24" r="2.6" fill="#2BA79A"/>',
    flowers: [[36, 34, '#FF8FB1'], [46, 25, '#FFD25A'], [60, 21, '#FF8FB1'], [74, 25, '#9BD7FF'], [84, 34, '#FFD25A']].map(function (f) {
      return '<circle cx="' + f[0] + '" cy="' + f[1] + '" r="7" fill="' + f[2] + '" stroke="' + INK + '" stroke-width="2.5"/><circle cx="' + f[0] + '" cy="' + f[1] + '" r="2.4" fill="#fff"/>';
    }).join(''),
    helmet: '<path d="M31 47 Q31 12 60 12 Q89 12 89 47 L82 47 Q82 22 60 22 Q38 22 38 47 Z" fill="#B8C4D6" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M60 12 L60 -2" stroke="' + INK + '" stroke-width="3"/><path d="M60 -3 Q78 -2 72 12 Q66 4 60 6 Z" fill="#EF5D60" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>',
    star: '<path d="M84 22 l3.4 6.8 7.5 1.1 -5.4 5.3 1.3 7.5 -6.8 -3.6 -6.8 3.6 1.3 -7.5 -5.4 -5.3 7.5 -1.1z" fill="#FFC145" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>',
    bandana: '<path d="M32 40 Q60 22 88 40 L88 46 Q60 32 32 46 Z" fill="#EF5D60" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/><path d="M86 42 L100 36 L98 48 Z" fill="#EF5D60" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>'
  };

  ART.hero = function (look, cls) {
    var L = Object.assign({ skin: '#F2C9A0', hair: '#5A3825', hairStyle: 'short', cloak: '#7B5CD6', hat: null }, look || {});
    var s = INK, sw = 3, back = '', front;
    if (L.hairStyle === 'long') back = '<path d="M31 52 Q27 18 60 18 Q93 18 89 52 L93 94 Q84 100 76 91 L78 60 L42 60 L44 91 Q36 100 27 94 Z" fill="' + L.hair + '" stroke="' + s + '" stroke-width="' + sw + '" stroke-linejoin="round"/>';
    if (L.hairStyle === 'bun') back = '<circle cx="60" cy="17" r="12" fill="' + L.hair + '" stroke="' + s + '" stroke-width="' + sw + '"/>';
    if (L.hairStyle === 'curly') back = [[37, 34], [48, 23], [62, 19], [76, 23], [85, 34], [31, 50], [89, 50], [33, 64], [87, 64]].map(function (p) {
      return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="11" fill="' + L.hair + '" stroke="' + s + '" stroke-width="' + sw + '"/>';
    }).join('');
    front = L.hairStyle === 'curly'
      ? [[41, 31], [53, 25], [67, 25], [79, 31]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="9.5" fill="' + L.hair + '"/>'; }).join('')
      : '<path d="M33 49 Q33 21 60 21 Q87 21 87 49 Q80 37 67 35 Q62 41 52 38 Q40 38 33 49 Z" fill="' + L.hair + '" stroke="' + s + '" stroke-width="' + sw + '" stroke-linejoin="round"/>';
    return '<svg class="hero-svg ' + (cls || '') + '" viewBox="0 -18 120 158" aria-hidden="true">' +
      '<path d="M28 72 Q60 62 92 72 L104 134 Q60 142 16 134 Z" fill="' + L.cloak + '" stroke="' + s + '" stroke-width="' + sw + '" stroke-linejoin="round"/>' +
      '<path d="M44 74 L76 74 L82 124 L38 124 Z" fill="#F6E7C8" stroke="' + s + '" stroke-width="' + sw + '" stroke-linejoin="round"/>' +
      '<rect x="39" y="100" width="42" height="7" fill="#8A5A3B" stroke="' + s + '" stroke-width="2.5"/>' +
      '<rect x="56" y="99" width="8" height="9" rx="1" fill="#FFC145" stroke="' + s + '" stroke-width="2"/>' +
      '<rect x="43" y="122" width="14" height="14" rx="5" fill="#5B3A29" stroke="' + s + '" stroke-width="' + sw + '"/>' +
      '<rect x="63" y="122" width="14" height="14" rx="5" fill="#5B3A29" stroke="' + s + '" stroke-width="' + sw + '"/>' +
      back +
      '<circle cx="37" cy="104" r="7" fill="' + L.skin + '" stroke="' + s + '" stroke-width="' + sw + '"/>' +
      '<circle cx="83" cy="104" r="7" fill="' + L.skin + '" stroke="' + s + '" stroke-width="' + sw + '"/>' +
      '<circle cx="60" cy="73" r="5" fill="#FFC145" stroke="' + s + '" stroke-width="2.5"/>' +
      '<circle cx="60" cy="48" r="27" fill="' + L.skin + '" stroke="' + s + '" stroke-width="' + sw + '"/>' +
      front +
      '<ellipse cx="50" cy="52" rx="3.6" ry="4.6" fill="' + s + '"/><ellipse cx="70" cy="52" rx="3.6" ry="4.6" fill="' + s + '"/>' +
      '<circle cx="51.3" cy="50.4" r="1.3" fill="#fff"/><circle cx="71.3" cy="50.4" r="1.3" fill="#fff"/>' +
      '<circle cx="44" cy="60" r="4" fill="#FF7D95" opacity=".45"/><circle cx="76" cy="60" r="4" fill="#FF7D95" opacity=".45"/>' +
      '<path d="M54 61 Q60 67 66 61" stroke="' + s + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>' +
      (L.hat && HATS[L.hat] ? HATS[L.hat] : '') +
      '</svg>';
  };

  /* ---------- Dragon companion ---------- */
  function dragonAcc(acc, stage) {
    var out = '';
    if (acc.indexOf('scarf') > -1) out += '<path d="M39 61 Q60 71 81 61 L81 69 Q60 79 39 69 Z" fill="#EF5D60" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/><path d="M70 70 L77 88 L66 85 Z" fill="#EF5D60" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>';
    if (acc.indexOf('glasses') > -1) out += '<circle cx="51" cy="42" r="8.5" fill="none" stroke="' + INK + '" stroke-width="2.5"/><circle cx="69" cy="42" r="8.5" fill="none" stroke="' + INK + '" stroke-width="2.5"/><path d="M59.5 42 L60.5 42" stroke="' + INK + '" stroke-width="2.5"/>';
    if (acc.indexOf('bow') > -1) out += '<path d="M74 26 L64 18 L64 32 Z M74 26 L84 18 L84 32 Z" fill="#FF8FB1" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/><circle cx="74" cy="25" r="3.4" fill="#FF8FB1" stroke="' + INK + '" stroke-width="2"/>';
    if (acc.indexOf('crown') > -1) out += '<path d="M51 26 L52 14 L56 20 L60 11 L64 20 L68 14 L69 26 Z" fill="#FFC145" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>';
    if (acc.indexOf('flower') > -1) out += '<circle cx="45" cy="28" r="5.5" fill="#FFD25A" stroke="' + INK + '" stroke-width="2"/><circle cx="45" cy="28" r="2" fill="#fff"/>';
    return out;
  }
  ART.dragon = function (d, cls) {
    d = d || {};
    var c = d.color || '#4FB3A9', dark = shade(c, -0.22), light = shade(c, 0.5), s = INK;
    var stage = d.stage || 0, acc = d.acc || [];
    var body;
    if (stage === 0) {
      body = '<g class="egg">' +
        '<ellipse cx="60" cy="68" rx="31" ry="39" fill="' + light + '" stroke="' + s + '" stroke-width="3"/>' +
        '<circle cx="47" cy="54" r="6" fill="' + c + '"/><circle cx="72" cy="72" r="8" fill="' + c + '"/><circle cx="54" cy="88" r="5" fill="' + c + '"/><circle cx="70" cy="46" r="4" fill="' + c + '"/>' +
        '<path d="M42 40 Q46 34 52 32" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/></g>';
    } else {
      var big = stage >= 2;
      var wing = big
        ? '<path d="M40 66 Q4 26 8 76 Q20 70 24 84 Q30 74 42 80 Z" fill="' + dark + '" stroke="' + s + '" stroke-width="3" stroke-linejoin="round"/>'
        : '<path d="M38 70 Q18 54 22 80 Q30 82 40 80 Z" fill="' + dark + '" stroke="' + s + '" stroke-width="3" stroke-linejoin="round"/>';
      var tail = big
        ? '<path d="M82 96 Q112 102 108 76" fill="none" stroke="' + s + '" stroke-width="13" stroke-linecap="round"/><path d="M82 96 Q112 102 108 76" fill="none" stroke="' + c + '" stroke-width="7" stroke-linecap="round"/><path d="M108 76 L100 66 L116 68 Z" fill="' + dark + '" stroke="' + s + '" stroke-width="2.5" stroke-linejoin="round"/>'
        : '<path d="M82 92 Q104 96 100 78" fill="none" stroke="' + s + '" stroke-width="12" stroke-linecap="round"/><path d="M82 92 Q104 96 100 78" fill="none" stroke="' + c + '" stroke-width="6" stroke-linecap="round"/>';
      body = tail + wing + '<g transform="translate(120 0) scale(-1 1)">' + wing + '</g>' +
        (big ? '<ellipse cx="48" cy="106" rx="8" ry="5" fill="' + dark + '" stroke="' + s + '" stroke-width="2.5"/><ellipse cx="72" cy="106" rx="8" ry="5" fill="' + dark + '" stroke="' + s + '" stroke-width="2.5"/>' : '') +
        '<ellipse cx="60" cy="' + (big ? 84 : 82) + '" rx="' + (big ? 28 : 26) + '" ry="' + (big ? 25 : 22) + '" fill="' + c + '" stroke="' + s + '" stroke-width="3"/>' +
        '<ellipse cx="60" cy="' + (big ? 90 : 88) + '" rx="15" ry="13" fill="' + light + '"/>' +
        '<path d="M45 33 L40 15 L54 28 Z" fill="#FFE3A3" stroke="' + s + '" stroke-width="2.5" stroke-linejoin="round"/>' +
        '<path d="M75 33 L80 15 L66 28 Z" fill="#FFE3A3" stroke="' + s + '" stroke-width="2.5" stroke-linejoin="round"/>' +
        '<ellipse cx="60" cy="45" rx="25" ry="21" fill="' + c + '" stroke="' + s + '" stroke-width="3"/>' +
        '<circle cx="51" cy="42" r="6.2" fill="#fff" stroke="' + s + '" stroke-width="2"/><circle cx="52" cy="43" r="3.6" fill="' + s + '"/><circle cx="53.2" cy="41.6" r="1.2" fill="#fff"/>' +
        '<circle cx="69" cy="42" r="6.2" fill="#fff" stroke="' + s + '" stroke-width="2"/><circle cx="68" cy="43" r="3.6" fill="' + s + '"/><circle cx="69.2" cy="41.6" r="1.2" fill="#fff"/>' +
        '<circle cx="56" cy="53" r="1.6" fill="' + s + '"/><circle cx="64" cy="53" r="1.6" fill="' + s + '"/>' +
        '<path d="M53 57 Q60 62 67 57" stroke="' + s + '" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
        '<circle cx="43" cy="51" r="3.5" fill="#FF7D95" opacity=".4"/><circle cx="77" cy="51" r="3.5" fill="#FF7D95" opacity=".4"/>' +
        (stage === 1 ? '<path d="M28 98 L36 89 L44 98 L52 89 L60 98 L68 89 L76 98 L84 89 L92 98 Q93 117 60 117 Q27 117 28 98 Z" fill="#FFF3D6" stroke="' + s + '" stroke-width="3" stroke-linejoin="round"/>' : '') +
        dragonAcc(acc, stage);
    }
    return '<svg class="dragon-svg ' + (cls || '') + '" viewBox="0 0 120 120" aria-hidden="true">' + body + '</svg>';
  };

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

    function regionGroup(id, art, lx, ly, lw, lantX, lantY) {
      var r = byId[id];
      return '<g class="region' + (r.comingSoon ? ' soon' : '') + '" data-act="region" data-id="' + id + '" role="button" tabindex="0" aria-label="' + r.name + (r.comingSoon ? ' (opens soon)' : '') + '">' +
        art + ART.lantern(r.lanternColor, r.lit, lantX, lantY, 1) + label(lx, ly, r.name, lw) + lock(lx, ly, r) + '</g>';
    }
    return '<svg class="world-map" viewBox="0 0 1000 650" role="group" aria-label="World map">' +
      '<defs><radialGradient id="glow"><stop offset="0" stop-color="#FFE38A" stop-opacity=".95"/><stop offset=".45" stop-color="#FFC145" stop-opacity=".45"/><stop offset="1" stop-color="#FFC145" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#22305A"/><stop offset="1" stop-color="#2E3F73"/></linearGradient></defs>' +
      '<rect width="1000" height="650" rx="26" fill="url(#sea)"/>' + waves +
      '<path d="' + island + '" fill="#F0D9A0" stroke="' + INK + '" stroke-width="4"/>' +
      '<path d="' + island + '" fill="#66AE62" transform="translate(500 330) scale(.93) translate(-500 -330)"/>' +
      paths + village +
      regionGroup('num', peaks, 285, 300, 220, 140, 205) +
      regionGroup('spell', caves, 720, 300, 270, 870, 205) +
      regionGroup('read', wood, 285, 562, 160, 140, 455) +
      regionGroup('write', tower, 720, 562, 180, 870, 455) +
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
