# Àudio propi de NHV

## Objectiu
Eliminar la dependència de la síntesi de veu del dispositiu de l'alumnat. Els MP3 es generen una sola vegada i es publiquen com a fitxers estàtics del curs. No es requerix un servidor TTS en producció.

## Flux
1. Extreure el catàleg: `node tools/audio-catalog.mjs inventory`.
2. Validar una veu valenciana amb el pilot: `node tools/audio-catalog.mjs pilot`.
3. Generar els fitxers corresponents a les frases originals, identificats per SHA-256 del text. El pilot inclou les dues frases inicials A0, un fragment A2 i un fragment C1.
4. Revisar pronunciació valenciana, omissions, velocitat i intel·ligibilitat amb una persona competent. No publicar fitxers només perquè hagen superat una comprovació tècnica. Les pràctiques llargues, les xifres, els símbols i els diàlegs requerixen una revisió específica.
5. Generar l'índex amb `node tools/audio-catalog.mjs manifest` (requereix ffprobe). Inclou només fitxers MP3 vàlids presents a `assets/audio/`.
6. Publicar els fitxers, l'índex i la informació de procedència. El navegador reproduïx primer l'MP3 si està disponible; altrament prova únicament una veu compatible del dispositiu.

## Model i veu seleccionada
- [Matxa-TTS multiaccent (projecte Aina/BSC)](https://huggingface.co/projecte-aina/matxa-tts-cat-multiaccent).
- [Demostració de les veus](https://huggingface.co/spaces/projecte-aina/matxa-alvocat-tts-ca).
- [Model v2 multiaccent](https://huggingface.co/BSC-LT/matxa-tts-v2-ca-multiaccent-graphemes).
- [API original del projecte Aina](https://github.com/projecte-aina/tts-api).

Veu seleccionada per Arya el 29/12/2026: **Gina**, amb accent `valencia` (Matxa + alVoCat del projecte Aina/BSC). Esta és la referència de veu per a tot el curs; el pilot de quatre mostres ha sigut validat per Arya el 30/12/2026. Va ser sintetitzat amb la demostració oficial Matxa + alVoCat, accent `valencia`, locutora `gina`, temperatura 0,2 i escala de duració 0,89. Els WAV originals es convertiren a MP3 mono de 64 kbit/s.

Matxa i alVoCat són models de la Language Technologies Unit del Barcelona Supercomputing Center (Projecte Aina). La fitxa del model indica ús no comercial o d'investigació i llicència de la veu necessària per a ús comercial. NHV és un projecte educatiu gratuït i no comercial; no es distribuïxen pesos. Cal comprovar els permisos i les condicions de distribució si es modifica el model d'explotació. Per a ús comercial cal obtindre autorització de les titulars dels drets o substituir els àudios.

## Generació local (lot pendent)
Amb Node.js, Python, FFmpeg i una instància **local** de l'API original Aina compatible amb el model multiaccent en execució i accés autoritzat al model, executar:
```sh
python tools/generate-audio.py --voice gina
```
El script només contacta amb 127.0.0.1; no exposa el servei a les persones usuàries ni transmet continguts a un servei públic. Per defecte genera quatre fitxers pilot; no modifica l'índex públic fins que es faça la revisió. No cal instal·lar cap veu de Windows.

Abans de generar el lot, cal comprovar que el motor local reproduïx la mateixa veu, accent i vocoder que el pilot. Després, es pot generar un nivell amb `--level A0`, o tot amb `--all`. No mesclar veus sense una decisió pedagògica explícita. Si es canvia de veu, cal regenerar els fitxers corresponents amb `--overwrite` i revisar-los de nou.

## Estat
Catàleg: 791 textos únics. 4 MP3 del pilot validats i publicats, 787 pendents de generació i revisió. Les quatre mostres es reproduïxen sense veu del sistema operatiu; la resta conserva la funcionalitat de veu compatible del navegador.
