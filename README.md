# 嶺東科技大學 企業管理系｜互動遊戲合集

網站：https://ltucm.github.io/main/

## 資料夾結構
```
/                    ← 遊戲總入口頁（index.html）
/assets/logo.png     ← 共用校徽（所有遊戲共用）
/pet-shop/           ← 遊戲 1：毛孩夢想店長 → https://ltucm.github.io/main/pet-shop/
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
