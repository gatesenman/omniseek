# OmniSeek

**English** · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

An AI-powered federated search desktop app: one query fans out to hundreds of sources, with optional LLM dimension-splitting and summarization.

OmniSeek (万搜) provides a desktop UI for search, AI dimensions, a source library, plugins, and settings, with result cards and an AI summary sidebar. Version **2.3.0** is stated in the existing README. This repository does not include installers.

## Screenshots

![OmniSeek 万搜 home: multi-source search](docs/screenshots/01-main.png)

*OmniSeek 万搜 home: multi-source search*

![AI assistant / WanSou Copilot](docs/screenshots/02-copilot.png)

*AI assistant / WanSou Copilot*

![Source health dashboard: totals, category health, and fetch failures](docs/screenshots/03-source-health.png)

*Source health dashboard: totals, category health, and fetch failures*

![Settings: model providers, general options, and AI routing](docs/screenshots/04-settings.png)

*Settings: model providers, general options, and AI routing*

## Features

- Desktop UI for search, AI dimensions, source library, plugins, and settings, with result cards and an AI summary sidebar.
- High-concurrency federated search: global and per-host limits, timeouts, streaming, URL deduplication, and multi-factor ranking.
- 234 built-in sources (`src/sources/builtin.json`) covering software, development, books, papers, media, and news.
- Optional OpenAI-compatible models for search dimensions, query expansion, and cited streaming summaries; works as a pure aggregator without a key.
- Visual source editor with live tests; the plugin directory accepts JSON source packs and JS scripts.

## Requirements

Node.js and npm. The search engine runs in the Electron / Node.js main process. The UI is native HTML/CSS/JS (no front-end framework).

## Installation

Source is at the repository root (engine code lives in `src/`). This repository does not include installers.

```bash
npm install
npm start
npm test
```

## Tech stack

- Electron 33
- Node.js
- HTML/CSS/JS

## Documentation

- [Changelog](CHANGELOG.md)

## Contributing

Issues and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md). Please report security issues privately as described in [SECURITY.md](SECURITY.md), and follow [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) when participating.

## Security

Please report vulnerabilities privately via [GitHub Security Advisories](https://github.com/gatesenman/omniseek/security/advisories/new). Do not open public issues for security reports. See [SECURITY.md](SECURITY.md).

## License

This project is licensed under the MIT license. See the [LICENSE](LICENSE) file for details.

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

