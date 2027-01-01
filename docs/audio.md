# Àudio propi de NHV

## Objectiu
Eliminar la dependència de la síntesi de veu del dispositiu de l'alumnat. Els MP3 es generen una sola vegada i es publiquen com a fitxers estàtics del curs. No es requerix un servidor TTS en producció.

## Flux
1. Extreure el catàleg: `node tools/audio-catalog.mjs inventory`.
2. Validar una veu valenciana amb el pilot: `node tools/audio-catalog.mjs pilot`.
3. Generar els fitxers corresponents a les frases originals, identificats per SHA-256 del text. El pilot inclou les dues frases inicials A0, un fragment A2 i un fragment C1.
4. Revisar pronunciació valenciana, omissions, velocitat i intel·ligibilitat amb una persona competent. No donar per validats lingüísticament els fitxers que només hagen superat una comprovació tècnica. Amb autorització, es poden publicar provisionalment per a escoltar-los en les unitats, indicant que la pronunciació està en revisió. Les pràctiques llargues, les xifres, els símbols i els diàlegs requerixen una revisió específica.
5. Generar l'índex amb `node tools/audio-catalog.mjs manifest` (requereix ffprobe). Inclou només fitxers MP3 vàlids presents a `assets/audio/`.
6. Publicar els fitxers, l'índex i la informació de procedència. El navegador reproduïx exclusivament els MP3 del curs. Si no n'hi ha, mostra «Àudio pendent»; no usa les veus del dispositiu.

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
Catàleg: 791 textos únics. 791 MP3 publicats: 646 validats lingüísticament, 145 en revisió de pronunciació i 0 pendents de generació. Arya ha validat el lot A0 el 01/01/2027: tots els 64 textos d’A0 tenen àudio validat, i es mantenen els dos fragments pilot A2 i C1. Lot recuperat de l’artefacte nhv-gina-A0-review (execució 53137639476, artefacte 18400493216); els 62 MP3 s’han descodificat íntegrament amb FFmpeg i els identificadors coincidixen amb el catàleg.

El lot A1 (execució 53170735532, artefacte 18414547979) conté 143 MP3 nous amb descodificació completa verificada en l’execució 53172009943. Amb els 3 textos compartits amb A0, els 146 textos d’A1 tenen àudio; Arya ha validat el lot A1 el 01/01/2027.

El lot A2 (execució 53173145842, artefacte 18415727603) conté 145 MP3 nous amb descodificació completa verificada. Amb el fragment pilot, els 146 textos d’A2 tenen àudio; Arya ha validat el lot A2 el 01/01/2027.

El lot B1 (execució 53175065999, artefacte 18416656280) conté 146 MP3 nous amb descodificació completa verificada. Els 146 textos de B1 tenen àudio; Arya ha validat el lot B1.

El lot B2 (execució 53178608230) conté 146 MP3 nous amb descodificació completa verificada. Els 146 textos de B2 tenen àudio; Arya ha validat el lot B2.

El lot C1 (execució 53184918499, artefacte 18419884308) conté 145 MP3 nous amb descodificació completa verificada. Amb el fragment pilot, els 146 textos de C1 tenen àudio; la pronunciació dels 145 nous queda pendent de validació lingüística.

## Generació amb el motor exacte del pilot

El motor de referència és la [demo oficial del projecte Aina](https://huggingface.co/spaces/projecte-aina/matxa-alvocat-tts-ca/tree/bf5a523a3934814ccdf02823e705447098ad2687), amb els models ONNX Matxa multiaccent i alVoCat, veu Gina i accent valencià. El nou generador `tools/generate-matxa.py` només es connecta a una instància **pròpia i local** de la demo, mai a la demo pública. Manté la temperatura 0,2 i l'escala 0,89; evita substituir els quatre MP3 validats. Dividix els textos de més de 500 caràcters en límits de frases o paraules, amb concatenació posterior. S'ha comprovat la conservació del text dels 791 elements i la conversió/validació amb una resposta de prova; la inferència local real depén de poder construir el motor i accedir als pesos autoritzats.

El workflow `Generate NHV audio for review` executa directament la funció original d’inferència dins d’un contenidor aïllat de xarxa, sense arrancar la interfície Gradio incompatible amb la versió actual. Genera un únic nivell seleccionat amb execució manual (workflow_dispatch). No publica els fitxers ni necessita permisos d'escriptura. Els MP3 es guarden com a artefactes per a revisió; si alguna descàrrega dels pesos demana autorització, cal obtindre-la del proveïdor. No introduïu tokens en el repositori.

En una instal·lació pròpia de la demo, amb Python 3.10+, Node, FFmpeg i `gradio_client`:
```sh
python tools/generate-matxa.py --level A0 --limit 3
```

La carpeta de revisió és separada de `assets/audio/`. Per a la revisió provisional autoritzada, copieu els MP3 al directori públic i anoteu els seus identificadors en `docs/audio-review-pending.json`; regenereu el manifest. Després de la validació lingüística, retireu d’esta llista els identificadors aprovats i regenereu el manifest. Per a corregir una frase, genereu-la manualment en la demo oficial Matxa amb Gina, accent valencià, temperatura 0,2 i escala 0,89; convertiu-la a MP3, manteniu el mateix identificador del text i reviseu-la de nou. En canviar un MP3, actualitzeu la versió de publicació per a evitar memòria cau. La web no depén del contenidor.
