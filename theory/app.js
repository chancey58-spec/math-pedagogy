// 第 2 週：數量保留、CPA 三種表徵、提問類型
const $ = s => document.querySelector(s);

// ① 保留實驗
function cons(sp) {
  const n = 7, r = 14, g0 = 40;
  const gap = g0 + sp * 6;
  const w0 = (n - 1) * g0, w1 = (n - 1) * gap;
  const x0 = 300 - w0 / 2, x1 = 300 - w1 / 2;
  let s = '';
  for (let i = 0; i < n; i++) {
    s += `<circle cx="${x0 + i * g0}" cy="40" r="${r}" fill="#116b70"/>`;
    s += `<circle cx="${x1 + i * gap}" cy="110" r="${r}" fill="#c76a1c"/>`;
  }
  $('#cons').innerHTML = s;
  $('#cons-result').textContent = sp === 0
    ? '兩排一對一對齊，各 7 個。大多數孩子都會說「一樣多」。'
    : `下排拉開了，長度變成上排的 ${(w1 / w0).toFixed(1)} 倍，但還是 7 個。前運思期的孩子常說「下面比較多，因為比較長」；具體運思期的孩子會說「一樣多，你只是把它拉開，推回去就一樣了」（可逆性），或「變長了，但中間空隙也變大了」（補償）。`;
}
$('#cons-s').addEventListener('input', e => cons(Number(e.target.value)));
cons(0);

