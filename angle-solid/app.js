// 第 13 週：量角器讀數練習、化圓為方
const $ = s => document.querySelector(s);
const NS = 'http://www.w3.org/2000/svg';
const cx = 200, cy = 190, R = 160;
const P = deg => [cx + R * Math.cos(deg * Math.PI / 180), cy - R * Math.sin(deg * Math.PI / 180)];
let cur = { a: 50, left: false };
function protractor() {
  let s = `<path d="M${cx - R} ${cy}A${R} ${R} 0 0 1 ${cx + R} ${cy}Z" fill="#fff7e8" stroke="#193139" stroke-width="2"/>`;
  for (let d = 0; d <= 180; d += 10) {
    const [x1, y1] = P(d), r2 = d % 30 === 0 ? R - 16 : R - 10;
    const x2 = cx + r2 * Math.cos(d * Math.PI / 180), y2 = cy - r2 * Math.sin(d * Math.PI / 180);
    s += `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}" stroke="#193139"/>`;
    const ro = R - 28, ri = R - 60, dy = (d === 0 || d === 180) ? -6 : 4;
    s += `<text x="${(cx + ro * Math.cos(d * Math.PI / 180)).toFixed(1)}" y="${(cy - ro * Math.sin(d * Math.PI / 180) + dy).toFixed(1)}" font-size="11" text-anchor="middle" fill="#8d4a0d">${180 - d}</text>`;
    s += `<text x="${(cx + ri * Math.cos(d * Math.PI / 180)).toFixed(1)}" y="${(cy - ri * Math.sin(d * Math.PI / 180) + dy).toFixed(1)}" font-size="10" text-anchor="middle" fill="#116b70">${d}</text>`;
  }
  return s;
}
function drawAngle() {
  const { a, left } = cur;
  const base = left ? 180 : 0, end = left ? 180 - a : a;
  const [bx, by] = P(base), [ex, ey] = P(end);
  const k = 1.12;
  let s = protractor();
  s += `<path d="M${cx} ${cy}L${cx + (bx - cx) * k} ${cy + (by - cy) * k}" stroke="#c76a1c" stroke-width="4"/>`;
  s += `<path d="M${cx} ${cy}L${cx + (ex - cx) * k} ${cy + (ey - cy) * k}" stroke="#c76a1c" stroke-width="4"/>`;
  const r = 34, [ax, ay] = [cx + r * Math.cos(base * Math.PI / 180), cy - r * Math.sin(base * Math.PI / 180)], [qx, qy] = [cx + r * Math.cos(end * Math.PI / 180), cy - r * Math.sin(end * Math.PI / 180)];
  s += `<path d="M${ax.toFixed(1)} ${ay.toFixed(1)}A${r} ${r} 0 0 ${left ? 1 : 0} ${qx.toFixed(1)} ${qy.toFixed(1)}" fill="none" stroke="#c76a1c" stroke-width="2"/>`;
  s += `<circle cx="${cx}" cy="${cy}" r="4" fill="#193139"/><text x="10" y="18" font-size="12" fill="#116b70">內圈（青色）</text><text x="300" y="18" font-size="12" fill="#8d4a0d">外圈（褐色）</text>`;
  $('#pro').innerHTML = s;
  $('#pro').setAttribute('aria-label', `量角器上的一個角，始邊在${left ? '左' : '右'}邊，兩個刻度讀數是 ${a} 和 ${180 - a}`);
  const opts = [a, 180 - a].sort(() => Math.random() - .5);
  $('#pro-opts').innerHTML = opts.map(v => `<button type="button" data-v="${v}">${v} 度</button>`).join('');
  $('#pro-result').textContent = '這個角是幾度？先估估看它比直角大還是小。';
}
$('#pro-opts').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const v = Number(b.dataset.v), ok = v === cur.a;
  const side = cur.left ? '左' : '右', ring = cur.left ? '外圈' : '內圈';
  $('#pro-result').innerHTML = ok
    ? `✔ 正確。始邊在${side}邊，對齊的是${ring}的 0，所以從${ring}讀到 ${cur.a} 度。${cur.a < 90 ? '它比直角小，是銳角。' : cur.a > 90 ? '它比直角大，是鈍角。' : ''}`
    : `再看看：始邊在${side}邊，對齊 0 的是哪一圈？這個角比直角（90 度）大還是小？${v} 度合理嗎？`;
});
$('#pro-new').addEventListener('click', () => {
  let a; do { a = 10 * (1 + Math.floor(Math.random() * 17)); } while (a === 90);
  cur = { a, left: Math.random() < .5 };
  drawAngle();
});
drawAngle();

// 化圓為方：把圓切成 n 個扇形，交錯排成近似平行四邊形
function sectors(n) {
  const r = 70, half = Math.PI / n;
  let s = '';
  // 左邊：切好的圓
  for (let i = 0; i < n; i++) {
    const a1 = i * 2 * half, a2 = (i + 1) * 2 * half;
    const x1 = 90 + r * Math.cos(a1), y1 = 100 - r * Math.sin(a1), x2 = 90 + r * Math.cos(a2), y2 = 100 - r * Math.sin(a2);
    s += `<path d="M90 100L${x1.toFixed(1)} ${y1.toFixed(1)}A${r} ${r} 0 0 0 ${x2.toFixed(1)} ${y2.toFixed(1)}Z" fill="${i % 2 ? '#7fc3c6' : '#e7ac48'}" stroke="#193139" stroke-width=".8"/>`;
  }
  // 右邊：交錯排列（尖端朝上、朝下輪流）
  const x0 = 200, base = 160, hc = r * Math.sin(half), dr = r * Math.cos(half), step = 2 * hc;
  for (let i = 0; i < n; i++) {
    const k = Math.floor(i / 2);
    if (i % 2 === 0) {
      const tx = x0 + k * step + hc, ty = base - dr;
      s += `<path d="M${tx.toFixed(1)} ${ty.toFixed(1)}L${(tx - hc).toFixed(1)} ${base}A${r} ${r} 0 0 0 ${(tx + hc).toFixed(1)} ${base}Z" fill="#e7ac48" stroke="#193139" stroke-width=".8"/>`;
    } else {
      const tx = x0 + (k + 1) * step, ty = base;
      s += `<path d="M${tx.toFixed(1)} ${ty}L${(tx + hc).toFixed(1)} ${(base - dr).toFixed(1)}A${r} ${r} 0 0 0 ${(tx - hc).toFixed(1)} ${(base - dr).toFixed(1)}Z" fill="#7fc3c6" stroke="#193139" stroke-width=".8"/>`;
    }
  }
  const len = Math.PI * r;
  s += `<text x="${x0 + len / 2}" y="${base + 30}" font-size="13" text-anchor="middle" fill="#193139">底 ≈ 圓周長的一半 = π × 半徑</text><text x="${x0 + len + hc + 14}" y="${base - r / 2}" font-size="13" fill="#193139">高 ≈ 半徑</text>`;
  $('#circ').innerHTML = s;
  $('#circ-result').innerHTML = `切成 ${n} 片時，拼起來越來越像長方形（平行四邊形）。<br>圓面積 ≈ 底 × 高 = (π × 半徑) × 半徑 = <strong>半徑 × 半徑 × π</strong>`;
}
$('#circ-n').addEventListener('change', e => sectors(Number(e.target.value)));
sectors(8);
