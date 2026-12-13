// 各週學習單共用：下載作答文字檔、列印。標題與檔名寫在 form 的 data-title、data-file。
const form = document.querySelector('#worksheet');
document.querySelector('#download').addEventListener('click', () => {
  const entries = [...new FormData(form).entries()];
  const content = form.dataset.title + '\n\n' + entries.map(([label, value]) => `${label}\n${value || '（未填）'}`).join('\n\n');
  const url = URL.createObjectURL(new Blob(['﻿' + content], { type: 'text/plain;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = form.dataset.file + '_作答.txt';
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  document.querySelector('#save-status').textContent = '已觸發文字檔下載，請確認瀏覽器的下載清單。';
});
document.querySelector('#print').addEventListener('click', () => {
  document.querySelectorAll('textarea').forEach(field => {
    field.style.height = 'auto';
    field.style.height = `${Math.max(100, field.scrollHeight + 8)}px`;
  });
  window.print();
});
