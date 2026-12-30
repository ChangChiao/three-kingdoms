// 大戰段落：戰場地圖、地點說明與年表。
import { BATTLES } from '../data/battles.js';
import { $ } from '../lib/dom.js';
import { drawMap } from './battle-map.js';
import { minis, paintPics, showMinis } from './hero-button.js';

const FIRST = '赤壁之戰'; // 一開始選取的戰役

export function startBattles() {
  let now = 0;

  $('battles').innerHTML = BATTLES.map(
    (b, i) =>
      `<li><b class="year">${b.year}</b><h3>${b.name}</h3><button class="btn locate" data-locate="${i}">在地圖上看</button><p>${b.text}</p><div class="row">${minis(b.who)}</div></li>`,
  ).join('');
  paintPics($('battles'));

  const select = drawMap($('map'), BATTLES, i => {
    now = i;
    const b = BATTLES[i];
    $('w-year').textContent = b.year;
    $('w-name').textContent = b.name;
    $('w-place').textContent = b.place;
    $('w-now').textContent = b.now;
    $('w-note').textContent = b.note;
    showMinis($('w-who'), b.who);
    $('battles')
      .querySelectorAll('li')
      .forEach((li, j) => li.classList.toggle('on', i === j));
  });

  $('w-prev').addEventListener('click', () => select((now + BATTLES.length - 1) % BATTLES.length));
  $('w-next').addEventListener('click', () => select((now + 1) % BATTLES.length));
  $('battles').addEventListener('click', e => {
    const b = e.target.closest('[data-locate]');
    if (!b) return;
    select(+b.dataset.locate);
    $('map').scrollIntoView({ block: 'center' });
  });
  select(
    Math.max(
      0,
      BATTLES.findIndex(b => b.name === FIRST),
    ),
  );
}
