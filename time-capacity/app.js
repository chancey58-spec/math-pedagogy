// 第 11 週：時間數線，計算兩個時刻之間經過多久
const $ = s => document.querySelector(s);
const pad = n => String(n).padStart(2, '0');
function label(h, m) {
  const part = h < 12 ? (h < 6 ? '凌晨' : '上午') : (h === 12 ? '中午' : (h < 18 ? '下午' : '晚上'));
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${part} ${h12} 時 ${pad(m)} 分（${pad(h)}:${pad(m)}）`;
}
function fill(sel, n, v, step = 1) {
  $(sel).innerHTML = Array.from({ length: Math.ceil(n / step) }, (_, i) => `<option value="${i * step}"${i * step === v ? ' selected' : ''}>${pad(i * step)}</option>`).join('');
}
fill('#t-sh', 24, 10); fill('#t-sm', 60, 50, 5); fill('#t-eh', 24, 13); fill('#t-em', 60, 20, 5);
function run() {
  const sh = +$('#t-sh').value, sm = +$('#t-sm').value, eh = +$('#t-eh').value, em = +$('#t-em').value;
  const s = sh * 60 + sm, e = eh * 60 + em;
  if (e <= s) { $('#t-result').textContent = '結束時刻要比開始時刻晚（本工具只算同一天內）。'; $('#t-line').innerHTML = ''; return; }
  const segs = [];
  let cur = s;
  const nextHour = Math.ceil(s / 60) * 60;
  if (nextHour > s && nextHour <= e) { segs.push([s, nextHour]); cur = nextHour; }
  const lastHour = Math.floor(e / 60) * 60;
  if (lastHour > cur) { segs.push([cur, lastHour]); cur = lastHour; }
  if (e > cur) segs.push([cur, e]);
  const W = 560, x = t => 20 + (t - s) / (e - s) * W;
  const colors = ['#e7ac48', '#7fc3c6', '#f3cf8f'];
  let svg = `<svg viewBox="0 0 600 120" role="img" aria-label="時間數線，從 ${pad(sh)}:${pad(sm)} 到 ${pad(eh)}:${pad(em)}"><path d="M20 60H${20 + W}" stroke="#193139" stroke-width="3"/>`;
  segs.forEach(([a, b], i) => {
    const d = b - a, txt = d % 60 === 0 && d >= 60 ? `${d / 60} 小時` : `${d} 分`;
    svg += `<rect x="${x(a)}" y="40" width="${x(b) - x(a)}" height="20" fill="${colors[i]}" stroke="#193139"/><text x="${(x(a) + x(b)) / 2}" y="32" font-size="13" text-anchor="middle" fill="#193139">${txt}</text>`;
  });
  const pts = [s, ...segs.map(g => g[1])];
  pts.forEach((t, i) => { svg += `<path d="M${x(t)} 52v18" stroke="#193139" stroke-width="2"/><text x="${x(t)}" y="${i % 2 ? 104 : 88}" font-size="12" text-anchor="middle" fill="#193139">${pad(Math.floor(t / 60))}:${pad(t % 60)}</text>`; });
  if (s < 720 && e > 720) svg += `<path d="M${x(720)} 36v40" stroke="#c76a1c" stroke-width="2" stroke-dasharray="4 3"/><text x="${x(720)}" y="116" font-size="12" text-anchor="middle" fill="#c76a1c">中午 12:00</text>`;
  $('#t-line').innerHTML = svg + '</svg>';
  const d = e - s, hh = Math.floor(d / 60), mm = d % 60;
  const parts = segs.map(([a, b]) => { const g = b - a; return g % 60 === 0 && g >= 60 ? `${g / 60} 小時` : `${g} 分`; });
  $('#t-result').innerHTML = `開始時刻：${label(sh, sm)}<br>結束時刻：${label(eh, em)}<br>經過的時間量：${parts.join(' + ')} = <strong>${hh ? hh + ' 小時 ' : ''}${mm ? mm + ' 分' : ''}</strong>${s < 720 && e > 720 ? '（跨午：上午到下午，可先算到中午 12 時）' : ''}`;
}
['#t-sh', '#t-sm', '#t-eh', '#t-em'].forEach(s => $(s).addEventListener('change', run));
run();
