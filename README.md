# 嶺東科技大學 商管學院｜互動遊戲合集

網站：https://ltucm.github.io/main/

## 網站架構
```
/                 ← 網站總覽：商管學院與四個系的入口
/cm/              ← 商管學院主頁：上「互動遊戲」→ /chip-flow/（晶片誕生記），下「學院介紹」→ /cm/intro/（從這裡選系）
/cm/intro/        ← 商管學院介紹頁（舊網址 /intro/ 會自動轉過來）
/games/           ← 遊戲合集（6 款遊戲卡片，各遊戲頁尾「更多遊戲」連到這裡）
/isc/             ← 國際智慧商務系主頁 → 遊戲 /ship-route/，介紹 /isc/intro/
/ba/              ← 企業管理系主頁     → 遊戲 /job-title/，介紹 /ba/intro/
/mkt/             ← 行銷與流通管理系主頁 → 遊戲 /poster-brief/，介紹 /mkt/intro/
/fin/             ← 財務金融系主頁     → 遊戲 /world-money/，介紹 /fin/intro/
/<遊戲資料夾>/      ← 各遊戲（pet-shop、world-money、chip-flow、ship-route、poster-brief、job-title）
/assets/logo.png  ← 共用校徽
/assets/site.css  ← 主頁與介紹頁共用樣式
```

## 海報 QR code 網址
| 單位 | QR code 網址 |
|---|---|
| 商管學院 | https://ltucm.github.io/main/cm/ |
| 網站總覽（綜合海報可用） | https://ltucm.github.io/main/ |
| 國際智慧商務系 | https://ltucm.github.io/main/isc/ |
| 企業管理系 | https://ltucm.github.io/main/ba/ |
| 行銷與流通管理系 | https://ltucm.github.io/main/mkt/ |
| 財務金融系 | https://ltucm.github.io/main/fin/ |

單一遊戲的攤位海報也可以直接用遊戲網址（例如 `/pet-shop/`）。

## 更新各系介紹內容
- 每個單位一個獨立檔案：`<系代號>/intro/index.html`（商管學院是 `cm/intro/index.html`）
- 檔案開頭有編輯說明。黃色虛線框（`class="todo"`）是預留文字，換成正式內容後刪掉 `class="todo"` 即可
- 照片放在同一個資料夾，例如 `ba/intro/photo.jpg`

## 更換某系主頁的遊戲
打開 `<系代號>/index.html`，把「互動遊戲」按鈕的 `href="../ship-route/"` 改成其他遊戲資料夾即可。

## 新增一款遊戲
1. 建立新資料夾（英文小寫與 `-`，例如 `drone-go`），遊戲主檔命名為 `index.html`
2. 校徽用 `../assets/logo.png`，「更多遊戲」連結用 `../games/`
3. 在 `games/index.html` 的 `GAMES` 清單加一行
4. 上傳到 GitHub，1～2 分鐘後網址生效：`https://ltucm.github.io/main/<資料夾名稱>/`

## Google 試算表資料收集（所有遊戲共用）
- 前端：`assets/ltu-data.js`，只要改最上面的 `LTU_ENDPOINT`（Apps Script 網頁應用程式網址，結尾 `/exec`）
- 後端：`apps-script.gs`，貼到試算表的 Apps Script，安裝步驟寫在檔案開頭
- 試算表會自動分成兩個工作表：
  - **名單**：學生留下的資料（姓名、學校、年級、聯絡方式、興趣、遊戲結果、兌換碼）
  - **遊玩紀錄**：每次開局（start）與結束（finish）的分數與結果，用來統計遊玩人次
- 新遊戲要接資料收集：
  1. `index.html` 加 `<script src="../assets/ltu-data.js"></script>`
  2. 開局呼叫 `LTU.track('資料夾名稱','start')`，結束呼叫 `LTU.track('資料夾名稱','finish',{score, result, cleared})`
  3. 結果頁放一個容器，呼叫 `LTU.leadForm(容器,{game:'資料夾名稱', result:'結果文字', codePrefix:'LTU'})` 顯示留資料表單（`codePrefix` 留空就不發兌換碼）
- 部署後用瀏覽器打開 `/exec` 網址，看到 `LTU OK` 就代表成功
