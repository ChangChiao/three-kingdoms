// 進入點：只負責啟動各段落並把它們接起來。各段落的邏輯在 views/。
import { HEROES, HERO_BY_ID } from './data/heroes/index.js';
import { $ } from './lib/dom.js';
import { createFavorites } from './lib/favorites.js';
import { startArms } from './views/arms.js';
import { startBattles } from './views/battles.js';
import { startGraph } from './views/graph.js';
import { showMinis } from './views/hero-button.js';
import { startIdioms } from './views/idioms.js';
import { startRealms } from './views/realms.js';
import { startRoster } from './views/roster.js';
import { startScene } from './views/scene.js';
import { startSheet } from './views/sheet.js';

// 首屏由左到右站的人；畫面較窄時只顯示前幾位
// prettier-ignore
const CAST = [
  'guan-yu', 'cao-cao', 'diaochan', 'zhuge-liang', 'lu-bu', 'lady-sun',
  'zhang-fei', 'zhou-yu', 'zhao-yun', 'xu-chu', 'sun-quan', 'hua-tuo',
];

const favorites = createFavorites({ isValid: id => Object.hasOwn(HERO_BY_ID, id) });
const roster = startRoster(favorites);
const focusGraph = startGraph({ box: $('net'), chips: $('kinds'), modes: $('modes'), side: $('net-side') });
const sheet = startSheet({
  favorites,
  getShown: roster.getShown,
  onFavChange: roster.refresh,
  onGraph(id) {
    focusGraph(id);
    $('ties').scrollIntoView();
  },
});

startBattles();
startArms();
startIdioms();
startRealms($('realms'), {
  tabs: $('years'),
  name: $('r-name'),
  text: $('r-text'),
  play: $('r-play'),
  onYear: ids => showMinis($('r-who'), ids),
});
startScene(
  $('scene'),
  CAST.map(id => HERO_BY_ID[id]),
  sheet.open,
);

// 任何帶 data-open 的元素都能開啟武將頁
document.addEventListener('click', e => {
  const b = e.target.closest('[data-open]');
  if (b) sheet.open(HERO_BY_ID[b.dataset.open]);
});
$('draw').addEventListener('click', () => {
  sheet.open(HEROES[Math.floor(Math.random() * HEROES.length)]);
  sheet.hop();
});

sheet.openFromHash();
