# Chrome Word Translator

A Chrome extension that displays Chinese translation when you select English words on any webpage.

## Features

- Select English words or phrases on any webpage — translation popup appears instantly
- Cached translations to avoid redundant API requests
- Clean dark-themed popup, minimal visual distraction

## Installation

1. Open Chrome and go to `chrome://extensions/`
2. Enable **Developer mode** (top-right corner)
3. Click **Load unpacked**
4. Select the project root directory

## API

Powered by [MyMemory API](https://mymemory.translated.net/) (free, no API key required), translating from `en` to `zh-CN`.

## Project Structure

```
├── manifest.json         # Extension config
├── background.js         # Service Worker — proxy translation requests & cache
├── content.js            # Content script — listen to text selection & show popup
├── icons/                # Extension icons
│   ├── logo.svg          # Vector source
│   ├── icon{16,32,48,128,256}.png
├── scripts/
│   └── generate-icons.js # Icon generation script
└── package.json
```

## Development

```bash
# Install dependencies (only needed for icon generation)
npm install

# Regenerate icons (after editing icons/logo.svg)
npm run icons
```
