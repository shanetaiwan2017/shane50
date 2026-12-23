# SHANE 50｜夏恩英語 50 週年慶典

夏恩英語 50 週年一頁式活動網頁原始碼備份。
版本：2026-12-23，更新公益義賣正式辦法、公益捐款 NT$150、分校預購資訊，及刮刮樂海報直接顯示（v11）。

## 檔案結構

- `index.html`：網頁文字、活動區塊、地圖導覽與超連結。
- `style.css`：品牌色彩、版面、手機響應式樣式及動畫效果。
- `editorial.css`：六個活動章節專刊式版面，獨立於片頭及地圖樣式。
- `main.js`：開場動畫（點燃蠟燭、1977–2027 數字輪播、熊熊登場）、跳過／重播、圖片放大及未上線活動提醒。
- `assets/`：地圖、週年 Logo、熊熊、蠟燭、公益海報與產品圖片、刮刮樂海報、小一主視覺、AR 熊及 QR Code。網站使用相對路徑。
- `.nojekyll`：適用 GitHub Pages 靜態網站。

## 本機預覽

解壓縮後，直接用瀏覽器開啟 `index.html`。也可在此資料夾執行：

```bash
python -m http.server 8000
```

再於瀏覽器開啟 http://localhost:8000 。

## GitHub 備份／網站部署

1. 在自己的 GitHub 帳號建立 Repository（建議先設 Private，直到活動內容確認）。
2. 解壓縮此 ZIP，將**解壓縮後的所有檔案及 assets 資料夾**放在 Repository 根目錄。保留原本路徑與檔名。
3. Commit 並 Push。網站為純靜態 HTML/CSS/JS，無須 npm 安裝、建置或後端。
4. 若要公開展示且帳號方案支援 GitHub Pages，可在 Repository Settings → Pages 設定從 main branch 的 /(root) 部署。正式公開前先確認活動資訊、外部連結與品牌素材授權。Private repository 的 Pages 可用性／網站可見度依 GitHub 方案與設定而異。

本 ZIP 不含 ChatGPT Sites 專屬部署設定、帳號金鑰或私有資料。GitHub Pages 部署與原有 ChatGPT Site 為不同網站，不會自動同步。

## 後續維護

| 活動 | HTML 位置 | 更新方向 |
|---|---|---|
| 慶典地圖 | `id="town"` | 地圖圖檔 assets/town.webp；活動文字與 href 用 .hotspot 修改 |
| 公益義賣 | `id="charity"` | 正式公益海報、NT$500 售價、預購連結、活動日期、Podcast、YouTube |
| 好禮刮刮樂 | `id="scratch"` | 活動辦法、日期及海報 |
| 小一 STEP 1 | `id="step"` | 招生與留單抽獎內容、正式預約表單 |
| AR 體驗 | `id="ar"` | 手機體驗網站、QR Code 及操作說明 |
| 生日照相館 | `id="photo"` | 拍照圖框網址 |
| 拼字馬拉松 | `id="spelling"` | 臺北市兒童新樂園，日期與報名資訊待公布；地圖新增獨立樂園插圖 |
| 開場動畫 | `id="intro"` / main.js | 文案、圖片及播放時間 |

Podcast 與 YouTube 已加入正式連結；STEP 1 預約按鈕仍為待確認連結的提示按鈕；取得正式網址後，將對應的 `button.placeholder` 改為 `a`，保留適當按鈕 class 並加入正確 href。公益捐款金額為每隻 NT$150；預計捐助兒童及少年相關公益單位，確切受贈單位尚待公布。預購由分校協助登記。外部 Google Forms、AR、拍照圖框及分校查詢等服務本身不包含於此備份。

若未來由 ChatGPT 或其他設計／開發人員繼續編輯，提供最新版 ZIP，或提供可存取的 GitHub Repository，即可延續目前檔案，不需從零開始。每次修改後建議 commit 或另存版本。

## 更新活動橫幅

六張活動橫幅採用 1600 × 約650 px 的 WebP 格式，逐張替換即可：

- assets/charity-hero.webp
- assets/scratch-hero.webp
- assets/step-hero.webp
- assets/ar-hero.webp
- assets/photo-hero.webp
- assets/spelling-hero.webp

正式海報與活動示意橫幅分離；刮刮樂正式海報 assets/scratch-poster.webp 直接顯示於活動說明旁。替換文案在 index.html 對應的 section 內修改；不需修改開場動畫或慶典地圖。
