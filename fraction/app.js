const parts = [...document.querySelectorAll('.parts button')];
function updateFraction() {
  const count = parts.filter(part => part.getAttribute('aria-pressed') === 'true').length;
  const labels = ['0（尚未取任何一份）', '四分之一', '四分之二', '四分之三', '四分之四，也就是1'];
  document.querySelector('#fraction-result').textContent = `取了${count}個四分之一：${labels[count]}。`;
  document.querySelectorAll('.line span').forEach((tick, index) => tick.classList.toggle('current', index === count));
}
parts.forEach(part => part.addEventListener('click', () => {
  part.setAttribute('aria-pressed', String(part.getAttribute('aria-pressed') !== 'true'));
  updateFraction();
}));
updateFraction();

// ④ 等值分數：紙帶對摺
const eqStarts = { '1/2': [1, 2], '1/4': [1, 4], '3/4': [3, 4] };
let eqStart = '1/2', eqFolds = 0;
function eqDraw() {
  const [n0, d0] = eqStarts[eqStart];
  const maxFolds = Math.log2(8 / d0);
  const rows = [];
  for (let f = 0; f <= eqFolds; f++) rows.push([n0 * 2 ** f, d0 * 2 ** f]);
  const W = 520, x0 = 20, h = 46, gap = 18;
  let s = '';
  rows.forEach(([n, d], r) => {
    const y = 10 + r * (h + gap), u = W / d;
    for (let i = 0; i < d; i++) s += `<rect x="${x0 + i * u}" y="${y}" width="${u}" height="${h}" fill="${i < n ? '#e7ac48' : '#e8f3f4'}" stroke="#193139" stroke-width="${i === 0 ? 2 : 1}"/>`;
    s += `<rect x="${x0}" y="${y}" width="${W}" height="${h}" fill="none" stroke="#193139" stroke-width="2"/>`;
    s += `<text x="${x0 + n * u + 8}" y="${y + h / 2 + 6}" font-size="17" font-weight="700" fill="#193139">${n}/${d}</text>`;
  });
  const last = rows[rows.length - 1];
  const edge = x0 + W * n0 / d0;
  s += `<path d="M${edge} 4V${10 + rows.length * (h + gap) - gap + 6}" stroke="#c76a1c" stroke-width="2" stroke-dasharray="6 4"/>`;
  document.querySelector('#eq-svg').setAttribute('viewBox', `0 0 560 ${20 + rows.length * (h + gap)}`);
  document.querySelector('#eq-svg').innerHTML = s;
  document.querySelector('#eq-fold').disabled = eqFolds >= maxFolds;
  const chain = rows.map(([n, d]) => `${n}/${d}`).join(' = ');
  let msg = eqFolds === 0
    ? `一條紙帶分成 ${d0} 份，塗了 ${n0} 份，是 ${n0}/${d0}。按「再對摺一次」看看。`
    : `對摺 ${eqFolds} 次：總份數從 ${d0} 變成 ${last[1]}，塗色份數從 ${n0} 變成 ${last[0]}，都變成 ${2 ** eqFolds} 倍；橘色虛線顯示塗色的長度沒有變。所以 ${chain}。`;
  if (eqFolds >= maxFolds) msg += ' 已經摺到 8 份（二年級「摺半」最多摺出分母 8）。';
  document.querySelector('#eq-result').textContent = msg;
}
document.querySelectorAll('[data-eq]').forEach(b => b.addEventListener('click', () => {
  eqStart = b.dataset.eq; eqFolds = 0;
  document.querySelectorAll('[data-eq]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
  eqDraw();
}));
document.querySelector('#eq-fold').addEventListener('click', () => { eqFolds++; eqDraw(); });
document.querySelector('#eq-reset').addEventListener('click', () => { eqFolds = 0; eqDraw(); });
eqDraw();
