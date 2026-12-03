# OmniSeek

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · **Español** · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

Una aplicación de escritorio de búsqueda federada impulsada por IA: una consulta se reparte a cientos de fuentes, con división de dimensiones y resumen por LLM opcionales.

OmniSeek (万搜) ofrece una IU de escritorio para búsqueda, dimensiones de IA, una biblioteca de fuentes, complementos y ajustes, con tarjetas de resultados y una barra lateral de resumen de IA. La versión **2.3.0** se indica en el README existente. Este repositorio no incluye instaladores.

## Capturas de pantalla

![Inicio de OmniSeek 万搜: búsqueda en múltiples fuentes](docs/screenshots/01-main.png)

*Inicio de OmniSeek 万搜: búsqueda en múltiples fuentes*

![Asistente de IA / Copilot de WanSou](docs/screenshots/02-copilot.png)

*Asistente de IA / Copilot de WanSou*

![Salud de las fuentes: totales, salud por categoría y fallos de obtención](docs/screenshots/03-source-health.png)

*Salud de las fuentes: totales, salud por categoría y fallos de obtención*

![Ajustes: proveedores de modelos, opciones generales y centro de IA](docs/screenshots/04-settings.png)

*Ajustes: proveedores de modelos, opciones generales y centro de IA*

## Funciones

- IU de escritorio para búsqueda, dimensiones de IA, biblioteca de fuentes, complementos y ajustes, con tarjetas de resultados y una barra lateral de resumen de IA.
- Búsqueda federada de alta concurrencia: límites globales y por anfitrión, agotamientos de tiempo, flujo, deduplicación de URL y clasificación multifactor.
- 234 fuentes integradas (`src/sources/builtin.json`) que cubren software, desarrollo, libros, artículos, medios y noticias.
- Modelos opcionales compatibles con OpenAI para dimensiones de búsqueda, expansión de consultas y resúmenes en flujo con citas; funciona como un agregador puro sin una clave.
- Editor visual de fuentes con pruebas en vivo; el directorio de complementos acepta paquetes de fuentes JSON y scripts JS.

## Requisitos

Node.js y npm. El motor de búsqueda corre en el proceso principal de Electron / Node.js. La IU es HTML/CSS/JS nativo (sin un marco de front-end).

## Instalación

El código está en la raíz del repositorio (el motor vive en `src/`). Este repositorio no incluye instaladores.

```bash
npm install
npm start
npm test
```

## Stack tecnológico

- Electron 33
- Node.js
- HTML/CSS/JS

## Documentación

- [Registro de cambios](CHANGELOG.md)

## Contribuir

Se aceptan incidencias y solicitudes de incorporación. Consulte [CONTRIBUTING.md](CONTRIBUTING.md). Si existe [SECURITY.md](SECURITY.md), informe los problemas de seguridad en privado según ese documento, y siga [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) al participar.

## Licencia

Este repositorio no incluye un archivo LICENSE, por lo que la licencia no está especificada.
