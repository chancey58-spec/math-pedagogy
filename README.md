# 國小數學教材教法｜18 週課程教學平台

GitHub Pages 靜態網站：https://chancey58-spec.github.io/math-pedagogy/

## 設定課程連結（授課教師）

所有對外連結都集中在 `index.html` 的 `SITE_LINKS` 區塊（搜尋「課程連結設定」）。

1. 在 GitHub 開啟 `index.html`，按右上角鉛筆圖示（Edit）。
2. 找到 `const SITE_LINKS = {`，把網址貼進對應的引號內，例如 `lmsUrl: 'https://moodle.example.edu.tw/course/view.php?id=123',`。
3. 按「Commit changes」。約一分鐘後網站更新，所有學生看到的連結都會一致。

學校平台、討論區、雲端總資料夾留空時，頁面不會出現該按鈕或區塊，填入網址後自動出現；範本留空時顯示「連結尚未公布」。Google Drive 檔案請先設為「知道連結的任何人均可檢視」。

| 欄位 | 用途 |
| --- | --- |
| `lmsName` | 學校平台名稱（顯示用） |
| `lmsUrl` | 課程作業繳交區 |
| `discussionUrl` | 課程討論區（學校平台討論區、Padlet 等） |
| `masterFolderUrl` | 全學期雲端總資料夾 |
| `syllabusUrl` | 18 週課程大綱 |
| `lessonPlanTemplateUrl` | 素養導向教案空白格式 |
| `peerReviewUrl` | 微型試教同儕觀課互評表 |
| `portfolioGuideUrl` | 期末教學檔案檢核清單 |

## 網站結構

- `index.html`：課程平台主頁（五個分頁）。
- `assets/site.css`：主頁的版面樣式，由 Tailwind 預先產生，不再從外部 CDN 載入。
- `tools/`：產生 `assets/site.css` 用的設定。修改 `index.html` 的 class 後，在 repo 根目錄執行 `npx tailwindcss@3 -c tools/tailwind.config.js -i tools/tailwind.input.css -o assets/site.css --minify`。
- `fraction/`：第 6 週「分數的第一堂課」互動單元與可填寫操作單。
- `mysteries/`：「數之謎」動畫短片專區。影片上傳 YouTube 後，在 `mysteries/index.html` 的 `CLIPS` 把各集網址貼進 `url` 的引號內（播放清單網址在 `PLAYLIST`）；留空的集數顯示「即將上架」。封面圖在 `mysteries/posters/`，影片檔不放進本 repo。

## 說明

- 本網站是靜態網頁，不保存任何留言或作業。討論與繳交一律在學校平台進行。
- 「課堂舉手計票」只在開啟網頁的那台電腦記錄票數，適合教師投影時使用。

## 流量統計（授課教師設定）

統計程式集中在 `analytics.js`，所有頁面都會載入它。打開檔案，在最上面兩個欄位擇一填寫：

- `GOATCOUNTER_CODE`（建議）：到 https://www.goatcounter.com/signup 免費註冊，填註冊時取的代碼。不使用 Cookie，不需要隱私同意橫幅。可和校長網站共用同一個代碼。
- `GA_MEASUREMENT_ID`：Google Analytics 4 的評估 ID（`G-` 開頭）。

兩欄都留空時不會統計，也不會載入任何外部程式。

## 搜尋引擎設定

- 每頁 `<head>` 有標題、描述、canonical 與 Open Graph（分享到 LINE、Facebook 時的預覽卡）。預覽圖是 `og-image.jpg`（1200×630）。
- `sitemap.xml` 列出公開頁面，新增頁面時在這裡加一筆。
- 搜尋引擎只讀網域根目錄的 `robots.txt`，它在 `chancey58-spec.github.io` repo，裡面已加上本站 sitemap 的位置。
- Google Search Console 若已驗證 `https://chancey58-spec.github.io/`，本站也在同一個資源內，可在「Sitemap」提交 `math-pedagogy/sitemap.xml`。
