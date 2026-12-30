// 武將頁（對話框）。網址的 #id 會跟著目前武將同步，可直接分享。
import { ARMS } from '../data/arms.js';
import { FACTIONS, STATS } from '../data/factions.js';
import { HEROES, HERO_BY_ID } from '../data/heroes/index.js';
import { $ } from '../lib/dom.js';
import { paint, paintArm } from '../render/sprite.js';
import { heroNo, showMinis } from './hero-button.js';

const BLINK_EVERY = 2600;
const BLINK_FOR = 160;

function setHash(id) {
  try {
    history.replaceState(null, '', id ? '#' + id : location.pathname + location.search);
  } catch {
    /* 沙箱內可能不允許 */
  }
}

function statRow(name, value) {
  const cells = Array.from({ length: 10 }, (_, i) => `<i${i < value ? ' class="on"' : ''}></i>`).join('');
  return `<li><span>${name}</span><span class="bar" aria-hidden="true">${cells}</span><b>${value}</b></li>`;
}

// getShown：目前圖鑑列表，上一位／下一位依它的順序走
export function startSheet({ favorites, getShown, onFavChange, onGraph }) {
  const sheet = $('sheet');
  let current = null;

  function drawFav() {
    const on = favorites.has(current.id);
    $('fav').setAttribute('aria-pressed', on);
    $('fav').textContent = on ? '★ 已收藏' : '☆ 收藏';
  }

  function drawArm(h) {
    const arm = ARMS[h.look.weapon];
    $('s-arm').textContent = arm.name === h.weapon ? `兵器：${h.weapon}` : `兵器：${h.weapon}（${arm.name}）`;
    paintArm($('s-armpic'), h.look.weapon);
    $('s-armfact').textContent = arm.fact;
    $('s-armtale').textContent = arm.tale;
  }

  function open(h) {
    current = h;
    const f = FACTIONS[h.f];
    sheet.style.setProperty('--c', f.color);
    sheet.style.setProperty('--s', f.soft);
    sheet.style.setProperty('--t', f.text);
    $('s-no').textContent = `${heroNo(h)} ${f.name}`;
    $('s-name').textContent = h.name;
    $('s-title').textContent = h.title;
    const facts = { 字: h.zi, 生卒: h.life, 籍貫: h.home, 兵器: h.weapon };
    $('s-facts').innerHTML = Object.entries(facts)
      .map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`)
      .join('');
    $('s-stats').innerHTML = Object.entries(STATS)
      .map(([k, name]) => statRow(name, h.stats[k]))
      .join('');
    $('s-history').textContent = h.history;
    $('s-novel').textContent = h.novel;
    drawArm(h);
    showMinis($('s-ties'), h.ties);
    paint($('s-pic'), h);
    drawFav();
    if (!sheet.open) sheet.showModal();
    $('s-scroll').scrollTop = 0;
    setHash(h.id);
  }

  function step(n) {
    const shown = getShown();
    const list = shown.includes(current) ? shown : HEROES;
    open(list[(list.indexOf(current) + n + list.length) % list.length]);
  }

  function hop() {
    const cv = $('s-pic');
    cv.classList.remove('hop');
    void cv.offsetWidth; // 強制重排，動畫才會重新播放
    cv.classList.add('hop');
  }

  function openFromHash() {
    const h = HERO_BY_ID[location.hash.slice(1)];
    if (h && h !== current) open(h);
  }

  $('prev').addEventListener('click', () => step(-1));
  $('next').addEventListener('click', () => step(1));
  $('close').addEventListener('click', () => sheet.close());
  $('s-tap').addEventListener('click', hop);
  $('fav').addEventListener('click', () => {
    favorites.toggle(current.id);
    drawFav();
    onFavChange();
  });
  $('s-graph').addEventListener('click', () => {
    sheet.close();
    onGraph(current.id);
  });
  sheet.addEventListener('click', e => {
    if (e.target === sheet) sheet.close(); // 點到對話框外的背景
  });
  sheet.addEventListener('close', () => setHash(''));
  sheet.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
  });
  addEventListener('hashchange', openFromHash);

  // 眨眼
  setInterval(() => {
    if (!sheet.open || document.hidden) return;
    const h = current;
    paint($('s-pic'), h, true);
    setTimeout(() => {
      if (current === h) paint($('s-pic'), h);
    }, BLINK_FOR);
  }, BLINK_EVERY);

  return { open, hop, openFromHash };
}
