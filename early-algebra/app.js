// 第 15 週：等號天平、火柴棒規律
const $ = s => document.querySelector(s);
function balance() {
  const v = $('#bal-in').value.trim();
  const n = /^\d{1,3}$/.test(v) ? Number(v) : null;
  const L = 8 + 4, R = n === null ? null : n + 5;
  const tilt = R === null ? 0 : Math.max(-14, Math.min(14, (R - L) * 1.5));
  $('#beam').setAttribute('transform', `rotate(${tilt} 300 70)`);
  $('#r-label').textContent = n === null ? '□ + 5' : `${n} + 5`;
  let msg;
  if (n === null) msg = '在方格中填一個數，看看天平會不會平衡。';
  else if (R === L) msg = `✔ 平衡了：左邊 8 + 4 = 12，右邊 ${n} + 5 = 12，兩邊一樣多。等號的意思是「左右兩邊的量相等」。`;
  else if (n === 12) msg = '天平往左倒：右邊 12 + 5 = 17，比左邊的 12 多。填 12 的想法是「等號後面寫答案」，把等號當成「算出來」的指令。';
  else if (n === 17) msg = '天平往右倒：右邊 17 + 5 = 22。填 17 的想法是把式子串起來算 8 + 4 = 12、12 + 5 = 17，沒有把等號看成左右相等。';
  else msg = `天平${R > L ? '往右' : '往左'}倒：左邊是 12，右邊是 ${R}。要怎麼調整，兩邊才一樣多？`;
  $('#bal-result').textContent = msg;
}
$('#bal-in').addEventListener('input', balance);
balance();

function sticks(n) {
  const u = 44, x0 = 20, y0 = 20;
  let s = '';
  for (let i = 0; i < n; i++) {
    const x = x0 + i * u;
    s += `<path d="M${x} ${y0}h${u}M${x} ${y0 + u}h${u}" stroke="#c76a1c" stroke-width="5" stroke-linecap="round"/>`;
    s += `<path d="M${x + u} ${y0}v${u}" stroke="#c76a1c" stroke-width="5" stroke-linecap="round"/>`;
  }
  s += `<path d="M${x0} ${y0}v${u}" stroke="#116b70" stroke-width="5" stroke-linecap="round"/>`;
  $('#mst').setAttribute('viewBox', `0 0 ${Math.max(400, x0 * 2 + n * u)} ${u + 40}`);
  $('#mst').innerHTML = s;
  const rows = Array.from({ length: 8 }, (_, i) => i + 1).map(k => `<td class="${k === n ? 'hl' : ''}">${k}</td>`).join('');
  const vals = Array.from({ length: 8 }, (_, i) => i + 1).map(k => `<td class="${k === n ? 'hl' : ''}">${3 * k + 1}</td>`).join('');
  $('#mst-table').innerHTML = `<tr><th>正方形個數</th>${rows}</tr><tr><th>火柴棒根數</th>${vals}</tr>`;
  $('#mst-result').innerHTML = `${n} 個正方形用了 ${3 * n + 1} 根火柴棒。看圖說說看：最左邊的 1 根（青色）之外，每多 1 個正方形就多幾根（橘色）？`;
}
$('#mst-n').addEventListener('input', e => { $('#mst-v').textContent = e.target.value; sticks(Number(e.target.value)); });
sticks(3);
