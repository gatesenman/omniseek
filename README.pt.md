# OmniSeek

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · **Português** · [Русский](README.ru.md)

Uma aplicação de ambiente de trabalho de pesquisa federada impulsionada por IA: uma consulta espalha-se por centenas de fontes, com divisão de dimensões e resumo por LLM opcionais.

O OmniSeek (万搜) fornece uma IU de ambiente de trabalho para pesquisa, dimensões de IA, uma biblioteca de fontes, extensões e definições, com cartões de resultados e uma barra lateral de resumo de IA. A versão **2.3.0** é indicada no README existente. Este repositório não inclui instaladores.

## Capturas de ecrã

![Início do OmniSeek 万搜: pesquisa em múltiplas fontes](docs/screenshots/01-main.png)

*Início do OmniSeek 万搜: pesquisa em múltiplas fontes*

![Assistente de IA / Copilot WanSou](docs/screenshots/02-copilot.png)

*Assistente de IA / Copilot WanSou*

![Saúde das fontes: totais, saúde por categoria e falhas de obtenção](docs/screenshots/03-source-health.png)

*Saúde das fontes: totais, saúde por categoria e falhas de obtenção*

![Definições: serviços de modelos, opções gerais e centro de IA](docs/screenshots/04-settings.png)

*Definições: serviços de modelos, opções gerais e centro de IA*

## Funcionalidades

- IU de ambiente de trabalho para pesquisa, dimensões de IA, biblioteca de fontes, extensões e definições, com cartões de resultados e uma barra lateral de resumo de IA.
- Pesquisa federada de alta concorrência: limites globais e por anfitrião, tempos esgotados, fluxo, deduplicação de URL e classificação multifactor.
- 234 fontes integradas (`src/sources/builtin.json`) que abrangem software, desenvolvimento, livros, artigos, média e notícias.
- Modelos opcionais compatíveis com OpenAI para dimensões de pesquisa, expansão de consultas e resumos em fluxo com citações; funciona como um agregador puro sem uma chave.
- Editor visual de fontes com testes em direto; o diretório de extensões aceita pacotes de fontes JSON e scripts JS.

## Requisitos

Node.js e npm. O motor de pesquisa corre no processo principal Electron / Node.js. A IU é HTML/CSS/JS nativo (sem uma estrutura de front-end).

## Instalação

O código está na raiz do repositório (o código do motor está em `src/`). Este repositório não inclui instaladores.

```bash
npm install
npm start
npm test
```

## Stack tecnológica

- Electron 33
- Node.js
- HTML/CSS/JS

## Documentação

- [Registo de alterações](CHANGELOG.md)

## Contribuir

Issues e pull requests são bem-vindos. Consulte [CONTRIBUTING.md](CONTRIBUTING.md). Se existir [SECURITY.md](SECURITY.md), reporte problemas de segurança em privado conforme esse ficheiro, e siga [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) ao participar.

## Licença

Este repositório não inclui um ficheiro LICENSE, pelo que a licença não está especificada.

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

