// 第 1 週：課綱編碼解碼器、分數縱向銜接樹
const $ = s => document.querySelector(s);
const TOPIC = { N: '數與量', S: '空間與形狀', G: '坐標幾何', R: '關係', A: '代數', F: '函數', D: '資料與不確定性' };
const STAGE = { I: '第一學習階段（國小一、二年級）', II: '第二學習階段（國小三、四年級）', III: '第三學習階段（國小五、六年級）', IV: '第四學習階段（國中）', V: '第五學習階段（高中）' };
const GRADE = g => (g <= 6 ? `國小${'一二三四五六'[g - 1]}年級` : g <= 9 ? `國中${'七八九'[g - 7]}年級` : `高中${g}年級`);
function pill(t, b) { return `<span style="display:inline-block;padding:.35rem .7rem;border-radius:8px;background:#e9f3f3;border:1px solid #116b70"><strong>${t}</strong>　${b}</span>`; }
function decode(raw) {
  const v = raw.trim().replace(/[－—–]/g, '-');
  let m, out = '', msg = '';
  if ((m = v.match(/^([NSGRAFD])-(\d{1,2})(A|B|甲|乙)?-(\d{1,2})$/))) {
    const g = Number(m[2]);
    if (g < 1 || g > 12) { msg = '學習內容的第二碼是年級，範圍是 1 到 12。'; }
    else {
      out = pill(m[1], `主題：${TOPIC[m[1]]}`) + pill(m[2] + (m[3] || ''), `年級：${GRADE(g)}${m[3] ? `（${m[3]} 類）` : ''}`) + pill(m[4], '流水號（不代表教學順序）');
      msg = `大寫開頭，是學習內容：${TOPIC[m[1]]}主題、${GRADE(g)}的第 ${m[4]} 條。`;
      if (m[1] === 'R' && g > 6) msg += ' 但 R 只用在國小，國中改為 A 與 F，請再確認。';
      if ('AF'.includes(m[1]) && g <= 6) msg += ' 但 A、F 從國中開始，國小用 R，請再確認。';
      if (m[1] === 'G' && g <= 6) msg += ' 但 G（坐標幾何）從國中開始，請再確認。';
    }
  } else if ((m = v.match(/^([nsgrafd])-(I|II|III|IV|V)-(\d{1,2})$/))) {
    out = pill(m[1], `表現類別：${TOPIC[m[1].toUpperCase()]}`) + pill(m[2], `學習階段：${STAGE[m[2]]}`) + pill(m[3], '流水號');
    msg = `小寫開頭，是學習表現：${STAGE[m[2]]}的${TOPIC[m[1].toUpperCase()]}表現第 ${m[3]} 條。注意 ${m[2]} 是學習階段，不是年級。`;
    if (m[1] === 'r' && ['IV', 'V'].includes(m[2])) msg += ' 但 r 只用在國小，請再確認。';
  } else if (/^[A-Za-z]-\S+$/.test(v)) {
    msg = '格式不太對。學習內容像 N-3-9（大寫、年級數字、流水號），學習表現像 n-II-6（小寫、羅馬數字階段、流水號）。';
  } else msg = '輸入一個代碼，例如 N-3-9 或 n-II-6。';
  $('#code-out').innerHTML = out;
  $('#code-result').textContent = msg;
}
$('#code-in').addEventListener('input', e => decode(e.target.value));
document.querySelectorAll('[data-code]').forEach(b => b.addEventListener('click', () => { $('#code-in').value = b.dataset.code; decode(b.dataset.code); }));
decode($('#code-in').value);

const TREE = [
  ['N-2-10', '二年級', '單位分數：用等分配的活動（如摺紙）認識單位分數；已等分割的格圖中說明一格是全部的「幾分之一」。', '限連續量，不處理離散量；摺紙限「摺半」。'],
  ['N-3-9', '三年級', '簡單同分母分數：以單位分數的點數為基礎，連結整數的比較、加、減；分數與結果皆不超過 2。', '只用「分數」一詞，不出現真分數、假分數，也不含帶分數（N-4-5）。'],
  ['N-4-5', '四年級', '同分母分數：引入真分數、假分數、帶分數；假分數與帶分數的變換；比較、加、減與整數倍。', '數字不要太大；帶分數整數倍不宜強迫化成假分數。'],
  ['N-4-6', '四年級', '等值分數：由操作理解等值分數；簡單異分母分數的比較、加、減；簡單分數與小數互換。', '簡單異分母指一分母為另一分母的倍數；與小數互換限分母 2、5、10、100。'],
  ['N-5-4', '五年級', '異分母分數：用約分、擴分處理等值分數並比較；用通分做異分母分數加減。', '通分不鼓勵以分母直接相乘；通分數字有範圍限制。'],
  ['N-5-5', '五年級', '分數的乘法：整數乘以分數、分數乘以分數的意義；處理「乘積一定比被乘數大」的錯誤類型。', '建立「的 1/2」和「1/2 倍」的關連。'],
  ['N-6-3', '六年級', '分數的除法：整數除以分數、分數除以分數的意義；最後理解除以一數等於乘以其倒數。', '可不處理餘數問題；餘數問題不評量。']
];
let cur = 1;
function tree() {
  $('#tree-btns').innerHTML = TREE.map((t, i) => `<button type="button" data-t="${i}" aria-pressed="${i === cur}">${t[0]}</button>`).join('');
  const W = 600, gap = (W - 60) / (TREE.length - 1);
  let s = `<path d="M30 60H${W - 30}" stroke="#9fb6bb" stroke-width="3"/>`;
  TREE.forEach((t, i) => {
    const x = 30 + i * gap, on = i === cur;
    s += `<circle cx="${x}" cy="60" r="${on ? 13 : 9}" fill="${on ? '#c76a1c' : i < cur ? '#116b70' : '#fff'}" stroke="#116b70" stroke-width="2"/>`;
    s += `<text x="${x}" y="${i % 2 ? 100 : 32}" font-size="12" text-anchor="middle" fill="#193139">${t[0]}</text><text x="${x}" y="${i % 2 ? 115 : 17}" font-size="11" text-anchor="middle" fill="#5b6b70">${t[1]}</text>`;
  });
  $('#tree').innerHTML = s;
  const t = TREE[cur];
  $('#tree-result').innerHTML = `<strong>${t[0]}（${t[1]}）</strong>　${t[2]}<br>備註提醒：${t[3]}${cur ? `<br>前一站：${TREE[cur - 1][0]}` : ''}${cur < TREE.length - 1 ? `　下一站：${TREE[cur + 1][0]}` : ''}`;
}
$('#tree-btns').addEventListener('click', e => { const b = e.target.closest('[data-t]'); if (b) { cur = Number(b.dataset.t); tree(); } });
tree();
