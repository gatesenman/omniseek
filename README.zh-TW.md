# 萬搜 OmniSeek

[English](README.md) · [简体中文](README.zh-CN.md) · **繁體中文** · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

AI 驅動的多平臺聯合搜尋桌面工具：一次查詢分發到數百個來源，可選大模型拆維與摘要。

萬搜 OmniSeek 提供搜尋、AI 維度、來源庫、插件與設定的桌面介面，以及結果卡片和 AI 摘要側欄。現有說明中的版本爲 **2.3.0**。本倉庫不包含安裝包。

## 介面截圖

![OmniSeek 萬搜首頁：多來源搜尋](docs/screenshots/01-main.png)

*OmniSeek 萬搜首頁：多來源搜尋*

![AI 助手 / 萬搜 Copilot](docs/screenshots/02-copilot.png)

*AI 助手 / 萬搜 Copilot*

![來源健康：來源總數、分類健康與失效/錯誤](docs/screenshots/03-source-health.png)

*來源健康：來源總數、分類健康與失效/錯誤*

![設定：模型服務、常規選項與 AI 中心](docs/screenshots/04-settings.png)

*設定：模型服務、常規選項與 AI 中心*

## 功能特色

- 桌面介面涵蓋搜尋、AI 維度、來源庫、插件與設定，並有結果卡片和 AI 摘要側欄。
- 高並行聯合搜尋：全局與按主機限制、超時、流式輸出、URL 去重和多因子排序。
- 內建 234 個來源（`src/sources/builtin.json`），覆蓋軟體、開發、書籍、論文、媒體與新聞。
- 可選 OpenAI 相容模型用於搜尋維度、查詢擴充和帶引用的流式摘要；沒有密鑰時也可作爲純聚合搜尋使用。
- 可視化來源編輯器並支持即時測試；插件目錄可放入 JSON 來源包和 JS 腳本。

## 執行環境

需要 Node.js 與 npm。搜尋引擎運行在 Electron / Node.js 主處理程序。介面爲原生 HTML/CSS/JS（無前端框架）。

## 安裝

源碼在倉庫根目錄（引擎程式碼在 `src/`）。本倉庫不包含安裝包。

```bash
npm install
npm start
npm test
```

## 技術棧

- Electron 33
- Node.js
- HTML/CSS/JS

## 相關文件

- [更新日誌](CHANGELOG.md)

## 貢獻

歡迎透過 Issue 和 Pull Request 參與，詳見 [CONTRIBUTING.md](CONTRIBUTING.md)。安全問題請按 [SECURITY.md](SECURITY.md) 私下回報。參與時請遵守 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。

## 安全性

請透過 [GitHub Security Advisories](https://github.com/gatesenman/omniseek/security/advisories/new) 私下回報安全漏洞，不要在公開 Issue 中回報。詳見 [SECURITY.md](SECURITY.md)。

## 授權條款

本專案使用 MIT 授權條款。詳見 [LICENSE](LICENSE) 檔案。

## 版本检查与更新

- **当前版本**：见本仓库 `package.json` / `VERSION` / 应用关于对话框中的版本号。
- **检查最新版**：打开 [GitHub Releases](https://github.com/gatesenman/omniseek/releases/latest)，或在桌面应用中使用 **帮助 → 检查更新…**（若提供）。
- **在线更新**：桌面安装版可从关于/帮助入口下载最新 Release 安装包并打开安装；库与 CLI 请使用对应包管理器或 `git pull` 后按文档重新安装。
- **命令行检查（可选）**：

```bash
curl -s https://api.github.com/repos/gatesenman/omniseek/releases/latest | python3 -c "import sys,json; d=json.load(sys.stdin); print(d.get('tag_name'), d.get('html_url'))"
```

## 版权说明

Copyright © 2026 gaosichun540（ken · https://x.com/gaosichun540）