// ② CPA
const T = '#193139';
function txt(x, y, t, size = 15, anchor = 'middle', fill = T) { return `<text x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}" fill="${fill}">${t}</text>`; }
function strip(x, y, w, parts, shade, colors) {
  let s = '';
  const u = w / parts;
  for (let i = 0; i < parts; i++) s += `<rect x="${x + i * u}" y="${y}" width="${u}" height="36" fill="${colors[i] || '#fff'}" stroke="${T}" stroke-width="2"/>`;
  return s;
}
const CPA = [
  { name: '3 × 4', stages: [
    () => { let s = ''; for (let p = 0; p < 3; p++) { const cx = 130 + p * 170; s += `<ellipse cx="${cx}" cy="80" rx="70" ry="38" fill="#fff7e8" stroke="${T}" stroke-width="2"/>`; for (let k = 0; k < 4; k++) s += `<circle cx="${cx - 36 + k * 24}" cy="80" r="10" fill="#c98a3c" stroke="#8d4a0d"/>`; } return s + txt(300, 150, '3 個盤子，每盤放 4 片餅乾（實際用圓片操作）', 14); },
    () => { let s = ''; for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) s += `<circle cx="${230 + c * 40}" cy="${35 + r * 40}" r="11" fill="#116b70"/>`; return s + `<path d="M205 18v115" stroke="#c76a1c" stroke-width="2"/>` + txt(190, 80, '3 排', 14, 'end', '#c76a1c') + `<path d="M218 145h155" stroke="#c76a1c" stroke-width="2"/>` + txt(296, 165, '每排 4 個', 14, 'middle', '#c76a1c'); },
    () => txt(300, 70, '3 × 4 = 12', 34) + txt(300, 115, '（4 + 4 + 4 = 12）', 18, 'middle', '#5b6b70') + txt(300, 150, '3 是「幾份」，4 是「每份幾個」', 14)
  ], note: ['具體：學生實際分餅乾，經驗「每份一樣多」。', '圖像：陣列把「3 份」與「每份 4 個」同時呈現，是連結算式的關鍵橋樑，也能看出 3 × 4 與 4 × 3 的關係。', '符號：算式是前兩種表徵的濃縮；請學生指出 3 和 4 在圖上各是哪裡。'] },
  { name: '1/4 + 2/4', stages: [
    () => { let s = ''; const R = 55; const sec = (cx, a0, a1, f) => { const p = a => [cx + R * Math.cos(a), 80 + R * Math.sin(a)]; const [x1, y1] = p(a0), [x2, y2] = p(a1); return `<path d="M${cx} 80L${x1.toFixed(1)} ${y1.toFixed(1)}A${R} ${R} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}Z" fill="${f}" stroke="${T}" stroke-width="2"/>`; }; const q = Math.PI / 2, st = -Math.PI / 2; s += sec(140, st, st + q, '#e7ac48'); s += sec(300, st, st + q, '#116b70') + sec(300, st + q, st + 2 * q, '#116b70'); s += txt(220, 88, '+', 28) + txt(140, 158, '1 片', 14) + txt(300, 158, '2 片', 14); s += `<circle cx="470" cy="80" r="${R}" fill="#fff" stroke="${T}" stroke-dasharray="5 4"/>` + sec(470, st, st + q, '#e7ac48') + sec(470, st + q, st + 3 * q, '#116b70') + txt(385, 88, '=', 28) + txt(470, 158, '合起來', 14); return s; },
    () => strip(100, 30, 400, 4, 0, ['#e7ac48', '#116b70', '#116b70', '#fff']) + txt(300, 95, '1 個 1/4 和 2 個 1/4，合起來是 3 個 1/4', 15) + txt(300, 130, '整條是 1，分成 4 份，每份是 1/4', 13, 'middle', '#5b6b70'),
    () => txt(300, 70, '1/4 + 2/4 = 3/4', 34) + txt(300, 115, '分母不變，因為單位（1/4）沒變', 16, 'middle', '#5b6b70')
  ], note: ['具體：用分數圓形圖或摺紙，拿 1 片和 2 片合起來。', '圖像：分數條讓「以單位分數點數」看得見，連結整數的加法（N-3-9）。', '符號：學生常寫成 3/8（分子加分子、分母加分母）；退回圖像問「整條還是分成 4 份嗎？」'] },
  { name: '23 + 19', stages: [
    () => { let s = ''; const rod = (x, y) => `<rect x="${x}" y="${y}" width="14" height="90" fill="#e7ac48" stroke="#8d4a0d"/>`; const cube = (x, y) => `<rect x="${x}" y="${y}" width="14" height="14" fill="#7a9ea3" stroke="${T}"/>`; s += rod(60, 25) + rod(80, 25); for (let i = 0; i < 3; i++) s += cube(110, 101 - i * 18); s += txt(100, 145, '23', 16); s += txt(175, 80, '+', 28); s += rod(220, 25); for (let i = 0; i < 9; i++) s += cube(245 + (i % 3) * 18, 101 - Math.floor(i / 3) * 18); s += txt(270, 145, '19', 16); s += txt(355, 80, '→', 28) + txt(480, 70, '10 個小方塊換 1 條', 14) + txt(480, 95, '（實際用定位積木操作）', 13, 'middle', '#5b6b70'); return s; },
    () => { let s = `<path d="M40 110H560" stroke="${T}" stroke-width="2"/>`; const X = v => 40 + (v - 20) * 19; [23, 43, 42].forEach(v => { s += `<path d="M${X(v)} 103v14" stroke="${T}" stroke-width="2"/>` + txt(X(v) + (v === 42 ? -8 : v === 43 ? 8 : 0), 138, v, 14); }); s += `<path d="M${X(23)} 100Q${(X(23) + X(43)) / 2} 20 ${X(43)} 100" stroke="#116b70" stroke-width="2.5" fill="none"/>` + txt((X(23) + X(43)) / 2, 50, '+20', 15, 'middle', '#116b70'); s += `<path d="M${X(43)} 100C${X(43) + 10} 55 ${X(42) - 10} 55 ${X(42)} 100" stroke="#c76a1c" stroke-width="2.5" fill="none"/>` + txt(X(42) + 8, 48, '−1', 15, 'middle', '#c76a1c'); return s + txt(300, 165, '空白數線：19 看成 20 − 1', 13, 'middle', '#5b6b70'); },
    () => `<g font-family="monospace" font-size="30" fill="${T}"><text x="330" y="55" text-anchor="end">2 3</text><text x="330" y="95" text-anchor="end">+ 1 9</text><text x="330" y="145" text-anchor="end">4 2</text></g><path d="M240 108H340" stroke="${T}" stroke-width="2"/>` + txt(310, 22, '1', 14, 'middle', '#c76a1c') + txt(470, 80, '直式中的小 1', 14) + txt(470, 102, '就是換來的那 1 條（1 個十）', 14)
  ], note: ['具體：定位積木的「10 個一換 1 個十」是進位的意義。', '圖像：空白數線支持心算策略（湊整、補償），不只一種算法。', '符號：直式的小 1 要能對應回積木的換位，否則學生只是在背步驟（第 4 週）。'] }
];
let ci = 0, si = 0;
function cpa() {
  document.querySelectorAll('[data-cpa]').forEach(b => b.setAttribute('aria-pressed', Number(b.dataset.cpa) === ci));
  document.querySelectorAll('[data-stage]').forEach(b => b.setAttribute('aria-pressed', Number(b.dataset.stage) === si));
  $('#cpa').innerHTML = CPA[ci].stages[si]();
  $('#cpa-result').textContent = `${CPA[ci].name}｜${CPA[ci].note[si]}`;
}
document.querySelectorAll('[data-cpa]').forEach(b => b.addEventListener('click', () => { ci = Number(b.dataset.cpa); cpa(); }));
document.querySelectorAll('[data-stage]').forEach(b => b.addEventListener('click', () => { si = Number(b.dataset.stage); cpa(); }));
cpa();

