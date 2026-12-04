# 毛孩夢想店長｜招生互動遊戲

## 檔案
- `index.html`：整個遊戲（單一檔案，不需要安裝任何東西）
- `logo.png`：校徽（請自行放入；沒有這個檔案時，網頁會自動隱藏校徽圖示）
- `apps-script.gs`：Google 試算表接收資料用的程式

## 上線前要改的地方（index.html 最上方的 CONFIG）
- `PROGRAM`：學程正式名稱
- `ENDPOINT`：Google Apps Script 網址（留空＝資料只存在玩家自己的手機，學校收不到）

## 上線方式（擇一）
### A. Netlify Drop（最簡單，免安裝）
1. 開啟 https://app.netlify.com/drop 並登入（可用 Google / GitHub 帳號）
2. 把整個 `game-pet-shop` 資料夾拖進網頁
3. 取得網址（可在 Site settings 改成好記的名稱，例如 `ltu-pet-ceo.netlify.app`）
4. 之後修改：在該網站的 Deploys 頁面再拖一次資料夾即可

### B. GitHub Pages
1. 建立公開 repository，上傳 `index.html` 與 `logo.png`
2. Settings → Pages → Branch 選 `main`、資料夾 `/ (root)` → Save
3. 網址為 `https://<帳號>.github.io/<repo 名稱>/`

## Google 試算表接收資料
1. 建立一份 Google 試算表，第一列可先打標題：時間、姓名、學校、年級、聯絡方式、興趣、店名、店長類型、分數、兌換碼
2. 擴充功能 → Apps Script，貼上 `apps-script.gs` 的內容並儲存
3. 部署 → 新增部署作業 → 類型「網頁應用程式」→ 執行身分「我」、存取權「任何人」→ 部署並授權
4. 把網址（結尾是 `/exec`）貼到 `CONFIG.ENDPOINT`，重新上傳 `index.html`
5. 用手機玩一輪並送出，確認試算表有新增一列

## 上線前檢查清單
- [ ] 學程名稱、獎品文案確認
- [ ] 個資告知文字交學校個資窗口確認
- [ ] 放入 `logo.png`
- [ ] 設好 ENDPOINT 並實測試算表有收到資料
- [ ] 用 iPhone 與 Android 各玩一輪
- [ ] 用網址製作 QR code 印在海報上
