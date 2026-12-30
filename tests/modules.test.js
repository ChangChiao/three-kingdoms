// 沒有建置步驟，所以在這裡確認每個模組的 import 路徑與名稱都對得上。
import { readdir } from 'node:fs/promises';
import test from 'node:test';

const root = new URL('../js/', import.meta.url);

test('所有模組都能載入', async () => {
  const files = await readdir(root, { recursive: true });
  // app.js 是進入點，載入就會操作 DOM；它的相依模組仍會在這裡逐一載入
  await Promise.all(files.filter(f => f.endsWith('.js') && f !== 'app.js').map(f => import(new URL(f, root))));
});
