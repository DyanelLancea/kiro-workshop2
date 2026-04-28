// data.js — Data Tier
// Loaded first. Defines tile catalog and LocalStorage helpers.

var MahjongApp = MahjongApp || {};

MahjongApp.TILES_KEY = 'mahjong_tiles';
MahjongApp.HAND_KEY  = 'mahjong_hand';

MahjongApp.defaultTiles = [
  // Dots (Circles)
  { id: 1,  name: '1 of Dots',      emoji: '🀙', suit: 'Dots',       points: 1,  rarity: 'Common',   description: 'The lowest dot tile. Rarely forms a winning hand alone, but essential in sequences.' },
  { id: 2,  name: '2 of Dots',      emoji: '🀚', suit: 'Dots',       points: 2,  rarity: 'Common',   description: 'A mid-low dot tile useful in runs of three consecutive dots.' },
  { id: 3,  name: '3 of Dots',      emoji: '🀛', suit: 'Dots',       points: 3,  rarity: 'Common',   description: 'Pairs well with 1 and 2 Dots to complete a chow sequence.' },
  { id: 4,  name: '5 of Dots',      emoji: '🀜', suit: 'Dots',       points: 5,  rarity: 'Common',   description: 'The central dot tile. Flexible — fits into many sequences.' },
  // Bamboos
  { id: 5,  name: '1 of Bamboo',    emoji: '🀐', suit: 'Bamboo',     points: 1,  rarity: 'Common',   description: 'Depicted as a bird. The only bamboo tile with a unique image.' },
  { id: 6,  name: '2 of Bamboo',    emoji: '🀑', suit: 'Bamboo',     points: 2,  rarity: 'Common',   description: 'Two bamboo sticks. Pairs with 1 and 3 Bamboo for a chow.' },
  { id: 7,  name: '5 of Bamboo',    emoji: '🀔', suit: 'Bamboo',     points: 5,  rarity: 'Common',   description: 'Central bamboo tile. Highly versatile in sequences.' },
  { id: 8,  name: '9 of Bamboo',    emoji: '🀘', suit: 'Bamboo',     points: 9,  rarity: 'Uncommon', description: 'Terminal bamboo tile. Worth more points in certain scoring systems.' },
  // Characters (Wan)
  { id: 9,  name: '1 of Characters',emoji: '🀇', suit: 'Characters', points: 1,  rarity: 'Common',   description: 'One wan. Terminal tile, valuable in pure terminal hands.' },
  { id: 10, name: '5 of Characters',emoji: '🀋', suit: 'Characters', points: 5,  rarity: 'Common',   description: 'Five wan. The middle character tile, fits many sequences.' },
  { id: 11, name: '9 of Characters',emoji: '🀏', suit: 'Characters', points: 9,  rarity: 'Uncommon', description: 'Nine wan. Terminal tile, pairs with 7 and 8 for a high-value chow.' },
  // Winds
  { id: 12, name: 'East Wind',       emoji: '🀀', suit: 'Winds',      points: 10, rarity: 'Rare',     description: 'The East Wind tile. Doubles points for the East player when used as a pung.' },
  { id: 13, name: 'South Wind',      emoji: '🀁', suit: 'Winds',      points: 10, rarity: 'Rare',     description: 'The South Wind tile. Scores bonus points for the South seat player.' },
  { id: 14, name: 'West Wind',       emoji: '🀂', suit: 'Winds',      points: 10, rarity: 'Rare',     description: 'The West Wind tile. Valuable in an all-wind hand (Da Si Xi).' },
  { id: 15, name: 'North Wind',      emoji: '🀃', suit: 'Winds',      points: 10, rarity: 'Rare',     description: 'The North Wind tile. Completes the set of four winds for a limit hand.' },
  // Dragons
  { id: 16, name: 'Red Dragon',      emoji: '🀄', suit: 'Dragons',    points: 20, rarity: 'Epic',     description: 'Chun (中). The most iconic Mahjong tile. A pung scores a massive bonus.' },
  { id: 17, name: 'Green Dragon',    emoji: '🀅', suit: 'Dragons',    points: 20, rarity: 'Epic',     description: 'Fa (發). Symbol of prosperity. A pung of green dragons is highly prized.' },
  { id: 18, name: 'White Dragon',    emoji: '🀆', suit: 'Dragons',    points: 20, rarity: 'Epic',     description: 'Bai Ban (白板). The blank tile. A pung scores bonus and confuses opponents.' },
  // Bonus
  { id: 19, name: 'Plum Flower',     emoji: '🀢', suit: 'Flowers',    points: 25, rarity: 'Legendary', description: 'A bonus flower tile. Immediately scores extra points and is replaced from the wall.' },
  { id: 20, name: 'Bamboo Season',   emoji: '🀦', suit: 'Seasons',    points: 25, rarity: 'Legendary', description: 'A bonus season tile. Matching your seat season doubles the bonus value.' }
];

MahjongApp.initTiles = function () {
  if (!localStorage.getItem(MahjongApp.TILES_KEY)) {
    localStorage.setItem(MahjongApp.TILES_KEY, JSON.stringify(MahjongApp.defaultTiles));
  }
};

MahjongApp.getTiles = function () {
  MahjongApp.initTiles();
  return JSON.parse(localStorage.getItem(MahjongApp.TILES_KEY));
};

MahjongApp.getTileById = function (id) {
  return MahjongApp.getTiles().find(function (t) { return t.id === parseInt(id, 10); });
};

MahjongApp.getHand = function () {
  var raw = localStorage.getItem(MahjongApp.HAND_KEY);
  return raw ? JSON.parse(raw) : [];
};

MahjongApp.saveHand = function (hand) {
  localStorage.setItem(MahjongApp.HAND_KEY, JSON.stringify(hand));
};
