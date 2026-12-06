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
