#!/usr/bin/env node
/*
  Records the game's fixed lines (spelling dictation, Learn cards, stories, story intro)
  with ElevenLabs, so the game uses a natural voice instead of the browser's.

  Run it on your own computer, from the project folder. Your API key never goes into the repo.

    1. Check what it will record (free, nothing is sent):
         node tools/make-audio.mjs --dry-run

    2. Record (needs Node 18 or newer):
         ELEVENLABS_API_KEY=your_key node tools/make-audio.mjs

       Windows PowerShell:
         $env:ELEVENLABS_API_KEY="your_key"; node tools/make-audio.mjs

    3. Open audio/review.html in a browser and listen. To re-record bad clips:
         ... node tools/make-audio.mjs --redo key1,key2

    4. Commit the audio folder and js/audio-manifest.js, then push.

  Options:
    --dry-run        List what would be recorded and the character count. Sends nothing.
    --limit N        Record at most N new clips (handy for a first test).
    --redo k1,k2     Re-record these clips (keys are shown on the review page).
    --only spelling  Only record spelling dictation (cheapest, and the most important).
    --only tricky    Only record the Word Well (school tricky words).

  Environment:
    ELEVENLABS_API_KEY   required to record
    ELEVENLABS_VOICE_ID  optional, default pjRN70TpPrZwgTVcpRGt (Rachel - Warm)
    ELEVENLABS_MODEL     optional, default eleven_multilingual_v2
    ELEVENLABS_FORMAT    optional, default mp3_22050_32 (small files that sound fine for speech)
*/
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const flag = (name) => args.includes(name);
const val = (name) => { const i = args.indexOf(name); return i > -1 ? args[i + 1] : null; };

// Load the game's content exactly as the browser does
const ctx = { window: {}, console };
ctx.window.window = ctx.window;
vm.createContext(ctx);
for (const f of ['js/config.js', 'js/utils.js', 'js/art.js', 'js/data/spelling.js', 'js/data/numeracy.js', 'js/data/reading.js', 'js/data/writing.js', 'js/data/tricky.js', 'js/content.js']) {
  vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
}
const CT = ctx.window.LQ_CONTENT;
const norm = (t) => String(t).replace(/\s+/g, ' ').trim();
const keyFor = (t) => crypto.createHash('sha256').update(norm(t), 'utf8').digest('hex').slice(0, 16);

const allItems = CT.speakables().map((t) => ({ text: norm(t), key: keyFor(t) }));
let texts = CT.speakables();
if (val('--only') === 'tricky') {
  const t = [];
  CT.tricky.words.forEach((w) => { t.push(w.dictate, w.word); });
  texts = texts.filter((x) => t.includes(x));
} else if (val('--only') === 'spelling') {
  const dict = [];
  Object.values(CT.units).filter((u) => u.kind === 'spelling').forEach((u) => {
    if (u.words) u.words.forEach((w) => dict.push(w.word + '. ' + w.sentence + ' ' + w.word + '.'));
    u.examples.forEach((e) => dict.push(e.say));
  });
  texts = texts.filter((t) => dict.includes(t));
}

const audioDir = path.join(root, 'audio');
fs.mkdirSync(audioDir, { recursive: true });
const redo = new Set((val('--redo') || '').split(',').filter(Boolean));
const items = texts.map((t) => ({ text: norm(t), key: keyFor(t) }));
const todo = items.filter((it) => redo.has(it.key) || !fs.existsSync(path.join(audioDir, it.key + '.mp3')));
const chars = (list) => list.reduce((a, it) => a + it.text.length, 0);

console.log(`Lines in the game: ${items.length} (${chars(items).toLocaleString()} characters)`);
console.log(`To record now:     ${todo.length} (${chars(todo).toLocaleString()} characters)`);

