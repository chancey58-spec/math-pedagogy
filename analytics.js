/* ================= 流量統計設定（授課教師／網站管理者填寫） =================
   兩個欄位擇一填寫即可，也可以都填。留空就完全不統計、不載入任何外部程式。

   1. GoatCounter（建議）：免費、不用 Cookie、不需要放隱私同意橫幅。
      到 https://www.goatcounter.com/signup 註冊，「Code」欄位填的名稱就是代碼。
      例如註冊時填 chancey-edu，網址會是 https://chancey-edu.goatcounter.com ，
      這裡就填 GOATCOUNTER_CODE = 'chancey-edu'
      校長網站與數學課程網站可以共用同一個代碼，後台會依網址路徑分開顯示。

   2. Google Analytics 4：到 analytics.google.com 建立「資源」與「網頁資料串流」，
      複製「評估 ID」（G- 開頭），填到 GA_MEASUREMENT_ID，例如 'G-ABC123XYZ9'。

   改完按 Commit，約一分鐘後生效。
   ======================================================================== */
var GOATCOUNTER_CODE = 'chancey-edu';   /* ← 在這裡填 GoatCounter 代碼 */
var GA_MEASUREMENT_ID = 'G-F3LVW2NMM5';  /* ← 或在這裡填 Google Analytics 評估 ID（G-XXXXXXXXXX） */

(function () {
  var host = location.hostname;
  if (host === 'localhost' || host === '127.0.0.1' || location.protocol === 'file:') return;

  if (/^[a-z0-9-]+$/i.test(GOATCOUNTER_CODE)) {
    var gc = document.createElement('script');
    gc.async = true;
    gc.src = 'https://gc.zgo.at/count.js';
    gc.setAttribute('data-goatcounter', 'https://' + GOATCOUNTER_CODE + '.goatcounter.com/count');
    document.head.appendChild(gc);
  }

  if (/^G-[A-Z0-9]+$/i.test(GA_MEASUREMENT_ID)) {
    var ga = document.createElement('script');
    ga.async = true;
    ga.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_MEASUREMENT_ID;
    document.head.appendChild(ga);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', GA_MEASUREMENT_ID);
  }
})();
