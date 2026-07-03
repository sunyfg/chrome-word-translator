async function fetchPhonetic(word) {
  const url = `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(
    word,
  )}`;

  const response = await fetch(url);

  if (!response.ok) {
    return '';
  }

  const data = await response.json();

  if (!Array.isArray(data) || !data.length) {
    return '';
  }

  const entry = data[0];

  // 优先取 phonetic 字段
  if (entry.phonetic) {
    return entry.phonetic;
  }

  // 其次从 phonetics 数组里找
  if (Array.isArray(entry.phonetics)) {
    const item = entry.phonetics.find((p) => p.text);

    if (item && item.text) {
      return item.text;
    }
  }

  return '';
}
