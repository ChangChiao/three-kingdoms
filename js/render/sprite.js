// 像素小人產生器：依 look 設定把零件疊到 36×36 的格子上，最後自動描邊。
// 新增造型時，在 HATS / BEARDS / WEAPONS 加一個函式即可。

export const SIZE = 36;
const INK = '#33203b';
const STEEL = '#e4edf5',
  WOOD = '#9a5b34',
  GOLD = '#f2c14e';

function shade(hex, k) {
  const n = parseInt(hex.slice(1), 16);
  return (
    '#' +
    [n >> 16, (n >> 8) & 255, n & 255]
      .map(v =>
        Math.max(0, Math.min(255, Math.round(v * k)))
          .toString(16)
          .padStart(2, '0'),
      )
      .join('')
  );
}

// p(x, y, w, h, color) 畫一塊實心矩形；頭部中心線在 x = 15 與 16 之間
// prettier-ignore
const HATS = {
  topknot(p, l) { p(14, 1, 4, 4, l.hair); p(14, 4, 4, 1, l.trim); },
  crown(p, l) { p(14, 1, 4, 3, l.hair); p(12, 3, 8, 2, '#f2c14e'); p(15, 2, 2, 2, '#e2574c'); p(10, 3, 2, 1, '#f2c14e'); p(20, 3, 2, 1, '#f2c14e'); },
  band(p, l) { const c = l.hatc || l.trim; p(14, 2, 4, 3, l.hair); p(7, 8, 18, 2, c); p(25, 9, 3, 1, c); p(26, 10, 2, 3, c); },
  wrap(p, l) { p(8, 3, 16, 6, l.hatc); p(10, 2, 11, 1, l.hatc); p(8, 8, 16, 1, shade(l.hatc, .75)); p(24, 7, 2, 7, l.hatc); p(20, 3, 3, 5, shade(l.hatc, .87)); },
  scholar(p, l) { p(9, 1, 14, 7, l.hatc); p(11, 1, 1, 6, shade(l.hatc, 1.35)); p(15, 1, 2, 6, shade(l.hatc, 1.35)); p(20, 1, 1, 6, shade(l.hatc, 1.35)); p(8, 7, 16, 2, shade(l.hatc, .75)); },
  helmet(p, l) {
    p(8, 4, 16, 5, l.metal); p(10, 3, 12, 1, l.metal); p(7, 8, 3, 7, l.metal); p(22, 8, 3, 7, l.metal);
    p(20, 4, 3, 4, shade(l.metal, .8)); p(10, 4, 2, 2, '#ffffff'); p(8, 8, 16, 1, shade(l.metal, .7));
    p(14, 6, 4, 3, l.trim); p(15, 0, 2, 3, l.plume); p(17, 0, 4, 2, l.plume); p(20, 1, 3, 2, l.plume);
  },
  feathers(p, l) {
    HATS.crown(p, l);
    [[11, 2], [10, 1], [8, 0], [6, 0], [4, 1], [3, 2], [2, 4]].forEach(([x, y]) => { p(x, y, 2, 1, '#e8a23a'); p(30 - x, y, 2, 1, '#e8a23a'); });
    p(1, 5, 2, 2, '#e2574c'); p(29, 5, 2, 2, '#e2574c');
  },
  flower(p, l) { p(11, 1, 10, 4, l.hair); p(20, 3, 4, 4, '#ff6f91'); p(21, 4, 2, 2, '#ffe08a'); p(9, 3, 2, 2, '#ffd166'); },
  cap(p, l) { p(12, 1, 8, 4, l.hatc); p(11, 4, 10, 1, shade(l.hatc, .7)); p(13, 2, 1, 2, shade(l.hatc, 1.5)); p(9, 3, 14, 1, GOLD); },
  leaf(p, l) { p(7, 7, 18, 2, l.trim); [[9, 7], [13, 7], [17, 7], [21, 7]].forEach(([x], i) => p(x, 6, 2, 2, i % 2 ? '#5cc4b0' : '#e2574c')); p(20, 0, 2, 6, '#5cc4b0'); p(22, 1, 2, 5, '#e2574c'); p(18, 2, 2, 4, '#fff6e0'); },
  braid(p, l) { p(12, 1, 8, 3, l.hair); p(12, 3, 8, 1, l.robe); p(5, 12, 3, 12, l.hair); p(24, 12, 3, 9, l.hair); p(5, 21, 3, 1, l.trim); p(24, 19, 3, 1, l.trim); p(5, 16, 3, 1, shade(l.hair, .7)); p(24, 15, 3, 1, shade(l.hair, .7)); },
  buns(p, l) { p(5, 2, 6, 6, l.hair); p(21, 2, 6, 6, l.hair); p(8, 7, 3, 1, l.robe); p(21, 7, 3, 1, l.robe); },
};