if (flag('--dry-run')) {
  todo.slice(0, 15).forEach((it) => console.log(`  ${it.key}  ${it.text.slice(0, 90)}${it.text.length > 90 ? '…' : ''}`));
  if (todo.length > 15) console.log(`  …and ${todo.length - 15} more`);
  writeOutputs();
  process.exit(0);
}

const KEY = process.env.ELEVENLABS_API_KEY, VOICE = process.env.ELEVENLABS_VOICE_ID || 'pjRN70TpPrZwgTVcpRGt'; // default: Rachel - Warm
if (!KEY) {
  console.error('\nSet ELEVENLABS_API_KEY first (see the top of this file).');
  process.exit(1);
}
const MODEL = process.env.ELEVENLABS_MODEL || 'eleven_multilingual_v2';
const FORMAT = process.env.ELEVENLABS_FORMAT || 'mp3_22050_32';
const limit = val('--limit') ? parseInt(val('--limit'), 10) : Infinity;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

let done = 0;
for (const it of todo.slice(0, limit)) {
  for (let attempt = 1; attempt <= 3; attempt++) {
    const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE}?output_format=${FORMAT}`, {
      method: 'POST',
      headers: { 'xi-api-key': KEY, 'Content-Type': 'application/json', Accept: 'audio/mpeg' },
      body: JSON.stringify({ text: it.text, model_id: MODEL, voice_settings: { stability: 0.6, similarity_boost: 0.75 } })
    });
    if (res.ok) {
      fs.writeFileSync(path.join(audioDir, it.key + '.mp3'), Buffer.from(await res.arrayBuffer()));
      done++;
      process.stdout.write(`\r  recorded ${done}/${Math.min(todo.length, limit)}`);
      break;
    }
    const msg = await res.text();
    if (res.status === 429 && attempt < 3) { await sleep(5000 * attempt); continue; }
    console.error(`\nElevenLabs said ${res.status} for "${it.text.slice(0, 50)}": ${msg.slice(0, 300)}`);
    if (res.status === 404 || /voice/i.test(msg)) console.error('If the voice was not found, add "Rachel - Warm" to My Voices in ElevenLabs, then run this again.');
    if (res.status === 401) console.error('The API key was not accepted. Check it in ElevenLabs under your profile, API keys.');
    writeOutputs();
    process.exit(1);
  }
  await sleep(250);
}
console.log('\nDone.');
writeOutputs();

function writeOutputs() {
  // Manifest: which clips exist (the game only plays clips listed here)
  // Always list every clip that exists, not just the ones chosen with --only
  const present = allItems.filter((it) => fs.existsSync(path.join(audioDir, it.key + '.mp3')));
  const manifest = Object.fromEntries(present.map((it) => [it.key, 1]));
  fs.writeFileSync(path.join(root, 'js/audio-manifest.js'), 'window.LQ_AUDIO_FILES = ' + JSON.stringify(manifest) + ';\n');
  // Review page
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const rows = allItems.map((it) => {
    const has = present.includes(it);
    return `<tr><td><code>${it.key}</code></td><td>${esc(it.text)}</td><td>${has ? `<audio controls preload="none" src="${it.key}.mp3"></audio>` : '<i>not recorded</i>'}</td></tr>`;
  }).join('\n');
  fs.writeFileSync(path.join(audioDir, 'review.html'), `<!DOCTYPE html><html lang="en-AU"><head><meta charset="utf-8"><meta name="robots" content="noindex"><title>Audio review</title>
<style>body{font-family:system-ui,sans-serif;margin:20px}table{border-collapse:collapse;width:100%}td{border-bottom:1px solid #ddd;padding:6px;vertical-align:top}code{font-size:12px}</style></head>
<body><h1>Audio review</h1><p>${present.length} of ${allItems.length} lines recorded. Listen for odd pronunciation (for example "read" said as "red"). To re-record, run <code>node tools/make-audio.mjs --redo KEY1,KEY2</code>.</p>
<table>${rows}</table></body></html>\n`);
  console.log(`Manifest lists ${present.length} clips. Review page: audio/review.html`);
}
