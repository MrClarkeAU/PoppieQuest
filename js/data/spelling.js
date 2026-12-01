/* Spellbound Caves: spelling pattern units (Year 2 to early Year 3).
   Word format: ["r[ai]n", "Sentence containing the word.", "wrong1", "wrong2", {extra}]
   Square brackets mark the pattern letters that get highlighted. Every sentence must contain the word.
   Add words or units freely: the game builds questions from this list. */
window.LQ_SPELLING = [
  {
    id: 'sp-magic-e', title: 'The Magic E Spell', icon: '🪄',
    treasure: { emoji: '🪄', name: 'Wand of Silent E' },
    rule: 'When a word ends in <b>e</b>, the e stays silent, but it makes the vowel before it <b>say its name</b>.',
    examples: 'cap → cap<mark>e</mark>, kit → kit<mark>e</mark>, hop → hop<mark>e</mark>, cub → cub<mark>e</mark>',
    hint: 'The silent e at the end makes the vowel say its name.',
    choices: null,
    words: [
      ['m[a]k[e]', "Let's make a sandcastle.", 'mak', 'maik'],
      ['c[a]k[e]', 'We had chocolate cake at the party.', 'cak', 'caik'],
      ['pl[a]n[e]', 'The plane flew over our house.', 'plaen', 'playn'],
      ['t[i]m[e]', 'It is time for bed.', 'tim', 'tiem'],
      ['b[i]k[e]', 'I rode my bike to the park.', 'bik', 'biek'],
      ['sl[i]d[e]', 'She went down the slide.', 'slied', 'slyde'],
      ['h[o]m[e]', 'We walked home after school.', 'hom', 'hoam'],
      ['st[o]n[e]', 'He threw a stone into the pond.', 'ston', 'stoan'],
      ['r[o]p[e]', 'Hold on tight to the rope.', 'rop', 'roap'],
      ['c[u]b[e]', 'Drop an ice cube into the drink.', 'cueb', 'kube']
    ]
  },
  {
    id: 'sp-ai-ay', title: 'The Rain and Play Spell', icon: '🌧️',
    treasure: { emoji: '🌧️', name: 'Raincloud Charm' },
    rule: '<b>ai</b> and <b>ay</b> both say the long <b>a</b> sound. Use <b>ai</b> in the middle of a word. Use <b>ay</b> at the end.',
    examples: 'r<mark>ai</mark>n, tr<mark>ai</mark>n, pl<mark>ay</mark>, d<mark>ay</mark>',
    hint: 'ai goes in the middle, ay goes at the end.',
    choices: ['ai', 'ay'],
    words: [
      ['r[ai]n', 'The rain made big puddles.', 'rayn', 'rane'],
      ['tr[ai]n', 'We caught the train to the city.', 'trayn', 'trane'],
      ['p[ai]nt', 'I will paint a picture.', 'paynt', 'paent'],
      ['sn[ai]l', 'A snail left a shiny trail.', 'snayl', 'snale'],
      ['w[ai]t', 'Please wait for me!', 'wayt', 'wate'],
      ['d[ay]', 'Today is a sunny day.', 'dai', 'dae'],
      ['pl[ay]', 'Can you come out to play?', 'plai', 'plae'],
      ['st[ay]', 'Our cat likes to stay inside.', 'stai', 'stae'],
      ['aw[ay]', 'The bird flew away.', 'awai', 'awae'],
      ['tr[ay]', 'Put the cups on the tray.', 'trai', 'trae']
    ]
  },
  {
    id: 'sp-ee-ea', title: 'The Green Leaf Spell', icon: '🍃',
    treasure: { emoji: '🍃', name: 'Evergreen Leaf' },
    rule: '<b>ee</b> and <b>ea</b> both say the long <b>e</b> sound. There is no easy rule for which one to use, so picture the word in your head. Tip: lots of things found in nature use <b>ee</b> (tree, bee, seed).',
    examples: 'tr<mark>ee</mark>, sl<mark>ee</mark>p, b<mark>ea</mark>ch, dr<mark>ea</mark>m',
    hint: 'Picture the word. Is it ee like tree, or ea like leaf?',
    choices: ['ee', 'ea'],
    words: [
      ['tr[ee]', 'A koala sat in the gum tree.', 'trea', 'tre'],
      ['sl[ee]p', 'I sleep in a bunk bed.', 'sleap', 'slep'],
      ['gr[ee]n', 'Frogs are often green.', 'grean', 'gren'],
      ['f[ee]t', 'My feet are cold.', 'feit', 'fet'],
      ['wh[ee]l', 'The bike has a flat wheel.', 'wheil', 'whel'],
      ['b[ea]ch', 'We built a sandcastle at the beach.', 'beich', 'bech'],
      ['r[ea]d', 'I like to read before bed.', 'reid', 'rede'],
      ['dr[ea]m', 'I had a funny dream.', 'dreem', 'drem'],
      ['t[ea]ch', 'Can you teach me to swim?', 'teech', 'tech'],
      ['l[ea]f', 'A leaf fell from the tree.', 'leef', 'lef']
    ]
  },
  {
    id: 'sp-oa-ow', title: 'The Snow Boat Spell', icon: '⛵',
    treasure: { emoji: '⛵', name: 'Tiny Silver Boat' },
    rule: '<b>oa</b> and <b>ow</b> can both say the long <b>o</b> sound. Use <b>oa</b> in the middle of a word. Use <b>ow</b> at the end.',
    examples: 'b<mark>oa</mark>t, s<mark>oa</mark>p, sn<mark>ow</mark>, yell<mark>ow</mark>',
    hint: 'oa goes in the middle, ow goes at the end.',
    choices: ['oa', 'ow'],
    words: [
      ['b[oa]t', 'We sailed a boat on the lake.', 'bowt', 'bote'],
      ['c[oa]t', 'Put on your warm coat.', 'cowt', 'cote'],
      ['r[oa]d', 'Look both ways before you cross the road.', 'rowd', 'roed'],
      ['s[oa]p', 'Wash your hands with soap.', 'sowp', 'sope'],
      ['t[oa]st', 'I had toast for breakfast.', 'towst', 'tost'],
      ['sn[ow]', 'The mountain was covered in snow.', 'snoa', 'sno'],
      ['gr[ow]', 'Seeds grow into plants.', 'groa', 'gro'],
      ['sl[ow]', 'A turtle is very slow.', 'sloa', 'slo'],
      ['wind[ow]', 'Look out the window.', 'windoa', 'windo'],
      ['yell[ow]', 'The sun is bright yellow.', 'yelloa', 'yello']
    ]
  },
  {
    id: 'sp-igh-y', title: 'The Night Sky Spell', icon: '🌙',
    treasure: { emoji: '🌙', name: 'Moonlight Pendant' },
    rule: '<b>igh</b> and <b>y</b> can both say the long <b>i</b> sound. <b>igh</b> is often in the middle or at the end (night, high). <b>y</b> says long i at the end of short words (fly, sky).',
    examples: 'n<mark>igh</mark>t, l<mark>igh</mark>t, fl<mark>y</mark>, sk<mark>y</mark>',
    hint: 'Short word ending in the long i sound? Often y. In the middle? Try igh.',
    choices: ['igh', 'y'],
    words: [
      ['l[igh]t', 'Turn on the light.', 'lite', 'liet'],
      ['n[igh]t', 'Owls hunt at night.', 'nite', 'niet'],
      ['br[igh]t', 'The stars are bright tonight.', 'brite', 'briet'],
      ['h[igh]', 'The kite flew up high.', 'hy', 'hie'],
      ['r[igh]t', 'Write with your right hand.', 'riet', 'ryte'],
      ['fl[y]', 'Birds can fly.', 'fligh', 'flie'],
      ['sk[y]', 'The sky is blue.', 'skigh', 'skie'],
      ['cr[y]', 'Babies cry when they are hungry.', 'crigh', 'crie'],
      ['wh[y]', 'Why is the sea salty?', 'whigh', 'whie'],
      ['m[y]', 'This is my dog.', 'migh', 'mie']
    ]
  },
  {
    id: 'sp-ck', title: 'The Duck Clock Spell', icon: '🦆',
    treasure: { emoji: '🦆', name: 'Quacking Duck Whistle' },
    rule: 'Straight after a <b>short vowel</b> sound (like the a in back), the k sound is spelt <b>ck</b>.',
    examples: 'ba<mark>ck</mark>, du<mark>ck</mark>, so<mark>ck</mark>, po<mark>ck</mark>et',
    hint: 'Short vowel just before the k sound? Use ck.',
    choices: ['ck', 'k', 'c'],
    words: [
      ['ba[ck]', 'Put your bag on your back.', 'bak', 'bac'],
      ['du[ck]', 'The duck swam in the pond.', 'duk', 'duc'],
      ['ki[ck]', 'Kick the ball to me.', 'kik', 'kic'],
      ['so[ck]', 'I lost one sock.', 'sok', 'soc'],
      ['tru[ck]', 'A big truck went past.', 'truk', 'truc'],
      ['bla[ck]', 'My cat is black.', 'blak', 'blac'],
      ['clo[ck]', 'The clock on the wall is loud.', 'clok', 'cloc'],
      ['sti[ck]', 'The dog chased a stick.', 'stik', 'stic'],
      ['ro[ck]et', 'The rocket blasted into space.', 'roket', 'rocet'],
      ['po[ck]et', 'I have a coin in my pocket.', 'poket', 'pocet']
    ]
  },
  {
    id: 'sp-floss', title: 'The Fizzing Shell Spell', icon: '🐚',
    treasure: { emoji: '🐚', name: 'Fizzing Seashell' },
    rule: 'In short words, after a short vowel, <b>f, l, s</b> and <b>z</b> are usually <b>doubled</b> at the end.',
    examples: 'pu<mark>ff</mark>, be<mark>ll</mark>, gra<mark>ss</mark>, bu<mark>zz</mark>',
    hint: 'Short vowel, then f, l, s or z at the end? Double it!',
    gapMode: 'double',
    words: [
      ['pu[ff]', 'The dragon let out a puff of smoke.', 'puf', 'pufe'],
      ['cli[ff]', 'Stay away from the edge of the cliff.', 'clif', 'cliffe'],
      ['be[ll]', 'The school bell rang.', 'bel', 'bele'],
      ['fi[ll]', 'Fill the bucket with water.', 'fil', 'fiel'],
      ['she[ll]', 'I found a shell on the sand.', 'shel', 'shele'],
      ['gra[ss]', 'The grass is wet.', 'gras', 'grasse'],
      ['dre[ss]', 'She wore a red dress.', 'dres', 'dresse'],
      ['ki[ss]', 'Give Grandma a kiss.', 'kis', 'kisse'],
      ['bu[zz]', 'Bees buzz around the flowers.', 'buz', 'buzze'],
      ['fi[zz]', 'The lemonade began to fizz.', 'fiz', 'fizze']
    ]
  },
  {
    id: 'sp-ar-or', title: 'The Star Fort Spell', icon: '⭐',
    treasure: { emoji: '⭐', name: 'Fallen Star' },
    rule: '<b>ar</b> makes the sound in c<b>ar</b>. <b>or</b> makes the sound in f<b>or</b>k. Listen carefully to the middle of the word.',
    examples: 'c<mark>ar</mark>, st<mark>ar</mark>, f<mark>or</mark>k, st<mark>or</mark>m',
    hint: 'Does it sound like car (ar) or fork (or)?',
    choices: ['ar', 'or'],
    words: [
      ['c[ar]', 'We drove to the shops in the car.', 'cor', 'carr'],
      ['f[ar]m', 'Cows live on the farm.', 'farrm', 'fahm'],
      ['st[ar]', 'I made a wish on a star.', 'stor', 'starr'],
      ['p[ar]k', 'We played at the park.', 'parck', 'pahk'],
      ['sh[ar]k', 'A shark has sharp teeth.', 'shork', 'sharck'],
      ['f[or]k', 'Eat with a knife and fork.', 'fawk', 'forck'],
      ['h[or]se', 'The horse ran across the field.', 'hors', 'horce'],
      ['st[or]m', 'The storm made loud thunder.', 'stawm', 'storme'],
      ['sh[or]t', 'My little brother is short.', 'shawt', 'shorte'],
      ['sp[or]t', 'Netball is my favourite sport.', 'spawt', 'sporte']
    ]
  },
  {
    id: 'sp-er-ir-ur', title: 'The Purple Bird Spell', icon: '🪶',
    treasure: { emoji: '🪶', name: 'Purple Bird Feather' },
    rule: '<b>er</b>, <b>ir</b> and <b>ur</b> all make the same sound, like in h<b>er</b>, b<b>ir</b>d and t<b>ur</b>n. We learn which words use which by picturing them.',
    examples: 'h<mark>er</mark>, b<mark>ir</mark>d, g<mark>ir</mark>l, t<mark>ur</mark>n',
    hint: 'Picture the word: er, ir or ur?',
    choices: ['er', 'ir', 'ur'],
    words: [
      ['h[er]', 'This is her hat.', 'hur', 'hir'],
      ['sist[er]', 'My sister is seven.', 'sistur', 'sistir'],
      ['b[ir]d', 'A bird sang in the tree.', 'burd', 'berd'],
      ['g[ir]l', 'The girl kicked a goal.', 'gurl', 'gerl'],
      ['f[ir]st', 'I came first in the race.', 'furst', 'ferst'],
      ['sh[ir]t', 'He wore a blue shirt.', 'shurt', 'shert'],
      ['t[ur]n', "It's your turn.", 'tirn', 'tuhn'],
      ['b[ur]n', 'Be careful, a hot oven can burn you.', 'birn', 'bern'],
      ['h[ur]t', 'I hurt my knee.', 'hirt', 'hert'],
      ['p[ur]ple', 'Purple is my favourite colour.', 'perple', 'pirple']
    ]
  },
  {
    id: 'sp-ou-ow', title: 'The Cloud Tower Spell', icon: '☁️',
    treasure: { emoji: '☁️', name: 'Cloud in a Jar' },
    rule: '<b>ou</b> and <b>ow</b> can both make the "ow!" sound. <b>ou</b> is usually in the middle (cloud). <b>ow</b> is often at the end, or before n or l (cow, town, owl).',
    examples: 'cl<mark>ou</mark>d, h<mark>ou</mark>se, c<mark>ow</mark>, t<mark>ow</mark>n',
    hint: 'ou in the middle. ow at the end or before n or l.',
    choices: ['ou', 'ow'],
    words: [
      ['[ou]t', "Let's go out to play.", 'owt', 'aut'],
      ['cl[ou]d', 'A dark cloud covered the sun.', 'clowd', 'claud'],
      ['h[ou]se', 'Our house has a red door.', 'howse', 'hause'],
      ['m[ou]th', 'Open your mouth wide.', 'mowth', 'mauth'],
      ['r[ou]nd', 'A ball is round.', 'rownd', 'raund'],
      ['c[ow]', 'The cow said moo.', 'cou', 'cau'],
      ['t[ow]n', 'We live in a small town.', 'toun', 'taun'],
      ['d[ow]n', 'Sit down, please.', 'doun', 'daun'],
      ['br[ow]n', 'The dog has brown spots.', 'broun', 'braun'],
      ['fl[ow]er', 'I picked a flower for Mum.', 'flouer', 'flauer']
    ]
  },
  {
    id: 'sp-ing-ed', title: 'The Changing Word Spell', icon: '🔮', type: 'suffix',
    treasure: { emoji: '🔮', name: 'Shape-Shifting Orb' },
    rule: 'Adding <b>-ing</b> or <b>-ed</b>:<br>1. Most words: just add it. jump → jump<mark>ing</mark><br>2. Short vowel + one consonant at the end: <b>double</b> the last letter. hop → ho<mark>pp</mark>ing<br>3. Word ends in e: <b>drop the e</b>. make → mak<mark>ing</mark>',
    examples: 'jump → jumping, hop → hopping, make → making',
    hint: 'Just add it? Double the last letter? Or drop the e?',
    choices: null,
    words: [
      ['jump[ing]', 'We were jumping on the trampoline.', 'jumpping', 'jumpeing', { base: 'jump', suf: 'ing', why: 'Just add -ing.' }],
      ['play[ed]', 'We played in the rain.', 'playd', 'plaied', { base: 'play', suf: 'ed', why: 'Just add -ed.' }],
      ['ho[pp]ing', 'The frog was hopping.', 'hoping', 'hopeing', { base: 'hop', suf: 'ing', why: 'Short vowel + one consonant: double the p.' }],
      ['sto[pp]ed', 'The bus stopped at the corner.', 'stoped', 'stopt', { base: 'stop', suf: 'ed', why: 'Short vowel + one consonant: double the p.' }],
      ['ru[nn]ing', 'The dog is running fast.', 'runing', 'runeing', { base: 'run', suf: 'ing', why: 'Short vowel + one consonant: double the n.' }],
      ['mak[ing]', 'I am making a card.', 'makeing', 'makking', { base: 'make', suf: 'ing', why: 'Ends in e: drop the e, then add -ing.' }],
      ['smil[ed]', 'The baby smiled at me.', 'smileed', 'smilled', { base: 'smile', suf: 'ed', why: 'Ends in e: drop the e, then add -ed.' }],
      ['bak[ed]', 'Dad baked a cake.', 'bakeed', 'bakked', { base: 'bake', suf: 'ed', why: 'Ends in e: drop the e, then add -ed.' }],
      ['si[tt]ing', 'The cat is sitting on the mat.', 'siting', 'sitteing', { base: 'sit', suf: 'ing', why: 'Short vowel + one consonant: double the t.' }],
      ['lik[ed]', 'I liked the movie.', 'likeed', 'likked', { base: 'like', suf: 'ed', why: 'Ends in e: drop the e, then add -ed.' }]
    ]
  },
  {
    id: 'sp-plurals', title: 'The Many Things Spell', icon: '🎁', type: 'plural',
    treasure: { emoji: '🎁', name: 'Bottomless Box' },
    rule: 'To show <b>more than one</b>, usually add <b>s</b>: cat → cat<mark>s</mark>.<br>If a word ends in <b>s, x, sh, ch</b> or <b>z</b>, add <b>es</b>: box → box<mark>es</mark>. You can hear the extra "iz" sound!',
    examples: 'cat → cats, box → boxes, dish → dishes, lunch → lunches',
    hint: 'Ends in s, x, sh, ch or z? Add es. Otherwise add s.',
    choices: null,
    words: [
      ['cat[s]', 'Two cats sat on the fence.', 'cates', 'catz', { base: 'cat', suf: 's', why: 'Just add s.' }],
      ['box[es]', 'We packed the boxes into the car.', 'boxs', 'boxez', { base: 'box', suf: 'es', why: 'Ends in x, so add es.' }],
      ['dish[es]', 'I helped wash the dishes.', 'dishs', 'dishez', { base: 'dish', suf: 'es', why: 'Ends in sh, so add es.' }],
      ['fox[es]', 'Three foxes ran across the field.', 'foxs', 'foxis', { base: 'fox', suf: 'es', why: 'Ends in x, so add es.' }],
      ['bus[es]', 'The buses were full of people.', 'buss', 'busis', { base: 'bus', suf: 'es', why: 'Ends in s, so add es.' }],
      ['lunch[es]', 'We packed our lunches.', 'lunchs', 'lunchis', { base: 'lunch', suf: 'es', why: 'Ends in ch, so add es.' }],
      ['brush[es]', 'The paint brushes go in the jar.', 'brushs', 'brushis', { base: 'brush', suf: 'es', why: 'Ends in sh, so add es.' }],
      ['toy[s]', 'Put your toys away.', 'toyes', 'toyz', { base: 'toy', suf: 's', why: 'Just add s.' }],
      ['glass[es]', 'Fill the glasses with water.', 'glasss', 'glassis', { base: 'glass', suf: 'es', why: 'Ends in s, so add es.' }],
      ['wish[es]', 'She made three wishes.', 'wishs', 'wishis', { base: 'wish', suf: 'es', why: 'Ends in sh, so add es.' }]
    ]
  },
  {
    id: 'sp-tricky', title: 'The Tricky Word Spell', icon: '🗝️',
    treasure: { emoji: '🗝️', name: 'Key of Tricky Words' },
    rule: 'Some words don\'t follow the rules. We learn them with a <b>memory trick</b>. Look at the tricky part, say the trick, then picture the word.',
    examples: 's<mark>ai</mark>d, bec<mark>au</mark>se, fr<mark>ie</mark>nd, p<mark>eo</mark>ple',
    hint: 'Remember the memory trick for this word.',
    choices: null,
    words: [
      ['s[ai]d', 'Mum said it was time to go.', 'sed', 'sayd', { tip: 'said has "ai" in the middle, even though it sounds like "sed".' }],
      ['bec[au]se', 'I wore a hat because it was sunny.', 'becos', 'becuz', { tip: 'Big Elephants Can Always Understand Small Elephants.' }],
      ['fr[ie]nd', 'My best friend lives next door.', 'frend', 'freind', { tip: 'A friend is there to the END: fri + end.' }],
      ['p[eo]ple', 'Lots of people came to the show.', 'peple', 'peeple', { tip: 'People Eat Oranges: p-e-o.' }],
      ['c[oul]d', 'I could see the ocean.', 'cood', 'culd', { tip: 'O U Lucky Duck: c + o-u-l-d.' }],
      ['w[oul]d', 'Would you like a drink?', 'wud', 'whould', { tip: 'w + ould, just like could.' }],
      ['sh[oul]d', 'You should wear sunscreen.', 'shud', 'shood', { tip: 'sh + ould, just like could and would.' }],
      ['[o]nce', 'Once upon a time, a dragon lived in a cave.', 'wunce', 'wons', { tip: 'once starts with o, even though it sounds like "w".' }],
      ['wh[ere]', 'Where is my other shoe?', 'whear', 'wair', { tip: 'where has "here" hiding inside it: w + here.' }],
      ['d[oe]s', 'Does your dog like walks?', 'dus', 'duz', { tip: 'does has "oe" in the middle: d-o-e-s.' }]
    ]
  },
  {
    id: 'sp-homophones', title: 'The Sound-Alike Spell', icon: '🔔', type: 'homophone',
    treasure: { emoji: '🔔', name: 'Echo Bell' },
    rule: '<b>Homophones</b> sound the same but have different spellings and meanings. Think about what the sentence means, then choose.',
    hint: 'What does the sentence mean? Which word matches that meaning?',
    meanings: {
      their: 'belongs to them', there: 'a place (over there)', "they're": 'they are',
      to: 'going towards something', too: 'also, or too much', two: 'the number 2',
      here: 'this place', hear: 'listen with your ears',
      see: 'look with your eyes', sea: 'the ocean',
      know: 'have it in your head', no: 'the opposite of yes',
      where: 'which place?', wear: 'put on clothes',
      write: 'put words on paper', right: 'correct, or the opposite of left'
    },
    groups: [['there', 'their', "they're"], ['to', 'too', 'two'], ['here', 'hear'], ['see', 'sea'], ['know', 'no'], ['where', 'wear'], ['write', 'right']],
    items: [
      ['The children packed ___ bags.', 'their', ['there', 'their', "they're"]],
      ['Put the box over ___.', 'there', ['there', 'their', "they're"]],
      ['___ going to the beach today.', "They're", ['There', 'Their', "They're"]],
      ['I have ___ sisters.', 'two', ['to', 'too', 'two']],
      ['We walked ___ the shop.', 'to', ['to', 'too', 'two']],
      ['Can I come ___?', 'too', ['to', 'too', 'two']],
      ['Come over ___ and sit with me.', 'here', ['here', 'hear']],
      ['I can ___ the birds singing.', 'hear', ['here', 'hear']],
      ['We swam in the ___.', 'sea', ['see', 'sea']],
      ['I can ___ a rainbow!', 'see', ['see', 'sea']],
      ['Do you ___ the answer?', 'know', ['know', 'no']],
      ['What will you ___ to the party?', 'wear', ['where', 'wear']],
      ['Please ___ your name on the page.', 'write', ['write', 'right']],
      ['___ did you put the scissors?', 'Where', ['Where', 'Wear']]
    ]
  }
];
