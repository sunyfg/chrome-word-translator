# 英文单词划词翻译

Chrome 扩展 — 鼠标选中英文单词后，自动显示中文翻译。

## 功能

- 选中网页中的英文单词或短语，立即弹出中文翻译
- 已翻译的结果会缓存，避免重复请求
- 简洁的深色浮动弹窗，不遮挡阅读

## 安装

1. 打开 Chrome，进入 `chrome://extensions/`
2. 开启右上角「开发者模式」
3. 点击「加载已解压的扩展程序」
4. 选择本项目根目录

## 翻译接口

使用 [MyMemory API](https://mymemory.translated.net/)（免费，无需 API Key），语言方向：`en → zh-CN`。

## 项目结构

```
├── manifest.json              # 扩展配置
├── background/
│   └── index.js               # Service Worker — 翻译请求中转 & 缓存
├── content/
│   └── index.js               # 内容脚本 — 监听划词 & 弹窗展示
├── popup/                     # 预留 — 将来扩展弹出页
├── assets/
│   └── icons/
│       ├── logo.svg           # 矢量源文件
│       ├── icon{16,32,48,128,256}.png
├── scripts/
│   └── generate-icons.js      # 图标生成脚本
└── package.json
```

## 开发

```bash
# 安装依赖（仅图标生成需要）
npm install

# 重新生成图标（修改 icons/logo.svg 后执行）
npm run icons
```