// prettier-ignore
const BEARDS = {
  mustache(p, l) { p(12, 16, 3, 1, l.hair); p(17, 16, 3, 1, l.hair); },
  goatee(p, l) { BEARDS.mustache(p, l); p(15, 18, 2, 3, l.hair); },
  short(p, l) { p(9, 16, 2, 2, l.hair); p(21, 16, 2, 2, l.hair); p(10, 18, 12, 1, l.hair); p(12, 19, 8, 1, l.hair); },
  long(p, l) { BEARDS.mustache(p, l); p(12, 18, 8, 3, l.hair); p(13, 21, 6, 3, l.hair); p(14, 24, 4, 1, l.hair); p(18, 19, 1, 4, shade(l.hair, .8)); },
  guan(p, l) { BEARDS.mustache(p, l); p(11, 18, 10, 4, l.hair); p(12, 22, 8, 4, l.hair); p(14, 26, 4, 2, l.hair); p(14, 19, 1, 6, '#5a4650'); p(18, 19, 1, 5, '#5a4650'); },
  bushy(p, l) { p(7, 14, 3, 5, l.hair); p(22, 14, 3, 5, l.hair); p(6, 16, 2, 2, l.hair); p(24, 16, 2, 2, l.hair); p(9, 18, 14, 2, l.hair); p(11, 20, 10, 1, l.hair); p(11, 16, 4, 1, l.hair); p(17, 16, 4, 1, l.hair); },
};