// ③ 提問類型
const ASK = [
  { q: '「你是怎麼知道 3/4 比 2/3 大的？可以畫給我看嗎？」', a: 'focus', why: '先請學生說出自己的想法與證據，思考留在學生身上。' },
  { q: '「分母一樣嗎？不一樣。那要先做什麼？通分。通分要找什麼？公倍數，對不對？」', a: 'funnel', why: '老師心中已有路線，問題越切越小，學生只要接話。' },
  { q: '「小明和小華的圖不一樣，哪裡一樣、哪裡不一樣？」', a: 'focus', why: '讓學生比較不同解法、看見關鍵結構，呼應數-E-C2。' },
  { q: '「7 加 5，先湊成 10，要從 5 拿幾個給 7？3，對不對？所以剩下幾個？」', a: 'funnel', why: '直接指定策略並代替學生回答，學生沒有機會選擇或說明。' }
];
const AN = { focus: '聚焦式', funnel: '漏斗式' };
const askAns = {};
let lastAsk;
function askRender() {
  $('#ask-list').innerHTML = ASK.map((t, i) => `<div class="choice" role="group" aria-label="提問 ${i + 1}"><span style="flex-basis:100%"><strong>${i + 1}.</strong> ${t.q}</span>${['focus', 'funnel'].map(k => `<button type="button" data-ask="${i}" data-k="${k}" aria-pressed="${askAns[i] === k}">${AN[k]}</button>`).join('')}</div>`).join('');
  const done = Object.keys(askAns).length, right = ASK.filter((t, i) => askAns[i] === t.a).length;
  let msg = done ? `已判斷 ${done} 句，答對 ${right} 句。` : '每一句選一種提問類型。';
  if (lastAsk !== undefined) {
    const t = ASK[lastAsk];
    msg = (askAns[lastAsk] === t.a ? `✔ 第 ${lastAsk + 1} 句是${AN[t.a]}：${t.why}` : `第 ${lastAsk + 1} 句再想想：問完之後，是誰在做主要的思考？`) + ' ' + msg;
  }
  $('#ask-result').textContent = msg;
}
$('#ask-list').addEventListener('click', e => { const b = e.target.closest('[data-ask]'); if (b) { askAns[b.dataset.ask] = b.dataset.k; lastAsk = Number(b.dataset.ask); askRender(); } });
askRender();
