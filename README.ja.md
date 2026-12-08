# OmniSeek

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · **日本語** · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

AI 駆動の連合検索デスクトップアプリ。一つのクエリが数百のソースへ広がり、任意で LLM による次元分割と要約ができます。

OmniSeek（万搜）は、検索、AI 次元、ソースライブラリ、プラグイン、設定向けのデスクトップ UI を提供し、結果カードと AI 要約サイドバーを備えます。既存の README では版 **2.3.0** と述べられています。本リポジトリにインストーラーは含まれません。

## スクリーンショット

![OmniSeek 万搜 ホーム：マルチソース検索](docs/screenshots/01-main.png)

*OmniSeek 万搜 ホーム：マルチソース検索*

![AI アシスタント / 万搜 Copilot](docs/screenshots/02-copilot.png)

*AI アシスタント / 万搜 Copilot*

![ソース健全性：ソース総数、カテゴリ別の健全性、取得失敗/エラー](docs/screenshots/03-source-health.png)

*ソース健全性：ソース総数、カテゴリ別の健全性、取得失敗/エラー*

![設定：モデルサービス、一般オプション、AI センター](docs/screenshots/04-settings.png)

*設定：モデルサービス、一般オプション、AI センター*

## 機能

- 検索、AI 次元、ソースライブラリ、プラグイン、設定向けのデスクトップ UI。結果カードと AI 要約サイドバー付き。
- 高並行の連合検索：全体とホストごとの上限、タイムアウト、ストリーミング、URL の重複除去、複数因子の順位付け。
- 234 の組み込みソース（`src/sources/builtin.json`）。ソフトウェア、開発、書籍、論文、メディア、ニュースをカバーします。
- 検索の次元、クエリ拡張、引用付きストリーミング要約向けの任意の OpenAI 互換モデル。キーなしでも純粋な集約器として動きます。
- ライブテスト付きの視覚ソース編集器。プラグインディレクトリは JSON ソースパックと JS スクリプトを受け付けます。

## 動作環境

Node.js と npm。検索エンジンは Electron / Node.js のメインプロセスで動きます。UI はネイティブの HTML/CSS/JS で、フロントエンド枠組みはありません。

## インストール

ソースはリポジトリのルートにあります（エンジンのコードは `src/`）。本リポジトリにインストーラーは含まれません。

```bash
npm install
npm start
npm test
```

## 技術スタック

- Electron 33
- Node.js
- HTML/CSS/JS

## 関連ドキュメント

- [変更履歴](CHANGELOG.md)

## 貢献

Issue とプルリクエストを歓迎します。詳細は [CONTRIBUTING.md](CONTRIBUTING.md) を参照してください。 [SECURITY.md](SECURITY.md) がある場合は、その手順に従ってセキュリティ問題を非公開で報告し、参加時は [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) を守ってください。

## ライセンス

このリポジトリには LICENSE ファイルがなく、ライセンスは未指定です。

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

