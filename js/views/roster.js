// 武將圖鑑：勢力篩選列、搜尋、排序與卡片。
import { FACTIONS, STATS } from '../data/factions.js';
import { HEROES } from '../data/heroes/index.js';
import { $ } from '../lib/dom.js';
import { selectHeroes } from '../lib/select-heroes.js';
import { heroNo, paintPics, pic } from './hero-button.js';

const TABS = [['all', '全部'], ...Object.entries(FACTIONS).map(([k, f]) => [k, f.name]), ['fav', '收藏']];

export function startRoster(favorites) {
  let tab = 'all';
  let shown = HEROES;

  function drawTabs() {
    $('tabs').innerHTML = TABS.map(([k, name]) => {
      const count = k === 'fav' ? favorites.size : selectHeroes(HEROES, { tab: k }).length;
      const { color = '#33203b', text = '#fff' } = FACTIONS[k] ?? {};
      return `<button data-tab="${k}" aria-pressed="${k === tab}" style="--c:${color};--t:${text}">${name} ${count}</button>`;
    }).join('');
  }

  function card(h, sort) {
    const f = FACTIONS[h.f];
    const star = favorites.has(h.id) ? '<b aria-label="已收藏">★</b>' : '';
    const note =
      sort === 'no' ? `<small>${heroNo(h)}</small>` : `<small class="val">${STATS[sort]} ${h.stats[sort]}</small>`;
    return `
    <li><button class="card" data-open="${h.id}" style="--c:${f.color};--s:${f.soft};--t:${f.text}">
      <span class="stage">${pic(h.id)}<i>${f.name}</i>${star}</span>
      <span class="who"><strong>${h.name}</strong>${note}</span>
      <span class="line">${h.title}</span>
    </button></li>`;
  }

  function drawGrid() {
    const query = $('search').value.trim();
    const sort = $('sort').value;
    shown = selectHeroes(HEROES, { tab, query, sort, isFav: favorites.has });
    $('grid').innerHTML = shown.map(h => card(h, sort)).join('');
    $('empty').hidden = shown.length > 0;
    $('empty').textContent =
      tab === 'fav' && !query ? '還沒有收藏。打開武將頁，按星星就會出現在這裡。' : '找不到符合的武將，換個關鍵字試試。';
    paintPics($('grid'));
  }

  function refresh() {
    drawTabs();
    drawGrid();
  }

  $('tabs').addEventListener('click', e => {
    const b = e.target.closest('[data-tab]');
    if (!b) return;
    tab = b.dataset.tab;
    refresh();
  });
  $('search').addEventListener('input', drawGrid);
  $('sort').addEventListener('change', drawGrid);
  refresh();

  return { refresh, getShown: () => shown };
}
