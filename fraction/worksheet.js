document.querySelector('#download').addEventListener('click', () => {
  const entries = [...new FormData(document.querySelector('#worksheet')).entries()];
  const content = '分數概念判讀與提問單\n\n' + entries.map(([label, value]) => `${label}\n${value || '（未填）'}`).join('\n\n');
  const url = URL.createObjectURL(new Blob(['﻿' + content], { type: 'text/plain;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = '分數概念操作單_作答.txt';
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
