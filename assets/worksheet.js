// 各週學習單共用：自動暫存、清除、下載作答文字檔、列印。
// 標題與檔名寫在 form 的 data-title、data-file。
// 作答只存在這台裝置的瀏覽器（localStorage），不會上傳到任何地方。
const form = document.querySelector('#worksheet');
const status = document.querySelector('#save-status');
const storageKey = 'worksheet:' + location.pathname;
const fields = [...form.querySelectorAll('input, textarea, select')].filter(f => f.name || f.id);
const keyOf = f => f.id || f.name;

function setStatus(text) {
  if (status) status.textContent = text;
}

function readSaved() {
  try {
    return JSON.parse(localStorage.getItem(storageKey) || 'null');
  } catch (e) {
    return null;
  }
}

function save() {
  const values = {};
  fields.forEach(f => {
    values[keyOf(f)] = (f.type === 'checkbox' || f.type === 'radio') ? f.checked : f.value;
  });
  try {
    localStorage.setItem(storageKey, JSON.stringify({ savedAt: Date.now(), values }));
    const t = new Date();
    setStatus(`已自動暫存在這台裝置（${String(t.getHours()).padStart(2, '0')}:${String(t.getMinutes()).padStart(2, '0')}）。在公用電腦作答完，請按「清除這台裝置的作答」。`);
  } catch (e) {
    setStatus('這個瀏覽器無法自動暫存（可能是無痕模式），請記得下載或列印作答。');
  }
}

// 載入時還原先前的作答
const saved = readSaved();
if (saved && saved.values) {
  fields.forEach(f => {
    const v = saved.values[keyOf(f)];
    if (v === undefined) return;
    if (f.type === 'checkbox' || f.type === 'radio') f.checked = !!v;
    else f.value = v;
  });
  const t = new Date(saved.savedAt);
  setStatus(`已還原你上次在這台裝置的作答（${t.getMonth() + 1}/${t.getDate()} ${String(t.getHours()).padStart(2, '0')}:${String(t.getMinutes()).padStart(2, '0')}）。`);
}

let timer;
form.addEventListener('input', () => {
  clearTimeout(timer);
  timer = setTimeout(save, 600);
});
form.addEventListener('change', save);

// 清除按鈕：按兩次才清除，避免誤觸
const clearBtn = document.createElement('button');
clearBtn.type = 'button';
clearBtn.id = 'clear';
clearBtn.textContent = '清除這台裝置的作答';
document.querySelector('#print').after(clearBtn);
let armed = false;
let armTimer;
clearBtn.addEventListener('click', () => {
  if (!armed) {
    armed = true;
    clearBtn.textContent = '再按一次確認清除';
    armTimer = setTimeout(() => { armed = false; clearBtn.textContent = '清除這台裝置的作答'; }, 4000);
    return;
  }
  clearTimeout(armTimer);
  clearTimeout(timer);
  armed = false;
  clearBtn.textContent = '清除這台裝置的作答';
  form.reset();
  try { localStorage.removeItem(storageKey); } catch (e) { /* 無法存取時略過 */ }
  setStatus('已清除這台裝置上的作答。');
});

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
  setStatus('已觸發文字檔下載，請確認瀏覽器的下載清單。');
});

document.querySelector('#print').addEventListener('click', () => {
  document.querySelectorAll('textarea').forEach(field => {
    field.style.height = 'auto';
    field.style.height = `${Math.max(100, field.scrollHeight + 8)}px`;
  });
  window.print();
});
