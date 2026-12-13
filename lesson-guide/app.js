// 第 9、17、18 週：學習目標檢核、試教計時器、教學檔案清單
const $ = s => document.querySelector(s);

const OBJ = [
  { t: '學生能了解同分母分數的加法。', ok: false, why: '「了解」看不見。改成「能用分數條說明 2/5 + 1/5 = 3/5」。' },
  { t: '學生能用分數條表示 2/5 + 1/5，並說出分母不變的理由。', ok: true, why: '有具體的工具、可觀察的動作（表示、說出），也能評量。' },
  { t: '學生能熟悉長方形面積的計算。', ok: false, why: '「熟悉」看不見，也沒說到什麼程度。改成「能說明長 × 寬為什麼是方格的個數」。' },
  { t: '學生能判斷「2/5 + 1/5 = 3/10」錯在哪裡，並畫圖說明。', ok: true, why: '指向特定迷思，評量時可以直接出這一題。' }
];
const objAns = {};
let objLast;
function objRender() {
  $('#obj-list').innerHTML = OBJ.map((o, i) => `<div class="choice" role="group" aria-label="目標 ${i + 1}"><span style="flex-basis:100%"><strong>${i + 1}.</strong> ${o.t}</span><button type="button" data-obj="${i}" data-k="1" aria-pressed="${objAns[i] === true}">看得見</button><button type="button" data-obj="${i}" data-k="0" aria-pressed="${objAns[i] === false}">看不見</button></div>`).join('');
  const done = Object.keys(objAns).length, right = OBJ.filter((o, i) => objAns[i] === o.ok).length;
  let msg = done ? `已判斷 ${done} 個，答對 ${right} 個。` : '每個目標選「看得見」或「看不見」。';
  if (objLast !== undefined) {
    const o = OBJ[objLast];
    msg = (objAns[objLast] === o.ok ? `✔ 第 ${objLast + 1} 個：${o.why}` : `第 ${objLast + 1} 個再想想：下課時，你能觀察到學生「做」了什麼來證明他達成這個目標嗎？`) + ' ' + msg;
  }
  $('#obj-result').textContent = msg;
}
$('#obj-list').addEventListener('click', e => { const b = e.target.closest('[data-obj]'); if (b) { objAns[b.dataset.obj] = b.dataset.k === '1'; objLast = Number(b.dataset.obj); objRender(); } });
objRender();

// 計時器
let total = 900, left = 900, timer = null;
function phases() {
  const a = Math.round(total * 5 / 40), b = Math.round(total * 22 / 40);
  return [['導入', 0, a, '#e7ac48'], ['概念建構', a, a + b, '#116b70'], ['統整小結', a + b, total, '#c76a1c']];
}
function fmt(s) { const neg = s < 0; s = Math.abs(s); return `${neg ? '−' : ''}${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; }
function tmDraw() {
  const used = total - left;
  $('#tm-clock').textContent = fmt(left);
  $('#tm-clock').style.color = left < 0 ? '#b3261e' : left <= 120 ? '#c76a1c' : '';
  let s = '';
  phases().forEach(([n, a, b, c]) => {
    const x = 10 + a / total * 580, w = (b - a) / total * 580;
    s += `<rect x="${x}" y="8" width="${w}" height="22" fill="${c}" opacity=".85"/><text x="${x + w / 2}" y="45" font-size="12" text-anchor="middle" fill="#193139">${n} ${Math.round((b - a) / 60 * 10) / 10} 分</text>`;
  });
  const px = 10 + Math.min(used, total) / total * 580;
  s += `<path d="M${px} 2V36" stroke="#193139" stroke-width="3"/>`;
  $('#tm-bar').innerHTML = s;
  let msg;
  if (left < 0) msg = `已超時 ${fmt(-left)}。請立刻小結：用一句話說出今天的重點。`;
  else if (!timer && left === total) msg = '按「開始」計時。導入要短，概念建構是重點，最後一定要留小結。';
  else {
    const p = phases().find(([, a, b]) => used >= a && used < b) || phases()[2];
    msg = `目前建議階段：${p[0]}。`;
    if (left <= 120) msg += ' 剩 2 分鐘以內，準備小結。';
  }
  if (!timer && left !== total && left >= 0) msg += '（已暫停）';
  $('#tm-result').textContent = msg;
}
$('#tm-start').addEventListener('click', () => {
  if (timer) { clearInterval(timer); timer = null; $('#tm-start').textContent = '繼續'; }
  else { timer = setInterval(() => { left--; tmDraw(); }, 1000); $('#tm-start').textContent = '暫停'; }
  tmDraw();
});
function tmReset() { if (timer) clearInterval(timer); timer = null; total = left = Number($('#tm-len').value) * 60; $('#tm-start').textContent = '開始'; tmDraw(); }
$('#tm-reset').addEventListener('click', tmReset);
$('#tm-len').addEventListener('change', tmReset);
tmReset();

// 教學檔案清單
const PF = ['封面與目錄', '依試教回饋修正後的最終版教案', '教案修訂前後對照表（附調整的理論依據）', '自製教具、學習單照片或 GeoGebra 截圖', '深度教學省思報告（800–1200 字）'];
$('#pf-list').innerHTML = PF.map((t, i) => `<label style="display:flex;gap:.6rem;align-items:center;margin:.4rem 0;font-weight:400"><input type="checkbox" data-pf="${i}" style="width:1.2rem;height:1.2rem;flex:none">${i + 1}. ${t}</label>`).join('');
function pf() {
  const n = document.querySelectorAll('[data-pf]:checked').length;
  $('#pf-result').textContent = n === PF.length ? '✔ 五項必備檔案都齊全了。繳交前再對照試教規準第四項「專業省思與檔案統整」檢查一次。' : `已完成 ${n} / ${PF.length} 項。`;
}
document.querySelectorAll('[data-pf]').forEach(c => c.addEventListener('change', pf));
pf();
