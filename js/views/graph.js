// 人物關係圖：「全圖」依陣營排成區塊，「單人」把某一位放在中央。
import { FACTIONS } from '../data/factions.js';
import { HEROES, HERO_BY_ID } from '../data/heroes/index.js';
import { EDGES, KINDS } from '../data/relations.js';
import { paint } from '../render/sprite.js';

// 各陣營區塊：左上角（欄, 列）與每列人數
const BLOCKS = { wei: [0, 0, 7], jin: [8.2, 0, 4], qun: [0, 3.6, 12.2], shu: [0, 6.2, 6], wu: [6.2, 6.2, 6] };
const CW = 80,
  CH = 82,
  HEAD = 36,
  RING = 24;

export function startGraph({ box, chips, modes, side }) {
  let mode = matchMedia('(max-width: 760px)').matches ? 'one' : 'all',
    who = mode === 'one' ? 'liu-bei' : null;
  const on = new Set(['kin', 'wed', 'bond', 'foe']);

  // 某人的關係，同一對象的多重關係合併
  const linksOf = id => {
    const m = new Map();
    EDGES.forEach(e => {
      if (!on.has(e.kind) || (e.a !== id && e.b !== id)) return;
      const o = e.a === id ? e.b : e.a;
      const label = e.kind === 'lord' ? (e.a === id ? '部下' : '主公') : e.label;
      m.has(o) ? m.get(o).labels.push(label) : m.set(o, { id: o, kind: e.kind, labels: [label] });
    });
    return [...m.values()];
  };
  const node = (id, x, y, unit, cls = '', sub = '') =>
    `<button class="node ${cls}" data-node="${id}" style="left:${x}${unit};top:${y}${unit};--c:${FACTIONS[HERO_BY_ID[id].f].color}"><canvas></canvas><b>${HERO_BY_ID[id].name}</b>${sub ? `<small>${sub}</small>` : ''}</button>`;

  function drawAll() {
    const at = {},
      heads = [];
    let H = 0;
    Object.entries(BLOCKS).forEach(([f, [c, r, n]]) => {
      const list = HEROES.filter(h => h.f === f),
        m = Math.floor(n),
        rows = Math.ceil(list.length / m);
      const x0 = c * CW + 8,
        y0 = r * CH + 8;
      heads.push(
        `<div class="zone" style="left:${x0}px;top:${y0}px;width:${n * CW}px;height:${rows * CH + HEAD}px;background:${FACTIONS[f].soft};--c:${FACTIONS[f].color}"><i style="color:${FACTIONS[f].text}">${FACTIONS[f].name}</i></div>`,
      );
      list.forEach((h, i) => {
        at[h.id] = [x0 + ((i % m) + 0.5) * CW, y0 + HEAD + (Math.floor(i / m) + 0.5) * CH - 4];
      });
      H = Math.max(H, y0 + rows * CH + HEAD + 8);
    });
    const W = 12.2 * CW + 16;
    const near = new Set(who ? [who, ...linksOf(who).map(l => l.id)] : []);
    const lines = EDGES.filter(e => on.has(e.kind))
      .map(e => {
        const hit = who && (e.a === who || e.b === who);
        return `<line x1="${at[e.a][0]}" y1="${at[e.a][1]}" x2="${at[e.b][0]}" y2="${at[e.b][1]}" stroke="${KINDS[e.kind].color}" class="${hit ? 'hit' : who ? 'off' : ''}"/>`;
      })
      .join('');
    box.className = 'net all';
    box.innerHTML = `<div class="stage-all" style="width:${W}px;height:${H}px">${heads.join('')}<svg width="${W}" height="${H}" aria-hidden="true">${lines}</svg>
      ${HEROES.map(h => node(h.id, ...at[h.id], 'px', who ? (h.id === who ? 'me' : near.has(h.id) ? 'near' : 'off') : '')).join('')}</div>`;
  }

  function drawOne() {
    const all = linksOf(who),
      list = all.slice(0, RING);
    const inner = list.length > 13 ? Math.floor(list.length * 0.36) : 0;
    const place = (l, i, n, rx, ry, off) => {
      const t = -Math.PI / 2 + ((i + off) / n) * Math.PI * 2;
      return [l, 50 + rx * Math.cos(t), 49 + ry * Math.sin(t)];
    };
    const pts = [
      ...list.slice(0, inner).map((l, i) => place(l, i, inner, 22, 23, 0.28)),
      ...list.slice(inner).map((l, i) => place(l, i, list.length - inner, inner ? 42 : 36, inner ? 41 : 36, 0)),
    ];
    box.className = 'net one';
    box.innerHTML = `<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${pts.map(([l, x, y]) => `<line x1="50" y1="49" x2="${x}" y2="${y}" stroke="${KINDS[l.kind].color}" class="hit"/>`).join('')}</svg>
      ${pts.map(([l, x, y]) => node(l.id, x, y, '%', 'near', l.labels.join('、'))).join('')}${node(who, 50, 49, '%', 'me')}`;
  }

  function drawSide() {
    if (!who) {
      side.innerHTML = '<h3>點一位人物</h3><p>他的關係會亮起來，其他人會變淡。線的顏色對應上方的關係種類。</p>';
      return;
    }
    const links = linksOf(who),
      h = HERO_BY_ID[who];
    side.innerHTML = `<h3>${h.name}</h3><p>${h.title}</p><button class="btn" data-open="${who}">看武將頁</button>
      ${
        Object.entries(KINDS)
          .map(([k, v]) => {
            const g = links.filter(l => l.kind === k);
            return g.length
              ? `<h4 style="--c:${v.color}">${v.name}</h4><ul>${g.map(l => `<li><button data-node="${l.id}">${HERO_BY_ID[l.id].name}</button> ${l.labels.join('、')}</li>`).join('')}</ul>`
              : '';
          })
          .join('') || ''
      }
      ${links.length ? '' : '<p>目前選的關係種類裡沒有連線，可以多開幾種。</p>'}
      ${mode === 'one' && links.length > RING ? `<p>圖上只畫出前 ${RING} 位，其餘列在這裡。</p>` : ''}`;
  }

  function draw() {
    chips.innerHTML = Object.entries(KINDS)
      .map(
        ([k, v]) =>
          `<button data-kind="${k}" aria-pressed="${on.has(k)}" style="--c:${v.color};--t:#fff">${v.name}</button>`,
      )
      .join('');
    modes.innerHTML = [
      ['all', '全圖'],
      ['one', '單人'],
    ]
      .map(
        ([k, n]) => `<button data-mode="${k}" aria-pressed="${mode === k}" style="--c:#33203b;--t:#fff">${n}</button>`,
      )
      .join('');
    const { scrollLeft } = box;
    mode === 'all' ? drawAll() : drawOne();
    box.scrollLeft = scrollLeft;
    box.querySelectorAll('.node').forEach(n => paint(n.firstChild, HERO_BY_ID[n.dataset.node]));
    drawSide();
  }

  const show = id => {
    who = id;
    draw();
  };
  [box, side].forEach(el =>
    el.addEventListener('click', e => {
      const n = e.target.closest('[data-node]');
      if (n) show(mode === 'all' && el === box && n.dataset.node === who ? null : n.dataset.node);
    }),
  );
  chips.addEventListener('click', e => {
    const b = e.target.closest('[data-kind]');
    if (b) {
      const k = b.dataset.kind;
      on.has(k) ? on.delete(k) : on.add(k);
      draw();
    }
  });
  modes.addEventListener('click', e => {
    const b = e.target.closest('[data-mode]');
    if (b) {
      mode = b.dataset.mode;
      if (mode === 'one') who ||= 'liu-bei';
      draw();
    }
  });
  draw();
  return id => {
    mode = 'one';
    show(id);
  };
}
