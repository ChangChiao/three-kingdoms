// 成語典故，可依出處篩選。
import { IDIOMS } from '../data/idioms.js';
import { $ } from '../lib/dom.js';
import { minis, paintPics } from './hero-button.js';

const SOURCES = [
  ['全部', '全部'],
  ['史', '古籍有載'],
  ['說', '小說與俗語'],
];

export function startIdioms() {
  let source = '全部';

  function draw() {
    $('sources').innerHTML = SOURCES.map(
      ([k, name]) =>
        `<button data-src="${k}" aria-pressed="${k === source}" style="--c:#33203b;--t:#fff">${name}</button>`,
    ).join('');
    $('idioms-list').innerHTML = IDIOMS.filter(i => source === '全部' || i.kind === source)
      .map(
        i =>
          `<li><h3>${i.name}</h3><p class="mean">${i.mean}</p><p>${i.story}</p><p class="src">${i.src}</p><div class="row">${minis(i.who)}</div></li>`,
      )
      .join('');
    paintPics($('idioms-list'));
  }

  $('sources').addEventListener('click', e => {
    const b = e.target.closest('[data-src]');
    if (!b) return;
    source = b.dataset.src;
    draw();
  });
  draw();
}
