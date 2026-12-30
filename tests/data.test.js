// 資料完整性：資料靠字串 id 互相引用，打錯字時由這裡擋下，並指出是哪一筆。
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { ARMS } from '../js/data/arms.js';
import { BATTLES } from '../js/data/battles.js';
import { FACTIONS, STATS } from '../js/data/factions.js';
import { GEO } from '../js/data/geo.js';
import { ALL_ENTRIES, HEROES, HERO_BY_ID } from '../js/data/heroes/index.js';
import { IDIOMS } from '../js/data/idioms.js';
import { LORDS, SEEDS, YEARS } from '../js/data/realms.js';
import { EDGES, KINDS } from '../js/data/relations.js';
import { grid } from '../js/lib/projection.js';
import { LOOK_OPTIONS, pixels } from '../js/render/sprite.js';

// 收集所有問題再一次列出，不必修一個跑一次
const none = problems => assert.deepEqual(problems, []);
const missing = (where, ids) =>
  ids.filter(id => !Object.hasOwn(HERO_BY_ID, id)).map(id => `${where} 引用了不存在的武將 ${id}`);
const inMap = ([lon, lat]) => lon >= GEO.west && lon <= GEO.east && lat >= GEO.south && lat <= GEO.north;

test('武將 id 不重複，勢力都存在', () => {
  const ids = ALL_ENTRIES.map(h => h.id);
  none(ids.filter((id, i) => ids.indexOf(id) !== i));
  none(ALL_ENTRIES.filter(h => !Object.hasOwn(FACTIONS, h.f)).map(h => `${h.id} 的勢力 ${h.f} 不存在`));
});

test('武將文字欄位與能力值完整', () => {
  const problems = [];
  for (const h of HEROES) {
    if (!/^[a-z]+(-[a-z]+)*$/.test(h.id)) problems.push(`${h.id} 的 id 格式不對`);
    for (const k of ['name', 'zi', 'life', 'home', 'title', 'weapon', 'history', 'novel'])
      if (typeof h[k] !== 'string' || !h[k].trim()) problems.push(`${h.id} 缺少 ${k}`);
    for (const k of Object.keys(STATS))
      if (!Number.isInteger(h.stats[k]) || h.stats[k] < 1 || h.stats[k] > 10)
        problems.push(`${h.id} 的 ${k} 應為 1–10 的整數`);
  }
  none(problems);
});

test('武將造型的值都畫得出來', () => {
  const problems = [];
  for (const { id, look } of HEROES) {
    for (const [k, options] of Object.entries(LOOK_OPTIONS)) {
      const optional = k === 'beard' || k === 'eyes';
      if (!(optional && look[k] === undefined) && !options.includes(look[k]))
        problems.push(`${id} 的 ${k} 不可用：${look[k]}`);
    }
    const needed = ['robe', 'trim'];
    if (['wrap', 'scholar', 'cap'].includes(look.hat)) needed.push('hatc');
    if (look.hat === 'helmet') needed.push('metal', 'plume');
    for (const k of needed) if (!look[k]) problems.push(`${id} 缺少顏色 ${k}`);
    for (const k of ['robe', 'trim', 'hair', 'skin', 'cape', 'eye', 'hatc', 'metal', 'plume'])
      if (look[k] !== undefined && !/^#[0-9a-f]{6}$/i.test(look[k]))
        problems.push(`${id} 的 ${k} 不是六位色碼：${look[k]}`);
  }
  none(problems);
  for (const h of HEROES)
    for (const blink of [false, true])
      none(
        pixels(h.look, { blink })
          .flat()
          .filter(c => c && !/^#[0-9a-f]{6}$/i.test(c)),
      );
});

test('所有人物引用都存在', () => {
  none([
    ...HEROES.flatMap(h => missing(`武將 ${h.id}`, h.ties)),
    ...HEROES.filter(h => h.ties.includes(h.id)).map(h => `${h.id} 的相關人物包含自己`),
    ...BATTLES.flatMap(b => missing(`戰役 ${b.name}`, b.who)),
    ...IDIOMS.flatMap(i => missing(`典故 ${i.name}`, i.who)),
    ...YEARS.flatMap(([year, , , who]) => missing(`${year} 年勢力`, who.split(' '))),
    ...EDGES.flatMap(e => missing(`關係 ${e.a} ${e.b}`, [e.a, e.b])),
  ]);
});

test('關係有種類與說明，且同種類不重複', () => {
  const seen = new Set();
  const problems = [];
  for (const { a, b, label, kind } of EDGES) {
    if (!Object.hasOwn(KINDS, kind) || !label || a === b) problems.push(`關係格式錯誤：${a} ${b} ${label}`);
    const key = `${kind}:${[a, b].sort().join(' ')}`;
    if (seen.has(key)) problems.push(`關係重複：${key}`);
    seen.add(key);
  }
  none(problems);
});

test('兵器說明與兵器圖一一對應', () => {
  assert.deepEqual(Object.keys(ARMS).sort(), [...LOOK_OPTIONS.weapon].sort());
});

test('戰役與典故欄位正確', () => {
  none(BATTLES.filter(b => !inMap(b.at)).map(b => `${b.name} 的座標超出地圖`));
  none(BATTLES.filter(b => b.tag.some(v => !(v >= 0 && v <= 100))).map(b => `${b.name} 的標籤位置超出地圖`));
  none(IDIOMS.filter(i => !['史', '說'].includes(i.kind)).map(i => `${i.name} 的 kind 不對`));
});

test('每郡都有各年份的歸屬，代碼都存在', () => {
  const problems = [];
  for (const [name, lon, lat, owners] of SEEDS) {
    if (!inMap([lon, lat])) problems.push(`${name} 的座標超出地圖`);
    if (owners?.length !== YEARS.length) problems.push(`${name} 的歸屬應有 ${YEARS.length} 個`);
    for (const o of owners ?? '')
      if (o !== '.' && !Object.hasOwn(LORDS, o)) problems.push(`${name} 的歸屬代碼 ${o} 不存在`);
  }
  none(problems);
});

test('地形點陣大小正確', () => {
  const rows = grid();
  assert.equal(rows.length, GEO.h);
  none(rows.flatMap((r, y) => (r.length === GEO.w ? [] : [`第 ${y} 列寬度為 ${r.length}`])));
});

test('頁面與 README 寫死的數量和資料一致', async () => {
  const read = f => readFile(new URL(`../${f}`, import.meta.url), 'utf8');
  const html = await read('index.html');
  const digits = '零一二三四五六七八九';
  const zh = n => (n < 10 ? digits[n] : `${n < 20 ? '' : digits[Math.floor(n / 10)]}十${n % 10 ? digits[n % 10] : ''}`);
  const expected = [
    `收錄 ${HEROES.length} 位`,
    `${Object.keys(ARMS).length} 種兵器`,
    `${zh(IDIOMS.length)}則成語典故`,
    `${zh(IDIOMS.length)}個還在用的三國典故`,
    `${zh(BATTLES.length)}場大戰年表`,
    `${zh(BATTLES.length)}場大戰，`,
  ];
  none(expected.filter(s => !html.includes(s)).map(s => `index.html 應該寫「${s}」`));
  assert.ok((await read('README.md')).includes(`${HEROES.length} 位三國人物`), 'README 的人數要更新');
});
