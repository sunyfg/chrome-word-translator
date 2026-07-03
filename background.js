chrome.runtime.onInstalled.addListener(() => {
  console.log('英文单词划词翻译插件已安装');
});

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === 'TRANSLATE_WORD') {
    translateWord(message.word)
      .then((translation) => {
        sendResponse({
          success: true,
          translation,
        });
      })
      .catch((error) => {
        console.error('翻译失败：', error);

        sendResponse({
          success: false,
          error: error.message,
        });
      });

    // 关键：异步 sendResponse 必须 return true
    return true;
  }
});

async function translateWord(word) {
  const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
    word,
  )}&langpair=en|zh-CN`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error('翻译接口请求失败');
  }

  const data = await response.json();

  const translatedText = data?.responseData?.translatedText;

  if (!translatedText) {
    throw new Error('未获取到翻译结果');
  }

  return translatedText;
}
