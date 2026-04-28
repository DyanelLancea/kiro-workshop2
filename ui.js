// ui.js — Shared UI helpers
// Depends on data.js + logic.js.

var MahjongApp = MahjongApp || {};

MahjongApp.rarityColor = {
  'Common':    '#6c757d',
  'Uncommon':  '#28a745',
  'Rare':      '#007bff',
  'Epic':      '#6f42c1',
  'Legendary': '#fd7e14'
};

MahjongApp.updateNavBadge = function () {
  var badge = document.getElementById('hand-badge');
  if (badge) { badge.textContent = MahjongApp.handCount(); }
};

// Called on DOMContentLoaded by each page script
MahjongApp.initPage = function () {
  MahjongApp.initTiles();
  MahjongApp.updateNavBadge();
};
