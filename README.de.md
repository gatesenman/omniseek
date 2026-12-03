# OmniSeek

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · **Deutsch** · [Português](README.pt.md) · [Русский](README.ru.md)

Eine KI-gestützte föderierte Such-Desktop-App: eine Abfrage verzweigt sich zu Hunderten von Quellen, mit optionaler LLM-Dimensionsaufteilung und -Zusammenfassung.

OmniSeek (万搜) stellt eine Desktop-Oberfläche für Suche, KI-Dimensionen, eine Quellenbibliothek, Erweiterungen und Einstellungen bereit, mit Ergebniskarten und einer KI-Zusammenfassungsseitenleiste. Version **2.3.0** wird im vorhandenen README genannt. Dieses Repository enthält keine Installer.

## Screenshots

![OmniSeek 万搜-Startseite: Suche über mehrere Quellen](docs/screenshots/01-main.png)

*OmniSeek 万搜-Startseite: Suche über mehrere Quellen*

![KI-Assistent / WanSou Copilot](docs/screenshots/02-copilot.png)

*KI-Assistent / WanSou Copilot*

![Quellen-Gesundheit: Gesamtzahlen, Gesundheit nach Kategorie und Abruffehler](docs/screenshots/03-source-health.png)

*Quellen-Gesundheit: Gesamtzahlen, Gesundheit nach Kategorie und Abruffehler*

![Einstellungen: Modellanbieter, allgemeine Optionen und KI-Zentrale](docs/screenshots/04-settings.png)

*Einstellungen: Modellanbieter, allgemeine Optionen und KI-Zentrale*

## Funktionen

- Desktop-Oberfläche für Suche, KI-Dimensionen, Quellenbibliothek, Erweiterungen und Einstellungen, mit Ergebniskarten und einer KI-Zusammenfassungsseitenleiste.
- Föderierte Suche mit hoher Nebenläufigkeit: globale und hostbezogene Grenzen, Zeitüberschreitungen, Streaming, URL-Deduplizierung und Mehrfaktor-Rangfolge.
- 234 eingebaute Quellen (`src/sources/builtin.json`) zu Software, Entwicklung, Büchern, Aufsätzen, Medien und Nachrichten.
- Optionale OpenAI-kompatible Modelle für Suchdimensionen, Abfrageerweiterung und zitierte Stromzusammenfassungen; arbeitet ohne Schlüssel als reiner Aggregator.
- Visueller Quellen-Editor mit Live-Tests; das Erweiterungsverzeichnis nimmt JSON-Quellenpakete und JS-Skripte entgegen.

## Voraussetzungen

Node.js und npm. Die Suchmaschine läuft im Electron- / Node.js-Hauptprozess. Die Oberfläche ist natives HTML/CSS/JS (kein Frontend-Rahmen).

## Installation

Der Quellcode liegt im Wurzelverzeichnis des Repositories (der Maschinen-Code liegt in `src/`). Dieses Repository enthält keine Installer.

```bash
npm install
npm start
npm test
```

## Technik

- Electron 33
- Node.js
- HTML/CSS/JS

## Dokumentation

- [Änderungsprotokoll](CHANGELOG.md)

## Mitwirken

Issues und Pull Requests sind willkommen. Siehe [CONTRIBUTING.md](CONTRIBUTING.md). Falls [SECURITY.md](SECURITY.md) vorhanden ist, melden Sie Sicherheitsprobleme vertraulich gemäß dieser Datei, und halten Sie sich beim Mitwirken an [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## Lizenz

Dieses Repository enthält keine LICENSE-Datei; die Lizenz ist daher nicht angegeben.
