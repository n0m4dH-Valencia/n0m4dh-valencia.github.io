# n0m4dH Valencià · NHV

Curs de valencià de 0 a C1 orientat a l'activació de la comprensió receptiva i al desenvolupament de l'expressió oral i escrita.

**Estat:** programa curricular validat; itinerari complet A0–C1 disponible (64 mòduls, 260 unitats i 520 exercicis autocorregibles).

- [Programa curricular](docs/programa-curricular.md)
- [Web del curs](https://n0m4dh-valencia.github.io/)

Microunitats de 5–10 minuts, un concepte per unitat, pràctica i feedback immediat. Itinerari propi inspirat en el MCER; no és una titulació oficial.

## Arquitectura

- `index.html`: shell de navegació.
- `assets/curriculum.js`: catàleg dels 64 mòduls.
- `assets/lessons-a0.js`: 20 microunitats A0 amb exemples, 40 exercicis autocorregibles i pràctica individual.
- `assets/lessons-a1.js`: 48 microunitats A1, 96 exercicis autocorregibles i pràctica individual.
- `assets/lessons-a2.js`: 48 microunitats A2, 96 exercicis autocorregibles i pràctica comunicativa.
- `assets/lessons-b1.js`: 48 microunitats B1, 96 exercicis autocorregibles i pràctica comunicativa.
- `assets/lessons-b2.js`: 48 microunitats B2, 96 exercicis autocorregibles i pràctica comunicativa.
- `assets/lessons-c1.js`: 48 microunitats C1, 96 exercicis autocorregibles i pràctica comunicativa.
- `assets/app.js`: navegació, correcció, autoavaluació i progrés local.
- `assets/style.css`: identitat visual, disseny adaptable i accessibilitat.

Desplegament: GitHub Pages des de `main`, arrel del repositori.


## Àudio propi

El reproductor usa exclusivament els MP3 estàtics indicats en `assets/audio-manifest.js`, amb Gina (Matxa + alVoCat, accent valencià). Si falta una gravació, mostra «Àudio pendent». No necessita veus instal·lades al dispositiu i no grava la veu de l’alumnat.

A0: 64 de 64 textos amb àudio validat. A1: 146 de 146 textos amb àudio validat. A2: 146 de 146 textos amb àudio validat. B1: 146 de 146 textos amb àudio validat. B2: 146 de 146 textos amb àudio validat. C1: 146 de 146 textos amb àudio, dels quals 145 estan en revisió de pronunciació. Consulta [el flux d’àudio](docs/audio.md) per a la generació i la validació.
