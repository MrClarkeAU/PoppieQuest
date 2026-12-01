/* Inkwell Tower: punctuation and grammar units (NAPLAN Language Conventions)
   and Writing Studio prompts.
   Item format: [question, sentence shown (or ''), answer, [options], explanation]. The answer must be one of the options. */
window.LQ_GRAMMAR = [
  {
    id: 'gr-capitals', title: 'Capitals and Full Stops', icon: '🔠',
    treasure: { emoji: '🖋️', name: 'Golden Nib' },
    learn: '<p>Every sentence starts with a <b>capital letter</b> and ends with a <b>full stop</b> (or a ? or !).</p><p>Names always start with a capital: people, places, days, months and special days.</p><p class="worked"><b>M</b>ia went to <b>P</b>erth on <b>M</b>onday in <b>J</b>une.</p><p>The word <b>I</b> is always a capital.</p>',
    items: [
      ['Which sentence is written correctly?', '', 'We went to the beach on Saturday.', ['We went to the beach on Saturday.', 'we went to the beach on Saturday.', 'We went to the beach on saturday.', 'we went to the Beach on saturday.'], 'Sentences start with a capital, and days of the week always have a capital.'],
      ['Which word in this sentence needs a capital letter?', 'My friend sam lives next door.', 'sam', ['sam', 'friend', 'lives', 'door'], 'Sam is a name, so it needs a capital S.'],
      ['Which word needs a capital letter?', 'On tuesday we had sport.', 'tuesday', ['tuesday', 'we', 'had', 'sport'], 'Days of the week always start with a capital: Tuesday.'],
      ['Which sentence is correct?', '', 'Mum and I went shopping.', ['Mum and I went shopping.', 'Mum and i went shopping.', 'mum and I went shopping.', 'Mum and I Went shopping.'], 'The word I is always a capital letter, and the sentence starts with a capital.'],
      ['This is really two sentences. Where should the first full stop go?', 'The cat slept in the sun it was very warm', 'after "sun"', ['after "sun"', 'after "cat"', 'after "slept"', 'after "very"'], 'The cat slept in the sun. It was very warm.'],
      ['Which two words in the middle need capital letters?', 'We flew to sydney in july.', 'sydney and july', ['sydney and july', 'flew and july', 'flew and sydney', 'to and in'], 'Places and months are names, so Sydney and July need capitals.'],
      ['Which sentence is correct?', '', 'Our teacher is Mr Jones.', ['Our teacher is Mr Jones.', 'Our teacher is mr jones.', 'our Teacher is Mr Jones.', 'Our teacher is Mr jones.'], 'Mr Jones is a name, so both parts need capitals.'],
      ['What is missing from this sentence?', 'The dog barked loudly', 'a full stop at the end', ['a full stop at the end', 'a question mark at the end', 'a capital letter for dog', 'a comma after dog'], 'It is a telling sentence, so it needs a full stop at the end.'],
      ['Which is written correctly?', '', 'the Swan River', ['the Swan River', 'the swan river', 'the Swan river', 'the swan River'], 'The Swan River is the name of a place, so both words need capitals.'],
      ['Which sentence is correct?', '', 'In December we have Christmas.', ['In December we have Christmas.', 'In december we have christmas.', 'in December we have Christmas.', 'In December We have Christmas.'], 'Months and special days are names: December, Christmas.']
    ]
  },
  {
    id: 'gr-endmarks', title: 'Questions and Exclamations', icon: '❓',
    treasure: { emoji: '📯', name: 'Echo Horn' },
    learn: '<p>A <b>question</b> asks something and ends with a <b>question mark ?</b><br>Question words: who, what, where, when, why, how, can, do, is.</p><p>An <b>exclamation</b> shows strong feeling (surprise, excitement, warning or shouting) and ends with an <b>exclamation mark !</b></p><p class="worked">Where is my hat<b>?</b> &nbsp; Watch out<b>!</b> &nbsp; I like hats<b>.</b></p>',
    items: [
      ['Which mark goes at the end?', 'Where is my hat', '?', ['.', '?', '!'], '"Where" asks a question, so it needs a question mark.'],
      ['Which mark goes at the end?', 'Watch out for that car', '!', ['.', '?', '!'], 'It is a warning shouted with strong feeling, so it needs an exclamation mark.'],
      ['Which mark goes at the end?', 'I had cereal for breakfast', '.', ['.', '?', '!'], 'It just tells you something, so it needs a full stop.'],
      ['Which mark goes at the end?', 'Can we go to the park', '?', ['.', '?', '!'], 'It is asking for permission, so it needs a question mark.'],
      ['Which mark goes at the end?', 'Wow, that is a huge spider', '!', ['.', '?', '!'], '"Wow" shows surprise, so it needs an exclamation mark.'],
      ['Which mark goes at the end?', 'How many legs does a spider have', '?', ['.', '?', '!'], '"How many" asks a question.'],
      ['Which mark goes at the end?', 'My brother is nine years old', '.', ['.', '?', '!'], 'It tells a fact, so it needs a full stop.'],
      ['Which mark goes at the end?', 'Ouch, that hurts', '!', ['.', '?', '!'], '"Ouch" shows strong feeling, so it needs an exclamation mark.'],
      ['Which sentence is a question?', '', 'Do you like apples?', ['Do you like apples?', 'I like apples.', 'Apples are red.', 'Eat your apple!'], 'It asks something and ends with a question mark.'],
      ['Which sentence is punctuated correctly?', '', 'What time is it?', ['What time is it?', 'What time is it.', 'what time is it?', 'What time is it'], 'It is a question, so it needs a capital at the start and a question mark at the end.'],
      ['Which mark goes at the end?', 'Why is the sky blue', '?', ['.', '?', '!'], '"Why" asks a question.']
    ]
  },
  {
    id: 'gr-commas', title: 'Commas in Lists', icon: '🧺',
    treasure: { emoji: '🧺', name: 'Picnic Basket of Plenty' },
    learn: '<p>When you list <b>three or more</b> things, put <b>commas</b> between them.</p><p>Use <b>and</b> before the last thing, with no comma before it.</p><p class="worked">I packed a hat<b>,</b> a towel <b>and</b> a drink.</p><p>Only two things? No comma needed: "cats and dogs".</p>',
    items: [
      ['Which sentence uses commas correctly?', '', 'I like apples, bananas and grapes.', ['I like apples, bananas and grapes.', 'I like, apples bananas and grapes.', 'I like apples bananas, and grapes.', 'I like apples, bananas, and, grapes.'], 'Commas go between the things in the list, and "and" joins the last two.'],
      ['Which sentence uses commas correctly?', '', 'We saw lions, tigers and bears.', ['We saw lions, tigers and bears.', 'We saw, lions, tigers and bears.', 'We saw lions tigers, and bears.', 'We, saw lions tigers and bears.'], 'Put a comma between lions and tigers, then use "and".'],
      ['Which sentence uses commas correctly?', '', 'Bring a pencil, a ruler and an eraser.', ['Bring a pencil, a ruler and an eraser.', 'Bring a pencil a ruler, and an eraser.', 'Bring, a pencil a ruler and an eraser.', 'Bring a pencil, a ruler, and, an eraser.'], 'Commas separate the list items: a pencil, a ruler and an eraser.'],
      ['Where is the missing comma?', 'My favourite colours are red blue and green.', 'after "red"', ['after "red"', 'after "blue"', 'after "are"', 'after "green"'], 'red, blue and green'],
      ['How many commas does this sentence need?', 'Mum bought milk eggs bread and cheese.', '2', ['2', '1', '3', '4'], 'milk, eggs, bread and cheese: 2 commas.'],
      ['Which sentence uses commas correctly?', '', 'On the farm there were cows, sheep, pigs and goats.', ['On the farm there were cows, sheep, pigs and goats.', 'On the farm there were cows sheep pigs, and goats.', 'On the farm, there were cows sheep pigs and goats.', 'On the farm there were cows, sheep pigs, and goats.'], 'cows, sheep, pigs and goats'],
      ['Where is the missing comma?', 'We played soccer tennis and cricket.', 'after "soccer"', ['after "soccer"', 'after "tennis"', 'after "played"', 'after "cricket"'], 'soccer, tennis and cricket'],
      ['Where is the missing comma?', 'I can see a bird a plane and a cloud.', 'after "bird"', ['after "bird"', 'after "see"', 'after "plane"', 'after "cloud"'], 'a bird, a plane and a cloud'],
      ['Which sentence needs NO comma?', '', 'I like cats and dogs.', ['I like cats and dogs.', 'I like cats dogs and birds.', 'We need milk eggs and flour.'], 'Only two things are listed, so "and" is enough.'],
      ['Which sentence uses commas correctly?', '', 'The flag is red, white and blue.', ['The flag is red, white and blue.', 'The flag is red white, and blue.', 'The flag, is red white and blue.', 'The flag is, red white and blue.'], 'red, white and blue']
    ]
  },
  {
    id: 'gr-speech', title: 'Speech Marks', icon: '💬',
    treasure: { emoji: '🦜', name: 'Chatterbox Parrot' },
    learn: '<p><b>Speech marks</b> go around the <b>exact words</b> someone says.</p><p class="worked"><b>"</b>I\'m hungry,<b>"</b> said Leo.<br>Dad said, <b>"</b>Time for bed.<b>"</b></p><p>The speech marks hug the spoken words <b>and</b> the punctuation that goes with them. Books sometimes use single marks \' \' instead. Both are fine.</p>',
    items: [
      ['Which sentence uses speech marks correctly?', '', '"Let\'s go," said Mia.', ['"Let\'s go," said Mia.', '"Let\'s go, said Mia.', 'Let\'s go," said Mia.', '"Let\'s go, said" Mia.'], 'Mia\'s exact words are "Let\'s go," so the marks go around those words and the comma.'],
      ['Which sentence uses speech marks correctly?', '', 'Dad said, "Time for bed."', ['Dad said, "Time for bed."', 'Dad said, Time for "bed."', '"Dad said, Time for bed."', 'Dad "said, Time for bed."'], 'Dad\'s exact words are "Time for bed."'],
      ['Which words did Kai actually say?', '"Can I have a turn?" asked Kai.', 'Can I have a turn?', ['Can I have a turn?', 'asked Kai', 'Kai asked', 'I have a turn'], 'The words inside the speech marks are what Kai said.'],
      ['Which sentence uses speech marks correctly?', '', '"Look at that rainbow!" shouted Zara.', ['"Look at that rainbow!" shouted Zara.', '"Look at that rainbow! shouted Zara.', 'Look at that "rainbow!" shouted Zara.', '"Look at that rainbow!" shouted "Zara.'], 'Zara\'s exact words, with her exclamation mark, go inside the marks.'],
      ['Where should the speech marks go?', 'I love pizza, said Tom.', '"I love pizza," said Tom.', ['"I love pizza," said Tom.', '"I love pizza, said Tom."', 'I love "pizza," said Tom.', '"I love" pizza, said Tom.'], 'Tom said "I love pizza," so the marks go around those words.'],
      ['Which sentence uses speech marks correctly?', '', 'The teacher said, "Line up, please."', ['The teacher said, "Line up, please."', 'The teacher said, Line up, "please."', '"The teacher said, Line up, please."', 'The teacher "said, Line up, please."'], 'The teacher\'s exact words are "Line up, please."'],
      ['Which sentence has someone speaking?', '', '"Wait for me!" cried Isla.', ['"Wait for me!" cried Isla.', 'Isla waited for me.', 'Isla cried when she fell.', 'Isla is my friend.'], 'The speech marks show Isla\'s exact words.'],
      ['Which sentence uses speech marks correctly?', '', '"Where are my shoes?" asked Ruby.', ['"Where are my shoes?" asked Ruby.', '"Where are my shoes? asked Ruby."', 'Where are my shoes? "asked Ruby."', '"Where are" my shoes? asked Ruby.'], 'Ruby\'s question, with its question mark, goes inside the marks.'],
      ['Who is speaking?', '"I\'m the fastest," said Ethan to Lily.', 'Ethan', ['Ethan', 'Lily', 'nobody', 'the teacher'], '"said Ethan" tells you Ethan is speaking. He is talking to Lily.'],
      ['Which sentence uses speech marks correctly?', '', 'Grandma whispered, "Sweet dreams."', ['Grandma whispered, "Sweet dreams."', 'Grandma "whispered, Sweet dreams."', 'Grandma whispered, Sweet "dreams."', '"Grandma whispered, Sweet dreams."'], 'Grandma\'s exact words are "Sweet dreams."']
    ]
  },
  {
    id: 'gr-apostrophes', title: 'Apostrophes', icon: '🧩',
    treasure: { emoji: '🧩', name: 'Puzzle Piece of Shortcuts' },
    learn: '<p>Apostrophes have two jobs:</p><p><b>1. Short forms</b>: the apostrophe sits where letters are missing.</p><p class="worked">do not → don<b>\'</b>t &nbsp; I am → I<b>\'</b>m &nbsp; it is → it<b>\'</b>s &nbsp; can not → can<b>\'</b>t</p><p><b>2. Belonging</b>: \'s shows something belongs to someone.</p><p class="worked">the dog<b>\'s</b> bone = the bone that belongs to the dog</p>',
    items: [
      ["What is the short way to write 'do not'?", '', "don't", ["don't", 'dont', "do'nt", 'don,t'], "The apostrophe goes where the o in 'not' is missing: don't."],
      ["What is the short way to write 'I am'?", '', "I'm", ["I'm", 'Im', "I'am", 'Ima'], "The apostrophe takes the place of the a: I'm."],
      ["What is the short way to write 'can not'?", '', "can't", ["can't", 'cant', "ca'nt", "can'not"], "can't"],
      ["What is the short way to write 'it is'?", '', "it's", ["it's", 'its', "its'", "i'ts"], "The apostrophe replaces the i in 'is': it's."],
      ["What is the short way to write 'we are'?", '', "we're", ["we're", 'were', "wer'e", "we'ar"], "we're (were without an apostrophe is a different word)"],
      ['Which shows the bone belongs to the dog?', '', "the dog's bone", ["the dog's bone", 'the dogs bone', 'the dog,s bone', "the dogs's bone"], "Add 's to show belonging: the dog's bone."],
      ['Which sentence is correct?', '', "Mia's hat is red.", ["Mia's hat is red.", 'Mias hat is red.', 'Mia,s hat is red.', "Mias' hat is red."], "The hat belongs to Mia: Mia's hat."],
      ["What does 'she'll' mean?", '', 'she will', ['she will', 'she is', 'she all', 'she shall not'], "she'll is short for she will."],
      ["Which word is the short form of 'they are'?", '', "they're", ["they're", 'there', 'their', 'theyre'], "they're = they are. There and their are different words."],
      ['Which sentence is correct?', '', "I can't find Dad's keys.", ["I can't find Dad's keys.", 'I cant find Dads keys.', "I can't find Dads keys.", "I cant find Dad's keys."], "can't (short form) and Dad's (the keys belong to Dad) both need apostrophes."]
    ]
  },
  {
    id: 'gr-wordclass', title: 'Naming, Doing and Describing Words', icon: '🏷️',
    treasure: { emoji: '🏷️', name: "Word Sorter's Badge" },
    learn: '<p><b>Nouns</b> name a person, place or thing: girl, beach, ball.</p><p><b>Verbs</b> are doing or being words: run, jump, is.</p><p><b>Adjectives</b> describe nouns: big, fluffy, red.</p><p class="worked">The <b>fluffy</b> (adjective) <b>kitten</b> (noun) <b>jumped</b> (verb).</p>',
    items: [
      ['Which word in this sentence is a noun?', 'The happy puppy ran fast.', 'puppy', ['puppy', 'happy', 'ran', 'fast'], 'A puppy is a thing (an animal), so it is a noun.'],
      ['Which word in this sentence is a verb?', 'The happy puppy ran fast.', 'ran', ['ran', 'happy', 'puppy', 'the'], 'Ran is the doing word.'],
      ['Which word in this sentence is an adjective?', 'The happy puppy ran fast.', 'happy', ['happy', 'puppy', 'ran', 'the'], 'Happy describes the puppy.'],
      ['Which word in this sentence is a verb?', 'Ava jumped over the log.', 'jumped', ['jumped', 'Ava', 'log', 'over'], 'Jumped is what Ava did.'],
      ['Which word in this sentence is an adjective?', 'We ate a delicious pizza.', 'delicious', ['delicious', 'ate', 'pizza', 'we'], 'Delicious describes the pizza.'],
      ['Which word in this sentence is a noun?', 'The tall girl swam quickly.', 'girl', ['girl', 'tall', 'swam', 'quickly'], 'Girl names a person.'],
      ['Which word is an adjective?', '', 'shiny', ['shiny', 'sing', 'chair', 'quickly'], 'Shiny describes how something looks.'],
      ['Which word is a verb?', '', 'climb', ['climb', 'blue', 'table', 'soft'], 'Climb is something you can do.'],
      ['Which word is a noun?', '', 'kangaroo', ['kangaroo', 'slowly', 'jump', 'green'], 'A kangaroo is a thing (an animal).'],
      ['Which adjective fits the gap?', 'The ___ elephant stomped through the jungle.', 'enormous', ['enormous', 'stomped', 'jungle', 'slowly'], 'Enormous describes the elephant.'],
      ['Which word in this sentence is a verb?', 'The wind howled outside.', 'howled', ['howled', 'wind', 'the', 'outside'], 'Howled is what the wind did.']
    ]
  },
  {
    id: 'gr-tense', title: 'Yesterday and Today', icon: '🕰️',
    treasure: { emoji: '🕰️', name: 'Time-Turning Clock' },
    learn: '<p>Verbs change to show <b>when</b> something happens.</p><p class="worked">Today I <b>jump</b>. Yesterday I <b>jumped</b>. Tomorrow I <b>will jump</b>.</p><p>Some verbs change in special ways:<br>run → <b>ran</b>, go → <b>went</b>, see → <b>saw</b>, eat → <b>ate</b>, is → <b>was</b></p><p>Clue words: <i>yesterday, last week</i> = past. <i>now, today</i> = present. <i>tomorrow</i> = future.</p>',
    items: [
      ['Which word fits the gap?', 'Yesterday I ___ to the shops.', 'went', ['went', 'go', 'going', 'goes'], '"Yesterday" means the past. The past of go is went.'],
      ['Which word fits the gap?', 'Last night we ___ a movie.', 'watched', ['watched', 'watch', 'watching', 'watches'], '"Last night" is the past, so add -ed: watched.'],
      ['Which word fits the gap?', 'Tomorrow I ___ visit Nana.', 'will', ['will', 'did', 'was', 'were'], '"Tomorrow" is the future: I will visit.'],
      ['Which word fits the gap?', 'She ___ an apple for lunch yesterday.', 'ate', ['ate', 'eat', 'eated', 'eating'], 'The past of eat is ate (not eated).'],
      ['Which word fits the gap?', 'Right now, the baby ___ sleeping.', 'is', ['is', 'was', 'were', 'be'], '"Right now" is the present: the baby is sleeping.'],
      ['Which word fits the gap?', 'Last week, the boys ___ at the beach.', 'were', ['were', 'was', 'is', 'be'], 'Past, and more than one boy: were.'],
      ['Which sentence is correct?', '', 'Yesterday I saw a koala.', ['Yesterday I saw a koala.', 'Yesterday I see a koala.', 'Yesterday I seen a koala.', 'Yesterday I seeing a koala.'], 'The past of see is saw.'],
      ['Which word fits the gap?', 'Last year, my sister ___ in Year 4.', 'was', ['was', 'is', 'were', 'be'], 'Past, and one person: was.'],
      ['Which word fits the gap?', 'I ___ my homework before dinner yesterday.', 'finished', ['finished', 'finish', 'finishing', 'finishes'], '"Yesterday" is the past: finished.'],
      ['Which word fits the gap?', 'The children ___ happy when the bell rang.', 'were', ['were', 'was', 'is', 'are'], 'The bell rang (past), and there are many children: were.']
    ]
  },
  {
    id: 'gr-joining', title: 'Joining Words', icon: '🔗',
    treasure: { emoji: '🔗', name: 'Chain of Connection' },
    learn: '<p><b>Joining words</b> (conjunctions) connect ideas:</p><p class="worked"><b>and</b>: adds more<br><b>but</b>: shows something different<br><b>because</b>: gives a reason<br><b>so</b>: tells what happened as a result<br><b>or</b>: gives a choice</p><p>I wore a coat <b>because</b> it was cold. It was cold, <b>so</b> I wore a coat.</p>',
    items: [
      ['Choose the best joining word.', 'I wore my raincoat ___ it was raining.', 'because', ['because', 'but', 'or', 'so'], 'It was raining is the reason, so use because.'],
      ['Choose the best joining word.', 'It was raining, ___ I wore my raincoat.', 'so', ['so', 'because', 'but', 'or'], 'Wearing the raincoat is the result, so use so.'],
      ['Choose the best joining word.', "I like carrots ___ I don't like peas.", 'but', ['but', 'so', 'because', 'or'], 'Liking and not liking are different, so use but.'],
      ['Choose the best joining word.', 'Would you like juice ___ water?', 'or', ['or', 'but', 'because', 'so'], 'It is a choice, so use or.'],
      ['Choose the best joining word.', 'We went to the park ___ played on the swings.', 'and', ['and', 'but', 'because', 'or'], 'It adds what else happened, so use and.'],
      ['Choose the best joining word.', 'Leo was tired, ___ he kept running.', 'but', ['but', 'so', 'because', 'or'], 'You would expect him to stop, but he didn\'t. Use but.'],
      ['Choose the best joining word.', 'The plant died ___ nobody watered it.', 'because', ['because', 'so', 'or', 'and'], 'Nobody watering it is the reason: because.'],
      ['Choose the best joining word.', 'I was hungry, ___ I made a sandwich.', 'so', ['so', 'but', 'because', 'or'], 'Making a sandwich is the result: so.'],
      ['Which sentence makes the most sense?', '', 'I wore a hat because it was sunny.', ['I wore a hat because it was sunny.', 'It was sunny because I wore a hat.', 'I wore a hat but it was sunny.', 'I wore a hat or it was sunny.'], 'The sun is the reason for the hat.'],
      ['Choose the best joining word.', 'You can have a turn, ___ you have to wait.', 'but', ['but', 'or', 'so', 'because'], 'Having a turn and having to wait are different ideas: but.']
    ]
  },
  {
    id: 'gr-agree', title: 'Who and How Many?', icon: '👥',
    treasure: { emoji: '🤝', name: 'Friendship Bracelet' },
    learn: '<p><b>Pronouns</b> stand in for names so we don\'t repeat them: I, me, he, she, it, we, they, him, her, them.</p><p class="worked"><b>Mia</b> lost <b>her</b> pencil, so <b>she</b> borrowed mine.</p><p>Match the verb to <b>how many</b>:<br>The dog <b>is</b> barking. The dogs <b>are</b> barking.</p><p>Polite order: "Sam and <b>I</b> went." (not "me and Sam")</p>',
    items: [
      ['Which word fits the gap?', 'Mia lost her pencil, so ___ asked to borrow mine.', 'she', ['she', 'he', 'they', 'it'], 'Mia is one girl, so use she.'],
      ['Which word fits the gap?', 'Tom and Leo are brothers. ___ live next door.', 'They', ['They', 'He', 'She', 'It'], 'Tom and Leo are two people: They.'],
      ['Which word fits the gap?', 'The cup fell off the table and ___ broke.', 'it', ['it', 'he', 'they', 'she'], 'A cup is a thing, so use it.'],
      ['Which word fits the gap?', 'The dogs ___ barking.', 'are', ['are', 'is', 'was', 'am'], 'More than one dog: are.'],
      ['Which word fits the gap?', 'My sister ___ seven.', 'is', ['is', 'are', 'were', 'am'], 'One sister: is.'],
      ['Which word fits the gap?', 'Dad gave ___ a hug.', 'me', ['me', 'I', 'my', 'mine'], 'Dad gave the hug to me.'],
      ['Which word fits the gap?', 'Zara and I ___ best friends.', 'are', ['are', 'is', 'am', 'was'], 'Zara and I are two people: are.'],
      ['Which sentence is correct?', '', 'The birds are singing.', ['The birds are singing.', 'The birds is singing.', 'The bird are singing.', 'The birds am singing.'], 'More than one bird: are.'],
      ['Which word fits the gap?', 'There ___ three apples on the table.', 'are', ['are', 'is', 'was', 'am'], 'Three apples is more than one: are.'],
      ['Which word fits the gap?', 'Sam and ___ went to the shop.', 'I', ['I', 'me', 'my', 'us'], 'Take Sam away: "I went to the shop", so it is Sam and I.']
    ]
  }
];

