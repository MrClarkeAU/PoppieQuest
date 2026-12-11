# Quest for the Four Lanterns

A fantasy RPG for Year 3 NAPLAN practice. The hero relights four lanterns by mastering:

- **Spellbound Caves**: 14 spelling-pattern units
- **Number Peaks**: 9 maths skills, with questions made fresh each time
- **Storywood**: 8 reading strategies, each with two original passages
- **Inkwell Tower**: 9 punctuation and grammar skills, plus a Writing Studio for practising stories and persuasive writing on paper

Plain HTML, CSS and JavaScript. No build step and no accounts. Progress is saved in the browser on each device.

## Put it on GitHub Pages

1. In this repository, go to **Settings → Pages**.
2. Set **Source** to *Deploy from a branch*, choose `main` and `/ (root)`, then save.
3. After a minute or two the site is live at `https://mrclarkeau.github.io/PoppieQuest/`.

## Password

- The default password is **lantern**. Change it before you share the link.
- To change it, open `tools/set-password.html` in a browser, type the new password, and paste the line it gives you into `js/config.js`.
- Each device stays unlocked after the first sign-in. To lock a device again, use **Parent corner → Lock site on this device**.
- This is a front-door lock, not real security. The files in a public repository can still be read by anyone who goes looking. Keep personal details out of the code.

## Parent corner

Tap the ⚙ in the top-right corner and set a 4-digit PIN. The parent corner shows:

- progress for every spell and skill
- the words she misspells most (the daily quest brings these back until she gets them right)
- read-aloud and voice settings
- a save code for moving progress between the laptop and the tablet
- a reset button

## Amazon Fire Kids tablet

1. In the Amazon Parent Dashboard, go to her profile and open **Settings → Fire Tablet Web Browser**.
2. Add the site address under the hand-selected websites option.
3. Open the site on the tablet once, then use the parent corner's **Test voice** button.
   - If you hear the voice, spelling dictation works as normal.
   - If it's silent, set **Spelling dictation** to *Look, cover, write*. She sees each word briefly and then writes it from memory.

## How the game works

- Every spell or skill has three steps: **Learn → Practise → Trial**.
  - Practise gives a clue after a wrong answer, then a second try.
  - The trial has no clues. She needs 6 out of 8 correct to pass and win a treasure.
- In Number Peaks she can go straight from Learn to the Trial. **Hero mode** adds extra-hard questions for double gold.
- When every unit in a region is mastered, the guardian's challenge opens. She needs 8 out of 10 correct to relight the lantern.
- Her dragon egg hatches the first time she passes a trial, and the dragon grows wings at hero level 6.
- Gold buys hats, cloaks and dragon accessories in the shop.
- The daily quest mixes review questions with words she has missed before. It gives a bonus chest once a day.

## The world, the house and rewards

- **The map starts dark and stormy.** Each region clears as she masters its units: colour returns, the rain stops and the clouds thin. Relighting a lantern plays a short moment on the map. When all four are lit, the sun comes out and a rainbow appears.
- **Her house in Hearthvale** (tap the village or **My house**) has 10 spots to decorate, from wallpaper and beds to fairy lights and a trophy shelf that shows her treasures. The magic mirror there changes her hero's look for free.
- **The shop** sells hats, things to hold, cloaks, tunics and dragon gear. Prices are set so there's always something to save for until March. You can change them in `js/data/shop.js`.
- **Her dragon** hatches at her first trial, grows wings at level 6 and becomes an adult at level 12. It gains a lasting trait for each lantern she relights.
- **The sticker book** in Treasures collects milestone stickers. A 💯 badge appears on any treasure she won with a perfect trial.
- **Bonus gold:** the parent corner has buttons to give her gold for real-world effort.

## Word Well (school tricky words)

Tap **Tricky words** on the map. These are the 76 tricky words from her school handbooks, kept in `js/data/tricky.js`, where you can add or change them.

- **Hearing and spelling:** she hears each word said on its own, then in a sentence, then on its own again, and types it.
- **Spaced practice:** if she spells a word right first time, it moves up a box. If she gets it wrong, it goes back to box 1. Box 1 words come back the next day, box 2 words after two days, and mastered words after five days. A word is mastered once she's spelt it right on three different days.
- **Mistakes:** after a mistake she sees the correct spelling with the tricky part highlighted, plus a memory tip. Then it's hidden and she spells it from memory.
- **Handwriting:** after each correct spelling, a pad appears where she can write the word with a finger or stylus. It has school-style lines and an optional dotted word to trace. You can switch the pad off in the parent corner.
- **Each day:** "Today's words" gives up to 10 words, with review words first, then up to 6 new ones.

## Writing Studio

Inside Inkwell Tower she picks a story or persuasive task, then:

1. Plans it on screen (or on paper).
2. Starts a timer and writes on paper.
3. Ticks a self-check list.

Afterwards, open the parent corner, read the piece with her and give 1 to 3 stars. Each star gives her gold.

## Natural voice (ElevenLabs)

The game reads aloud with the browser's built-in voice. If you record clips with ElevenLabs, the game uses those instead, and falls back to the browser voice for anything without a clip (mainly maths questions).

1. On your own computer, in this folder, check what would be recorded. This is free and sends nothing:
   `node tools/make-audio.mjs --dry-run`
2. Record a small test batch first:
   `ELEVENLABS_API_KEY=your_key node tools/make-audio.mjs --limit 10`
   The voice is set to Rachel – Warm. To use a different voice, add `ELEVENLABS_VOICE_ID=...`.
3. When you're happy with the voice, run it again without `--limit` to record the rest.
4. Open `audio/review.html` and listen. Re-record any bad clips with `--redo KEY1,KEY2`.
5. Commit the `audio` folder and `js/audio-manifest.js`, then push.

Your API key stays on your computer. Never put it in the repo. Record the clips once the content is final: if you change a word or sentence later, that clip needs recording again (the script only records what's missing).

## Editing content

- Spelling words: `js/data/spelling.js`. Each word is written as `"r[ai]n"`, with the brackets marking the pattern letters that get highlighted. Every example sentence must contain the word.
- Maths questions: `js/data/numeracy.js`. These are generated fresh each time, so the practice never runs out.
- Reading passages and questions: `js/data/reading.js`
- Grammar questions and writing prompts: `js/data/writing.js`
- Session lengths and pass marks: `js/config.js`.
