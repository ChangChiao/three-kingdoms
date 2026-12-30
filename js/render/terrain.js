// 像素地形底圖，戰場地圖與勢力圖共用。
import { GEO } from '../data/geo.js';
import { grid, lonLatAt, pos } from '../lib/projection.js';

// 主要山脈的示意位置 [經度, 緯度]
// prettier-ignore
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
// prettier-ignore
const TREES = [[104.6, 28.4], [109.4, 28.6], [111, 28], [113.6, 27.2], [115.4, 27.8], [119.8, 29.4], [112.8, 23.4], [109, 23.6], [116.2, 33.4], [118.6, 33.6], [118.6, 35.4], [105.6, 30.2], [122.6, 41.4], [115.8, 34.4], [109.5, 36.2], [106, 36]];

export function terrain(cv) {
  cv.width = GEO.w;
  cv.height = GEO.h;
  const c = cv.getContext('2d');
  const g = grid();
  const col = { '#': '#f3d98c', '=': '#2f86d6', '~': '#79bde6' };
  c.fillStyle = '#6fcdf0';
  c.fillRect(0, 0, GEO.w, GEO.h);
  g.forEach((r, y) =>
    [...r].forEach((ch, x) => {
      if (ch === '.') {
        const near = [
          [1, 0],
          [-1, 0],
          [0, 1],
          [0, -1],
          [2, 0],
          [-2, 0],
          [0, 2],
          [0, -2],
        ].some(([a, b]) => (g[y + b]?.[x + a] ?? '.') !== '.');
        if (near) {
          c.fillStyle = '#b8ecf6';
          c.fillRect(x, y, 1, 1);
        } else if ((x * 7 + y * 13) % 97 === 0) {
          c.fillStyle = '#a3e2f5';
          c.fillRect(x, y, 3, 1);
        }
        return;
      }
      const [lon, lat] = lonLatAt(x, y);
      let k = col[ch];
      if (ch === '#') {
        if (lat < 32.8 + Math.sin(x / 9) * 0.5) k = '#b5dc7c';
        if (lon < 103.2 + Math.sin(y / 7) * 0.5 && lat > 27 + Math.sin(x / 5) * 0.4) k = '#dcb27a';
        if (g[y + 1]?.[x] === '.') k = '#b98a52';
      }
      c.fillStyle = k;
      c.fillRect(x, y, 1, 1);
    }),
  );
  const at = p => pos(p).map((v, i) => Math.round(v * (i ? GEO.h : GEO.w)));
  PEAKS.forEach(p => {
    const [x, y] = at(p);
    for (let i = 0; i < 5; i++) {
      c.fillStyle = i < 2 ? '#fffaf0' : '#a9785a';
      c.fillRect(x - i, y - 3 + i, i + 1, 1);
      c.fillStyle = i < 2 ? '#d9cfd8' : '#7d5347';
      c.fillRect(x + 1, y - 3 + i, i, 1);
    }
  });
  TREES.forEach(p => {
    const [x, y] = at(p);
    c.fillStyle = '#4f9a52';
    c.fillRect(x - 1, y - 2, 3, 3);
    c.fillRect(x, y - 3, 1, 1);
    c.fillStyle = '#8a5a3a';
    c.fillRect(x, y + 1, 1, 1);
  });
}
