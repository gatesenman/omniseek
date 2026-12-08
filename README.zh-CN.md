# 万搜 OmniSeek

[English](README.md) · **简体中文** · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

AI 驱动的多平台联合搜索桌面工具：一次查询分发到数百个来源，可选大模型拆维与摘要。

万搜 OmniSeek 提供搜索、AI 维度、来源库、插件与设置的桌面界面，以及结果卡片和 AI 摘要侧栏。现有说明中的版本为 **2.3.0**。本仓库不包含安装包。

## 界面截图

![OmniSeek 万搜首页：多来源搜索](docs/screenshots/01-main.png)

*OmniSeek 万搜首页：多来源搜索*

![AI 助手 / 万搜 Copilot](docs/screenshots/02-copilot.png)

*AI 助手 / 万搜 Copilot*

![来源健康：来源总数、分类健康与失效/错误](docs/screenshots/03-source-health.png)

*来源健康：来源总数、分类健康与失效/错误*

![设置：模型服务、常规选项与 AI 中心](docs/screenshots/04-settings.png)

*设置：模型服务、常规选项与 AI 中心*

## 功能特性

- 桌面界面涵盖搜索、AI 维度、来源库、插件与设置，并有结果卡片和 AI 摘要侧栏。
- 高并发联合搜索：全局与按主机限制、超时、流式输出、URL 去重和多因子排序。
- 内置 234 个来源（`src/sources/builtin.json`），覆盖软件、开发、书籍、论文、媒体与新闻。
- 可选 OpenAI 兼容模型用于搜索维度、查询扩展和带引用的流式摘要；没有密钥时也可作为纯聚合搜索使用。
- 可视化来源编辑器并支持即时测试；插件目录可放入 JSON 来源包和 JS 脚本。

## 运行环境

需要 Node.js 与 npm。搜索引擎运行在 Electron / Node.js 主进程。界面为原生 HTML/CSS/JS（无前端框架）。

## 安装

源码在仓库根目录（引擎代码在 `src/`）。本仓库不包含安装包。

```bash
npm install
npm start
npm test
```

## 技术栈

- Electron 33
- Node.js
- HTML/CSS/JS

## 相关文档

- [更新日志](CHANGELOG.md)

## 贡献

欢迎通过 Issue 和 Pull Request 参与，详见 [CONTRIBUTING.md](CONTRIBUTING.md)。安全问题请按 [SECURITY.md](SECURITY.md) 私下报告。参与时请遵守 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。

## 安全

请通过 [GitHub Security Advisories](https://github.com/gatesenman/omniseek/security/advisories/new) 私下报告安全漏洞，不要在公开 Issue 中报告。详见 [SECURITY.md](SECURITY.md)。

## 许可证

本项目使用 MIT 许可证。详见 [LICENSE](LICENSE) 文件。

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

