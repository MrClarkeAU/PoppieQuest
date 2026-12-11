/* Shop, house and sticker data. Prices are set so there is always something to save for until March.
   Change prices here if gold feels too easy or too hard to earn. */
window.LQ_SHOP = {
  hero: [
    { group: 'Hats and headwear', items: [
      { id: 'hat-star', kind: 'hat', val: 'star', name: 'Star hair clip', price: 30 },
      { id: 'hat-bandana', kind: 'hat', val: 'bandana', name: "Adventurer's bandana", price: 45 },
      { id: 'hat-beanie', kind: 'hat', val: 'beanie', name: 'Cosy beanie', price: 70 },
      { id: 'hat-flowers', kind: 'hat', val: 'flowers', name: 'Flower crown', price: 70 },
      { id: 'hat-headphones', kind: 'hat', val: 'headphones', name: 'Headphones', price: 90 },
      { id: 'hat-bunny', kind: 'hat', val: 'bunny', name: 'Bunny ears', price: 90 },
      { id: 'hat-helmet', kind: 'hat', val: 'helmet', name: "Knight's helmet", price: 120 },
      { id: 'hat-pirate', kind: 'hat', val: 'pirate', name: "Captain's hat", price: 140 },
      { id: 'hat-tiara', kind: 'hat', val: 'tiara', name: 'Crystal tiara', price: 180 },
      { id: 'hat-wizard', kind: 'hat', val: 'wizard', name: 'Wizard hat', price: 200 },
      { id: 'hat-crown', kind: 'hat', val: 'crown', name: 'Golden crown', price: 300 }
    ] },
    { group: 'Things to hold', items: [
      { id: 'held-book', kind: 'held', val: 'book', name: 'Book of spells', price: 60 },
      { id: 'held-bouquet', kind: 'held', val: 'bouquet', name: 'Flower bunch', price: 60 },
      { id: 'held-wand', kind: 'held', val: 'wand', name: 'Star wand', price: 120 },
      { id: 'held-lantern', kind: 'held', val: 'lantern', name: 'Little lantern', price: 120 },
      { id: 'held-shield', kind: 'held', val: 'shield', name: 'Star shield', price: 150 },
      { id: 'held-staff', kind: 'held', val: 'staff', name: 'Crystal staff', price: 220 }
    ] },
    { group: 'Cloaks and tunics', items: [
      { id: 'pat-stripes', kind: 'pattern', val: 'stripes', name: 'Striped tunic', price: 60 },
      { id: 'pat-stars', kind: 'pattern', val: 'stars', name: 'Starry tunic', price: 90 },
      { id: 'cloak-night', kind: 'cloak', val: '#1F2B5C', name: 'Midnight cloak', price: 100 },
      { id: 'cloak-forest', kind: 'cloak', val: '#2F6E3A', name: 'Forest cloak', price: 100 },
      { id: 'cloak-gold', kind: 'cloak', val: '#E0A82E', name: 'Golden cloak', price: 200 },
      { id: 'cloak-starry', kind: 'cloak', val: 'starry', name: 'Cloak of stars', price: 250 },
      { id: 'cloak-rainbow', kind: 'cloak', val: 'rainbow', name: 'Rainbow cloak', price: 350 }
    ] }
  ],
  dragon: [
    { group: 'Dragon accessories', items: [
      { id: 'd-scarf', kind: 'dacc', val: 'scarf', name: 'Cosy scarf', price: 40 },
      { id: 'd-flower', kind: 'dacc', val: 'flower', name: 'Daisy', price: 40 },
      { id: 'd-bowtie', kind: 'dacc', val: 'bowtie', name: 'Bow tie', price: 60 },
      { id: 'd-bow', kind: 'dacc', val: 'bow', name: 'Pink bow', price: 60 },
      { id: 'd-glasses', kind: 'dacc', val: 'glasses', name: 'Reading glasses', price: 80 },
      { id: 'd-partyhat', kind: 'dacc', val: 'partyhat', name: 'Party hat', price: 100 },
      { id: 'd-cape', kind: 'dacc', val: 'cape', name: 'Hero cape', price: 150 },
      { id: 'd-wizard', kind: 'dacc', val: 'wizard', name: 'Tiny wizard hat', price: 180 },
      { id: 'd-crown', kind: 'dacc', val: 'crown', name: 'Tiny crown', price: 220 },
      { id: 'd-sparkle', kind: 'dskin', val: 'sparkle', name: 'Sparkly scales', price: 400 }
    ] }
  ]
};

