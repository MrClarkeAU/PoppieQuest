/* Storywood: reading units. Each unit teaches one reading strategy.
   passages[0] is used for practice (with read-aloud), passages[1] for the trial (no read-aloud, like the real test).
   Question format: [question, answer, [options], hint, explain]. The answer must be one of the options. */
window.LQ_READING = [
  {
    id: 'rd-find', title: 'Who, What, Where?', icon: '🔎',
    treasure: { emoji: '🔍', name: 'Magnifying Glass of Truth' },
    learn: '<p>Many answers are <b>right there in the text</b>.</p><p>1. Find the key word in the question.<br>2. Look for that word in the text.<br>3. Read the sentences around it.</p><p class="worked">Question: <i>What colour was the bike?</i><br>Key word: <b>bike</b>. Find "bike" in the text and read the sentence: "She rode her <b>red</b> bike to school."</p>',
    passages: [
      {
        title: "Milo's Muddy Morning", type: 'story',
        html: "<p>On Saturday morning, Milo pulled on his yellow gumboots and ran outside. It had rained all night, and the backyard was full of puddles.</p><p>His dog, Biscuit, followed him to the biggest puddle near the lemon tree. Milo jumped in with a SPLASH! Muddy water flew everywhere. Biscuit barked and jumped in too.</p><p>'Milo!' called Mum from the back door. 'Your clean shorts!'</p><p>Milo looked down. His shorts were brown with mud, and so was Biscuit.</p><p>Mum laughed. 'Well, I suppose it's bath time for both of you.'</p><p>Biscuit hated baths. He ran and hid under the trampoline.</p>",
        questions: [
          ["What colour were Milo's gumboots?", 'yellow', ['yellow', 'brown', 'red', 'green'], 'Look at the very first sentence.', 'The first sentence says Milo pulled on his yellow gumboots.'],
          ['Where was the biggest puddle?', 'near the lemon tree', ['near the lemon tree', 'by the back door', 'under the trampoline', 'at the park'], 'Find the word "biggest" in the text.', 'The text says Biscuit followed him to the biggest puddle near the lemon tree.'],
          ['Why was the backyard full of puddles?', 'It had rained all night.', ['It had rained all night.', 'Mum used the hose.', 'Biscuit spilled his water.', 'The pool overflowed.'], 'Find the word "puddles".', 'The text says it had rained all night, and the backyard was full of puddles.'],
          ['Who called out from the back door?', 'Mum', ['Mum', 'Dad', 'Biscuit', "Milo's sister"], 'Find the words "back door".', "'Milo!' called Mum from the back door."],
          ['Where did Biscuit hide?', 'under the trampoline', ['under the trampoline', 'behind the lemon tree', 'in the bath', "under Milo's bed"], 'Look at the last sentence.', 'He ran and hid under the trampoline.']
        ]
      },
      {
        title: 'Echidnas', type: 'information',
        html: "<p>Echidnas are small Australian animals covered in sharp spines. They live in many places, from hot deserts to cool forests.</p><p>An echidna has a long, thin snout and no teeth. To catch food, it pokes its snout into ant nests and termite mounds. Then it flicks out its long, sticky tongue to grab the insects.</p><p>When an echidna feels scared, it digs straight down into the soil or curls into a spiky ball. This protects its soft belly.</p><p>Echidnas are very unusual mammals because they lay eggs. A baby echidna is called a puggle. It hatches from a tiny egg and lives in a pouch on its mother's belly until its spines start to grow.</p>",
        questions: [
          ["What covers an echidna's body?", 'sharp spines', ['sharp spines', 'smooth scales', 'feathers', 'thick shells'], 'Look at the first sentence.', 'Echidnas are covered in sharp spines.'],
          ['What do echidnas eat?', 'ants and termites', ['ants and termites', 'leaves and grass', 'small fish', 'berries'], 'Find the word "food".', 'It pokes its snout into ant nests and termite mounds to catch insects.'],
          ['How does an echidna catch its food?', 'It flicks out its long, sticky tongue.', ['It flicks out its long, sticky tongue.', 'It bites with its sharp teeth.', 'It chases insects up trees.', 'It digs up roots with its claws.'], 'Echidnas have no teeth. Read the second paragraph.', 'It flicks out its long, sticky tongue to grab the insects.'],
          ['What does an echidna do when it feels scared?', 'It digs down into the soil.', ['It digs down into the soil.', 'It climbs a tree.', 'It runs into the water.', 'It makes a loud noise.'], 'Find the word "scared".', 'When it feels scared, it digs straight down into the soil or curls into a spiky ball.'],
          ['What is a baby echidna called?', 'a puggle', ['a puggle', 'a joey', 'a cub', 'a chick'], 'Find the word "baby".', 'A baby echidna is called a puggle.'],
          ['Why are echidnas unusual mammals?', 'They lay eggs.', ['They lay eggs.', 'They can fly.', 'They live in the sea.', 'They sleep upside down.'], 'Find the word "unusual".', 'Echidnas are unusual mammals because they lay eggs.']
        ]
      }
    ]
  },
  {
    id: 'rd-words', title: 'Word Detective', icon: '🕵️',
    treasure: { emoji: '📜', name: 'Scroll of Secret Words' },
    learn: '<p>Found a word you don\'t know? Be a <b>word detective</b>!</p><p>1. Read the sentence before and after it.<br>2. Look for clues.<br>3. Try a word you know in its place. Does the sentence still make sense?</p><p class="worked">"The puppy was <b>exhausted</b> after running all day, so it fell asleep straight away."<br>Clues: running all day, fell asleep. So exhausted means <b>very tired</b>.</p>',
    passages: [
      {
        title: 'The Sandcastle Contest', type: 'story',
        html: "<p>Every summer, Wattle Bay holds a sandcastle contest. This year, Ava and her cousin Leo decided to enter.</p><p>They worked for hours. Leo dug a deep moat around the castle, and Ava built four tall towers. She decorated them with shells and seaweed.</p><p>Just before the judges arrived, a huge wave rushed up the beach. The children gasped. Would their castle be destroyed?</p><p>The water swirled into the moat and stopped. The castle was safe!</p><p>The judges were impressed. 'This castle is magnificent,' said one judge. 'The moat is very clever.' Ava and Leo won second prize, and they grinned all the way home.</p>",
        questions: [
          ['In the story, a moat is…', 'a ditch of water around a castle', ['a ditch of water around a castle', 'a tall tower', 'a kind of shell', 'a large wave'], 'Leo dug it around the castle, and water swirled into it.', 'Leo dug it around the castle and the wave filled it, so a moat is a ditch of water around a castle.'],
          ["'The children gasped.' Gasped means…", 'breathed in suddenly because they were shocked', ['breathed in suddenly because they were shocked', 'laughed loudly', 'fell asleep', 'sang a song'], 'A huge wave was rushing at their castle. How would you react?', 'They were shocked by the wave, so they breathed in suddenly.'],
          ["Which word means the same as 'destroyed'?", 'ruined', ['ruined', 'painted', 'built', 'finished'], 'They were worried the wave would knock the castle down.', 'Destroyed means ruined or wrecked.'],
          ["'This castle is magnificent.' Magnificent means…", 'very good and impressive', ['very good and impressive', 'very small', 'a bit messy', 'too wet'], 'The judges were impressed and gave them a prize.', 'The judges liked it a lot, so magnificent means very good and impressive.'],
          ["What does 'grinned' tell you about Ava and Leo?", 'They were happy.', ['They were happy.', 'They were tired.', 'They were cross.', 'They were worried.'], 'They had just won second prize.', 'To grin is to smile widely, so they were happy.']
        ]
      },
      {
        title: 'The Old Lighthouse', type: 'story',
        html: "<p>On the edge of the cliff stood an old lighthouse. Its white paint was peeling, and its windows were grimy with salt.</p><p>Zara and her grandpa climbed the narrow, winding staircase. There were one hundred and twelve steps. By the top, Zara was puffing.</p><p>'Look,' said Grandpa, pointing out to sea. 'Long ago, the light up here guided ships safely past the rocks.'</p><p>Zara peered through the dusty glass. Far away, a fishing boat bobbed on the waves.</p><p>'Is the light broken now?' she asked.</p><p>'No,' said Grandpa. 'It's automatic now. It switches on by itself when it gets dark. No one has to climb up here any more, except curious people like us.'</p>",
        questions: [
          ["The windows were 'grimy' with salt. Grimy means…", 'dirty', ['dirty', 'broken', 'shiny', 'open'], 'Later, the text says the glass was dusty.', 'Grimy means covered in dirt.'],
          ["A 'winding' staircase…", 'twists and turns', ['twists and turns', 'is very short', 'is made of glass', 'goes straight up'], 'Picture the stairs inside a round tower.', 'A winding staircase twists and turns as it goes up.'],
          ["'By the top, Zara was puffing.' This means she was…", 'out of breath', ['out of breath', 'laughing', 'cold', 'hungry'], 'She had just climbed 112 steps.', 'After climbing so many steps she was breathing hard: out of breath.'],
          ["The light 'guided' ships past the rocks. Guided means…", 'showed the way', ['showed the way', 'scared away', 'painted', 'sank'], 'The ships got past the rocks safely.', 'To guide is to show the way.'],
          ["'Zara peered through the dusty glass.' Peered means…", 'looked carefully', ['looked carefully', 'knocked', 'ran', 'shouted'], 'What did she see through the glass?', 'She looked carefully and saw a boat far away.'],
          ["The light is 'automatic'. This means it…", 'works by itself', ['works by itself', 'is very old', 'needs fixing', 'is turned off'], 'Read the sentence right after the word.', 'It switches on by itself, so automatic means it works by itself.']
        ]
      }
    ]
  },
  {
    id: 'rd-infer', title: 'Reading Between the Lines', icon: '💭',
    treasure: { emoji: '🪞', name: 'Mirror of Hidden Thoughts' },
    learn: '<p>Sometimes the writer doesn\'t tell you everything. You work it out!</p><p class="worked"><b>Clue in the text</b> + <b>what I already know</b> = <b>inference</b></p><p>"Jack\'s hands were shaking as he waited for his turn on stage."<br>Shaking hands + I know people shake when they are nervous = Jack is <b>nervous</b>.</p>',
    passages: [
      {
        title: 'The New Kid', type: 'story',
        html: "<p>On the first day of term, a new girl stood at the classroom door. She held her bag straps tightly and stared at her shoes.</p><p>'Everyone, this is Mei,' said Mrs Patel. 'She's just moved here from Darwin.'</p><p>Mei gave a tiny wave. Nobody waved back.</p><p>At lunch, Mei sat alone on the bench near the library, nibbling her sandwich slowly.</p><p>Ruby watched her for a moment. Then she picked up her skipping rope and walked over.</p><p>'Do you want to play?' Ruby asked. 'We need someone to turn the rope.'</p><p>Mei looked up. Her whole face lit up. 'Yes, please!'</p>",
        questions: [
          ['How was Mei feeling when she stood at the door?', 'nervous', ['nervous', 'angry', 'excited', 'sleepy'], 'She held her bag straps tightly and stared at her shoes.', 'Holding on tightly and looking down are clues that she was nervous.'],
          ['Why did Mei sit alone at lunch?', "She didn't have any friends at the school yet.", ["She didn't have any friends at the school yet.", 'She was in trouble.', 'She wanted to read in the library.', 'Mrs Patel told her to.'], 'She had just moved from Darwin.', "She was new, so she didn't know anyone yet."],
          ["'Her whole face lit up.' This shows Mei was…", 'delighted', ['delighted', 'embarrassed', 'confused', 'scared'], 'Someone had just asked her to play.', 'A face that "lights up" means a big happy smile: delighted.'],
          ['What kind of person is Ruby?', 'kind', ['kind', 'bossy', 'shy', 'selfish'], 'Think about what Ruby chose to do.', 'Ruby noticed Mei was alone and invited her to play. That is kind.'],
          ['What will most likely happen next?', 'Mei will play skipping with Ruby.', ['Mei will play skipping with Ruby.', 'Mei will go home.', 'Ruby will walk away.', 'Mei will go back to Darwin.'], "What did Mei say to Ruby's question?", "Mei said 'Yes, please!', so she will probably play with Ruby."]
        ]
      },
      {
        title: "Grandpa's Shed", type: 'story',
        html: "<p>Grandpa's shed smelled of sawdust and engine oil. Tools hung neatly on the wall, each one with its own outline drawn around it.</p><p>Kai picked up a small hammer. 'Can I help today?'</p><p>Grandpa looked at the hammer, then at Kai, and smiled. 'Your dad was about your age when he first used that.'</p><p>They spent all afternoon building a birdhouse. Kai hit his thumb twice, but he didn't cry. He just shook his hand and kept going.</p><p>When they finished, Kai held the birdhouse up to the light. One side was a bit wonky.</p><p>'It's perfect,' said Grandpa, and he hung it on the gum tree outside the kitchen window.</p><p>The next morning, Kai raced to the window before breakfast.</p>",
        questions: [
          ['How can you tell Grandpa likes to keep his shed tidy?', 'Each tool has its own place on the wall.', ['Each tool has its own place on the wall.', 'The shed smells of sawdust.', 'He built a birdhouse.', 'He has a gum tree.'], 'Read the first paragraph again.', 'Each tool hangs neatly with its own outline, so everything has a place.'],
          ['Why did Grandpa smile when Kai picked up the hammer?', "It reminded him of Kai's dad as a boy.", ["It reminded him of Kai's dad as a boy.", 'The hammer was broken.', 'Kai was holding it upside down.', 'He wanted to go inside.'], 'Read what Grandpa said next.', "Grandpa said Kai's dad used that hammer at the same age. It was a happy memory."],
          ["Kai hit his thumb but didn't cry and kept going. This shows he was…", 'determined', ['determined', 'angry', 'lazy', 'bored'], 'He did not give up.', 'Keeping going even when it hurt shows he was determined.'],
          ["Grandpa said the wonky birdhouse was 'perfect'. Why?", 'He was proud of what they made together.', ['He was proud of what they made together.', "He couldn't see the wonky side.", 'He wanted to sell it.', "He didn't like birds."], 'Think about how Grandpa feels about Kai.', 'It was not really perfect, but Grandpa was proud of their work together.'],
          ['Why did Kai race to the window the next morning?', 'To see if a bird had come to the birdhouse.', ['To see if a bird had come to the birdhouse.', 'To check the weather.', 'To find his hammer.', 'To wave to his dad.'], 'What can you see from the kitchen window?', 'The birdhouse hangs outside that window, so he wanted to see if a bird had moved in.'],
          ['Which word best describes Kai and Grandpa together?', 'close', ['close', 'unfriendly', 'bored', 'scared'], 'They spent the whole afternoon together and Grandpa was proud.', 'They enjoy each other\'s company: they are close.']
        ]
      }
    ]
  },
  {
    id: 'rd-order', title: 'First, Next, Last', icon: '🪜',
    treasure: { emoji: '🧭', name: 'Compass of Order' },
    learn: '<p>Things happen in an <b>order</b>. Look for time words:</p><p class="worked">first · next · then · after that · before · later · finally · on Monday…</p><p>Instructions (a <b>procedure</b>) often have numbered steps. Doing them in the wrong order can go very wrong!</p>',
    passages: [
      {
        title: 'How to Grow a Bean in a Jar', type: 'procedure',
        html: "<p><b>You will need:</b></p><ul><li>a clear glass jar</li><li>paper towel</li><li>water</li><li>a dried bean</li></ul><p><b>Steps:</b></p><ol><li>Fold the paper towel and push it inside the jar so it lines the sides.</li><li>Pour in a little water so the paper towel is damp, not soaking.</li><li>Slide the bean between the paper towel and the glass, about halfway down.</li><li>Put the jar in a warm, bright spot, but not in strong sun.</li><li>Check every day and add a few drops of water if the paper dries out.</li></ol><p>In about a week, a root will grow down and a shoot will grow up!</p>",
        questions: [
          ['What is the first step?', 'Fold the paper towel and push it inside the jar.', ['Fold the paper towel and push it inside the jar.', 'Pour in a little water.', 'Slide the bean in.', 'Put the jar in a warm spot.'], 'Look for step number 1.', 'Step 1 is to fold the paper towel and push it inside the jar.'],
          ['What do you do straight after pouring in the water?', 'Slide the bean between the paper towel and the glass.', ['Slide the bean between the paper towel and the glass.', 'Fold the paper towel.', 'Check it every day.', 'Put the jar in strong sun.'], 'Pouring water is step 2. What is step 3?', 'Step 3 comes after step 2: slide the bean in.'],
          ["Why is there a 'You will need' list?", 'So you can get everything ready before you start.', ['So you can get everything ready before you start.', 'To tell you how long it takes.', 'To show what the bean looks like.', 'To tell a story.'], 'When would you read this list?', 'It lists what to collect before you begin.'],
          ['How wet should the paper towel be?', 'damp, not soaking', ['damp, not soaking', 'completely dry', 'full of water', 'frozen'], 'Read step 2.', 'Step 2 says the paper towel should be damp, not soaking.'],
          ['How long until something grows?', 'about a week', ['about a week', 'about an hour', 'about a year', 'the next morning'], 'Read the last sentence.', 'In about a week, a root and a shoot will grow.']
        ]
      },
      {
        title: 'The Lost Library Book', type: 'story',
        html: "<p>On Monday, Noah borrowed a book about volcanoes from the school library. He read it on the bus home and then left it on the kitchen bench.</p><p>On Tuesday, he couldn't find it anywhere. He searched under his bed, inside his toy box and behind the couch.</p><p>On Wednesday, his little sister Isla walked past holding something red and rectangular.</p><p>'Isla! Is that my library book?'</p><p>Isla nodded. 'I was reading it to Teddy,' she said. Teddy was sitting on her bed with the book open on his lap.</p><p>On Thursday, Noah returned the book to the library, one day before it was due.</p>",
        questions: [
          ['What did Noah do first?', 'He borrowed a book about volcanoes.', ['He borrowed a book about volcanoes.', 'He searched under his bed.', 'He saw Isla with the book.', 'He returned the book.'], 'Look for the earliest day in the story.', 'On Monday, the first day, he borrowed the book.'],
          ['Where did Noah read the book?', 'on the bus home', ['on the bus home', 'in the library', 'in his bed', 'at school'], 'Read the first paragraph.', 'He read it on the bus home.'],
          ['When did Noah search for the book?', 'on Tuesday', ['on Tuesday', 'on Monday', 'on Wednesday', 'on Thursday'], 'Find the word "searched".', 'On Tuesday he searched under his bed, in his toy box and behind the couch.'],
          ['What happened just before Noah found the book?', 'Isla walked past holding something red.', ['Isla walked past holding something red.', 'He looked behind the couch.', 'He took it back to the library.', 'He read it on the bus.'], 'He found it on Wednesday. What happened first on Wednesday?', 'On Wednesday, Isla walked past holding something red, and then Noah realised it was his book.'],
          ['When was the book due back?', 'on Friday', ['on Friday', 'on Thursday', 'on Monday', 'on Wednesday'], 'He returned it on Thursday, one day before it was due.', 'One day after Thursday is Friday.'],
          ['Which list is in the right order?', 'borrowed → searched → found → returned', ['borrowed → searched → found → returned', 'searched → borrowed → found → returned', 'borrowed → found → searched → returned', 'found → borrowed → returned → searched'], 'Follow the days: Monday, Tuesday, Wednesday, Thursday.', 'Monday borrowed, Tuesday searched, Wednesday found, Thursday returned.']
        ]
      }
    ]
  },
  {
    id: 'rd-main', title: 'The Big Idea', icon: '💡',
    treasure: { emoji: '💡', name: 'Bright Idea Bulb' },
    learn: '<p>The <b>main idea</b> is what the whole text is <b>mostly</b> about.</p><p>Ask yourself: what is every paragraph talking about?</p><p>A good title often tells you the main idea. One small detail is <b>not</b> the main idea.</p><p class="worked">A text about how dogs need food, walks, baths and love is mostly about <b>how to look after a dog</b>, not just about baths.</p>',
    passages: [
      {
        title: 'Busy Bees', type: 'information',
        html: "<p>Bees are some of the hardest-working insects on Earth.</p><p>A honeybee hive can hold thousands of bees. There is one queen bee, who lays all the eggs. Most of the other bees are worker bees. They clean the hive, look after the babies and fly out to find food.</p><p>Worker bees visit flowers to collect a sweet juice called nectar. Back at the hive, they turn the nectar into honey, which the bees eat in winter.</p><p>When a bee finds lots of flowers, it does a special dance back at the hive. The dance shows the other bees which way to fly!</p><p>As bees move from flower to flower, they carry pollen. This helps plants make seeds and fruit. Without bees, we would have far fewer apples, pumpkins and almonds.</p>",
        questions: [
          ['What is this text mostly about?', 'how bees live and work', ['how bees live and work', 'how to make honey at home', 'why bees sting', 'the best flowers to grow'], 'What does every paragraph talk about?', 'Every paragraph is about bees and the jobs they do.'],
          ['Which would be the best new title?', 'The Amazing Work of Bees', ['The Amazing Work of Bees', 'My Favourite Fruit', 'How to Dance', 'Winter Is Coming'], 'Pick the title that fits the whole text.', 'The whole text is about the work bees do.'],
          ['What is the main idea of the paragraph about the dance?', 'Bees dance to show others where the flowers are.', ['Bees dance to show others where the flowers are.', 'Bees like music.', 'Bees dance in winter.', 'The queen bee dances all day.'], 'Find the word "dance".', 'The dance shows the other bees which way to fly to the flowers.'],
          ['Why are bees important to people?', 'They help plants make fruit and seeds.', ['They help plants make fruit and seeds.', 'They keep gardens tidy.', 'They scare away birds.', 'They make flowers grow taller.'], 'Read the last paragraph.', 'Bees carry pollen, which helps plants make seeds and fruit like apples.'],
          ['Who lays all the eggs in a hive?', 'the queen bee', ['the queen bee', 'the worker bees', 'the baby bees', 'the beekeeper'], 'Find the word "eggs".', 'There is one queen bee, who lays all the eggs.']
        ]
      },
      {
        title: 'The Recycling Rangers', type: 'recount',
        html: "<p>Last term, Room 7 became the Recycling Rangers.</p><p>It started when Oscar noticed the playground bins were overflowing with plastic bottles and paper. 'Most of this could be recycled,' he said.</p><p>The class made posters to teach everyone which bin to use: yellow for recycling, red for general rubbish and green for garden waste. They also put a recycling bin next to every classroom.</p><p>Each Friday, the Rangers checked the bins and counted the bottles. In the first week, they found 45 bottles in the wrong bin. By the last week, there were only 3!</p><p>The principal was so impressed that she gave Room 7 a certificate at assembly. Now the whole school is trying to beat their record.</p>",
        questions: [
          ['What is this text mostly about?', 'how one class helped their school recycle more', ['how one class helped their school recycle more', 'how to make a poster', 'why Oscar likes Fridays', 'what a principal does'], 'What does the whole text tell you about?', 'It tells how Room 7 helped the whole school recycle.'],
          ['What made the class start the project?', 'Oscar noticed the bins were full of things that could be recycled.', ['Oscar noticed the bins were full of things that could be recycled.', 'The principal asked them to.', 'They wanted a certificate.', 'It was a homework task.'], 'Read the second paragraph.', 'It started when Oscar noticed the overflowing bins.'],
          ['Which colour bin is for recycling?', 'yellow', ['yellow', 'red', 'green', 'blue'], 'Find the word "posters".', 'The posters said yellow for recycling.'],
          ['How many bottles were in the wrong bin in the first week?', '45', ['45', '3', '7', '42'], 'Find the words "first week".', 'In the first week, they found 45 bottles in the wrong bin.'],
          ['What does the count of only 3 bottles in the last week show?', 'The posters and bins were working.', ['The posters and bins were working.', 'The Rangers stopped checking.', 'Nobody drank from bottles.', 'The bins were broken.'], 'It went from 45 down to 3.', 'Fewer bottles in the wrong bin means the plan was working.'],
          ['Which would be the best title?', 'How Room 7 Changed Our School', ['How Room 7 Changed Our School', 'The Overflowing Bin', "Oscar's Favourite Poster", 'A Day at Assembly'], 'Which title fits the whole text, not just one part?', 'The whole text is about how Room 7 changed the school.']
        ]
      }
    ]
  },
  {
    id: 'rd-purpose', title: 'Why Did They Write It?', icon: '🎯',
    treasure: { emoji: '🎯', name: 'Arrow of Purpose' },
    learn: '<p>Writers always have a reason for writing:</p><p class="worked"><b>Entertain</b>: stories, poems, jokes<br><b>Inform</b>: facts about a topic<br><b>Persuade</b>: make you agree or do something<br><b>Instruct</b>: tell you how to do something</p><p>Clues: "You should…", "Don\'t miss…", "Everyone must…" = <b>persuade</b>. Numbered steps = <b>instruct</b>.</p>',
    passages: [
      {
        title: 'A Letter to the Principal', type: 'persuasive',
        html: "<p>Dear Principal,</p><p>Our playground needs more shade, and I think we should plant trees near the sandpit.</p><p>Firstly, our summers are very hot. Last week it was 38 degrees, and the slide was too hot to touch. Trees would keep us cool.</p><p>Secondly, shade protects our skin from the sun. Too much sun can harm us, even when we wear hats.</p><p>Finally, trees are good for the planet. They give birds a home and help make the air cleaner.</p><p>Please, can we plant some trees before next summer? I know everyone would love it.</p><p>Yours sincerely,<br>Priya, Year 3</p>",
        questions: [
          ['Why did Priya write this letter?', 'to persuade the principal to plant trees', ['to persuade the principal to plant trees', 'to tell a funny story', 'to explain how to plant a tree', 'to describe the sandpit'], 'What does Priya want to happen?', 'She gives reasons to convince the principal to plant trees. That is persuading.'],
          ['Which word does Priya use to start her second reason?', 'Secondly', ['Secondly', 'Firstly', 'Finally', 'Please'], 'Look at the start of the third paragraph.', 'Firstly, Secondly, Finally: Secondly starts the second reason.'],
          ['Which reason is about keeping cool?', 'Our summers are very hot.', ['Our summers are very hot.', 'Trees give birds a home.', 'Trees help make the air cleaner.', 'Everyone would love it.'], 'Find the word "cool".', 'Her first reason is that summers are very hot and trees would keep them cool.'],
          ['Why does Priya say the slide was too hot to touch?', 'to give an example that supports her reason', ['to give an example that supports her reason', 'to complain about the slide', 'to tell a joke', 'because she hurt her hand at home'], 'Does this make her reason stronger?', 'The hot slide is an example that proves summers are too hot without shade.'],
          ["'I know everyone would love it.' Why did Priya write this?", 'to make the idea sound popular', ['to make the idea sound popular', 'to say goodbye', 'to give a fact', 'to describe the trees'], 'Persuasive writers want you to think everyone agrees.', 'Saying everyone would love it makes the principal think the idea is popular.']
        ]
      },
      {
        title: 'Wattle Bay Kite Festival', type: 'advertisement',
        html: "<div class=\"poster\"><p class=\"poster-title\">🪁 WATTLE BAY KITE FESTIVAL 🪁</p><p><b>Sunday 14 March, 10 am to 3 pm</b><br>Wattle Bay Foreshore</p><p class=\"poster-big\">Fly high with us!</p><ul><li>Giant kites from all over the world</li><li>Kite-making tent for kids: FREE!</li><li>Sausage sizzle and ice creams</li><li>Prize for the most creative kite at 2 pm</li></ul><p>Don't miss the best day out of the year! Bring a hat, bring a friend and bring your biggest smile.</p><p><b>Entry: gold coin donation</b></p></div>",
        questions: [
          ['What is the main purpose of this text?', 'to get people to come to the festival', ['to get people to come to the festival', 'to teach you how to make a kite', 'to tell a story about a kite', 'to explain how wind works'], 'What does the poster want you to do?', 'It is trying to persuade people to come along.'],
          ['What kind of text is this?', 'an advertisement', ['an advertisement', 'a recipe', 'a letter', 'a poem'], 'Where would you see a text like this?', 'A poster telling you about an event and why to come is an advertisement.'],
          ['What time is the prize for the most creative kite?', '2 pm', ['2 pm', '10 am', '3 pm', '12 pm'], 'Find the word "prize".', 'The prize for the most creative kite is at 2 pm.'],
          ['What is free at the festival?', 'the kite-making tent for kids', ['the kite-making tent for kids', 'the ice creams', 'the giant kites', 'the sausage sizzle'], 'Find the word "FREE".', 'The kite-making tent for kids is free.'],
          ["'Don't miss the best day out of the year!' This sentence is…", 'an opinion to persuade you', ['an opinion to persuade you', 'a fact you can check', 'an instruction for making kites', 'a question'], 'Can you prove it is the best day of the year?', '"The best day" is an opinion. It is there to make you want to come.'],
          ['How much does it cost to get in?', 'a gold coin donation', ['a gold coin donation', 'nothing at all', '$10', '$2 per kite'], 'Look at the bottom of the poster.', 'Entry is a gold coin donation.']
        ]
      }
    ]
  },
  {
    id: 'rd-fact', title: 'Fact or Opinion?', icon: '🧐',
    treasure: { emoji: '🔦', name: 'Torch of Truth' },
    learn: '<p>A <b>fact</b> can be checked and proven true.<br>"A spider has eight legs."</p><p>An <b>opinion</b> is what someone thinks or feels. Other people might disagree.<br>"Spiders are the scariest animals."</p><p class="worked">Opinion clue words: <b>best, worst, should, I think, cute, boring, beautiful, everyone</b></p>',
    passages: [
      {
        title: 'Why Guinea Pigs Are the Best Pets', type: 'persuasive',
        html: "<p>Guinea pigs are the best pets you could ever have.</p><p>Guinea pigs are small animals that eat hay, vegetables and fruit. They need fresh water every day. In my opinion, they are much cuter than goldfish.</p><p>Guinea pigs like company, so it is good to keep two together. They make a squeaking sound called 'wheeking', especially when they hear the fridge open!</p><p>Some people think dogs are better, but dogs need a walk every day. I think guinea pigs are easier to look after. Everyone should have one.</p>",
        questions: [
          ['Which sentence is a fact?', 'Guinea pigs eat hay, vegetables and fruit.', ['Guinea pigs eat hay, vegetables and fruit.', 'Guinea pigs are the best pets.', 'They are much cuter than goldfish.', 'Everyone should have one.'], 'Which one could you check in a book about animals?', 'You can check what guinea pigs eat. The others are what the writer thinks.'],
          ['Which sentence is an opinion?', 'They are much cuter than goldfish.', ['They are much cuter than goldfish.', 'Guinea pigs need fresh water every day.', 'Guinea pigs make a sound called wheeking.', 'Dogs need a walk every day.'], 'Look for a word that is about feelings.', '"Cuter" is the writer\'s feeling. Someone else might think goldfish are cuter.'],
          ["Which word in 'the best pets' shows it is an opinion?", 'best', ['best', 'pets', 'the', 'guinea'], 'Check the opinion clue words.', '"Best" is an opinion word. Not everyone agrees on what is best.'],
          ['What is the writer trying to do?', 'convince you that guinea pigs are great pets', ['convince you that guinea pigs are great pets', 'tell you facts about goldfish', 'explain how to walk a dog', 'tell a story about a fridge'], 'Look at the first and last sentences.', 'The writer wants you to agree that guinea pigs are the best pets.'],
          ['When do guinea pigs often make the wheeking sound?', 'when they hear the fridge open', ['when they hear the fridge open', 'when they are asleep', 'when it rains', 'when they see a dog'], 'Find the word "wheeking".', 'They wheek especially when they hear the fridge open.']
        ]
      },
      {
        title: 'Our Class Trip to the Zoo', type: 'recount',
        html: "<p>On Thursday, our class went to the zoo. We travelled there by bus, and the trip took forty minutes.</p><p>First, we visited the orangutans. A baby orangutan swung from a rope above our heads. It was the funniest thing I have ever seen!</p><p>Next, we saw the giraffes. A zookeeper told us that a giraffe's tongue can be about half a metre long. That is nearly as long as my arm!</p><p>At lunchtime, we ate under a big fig tree. Zara's sandwich was stolen by a cheeky ibis.</p><p>I think the zoo is the most exciting place in the whole city. We should go every term.</p>",
        questions: [
          ['Which sentence is a fact?', 'The trip took forty minutes.', ['The trip took forty minutes.', 'It was the funniest thing I have ever seen.', 'The zoo is the most exciting place in the city.', 'We should go every term.'], 'Which one could be checked with a clock?', 'You could time the trip. The others are feelings or ideas.'],
          ['Which sentence is an opinion?', 'We should go every term.', ['We should go every term.', 'We travelled there by bus.', 'We ate under a big fig tree.', 'A baby orangutan swung from a rope.'], '"Should" is an opinion clue word.', '"We should go every term" is what the writer wants. Others might disagree.'],
          ["How could you check that a giraffe's tongue is about half a metre long?", 'look it up in a book or ask a zookeeper', ['look it up in a book or ask a zookeeper', 'ask a friend what they think', 'guess', 'it cannot be checked'], 'Facts can be checked using a reliable source.', 'A fact can be checked in a book or by asking an expert.'],
          ['Which animals did the class see first?', 'orangutans', ['orangutans', 'giraffes', 'an ibis', 'lions'], 'Find the word "First".', 'First, they visited the orangutans.'],
          ["What does 'cheeky' tell you about the ibis?", 'It was naughty and bold.', ['It was naughty and bold.', 'It was very shy.', 'It was asleep.', 'It was hurt.'], 'What did the ibis do?', 'It stole a sandwich, so it was naughty and bold.'],
          ['Which words tell you the last paragraph is an opinion?', 'I think', ['I think', 'On Thursday', 'At lunchtime', 'First'], 'Look at the start of the last paragraph.', '"I think" tells you it is the writer\'s opinion.']
        ]
      }
    ]
  },
  {
    id: 'rd-poems', title: 'Poems and Pages', icon: '📖',
    treasure: { emoji: '🎐', name: 'Wind Chime of Rhymes' },
    learn: '<p><b>Poems</b> use rhyme, rhythm and describing words to make pictures in your mind. "The trees swayed <b>like</b> dancing fans" compares two things.</p><p><b>Information pages</b> use:</p><p class="worked"><b>Headings</b>: titles for each part<br><b>Diagrams</b>: labelled pictures<br><b>Captions</b>: words that explain a picture</p><p>Use headings to find answers fast!</p>',
    passages: [
      {
        title: 'The Storm', type: 'poem',
        html: "<div class=\"poem\"><p>The sky turned grey, the wind began,<br>the gum trees swayed like dancing fans.<br>The thunder grumbled, low and deep,<br>and woke the puppy from his sleep.</p><p>Then CRACK! The lightning split the night,<br>the windows flashed with silver light.<br>The rain came drumming on the roof,<br>tap-tap, rat-a-tat, like a thousand hooves.</p><p>But by the morning, all was still,<br>a rainbow stretched across the hill.</p></div>",
        questions: [
          ["Which word rhymes with 'deep'?", 'sleep', ['sleep', 'low', 'woke', 'puppy'], 'Say the words out loud. Which sounds like deep at the end?', 'Deep and sleep rhyme.'],
          ["'The gum trees swayed like dancing fans.' This compares the trees to…", 'fans moving back and forth', ['fans moving back and forth', 'people sleeping', 'rain on a roof', 'a rainbow'], 'Look at the word after "like".', 'The trees moving in the wind are compared to dancing fans.'],
          ['Which words sound like the rain?', 'tap-tap, rat-a-tat', ['tap-tap, rat-a-tat', 'low and deep', 'all was still', 'silver light'], 'Find the lines about the rain.', '"Tap-tap, rat-a-tat" copies the sound of rain on the roof.'],
          ['What woke the puppy?', 'the thunder', ['the thunder', 'the rainbow', 'the lightning', 'the morning sun'], 'Read the third and fourth lines.', 'The thunder grumbled and woke the puppy.'],
          ['How does the poem end?', 'calm and peaceful', ['calm and peaceful', 'loud and scary', 'sad', 'angry'], 'By the morning, all was still.', 'The storm is over, everything is still and there is a rainbow: calm and peaceful.']
        ]
      },
      {
        title: 'The Life Cycle of a Frog', type: 'information',
        html: "<h4>Eggs</h4><p>A female frog lays hundreds of eggs in water. The eggs are soft and covered in jelly. A group of frog eggs is called spawn.</p><h4>Tadpoles</h4><p>After a few days, tadpoles hatch. A tadpole has a tail for swimming and breathes through gills, like a fish.</p><h4>Froglets</h4><p>Slowly, the tadpole grows back legs, then front legs. Its tail gets shorter. Now it is called a froglet.</p><h4>Adult frogs</h4><p>The froglet loses its tail and hops out of the water. It breathes air and catches insects with its sticky tongue. One day it may lay eggs of its own, and the cycle starts again.</p><div class=\"cycle\"><span>🫧 Eggs</span><span>→</span><span>〰️ Tadpole</span><span>→</span><span>🦵 Froglet</span><span>→</span><span>🐸 Frog</span><span>↺</span></div><p class=\"caption\">The four stages of a frog's life cycle.</p>",
        questions: [
          ['Under which heading would you find out how tadpoles swim?', 'Tadpoles', ['Tadpoles', 'Eggs', 'Froglets', 'Adult frogs'], 'Headings tell you what each part is about.', 'The Tadpoles part says a tadpole has a tail for swimming.'],
          ['What is a group of frog eggs called?', 'spawn', ['spawn', 'a puggle', 'a froglet', 'a hive'], 'Look under the Eggs heading.', 'A group of frog eggs is called spawn.'],
          ['Which legs grow first?', 'back legs', ['back legs', 'front legs', 'all four at once', 'frogs never grow legs'], 'Look under the Froglets heading.', 'The tadpole grows back legs, then front legs.'],
          ['What is the diagram for?', 'to show the stages of the life cycle in order', ['to show the stages of the life cycle in order', 'to show what frogs eat', 'to show where frogs live', 'to show how big frogs get'], 'Look at the arrows in the diagram.', 'The arrows show each stage in order.'],
          ['What is the job of the caption?', 'to explain what the picture shows', ['to explain what the picture shows', 'to give the whole text a title', 'to list things you need', 'to tell a story'], 'The caption is the small writing under the diagram.', 'A caption explains what a picture or diagram shows.'],
          ["Why is it called a 'cycle'?", 'It goes round and starts again.', ['It goes round and starts again.', 'Frogs ride bicycles.', 'It only happens once.', 'It is very fast.'], 'Read the last sentence of the text.', 'When the frog lays eggs, the cycle starts again, going round and round.']
        ]
      }
    ]
  }
];
