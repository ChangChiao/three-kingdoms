// 收藏。存在 localStorage；儲存空間無法使用時仍可在本次瀏覽中運作。
// KEY 一改，使用者既有的收藏就會消失，請勿更動。
export const KEY = 'pixel-sanguo-favs';

export function createFavorites({ isValid, getStorage = () => localStorage }) {
  let ids = new Set();
  try {
    ids = new Set(JSON.parse(getStorage().getItem(KEY) || '[]').filter(isValid));
  } catch {
    /* 儲存被停用或內容損毀：從空的收藏開始 */
  }
  return {
    has: id => ids.has(id),
    get size() {
      return ids.size;
    },
    toggle(id) {
      if (!ids.delete(id)) ids.add(id);
      try {
        getStorage().setItem(KEY, JSON.stringify([...ids]));
      } catch {
        /* 寫不進去時只保留在記憶體 */
      }
    },
  };
}