/* Writing Studio: practice on paper. The game gives the prompt, a planner, a timer and a self-check. */
window.LQ_WRITING = {
  narrative: [
    { id: 'n-door', title: 'The Mysterious Door', icon: '🚪', text: 'One morning, you find a small green door at the bottom of your garden. It was never there before. What happens when you open it?' },
    { id: 'n-pet', title: 'The Talking Pet', icon: '🐾', text: 'Your pet suddenly starts talking. What does it say, and what happens next?' },
    { id: 'n-museum', title: 'Lost in the Museum', icon: '🦕', text: 'On a school excursion, you take a wrong turn in the museum, and the exhibits come to life.' },
    { id: 'n-backpack', title: 'The Wishing Backpack', icon: '🎒', text: 'Whatever you wish for appears in your backpack, but only once a day. Write about the day it all went wrong.' },
    { id: 'n-shrink', title: 'Tiny Me', icon: '🐜', text: 'You wake up and you are the size of an ant. Write a story about your adventure.' },
    { id: 'n-dragon', title: 'The Egg at the Beach', icon: '🥚', text: 'While building a sandcastle, you dig up a large, warm, glowing egg.' }
  ],
  persuasive: [
    { id: 'p-pets', title: 'Pets at School', icon: '🐶', text: 'Children should be allowed to bring their pets to school. Do you agree or disagree? Try to convince your reader.' },
    { id: 'p-lunch', title: 'Longer Lunchtime', icon: '🥪', text: 'Every school should have a longer lunchtime. Do you agree or disagree?' },
    { id: 'p-homework', title: 'No More Homework?', icon: '📚', text: 'Homework should be banned for primary school children. What do you think?' },
    { id: 'p-summer', title: 'The Best Season', icon: '☀️', text: 'Summer is the best season of the year. Do you agree or disagree?' },
    { id: 'p-bedtime', title: 'Choose Your Bedtime', icon: '🛏️', text: 'Children should be allowed to choose their own bedtime. Convince your reader.' },
    { id: 'p-screens', title: 'Screens at Dinner', icon: '📱', text: 'There should be no screens at the dinner table. Do you agree or disagree?' }
  ],
  planners: {
    narrative: [
      ['Beginning', 'Who is in your story? Where and when does it happen?'],
      ['Problem', 'What goes wrong, or what surprising thing happens?'],
      ['Events', 'What happens because of the problem? What do the characters try?'],
      ['Most exciting part', 'The big moment! How does it feel?'],
      ['Ending', 'How is the problem solved? How do the characters feel now?']
    ],
    persuasive: [
      ['My opinion', 'Do you agree or disagree? Say it clearly.'],
      ['Reason 1', 'Your strongest reason, with an example.'],
      ['Reason 2', 'Another reason, with an example.'],
      ['Reason 3', 'One more reason, with an example.'],
      ['Conclusion', 'Say your opinion again, in a strong way.']
    ]
  },
  checklists: {
    narrative: [
      'My story has a beginning, a problem and an ending.',
      'I described my characters and the setting so the reader can picture them.',
      'I used interesting words, not just "good", "nice" and "then".',
      'I started my sentences in different ways.',
      'I started a new paragraph for each new part of the story.',
      'I used capital letters, full stops and speech marks.',
      'I checked my spelling.'
    ],
    persuasive: [
      'I said my opinion clearly at the start.',
      'I gave at least three reasons.',
      'I explained each reason with an example.',
      'I used persuasive words like "should", "must" and "important".',
      'I used joining words like "because", "also" and "finally".',
      'I wrote a conclusion that says my opinion again.',
      'I used capital letters and full stops, and checked my spelling.'
    ]
  }
};
