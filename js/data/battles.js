// 戰役。at 是 [經度, 緯度]；tag 是地圖標籤中心的 [橫, 縱] 百分比；who 是武將 id。
export const BATTLES = [
  { year: '184', name: '黃巾之亂', at: [115.03, 37.07], tag: [78, 7], place: '鉅鹿', now: '河北省平鄉、巨鹿一帶', note: '張角的家鄉與根據地。起事時多州同時響應，這裡標的是發源地。', text: '太平道信徒頭綁黃巾起事，各地豪強趁機募兵，亂世開場。', who: ['zhang-jue', 'liu-bei', 'cao-cao'] },
  { year: '190', name: '討伐董卓', at: [113.2, 34.85], tag: [54, 7], place: '虎牢關', now: '河南省滎陽市汜水鎮', note: '洛陽東邊的門戶。正史上孫堅擊敗董卓軍的陽人，在洛陽南方的汝州一帶。', text: '關東諸侯推袁紹為盟主。三英戰呂布的虎牢關大戰是小說加寫的。', who: ['yuan-shao', 'sun-jian', 'dong-zhuo', 'hua-xiong', 'lu-bu'] },
  { year: '200', name: '官渡之戰', at: [114.02, 34.72], tag: [87, 34], place: '官渡', now: '河南省中牟縣', note: '黃河南岸的渡口要地，離許縣不遠，曹操再退就沒有空間了。', text: '曹操夜襲烏巢燒掉糧草，以少勝多，奠定北方霸業。', who: ['cao-cao', 'yuan-shao', 'guan-yu', 'yan-liang', 'wen-chou'] },
  { year: '208', name: '赤壁之戰', at: [113.62, 29.87], tag: [67, 72], place: '赤壁', now: '湖北省赤壁市', note: '長江中游南岸。確切位置歷來有爭議，這裡採較通行的說法。', text: '孫劉聯軍火燒曹軍戰船，三分天下的局面逐漸成形。', who: ['zhou-yu', 'zhuge-liang', 'lu-su', 'huang-gai', 'cao-cao'] },
  { year: '211', name: '潼關之戰', at: [110.25, 34.55], tag: [45, 20], place: '潼關', now: '陝西省潼關縣', note: '關中的東大門，南靠山、北臨黃河。曹操從北面兩度渡河，繞到關西聯軍側後。', text: '馬超、韓遂等關西諸將聯手抗曹。曹操渡河時險些喪命，靠離間計瓦解對手。', who: ['ma-chao', 'cao-cao', 'xu-chu', 'jia-xu'] },
  { year: '215', name: '合肥之戰', at: [117.28, 31.87], tag: [87, 58], place: '合肥逍遙津', now: '安徽省合肥市', note: '卡在長江與淮河之間，是孫權北上的必經之路。', text: '張遼率八百人突擊，孫權在逍遙津驚險躍馬過斷橋。', who: ['zhang-liao', 'li-dian', 'yue-jin', 'sun-quan', 'ling-tong', 'gan-ning'] },
  { year: '219', name: '定軍山', at: [106.65, 33.1], tag: [12, 38], place: '定軍山', now: '陝西省勉縣', note: '漢中盆地西側的山頭，南邊就是入蜀的山路。後來諸葛亮也安葬在這裡。', text: '黃忠居高臨下突擊，斬殺夏侯淵。劉備隨後拿下漢中，自稱漢中王。', who: ['huang-zhong', 'fa-zheng', 'xiahou-yuan', 'zhang-he'] },
  { year: '219', name: '樊城之戰', at: [112.14, 32.05], tag: [37, 53], place: '樊城', now: '湖北省襄陽市樊城區', note: '與襄陽隔著漢水相望，守住這裡就擋住了北上許縣、洛陽的路。', text: '漢水暴漲淹沒于禁七軍，關羽威震華夏。徐晃趕來解圍，孫權則趁機襲取荊州。', who: ['guan-yu', 'cao-ren', 'yu-jin', 'pang-de', 'xu-huang', 'lu-meng'] },
  { year: '222', name: '夷陵之戰', at: [111.42, 30.53], tag: [45, 70], place: '夷陵、猇亭', now: '湖北省宜昌市', note: '長江出三峽的出口。蜀軍沿山路拉長營寨，因此怕火攻。', text: '陸遜以逸待勞，一把火燒退劉備，蜀漢元氣大傷。', who: ['lu-xun', 'liu-bei'] },
  { year: '228', name: '街亭之戰', at: [105.95, 35], tag: [13, 22], place: '街亭', now: '甘肅省秦安縣一帶', note: '隴山西側的交通要道。確切位置有不同說法，這裡採秦安縣隴城一帶。', text: '馬謖捨棄水源、上山紮營，被張郃斷水擊潰。諸葛亮第一次北伐只好撤退。', who: ['ma-su', 'zhang-he', 'zhuge-liang'] },
  { year: '234', name: '五丈原', at: [107.63, 34.26], tag: [26, 7], place: '五丈原', now: '陝西省岐山縣', note: '渭水南岸的高台地，往東就是長安。', text: '諸葛亮與司馬懿對峙百餘日，最後病逝軍中，北伐落幕。', who: ['zhuge-liang', 'sima-yi', 'wei-yan'] },
  { year: '263', name: '蜀漢滅亡', at: [104.06, 30.66], tag: [15, 68], place: '成都', now: '四川省成都市', note: '鄧艾由北方的陰平翻山南下，繞過了劍閣防線。', text: '鍾會在劍閣受阻，鄧艾翻越陰平小路直抵成都，劉禪開城投降。', who: ['deng-ai', 'zhong-hui', 'jiang-wei', 'liu-shan'] },
];
