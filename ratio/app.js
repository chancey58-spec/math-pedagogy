// 第 14 週：果汁濃度比較，對照加法思維與比例思維
const $ = s => document.querySelector(s);
function opts(sel, v) { $(sel).innerHTML = [1, 2, 3, 4, 5, 6].map(n => `<option${n === v ? ' selected' : ''}>${n}</option>`).join(''); }
opts('#ja', 2); opts('#wa', 3); opts('#jb', 3); opts('#wb', 5);
function cup(j, w, name) {
  const cells = Array.from({ length: j + w }, (_, i) => `<span class="${i < j ? 'juice' : 'water'}"></span>`).reverse().join('');
  return `<figure class="cup"><div class="cupbody" aria-label="${name}：${j} 杯果汁、${w} 杯水">${cells}</div><figcaption>${name}<br>${j} 杯果汁＋${w} 杯水</figcaption></figure>`;
}
function gcd(a, b) { return b ? gcd(b, a % b) : a; }
function frac(a, b) { const g = gcd(a, b); return `${a / g}/${b / g}`; }
function run() {
  const ja = +$('#ja').value, wa = +$('#wa').value, jb = +$('#jb').value, wb = +$('#wb').value;
  $('#cups').innerHTML = cup(ja, wa, 'A 杯') + cup(jb, wb, 'B 杯');
  const pa = ja / (ja + wa), pb = jb / (jb + wb);
  const add = jb === ja ? '兩杯果汁一樣多杯' : `${jb > ja ? 'B' : 'A'} 杯多放了 ${Math.abs(jb - ja)} 杯果汁`;
  const diffA = wa - ja, diffB = wb - jb;
  const verdict = Math.abs(pa - pb) < 1e-9 ? '兩杯一樣濃' : `${pa > pb ? 'A' : 'B'} 杯比較濃`;
  $('#juice-result').innerHTML = `<span class="no">加法思維：</span>「${add}，所以 ${jb === ja ? '一樣' : (jb > ja ? 'B' : 'A') + ' 比較濃'}」或「A 的水比果汁多 ${diffA} 杯，B 多 ${diffB} 杯」，都只看差量。<br><span class="ok">比例思維：</span>果汁占全部的幾分之幾？A 是 ${frac(ja, ja + wa)}（約 ${Math.round(pa * 100)}%），B 是 ${frac(jb, jb + wb)}（約 ${Math.round(pb * 100)}%），所以<strong>${verdict}</strong>。也可以比「果汁：水」的比值：A 是 ${frac(ja, wa)}，B 是 ${frac(jb, wb)}。`;
}
['#ja', '#wa', '#jb', '#wb'].forEach(s => $(s).addEventListener('change', run));
run();
