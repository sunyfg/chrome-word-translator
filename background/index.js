importScripts('translate.js', 'dictionary.js');

chrome.runtime.onInstalled.addListener(() => {
  console.log('英文单词划词翻译插件已安装');
});

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === 'TRANSLATE_WORD') {
    handleTranslateAndPhonetic(message.word)
      .then((result) => {
        sendResponse({
          success: true,
          ...result,
        });
      })
      .catch((error) => {
        sendResponse({
          success: false,
          error: error.message,
        });
      });

    return true;
  }
});

async function handleTranslateAndPhonetic(word) {
  const translation = await handleTranslate(word);

  // 只有单个单词才查询音标和音频
  const isSingleWord = !/\s/.test(word);
  const { phonetic, audio } = isSingleWord
    ? await fetchPhonetic(word)
    : { phonetic: '', audio: '' };

  return { translation, phonetic, audio };
}
