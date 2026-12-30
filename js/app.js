import { FACTIONS, STATS, HEROES, BATTLES, ARMS } from './data.js';
import { paint, paintArm } from './sprite.js';
import { drawMap } from './map.js';
import { startGraph } from './graph.js';
import { startRealms } from './realms.js';
import { IDIOMS } from './idioms.js';
import { startScene } from './scene.js';

const $ = id => document.getElementById(id);
const byId = Object.fromEntries(HEROES.map(h => [h.id, h]));
const KEY = 'pixel-sanguo-favs';
const num = h => HEROES.indexOf(h) + 1;

let favs = new Set();
try { favs = new Set(JSON.parse(localStorage.getItem(KEY) || '[]').filter(id => byId[id])); } catch { /* 無法使用儲存時照常運作 */ }
let faction = 'all', current = null, shown = HEROES;

const fill = root => root.querySelectorAll('canvas[data-id]').forEach(cv => paint(cv, byId[cv.dataset.id]));
const pic = id => `<canvas data-id="${id}" width="36" height="36" aria-hidden="true"></canvas>`;
const mini = id => `<button class="mini" data-open="${id}">${pic(id)}<span>${byId[id].name}</span></button>`;

// ── 篩選列 ──
const TABS = [['all', '全部'], ...Object.entries(FACTIONS).map(([k, f]) => [k, f.name]), ['fav', '收藏']];
function drawTabs() {
  $('tabs').innerHTML = TABS.map(([k, n]) => {
    const count = k === 'all' ? HEROES.length : k === 'fav' ? favs.size : HEROES.filter(h => h.f === k).length;
    return `<button data-tab="${k}" aria-pressed="${k === faction}" style="--c:${FACTIONS[k]?.color || '#33203b'};--t:${FACTIONS[k]?.text || '#fff'}">${n} ${count}</button>`;
  }).join('');
}

// ── 卡片 ──
function drawGrid() {
  const q = $('search').value.trim(), sort = $('sort').value;
  shown = HEROES.filter(h => (faction === 'all' || (faction === 'fav' ? favs.has(h.id) : h.f === faction))
    && (!q || [h.name, h.zi, h.title, h.weapon, h.home].some(s => s.includes(q))));
  if (sort !== 'no') shown = [...shown].sort((a, b) => b.stats[sort] - a.stats[sort]);
  $('grid').innerHTML = shown.map(h => `
    <li><button class="card" data-open="${h.id}" style="--c:${FACTIONS[h.f].color};--s:${FACTIONS[h.f].soft};--t:${FACTIONS[h.f].text}">
      <span class="stage">${pic(h.id)}<i>${FACTIONS[h.f].name}</i>${favs.has(h.id) ? '<b aria-label="已收藏">★</b>' : ''}</span>
      <span class="who"><strong>${h.name}</strong><small${sort === 'no' ? '' : ' class="val"'}>${sort === 'no' ? 'No.' + String(num(h)).padStart(2, '0') : STATS[sort] + ' ' + h.stats[sort]}</small></span>
      <span class="line">${h.title}</span>
    </button></li>`).join('');
  $('empty').hidden = shown.length > 0;
  $('empty').textContent = faction === 'fav' && !q ? '還沒有收藏。打開武將頁，按星星就會出現在這裡。' : '找不到符合的武將，換個關鍵字試試。';
  fill($('grid'));
}

// ── 武將頁 ──
function open(h) {
  current = h;
  const f = FACTIONS[h.f], d = $('sheet');
  d.style.setProperty('--c', f.color); d.style.setProperty('--s', f.soft); d.style.setProperty('--t', f.text);
  $('s-no').textContent = `No.${String(num(h)).padStart(2, '0')} ${f.name}`;
  $('s-name').textContent = h.name;
  $('s-title').textContent = h.title;
  $('s-facts').innerHTML = [['字', h.zi], ['生卒', h.life], ['籍貫', h.home], ['兵器', h.weapon]].map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
  $('s-stats').innerHTML = Object.entries(STATS).map(([k, n]) =>
    `<li><span>${n}</span><span class="bar" aria-hidden="true">${Array.from({ length: 10 }, (_, i) => `<i${i < h.stats[k] ? ' class="on"' : ''}></i>`).join('')}</span><b>${h.stats[k]}</b></li>`).join('');
  $('s-history').textContent = h.history;
  $('s-novel').textContent = h.novel;
  const arm = ARMS[h.look.weapon];
  $('s-arm').textContent = arm.name === h.weapon ? `兵器：${h.weapon}` : `兵器：${h.weapon}（${arm.name}）`;
  paintArm($('s-armpic'), h.look.weapon);
  $('s-armfact').textContent = arm.fact;
  $('s-armtale').textContent = arm.tale;
  $('s-ties').innerHTML = h.ties.map(mini).join('');
  fill($('s-ties'));
  paint($('s-pic'), h);
  drawFav();
  if (!d.open) d.showModal();
  $('s-scroll').scrollTop = 0;
  setHash(h.id);
}
function drawFav() {
  const on = favs.has(current.id);
  $('fav').setAttribute('aria-pressed', on);
  $('fav').textContent = on ? '★ 已收藏' : '☆ 收藏';
}
function setHash(id) { try { history.replaceState(null, '', id ? '#' + id : location.pathname + location.search); } catch { /* 沙箱內可能不允許 */ } }
function step(n) {
  const list = shown.includes(current) ? shown : HEROES;
  open(list[(list.indexOf(current) + n + list.length) % list.length]);
}
function hop() {
  const cv = $('s-pic');
  cv.classList.remove('hop'); void cv.offsetWidth; cv.classList.add('hop');
}