/* The house in Hearthvale. Each slot holds one item. Items with price 0 come free. */
window.LQ_HOME = [
  { slot: 'wall', name: 'Wallpaper', items: [
    { id: 'wall-cream', name: 'Cream', price: 0 }, { id: 'wall-mint', name: 'Mint stripes', price: 60 },
    { id: 'wall-lilac', name: 'Lilac stars', price: 90 }, { id: 'wall-sun', name: 'Sunny spots', price: 90 },
    { id: 'wall-night', name: 'Night sky', price: 180 }] },
  { slot: 'bed', name: 'Bed', items: [
    { id: 'bed-basic', name: 'Simple bed', price: 0 }, { id: 'bed-canopy', name: 'Canopy bed', price: 260 },
    { id: 'bed-castle', name: 'Castle bed', price: 380 }] },
  { slot: 'rug', name: 'Rug', items: [
    { id: 'rug-round', name: 'Round rug', price: 70 }, { id: 'rug-rainbow', name: 'Rainbow rug', price: 150 },
    { id: 'rug-star', name: 'Star rug', price: 200 }] },
  { slot: 'dbed', name: "Dragon's bed", items: [
    { id: 'dbed-basket', name: 'Woven basket', price: 80 }, { id: 'dbed-cushion', name: 'Puffy cushion', price: 140 },
    { id: 'dbed-gold', name: 'Pile of gold (dragons love it)', price: 300 }] },
  { slot: 'shelf', name: 'Shelf', items: [
    { id: 'shelf-books', name: 'Bookshelf', price: 100 }, { id: 'shelf-trophy', name: 'Trophy shelf (shows your treasures)', price: 120 }] },
  { slot: 'lamp', name: 'Lamp', items: [
    { id: 'lamp-lantern', name: 'Lantern lamp', price: 60 }, { id: 'lamp-mushroom', name: 'Mushroom lamp', price: 110 },
    { id: 'lamp-star', name: 'Star lamp', price: 160 }] },
  { slot: 'plant', name: 'Plant', items: [
    { id: 'plant-fern', name: 'Fern', price: 40 }, { id: 'plant-cactus', name: 'Cactus', price: 60 },
    { id: 'plant-sunflower', name: 'Sunflower', price: 90 }] },
  { slot: 'art', name: 'Wall picture', items: [
    { id: 'art-map', name: 'Map of Emberfall', price: 80 }, { id: 'art-rainbow', name: 'Rainbow painting', price: 100 },
    { id: 'art-dragon', name: 'Portrait of your dragon', price: 120 }, { id: 'art-banner', name: 'Name banner', price: 150 }] },
  { slot: 'curtains', name: 'Curtains', items: [
    { id: 'cur-red', name: 'Red curtains', price: 50 }, { id: 'cur-blue', name: 'Blue curtains', price: 50 },
    { id: 'cur-starry', name: 'Starry curtains', price: 120 }] },
  { slot: 'lights', name: 'Fairy lights', items: [
    { id: 'lights-warm', name: 'Warm fairy lights', price: 100 }, { id: 'lights-rainbow', name: 'Rainbow fairy lights', price: 160 }] }
];

/* Stickers. "perfect" stickers are made for every unit automatically (8/8 in a trial). */
window.LQ_STICKERS = [
  { id: 'first-hatch', emoji: '🥚', name: 'Egg hatcher', hint: 'Pass your first trial' },
  { id: 'first-shop', emoji: '🛍️', name: 'First shopping trip', hint: 'Buy something' },
  { id: 'hero-mode', emoji: '🏅', name: 'True hero', hint: 'Beat Hero mode in Number Peaks' },
  { id: 'daily-5', emoji: '✨', name: 'Quest seeker', hint: 'Finish 5 daily quests' },
  { id: 'daily-20', emoji: '🌟', name: 'Quest master', hint: 'Finish 20 daily quests' },
  { id: 'daily-50', emoji: '💫', name: 'Quest legend', hint: 'Finish 50 daily quests' },
  { id: 'writer-1', emoji: '✍️', name: 'Young writer', hint: 'Finish a piece in the Writing Studio' },
  { id: 'writer-5', emoji: '📜', name: 'Storyteller', hint: 'Finish 5 writing pieces' },
  { id: 'writer-10', emoji: '🪶', name: 'Author', hint: 'Finish 10 writing pieces' },
  { id: 'stars-3', emoji: '⭐', name: 'Three-star writing', hint: 'Get 3 stars for a writing piece' },
  { id: 'level-5', emoji: '🥉', name: 'Level 5', hint: 'Reach level 5' },
  { id: 'level-10', emoji: '🥈', name: 'Level 10', hint: 'Reach level 10' },
  { id: 'level-15', emoji: '🥇', name: 'Level 15', hint: 'Reach level 15' },
  { id: 'decorator', emoji: '🏠', name: 'Home decorator', hint: 'Put 5 things in your house' },
  { id: 'lantern-spell', emoji: '🔵', name: 'Sea-blue lantern', hint: 'Relight the Spellbound Caves lantern' },
  { id: 'lantern-num', emoji: '🟡', name: 'Golden lantern', hint: 'Relight the Number Peaks lantern' },
  { id: 'lantern-read', emoji: '🟢', name: 'Green lantern', hint: 'Relight the Storywood lantern' },
  { id: 'lantern-write', emoji: '🩷', name: 'Rose lantern', hint: 'Relight the Inkwell Tower lantern' },
  { id: 'all-lanterns', emoji: '🌈', name: 'Light of Emberfall', hint: 'Relight all four lanterns' },
  { id: 'tricky-first', emoji: '🪣', name: 'First drop', hint: 'Finish a Word Well practice' },
  { id: 'tricky-10', emoji: '💎', name: 'Word collector', hint: 'Master 10 school tricky words' },
  { id: 'tricky-all', emoji: '🏆', name: 'Word Well wizard', hint: 'Master all your school tricky words' }
];
