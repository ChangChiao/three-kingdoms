// 勢力消長。以各郡治所為種子點，把陸地分給最近的郡，再依年份上色。
import { GEO } from '../data/geo.js';
import { LORDS, SEEDS, YEARS } from '../data/realms.js';
import { grid, lonLatAt, pos } from '../lib/projection.js';
import { terrain } from '../render/terrain.js';

export function startRealms(root, { tabs, name, text, play, onYear }) {
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const base = document.createElement('canvas');
  terrain(base);
  const g = grid();
  // 每個陸地格子屬於哪個郡；太遠的地方不標（-1）
  const own = g.map((r, y) =>
    [...r].map((ch, x) => {
      if (ch === '.') return -1;
      const [lon, lat] = lonLatAt(x + 0.5, y + 0.5);
      if ((lon > 119.9 && lat < 25.5) || (lat < 20.25 && lon > 108.4 && lon < 111.2)) return -1; // 台灣、海南未設郡縣
      let best = -1,
        d = 4.3 + 1.1 * Math.sin(x / 4.1 + y / 9) + 0.8 * Math.sin(y / 3.3 - x / 11); // 邊緣加一點起伏
      SEEDS.forEach(([, a, b], i) => {
        const k = ((lon - a) * 0.85) ** 2 + (lat - b) ** 2;
        if (k < d) {
          d = k;
          best = i;
        }
      });
      return best;
    }),
  );
  root.innerHTML = '<canvas aria-hidden="true"></canvas><div></div>';
  const cv = root.firstChild,
    labels = root.lastChild,
    c = cv.getContext('2d');
  cv.width = GEO.w;
  cv.height = GEO.h;
  let now = 0,
    timer = 0;

  function show(i) {
    now = i;
    const [year, title, note, heroes] = YEARS[i];
    const who = (x, y) => {
      const s = own[y]?.[x] ?? -1;
      return s < 0 ? '.' : SEEDS[s][3][i];
    };
    c.globalAlpha = 1;
    c.drawImage(base, 0, 0);
    const seen = new Set();
    for (let y = 0; y < GEO.h; y++)
      for (let x = 0; x < GEO.w; x++) {
        const o = who(x, y);
        if (o === '.') continue;
        seen.add(o);
        const edge = [
          [1, 0],
          [0, 1],
        ].some(([a, b]) => {
          const n = who(x + a, y + b);
          return n !== o && n !== '.';
        });
        c.globalAlpha = edge ? 1 : 0.8;
        c.fillStyle = edge ? '#33203b' : LORDS[o][0];
        c.fillRect(x, y, 1, 1);
      }
    c.globalAlpha = 1;
    labels.innerHTML = [...seen]
      .map(o => {
        const [col, ink, p, f] = LORDS[o],
          [x, y] = pos(p);
        return `<span class="realm" style="left:${x * 100}%;top:${y * 100}%;background:${col};color:${ink}">${f(year)}</span>`;
      })
      .join('');
    tabs.innerHTML = YEARS.map(
      ([y], j) => `<button data-year="${j}" aria-pressed="${j === i}" style="--c:#33203b;--t:#fff">${y}</button>`,
    ).join('');
    name.textContent = `${year} 年，${title}`;
    text.textContent = note;
    onYear(heroes.split(' '));
  }
  const stop = () => {
    clearInterval(timer);
    timer = 0;
    play.textContent = '自動播放';
  };
  tabs.addEventListener('click', e => {
    const b = e.target.closest('[data-year]');
    if (b) {
      stop();
      show(+b.dataset.year);
    }
  });
  play.addEventListener('click', () => {
    if (timer) return stop();
    show(now === YEARS.length - 1 ? 0 : now + 1);
    play.textContent = '停止';
    timer = setInterval(
      () => {
        if (now >= YEARS.length - 1) stop();
        else show(now + 1);
      },
      still.matches ? 5000 : 3000,
    );
  });
  show(0);
}
