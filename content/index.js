let translatePopup = null;
let lastSelectedText = '';

document.addEventListener('mouseup', async (event) => {
  setTimeout(async () => {
    const selectedText = window.getSelection().toString().trim();

    if (!selectedText) {
      hideTranslatePopup();
      return;
    }

    // 只处理英文单词，避免整段文字过长
    if (!isEnglishWord(selectedText)) {
      return;
    }

    // 避免重复请求同一个单词
    if (selectedText === lastSelectedText) {
      return;
    }

    lastSelectedText = selectedText;

    showLoadingPopup(event.pageX, event.pageY, selectedText);

    try {
      const response = await chrome.runtime.sendMessage({
        type: 'TRANSLATE_WORD',
        word: selectedText,
      });
      console.log('🚀 ~ TRANSLATE_WORD response:', response);

      if (!response || !response.success) {
        showErrorPopup(event.pageX, event.pageY, selectedText, '翻译失败');
        return;
      }

      showTranslatePopup(
        event.pageX,
        event.pageY,
        selectedText,
        response.phonetic || '',
        response.translation,
      );
    } catch (error) {
      console.error('翻译请求失败：', error);
      showErrorPopup(event.pageX, event.pageY, selectedText, '请求失败');
    }
  }, 100);
});

document.addEventListener('mousedown', (event) => {
  if (translatePopup && !translatePopup.contains(event.target)) {
    hideTranslatePopup();
    lastSelectedText = '';
  }
});

function isEnglishWord(text) {
  // Allow English letters, digits, spaces, and common English punctuation
  return /^[A-Za-z0-9'.,:;!?/@#&()\s-]+$/.test(text);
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

    translatePopup.style.position = 'absolute';
    translatePopup.style.zIndex = '2147483647';
    translatePopup.style.minWidth = '120px';
    translatePopup.style.maxWidth = '260px';
    translatePopup.style.padding = '10px 12px';
    translatePopup.style.borderRadius = '8px';
    translatePopup.style.background = '#1f1f1f';
    translatePopup.style.color = '#ffffff';
    translatePopup.style.fontSize = '14px';
    translatePopup.style.lineHeight = '1.5';
    translatePopup.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.25)';
    translatePopup.style.fontFamily =
      '-apple-system, BlinkMacSystemFont, Segoe UI, Arial, sans-serif';

    document.body.appendChild(translatePopup);
  }

  translatePopup.innerHTML = `
  <style>
    #chrome-word-translator-popup .translator-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      margin-bottom: 4px;
    }

    #chrome-word-translator-popup .translator-word {
      font-size: 13px;
      color: #bfbfbf;
    }

    #chrome-word-translator-popup .translator-close {
      cursor: pointer;
      font-size: 14px;
      color: #999;
      user-select: none;
    }

    #chrome-word-translator-popup .translator-result {
      font-size: 16px;
      font-weight: 600;
      color: #ffffff;
    }

    #chrome-word-translator-popup .translator-phonetic {
      font-size: 14px;
      color: #999;
      margin-bottom: 4px;
    }

    #chrome-word-translator-popup .translator-error {
      font-size: 14px;
      color: #ff7875;
    }
  </style>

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

function hideTranslatePopup() {
  if (translatePopup) {
    translatePopup.style.display = 'none';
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
