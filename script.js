'use strict';
document.getElementById('year').textContent = new Date().getFullYear();
document.getElementById('copy-email').addEventListener('click', async () => {
  const status = document.getElementById('copy-status');
  try { await navigator.clipboard.writeText('yadukrishnapb1@gmail.com'); status.textContent = 'Copied!'; }
  catch { const range = document.createRange(); range.selectNodeContents(document.getElementById('email')); const selection = window.getSelection(); selection.removeAllRanges(); selection.addRange(range); status.textContent = 'Email selected — copy to clipboard'; }
});
