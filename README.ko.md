# OmniSeek

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · **한국어** · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

AI 기반 연합 검색 데스크톱 앱: 하나의 질의가 수백 개 소스로 퍼지며, 선택적으로 LLM 차원 분할과 요약을 쓸 수 있습니다.

OmniSeek(万搜)는 검색, AI 차원, 소스 라이브러리, 플러그인, 설정용 데스크톱 UI를 제공하며 결과 카드와 AI 요약 사이드바가 있습니다. 기존 README는 버전 **2.3.0**이라고 명시합니다. 이 저장소에는 설치 프로그램이 포함되지 않습니다.

## 스크린샷

![OmniSeek 万搜 홈: 다중 소스 검색](docs/screenshots/01-main.png)

*OmniSeek 万搜 홈: 다중 소스 검색*

![AI 어시스턴트 / 만수 Copilot](docs/screenshots/02-copilot.png)

*AI 어시스턴트 / 만수 Copilot*

![소스 상태: 소스 총수, 분류별 상태, 가져오기 실패/오류](docs/screenshots/03-source-health.png)

*소스 상태: 소스 총수, 분류별 상태, 가져오기 실패/오류*

![설정: 모델 서비스, 일반 옵션, AI 센터](docs/screenshots/04-settings.png)

*설정: 모델 서비스, 일반 옵션, AI 센터*

## 기능

- 검색, AI 차원, 소스 라이브러리, 플러그인, 설정용 데스크톱 UI. 결과 카드와 AI 요약 사이드바가 있습니다.
- 고병행 연합 검색: 전역 및 호스트별 한도, 시간 초과, 스트리밍, URL 중복 제거, 다중 요인 순위.
- 내장 소스 234개(`src/sources/builtin.json`). 소프트웨어, 개발, 도서, 논문, 미디어, 뉴스를 다룹니다.
- 검색 차원, 질의 확장, 인용이 있는 스트리밍 요약을 위한 선택적 OpenAI 호환 모델. 키가 없어도 순수한 수집기로 동작합니다.
- 실시간 테스트가 있는 시각 소스 편집기. 플러그인 디렉터리는 JSON 소스 팩과 JS 스크립트를 받습니다.

## 요구 사항

Node.js와 npm. 검색 엔진은 Electron / Node.js 메인 프로세스에서 실행됩니다. UI는 네이티브 HTML/CSS/JS이며 프론트엔드 프레임워크는 없습니다.

## 설치

소스는 저장소 루트에 있습니다(엔진 코드는 `src/`). 이 저장소에는 설치 프로그램이 포함되지 않습니다.

```bash
npm install
npm start
npm test
```

## 기술 스택

- Electron 33
- Node.js
- HTML/CSS/JS

## 관련 문서

- [변경 기록](CHANGELOG.md)

## 기여

이슈와 풀 리퀘스트를 환영합니다. 자세한 내용은 [CONTRIBUTING.md](CONTRIBUTING.md)를 참고하세요. [SECURITY.md](SECURITY.md)가 있으면 그 안내에 따라 보안 문제를 비공개로 보고하고, 참여 시 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)를 지켜 주세요.

## 라이선스

이 저장소에는 LICENSE 파일이 없어 라이선스가 지정되지 않았습니다.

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

