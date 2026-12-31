# 像素三國名將錄

98 位三國人物的可愛像素風圖鑑。純 HTML、CSS、JavaScript，不需要建置步驟，也沒有執行期套件。

## 啟動

```bash
npm start
```

再打開 http://localhost:5173 。程式使用 ES modules，直接雙擊 `index.html` 會被瀏覽器擋下，請用本機伺服器。沒有 Node.js 時可改用 `python3 -m http.server 5173`。

## 開發

網站本身不需要安裝任何東西；要跑檢查才需要 `npm install`（Node.js 版本見 `.nvmrc`）。

```bash
npm run check    # 送出前跑這個：lint、格式、測試
npm test         # 只跑測試，不需要先 npm install
npm run format   # 自動排版
```

推上 `main` 或開 PR 時，GitHub Actions 會跑同一套檢查。

## 檔案結構

```
index.html          頁面骨架
css/style.css       樣式
vercel.json         Vercel 部署設定（純靜態，不安裝、不建置）
scripts/dev-server.js  本機開發用靜態伺服器，請勿移到根目錄，否則 Vercel 會把它當後端執行
js/app.js           進入點，只負責把各段落接起來
js/data/            純資料，改內容只動這裡
  heroes/main.js    主要武將（物件寫法）
  heroes/more.js    擴充武將（精簡列寫法）
  heroes/index.js   合併後的武將清單，其他模組從這裡取用
  factions.js battles.js arms.js idioms.js relations.js realms.js
  geo.js            海岸線與河流點陣資料（Natural Earth，公有領域）
js/lib/             不畫畫面的邏輯：篩選、收藏、座標換算
js/render/          像素繪圖：人物與兵器、地形
js/views/           頁面各段落，一段一檔
tests/              資料完整性、邏輯與模組載入測試
```

相依方向是 `views → render → lib → data`，不要反過來 import。

## 新增武將

在 `js/data/heroes/main.js`（物件寫法）或 `js/data/heroes/more.js`（精簡列寫法）加一筆資料。`look` 決定造型：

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

在 `js/render/sprite.js` 的 `WEAPONS` 加圖，並在 `js/data/arms.js` 的 `ARMS` 用同一個 key 加說明。使用者會自動從 `HEROES` 帶出。

## 新增關係、典故與勢力

- 關係：`js/data/relations.js` 的 `RAW` 加「甲 乙 說明」，主從關係加在 `LORDS`。
- 典故：`js/data/idioms.js` 加一列。
- 勢力：`js/data/realms.js` 的 `SEEDS` 每郡一列，最後一欄依序是六個年份的歸屬。

## 新增戰役

在 `js/data/battles.js` 的 `BATTLES` 加一筆。`at` 是 [經度, 緯度]，`tag` 是地圖上標籤中心的位置（橫、縱百分比），請避開其他標籤。

新增武將、兵器、典故或戰役後，`index.html` 與本檔寫死的數量也要改；忘了改時 `npm test` 會指出來。

## 說明

- 收藏使用的 localStorage key 與武將 `id` 請勿更改，否則使用者的收藏與分享連結會失效。
- 收藏存在瀏覽器的 localStorage，不會跨裝置同步。
- 像素字型 Fusion Pixel 由 jsDelivr 載入，離線時改用系統字型。
- 能力值是自訂的趣味評分。人物造型為原創設計，與任何遊戲作品無關。
