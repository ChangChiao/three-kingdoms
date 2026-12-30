# 像素三國名將錄

98 位三國人物的可愛像素風圖鑑。純 HTML、CSS、JavaScript，不需要建置步驟，也沒有執行期套件。

## 啟動

```bash
npm start
```

再打開 http://localhost:5173 。程式使用 ES modules，直接雙擊 `index.html` 會被瀏覽器擋下，請用本機伺服器。沒有 Node.js 時可改用 `python3 -m http.server 5173`。

## 檔案結構

```
index.html      頁面骨架
css/style.css   樣式
js/heroes-more.js  擴充武將
js/data.js      武將、勢力、戰役、兵器資料
js/sprite.js    像素小人產生器
js/scene.js     首屏城門場景
js/map.js       戰場地圖
js/relations.js  人物關係資料
js/graph.js     人物關係圖
js/idioms.js    成語典故
js/realms.js    各年勢力範圍（各郡歸屬與上色）
js/geo.js       海岸線與河流點陣資料（Natural Earth，公有領域）
js/app.js       篩選、搜尋、收藏、武將頁
server.js       本機開發用靜態伺服器
```

## 新增武將

在 `js/data.js` 的 `CORE`（物件寫法）或 `js/heroes-more.js`（精簡列寫法）加一筆資料。`look` 決定造型：

| 欄位 | 可用值 |
|---|---|
| `hat` | topknot, crown, band, wrap, scholar, helmet, feathers, flower, buns, cap, leaf, braid |
| `beard` | mustache, goatee, short, long, guan, bushy，或省略 |
| `weapon` | sword, twin, spear, snake, glaive, halberd, hammer, scroll, fan, roundfan, bow, qin, torch, staff, gourd, dao, jis, axe, whip, knife, flute |
| `eyes` | dot, sharp, sleepy, wide, happy |
| `robe` `trim` `hair` `skin` `cape` `eye` | 六位十六進位色碼 |
| `hatc` | 頭巾或帽子顏色，`wrap`、`scholar`、`cap` 必填 |
| `metal` `plume` | 頭盔與盔纓顏色，`helmet` 必填 |
| `girl` `big` `patch` `ears` `bells` | `true` 開啟長髮、壯碩、眼罩、大耳、鈴鐺 |

## 新增兵器

在 `js/sprite.js` 的 `WEAPONS` 加圖，並在 `js/data.js` 的 `ARMS` 用同一個 key 加說明。使用者會自動從 `HEROES` 帶出。

## 新增關係、典故與勢力

- 關係：`js/relations.js` 的 `RAW` 加「甲 乙 說明」，主從關係加在 `LORDS`。
- 典故：`js/idioms.js` 加一列。
- 勢力：`js/realms.js` 的 `SEEDS` 每郡一列，最後一欄依序是六個年份的歸屬。

## 新增戰役

在 `js/data.js` 的 `BATTLES` 加一筆。`at` 是 [經度, 緯度]，`tag` 是地圖上標籤中心的位置（橫、縱百分比），請避開其他標籤。

## 說明

- 收藏存在瀏覽器的 localStorage，不會跨裝置同步。
- 像素字型 Fusion Pixel 由 jsDelivr 載入，離線時改用系統字型。
- 能力值是自訂的趣味評分。人物造型為原創設計，與任何遊戲作品無關。
