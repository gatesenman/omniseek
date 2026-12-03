# OmniSeek

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · **Français** · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

Une application bureau de recherche fédérée propulsée par l'IA : une requête se répand vers des centaines de sources, avec un découpage en dimensions et une synthèse LLM facultatifs.

OmniSeek (万搜) fournit une IU de bureau pour la recherche, les dimensions IA, une bibliothèque de sources, les greffons et les réglages, avec des cartes de résultats et une barre latérale de résumé IA. La version **2.3.0** est indiquée dans le README existant. Ce dépôt ne contient pas d'installeurs.

## Captures d'écran

![Accueil OmniSeek 万搜 : recherche multi-sources](docs/screenshots/01-main.png)

*Accueil OmniSeek 万搜 : recherche multi-sources*

![Assistant IA / Copilot WanSou](docs/screenshots/02-copilot.png)

*Assistant IA / Copilot WanSou*

![Santé des sources : totaux, santé par catégorie et échecs de récupération](docs/screenshots/03-source-health.png)

*Santé des sources : totaux, santé par catégorie et échecs de récupération*

![Paramètres : services de modèles, options générales et centre IA](docs/screenshots/04-settings.png)

*Paramètres : services de modèles, options générales et centre IA*

## Fonctionnalités

- IU de bureau pour la recherche, les dimensions IA, la bibliothèque de sources, les greffons et les réglages, avec des cartes de résultats et une barre latérale de résumé IA.
- Recherche fédérée à haute concurrence : plafonds globaux et par hôte, délais, flux, déduplication d'URL et classement multifactoriel.
- 234 sources intégrées (`src/sources/builtin.json`) couvrant les logiciels, le développement, les livres, les articles, les médias et l'actualité.
- Modèles facultatifs compatibles OpenAI pour les dimensions de recherche, l'expansion des requêtes et des synthèses en flux avec citations ; fonctionne comme un agrégateur pur sans clé.
- Éditeur visuel de sources avec tests en direct ; le répertoire de greffons accepte des paquets de sources JSON et des scripts JS.

## Prérequis

Node.js et npm. Le moteur de recherche tourne dans le processus principal Electron / Node.js. L'IU est du HTML/CSS/JS natif (pas de cadre front-end).

## Installation

Les sources sont à la racine du dépôt (le code du moteur est dans `src/`). Ce dépôt ne contient pas d'installeurs.

```bash
npm install
npm start
npm test
```

## Pile technique

- Electron 33
- Node.js
- HTML/CSS/JS

## Documentation

- [Journal des modifications](CHANGELOG.md)

## Contribution

Les issues et les pull requests sont les bienvenues. Voir [CONTRIBUTING.md](CONTRIBUTING.md). Si [SECURITY.md](SECURITY.md) existe, signalez les problèmes de sécurité en privé selon ce document, et respectez [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) lorsque vous participez.

## Licence

Ce dépôt n'inclut pas de fichier LICENSE ; la licence n'est donc pas spécifiée.
