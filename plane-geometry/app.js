// 第 12 週：勾選性質，看看哪些四邊形符合
const shapes = [
  { name: '正方形', pts: '20,20 90,20 90,90 20,90', props: ['p2', 'eq4', 'r4', 'eqo'] },
  { name: '長方形', pts: '10,30 110,30 110,85 10,85', props: ['p2', 'r4', 'eqo'] },
  { name: '菱形', pts: '60,10 105,55 60,100 15,55', props: ['p2', 'eq4', 'eqo'] },
  { name: '平行四邊形', pts: '35,25 115,25 85,85 5,85', props: ['p2', 'eqo'] },
  { name: '梯形', pts: '35,25 85,25 115,85 5,85', props: ['p1'] },
  { name: '箏形', pts: '60,10 95,40 60,105 25,40', props: [] },
  { name: '一般四邊形', pts: '20,25 100,15 110,90 30,80', props: [] }
];
const props = [
  ['p2', '兩組對邊平行'],
  ['p1', '只有一組對邊平行'],
  ['eqo', '兩組對邊分別等長'],
  ['eq4', '四邊等長'],
  ['r4', '四個角都是直角']
];
const $ = s => document.querySelector(s);
const chosen = new Set();
$('#q-props').innerHTML = props.map(([k, t]) => `<button type="button" data-p="${k}" aria-pressed="false">${t}</button>`).join('');
$('#q-shapes').innerHTML = shapes.map((s, i) => `<figure class="qshape" id="qs-${i}"><svg viewBox="0 0 120 110" width="120" role="img" aria-label="${s.name}"><polygon points="${s.pts}" fill="#e7ac48" stroke="#193139" stroke-width="2"/></svg><figcaption>${s.name}</figcaption></figure>`).join('');
function render() {
  const fit = shapes.filter(s => [...chosen].every(p => s.props.includes(p)));
  shapes.forEach((s, i) => document.querySelector(`#qs-${i}`).classList.toggle('dim', !fit.includes(s)));
  const names = [...chosen].map(k => props.find(p => p[0] === k)[1]);
  $('#q-result').innerHTML = chosen.size
    ? `符合「${names.join('」且「')}」的有：<span class="factor-list">${fit.map(s => s.name).join('、') || '沒有'}</span>。${chosen.has('p2') && chosen.size === 1 ? '<br>正方形、長方形、菱形都有兩組對邊平行，所以它們都是特殊的平行四邊形。' : ''}${chosen.has('r4') && chosen.size === 1 ? '<br>正方形也有四個直角，所以正方形是特殊的長方形。' : ''}`
    : '點選一個或多個性質，看看哪些四邊形符合。';
}
$('#q-props').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const k = b.dataset.p;
  chosen.has(k) ? chosen.delete(k) : chosen.add(k);
  b.setAttribute('aria-pressed', String(chosen.has(k)));
  render();
});
render();
