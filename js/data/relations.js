// 人物關係。每筆：甲 乙 說明。標「小說」「民間」者不是史書記載。
export const KINDS = {
  kin: { name: '親屬', color: '#2b62c4' },
  wed: { name: '夫妻', color: '#d6428c' },
  bond: { name: '好友往來', color: '#2f8a3e' },
  foe: { name: '敵對', color: '#cc3030' },
  lord: { name: '君臣從屬', color: '#8a6a3a' },
};

const RAW = {
  kin: `cao-cao cao-pi 父子|cao-cao cao-zhi 父子|cao-pi cao-zhi 兄弟|cao-cao cao-ren 堂兄弟|xiahou-dun xiahou-yuan 族兄弟|xiahou-yuan xiahou-ba 父子
|xiahou-yuan zhang-fei 姻親|guan-yu guan-ping 父子|guan-yu guan-xing 父子|guan-yu guan-suo 民間父子|zhang-fei zhang-bao 父子|liu-bei liu-shan 父子
|ma-teng ma-chao 父子|ma-chao ma-dai 堂兄弟|sun-jian sun-ce 父子|sun-jian sun-quan 父子|sun-jian lady-sun 父女|sun-ce sun-quan 兄弟|sun-quan lady-sun 兄妹
|da-qiao xiao-qiao 姊妹|sima-yi sima-shi 父子|sima-yi sima-zhao 父子|sima-shi sima-zhao 兄弟|zhang-chunhua sima-shi 母子|zhang-chunhua sima-zhao 母子
|yuan-shao yuan-shu 兄弟|zhuge-liang zhuge-dan 同族|dong-zhuo lu-bu 誓為父子`,
  wed: `sun-ce da-qiao 夫妻|zhou-yu xiao-qiao 夫妻|liu-bei lady-sun 夫妻|zhuge-liang lady-huang 夫妻|sima-yi zhang-chunhua 夫妻|sima-zhao wang-yuanji 夫妻
|cao-pi zhen-shi 夫妻|sun-quan bu-lianshi 夫妻|guan-suo bao-sanniang 民間夫妻|meng-huo zhurong 小說夫妻|lu-bu diaochan 小說情侶`,
  bond: `liu-bei guan-yu 恩若兄弟|liu-bei zhang-fei 恩若兄弟|guan-yu zhang-fei 情同手足|sun-ce zhou-yu 好友|sun-ce taishi-ci 不打不相識|zhou-yu lu-su 好友|lu-su lu-meng 結友
|lu-meng lu-xun 推薦接班|guan-yu zhang-liao 惺惺相惜|guan-yu xu-huang 舊識|liu-bei gongsun-zan 同學|xu-shu zhuge-liang 推薦|zhuge-liang jiang-wei 提拔|zhuge-liang ma-su 情同父子
|zhuge-liang jiang-wan 接班人|zhuge-liang pang-tong 臥龍鳳雛|fa-zheng huang-zhong 定軍山搭檔|xun-yu guo-jia 推薦|guan-xing zhang-bao 小說結義|wang-yun diaochan 小說義父女
|cao-cao cai-wenji 贖回歸漢|yan-liang wen-chou 同袍|hua-tuo guan-yu 小說療傷|wang-yun lu-bu 合謀|zhou-yu huang-gai 火攻搭檔|han-dang huang-gai 救命恩人|zhou-yu cheng-pu 先怨後服
|liu-biao liu-bei 收留|zhang-liao li-dian 不和卻合作|li-dian yue-jin 同守合肥|zhang-liao yue-jin 同守合肥|wang-yuanji zhong-hui 看穿|xin-xianying zhong-hui 看穿|xin-xianying sima-yi 看懂政變|zuo-ci yu-ji 同為方士|gao-shun zhang-liao 同僚
|ding-feng xu-sheng 小說搭檔|zhou-yu zhuge-liang 小說鬥智`,
  foe: `cao-cao yuan-shao 官渡對手|cao-cao liu-bei 一生對手|cao-cao lu-bu 處死|cao-cao hua-tuo 處死|cao-cao chen-gong 反目|cao-cao ma-chao 潼關對手|cao-cao ma-teng 處死|cao-cao zhang-xiu 降而復叛
|cao-cao zhou-yu 赤壁對手|cao-cao zuo-ci 戲弄|dian-wei zhang-xiu 死於夜襲|lu-bu dong-zhuo 刺殺|wang-yun dong-zhuo 謀殺|yuan-shao dong-zhuo 討伐|sun-jian dong-zhuo 討伐|sun-jian hua-xiong 擊敗|sun-jian liu-biao 死於交戰
|guan-yu yan-liang 陣前刺殺|guan-yu wen-chou 小說斬殺|guan-yu lu-meng 襲取荊州|guan-yu pang-de 樊城對手|guan-yu yu-jin 水淹七軍|guan-yu cao-ren 圍攻樊城|huang-zhong xiahou-yuan 陣前斬殺
|zhuge-liang sima-yi 五丈原對峙|zhuge-liang zhang-he 北伐對手|zhuge-liang meng-huo 屢擒屢放|ma-su zhang-he 街亭對手|ma-dai wei-yan 追斬|gan-ning ling-tong 殺父之仇|zhang-liao sun-quan 合肥對手
|lu-xun liu-bei 夷陵對手|sun-ce yu-ji 處死|yuan-shao gongsun-zan 河北爭霸|yuan-shao tian-feng 處死|zhong-hui deng-ai 誣陷|deng-ai liu-shan 逼降|jiang-wei deng-ai 多次交手|jiang-wei guo-huai 多次交手
|sima-zhao zhuge-dan 起兵反抗|sima-shi wen-yang 夜襲|xu-sheng cao-pi 假城退兵|zhang-fei lu-bu 徐州結怨|zhang-jue cao-cao 討伐黃巾|zhang-jue liu-bei 討伐黃巾`,
};
const LORDS = {
  'cao-cao': 'xiahou-dun xiahou-yuan cao-ren zhang-liao xu-chu dian-wei zhang-he xu-huang guo-jia xun-yu jia-xu yu-jin pang-de yue-jin li-dian sima-yi',
  'liu-bei': 'guan-yu zhang-fei zhao-yun huang-zhong ma-chao wei-yan pang-tong fa-zheng zhuge-liang xu-shu ma-su jiang-wan',
  'liu-shan': 'zhuge-liang jiang-wei jiang-wan',
  'sun-jian': 'cheng-pu huang-gai han-dang',
  'sun-ce': 'zhou-yu zhang-zhao taishi-ci zhou-tai',
  'sun-quan': 'zhou-yu zhang-zhao lu-su lu-meng lu-xun gan-ning ling-tong zhou-tai xu-sheng ding-feng',
  'lu-bu': 'gao-shun chen-gong zhang-liao',
  'dong-zhuo': 'hua-xiong',
  'yuan-shao': 'yan-liang wen-chou tian-feng zhang-he',
  'yuan-shu': 'sun-ce',
  'gongsun-zan': 'zhao-yun',
  'zhang-xiu': 'jia-xu',
  'sima-yi': 'guo-huai',
  'sima-zhao': 'deng-ai zhong-hui jia-chong',
};
export const EDGES = [
  ...Object.entries(RAW).flatMap(([kind, s]) => s.replace(/\n/g, '').split('|').map(r => { const [a, b, label] = r.split(' '); return { a, b, label, kind }; })),
  ...Object.entries(LORDS).flatMap(([a, s]) => s.split(' ').map(b => ({ a, b, label: '主從', kind: 'lord' }))),
];
