# 嶺東科技大學 商管學院｜互動遊戲合集

網站：https://ltucm.github.io/main/

## 資料夾結構
```
/                    ← 遊戲總入口頁（index.html）
/assets/logo.png     ← 共用校徽（所有遊戲共用）
/pet-shop/           ← 遊戲 1：毛孩夢想店長 → https://ltucm.github.io/main/pet-shop/
/poster-brief/       ← 海報提案大挑戰（行銷系）→ https://ltucm.github.io/main/poster-brief/
/job-title/          ← 企業職務大解密（企業管理）→ https://ltucm.github.io/main/job-title/
/<下一款遊戲>/        ← 遊戲 2～5 依此類推
```

## 新增一款遊戲
1. 建立新資料夾（英文小寫與 `-`，例如 `drone-go`），遊戲主檔命名為 `index.html`
2. 校徽用 `../assets/logo.png`
3. 在根目錄 `index.html` 的 `GAMES` 清單加一行（或把「即將推出」那行改成 `ready:true`）
4. 上傳到 GitHub，1～2 分鐘後網址生效：`https://ltucm.github.io/main/<資料夾名稱>/`

## 海報 QR code
- 每款遊戲各自的攤位海報：用該遊戲的網址（例如 `/pet-shop/`）
- 綜合海報：用總入口網址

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
