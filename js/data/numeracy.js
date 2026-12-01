/* Number Peaks: numeracy skills (Year 2 to early Year 3, with stretch levels).
   Each skill has gen(level): level 1 = practise, 2 = trial, 3 = hero mode (stretch).
   Questions are made fresh every time, so there is endless practice. */
(function () {
  var U = window.LQU, ART = window.LQART;
  var rnd = U.rnd, pick = U.pick, shuffle = U.shuffle;
  var NAMES = ['Mia', 'Leo', 'Ava', 'Noah', 'Zara', 'Ethan', 'Ruby', 'Kai', 'Isla', 'Sam', 'Priya', 'Oscar', 'Lily', 'Jack', 'Mei', 'Tom', 'Aria', 'Finn'];

  function opts(answer, distractors, n) {
    n = n || 4;
    var set = [String(answer)];
    shuffle(distractors).forEach(function (d) {
      var s = String(d);
      if (set.indexOf(s) < 0 && set.length < n && s !== 'NaN' && s.indexOf('-') !== 0) set.push(s);
    });
    return shuffle(set);
  }
  function choice(prompt, html, answer, distractors, hint, explain, extra) {
    return Object.assign({ type: 'choice', prompt: prompt, html: html || '', answer: String(answer), options: opts(answer, distractors), hint: hint, explain: explain }, extra || {});
  }
  function input(prompt, html, answer, hint, explain, extra) {
    return Object.assign({ type: 'input', inputmode: 'numeric', prompt: prompt, html: html || '', answer: String(answer), hint: hint, explain: explain }, extra || {});
  }
  function big(t) { return '<div class="big-num">' + t + '</div>'; }
  function two(a, b) { var x = pick(NAMES), y; do { y = pick(NAMES); } while (y === x); return [x, y]; }

  /* ---------- 1. Place value ---------- */
  function placeValue(l) {
    var t = pick(['digit', 'digit', 'build', 'compare', 'expanded', 'more']);
    var places = ['ones', 'tens', 'hundreds', 'thousands'];
    if (t === 'digit') {
      var len = l === 1 ? pick([2, 3]) : (l === 2 ? 3 : 4), n, ds, pos, d, k;
      for (k = 0; k < 200; k++) {
        n = rnd(Math.pow(10, len - 1), Math.pow(10, len) - 1); ds = String(n).split(''); pos = rnd(0, len - 1); d = ds[len - 1 - pos];
        if (d !== '0' && ds.filter(function (x) { return x === d; }).length === 1) break;
      }
      d = +d;
      var val = d * Math.pow(10, pos), dis = [];
      for (var p = 0; p <= len; p++) if (p !== pos) dis.push(d * Math.pow(10, p));
      var shown = ds.map(function (x, i) { return i === len - 1 - pos ? '<span class="hl">' + x + '</span>' : x; }).join('');
      return choice('What is the value of the ' + d + ' in ' + n + '?', big(shown), val, dis,
        'Which place is the ' + d + ' in? Ones, tens, hundreds' + (len > 3 ? ' or thousands' : '') + '?',
        'The ' + d + ' is in the ' + places[pos] + ' place, so it is worth ' + val + '.');
    }
    if (t === 'build') {
      var th = 0, h = rnd(1, 9), te = l === 1 ? rnd(1, 9) : rnd(0, 9), o = l === 1 ? rnd(1, 9) : rnd(0, 9);
      if (l === 2 && te !== 0 && o !== 0) { if (Math.random() < 0.5) te = 0; else o = 0; }
      if (l === 3) th = rnd(1, 9);
      var num = th * 1000 + h * 100 + te * 10 + o;
      var words = (th ? th + ' thousands, ' : '') + h + ' hundreds, ' + te + ' tens and ' + o + ' ones';
      var d2 = [th * 1000 + h * 100 + o * 10 + te, th * 1000 + te * 100 + h * 10 + o, th * 1000 + o * 100 + te * 10 + h, Number('' + (th || '') + h + te + o + '0'), th * 100 + h * 10 + te + o, Number(String(th || '') + h + o)];
      var blocks = l === 1 ? '<div class="blocks">' + '<span class="b-h"></span>'.repeat(h) + '<span class="b-t"></span>'.repeat(te) + '<span class="b-o"></span>'.repeat(o) + '</div>' : '';
      return choice('Which number has ' + words + '?', blocks, num, d2,
        'Write the hundreds digit first, then the tens, then the ones.' + (l === 2 ? ' Zero tens means a 0 in the tens place.' : ''),
        words.charAt(0).toUpperCase() + words.slice(1) + ' makes ' + num + '.');
    }
    if (t === 'compare') {
      var ln = l === 1 ? 2 : (l === 2 ? 3 : 4), base = rnd(Math.pow(10, ln - 1) + 1, Math.pow(10, ln) - 1), set = [base], g = 0;
      var digs = String(base).split('');
      while (set.length < 4 && g++ < 60) {
        var cand = g < 30 ? Number(shuffle(digs).join('')) : base + rnd(-9, 9) * Math.pow(10, rnd(0, ln - 2));
        if (String(cand).length === ln && set.indexOf(cand) < 0) set.push(cand);
      }
      var bigQ = Math.random() < 0.5, ans = bigQ ? Math.max.apply(null, set) : Math.min.apply(null, set);
      return Object.assign(choice('Which number is the ' + (bigQ ? 'largest' : 'smallest') + '?', '', ans, set.filter(function (x) { return x !== ans; }),
        'Compare the first digits. If they are the same, compare the next digits.',
        ans + ' is the ' + (bigQ ? 'largest' : 'smallest') + '. Start by comparing the biggest place value.'), { options: shuffle(set.map(String)) });
    }
    if (t === 'expanded') {
      var parts, total;
      if (l === 1) { var a = rnd(1, 9), b = rnd(1, 9), c = rnd(1, 9); parts = Math.random() < 0.5 ? [a * 10, b] : [a * 100, b * 10, c]; }
      else if (l === 2) { var h2 = rnd(1, 9), o2 = rnd(1, 9); parts = Math.random() < 0.5 ? [h2 * 100, o2] : [h2 * 100, rnd(1, 9) * 10, o2]; }
      else { parts = [rnd(1, 9) * 1000, rnd(1, 9) * 100, rnd(1, 9)]; }
      total = parts.reduce(function (s, x) { return s + x; }, 0);
      return input(parts.join(' + ') + ' = ?', big(parts.join(' + ') + ' = ?'), total,
        'Put each part in its place: hundreds, tens, ones. Watch out for places with zero.',
        parts.join(' + ') + ' = ' + total + '.');
    }
    var step, more = Math.random() < 0.5, start;
    if (l === 1) { step = 10; start = more ? rnd(10, 89) : rnd(20, 99); }
    else if (l === 2) { step = pick([10, 100]); start = step === 10 ? rnd(101, 989) : rnd(150, 899); if (step === 10 && Math.random() < 0.5) start = rnd(1, 9) * 100 + (more ? rnd(90, 99) : rnd(0, 9)); }
    else { step = pick([100, 1000]); start = rnd(1100, 8899); }
    var res = more ? start + step : start - step;
    return input('What is ' + step + (more ? ' more' : ' less') + ' than ' + start + '?', big(start + (more ? ' + ' : ' − ') + step), res,
      'Only the ' + (step === 10 ? 'tens' : step === 100 ? 'hundreds' : 'thousands') + ' digit should change (unless it rolls over).',
      start + (more ? ' + ' : ' − ') + step + ' = ' + res + '.');
  }

  /* ---------- 2. Addition and subtraction ---------- */
  function pairAdd(l) {
    var a, b;
    if (l === 1) { do { a = rnd(11, 79); } while (a % 10 === 9); return Math.random() < 0.5 ? [a, rnd(1, 9 - (a % 10))] : [a, 10 * rnd(1, 9 - Math.floor(a / 10) - 1 > 0 ? 9 - Math.floor(a / 10) - 1 : 1)]; }
    if (l === 2) { do { a = rnd(15, 79); b = rnd(12, 49); } while ((a % 10) + (b % 10) < 10 || a + b > 130); return [a, b]; }
    return [rnd(120, 689), rnd(115, 299)];
  }
  function pairSub(l) {
    var a, b;
    if (l === 1) { do { a = rnd(21, 99); } while (a % 10 === 0); return Math.random() < 0.5 ? [a, rnd(1, a % 10)] : [a, 10 * rnd(1, Math.floor(a / 10) - 1)]; }
    if (l === 2) { do { a = rnd(31, 99); b = rnd(12, a - 5); } while (a % 10 >= b % 10); return [a, b]; }
    a = rnd(300, 950); return [a, rnd(105, a - 50)];
  }
  function explainAdd(a, b) {
    var s = a + b;
    if (a < 100 && b < 100 && b >= 10) {
      var ta = a - a % 10, tb = b - b % 10;
      return 'Add the tens: ' + ta + ' + ' + tb + ' = ' + (ta + tb) + '. Add the ones: ' + (a % 10) + ' + ' + (b % 10) + ' = ' + (a % 10 + b % 10) + '. Then ' + (ta + tb) + ' + ' + (a % 10 + b % 10) + ' = ' + s + '.';
    }
    return a + ' + ' + b + ' = ' + s + '.';
  }
  function addSub(l) {
    var t = pick(['add', 'sub', 'missing', 'word', 'word']), p, a, b;
    if (t === 'add') { p = pairAdd(l); return input(p[0] + ' + ' + p[1] + ' = ?', big(p[0] + ' + ' + p[1]), p[0] + p[1], 'Add the tens, then add the ones, then put them together.', explainAdd(p[0], p[1])); }
    if (t === 'sub') { p = pairSub(l); return input(p[0] + ' − ' + p[1] + ' = ?', big(p[0] + ' − ' + p[1]), p[0] - p[1], 'Try counting on from ' + p[1] + ' up to ' + p[0] + '.', p[0] + ' − ' + p[1] + ' = ' + (p[0] - p[1]) + '. Check: ' + (p[0] - p[1]) + ' + ' + p[1] + ' = ' + p[0] + '.'); }
    if (t === 'missing') {
      p = pairAdd(l); a = p[0]; b = p[1];
      if (Math.random() < 0.5) return input(a + ' + ? = ' + (a + b), big(a + ' + <span class="box">?</span> = ' + (a + b)), b, 'What do you add to ' + a + ' to make ' + (a + b) + '? Or work out ' + (a + b) + ' − ' + a + '.', (a + b) + ' − ' + a + ' = ' + b + ', so ' + a + ' + ' + b + ' = ' + (a + b) + '.');
      return input('? − ' + b + ' = ' + a, big('<span class="box">?</span> − ' + b + ' = ' + a), a + b, 'Work backwards: ' + a + ' + ' + b + '.', a + ' + ' + b + ' = ' + (a + b) + ', so ' + (a + b) + ' − ' + b + ' = ' + a + '.');
    }
    var n = two(), kind = pick(['add', 'sub', 'compare']);
    if (kind === 'add') {
      p = pairAdd(l); var thing = pick(['shells', 'stickers', 'marbles', 'cards', 'beads']);
      return input(n[0] + ' has ' + p[0] + ' ' + thing + '. ' + n[0] + ' finds ' + p[1] + ' more. How many ' + thing + ' does ' + n[0] + ' have now?', '', p[0] + p[1], '"Finds more" means the number gets bigger. Add.', explainAdd(p[0], p[1]));
    }
    if (kind === 'sub') {
      p = pairSub(l);
      var story = pick([
        ['There were ' + p[0] + ' birds on a fence. ' + p[1] + ' flew away. How many birds are left?', 'flew away'],
        [n[0] + ' had ' + p[0] + ' stickers and gave ' + p[1] + ' to a friend. How many stickers are left?', 'gave away'],
        ['A bus had ' + p[0] + ' people on it. ' + p[1] + ' people got off. How many people are still on the bus?', 'got off']]);
      return input(story[0], '', p[0] - p[1], '"' + story[1].charAt(0).toUpperCase() + story[1].slice(1) + '" means take away. Subtract.', p[0] + ' − ' + p[1] + ' = ' + (p[0] - p[1]) + '.');
    }
    p = pairSub(l);
    return input(n[0] + ' read ' + p[0] + ' pages. ' + n[1] + ' read ' + p[1] + ' pages. How many more pages did ' + n[0] + ' read?', '', p[0] - p[1], '"How many more" means find the difference. Subtract the smaller number from the bigger one.', p[0] + ' − ' + p[1] + ' = ' + (p[0] - p[1]) + '.');
  }

  /* ---------- 3. Patterns ---------- */
  function patterns(l) {
    var t = pick(['next', 'next', 'missing', 'rule']), step, up = true, start;
    if (l === 1) { step = pick([2, 5, 10]); start = step * rnd(0, 6); }
    else if (l === 2) { step = pick([3, 4, 5, 10]); up = Math.random() < 0.6; start = up ? rnd(1, 30) : step * 6 + rnd(5, 40); }
    else { step = pick([25, 50, 100, 9, 11]); up = Math.random() < 0.7; start = step >= 25 ? step * rnd(0, 5) + (up ? 0 : step * 8) : (up ? rnd(3, 40) : rnd(80, 140)); }
    var seq = []; for (var i = 0; i < 6; i++) seq.push(up ? start + i * step : start - i * step);
    var rule = (up ? 'add ' : 'take away ') + step;
    function row(hide) { return '<div class="seq">' + seq.map(function (x, i) { return i === hide ? '<span class="stone q">?</span>' : (hide === 5 && i > 5 ? '' : '<span class="stone">' + x + '</span>'); }).join('') + '</div>'; }
    if (t === 'next') return input('What number comes next?', row(5), seq[5], 'Find the jump between each number. Is it getting bigger or smaller?', 'The rule is ' + rule + '. ' + seq[4] + (up ? ' + ' : ' − ') + step + ' = ' + seq[5] + '.');
    if (t === 'missing') { var hide = pick([2, 3]); return input('What is the missing number?', row(hide), seq[hide], 'Look at the numbers either side of the gap. What jump do they make?', 'The rule is ' + rule + ', so the missing number is ' + seq[hide] + '.'); }
    var dis = [(up ? 'add ' : 'take away ') + (step + 1), (up ? 'take away ' : 'add ') + step, (up ? 'add ' : 'take away ') + (step * 2), (up ? 'add ' : 'take away ') + Math.max(1, step - 1)];
    return choice('What is the rule for this pattern?', '<div class="seq">' + seq.slice(0, 5).map(function (x) { return '<span class="stone">' + x + '</span>'; }).join('') + '</div>', rule, dis,
      'How far apart are ' + seq[0] + ' and ' + seq[1] + '? Is the pattern going up or down?', 'Each number is ' + step + (up ? ' more' : ' less') + ' than the one before, so the rule is ' + rule + '.');
  }

  /* ---------- 4. Multiplication and division ---------- */
  function multDiv(l) {
    var t = pick(['array', 'groups', 'share', 'fact', 'fact']);
    var tables = l === 1 ? [2, 5, 10] : (l === 2 ? [2, 3, 4, 5, 10] : [3, 4, 6, 7, 8, 9]);
    var c = pick(tables), r;
    if (t === 'array') {
      r = rnd(2, l === 1 ? 5 : (l === 2 ? 6 : 8)); if (c === 10) c = pick([2, 3, 4, 5]);
      var em = pick(['⭐', '🍎', '🌸', '🐚', '🍪']);
      var grid = '<div class="array" style="grid-template-columns:repeat(' + c + ',auto)">' + ('<span>' + em + '</span>').repeat(r * c) + '</div>';
      return input('How many ' + (em === '⭐' ? 'stars' : em === '🍎' ? 'apples' : em === '🌸' ? 'flowers' : em === '🐚' ? 'shells' : 'cookies') + ' are there altogether?', grid, r * c,
        'There are ' + r + ' rows. Skip count by ' + c + ' for each row.', r + ' rows of ' + c + ' = ' + (r * c) + '. That is ' + r + ' × ' + c + ' = ' + (r * c) + '.');
    }
    if (t === 'groups') {
      r = rnd(2, l === 1 ? 5 : 9);
      var it = pick([['baskets', 'eggs'], ['bags', 'apples'], ['boxes', 'pencils'], ['vases', 'flowers']]);
      return input('There are ' + r + ' ' + it[0] + '. Each has ' + c + ' ' + it[1] + '. How many ' + it[1] + ' are there altogether?', '', r * c,
        'Skip count by ' + c + ', ' + r + ' times.', r + ' groups of ' + c + ' = ' + (r * c) + '. That is ' + r + ' × ' + c + ' = ' + (r * c) + '.');
    }
    if (t === 'share') {
      var g = l === 1 ? pick([2, 5]) : (l === 2 ? pick([3, 4, 5]) : pick([6, 7, 8, 9])), each = rnd(2, l === 1 ? 6 : 9), total = g * each;
      var thing = pick(['cupcakes', 'stickers', 'marbles', 'strawberries']);
      return input(total + ' ' + thing + ' are shared equally between ' + g + ' friends. How many does each friend get?', '', each,
        'Share them out one at a time, or think: ' + g + ' × what = ' + total + '?', total + ' ÷ ' + g + ' = ' + each + ', because ' + g + ' × ' + each + ' = ' + total + '.');
    }
    var b = rnd(1, 10);
    if (l === 3 && Math.random() < 0.4) return input((c * b) + ' ÷ ' + c + ' = ?', big((c * b) + ' ÷ ' + c), b, 'Think: ' + c + ' × what = ' + (c * b) + '?', c + ' × ' + b + ' = ' + (c * b) + ', so ' + (c * b) + ' ÷ ' + c + ' = ' + b + '.');
    var swap = Math.random() < 0.5;
    return input((swap ? b + ' × ' + c : c + ' × ' + b) + ' = ?', big(swap ? b + ' × ' + c : c + ' × ' + b), b * c, 'Skip count by ' + c + ', ' + b + ' times.', c + ' × ' + b + ' = ' + (b * c) + '.');
  }

  /* ---------- 5. Fractions ---------- */
  var FRAC_NAMES = { 2: 'halves', 3: 'thirds', 4: 'quarters', 6: 'sixths', 8: 'eighths' };
  function gcd(a, b) { return b ? gcd(b, a % b) : a; }
  function fractions(l) {
    var t = l === 1 ? pick(['shaded', 'shaded', 'ofSet']) : pick(['shaded', 'ofSet', 'compare']);
    if (t === 'shaded') {
      var n, k;
      if (l === 1) { n = pick([2, 4]); k = n === 2 ? 1 : pick([1, 3]); }
      else if (l === 2) { n = pick([2, 3, 4]); do { k = rnd(1, n - 1); } while (gcd(k, n) > 1); }
      else { n = pick([3, 4, 6, 8]); do { k = rnd(1, n - 1); } while (gcd(k, n) > 1); }
      var ans = k + '/' + n, val = k / n;
      var pool = ['1/2', '1/3', '2/3', '1/4', '3/4', '1/6', '5/6', '1/8', '3/8', '5/8', '7/8'].filter(function (f) { var p = f.split('/'); return Math.abs(p[0] / p[1] - val) > 0.001; });
      var near = pool.filter(function (f) { return f.split('/')[1] === String(n) || f.split('/')[0] === String(k); });
      return choice('What fraction of the shape is shaded?', ART.fraction(pick(['circle', 'rect']), n, k), ans, near.concat(shuffle(pool)).slice(0, 6),
        'Count the equal parts altogether (bottom number). Count the shaded parts (top number).',
        'There are ' + n + ' equal parts and ' + k + ' ' + (k === 1 ? 'is' : 'are') + ' shaded, so it is ' + k + '/' + n + '.', { fmt: 'frac' });
    }
    if (t === 'ofSet') {
      var d, num = 1, whole;
      if (l === 1) { d = pick([2, 2, 4]); whole = d * rnd(1, d === 2 ? 10 : 5); }
      else if (l === 2) { d = pick([2, 3, 4]); whole = d * rnd(2, 10); }
      else { var f = pick([[2, 3], [3, 4], [2, 5], [3, 5]]); num = f[0]; d = f[1]; whole = d * rnd(2, 8); }
      var part = whole / d, res = part * num;
      var name = num === 1 ? (d === 2 ? 'half' : 'one ' + (d === 3 ? 'third' : d === 4 ? 'quarter' : 'fifth')) : num + '/' + d;
      var dots = l === 1 ? '<div class="set-dots">' + '<span>🍓</span>'.repeat(whole) + '</div>' : '';
      return input('What is ' + name + ' of ' + whole + '?', dots, res,
        'Split ' + whole + ' into ' + d + ' equal groups.' + (num > 1 ? ' Then take ' + num + ' of those groups.' : ''),
        whole + ' split into ' + d + ' equal groups is ' + part + ' in each group.' + (num > 1 ? ' ' + num + ' groups is ' + res + '.' : ''));
    }
    var pairs = l === 2 ? [['1/2', '1/4'], ['1/2', '1/3'], ['1/3', '1/4'], ['3/4', '1/4'], ['2/3', '1/3']] : [['1/4', '1/8'], ['3/4', '1/2'], ['2/3', '1/2'], ['5/8', '3/8'], ['1/3', '1/6']];
    var pr = pick(pairs), vals = pr.map(function (x) { var p = x.split('/'); return p[0] / p[1]; });
    var bigger = vals[0] > vals[1] ? pr[0] : pr[1];
    var sameDen = pr[0].split('/')[1] === pr[1].split('/')[1];
    return Object.assign(choice('Which fraction is bigger?', '', bigger, [pr[0], pr[1]],
      sameDen ? 'Same size pieces. Which has more of them?' : 'The more pieces you cut something into, the smaller each piece is.',
      bigger + ' is bigger. ' + (sameDen ? 'The pieces are the same size, and it has more of them.' : 'Picture the same pizza cut both ways.'), { fmt: 'frac' }), { options: shuffle(pr) });
  }

  /* ---------- 6. Money ---------- */
  function fmt(c) { return c < 100 ? c + 'c' : '$' + (c % 100 === 0 ? c / 100 : (c / 100).toFixed(2)); }
  function coin(c) { return c >= 500 ? '<span class="note n' + c + '">$' + (c / 100) + '</span>' : '<span class="coin c' + c + '">' + fmt(c) + '</span>'; }
  function moneyDis(ans, steps) {
    var out = []; steps.forEach(function (s) { out.push(ans + s); if (ans - s > 0) out.push(ans - s); });
    return out.map(fmt);
  }
  function money(l) {
    var t = l === 1 ? pick(['total', 'total', 'change', 'which']) : pick(['total', 'change', 'change']);
    if (t === 'total') {
      var bag = l === 1 ? [5, 10, 20, 50] : (l === 2 ? [10, 20, 50, 100, 200] : [5, 20, 50, 100, 200, 500, 1000]), coins, sum, guard = 0;
      do { coins = []; for (var i = 0, n = rnd(2, l === 1 ? 3 : 4); i < n; i++) coins.push(pick(bag)); sum = coins.reduce(function (s, x) { return s + x; }, 0); } while ((l === 1 && sum >= 100) && guard++ < 50);
      coins.sort(function (a, b) { return b - a; });
      return choice('How much money is this altogether?', '<div class="purse">' + coins.map(coin).join('') + '</div>', fmt(sum), moneyDis(sum, [5, 10, 20, 50, 100]),
        'Start with the biggest one, then count on.', coins.map(fmt).join(' + ') + ' = ' + fmt(sum) + '.');
    }
    if (t === 'change') {
      var paid, price, item = pick(['an ice block', 'a pencil', 'a juice', 'a sticker book', 'a toy car', 'an apple', 'a comic']);
      if (l === 1) { paid = pick([50, 100]); price = 5 * rnd(2, paid / 5 - 1); }
      else if (l === 2) { paid = 500; price = 50 * rnd(2, 9); }
      else { paid = pick([1000, 2000]); price = 5 * rnd(50, paid / 5 - 10); }
      var ch = paid - price;
      return choice('You buy ' + item + ' for ' + fmt(price) + ' and pay with ' + fmt(paid) + '. How much change do you get?', '<div class="purse">' + coin(paid) + '</div>', fmt(ch), moneyDis(ch, [5, 10, 50, 100]).concat([fmt(price)]),
        'Count on from ' + fmt(price) + ' up to ' + fmt(paid) + '.', fmt(paid) + ' − ' + fmt(price) + ' = ' + fmt(ch) + '. Check: ' + fmt(price) + ' + ' + fmt(ch) + ' = ' + fmt(paid) + '.');
    }
    var set = shuffle([5, 10, 20, 50, 100, 200]).slice(0, 4), top = Math.max.apply(null, set);
    return Object.assign(choice('Which coin is worth the most?', '<div class="purse">' + shuffle(set).map(coin).join('') + '</div>', fmt(top), set.map(fmt),
      'Read the number on each coin. Size can trick you: the $2 coin is smaller than the $1 coin!', fmt(top) + ' is worth the most.'), { options: set.map(fmt) });
  }

  /* ---------- 7. Time ---------- */
  function words(h, m) {
    var nh = h % 12 + 1;
    if (m === 0) return h + " o'clock";
    if (m === 30) return 'half past ' + h;
    if (m === 15) return 'quarter past ' + h;
    if (m === 45) return 'quarter to ' + nh;
    return h + ':' + String(m).padStart(2, '0');
  }
  function digital(h, m) { return h + ':' + String(m).padStart(2, '0'); }
  function wrap(h) { return ((h - 1) % 12 + 12) % 12 + 1; }
  function time(l) {
    var t = l === 1 ? pick(['read', 'read', 'calendar']) : (l === 2 ? pick(['read', 'later', 'calendar']) : pick(['read', 'later', 'later']));
    var h = rnd(1, 12), m;
    if (t === 'read') {
      if (l === 1) {
        m = pick([0, 30]);
        return choice('What time does the clock show?', ART.clock(h, m), words(h, m), [words(h, 30 - m), words(wrap(h + 1), m), words(wrap(h - 1), m), words(wrap(h + 1), 30 - m)],
          'The short hand shows the hour. The long hand shows the minutes. Long hand on 12 means o\'clock. On 6 means half past.',
          'The long hand is on ' + (m === 0 ? '12' : '6') + ' and the short hand is ' + (m === 0 ? 'on ' + h : 'between ' + h + ' and ' + wrap(h + 1)) + ', so it is ' + words(h, m) + '.');
      }
      if (l === 2) {
        m = pick([15, 45, 15, 45, 0, 30]);
        var dis = [words(h, 60 - m === 60 ? 0 : (m === 15 ? 45 : m === 45 ? 15 : m)), words(wrap(h + 1), m), words(wrap(h - 1), m), words(h, m === 0 ? 30 : 0)];
        return choice('What time does the clock show?', ART.clock(h, m), words(h, m), dis,
          'Long hand on 3 means quarter past. On 9 means quarter to the next hour.',
          'The long hand is on ' + ({ 0: 12, 15: 3, 30: 6, 45: 9 })[m] + ', so it is ' + words(h, m) + (m === 45 ? ' (the same as ' + digital(h, 45) + ')' : '') + '.');
      }
      m = 5 * rnd(1, 11);
      var swapH = Math.round(m / 5) || 12, swapped = digital(swapH, (h % 12) * 5);
      return choice('What time does the clock show?', ART.clock(h, m), digital(h, m), [swapped, digital(wrap(h + 1), m), digital(h, (m + 5) % 60), digital(wrap(h - 1), m)],
        'Count by fives around the clock for the minutes. The hour is the number the short hand has just passed.',
        'The long hand points to ' + (m / 5) + ', which is ' + m + ' minutes. The short hand has just passed ' + h + '. So it is ' + digital(h, m) + '.');
    }
    if (t === 'later') {
      if (l === 2) {
        var k = rnd(1, 4);
        return choice("It is " + h + " o'clock. What time will it be in " + k + ' hour' + (k > 1 ? 's' : '') + '?', ART.clock(h, 0), words(wrap(h + k), 0), [words(wrap(h + k + 1), 0), words(wrap(h + k - 1), 0), words(wrap(h - k), 0), words(wrap(h + k), 30)],
          'Count on ' + k + ' from ' + h + ' around the clock. After 12 comes 1.', 'Counting on ' + k + ' hour' + (k > 1 ? 's' : '') + ' from ' + h + " o'clock gets to " + words(wrap(h + k), 0) + '.');
      }
      m = 5 * rnd(0, 11); var dur = pick([15, 30, 45, 90]), endM = (m + dur) % 60, endH = wrap(h + Math.floor((m + dur) / 60));
      var durTxt = dur === 90 ? '1 hour and 30 minutes' : dur + ' minutes';
      return choice('A show starts at ' + digital(h, m) + ' and goes for ' + durTxt + '. What time does it finish?', '', digital(endH, endM),
        [digital(endH, (endM + 15) % 60), digital(wrap(endH + 1), endM), digital(h, (m + dur) % 60), digital(endH, (endM + 45) % 60)],
        'Count on in jumps: 15 minutes is a quarter of the way around the clock. 60 minutes is one hour.',
        digital(h, m) + ' plus ' + durTxt + ' is ' + digital(endH, endM) + '.');
    }
    var days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    var months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    var q = pick(['week', 'year', 'dayAfter', 'yesterday', 'monthAfter', 'fortnight']), i;
    if (q === 'week') return choice('How many days are in one week?', '', '7', ['5', '6', '10', '12'], 'Say the days of the week and count them.', 'Monday to Sunday is 7 days.');
    if (q === 'year') return choice('How many months are in one year?', '', '12', ['7', '10', '52', '365'], 'Say the months, January to December, and count them.', 'January to December is 12 months.');
    if (q === 'fortnight') return choice('How many days are in a fortnight?', '', '14', ['7', '10', '12', '15'], 'A fortnight is two weeks.', 'Two weeks: 7 + 7 = 14 days.');
    if (q === 'dayAfter') { i = rnd(0, 6); return choice('What day comes after ' + days[i] + '?', '', days[(i + 1) % 7], [days[(i + 6) % 7], days[(i + 2) % 7], days[(i + 3) % 7]], 'Say the days in order.', days[(i + 1) % 7] + ' comes after ' + days[i] + '.'); }
    if (q === 'yesterday') { i = rnd(0, 6); return choice('If today is ' + days[i] + ', what day was yesterday?', '', days[(i + 6) % 7], [days[(i + 1) % 7], days[(i + 5) % 7], days[(i + 2) % 7]], 'Yesterday is the day before today.', 'The day before ' + days[i] + ' is ' + days[(i + 6) % 7] + '.'); }
    i = rnd(0, 11);
    return choice('Which month comes after ' + months[i] + '?', '', months[(i + 1) % 12], [months[(i + 11) % 12], months[(i + 2) % 12], months[(i + 3) % 12]], 'Say the months in order.', months[(i + 1) % 12] + ' comes after ' + months[i] + '.');
  }

  /* ---------- 8. Shape and measurement ---------- */
  var SHAPES = [{ n: 3, name: 'triangle' }, { n: 4, name: 'square' }, { n: 4, name: 'rectangle', rect: true }, { n: 6, name: 'hexagon' }, { n: 5, name: 'pentagon' }, { n: 8, name: 'octagon' }];
  function shapeMeasure(l) {
    var t = pick(['2d', '2d', '3d', 'units', l === 1 ? 'units' : (l === 2 ? 'longest' : 'perimeter')]);
    if (t === '2d') {
      var pool = SHAPES.slice(0, l === 1 ? 4 : (l === 2 ? 5 : 6)), s = pick(pool), ask = pick(['sides', 'corners', 'name']);
      var pic = ART.polygon(s.n, s.rect);
      if (ask === 'name') return choice('What is this shape called?', pic, s.name, pool.map(function (x) { return x.name; }).filter(function (nm) { return !(s.name === 'square' && nm === 'rectangle'); }).concat(['circle', 'oval']),
        'Count the sides. 3 = triangle, 4 = square or rectangle, 5 = pentagon, 6 = hexagon, 8 = octagon.', 'It has ' + s.n + ' sides, so it is a ' + s.name + '.');
      return input('How many ' + ask + ' does this shape have?', pic, s.n, 'Put your finger on one ' + (ask === 'sides' ? 'side' : 'corner') + ' and count around.', 'A ' + s.name + ' has ' + s.n + ' sides and ' + s.n + ' corners.');
    }
    if (t === '3d') {
      var qs = [
        ['A ball is shaped like a…', 'sphere', ['cube', 'cone', 'cylinder'], 'Which shape is round all over?', 'A ball is a sphere: round all over, with no flat faces.'],
        ['A tin of soup is shaped like a…', 'cylinder', ['cube', 'sphere', 'cone'], 'It has two flat circle ends and can roll.', 'A tin is a cylinder: two circle faces and a curved side.'],
        ['An ice-cream cone is shaped like a…', 'cone', ['cylinder', 'pyramid', 'sphere'], 'It has one circle and comes to a point.', 'An ice-cream cone is a cone: a circle at one end and a point at the other.'],
        ['A dice is shaped like a…', 'cube', ['sphere', 'cylinder', 'cone'], 'All of its faces are squares.', 'A dice is a cube: 6 square faces.'],
        ['How many faces does a cube have?', '6', ['4', '8', '12'], 'Think of a dice: one face for each number.', 'A cube has 6 faces, like a dice.']
      ];
      if (l > 1) qs.push(['How many corners does a cube have?', '8', ['4', '6', '12'], 'Count 4 corners on top and 4 on the bottom.', 'A cube has 4 corners on top and 4 on the bottom: 8.']);
      if (l === 3) qs.push(['How many faces does a square-based pyramid have?', '5', ['4', '6', '8'], 'One square on the bottom, and triangles up the sides.', '1 square face + 4 triangle faces = 5 faces.']);
      var q = pick(qs);
      return choice(q[0], '', q[1], q[2], q[3], q[4]);
    }
    if (t === 'units') {
      var us = [
        ['the length of a pencil', 'centimetres'], ['the height of a door', 'metres'], ['the distance between two towns', 'kilometres'],
        ['how heavy a watermelon is', 'kilograms'], ['how much water fits in a bath', 'litres'], ['the length of your finger', 'centimetres'],
        ['the length of a swimming pool', 'metres']];
      var u = pick(us);
      return choice('Which unit would you use to measure ' + u[0] + '?', '', u[1], ['centimetres', 'metres', 'kilometres', 'kilograms', 'litres'],
        'Is it a length, a mass (how heavy), or how much liquid? Is it small or big?', 'You would measure ' + u[0] + ' in ' + u[1] + '.');
    }
    if (t === 'longest') {
      var ls = shuffle([rnd(20, 39), rnd(40, 59), rnd(60, 89)]), names = ['A', 'B', 'C'], max = Math.max.apply(null, ls);
      var html = '<div class="ribbons">' + ls.map(function (x, i) { return '<div><b>Ribbon ' + names[i] + '</b> ' + x + ' cm</div>'; }).join('') + '</div>';
      var lw = Math.random() < 0.5;
      var target = lw ? max : Math.min.apply(null, ls);
      return Object.assign(choice('Which ribbon is the ' + (lw ? 'longest' : 'shortest') + '?', html, 'Ribbon ' + names[ls.indexOf(target)], names.map(function (n) { return 'Ribbon ' + n; }),
        'Compare the numbers. The ' + (lw ? 'biggest' : 'smallest') + ' number of centimetres is the ' + (lw ? 'longest' : 'shortest') + '.', 'Ribbon ' + names[ls.indexOf(target)] + ' is ' + target + ' cm, the ' + (lw ? 'longest' : 'shortest') + '.'), { options: names.map(function (n) { return 'Ribbon ' + n; }) });
    }
    var w = rnd(4, 12), h2 = rnd(2, 8); if (h2 === w) h2--;
    return input('What is the distance all the way around this rectangle?', ART.rectLabelled(w, h2), 2 * (w + h2), 'Add up all four sides.', w + ' + ' + h2 + ' + ' + w + ' + ' + h2 + ' = ' + (2 * (w + h2)) + ' cm.');
  }

  /* ---------- 9. Data and chance ---------- */
  var FRUIT = [['🍎', 'apples'], ['🍌', 'bananas'], ['🍇', 'grapes'], ['🍓', 'strawberries'], ['🍊', 'oranges'], ['🍉', 'watermelon']];
  function dataChance(l) {
    var t = pick(['graph', 'graph', 'tally', 'chance']);
    if (t === 'graph') {
      var cats = shuffle(FRUIT).slice(0, 4), key = l === 3 ? 2 : 1, counts;
      do { counts = cats.map(function () { return rnd(1, 7) * key; }); } while (new Set(counts).size < 4);
      var html = '<div class="graph"><div class="graph-title">Our class\'s favourite fruit</div>' + cats.map(function (c, i) {
        return '<div class="graph-row"><span class="graph-label">' + c[0] + ' ' + c[1] + '</span><span class="graph-bar">' + '🙂'.repeat(counts[i] / key) + '</span></div>';
      }).join('') + '<div class="graph-key">Each 🙂 = ' + key + ' child' + (key > 1 ? 'ren' : '') + '</div></div>';
      var qt = pick(l === 1 ? ['count', 'most', 'least'] : ['count', 'most', 'more', 'more']), i = rnd(0, 3), j;
      if (qt === 'count') return input('How many children chose ' + cats[i][1] + '?', html, counts[i], key > 1 ? 'Each face counts as ' + key + '. Skip count by ' + key + '.' : 'Count the faces in that row.', counts[i] + ' children chose ' + cats[i][1] + '.');
      if (qt === 'most' || qt === 'least') {
        var target = qt === 'most' ? Math.max.apply(null, counts) : Math.min.apply(null, counts), idx = counts.indexOf(target);
        return Object.assign(choice('Which fruit was the ' + (qt === 'most' ? 'most' : 'least') + ' popular?', html, cats[idx][1], cats.map(function (c) { return c[1]; }),
          'Look for the ' + (qt === 'most' ? 'longest' : 'shortest') + ' row.', cats[idx][1].charAt(0).toUpperCase() + cats[idx][1].slice(1) + ' has the ' + (qt === 'most' ? 'longest' : 'shortest') + ' row.'), { options: cats.map(function (c) { return c[1]; }) });
      }
      do { j = rnd(0, 3); } while (j === i || counts[j] === counts[i]);
      var a = counts[i] > counts[j] ? i : j, b = a === i ? j : i;
      return input('How many more children chose ' + cats[a][1] + ' than ' + cats[b][1] + '?', html, counts[a] - counts[b], 'Find both numbers, then take the smaller away from the bigger.', counts[a] + ' − ' + counts[b] + ' = ' + (counts[a] - counts[b]) + '.');
    }
    if (t === 'tally') {
      var n = rnd(3, l === 1 ? 12 : 23);
      return input('What number do these tally marks show?', '<div class="tally-wrap">' + ART.tally(n) + '</div>', n, 'Each bundle with a line across is 5. Count by fives, then count on the rest.', Math.floor(n / 5) + ' bundles of 5 = ' + (Math.floor(n / 5) * 5) + ', plus ' + (n % 5) + ' more = ' + n + '.');
    }
    var red = rnd(0, 10), blue = 10 - red, ask = pick(['red', 'blue']);
    if (Math.random() < 0.35) { red = pick([0, 10]); blue = 10 - red; }
    if (red !== 0 && red !== 10 && Math.abs(red - blue) < 4) { red = pick([2, 8, 1, 9]); blue = 10 - red; }
    var cnt = ask === 'red' ? red : blue, word = cnt === 10 ? 'certain' : cnt === 0 ? 'impossible' : cnt > 5 ? 'likely' : 'unlikely';
    var bagHTML = '<div class="bag">' + '<span class="m red"></span>'.repeat(red) + '<span class="m blue"></span>'.repeat(blue) + '</div><div class="bag-cap">' + red + ' red, ' + blue + ' blue</div>';
    return choice('You pick one marble from this bag without looking. Picking a ' + ask + ' marble is…', bagHTML, word, ['certain', 'likely', 'unlikely', 'impossible'],
      'Certain means it will happen. Impossible means it can\'t happen. Lots of them = likely. Only a few = unlikely.',
      'There ' + (cnt === 1 ? 'is' : 'are') + ' ' + cnt + ' ' + ask + ' marble' + (cnt === 1 ? '' : 's') + ' out of 10, so it is ' + word + '.', { keepOrder: true, options: ['certain', 'likely', 'unlikely', 'impossible'] });
  }

  window.LQ_NUMERACY = [
    { id: 'nu-place', title: 'Place Value Pass', icon: '💎', treasure: { emoji: '💎', name: 'Place Value Crystal' }, gen: placeValue,
      learn: '<p>Where a digit sits tells you what it is worth.</p><div class="pv-table"><div><b>Hundreds</b><span>3</span></div><div><b>Tens</b><span>4</span></div><div><b>Ones</b><span>7</span></div></div><p>In <b>347</b>, the 3 is worth <b>300</b>, the 4 is worth <b>40</b> and the 7 is worth <b>7</b>.</p><p>347 = 300 + 40 + 7</p>' },
    { id: 'nu-addsub', title: 'Adding and Taking Away', icon: '⚖️', treasure: { emoji: '⚖️', name: 'Balancing Scales' }, gen: addSub,
      learn: '<p><b>Split strategy:</b> add the tens, then add the ones.</p><p class="worked">34 + 25<br>30 + 20 = 50<br>4 + 5 = 9<br>50 + 9 = <b>59</b></p><p><b>Taking away:</b> count on from the smaller number.</p><p class="worked">52 − 48: from 48, count on 2 to get to 50, then 2 more to 52. That\'s <b>4</b>.</p><p>Word clues: <i>more, altogether</i> → add. <i>left, gave away, how many more</i> → subtract.</p>' },
    { id: 'nu-patterns', title: 'Pattern Bridge', icon: '🌀', treasure: { emoji: '🌀', name: 'Spiral Fossil' }, gen: patterns,
      learn: '<p>A number pattern follows a <b>rule</b>. Find the jump between numbers.</p><div class="seq"><span class="stone">5</span><span class="stone">10</span><span class="stone">15</span><span class="stone">20</span><span class="stone q">?</span></div><p>Each number is 5 more, so the rule is <b>add 5</b>. Next comes <b>25</b>.</p><p>Patterns can go down too: 40, 37, 34, 31… the rule is <b>take away 3</b>.</p>' },
    { id: 'nu-multdiv', title: 'Equal Groups Grove', icon: '🍯', treasure: { emoji: '🍯', name: 'Equal Shares Honeypot' }, gen: multDiv,
      learn: '<p><b>Multiplying</b> means equal groups. 3 groups of 4 is 3 × 4.</p><div class="array" style="grid-template-columns:repeat(4,auto)">' + '<span>⭐</span>'.repeat(12) + '</div><p>Skip count by 4, three times: 4, 8, <b>12</b>. So 3 × 4 = 12.</p><p><b>Dividing</b> means sharing equally. 12 shared between 3 is 12 ÷ 3 = <b>4</b> each.</p>' },
    { id: 'nu-fractions', title: 'Fraction Falls', icon: '🥧', treasure: { emoji: '🥧', name: 'Fraction Pie' }, gen: fractions,
      learn: '<p>A fraction is part of a whole cut into <b>equal</b> parts.</p><div class="learn-row">' + ART.fraction('circle', 4, 1, '#8B6FD6') + '<div class="frac-big"><span>1</span><span>4</span></div></div><p>The bottom number is how many equal parts. The top number is how many we have. This is <b>one quarter</b>.</p><p>Half of 10 = split 10 into 2 equal groups = <b>5</b>.</p>' },
    { id: 'nu-money', title: 'Market Square', icon: '🪙', treasure: { emoji: '🪙', name: 'Lucky Gold Coin' }, gen: money,
      learn: '<p>Australian coins: <span class="purse inline">' + [5, 10, 20, 50, 100, 200].map(coin).join('') + '</span></p><p>100 cents = $1. Watch out: the <b>$2 coin is smaller</b> than the $1 coin!</p><p><b>Change:</b> count on from the price. A 70c lolly paid with $1: 70c + 30c = $1, so the change is <b>30c</b>.</p>' },
    { id: 'nu-time', title: 'Clocktower Climb', icon: '⏳', treasure: { emoji: '⏳', name: 'Hourglass of Time' }, gen: time,
      learn: '<div class="learn-row">' + ART.clock(4, 30) + '<div><p>The <b>short hand</b> shows the hour. The <b>long hand</b> shows the minutes.</p><p>Long hand on 12 = o\'clock<br>on 3 = quarter past<br>on 6 = half past<br>on 9 = quarter to</p></div></div><p>This clock shows <b>half past 4</b>, or 4:30.</p>' },
    { id: 'nu-shape', title: 'Shape and Measure Ridge', icon: '🔷', treasure: { emoji: '🔷', name: 'Shape Shard' }, gen: shapeMeasure,
      learn: '<p><b>2D shapes:</b> triangle 3 sides, square and rectangle 4, pentagon 5, hexagon 6, octagon 8.</p><p><b>3D objects:</b> cube (dice), sphere (ball), cylinder (tin), cone (ice-cream cone).</p><p><b>Units:</b> small lengths in centimetres, bigger lengths in metres, long distances in kilometres. Heaviness in kilograms. Liquids in litres.</p>' },
    { id: 'nu-data', title: 'Chance Canyon', icon: '🎲', treasure: { emoji: '🎲', name: 'Lucky Dice' }, gen: dataChance,
      learn: '<p><b>Picture graphs</b>: count the pictures in each row. Check the key: sometimes one picture means 2.</p><p><b>Tally marks</b>: each bundle of 5 has a line across it.</p><div class="tally-wrap">' + ART.tally(7) + '</div><p>That is 5 + 2 = <b>7</b>.</p><p><b>Chance words:</b> certain → likely → unlikely → impossible.</p>' }
  ];
})();