const pole = (p, y = 8) => p(28, y, 1, 26, WOOD);
// prettier-ignore
const WEAPONS = {
  sword(p) { p(28, 11, 2, 12, STEEL); p(29, 11, 1, 12, '#b4c4d6'); p(28, 10, 1, 1, STEEL); p(26, 23, 6, 1, GOLD); p(28, 24, 2, 3, WOOD); },
  twin(p) { WEAPONS.sword(p); p(2, 11, 2, 12, STEEL); p(0, 23, 6, 1, GOLD); p(2, 24, 2, 3, WOOD); },
  dao(p) { p(28, 9, 3, 14, STEEL); p(30, 10, 1, 13, '#b4c4d6'); p(28, 8, 2, 1, STEEL); p(27, 23, 4, 1, GOLD); p(28, 24, 2, 3, WOOD); p(27, 27, 4, 1, GOLD); p(27, 28, 1, 2, GOLD); p(30, 28, 1, 2, GOLD); p(27, 30, 4, 1, GOLD); },
  jis(p) { [2, 29].forEach(x => { p(x, 12, 1, 17, WOOD); p(x, 8, 1, 5, STEEL); p(x - 1, 10, 3, 1, STEEL); p(x + 2, 9, 1, 5, STEEL); p(x + 1, 11, 1, 2, GOLD); }); },
  axe(p) { pole(p); p(29, 5, 3, 7, STEEL); p(32, 4, 2, 9, '#b4c4d6'); p(26, 7, 2, 3, STEEL); p(28, 3, 1, 5, GOLD); p(27, 13, 3, 1, '#e2574c'); },
  whip(p) { p(28, 7, 2, 16, '#8f93a8'); [9, 12, 15, 18, 21].forEach(y => p(27, y, 4, 1, '#c5c9da')); p(26, 23, 6, 1, GOLD); p(28, 24, 2, 4, WOOD); },
  knife(p) { p(28, 16, 2, 7, STEEL); p(28, 15, 1, 1, STEEL); p(27, 23, 4, 1, '#e2574c'); p(28, 24, 2, 3, WOOD); p(31, 8, 2, 4, STEEL); p(31, 12, 2, 2, '#e2574c'); },
  flute(p) { p(27, 9, 2, 18, '#5fae6a'); p(27, 12, 1, 1, INK); p(27, 15, 1, 1, INK); p(27, 18, 1, 1, INK); p(27, 10, 2, 1, GOLD); p(27, 25, 2, 1, GOLD); p(29, 26, 2, 4, '#e2574c'); },
  spear(p) { pole(p); p(28, 2, 1, 7, STEEL); p(27, 4, 3, 3, STEEL); p(27, 9, 3, 2, '#e2574c'); },
  snake(p) { pole(p); [[28, 1], [27, 2], [27, 3], [28, 4], [29, 5], [29, 6], [28, 7], [27, 8]].forEach(([x, y]) => p(x, y, 2, 1, STEEL)); p(27, 9, 3, 1, GOLD); },
  glaive(p) { pole(p); p(28, 2, 3, 8, STEEL); p(31, 3, 2, 5, STEEL); p(29, 1, 2, 1, STEEL); p(32, 4, 1, 3, '#b4c4d6'); p(27, 10, 4, 1, GOLD); p(27, 11, 2, 2, '#4fae66'); },
  halberd(p) { pole(p); p(28, 1, 1, 8, STEEL); p(27, 3, 3, 2, STEEL); p(31, 4, 2, 6, STEEL); p(29, 6, 2, 2, GOLD); p(33, 5, 1, 4, '#b4c4d6'); p(27, 10, 3, 2, '#e2574c'); },
  hammer(p) { pole(p, 12); p(25, 5, 8, 8, '#8f93a8'); p(25, 5, 8, 2, '#c5c9da'); p(31, 7, 2, 6, '#6f7389'); },
  scroll(p) { p(26, 17, 6, 9, '#fff3d0'); p(25, 16, 8, 1, WOOD); p(25, 26, 8, 1, WOOD); p(28, 18, 1, 6, INK); p(30, 18, 1, 4, INK); },
  fan(p) { p(28, 22, 1, 5, WOOD); p(25, 13, 7, 8, '#ffffff'); p(26, 11, 5, 2, '#ffffff'); p(27, 21, 3, 1, '#ffffff'); p(26, 13, 1, 6, '#c3d3e4'); p(28, 12, 1, 8, '#c3d3e4'); p(30, 13, 1, 6, '#c3d3e4'); },
  roundfan(p) { p(28, 22, 1, 5, WOOD); p(25, 14, 7, 7, '#fff3d6'); p(26, 13, 5, 9, '#fff3d6'); p(27, 16, 3, 3, '#ff6f91'); p(28, 17, 1, 1, GOLD); },
  bow(p) { p(27, 10, 2, 2, WOOD); p(29, 12, 2, 3, WOOD); p(30, 15, 2, 7, WOOD); p(29, 22, 2, 3, WOOD); p(27, 25, 2, 2, WOOD); p(27, 12, 1, 13, '#fff6e0'); p(24, 18, 9, 1, GOLD); p(33, 17, 1, 3, STEEL); },
  qin(p) { p(6, 24, 21, 4, WOOD); p(6, 24, 21, 1, '#c98350'); p(8, 25, 17, 1, '#fff3d6'); p(8, 27, 17, 1, '#fff3d6'); },
  torch(p) { p(28, 16, 2, 12, WOOD); p(26, 9, 6, 6, '#ff7a3c'); p(27, 7, 3, 2, '#ff7a3c'); p(28, 5, 1, 2, '#ff7a3c'); p(28, 11, 2, 4, '#ffe08a'); },
  staff(p) { pole(p); [11, 14, 17, 26, 29].forEach(y => p(27, y, 3, 1, GOLD)); p(26, 3, 5, 5, GOLD); p(27, 4, 3, 3, '#e2574c'); },
  gourd(p) { p(27, 14, 4, 4, '#e59b3c'); p(26, 18, 6, 6, '#e59b3c'); p(28, 12, 2, 2, WOOD); p(27, 17, 4, 1, '#e2574c'); p(27, 19, 1, 3, '#ffd08a'); },
};

