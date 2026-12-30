// 經緯度與地圖格子的換算，以及點陣地形的解碼。
import { GEO } from '../data/geo.js';

// [經度, 緯度] → 地圖上的 [橫, 縱] 比例（0–1）
export const pos = ([lon, lat]) => [
  (lon - GEO.west) / (GEO.east - GEO.west),
  (GEO.north - lat) / (GEO.north - GEO.south),
];

// 格子座標 → [經度, 緯度]
export const lonLatAt = (x, y) => [
  GEO.west + (x / GEO.w) * (GEO.east - GEO.west),
  GEO.north - (y / GEO.h) * (GEO.north - GEO.south),
];

// 解開行程編碼，每列還原成 GEO.w 個字元
export const grid = () => GEO.rows.map(r => r.replace(/(\d+)(.)/g, (_, n, ch) => ch.repeat(n)));
