// logic.js — Logic Tier
// Depends on data.js. Manages hand operations and score calculation.

var MahjongApp = MahjongApp || {};

MahjongApp.addToHand = function (tileId, qty) {
  qty = parseInt(qty, 10) || 1;
  var hand = MahjongApp.getHand();
  var existing = hand.find(function (item) { return item.tileId === tileId; });
  if (existing) {
    existing.qty = Math.min(existing.qty + qty, 4); // max 4 of any tile
  } else {
    hand.push({ tileId: tileId, qty: Math.min(qty, 4) });
  }
  MahjongApp.saveHand(hand);
};

MahjongApp.removeFromHand = function (tileId) {
  var hand = MahjongApp.getHand().filter(function (item) { return item.tileId !== tileId; });
  MahjongApp.saveHand(hand);
};

MahjongApp.updateQty = function (tileId, qty) {
  qty = parseInt(qty, 10);
  if (qty < 1) { MahjongApp.removeFromHand(tileId); return; }
  var hand = MahjongApp.getHand();
  var item = hand.find(function (i) { return i.tileId === tileId; });
  if (item) { item.qty = Math.min(qty, 4); }
  MahjongApp.saveHand(hand);
};

MahjongApp.calcTotal = function () {
  var hand = MahjongApp.getHand();
  return hand.reduce(function (sum, item) {
    var tile = MahjongApp.getTileById(item.tileId);
    return sum + (tile ? tile.points * item.qty : 0);
  }, 0);
};

MahjongApp.handCount = function () {
  return MahjongApp.getHand().reduce(function (n, i) { return n + i.qty; }, 0);
};
