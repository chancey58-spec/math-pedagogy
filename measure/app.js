// 第 10 週：在方格上拼圖形，同時看面積與周長
const COLS = 10, ROWS = 6;
const $ = s => document.querySelector(s);
const board = $('#ap-board');
let on = new Set();
const seen = new Map();
function key(r, c) { return r * COLS + c; }
function perimeter() {
  let p = 0;
  on.forEach(k => {
    const r = Math.floor(k / COLS), c = k % COLS;
    [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]].forEach(([rr, cc]) => {
      if (rr < 0 || cc < 0 || rr >= ROWS || cc >= COLS || !on.has(key(rr, cc))) p++;
    });
  });
  return p;
}
function render() {
  board.querySelectorAll('button').forEach(b => {
    const k = Number(b.dataset.k);
    b.setAttribute('aria-pressed', String(on.has(k)));
  });
  const a = on.size, p = perimeter();
  if (a) seen.set(`${a}-${p}`, [a, p]);
  const list = [...seen.values()].filter(([x]) => x === a).map(([, y]) => y).sort((x, y) => x - y);
  $('#ap-result').innerHTML = a
    ? `面積：${a} 平方公分（${a} 個單位正方形）　周長：${p} 公分<br>你拼過面積 ${a} 的圖形，周長有：<span class="factor-list">${list.join('、')}</span> 公分${list.length > 1 ? '。面積相同，周長卻可以不同！' : ''}`
    : '點方格把它塗色，拼出一個圖形（每格邊長 1 公分）。';
}
board.innerHTML = Array.from({ length: ROWS * COLS }, (_, k) => `<button type="button" data-k="${k}" aria-label="第 ${Math.floor(k / COLS) + 1} 列第 ${k % COLS + 1} 格" aria-pressed="false"></button>`).join('');
board.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const k = Number(b.dataset.k);
  on.has(k) ? on.delete(k) : on.add(k);
  render();
});
function rect(w, h) {
  on = new Set();
  for (let r = 0; r < h; r++) for (let c = 0; c < w; c++) on.add(key(r, c));
  render();
}
document.querySelectorAll('[data-rect]').forEach(b => b.addEventListener('click', () => { const [w, h] = b.dataset.rect.split('x').map(Number); rect(w, h); }));
$('#ap-clear').addEventListener('click', () => { on = new Set(); render(); });
rect(4, 3);
