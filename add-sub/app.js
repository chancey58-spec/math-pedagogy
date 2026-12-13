// 第 4 週：加減應用題語意結構分類
const cases = [
  { q: '樹上有 8 隻鳥，又飛來 5 隻，現在有幾隻？', type: '添加', unknown: '結果量', eq: '8 + 5 = □', note: '最容易的題型：情境的動作順序和算式順序一致。' },
  { q: '樹上有 8 隻鳥，又飛來一些，現在有 13 隻。飛來幾隻？', type: '添加', unknown: '改變量', eq: '8 + □ = 13，用 13 − 8 求解', note: '情境是「飛來」，算式卻要用減法求解，學生要能接受加減互逆。' },
  { q: '樹上原本有一些鳥，飛走 5 隻後剩下 8 隻。原來有幾隻？', type: '拿走', unknown: '起始量', eq: '□ − 5 = 8，用 8 + 5 求解', note: '起始量未知通常最難：學生必須倒回去想「飛走前」。' },
  { q: '盤子裡有 13 顆草莓，吃掉 5 顆，還剩幾顆？', type: '拿走', unknown: '結果量', eq: '13 − 5 = □', note: '動作順序和算式順序一致，屬於入門題型。' },
  { q: '班上有男生 14 人、女生 12 人，全班有幾人？', type: '合併', unknown: '整體', eq: '14 + 12 = □', note: '沒有動作、沒有時間先後，兩部分同時存在。課綱以這種併加型情境說明加法交換律。' },
  { q: '全班有 26 人，其中男生 14 人。女生有幾人？', type: '合併', unknown: '部分', eq: '14 + □ = 26，用 26 − 14 求解', note: '題目沒有「拿走」的動作，但要用減法求部分。' },
  { q: '哥哥有 15 張卡片，弟弟有 9 張。哥哥比弟弟多幾張？', type: '比較', unknown: '差量', eq: '15 − 9 = □', note: '兩個量都在，問差多少。學生要理解「多幾張」是一對一配對後剩下的部分。' },
  { q: '小明有 15 張卡片，比小華多 6 張。小華有幾張？', type: '比較', unknown: '較小量', eq: '□ + 6 = 15，用 15 − 6 求解', note: '關鍵字陷阱：題目有「多」，答案卻要用減法。畫線段圖最能看出誰比較長。' }
];
const types = ['添加', '拿走', '合併', '比較'];
const box = document.querySelector('#sorter');
const score = document.querySelector('#sort-score');
const done = new Map();
box.innerHTML = cases.map((c, i) => `<div class="case"><p><strong>第 ${i + 1} 題</strong>　${c.q}</p><div class="choice" role="group" aria-label="第 ${i + 1} 題的語意類型">${types.map(t => `<button type="button" data-i="${i}" data-t="${t}" aria-pressed="false">${t}型</button>`).join('')}</div><p class="fb" id="fb-${i}" aria-live="polite"></p></div>`).join('');
box.addEventListener('click', e => {
  const b = e.target.closest('button[data-t]');
  if (!b) return;
  const i = Number(b.dataset.i), c = cases[i], ok = b.dataset.t === c.type;
  box.querySelectorAll(`button[data-i="${i}"]`).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
  const fb = document.querySelector(`#fb-${i}`);
  fb.className = 'fb ' + (ok ? 'ok' : 'no');
  fb.innerHTML = ok
    ? `✔ ${c.type}型，未知的是<strong>${c.unknown}</strong>。算式：${c.eq}。${c.note}`
    : `再想想：題目裡有沒有「動作」？動作發生前後，數量是變多還是變少？還是兩個量在互相比較？`;
  if (ok) done.set(i, true);
  score.textContent = `已正確分類 ${done.size} / ${cases.length} 題。${done.size === cases.length ? '全部完成！請比較第 1、2、3 題：同一種情境，未知數位置不同，難度也不同。' : ''}`;
});
