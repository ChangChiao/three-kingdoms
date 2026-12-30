// 共用的武將小圖與按鈕。帶 data-open 的元素被點擊時，由 app.js 統一開啟武將頁。
import { HEROES, HERO_BY_ID } from '../data/heroes/index.js';
import { paint } from '../render/sprite.js';

export const heroNo = h => `No.${String(HEROES.indexOf(h) + 1).padStart(2, '0')}`;

export const pic = id => `<canvas data-id="${id}" width="36" height="36" aria-hidden="true"></canvas>`;

const mini = id => `<button class="mini" data-open="${id}">${pic(id)}<span>${HERO_BY_ID[id].name}</span></button>`;
export const minis = ids => ids.map(mini).join('');

// innerHTML 只會建立空白畫布，插入後要呼叫這個才會畫上人物
export const paintPics = root =>
  root.querySelectorAll('canvas[data-id]').forEach(cv => paint(cv, HERO_BY_ID[cv.dataset.id]));

export function showMinis(root, ids) {
  root.innerHTML = minis(ids);
  paintPics(root);
}