function face(p, l, blink) {
  const e = l.eye || INK;
  const eye = (x, side) => {
    if (blink || l.eyes === 'happy') {
      p(x, 14, 3, 1, INK);
      if (l.eyes === 'happy') {
        p(x + 1, 13, 1, 1, INK);
        p(x + 1, 14, 1, 1, l.skin);
      }
      return;
    }
    if (l.eyes === 'sleepy') {
      p(x, 13, 3, 1, INK);
      p(x + side, 14, 2, 1, e);
      return;
    }
    if (l.eyes === 'wide') {
      p(x, 12, 3, 4, '#ffffff');
      p(x + side, 13, 2, 2, e);
      return;
    }
    p(x + side, 12, 2, 4, e);
    p(x + side, 12, 1, 1, '#ffffff');
  };
  eye(10, 1);
  eye(19, 0);
  if (l.eyes === 'sharp') {
    p(10, 10, 3, 1, l.hair);
    p(19, 10, 3, 1, l.hair);
  }
  if (l.girl) {
    p(10, 12, 1, 1, INK);
    p(21, 12, 1, 1, INK);
  }
  if (l.patch) {
    p(19, 12, 4, 4, INK);
    p(18, 11, 1, 1, INK);
    p(23, 11, 1, 1, INK);
  }
  p(9, 16, 2, 1, '#ff9b94');
  p(21, 16, 2, 1, '#ff9b94');
  p(15, 17, 2, 1, l.girl ? '#d8415f' : '#8c3b3b');
}

export function pixels(look, { blink = false } = {}) {
  const l = { skin: '#ffdcb8', hair: '#33252a', ...look };
  const g = Array.from({ length: SIZE }, () => Array(SIZE).fill(null));
  const p = (x, y, w, h, c) => {
    for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) if (g[j] && i >= 0 && i < SIZE) g[j][i] = c;
  };
  const b = l.big ? 1 : 0;

  if (l.cape) {
    p(8 - b, 20, 16 + 2 * b, 12, l.cape);
    p(7 - b, 25, 18 + 2 * b, 7, l.cape);
  }
  if (l.girl) p(7, 9, 18, 15, l.hair);
  if (l.weapon !== 'qin') WEAPONS[l.weapon](p);

  // 腳、身體、衣襟
  p(11 - b, 31, 4, 3, '#5a3b46');
  p(17 + b, 31, 4, 3, '#5a3b46');
  const wide = l.girl ? 2 : 0;
  p(11 - b, 19, 10 + 2 * b, 7, l.robe);
  p(10 - b - wide / 2, 26, 12 + 2 * b + wide, 6, l.robe);
  p(19 + b, 20, 2, 12, shade(l.robe, 0.84));
  p(10 - b - wide / 2, 31, 12 + 2 * b + wide, 1, l.trim);
  p(13, 19, 2, 2, l.trim);
  p(14, 21, 2, 2, l.trim);
  p(16, 20, 2, 1, l.trim);
  p(17, 19, 2, 1, l.trim);
  p(11 - b, 25, 10 + 2 * b, 2, l.trim);
  p(15, 25, 2, 2, shade(l.trim, 0.7));

  // 手臂
  const s = l.robe;
  p(7 - b, 20, 4, 4, s);
  p(5 - b, 22, 3, 3, s);
  p(4 - b, 24, 3, 2, l.skin);
  p(21 + b, 20, 4, 4, shade(s, 0.9));
  p(24, 22, 3, 3, shade(s, 0.9));
  p(26, 23, 3, 2, l.skin);
  if (l.bells) {
    p(12, 27, 2, 2, GOLD);
    p(18, 27, 2, 2, GOLD);
    p(4, 26, 2, 2, GOLD);
  }

  // 頭
  p(8, 6, 16, 12, l.skin);
  p(9, 5, 14, 14, l.skin);
  p(l.ears ? 6 : 7, 12, 2, l.ears ? 5 : 3, l.skin);
  p(24, 12, l.ears ? 2 : 1, l.ears ? 5 : 3, l.skin);
  p(8, 4, 16, 5, l.hair);
  p(10, 3, 12, 1, l.hair);
  p(7, 6, 2, 6, l.hair);
  p(23, 6, 2, 6, l.hair);
  p(10, 9, 3, 1, l.hair);
  p(18, 9, 4, 1, l.hair);
  p(11, 5, 4, 1, shade(l.hair, 1.5));
  if (l.girl) {
    p(7, 10, 2, 11, l.hair);
    p(23, 10, 2, 11, l.hair);
  }
  face(p, l, blink);
  if (l.beard) BEARDS[l.beard](p, l);
  HATS[l.hat](p, l);
  if (l.weapon === 'qin') {
    WEAPONS.qin(p);
    p(9, 23, 3, 2, l.skin);
    p(20, 23, 3, 2, l.skin);
  }

  // 自動描邊
  const out = g.map(r => r.slice());
  for (let y = 0; y < SIZE; y++)
    for (let x = 0; x < SIZE; x++) {
      if (
        !g[y][x] &&
        [
          [1, 0],
          [-1, 0],
          [0, 1],
          [0, -1],
        ].some(([a, c]) => g[y + c]?.[x + a])
      )
        out[y][x] = INK;
    }
  return out;
}

