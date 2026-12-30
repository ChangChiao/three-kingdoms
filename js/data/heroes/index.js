// 武將資料的唯一入口：其他模組一律從這裡取用。
import { FACTIONS } from '../factions.js';
import { MAIN } from './main.js';
import { MORE } from './more.js';

export const ALL_ENTRIES = [...MAIN, ...MORE];

// 依陣營順序合併；同陣營內先列主要武將。陣列順序就是圖鑑編號。
export const HEROES = Object.keys(FACTIONS).flatMap(f => ALL_ENTRIES.filter(h => h.f === f));

export const HERO_BY_ID = Object.fromEntries(HEROES.map(h => [h.id, h]));