// ── 事件 ──
document.addEventListener('click', e => {
  const o = e.target.closest('[data-open]'), t = e.target.closest('[data-tab]');
  if (o) open(byId[o.dataset.open]);
  if (t) { faction = t.dataset.tab; drawTabs(); drawGrid(); }
});
$('search').addEventListener('input', drawGrid);
$('sort').addEventListener('change', drawGrid);
$('draw').addEventListener('click', () => { open(HEROES[Math.floor(Math.random() * HEROES.length)]); hop(); });
$('prev').addEventListener('click', () => step(-1));
$('next').addEventListener('click', () => step(1));
$('close').addEventListener('click', () => $('sheet').close());
$('s-tap').addEventListener('click', hop);
$('fav').addEventListener('click', () => {
  favs.has(current.id) ? favs.delete(current.id) : favs.add(current.id);
  try { localStorage.setItem(KEY, JSON.stringify([...favs])); } catch { /* 同上 */ }
  drawFav(); drawTabs(); drawGrid();
});
$('sheet').addEventListener('click', e => { if (e.target === $('sheet')) $('sheet').close(); });
$('sheet').addEventListener('close', () => setHash(''));
$('sheet').addEventListener('keydown', e => { if (e.key === 'ArrowLeft') step(-1); if (e.key === 'ArrowRight') step(1); });
const route = () => { const h = byId[location.hash.slice(1)]; if (h && h !== current) open(h); };
addEventListener('hashchange', route);

// 眨眼
setInterval(() => {
  if (!$('sheet').open || document.hidden) return;
  const h = current;
  paint($('s-pic'), h, true);
  setTimeout(() => { if (current === h) paint($('s-pic'), h); }, 160);
}, 2600);

// ── 啟動 ──
let war = 0;
const goWar = drawMap($('map'), BATTLES, i => {
  war = i;
  const b = BATTLES[i];
  $('w-year').textContent = b.year; $('w-name').textContent = b.name;
  $('w-place').textContent = b.place; $('w-now').textContent = b.now; $('w-note').textContent = b.note;
  $('w-who').innerHTML = b.who.map(mini).join(''); fill($('w-who'));
  document.querySelectorAll('#battles li').forEach((li, j) => li.classList.toggle('on', i === j));
});
$('w-prev').addEventListener('click', () => goWar((war + BATTLES.length - 1) % BATTLES.length));
$('w-next').addEventListener('click', () => goWar((war + 1) % BATTLES.length));
$('battles').addEventListener('click', e => {
  const b = e.target.closest('[data-locate]');
  if (b) { goWar(+b.dataset.locate); $('map').scrollIntoView({ block: 'center' }); }
});
$('battles').innerHTML = BATTLES.map((b, i) => `<li><b class="year">${b.year}</b><h3>${b.name}</h3><button class="btn locate" data-locate="${i}">在地圖上看</button><p>${b.text}</p><div class="row">${b.who.map(mini).join('')}</div></li>`).join('');
fill($('battles'));
goWar(3);
$('arms').innerHTML = Object.entries(ARMS).map(([k, a]) => `<li><div class="rack"><canvas data-arm="${k}" aria-hidden="true"></canvas></div><div class="tell">
  <h3>${a.name}</h3><small>${a.kind}</small><p>${a.fact}</p><p>${a.tale}</p>
  <div class="row">${HEROES.filter(h => h.look.weapon === k).map(h => mini(h.id)).join('')}</div></div></li>`).join('');
fill($('arms'));
$('arms').querySelectorAll('[data-arm]').forEach(cv => paintArm(cv, cv.dataset.arm));
startRealms($('realms'), { tabs: $('years'), name: $('r-name'), text: $('r-text'), play: $('r-play'), onYear: ids => { $('r-who').innerHTML = ids.map(mini).join(''); fill($('r-who')); } });
const focus = startGraph({ box: $('net'), chips: $('kinds'), modes: $('modes'), side: $('net-side') });
$('s-graph').addEventListener('click', () => { const id = current.id; $('sheet').close(); focus(id); $('ties').scrollIntoView(); });

let source = '全部';
function drawIdioms() {
  $('sources').innerHTML = [['全部', '全部'], ['史', '古籍有載'], ['說', '小說與俗語']].map(([k, n]) => `<button data-src="${k}" aria-pressed="${k === source}" style="--c:#33203b;--t:#fff">${n}</button>`).join('');
  $('idioms-list').innerHTML = IDIOMS.filter(i => source === '全部' || i.kind === source).map(i => `<li><h3>${i.name}</h3><p class="mean">${i.mean}</p><p>${i.story}</p><p class="src">${i.src}</p><div class="row">${i.who.map(mini).join('')}</div></li>`).join('');
  fill($('idioms-list'));
}
$('sources').addEventListener('click', e => { const b = e.target.closest('[data-src]'); if (b) { source = b.dataset.src; drawIdioms(); } });
drawIdioms();
drawTabs();
drawGrid();
startScene($('scene'), ['guan-yu', 'cao-cao', 'diaochan', 'zhuge-liang', 'lu-bu', 'lady-sun', 'zhang-fei', 'zhou-yu', 'zhao-yun', 'xu-chu', 'sun-quan', 'hua-tuo'].map(id => byId[id]), open);
route();
