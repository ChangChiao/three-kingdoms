// 像素戰場地圖。戰役座標在 data/battles.js。
import { pos } from '../lib/projection.js';
import { terrain } from '../render/terrain.js';

const CITIES = [
  ['長安', 108.94, 34.4, 'above'],
  ['洛陽', 112.5, 34.68, 'below'],
  ['鄴城', 114.55, 36.3, 'east'],
  ['建業', 118.8, 32.05, 'east'],
];
const WATERS = [
  ['黃河', 118.7, 36.55],
  ['長江', 105, 27.9],
  ['渤海', 119.7, 38.2],
  ['東海', 122.3, 27],
];
const pct = v => (v * 100).toFixed(2) + '%';

export function drawMap(root, battles, onSelect) {
  const place = (cls, txt, p, extra = '') => {
    const [x, y] = pos(p);
    return `<span class="${cls} ${extra}" style="left:${pct(x)};top:${pct(y)}">${txt}</span>`;
  };
  root.innerHTML = `<canvas aria-hidden="true"></canvas>
    ${WATERS.map(([n, ...p]) => place('water', n, p)).join('')}
    ${CITIES.map(([n, x, y, s]) => place('city', `<b>${n}</b>`, [x, y], s)).join('')}
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${battles
      .map(b => {
        const [x, y] = pos(b.at);
        return `<path d="M${x * 100} ${y * 100}L${b.tag[0]} ${b.tag[1]}"/>`;
      })
      .join('')}</svg>
    ${battles.map(b => place('spot', '', b.at)).join('')}
    ${battles.map((b, i) => `<button class="flag" data-war="${i}" style="left:${b.tag[0]}%;top:${b.tag[1]}%"><small>${b.year}</small>${b.name}</button>`).join('')}`;
  terrain(root.querySelector('canvas'));
  const flags = root.querySelectorAll('.flag'),
    spots = root.querySelectorAll('.spot'),
    lines = root.querySelectorAll('path');
  const select = i => {
    [flags, spots, lines].forEach(l => l.forEach((el, j) => el.classList.toggle('on', i === j)));
    flags.forEach((f, j) => f.setAttribute('aria-pressed', i === j));
    onSelect(i);
  };
  root.addEventListener('click', e => {
    const f = e.target.closest('.flag');
    if (f) select(+f.dataset.war);
  });
  return select;
}
