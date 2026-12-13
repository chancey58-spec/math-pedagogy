// 第 3 週：定位板與讀數、取概數工具
const $ = s => document.querySelector(s);
const D = '零一二三四五六七八九';
const PLACES = ['千萬', '百萬', '十萬', '萬', '千', '百', '十', '個'];
function readGroup(g, leading) {
  // 讀 1～9999 的一節：連續的 0 只讀一個「零」，節尾的 0 不讀
  const digits = String(g).padStart(4, '0').split('').map(Number);
  const units = ['千', '百', '十', ''];
  let out = '', zero = false, started = false;
  digits.forEach((d, i) => {
    if (d === 0) { if (started) zero = true; return; }
    if (zero) { out += '零'; zero = false; }
    if (!started && leading && i === 2 && d === 1) out += '十';
    else out += (d === 2 && i < 2 ? '兩' : D[d]) + units[i];
    started = true;
  });
  return out;
}
function readNumber(n) {
  if (n === 0) return '零';
  const hi = Math.floor(n / 10000), lo = n % 10000;
  let s = '';
  if (hi) s += readGroup(hi, true) + '萬';
  if (lo) {
    if (hi && lo < 1000) s += '零';
    s += readGroup(lo, !hi);
  }
  return s;
}
function getInt(sel, max) {
  const t = $(sel).value.replace(/[,，\s]/g, '');
  if (!/^\d+$/.test(t)) return null;
  const n = Number(t);
  return n <= max ? n : null;
}
function showPV(n) {
  const s = String(n).padStart(8, ' ');
  const first = s.search(/\d/);
  const head = PLACES.map((p, i) => `<th class="${i < 4 ? 'sec' : ''}">${p}</th>`).join('');
  const cells = s.split('').map((c, i) => `<td class="${i < 4 ? 'sec' : ''}">${c.trim()}</td>`).join('');
  $('#pv-table').innerHTML = `<thead><tr>${head}</tr></thead><tbody><tr>${cells}</tr></tbody>`;
  const parts = [];
  s.split('').forEach((c, i) => {
    if (i >= first && c !== '0') parts.push(`${PLACES[i]}位的 ${c} 代表 ${(Number(c) * 10 ** (7 - i)).toLocaleString('en-US')}`);
  });
  const zeros = [];
  s.split('').forEach((c, i) => { if (i > first && c === '0') zeros.push(PLACES[i] + '位'); });
  $('#pv-result').innerHTML = `讀作：${readNumber(n)}<br>${parts.join('；')}。${zeros.length ? `<br>0 佔住了：${zeros.join('、')}。` : ''}`;
}
function runPV() {
  const n = getInt('#pv-num', 99999999);
  if (n === null) { $('#pv-result').textContent = '請輸入 0 到 99,999,999 之間的整數（一億以內）。'; return; }
  showPV(n);
}
$('#pv-go').addEventListener('click', runPV);
$('#pv-num').addEventListener('keydown', e => { if (e.key === 'Enter') runPV(); });
document.querySelectorAll('.pv-eg').forEach(b => b.addEventListener('click', () => { $('#pv-num').value = b.dataset.n; runPV(); }));
function runRound() {
  const n = getInt('#r-num', 99999999), p = Number($('#r-place').value);
  if (n === null) { $('#r-result').textContent = '請輸入 0 到 99,999,999 之間的整數。'; return; }
  const name = $('#r-place').selectedOptions[0].textContent;
  const look = Math.floor(n / (p / 10)) % 10;
  const down = Math.floor(n / p) * p, up = n % p === 0 ? n : down + p;
  const near = look >= 5 ? up : down;
  const f = x => x.toLocaleString('en-US');
  $('#r-result').innerHTML = `取到${name}，要看${name}右邊一位，也就是 ${look}。<br>四捨五入：${look >= 5 ? '大於或等於 5，進' : '小於 5，捨'}，${f(n)} ≈ ${f(near)}<br>無條件進入：${f(n)} ≈ ${f(up)}${n % p === 0 ? '（右邊都是 0，不用進）' : ''}<br>無條件捨去：${f(n)} ≈ ${f(down)}`;
}
$('#r-go').addEventListener('click', runRound);
$('#r-num').addEventListener('keydown', e => { if (e.key === 'Enter') runRound(); });
runPV(); runRound();
