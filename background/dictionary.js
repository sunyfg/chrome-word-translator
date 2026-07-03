function normalizePhonetic(text) {
  // 将 IPA 中的 turned r (ɹ) 替换为常规 r
  return text.replace(/ɹ/g, 'r');
}

async function fetchPhonetic(word) {
  const url = `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(
    word,
  )}`;

  const response = await fetch(url);

  if (!response.ok) {
    return { phonetic: '', audio: '' };
  }

  const data = await response.json();

  if (!Array.isArray(data) || !data.length) {
    return { phonetic: '', audio: '' };
  }

  const entry = data[0];

  let phonetic = '';

  if (entry.phonetic) {
    phonetic = normalizePhonetic(entry.phonetic);
  } else if (Array.isArray(entry.phonetics)) {
    const item = entry.phonetics.find((p) => p.text);

    if (item && item.text) {
      phonetic = normalizePhonetic(item.text);
    }
  }

  // 获取音频地址（取第一个有 audio 的条目）
  let audio = '';

  if (Array.isArray(entry.phonetics)) {
    const item = entry.phonetics.find((p) => p.audio);

    if (item && item.audio) {
      audio = item.audio;
    }
  }

  return { phonetic, audio };
}
