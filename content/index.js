let lastSelectedText = '';

document.addEventListener('mouseup', async (event) => {
  setTimeout(async () => {
    const selectedText = window.getSelection().toString().trim();

    if (!selectedText) {
      hideTranslatePopup();
      return;
    }

    // 检查是否启用翻译
    const { config } = await chrome.storage.local.get('config');

    if (config?.enabled === false) {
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
        response.audio || '',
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
  // Must contain at least one English letter; allow digits and common punctuation
  return /^(?=.*[A-Za-z])[A-Za-z0-9'.,:;!?/@#&()\s-]+$/.test(text);
}
