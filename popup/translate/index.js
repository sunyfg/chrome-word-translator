// ===== Inject CSS =====
(function injectStyles() {
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = chrome.runtime.getURL('popup/translate/index.css');
  document.head.appendChild(link);
})();

// ===== Popup state =====
let translatePopup = null;

// ===== Popup display functions =====

function hideTranslatePopup() {
  if (translatePopup) {
    translatePopup.style.display = 'none';
  }
}

function showLoadingPopup(x, y, word) {
  createOrUpdatePopup(
    x,
    y,
    `
    <div class="translator-word">${escapeHtml(word)}</div>
    <div class="translator-result">翻译中...</div>
  `,
  );
}

function showTranslatePopup(x, y, word, phonetic, translation) {
  createOrUpdatePopup(
    x,
    y,
    `
    <div class="translator-word">${escapeHtml(word)}</div>
    ${phonetic ? `<div class="translator-phonetic">${escapeHtml(phonetic)}</div>` : ''}
    <div class="translator-result">${escapeHtml(translation)}</div>
  `,
  );
}

function showErrorPopup(x, y, word, message) {
  createOrUpdatePopup(
    x,
    y,
    `
    <div class="translator-word">${escapeHtml(word)}</div>
    <div class="translator-error">${escapeHtml(message)}</div>
  `,
  );
}

function createOrUpdatePopup(x, y, innerHTML) {
  if (!translatePopup) {
    translatePopup = document.createElement('div');
    translatePopup.id = 'chrome-word-translator-popup';
    document.body.appendChild(translatePopup);
  }

  translatePopup.innerHTML = `
    <div class="translator-header">
      <div class="translator-word">划词翻译</div>
      <div class="translator-close" id="chrome-word-translator-close">×</div>
    </div>
    ${innerHTML}
  `;

  translatePopup.style.left = `${x + 10}px`;
  translatePopup.style.top = `${y + 10}px`;
  translatePopup.style.display = 'block';

  const closeBtn = document.getElementById('chrome-word-translator-close');

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      hideTranslatePopup();
    });
  }
}

function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, (char) => {
    const map = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#039;',
    };

    return map[char];
  });
}
