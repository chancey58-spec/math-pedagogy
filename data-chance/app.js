// 第 16 週：選圖、截斷縱軸、抽球實驗
const $ = s => document.querySelector(s);

// ① 選圖
const CT = [
  { d: '全班最喜歡的水果（各水果人數）', a: 'bar', why: '水果是類別，彼此沒有先後順序，比較各類多寡用長條圖。' },
  { d: '小明一到十二月每個月的身高', a: 'line', why: '月份有先後，看的是隨時間的變化趨勢，用折線圖。' },
  { d: '全班上學方式各占全班幾 %', a: 'pie', why: '各部分合起來是全班（100%），看部分占全體用圓形圖。' },
  { d: '一週每天的最高氣溫', a: 'line', why: '星期一到日有順序，看的是氣溫起伏，用折線圖。' }
];
const NAME = { bar: '長條圖', line: '折線圖', pie: '圓形圖' };
const WRONG = {
  bar: '長條圖適合比較類別之間的多寡；',
  line: '折線圖的線代表前後之間的變化，類別資料連線沒有意義；',
  pie: '圓形圖要各部分合起來是全體；'
};
const ctAns = {};
function ctRender() {
  $('#ct-list').innerHTML = CT.map((c, i) => `<div class="choice" role="group" aria-label="${c.d}"><span style="flex-basis:100%"><strong>${i + 1}.</strong> ${c.d}</span>${
    ['bar', 'line', 'pie'].map(k => `<button type="button" data-ct="${i}" data-k="${k}" aria-pressed="${ctAns[i] === k}">${NAME[k]}</button>`).join('')
  }</div>`).join('');
  const done = Object.keys(ctAns).length;
  const right = CT.filter((c, i) => ctAns[i] === c.a).length;
  let last = ctRender.last;
  let msg = done ? `已判斷 ${done} 題，答對 ${right} 題。` : '每一題選一種統計圖。';
  if (last !== undefined) {
    const c = CT[last], k = ctAns[last];
    msg = (k === c.a ? `✔ 第 ${last + 1} 題：${c.why}` : `第 ${last + 1} 題再想想：${WRONG[k]}這筆資料是哪一種？`) + ' ' + msg;
  }
  $('#ct-result').textContent = msg;
}
$('#ct-list').addEventListener('click', e => {
  const b = e.target.closest('button[data-ct]');
  if (!b) return;
  ctAns[b.dataset.ct] = b.dataset.k;
  ctRender.last = Number(b.dataset.ct);
  ctRender();
});
ctRender();

// ② 截斷縱軸
function axis(base) {
  const vals = [['甲班', 48], ['乙班', 52]];
  const top = 54, x0 = 60, y0 = 220, h = 190;
  const step = base === 0 ? 10 : 2;
  const y = v => y0 - (v - base) / (top - base) * h;
  let s = `<path d="M${x0} 20V${y0}H400" stroke="#193139" stroke-width="2" fill="none"/>`;
  for (let v = base; v <= top; v += step) {
    s += `<path d="M${x0 - 5} ${y(v)}H400" stroke="#d8e2e4" stroke-width="1"/><text x="${x0 - 9}" y="${y(v) + 4}" font-size="12" text-anchor="end" fill="#193139">${v}</text>`;
  }
  vals.forEach(([n, v], i) => {
    const x = 130 + i * 150;
    s += `<rect x="${x}" y="${y(v)}" width="80" height="${y0 - y(v)}" fill="${i ? '#c76a1c' : '#116b70'}"/>`;
    s += `<text x="${x + 40}" y="${y(v) - 6}" font-size="13" text-anchor="middle" fill="#193139">${v}</text><text x="${x + 40}" y="${y0 + 20}" font-size="14" text-anchor="middle" fill="#193139">${n}</text>`;
  });
  s += `<text x="12" y="14" font-size="12" fill="#193139">公斤</text>`;
  if (base) s += `<path d="M${x0 - 8} ${y0 - 6}l8 -5l8 5" stroke="#c76a1c" stroke-width="2" fill="none"/>`;
  $('#ax-svg').innerHTML = s;
  $('#ax-0').setAttribute('aria-pressed', base === 0);
  $('#ax-46').setAttribute('aria-pressed', base !== 0);
  $('#ax-result').textContent = base === 0
    ? '縱軸從 0 開始：兩條長條差不多高。乙班只比甲班多 4 公斤，約多了一成，長條的長度比就是數量比。'
    : '縱軸從 46 開始：甲班的長條只有 48 − 46 = 2，乙班有 52 − 46 = 6，看起來像 3 倍。數字沒變，是畫法放大了差距。';
}
$('#ax-0').addEventListener('click', () => axis(0));
$('#ax-46').addEventListener('click', () => axis(46));
axis(0);

// ③ 抽球實驗
const BAGS = [[9, 1], [7, 3], [5, 5], [2, 8], [1, 9]];
let bag, red, blue, opened;
function newBag() {
  bag = BAGS[Math.floor(Math.random() * BAGS.length)];
  red = 0; blue = 0; opened = false;
  drawBag();
}
function drawBag() {
  const n = red + blue, max = Math.max(10, red, blue);
  const w = v => v / max * 280;
  let s = '';
  [['紅球', red, '#c0392b'], ['藍球', blue, '#2a6fb0']].forEach(([t, v, c], i) => {
    const yy = 20 + i * 50;
    s += `<text x="10" y="${yy + 22}" font-size="14" fill="#193139">${t}</text><rect x="60" y="${yy}" width="${w(v)}" height="30" fill="${c}"/><text x="${66 + w(v)}" y="${yy + 21}" font-size="14" fill="#193139">${v} 次</text>`;
  });
  $('#bag-svg').innerHTML = s;
  let msg;
  if (!n) msg = '還沒抽。先猜猜看：袋子裡紅球多還是藍球多？';
  else {
    const pr = red / n;
    let judge;
    if (n < 30) judge = '次數還少，結果可能起伏很大，先不要下結論，再多抽一些。';
    else if (pr >= 0.8) judge = '抽到紅球「很有可能」，抽到藍球「很不可能」。';
    else if (pr <= 0.2) judge = '抽到藍球「很有可能」，抽到紅球「很不可能」。';
    else if (pr >= 0.65) judge = '紅球出現的次數明顯比藍球多，可以說抽到紅球比藍球可能。';
    else if (pr <= 0.35) judge = '藍球出現的次數明顯比紅球多，可以說抽到藍球比紅球可能。';
    else judge = '兩種顏色次數差不多，差異不大時不說「誰比誰可能」。';
    msg = `共抽 ${n} 次：紅球 ${red} 次、藍球 ${blue} 次。${judge}`;
  }
  if (opened) msg += ` 打開袋子：紅球 ${bag[0]} 顆、藍球 ${bag[1]} 顆。和你的資料一致嗎？`;
  $('#bag-result').textContent = msg;
}
document.querySelectorAll('[data-draw]').forEach(b => b.addEventListener('click', () => {
  for (let i = 0; i < Number(b.dataset.draw); i++) {
    if (Math.random() * 10 < bag[0]) red++; else blue++;
  }
  drawBag();
}));
$('#bag-open').addEventListener('click', () => { opened = true; drawBag(); });
$('#bag-new').addEventListener('click', newBag);
newBag();
