import assert from 'node:assert/strict';
import test from 'node:test';
import { HEROES } from '../js/data/heroes/index.js';
import { createFavorites, KEY } from '../js/lib/favorites.js';
import { lonLatAt, pos } from '../js/lib/projection.js';
import { selectHeroes } from '../js/lib/select-heroes.js';
import { GEO } from '../js/data/geo.js';

const memory = initial => {
  const data = new Map(initial === undefined ? [] : [[KEY, initial]]);
  return { getItem: k => data.get(k) ?? null, setItem: (k, v) => data.set(k, v) };
};
const favorites = storage => createFavorites({ isValid: id => id !== 'gone', getStorage: () => storage });

test('收藏會寫入儲存並能讀回，已移除的武將會略過', () => {
  const storage = memory('["cao-cao","gone"]');
  const favs = favorites(storage);
  assert.equal(favs.size, 1);
  favs.toggle('liu-bei');
  favs.toggle('cao-cao');
  assert.deepEqual(JSON.parse(storage.getItem(KEY)), ['liu-bei']);
  assert.ok(favorites(storage).has('liu-bei'));
});

test('收藏內容損毀或儲存被停用時照常運作', () => {
  assert.equal(favorites(memory('{壞掉')).size, 0);
  assert.equal(favorites(memory('null')).size, 0);
  const favs = createFavorites({
    isValid: () => true,
    getStorage() {
      throw new Error('denied');
    },
  });
  favs.toggle('cao-cao');
  assert.ok(favs.has('cao-cao'));
});

test('收藏的 key 不可變動，否則使用者的收藏會消失', () => {
  assert.equal(KEY, 'pixel-sanguo-favs');
});

test('篩選、搜尋、排序', () => {
  assert.deepEqual(selectHeroes(HEROES), HEROES);
  assert.ok(selectHeroes(HEROES, { tab: 'shu' }).every(h => h.f === 'shu'));
  assert.deepEqual(
    selectHeroes(HEROES, { query: '孟德' }).map(h => h.id),
    ['cao-cao'],
  );
  assert.deepEqual(
    selectHeroes(HEROES, { tab: 'fav', isFav: id => id === 'lu-bu' }).map(h => h.id),
    ['lu-bu'],
  );
  const byWu = selectHeroes(HEROES, { sort: 'wu' }).map(h => h.stats.wu);
  assert.deepEqual(
    byWu,
    [...byWu].sort((a, b) => b - a),
  );
});

test('經緯度與格子座標可互相換算', () => {
  const [x, y] = pos([112.5, 34.7]);
  const [lon, lat] = lonLatAt(x * GEO.w, y * GEO.h);
  assert.ok(Math.abs(lon - 112.5) < 1e-9 && Math.abs(lat - 34.7) < 1e-9);
});
