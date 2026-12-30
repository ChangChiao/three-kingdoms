// 兵器譜。使用者由武將的 look.weapon 自動帶出。
import { ARMS } from '../data/arms.js';
import { HEROES } from '../data/heroes/index.js';
import { $ } from '../lib/dom.js';
import { paintArm } from '../render/sprite.js';
import { minis, paintPics } from './hero-button.js';

const usersOf = weapon => HEROES.filter(h => h.look.weapon === weapon).map(h => h.id);

export function startArms() {
  const root = $('arms');
  root.innerHTML = Object.entries(ARMS)
    .map(
      ([k, a]) => `<li><div class="rack"><canvas data-arm="${k}" aria-hidden="true"></canvas></div><div class="tell">
  <h3>${a.name}</h3><small>${a.kind}</small><p>${a.fact}</p><p>${a.tale}</p>
  <div class="row">${minis(usersOf(k))}</div></div></li>`,
    )
    .join('');
  paintPics(root);
  root.querySelectorAll('[data-arm]').forEach(cv => paintArm(cv, cv.dataset.arm));
}
