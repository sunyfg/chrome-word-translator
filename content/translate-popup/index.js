// ===== Inject CSS =====
(function injectStyles() {
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = chrome.runtime.getURL('content/translate-popup/index.css');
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

function showTranslatePopup(x, y, word, phonetic, audio, translation) {
  const speakerSvg = `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M19.07 4.93a10 10 0 010 14.14M15.54 8.46a5 5 0 010 7.07"/></svg>`;

  createOrUpdatePopup(
    x,
    y,
    `
    <div class="translator-word-row">
      <span class="translator-word">${escapeHtml(word)}</span>
      ${audio ? `<button class="translator-audio-btn" data-audio="${escapeHtml(audio)}">${speakerSvg}</button>` : ''}
    </div>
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

    // 事件委托：点击发音按钮播放音频
    translatePopup.addEventListener('click', (e) => {
      const btn = e.target.closest('.translator-audio-btn');

      if (btn) {
        const audioUrl = btn.dataset.audio;
        if (audioUrl) {
          new Audio(audioUrl).play().catch(() => {});
        }
      }
    });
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
