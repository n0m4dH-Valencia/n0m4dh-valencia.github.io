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


La síntesi de veu és opcional: necessita una veu compatible en valencià o català al navegador. No es grava la veu de l’alumnat.

Si el navegador encara no ha carregat les veus, l’aplicació actualitza la disponibilitat automàticament quan rep l’esdeveniment de canvi de veus. Si no hi ha una veu compatible, cal instal·lar o activar una veu en valencià o català al sistema i tornar a obrir el navegador. No s’utilitza una veu en castellà com a substitució.

## Àudio propi (en preparació)

El reproductor preferix els MP3 estàtics indicats en `assets/audio-manifest.js`. El catàleg i els scripts de generació estan en `tools/`. Consulta [el flux d’àudio](docs/audio.md): Gina està validada i quatre mostres estan publicades. La resta del catàleg està pendent de generació i revisió.
