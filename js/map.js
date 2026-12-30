// 像素戰場地圖。戰役座標在 data.js 的 BATTLES[].at，標籤中心在 tag（百分比）。
import { GEO } from './geo.js';

export const pos = ([lon, lat]) => [(lon - GEO.west) / (GEO.east - GEO.west), (GEO.north - lat) / (GEO.north - GEO.south)];

// 主要山脈的示意位置 [經度, 緯度]
const PEAKS = [
  ...[98.5, 100.5, 102.5].flatMap(x => [29, 31, 33, 35].map(y => [x + (y % 4) * .25, y])), // 青藏高原東緣
  [105.2, 33.9], [106.4, 33.8], [108.4, 33.7], [109.6, 33.9], [110.9, 34], // 秦嶺
  [106.8, 32.3], [108, 32], [109.2, 31.7], [110.2, 31.1], // 大巴山、巫山
  [113.4, 36], [113.6, 37], [113.9, 38], [114.3, 39], [111.6, 37.6], // 太行、呂梁
  [115.2, 40.8], [117, 40.7], [118.6, 40.7], [107, 41.2], [109, 41.2], [111, 41.2], // 燕山、陰山
  [115.2, 31.3], [116.1, 30.9], [117.1, 36.3], // 大別山、泰山
  [102, 26.4], [104, 26.2], [106, 26.6], [108, 26.4], [101, 24.2], // 雲貴
  [110.6, 25.4], [112.3, 25], [114, 24.9], [116.6, 26.3], [117.6, 27.6], [118.8, 28.3], // 南嶺、武夷
  [120.95, 23.6],
];
const TREES = [[104.6, 28.4], [109.4, 28.6], [111, 28], [113.6, 27.2], [115.4, 27.8], [119.8, 29.4], [112.8, 23.4], [109, 23.6], [116.2, 33.4], [118.6, 33.6], [118.6, 35.4], [105.6, 30.2], [122.6, 41.4], [115.8, 34.4], [109.5, 36.2], [106, 36]];

export const grid = () => GEO.rows.map(r => r.replace(/(\d+)(.)/g, (_, n, ch) => ch.repeat(n)));

export function terrain(cv) {
  cv.width = GEO.w; cv.height = GEO.h;
  const c = cv.getContext('2d');
  const g = grid();
  const col = { '#': '#f3d98c', '=': '#2f86d6', '~': '#79bde6' };
  c.fillStyle = '#6fcdf0'; c.fillRect(0, 0, GEO.w, GEO.h);
  g.forEach((r, y) => [...r].forEach((ch, x) => {
    if (ch === '.') {
      const near = [[1, 0], [-1, 0], [0, 1], [0, -1], [2, 0], [-2, 0], [0, 2], [0, -2]].some(([a, b]) => (g[y + b]?.[x + a] ?? '.') !== '.');
      if (near) { c.fillStyle = '#b8ecf6'; c.fillRect(x, y, 1, 1); }
      else if ((x * 7 + y * 13) % 97 === 0) { c.fillStyle = '#a3e2f5'; c.fillRect(x, y, 3, 1); }
      return;
    }
    const lon = GEO.west + x / GEO.w * (GEO.east - GEO.west), lat = GEO.north - y / GEO.h * (GEO.north - GEO.south);
    let k = col[ch];
    if (ch === '#') {
      if (lat < 32.8 + Math.sin(x / 9) * .5) k = '#b5dc7c';
      if (lon < 103.2 + Math.sin(y / 7) * .5 && lat > 27 + Math.sin(x / 5) * .4) k = '#dcb27a';
      if (g[y + 1]?.[x] === '.') k = '#b98a52';
    }
    c.fillStyle = k; c.fillRect(x, y, 1, 1);
  }));
  const at = p => pos(p).map((v, i) => Math.round(v * (i ? GEO.h : GEO.w)));
  PEAKS.forEach(p => {
    const [x, y] = at(p);
    for (let i = 0; i < 5; i++) { c.fillStyle = i < 2 ? '#fffaf0' : '#a9785a'; c.fillRect(x - i, y - 3 + i, i + 1, 1); c.fillStyle = i < 2 ? '#d9cfd8' : '#7d5347'; c.fillRect(x + 1, y - 3 + i, i, 1); }
  });
  TREES.forEach(p => { const [x, y] = at(p); c.fillStyle = '#4f9a52'; c.fillRect(x - 1, y - 2, 3, 3); c.fillRect(x, y - 3, 1, 1); c.fillStyle = '#8a5a3a'; c.fillRect(x, y + 1, 1, 1); });
}

const CITIES = [['長安', 108.94, 34.4, 'above'], ['洛陽', 112.5, 34.68, 'below'], ['鄴城', 114.55, 36.3, 'east'], ['建業', 118.8, 32.05, 'east']];
const WATERS = [['黃河', 118.7, 36.55], ['長江', 105, 27.9], ['渤海', 119.7, 38.2], ['東海', 122.3, 27]];
const pct = v => (v * 100).toFixed(2) + '%';

export function drawMap(root, battles, onSelect) {
  const place = (cls, txt, p, extra = '') => { const [x, y] = pos(p); return `<span class="${cls} ${extra}" style="left:${pct(x)};top:${pct(y)}">${txt}</span>`; };
  root.innerHTML = `<canvas aria-hidden="true"></canvas>
    ${WATERS.map(([n, ...p]) => place('water', n, p)).join('')}
    ${CITIES.map(([n, x, y, s]) => place('city', `<b>${n}</b>`, [x, y], s)).join('')}
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${battles.map(b => { const [x, y] = pos(b.at); return `<path d="M${x * 100} ${y * 100}L${b.tag[0]} ${b.tag[1]}"/>`; }).join('')}</svg>
    ${battles.map(b => place('spot', '', b.at)).join('')}
    ${battles.map((b, i) => `<button class="flag" data-war="${i}" style="left:${b.tag[0]}%;top:${b.tag[1]}%"><small>${b.year}</small>${b.name}</button>`).join('')}`;
  terrain(root.querySelector('canvas'));
  const flags = root.querySelectorAll('.flag'), spots = root.querySelectorAll('.spot'), lines = root.querySelectorAll('path');
  const select = i => {
    [flags, spots, lines].forEach(l => l.forEach((el, j) => el.classList.toggle('on', i === j)));
    flags.forEach((f, j) => f.setAttribute('aria-pressed', i === j));
    onSelect(i);
  };
  root.addEventListener('click', e => { const f = e.target.closest('.flag'); if (f) select(+f.dataset.war); });
  return select;
}
