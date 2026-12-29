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

Veu seleccionada per Arya el 29/12/2026: **Gina**, amb accent `valencia` (Matxa + alVoCat del projecte Aina/BSC). Esta és la referència de veu per a tot el curs; la selecció no equival encara a la validació lingüística del pilot complet.

Els models Matxa indiquen restriccions d'ús comercial; cal verificar les condicions aplicables als models, les veus i la distribució dels resultats abans de publicar i, si canvia el model d'explotació, obtindre els permisos necessaris o substituir els àudios. A la web només es distribuiran els resultats autoritzats, no els pesos.

## Generació local opcional (pilot no executat encara)
Amb Node.js, Python, FFmpeg i una instància **local** de l'API original Aina compatible amb el model multiaccent en execució i accés autoritzat al model, executar:
```sh
python tools/generate-audio.py --voice gina
```
El script només contacta amb 127.0.0.1; no exposa el servei a les persones usuàries ni transmet continguts a un servei públic. Per defecte genera quatre fitxers pilot; no modifica l'índex públic fins que es faça la revisió. No cal instal·lar cap veu de Windows.

Després de validar els quatre àudios pilot i els permisos, es pot generar un nivell amb `--level A0`, o tot amb `--all`. No mesclar veus sense una decisió pedagògica explícita. Si es canvia de veu, cal regenerar els fitxers corresponents amb `--overwrite` i revisar-los de nou.

## Estat
Catàleg: 791 textos únics. Reproductor i índex preparats; veu Gina seleccionada; fitxers pilot pendents de generació local, revisió i publicació. L'àudio actual continua disponible només si el navegador té una veu compatible.