// 造型可用值。由零件表自動產生，測試用它檢查武將資料。
export const LOOK_OPTIONS = {
  hat: Object.keys(HATS),
  beard: Object.keys(BEARDS),
  weapon: Object.keys(WEAPONS),
  eyes: ['dot', 'sharp', 'sleepy', 'wide', 'happy'],
};

const cache = new Map();
export function sprite(hero, blink = false) {
  const key = hero.id + blink;
  if (!cache.has(key)) {
    const cv = document.createElement('canvas');
    cv.width = cv.height = SIZE;
    const c = cv.getContext('2d');
    pixels(hero.look, { blink }).forEach((r, y) =>
      r.forEach((col, x) => {
        if (col) {
          c.fillStyle = col;
          c.fillRect(x, y, 1, 1);
        }
      }),
    );
    cache.set(key, cv);
  }
  return cache.get(key);
}

export function paint(canvas, hero, blink = false) {
  canvas.width = canvas.height = SIZE;
  canvas.getContext('2d').drawImage(sprite(hero, blink), 0, 0);
}

// 單獨畫出一件兵器（含描邊），畫布會裁到剛好的大小。
export function paintArm(canvas, type) {
  const cells = new Map();
  WEAPONS[type]((x, y, w, h, c) => {
    for (let j = y; j < y + h; j++)
      for (let i = x; i < x + w; i++) {
        const a = (type === 'twin' || type === 'jis') && i > 14 ? i - 18 : i;
        cells.set(a + ',' + j, [a, j, c]);
      }
  }); // 雙劍靠攏
  const all = [...cells.values()];
  const x0 = Math.min(...all.map(a => a[0])) - 1,
    y0 = Math.min(...all.map(a => a[1])) - 1;
  canvas.width = Math.max(...all.map(a => a[0])) - x0 + 2;
  canvas.height = Math.max(...all.map(a => a[1])) - y0 + 2;
  const c = canvas.getContext('2d');
  c.fillStyle = INK;
  all.forEach(([x, y]) => {
    c.fillRect(x - x0 - 1, y - y0, 3, 1);
    c.fillRect(x - x0, y - y0 - 1, 1, 3);
  });
  all.forEach(([x, y, col]) => {
    c.fillStyle = col;
    c.fillRect(x - x0, y - y0, 1, 1);
  });
  canvas.style.width =
    canvas.width * Math.max(3, Math.min(5, Math.floor(84 / canvas.width), Math.floor(120 / canvas.height))) + 'px';
}
