# 國小數學教材教法｜18 週課程教學平台

GitHub Pages 靜態網站：https://chancey58-spec.github.io/math-pedagogy/

## 設定課程連結（授課教師）

所有對外連結都集中在 `index.html` 的 `SITE_LINKS` 區塊（搜尋「課程連結設定」）。

1. 在 GitHub 開啟 `index.html`，按右上角鉛筆圖示（Edit）。
2. 找到 `const SITE_LINKS = {`，把網址貼進對應的引號內，例如 `lmsUrl: 'https://moodle.example.edu.tw/course/view.php?id=123',`。
3. 按「Commit changes」。約一分鐘後網站更新，所有學生看到的連結都會一致。

留空的項目會顯示「尚未設定」，按鈕不會開啟任何網址。Google Drive 檔案請先設為「知道連結的任何人均可檢視」。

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
- `fraction/`：第 6 週「分數的第一堂課」互動單元與可填寫操作單。

## 說明

- 本網站是靜態網頁，不保存任何留言或作業。討論與繳交一律在學校平台進行。
- 「課堂舉手計票」只在開啟網頁的那台電腦記錄票數，適合教師投影時使用。
