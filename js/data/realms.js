// 各年勢力範圍資料。
// SEEDS 每列：郡名 經度 緯度 六個年份的歸屬代碼（依序對應 YEARS，. 代表歸屬不明）。範圍為概略示意。
export const SEEDS = `洛陽 112.5 34.7 CCCCCC|弘農 110.9 34.6 CCCCCC|河東 111 35.1 CCCCCC|河內 113.3 35.1 CCCCCC|京兆 108.9 34.3 MMCCCC|扶風 107.4 34.4 MMCCCC|馮翊 109.6 35 MMCCCC|安定 107 35.6 MMCCCC
|天水 105.5 34.8 MMCCCC|隴西 104.4 35.1 MMCCCC|金城 103.2 36.1 MMCCCC|武威 102.7 38 MMMCCC|西平 101.8 36.6 MMMCCC|張掖 100.4 38.9 MMMCCC|酒泉 98.5 39.7 MMMCCC
|魏郡 114.5 36.3 YCCCCC|鉅鹿 115 37.2 YCCCCC|常山 114.4 38 YCCCCC|中山 115 38.5 YCCCCC|渤海 116.6 38.2 YCCCCC|清河 115.7 36.9 YCCCCC|上黨 113 36.4 YCCCCC|太原 112.4 37.7 YCCCCC|西河 111.3 37.3 YCCCCC|雁門 112.8 39.1 YCCCCC
|廣陽 116.4 39.9 YCCCCC|代郡 114.2 40 YCCCCC|右北平 118 39.9 YCCCCC|遼西 119.5 40.6 YCCCCC|遼東 123.2 41.3 GGGGGC|玄菟 123.9 41.8 GGGGGC|平原 116.5 37.1 YCCCCC|濟南 117 36.7 YCCCCC|北海 119 36.7 YCCCCC|東萊 120.7 37.5 YCCCCC
|東郡 115 35.7 CCCCCC|濟陰 115.5 35.2 CCCCCC|陳留 114.4 34.8 CCCCCC|泰山 117.1 36.1 CCCCCC|任城 116.6 35.4 CCCCCC|潁川 113.9 34 CCCCCC|汝南 114.6 33 CCCCCC|譙郡 115.8 33.8 CCCCCC|魯國 117 35.6 CCCCCC|下邳 118 34.1 CCCCCC|彭城 117.2 34.2 CCCCCC|琅邪 118.4 35.1 CCCCCC|東海 118.7 34.5 CCCCCC|廣陵 119.4 33 CCCCCC
|淮南 116.8 32.5 CCCCCC|合肥 117.3 31.9 CCCCCC|廬江 116.6 30.6 WWWWWW|南陽 112.5 33 CCCCCC|新野 112.4 32.5 BBCCCC|襄陽 112.1 32 BBCCCC|上庸 110.2 32.3 BBCCCC|江夏北 113.7 31.3 BBCCCC|江夏南 114.3 30.3 BBWWWW
|南郡 112.2 30.3 BBSWWW|宜都 111.3 30.7 BBSWWW|武陵 111.7 29 BBSWWW|零陵 111.6 26.2 BBSWWW|長沙 113 28.2 BBWWWW|桂陽 113 25.8 BBWWWW|豫章 115.9 28.7 WWWWWW|廬陵 115 27.1 WWWWWW|鄱陽 117 29.2 WWWWWW|丹陽 118.8 31.8 WWWWWW|宣城 118.6 30.9 WWWWWW|吳郡 120.6 31.3 WWWWWW|會稽 120.6 30 WWWWWW|臨海 121.3 28.7 WWWWWW|建安 118.3 27 WWWWWW|東冶 119.3 26 WWWWWW|晉安 118.3 25 WWWWWW|揭陽 116.3 23.7 XXWWWW|始興 113.6 24.6 BBWWWW
|南海 113.3 23.1 XXWWWW|蒼梧 111.3 23.5 XXWWWW|鬱林 109.6 23 XXWWWW|合浦 109.2 21.7 XXWWWW|交趾 105.9 21.1 XXWWW.
|蜀郡 104.1 30.7 ZZSSSC|廣漢 104.7 31.2 ZZSSSC|梓潼 105.2 31.6 ZZSSSC|巴西 106 31.6 ZZSSSC|巴郡 106.6 29.6 ZZSSSC|巴東 109.5 31 ZZSSSC|涪陵 108 29 ZZSSSC|犍為 104 29.6 ZZSSSC|汶山 103.6 31.6 ZZSSSC|越嶲 102.3 27.9 ZZSSSC|朱提 103.7 27.3 ZZSSSC|牂牁 106.7 26.5 ZZSSSC|建寧 103.8 25.5 ZZSSSC|雲南 101.3 25.5 ZZSSSC|永昌 99.2 25.1 ZZSSSC
|漢中 107 33.1 LLCSSC|武都 105.7 33.5 MMCCSC|陰平 104.7 32.9 MMCCSC`.replace(/\n/g, '').split('|').map(r => { const [n, x, y, o] = r.split(' '); return [n, +x, +y, o]; });

// 代碼：[底色, 字色, 標籤位置, 年份 → 勢力名稱]
export const LORDS = {
  C: ['#2b62c4', '#ffffff', [115, 34.3], y => y < 220 ? '曹操' : '魏'],
  S: ['#2f8a3e', '#ffffff', [104.8, 29.6], y => y < 221 ? '劉備' : '蜀漢'],
  W: ['#cc3030', '#ffffff', [117.4, 28.6], y => y < 222 ? '孫權' : '吳'],
  Y: ['#f0b800', '#33203b', [115.4, 38.2], () => '袁紹'],
  B: ['#ffe269', '#33203b', [112.4, 29.3], () => '劉表'],
  Z: ['#dd9c1e', '#33203b', [104.8, 29.6], () => '劉璋'],
  L: ['#fff3a3', '#33203b', [107.1, 32.9], () => '張魯'],
  M: ['#d9c21a', '#33203b', [103.6, 36.6], () => '關西諸將'],
  G: ['#f7cf3c', '#33203b', [122.2, 41.2], () => '公孫氏'],
  X: ['#ffd23d', '#33203b', [110.6, 23], () => '士燮等'],
};
export const YEARS = [
  [200, '官渡之戰當年', '袁紹據有河北四州，是最大勢力。曹操迎獻帝到許縣，夾在各方之間。孫策遇刺，十九歲的孫權接手江東。', 'yuan-shao cao-cao sun-quan liu-biao ma-teng'],
  [208, '赤壁之戰前夕', '曹操已平定河北，準備南下。劉表病重，劉備寄居新野，還沒有自己的地盤。', 'cao-cao liu-biao liu-bei sun-quan'],
  [215, '湘水劃界', '劉備已取得益州，與孫權以湘水為界平分荊州南部。同年曹操拿下漢中，張魯投降。', 'cao-cao liu-bei sun-quan guan-yu lu-su'],
  [220, '曹丕稱帝', '劉備奪得漢中，但關羽敗亡，荊州落入孫權手中。曹丕取代漢朝，三國正式開始。', 'cao-pi liu-bei sun-quan lu-meng'],
  [234, '諸葛亮病逝', '蜀漢經過多次北伐，新增武都、陰平兩郡，大局仍然不變。', 'zhuge-liang sima-yi liu-shan sun-quan'],
  [263, '蜀漢滅亡', '魏軍攻下成都，益州易主。遼東的公孫氏早在 238 年就被司馬懿平定。', 'sima-zhao deng-ai zhong-hui liu-shan jiang-wei'],
];
