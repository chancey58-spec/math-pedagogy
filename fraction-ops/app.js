// 第 7 週：12 個方塊排長方形，找出 12 的因數
const total = 12;
const picker = document.querySelector('#row-picker');
const grid = document.querySelector('#cubes');
const result = document.querySelector('#cube-result');
const found = new Set();
function draw(perRow) {
  const rows = Math.ceil(total / perRow);
  const cells = rows * perRow;
  grid.style.gridTemplateColumns = `repeat(${perRow}, 30px)`;
  grid.innerHTML = Array.from({ length: cells }, (_, i) => `<span class="${i < total ? '' : 'extra'}"></span>`).join('');
  grid.setAttribute('aria-label', `每排 ${perRow} 個方塊的排法`);
  picker.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(Number(b.dataset.n) === perRow)));
  if (total % perRow === 0) {
    found.add(perRow);
    const list = [...found].sort((a, b) => a - b).join('、');
    result.innerHTML = `每排 ${perRow} 個，剛好排 ${total / perRow} 排，排成長方形：${total} = ${perRow} × ${total / perRow}。所以 ${perRow} 是 12 的因數。<br>目前找到的因數：<span class="factor-list">${list}</span>${found.size === 6 ? '（全部找到了！）' : ''}`;
  } else {
    result.textContent = `每排 ${perRow} 個，排了 ${rows - 1} 排還剩 ${total % perRow} 個（虛線格是缺的位置），排不成長方形，所以 ${perRow} 不是 12 的因數。`;
  }
}
for (let n = 1; n <= total; n++) {
  const b = document.createElement('button');
  b.type = 'button';
  b.dataset.n = n;
  b.textContent = n;
  b.setAttribute('aria-label', `每排 ${n} 個`);
  b.addEventListener('click', () => draw(n));
  picker.append(b);
}
draw(5);
