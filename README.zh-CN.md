# 英文单词划词翻译

[English](README.md)

Chrome 扩展 — 鼠标选中英文单词后，自动显示中文翻译、音标和发音。

## 功能

- **划词翻译** — 选中网页中的英文单词或短语，立即弹出中文翻译
- **音标显示** — 选中单个单词时显示 IPA 音标
- **真人发音** — 有音频资源时显示发音按钮，点击即播
- **本地缓存** — 已翻译的结果会缓存，避免重复请求
- **智能过滤** — 纯数字、纯中文不翻译，只处理含英文字母的内容
- **深色弹窗** — 简洁的深色浮动弹窗，不遮挡阅读

## 截图展示

| 划词选中 | 翻译弹窗 | 发音 & 音标 |
|---|---|---|
| ![选中英文单词](screenshots/1.png) | ![显示翻译结果](screenshots/2.png) | ![音频发音与 IPA 音标](screenshots/3.png) |

## 接口

| 服务 | 用途 |
|---|---|
| [MyMemory](https://mymemory.translated.net/) | 翻译（`en` → `zh-CN`） |
| [FreeDictionary](https://dictionaryapi.dev/) | 音标 & 音频地址 |

## 项目结构

```
├── manifest.json                    # 扩展配置
├── background/
│   ├── index.js                     # Service Worker — 消息路由
│   ├── translate.js                 # 翻译逻辑（MyMemory API）
│   └── dictionary.js                # 音标 & 音频（FreeDictionary API）
├── popup/
│   ├── index.html                   # 工具栏弹出页 — 开关 & 清缓存
│   ├── index.js
│   └── index.css
├── content/
│   ├── index.js                     # 内容脚本 — 选中事件 & 业务入口
│   └── translate-popup/
│       ├── index.js                 # 弹窗创建、展示逻辑、音频播放
│       └── index.css                # 弹窗样式（通过 web_accessible_resources 注入）
├── assets/
│   └── icons/
│       ├── logo.svg                 # 矢量源文件
│       ├── icon{16,32,48,128,256}.png
├── scripts/
│   └── generate-icons.js            # 图标生成脚本（sharp）
└── package.json
```

## 安装

1. 打开 Chrome，进入 `chrome://extensions/`
2. 开启右上角「开发者模式」
3. 点击「加载已解压的扩展程序」
4. 选择本项目根目录

## 开发

```bash
# 安装依赖（仅图标生成需要）
npm install

# 重新生成图标（修改 assets/icons/logo.svg 后执行）
npm run icons
```
