// 圖鑑的篩選與排序（純函式，不碰 DOM）。
// tab：'all'、'fav' 或勢力代碼；sort：'no' 或能力值代碼。
export function selectHeroes(heroes, { tab = 'all', query = '', sort = 'no', isFav = () => false } = {}) {
  const inTab = h => tab === 'all' || (tab === 'fav' ? isFav(h.id) : h.f === tab);
  const matches = h => !query || [h.name, h.zi, h.title, h.weapon, h.home].some(s => s.includes(query));
  const list = heroes.filter(h => inTab(h) && matches(h));
  return sort === 'no' ? list : list.sort((a, b) => b.stats[sort] - a.stats[sort]);
}
