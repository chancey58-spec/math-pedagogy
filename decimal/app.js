// 第 8 週：在兩張百格板上表示兩個小數並比較大小
const $ = s => document.querySelector(s);
function parse(text) {
  const t = text.trim();
  if (!/^(0(\.\d{1,2})?|1(\.0{1,2})?|\.\d{1,2})$/.test(t)) return null;
  return Math.round(Number(t) * 100);
}
function fmt(n) { return String(n / 100); }
function paint(el, n, label) {
  // 先塗滿整行（十分位），再塗單格（百分位）
  el.innerHTML = Array.from({ length: 100 }, (_, i) => {
    const r = Math.floor(i / 10), c = i % 10;
    return `<span class="${c * 10 + r < n ? 'on' : ''}"></span>`;
  }).join('');
  el.setAttribute('aria-label', `百格板塗了 ${n} 格，表示 ${label}`);
}
function words(n) {
  const tenths = Math.floor(n / 10), hundredths = n % 10;
  if (n === 100) return '1 = 10 個 0.1 = 100 個 0.01';
  return `${tenths} 整行（${tenths} 個 0.1）加 ${hundredths} 小格（${hundredths} 個 0.01），共 ${n} 個 0.01`;
}
function run() {
  const a = parse($('#dec-a').value), b = parse($('#dec-b').value);
  if (a === null || b === null) {
    $('#dec-result').textContent = '請輸入 0 到 1 之間、最多兩位的小數，例如 0.3、0.25、0.07。';
    return;
  }
  const la = fmt(a), lb = fmt(b);
  paint($('#grid-a'), a, la); paint($('#grid-b'), b, lb);
  $('#cap-a').textContent = `A = ${la}`; $('#cap-b').textContent = `B = ${lb}`;
  const cmp = a === b ? `兩個一樣大：${la} = ${lb}。` : `${a > b ? la : lb} 比較大，多了 ${Math.abs(a - b)} 個 0.01。`;
  $('#dec-result').innerHTML = `A：${words(a)}。<br>B：${words(b)}。<br>${cmp}`;
}
$('#dec-go').addEventListener('click', run);
['#dec-a', '#dec-b'].forEach(s => $(s).addEventListener('keydown', e => { if (e.key === 'Enter') run(); }));
run();
