// 首屏的像素城門場景。點場景中的武將會呼叫 onPick(hero)。
import { FACTIONS } from '../data/factions.js';
import { sprite, SIZE } from '../render/sprite.js';

export function startScene(canvas, cast, onPick) {
  const c = canvas.getContext('2d');
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  let W = 0,
    H = 0,
    spots = [],
    back;

  // prettier-ignore
  function backdrop() {
    back = document.createElement('canvas');
    back.width = W; back.height = H;
    const b = back.getContext('2d');
    const r = (x, y, w, h, col) => { b.fillStyle = col; b.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
    const ground = H - 24, mid = W >> 1;
    ['#6fcdf0', '#86d7f3', '#a3e2f5', '#c4eef5', '#e6f8ee'].forEach((col, i) => r(0, i * ground / 5, W, ground / 5 + 1, col));
    // 太陽
    const sx = W * .83, sy = 24;
    for (let y = -11; y <= 11; y++) { const w = Math.round(Math.sqrt(121 - y * y)); r(sx - w, sy + y, w * 2, 1, '#fff3a8'); }
    // 遠山兩層
    const hills = (base, amp, f, col, lit) => { for (let x = 0; x < W; x++) { const h = base + amp * Math.sin(x / f) + amp * .5 * Math.sin(x / f * 2.3 + 1); const y = Math.round((ground - h) / 2) * 2; r(x, y, 1, H, col); r(x, y, 1, 2, lit); } };
    hills(34, 10, 19, '#9bcfe0', '#c9ecf0');
    hills(20, 6, 13, '#74bfa8', '#a4dfb8');
    // 城牆
    const wt = ground - 24;
    r(0, wt, W, 24, '#e9a877'); r(0, wt + 18, W, 6, '#d08c62');
    for (let x = 0; x < W; x += 10) { r(x, wt - 4, 6, 4, '#e9a877'); r(x, wt - 4, 6, 1, '#ffd0a0'); }
    for (let y = 0; y < 3; y++) for (let x = (y % 2) * 8; x < W; x += 16) r(x, wt + 3 + y * 6, 7, 1, '#c98058');
    // 城樓與城門
    r(mid - 30, wt - 8, 60, 32, '#f3bb8a'); r(mid - 30, wt - 8, 60, 2, '#ffe0b5');
    r(mid - 10, wt + 6, 20, 18, '#6e3448'); r(mid - 8, wt + 4, 16, 2, '#6e3448'); r(mid - 1, wt + 6, 2, 18, '#4f2436');
    r(mid - 22, wt - 22, 44, 14, '#fff0d0');
    for (let x = -20; x <= 18; x += 9) r(mid + x, wt - 22, 3, 14, '#d8443e');
    const roof = (y, w) => { for (let i = 0; i < 6; i++) r(mid - w + (5 - i) * 2, y + i, (w - (5 - i) * 2) * 2, 1, i % 2 ? '#3d5a9e' : '#5377c2'); r(mid - w - 2, y + 4, 4, 1, '#5377c2'); r(mid + w - 2, y + 4, 4, 1, '#5377c2'); r(mid - w - 3, y + 3, 2, 1, '#f2c14e'); r(mid + w + 1, y + 3, 2, 1, '#f2c14e'); };
    roof(wt - 28, 28); r(mid - 13, wt - 34, 26, 6, '#fff0d0'); r(mid - 9, wt - 34, 3, 6, '#d8443e'); r(mid + 6, wt - 34, 3, 6, '#d8443e'); roof(wt - 40, 19);
    // 旗幟
    Object.values(FACTIONS).filter(f => f.name !== '魏晉').map(f => f.color).forEach((col, i) => {
      const x = mid + [-64, -46, 40, 58][i];
      r(x, wt - 26, 1, 26, '#6e3448'); r(x + 1, wt - 25, 9, 13, col); r(x + 1, wt - 12, 3, 2, col); r(x + 7, wt - 12, 3, 2, col); r(x + 4, wt - 21, 3, 5, '#fff0d0');
    });
    // 地面
    r(0, ground, W, 24, '#8fd16a'); r(0, ground, W, 2, '#c3ec8a'); r(0, H - 5, W, 5, '#6fb552');
    for (let i = 0; i < W / 7; i++) { const x = (i * 37) % W, y = ground + 4 + (i * 13) % 14; r(x, y, 2, 1, '#6fb552'); if (i % 4 === 0) { r(x + 3, y - 1, 2, 2, ['#ff8fb0', '#fff', '#ffe066'][i % 3]); } }
    for (let i = 0; i < 24; i++) r(mid - 10 - i / 2, ground + i, 20 + i, 1, '#f0d79a');
  }

  function layout() {
    const cw = canvas.clientWidth,
      ch = canvas.clientHeight;
    const k = cw < 560 ? 2 : 3;
    W = Math.ceil(cw / k);
    H = Math.ceil(ch / k);
    canvas.width = W;
    canvas.height = H;
    const n = Math.min(cast.length, Math.floor(W / 37));
    const gap = W / n;
    spots = cast
      .slice(0, n)
      .map((h, i) => ({ h, x: Math.round(gap * i + (gap - SIZE) / 2), y: H - SIZE - 3 - (i % 2) * 6, jump: 0 }));
    backdrop();
    draw(0);
  }

  function draw(t) {
    c.drawImage(back, 0, 0);
    const cloud = (x, y) => {
      c.fillStyle = '#fff';
      c.fillRect(x, y + 3, 22, 4);
      c.fillRect(x + 4, y, 9, 4);
      c.fillRect(x + 11, y + 1, 7, 3);
      c.fillStyle = '#dff3fa';
      c.fillRect(x, y + 6, 22, 1);
    };
    [
      [0.05, 12],
      [0.42, 26],
      [0.68, 8],
    ].forEach(([f, y]) => cloud(Math.round((f * W + t / 400) % (W + 30)) - 24, y));
    [...spots]
      .sort((a, b) => a.y - b.y)
      .forEach(s => {
        const i = spots.indexOf(s),
          step = Math.floor(t / 420 + i * 0.5) % 2;
        const air = t < s.jump ? Math.round(12 * Math.sin(((s.jump - t) / 400) * Math.PI)) : step;
        c.fillStyle = '#5a9c4866';
        c.fillRect(s.x + 7, s.y + 33, 18, 3);
        c.drawImage(sprite(s.h, Math.floor(t / 180 + i * 7) % 19 === 0), s.x, s.y - air);
      });
  }

  let last = 0;
  function loop(t) {
    if (back && !still.matches && t - last > 60 && !document.hidden) {
      last = t;
      draw(t);
    }
    requestAnimationFrame(loop);
  }

  const hit = e => {
    const b = canvas.getBoundingClientRect();
    const x = ((e.clientX - b.left) * W) / b.width,
      y = ((e.clientY - b.top) * H) / b.height;
    return spots.find(s => x > s.x + 2 && x < s.x + 32 && y > s.y && y < s.y + SIZE);
  };
  canvas.addEventListener('pointermove', e => {
    canvas.style.cursor = hit(e) ? 'pointer' : '';
  });
  canvas.addEventListener('click', e => {
    const s = hit(e);
    if (!s) return;
    s.jump = performance.now() + 400;
    setTimeout(() => onPick(s.h), still.matches ? 0 : 320);
  });

  const ro = new ResizeObserver(layout);
  ro.observe(canvas);
  requestAnimationFrame(loop);
}
