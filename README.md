# Chrome Word Translator

[中文文档](README.zh-CN.md)

A Chrome extension that displays Chinese translation, phonetic transcription, and audio pronunciation when you select English words on any webpage.

## Features

- **Translation** — select English words or phrases, translation popup appears instantly
- **Phonetic** — IPA transcription shown for single words
- **Audio** — speaker button to hear pronunciation (when available)
- **Cache** — translated results are cached locally to avoid redundant API requests
- **Smart filtering** — only translates text containing English letters (ignores pure numbers, non-English text)
- **Lightweight** — dark-themed popup, minimal visual distraction

## Screenshots

| Word Selection | Translation Popup | Audio & Phonetic |
|---|---|---|
| ![Select an English word](screenshots/1.png) | ![Translation result displayed](screenshots/2.png) | ![Audio pronunciation & IPA](screenshots/3.png) |

## APIs

| Service | Usage |
|---|---|
| [MyMemory](https://mymemory.translated.net/) | Translation (`en` → `zh-CN`) |
| [FreeDictionary](https://dictionaryapi.dev/) | Phonetic transcription & audio URL |

## Project Structure

```
├── manifest.json                    # Extension config
├── background/
│   ├── index.js                     # Service Worker — message router
│   ├── translate.js                 # Translation logic with MyMemory API
│   └── dictionary.js                # Phonetic & audio from FreeDictionary API
├── popup/
│   ├── index.html                   # Browser action popup — toggle & clear cache
│   ├── index.js
│   └── index.css
├── content/
│   ├── index.js                     # Content script — text selection & event binding
│   └── translate-popup/
│       ├── index.js                 # Popup creation, display logic, audio playback
│       └── index.css                # Popup styles (injected via web_accessible_resources)
├── assets/
│   └── icons/
│       ├── logo.svg                 # Vector source
│       ├── icon{16,32,48,128,256}.png
├── scripts/
│   └── generate-icons.js            # Icon generation script (sharp)
└── package.json
```

## Installation

1. Open Chrome and go to `chrome://extensions/`
2. Enable **Developer mode** (top-right corner)
3. Click **Load unpacked**
4. Select the project root directory

## Development

```bash
# Install dependencies (only needed for icon generation)
npm install

# Regenerate icons (after editing assets/icons/logo.svg)
npm run icons
```
