// 第 5 週：包含除與等分除的操作比較
const $ = s => document.querySelector(s);
let mode = 'quot';
function draw() {
  const t = Number($('#md-total').value), n = Number($('#md-n').value);
  const dot = k => '<i></i>'.repeat(k);
  let boxes = [], q, r, text;
  if (mode === 'quot') {
    q = Math.floor(t / n); r = t % n;
    boxes = Array.from({ length: q }, (_, i) => `<div class="box" aria-label="第 ${i + 1} 份">${dot(n)}</div>`);
    text = `包含除：每份 ${n} 個，一次拿走一份，拿了 ${q} 次。${t} ÷ ${n} = ${q}${r ? ` 餘 ${r}` : ''}（份）。求的是<strong>單位數</strong>（有幾份）。想法：${n} 的幾倍是 ${t - r}？`;
  } else {
    q = Math.floor(t / n); r = t % n;
    boxes = Array.from({ length: n }, (_, i) => `<div class="box" aria-label="第 ${i + 1} 人">${dot(q)}</div>`);
    text = `等分除：分成 ${n} 份，一份一個輪流分，每份得到 ${q} 個。${t} ÷ ${n} = ${q}${r ? ` 餘 ${r}` : ''}（個）。求的是<strong>單位量</strong>（每份幾個）。想法：什麼數的 ${n} 倍是 ${t - r}？`;
  }
  if (r) boxes.push(`<div class="box" style="border-color:#9b2c1d" aria-label="剩下 ${r} 個">${'<i class="left"></i>'.repeat(r)}</div>`);
  $('#md-boxes').innerHTML = boxes.join('');
  $('#md-boxes').setAttribute('aria-label', `${t} 個花片的分法`);
  $('#md-result').innerHTML = text + (r ? `<br>剩下的 ${r} 個${mode === 'quot' ? '不夠再裝一份' : '不夠每份再分一個'}，所以餘數一定比 ${n} 小。` : '');
}
function setMode(m) {
  mode = m;
  $('#md-quot').setAttribute('aria-pressed', String(m === 'quot'));
  $('#md-part').setAttribute('aria-pressed', String(m === 'part'));
  draw();
}
$('#md-quot').addEventListener('click', () => setMode('quot'));
$('#md-part').addEventListener('click', () => setMode('part'));
$('#md-total').addEventListener('change', draw);
$('#md-n').addEventListener('change', draw);
draw();
