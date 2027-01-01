/* NHV · A2 Comunicació quotidiana. Microunitats de comunicació contextual. */
(()=>{"use strict";
const C=(prompt,options,answer,feedback)=>({type:"choice",prompt,options,answer,feedback});
const T=(prompt,answer,feedback)=>({type:"text",prompt,answer,feedback});
const E=(va,es,note="")=>({va,es,note});
const U=(id,title,goal,explanation,examples,questions,practice)=>({id,title,goal,explanation,examples,questions,practice,minutes:5});
const groups={
"02.01":[
U("02.01.01","L’aspecte i el caràcter","Descriure una persona amb trets concrets i concordança.","Combina ser amb adjectius de caràcter i aspecte, i tindre amb trets que es poden observar. Recorda la concordança: simpàtic/simpàtica, alt/alta; amable i jove tenen una mateixa forma en singular. No cal fer judicis sobre el cos de ningú.",[
E("És una persona amable i tranquil·la.","Es una persona amable y tranquila."),
E("Té els cabells curts i els ulls foscos.","Tiene el pelo corto y los ojos oscuros.")],[
C("Completa: Les companyes són ___.",["amables","amable","amablesa"],0,"Les companyes és plural: amables."),
T("Escriu «Tiene el pelo corto».",["Té els cabells curts","Té el cabell curt"],"Té + grup nominal permet descriure un tret físic.")],{prompt:"Descriu una persona fictícia amb dos trets i una qualitat. Evita informació privada.",model:"Té els cabells llargs. És jove i molt amable."}),
U("02.01.02","Com és un lloc?","Descriure un espai i les seues característiques.","Per a descriure un lloc, combina ser + característica i hi ha + elements presents. Afegeix una relació espacial: prop de, al costat de, davant de. Diferencia descripció general i localització.",[
E("El poble és menut i tranquil.","El pueblo es pequeño y tranquilo."),
E("Hi ha una plaça gran al centre.","Hay una plaza grande en el centro.")],[
C("Completa: Al parc ___ molts arbres.",["hi ha","són","té que"],0,"Hi ha expressa existència, també en plural."),
T("Escriu «La ciudad es grande».",["La ciutat és gran"],"Ciutat és femení i gran no canvia en singular.")],{prompt:"Descriu un lloc que conegues o imagines: grandària, ambient i dos elements.",model:"El poble és menut i tranquil. Hi ha una plaça i una biblioteca prop del centre."}),
U("02.01.03","Forma, color i material","Identificar un objecte per la seua forma, color i material.","En una descripció pots sumar tres dimensions: forma (redó/redona, quadrat/quadrada), color (blanc, negre, blau, verd) i material (de fusta, de vidre, de metall). Els adjectius concorden amb el nom.",[
E("Una taula redona de fusta.","Una mesa redonda de madera."),
E("Un got transparent de vidre.","Un vaso transparente de vidrio.")],[
C("Quina descripció concorda amb «cadira»?",["una cadira verd","una cadira verda","una cadira verds"],1,"Cadira és femení singular: verda."),
T("Escriu «una mesa redonda».",["una taula redona"],"Redona concorda amb taula.")],{prompt:"Tria un objecte del teu entorn i descriu-lo sense dir-ne el nom. Intenta identificar-lo a partir de la descripció.",model:"És redó, transparent i de vidre. És un got."}),
U("02.01.04","Descriure i identificar","Combinar informació perquè una altra persona puga identificar un objecte.","Utilitza un ordre senzill: què és → com és → on està → per a què servix. Per a referir-te a un element pròxim pots usar este/esta; a una distància intermèdia, eixe/eixa; més lluny, aquell/aquella. Les formes aquest/aqueix també són vàlides.",[
E("Esta motxilla és roja i està al costat de la porta.","Esta mochila es roja y está junto a la puerta."),
E("És un objecte que servix per a escriure.","Es un objeto que sirve para escribir.")],[
C("Quina frase identifica la funció?",["És de color blau.","Servix per a escriure.","Està a la taula."],1,"Servix per a + infinitiu expressa la funció."),
T("Escriu «Esta mochila es roja».",["Esta motxilla és roja","Aquesta motxilla és roja"],"Esta/aquesta i roja concorden amb motxilla.")],{prompt:"Descriu un objecte amb quatre pistes: tipus, aspecte, lloc i funció.",model:"És una motxilla blava. Està al costat de la cadira. Servix per a portar llibres."})
],
"02.02":[
U("02.02.01","El passat perifràstic","Narrar accions acabades amb anar auxiliar + infinitiu.","Per a parlar d’un fet acabat: vaig, vas, va, vam, vau, van + infinitiu. També són possibles formes com vàrem i varen. No confongues «vaig comprar» (passat) amb «vaig al mercat» (present de moviment).",[
E("Ahir vaig comprar pa.","Ayer compré pan."),
E("Dissabte vam visitar el museu.","El sábado visitamos el museo.")],[
C("Completa: Ahir elles ___ dinar a casa.",["van","vau","vaig"],0,"Van correspon a elles en el passat perifràstic."),
T("Escriu «Ayer estudié valenciano».",["Ahir vaig estudiar valencià"],"Vaig + estudiar forma el passat perifràstic.")],{prompt:"Conta tres coses que vas fer ahir amb verbs diferents.",model:"Ahir vaig estudiar, vaig passejar i vaig sopar a casa."}),
U("02.02.02","El perfet: he fet","Expressar accions passades vinculades al present.","El perfet combina haver (he, has, ha, hem, heu, han) amb participi: he parlat, has menjat, hem llegit. És habitual quan el fet té relació amb el present, per exemple amb hui o esta setmana. L’ús temporal pot variar segons el context i la zona.",[
E("Hui he comprat fruita.","Hoy he comprado fruta."),
E("Esta setmana hem llegit un llibre.","Esta semana hemos leído un libro.")],[
C("Completa: Nosaltres ___ visitat el museu.",["he","hem","han"],1,"Hem és la forma de haver de nosaltres."),
T("Escriu «Hoy he estudiado».",["Hui he estudiat"],"He + estudiat forma el perfet.")],{prompt:"Explica dos coses que has fet hui i una que encara no has fet.",model:"Hui he llegit i he passejat. Encara no he sopat."}),
U("02.02.03","L’imperfet: abans...","Descriure hàbits i situacions del passat.","L’imperfet presenta un estat o un hàbit anterior. En parlar: parlava, parlaves, parlava, parlàvem, parlàveu, parlaven. En dormir: dormia, dormies, dormia, dormíem, dormíeu, dormien. Ser → era; estar → estava; tindre → tenia.",[
E("Abans vivia en una ciutat.","Antes vivía en una ciudad."),
E("Quan era menuda, llegia molt.","Cuando era pequeña, leía mucho.")],[
C("Quina frase descriu un hàbit anterior?",["Demà aniré al parc.","Abans anava al parc cada dia.","Ahir vaig anar al parc una vegada."],1,"Anava cada dia indica un hàbit en el passat."),
T("Escriu «Antes tenía más tiempo».",["Abans tenia més temps"],"Tenia és l’imperfet de tindre en primera persona.")],{prompt:"Descriu una rutina antiga real o imaginària amb dos verbs en imperfet.",model:"Abans vivia al poble i passejava cada vesprada."}),
U("02.02.04","Una història breu","Distingir el context d’una història dels fets que hi passen.","L’imperfet crea el marc de la història (com era, què passava); el passat perifràstic narra els fets acabats. Ordena amb primer, després i finalment. Ací és important la funció de cada temps, no memoritzar totes les formes.",[
E("Feia fred quan vaig eixir de casa.","Hacía frío cuando salí de casa."),
E("Primer vaig anar al mercat. Després vaig tornar a casa.","Primero fui al mercado. Después volví a casa.")],[
C("Completa: Ahir ___ fred quan vaig arribar.",["feia","farà","faig"],0,"Feia descriu el context meteorològic passat."),
T("Escriu «Después volví a casa».",["Després vaig tornar a casa"],"Després + passat perifràstic ordena la narració.")],{prompt:"Conta una història de tres o quatre frases: situació inicial, dos fets i final.",model:"Ahir feia fred. Primer vaig anar a la biblioteca. Després vaig comprar pa. Finalment vaig tornar a casa."})
],
"02.03":[
U("02.03.01","El futur simple","Explicar què passarà amb les formes bàsiques del futur.","El futur regular afegix al verb les terminacions -é, -às, -à, -em, -eu, -an: parlaré, parlaràs, parlarà, parlarem, parlareu, parlaran. Alguns verbs tenen arrels irregulars: tindre → tindré; fer → faré; anar → aniré.",[
E("Demà estudiaré valencià.","Mañana estudiaré valenciano."),
E("La setmana que ve anirem a la ciutat.","La semana que viene iremos a la ciudad.")],[
C("Completa: Demà nosaltres ___ al mercat.",["anem","anirem","vam anar"],1,"Anirem expressa futur de nosaltres."),
T("Escriu «Mañana tendré tiempo».",["Demà tindré temps"],"Tindre té l’arrel de futur tindr-.")],{prompt:"Explica tres activitats que faràs demà amb formes de futur.",model:"Demà estudiaré, faré la compra i aniré a passejar."}),
U("02.03.02","Tinc pensat...","Comunicar intencions i plans pròxims.","Per a expressar una intenció no necessites sempre el futur: pense + infinitiu, tinc pensat + infinitiu, vull + infinitiu. També pots usar el present amb un marcador temporal per a una activitat programada. Estar a punt de indica una acció imminent.",[
E("Tinc pensat visitar una amiga.","Tengo pensado visitar a una amiga."),
E("Demà quede amb Anna a les sis.","Mañana he quedado con Anna a las seis.")],[
C("Quina expressió indica una intenció?",["Tinc pensat llegir.","Ahir vaig llegir.","Estava llegint."],0,"Tinc pensat + infinitiu expressa un pla."),
T("Escriu «Quiero aprender más».",["Vull aprendre més"],"Vull + infinitiu expressa voluntat.")],{prompt:"Indica un pla concret, una intenció i una acció imminent.",model:"Demà quede amb una amiga. Tinc pensat estudiar. Estic a punt d’eixir."}),
U("02.03.03","Quan? Els plans en el calendari","Organitzar activitats futures amb dates i hores.","Relaciona cada pla amb un marc temporal: demà, passat demà, esta vesprada, la setmana que ve, d’ací a dos dies. A les sis indica l’hora; de sis a set indica un interval. El futur i el present planificat poden conviure.",[
E("La cita és passat demà a les deu.","La cita es pasado mañana a las diez."),
E("D’ací a dos dies comence el curs.","Dentro de dos días empiezo el curso.")],[
C("Què significa «d’ací a dos dies»?",["Hace dos días","Dentro de dos días","Durante dos días"],1,"D’ací a indica temps que falta des d’ara."),
T("Escriu «La semana que viene».",["La setmana que ve"],"La setmana que ve és la pròxima setmana.")],{prompt:"Planifica tres accions amb un dia i una hora. Digues-les en valencià.",model:"Demà a les deu tinc una cita. Passat demà estudiaré. La setmana que ve visitaré una amiga."}),
U("02.03.04","Si tinc temps...","Expressar plans condicionats a una possibilitat real.","Una condició possible es pot construir amb si + present i una conseqüència en present o futur: si tinc temps, vindré. Afegeix potser per a indicar possibilitat. En el pla bàsic no cal conjugar el condicional complet.",[
E("Si fa bon oratge, aniré al parc.","Si hace buen tiempo, iré al parque."),
E("Potser demà podré vindre.","Quizá mañana podré venir.")],[
C("Completa: Si tinc temps, ___ a la biblioteca.",["vaig anar","aniré","anava"],1,"Aniré expressa la conseqüència futura."),
T("Escriu «Si tengo tiempo, vendré».",["Si tinc temps, vindré","Si tinc temps vindré"],"Si + present, futur en la conseqüència.")],{prompt:"Fes dos plans possibles amb una condició realista i una alternativa.",model:"Si fa bon oratge, eixiré a passejar. Si plou, llegiré a casa."})
],
"02.04":[
U("02.04.01","Com et trobes?","Expressar com et trobes i descriure símptomes amb vocabulari senzill.","Per a parlar de sensacions: em trobe bé/malament, estic cansada, tinc mal de cap. Són fórmules comunicatives, no diagnòstics. Si parles amb un professional, descriu el que notes.",[
E("Em trobe malament i estic cansada.","Me encuentro mal y estoy cansada."),
E("Tinc mal de cap.","Tengo dolor de cabeza.")],[
C("Què significa «Em trobe malament»?",["Me encuentro mal","Estoy en casa","Me voy de viaje"],0,"Trobar-se permet expressar l’estat general."),
T("Escriu «Tengo dolor de cabeza».",["Tinc mal de cap"],"Tinc mal de + part del cos.")],{prompt:"Descriu una sensació fictícia de manera breu i explica des de quan.",model:"Em trobe cansada i tinc mal de cap des d’ahir."}),
U("02.04.02","Em fa mal...","Diferenciar una part del cos singular i plural quan expresses dolor.","Fer mal concorda amb la part del cos: em fa mal el cap; em fan mal els peus. Parts útils: el cap, el coll, l’esquena, el braç, la mà, la cama, el peu. No cal identificar la causa.",[
E("Em fa mal l’esquena.","Me duele la espalda."),
E("Em fan mal les mans.","Me duelen las manos.")],[
C("Completa: Em ___ mal els peus.",["fa","fan","fas"],1,"Els peus és plural: fan."),
T("Escriu «Me duele el cuello».",["Em fa mal el coll"],"El coll és singular: fa mal.")],{prompt:"Amb una situació fictícia, practica una frase singular i una altra plural.",model:"Em fa mal el braç. Em fan mal les cames."}),
U("02.04.03","Demanar una cita","Organitzar una cita i explicar el motiu amb cortesia.","Fes servir una estructura clara: salutació → petició → dia/hora → confirmació. Voldria demanar una cita... és una petició cortesa. Tinc una cita amb... indica que ja està programada.",[
E("Bon dia, voldria demanar una cita, per favor.","Buenos días, quisiera pedir una cita, por favor."),
E("Tinc una cita demà a les deu.","Tengo una cita mañana a las diez.")],[
C("Quina expressió permet confirmar una hora?",["Em fa mal el cap.","A les deu em va bé.","No tinc fam."],1,"Em va bé indica que una hora és adequada."),
T("Escriu «Quisiera pedir una cita».",["Voldria demanar una cita"],"Voldria + infinitiu és una petició cortesa.")],{prompt:"Simula telefonar a un centre de salut per demanar i confirmar una cita, sense dades personals.",model:"Bon dia. Voldria demanar una cita. Demà a les deu em va bé. Moltes gràcies."}),
U("02.04.04","Parlar d’hàbits i benestar","Descriure hàbits i necessitats de descans o benestar.","Combina verbs habituals amb freqüència: descansar, dormir, caminar, menjar, fer una pausa. Necessite + infinitiu expressa una necessitat personal. No és una pauta mèdica; l’objectiu és poder comunicar-te.",[
E("Necessite descansar una estona.","Necesito descansar un rato."),
E("De vegades faig una pausa i isc a caminar.","A veces hago una pausa y salgo a caminar.")],[
C("Quina frase expressa una necessitat?",["Necessite descansar.","Vaig descansar ahir.","Demà eixiré."],0,"Necessite + infinitiu expressa allò que et cal."),
T("Escriu «Necesito hacer una pausa».",["Necessite fer una pausa"],"Necessite fer + grup nominal.")],{prompt:"Explica dos hàbits quotidians i una necessitat actual amb frases senzilles.",model:"Sovint passege. De nit descanse. Ara necessite fer una pausa."})
],
"02.05":[
U("02.05.01","Les aficions","Parlar del temps lliure i donar detalls dels teus interessos.","Pots presentar una afició amb m’agrada + infinitiu, m’agrada + singular o m’agraden + plural; practicar, fer, jugar a i tocar combinen amb activitats diferents. Afig quan o amb qui les fas.",[
E("M’agrada fer fotografies i llegir.","Me gusta hacer fotografías y leer."),
E("Juge a escacs amb una amiga.","Juego al ajedrez con una amiga.")],[
C("Completa: M’___ les exposicions de fotografia.",["agrada","agraden","agrade"],1,"Les exposicions és plural: agraden."),
T("Escriu «Me gusta hacer fotografías».",["M'agrada fer fotografies","M’agrada fer fotografies"],"M’agrada + infinitiu.")],{prompt:"Conta dues aficions i especifica quan o amb qui les fas.",model:"M’agrada llegir de nit. Juge a escacs amb una amiga els dissabtes."}),
U("02.05.02","Preferisc...","Comparar gustos i justificar una preferència.","Preferir permet seleccionar una opció: preferisc llegir, preferixes passejar, preferim el cinema. Per a justificar-la, usa perquè + motiu. M’estime més + infinitiu és una altra expressió habitual de preferència.",[
E("Preferisc llegir a casa perquè hi ha silenci.","Prefiero leer en casa porque hay silencio."),
E("M’estime més anar al parc.","Prefiero ir al parque.")],[
C("Quina frase expressa una preferència?",["Preferisc el teatre.","Vaig al teatre ahir.","On és el teatre?"],0,"Preferisc permet indicar una opció preferida."),
T("Escriu «Prefiero caminar».",["Preferisc caminar","M’estime més caminar","M'estime més caminar"],"Preferisc o m’estime més indiquen preferència.")],{prompt:"Tria entre dos plans i explica per què en preferixes un.",model:"Preferisc passejar al parc perquè és un lloc tranquil."}),
U("02.05.03","Quedem? Fer una invitació","Proposar, acceptar o rebutjar un pla de manera cortesa.","Vols + infinitiu? i Et ve de gust + infinitiu? són invitacions. Per a acceptar: Sí, em va bé; per a rebutjar: Ho sent, no puc; pots proposar una alternativa amb un altre dia.",[
E("Et ve de gust anar al cinema?","¿Te apetece ir al cine?"),
E("Ho sent, hui no puc. Quedem demà?","Lo siento, hoy no puedo. ¿Quedamos mañana?")],[
C("Quina frase accepta una invitació?",["No puc vindre.","Sí, em va bé.","No ho sé."],1,"Sí, em va bé accepta la proposta."),
T("Escriu «¿Quedamos mañana?».",["Quedem demà"],"Quedem demà? és una proposta directa.")],{prompt:"Simula una invitació, una resposta negativa cortesa i una alternativa.",model:"Et ve de gust anar al cinema? —Ho sent, hui no puc. Quedem demà? —Sí, em va bé."}),
U("02.05.04","Explicar una experiència d’oci","Narrar una activitat i dir què et va semblar.","Combina el passat perifràstic per als fets i l’imperfet per al context. Per a donar una opinió: em va agradar, em va semblar interessant, era divertit/avorrit. Fes una explicació breu amb perquè.",[
E("Ahir vaig anar a una exposició.","Ayer fui a una exposición."),
E("Em va agradar perquè era molt interessant.","Me gustó porque era muy interesante.")],[
C("Completa: L’exposició em ___ agradar.",["va","vaig","van"],0,"L’exposició és singular: em va agradar."),
T("Escriu «Me pareció interesante».",["Em va semblar interessant"],"Em va semblar + adjectiu expressa una valoració.")],{prompt:"Conta una activitat d’oci real o inventada: què vas fer, amb qui i què et va semblar.",model:"Dissabte vaig anar al cinema amb una amiga. La pel·lícula em va agradar perquè era divertida."})
],
"02.06":[
U("02.06.01","Comprar un bitllet","Preguntar per una ruta, un preu i un horari de transport.","Un bitllet d’anada és d’un sol trajecte; d’anada i tornada inclou els dos sentits. Pregunta Quants euros costa?, A quina hora ix? i A quina hora arriba? L’andana és el lloc on esperes el tren.",[
E("Voldria un bitllet d’anada i tornada a València.","Quisiera un billete de ida y vuelta a Valencia."),
E("A quina hora ix el tren?","¿A qué hora sale el tren?")],[
C("Què significa «d’anada i tornada»?",["Solo ida","Ida y vuelta","Con transbordo"],1,"Anada i tornada inclou els dos sentits."),
T("Escriu «¿A qué hora llega el tren?».",["A quina hora arriba el tren"],"Arriba indica l’hora d’arribada.")],{prompt:"Simula comprar un bitllet i preguntar pel preu i l’hora de tornada.",model:"Bon dia. Voldria un bitllet d’anada i tornada. Quant costa? A quina hora torna el tren?"}),
U("02.06.02","Orientar-te i demanar ajuda","Demanar indicacions i confirmar que les has enteses.","Quan necessites orientar-te, combina Perdona / Perdone amb una pregunta. Per a verificar el camí: He de girar a la dreta? És lluny? Està prop de...? Després, reformula les indicacions amb les teues paraules.",[
E("Perdone, com puc arribar a l’estació?","Disculpe, ¿cómo puedo llegar a la estación?"),
E("He de girar a l’esquerra després de la plaça?","¿Tengo que girar a la izquierda después de la plaza?")],[
C("Quina pregunta demana un itinerari?",["Quant costa el tren?","Com puc arribar a l’estació?","Com et dius?"],1,"Com puc arribar a...? demana indicacions."),
T("Escriu «¿Está lejos de aquí?».",["Està lluny d’ací","Està lluny d'ací","És lluny d’ací","És lluny d'ací"],"Lluny d’ací indica distància des del lloc actual.")],{prompt:"Pregunta com arribar a un lloc i repeteix dos passos per confirmar-los.",model:"Perdone, com puc arribar al mercat? He de continuar tot recte i girar a la dreta?"}),
U("02.06.03","A l’allotjament","Demanar informació bàsica en un hotel o allotjament.","Paraules clau: reserva, habitació, recepció, clau, entrada, eixida. Tinc una reserva... i Voldria una habitació... permeten iniciar la conversa. Afig la duració amb per a dos nits o per a una nit.",[
E("Tinc una reserva per a dos nits.","Tengo una reserva para dos noches."),
E("A quina hora he de deixar l’habitació?","¿A qué hora tengo que dejar la habitación?")],[
C("Què demanes amb «Voldria una habitació»?",["Una habitación","Una llave","Un billete"],0,"Habitació = habitación."),
T("Escriu «Tengo una reserva para una noche».",["Tinc una reserva per a una nit"],"Per a una nit indica la duració.")],{prompt:"Simula una arribada a un allotjament amb reserva i pregunta l’hora d’eixida.",model:"Bona vesprada, tinc una reserva per a dos nits. A quina hora he de deixar l’habitació?"}),
U("02.06.04","Contar un viatge","Explicar una eixida o un viatge en ordre temporal.","Organitza la narració en tres moments: eixida, activitat i tornada. Combina el passat perifràstic amb el context en imperfet i connectors simples. Pots parlar d’un viatge imaginari si no vols compartir dades.",[
E("Vam eixir a les huit i vam arribar al migdia.","Salimos a las ocho y llegamos al mediodía."),
E("Feia bon oratge i vam visitar el centre.","Hacía buen tiempo y visitamos el centro.")],[
C("Completa: Ahir nosaltres ___ arribar tard.",["vam","vaig","vas"],0,"Vam correspon a nosaltres."),
T("Escriu «Salimos a las ocho».",["Vam eixir a les huit","Vàrem eixir a les huit"],"Vam/vàrem + eixir forma el passat perifràstic.")],{prompt:"Conta un desplaçament en quatre frases amb primer, després i finalment.",model:"Primer vam eixir a les huit. Feia bon oratge. Després vam visitar el poble. Finalment vam tornar a casa."})
],
"02.07":[
U("02.07.01","Professions i llocs de treball","Descriure què fas i on treballes o estudies.","Treballar de + professió indica l’ofici; treballar en + lloc o sector indica l’entorn laboral. Estudiar + matèria explica què aprens. Les formes de les professions poden variar en gènere, com metge/metgessa, professor/professora o estudiant.",[
E("Treballa de professora en un institut.","Trabaja de profesora en un instituto."),
E("Estudie informàtica i aprenc valencià.","Estudio informática y aprendo valenciano.")],[
C("Completa: Treballe ___ una oficina.",["de","en","amb"],1,"Treballar en introdueix el lloc de treball."),
T("Escriu «Estudio informática».",["Estudie informàtica"],"Estudie + matèria.")],{prompt:"Presenta una ocupació real o fictícia, un lloc de treball i una matèria d’estudi.",model:"Treballe de dissenyadora en una oficina. Estudie valencià."}),
U("02.07.02","Tasques i horaris","Explicar responsabilitats, activitats i l’horari habitual.","Organitza una jornada amb verbs d’acció: començar, acabar, preparar, revisar, atendre, escriure. Les expressions de... a... i entre... i... indiquen intervals. Per a les tasques, necessite + infinitiu ajuda a expressar prioritats.",[
E("Comence a les nou i acabe a les cinc.","Empiezo a las nueve y termino a las cinco."),
E("Prepare documents i revise la informació.","Preparo documentos y reviso la información.")],[
C("Quina expressió indica un interval?",["A les nou","De nou a onze","Demà"],1,"De nou a onze expressa inici i final."),
T("Escriu «Empiezo a las nueve».",["Comence a les nou"],"Comence + hora concreta.")],{prompt:"Descriu una jornada de treball o estudi amb un horari i dos tasques.",model:"Comence a les huit. Prepare els materials i revise les notes. Acabe a les onze."}),
U("02.07.03","Estudiar i aprendre","Explicar objectius d’aprenentatge i dificultats.","Aprendre és adquirir coneixement; estudiar és dedicar temps a una matèria; practicar és posar en acció el que aprens. Em costa + infinitiu expressa una dificultat, tinc facilitat per a + infinitiu expressa una habilitat.",[
E("M’agrada aprendre coses noves.","Me gusta aprender cosas nuevas."),
E("Em costa parlar, però entenc molt.","Me cuesta hablar, pero entiendo mucho.")],[
C("Quina frase indica una dificultat?",["Em costa escriure.","Ja sé escriure.","M’agrada escriure."],0,"Em costa + infinitiu indica que alguna cosa presenta dificultat."),
T("Escriu «Me cuesta hablar».",["Em costa parlar"],"Em costa + infinitiu.")],{prompt:"Explica què estudies, què et costa i què vols practicar.",model:"Estudie valencià. Em costa parlar, però vull practicar cada dia."}),
U("02.07.04","Una conversa de treball","Demanar informació i confirmar una tasca en un context professional senzill.","En una conversa breu, explica la necessitat, pregunta allò que no està clar i confirma l’acord. Expressions útils: Em pots explicar...?, Què he de fer?, D’acord, ho faré. Utilitza vosté si el context requerix més formalitat.",[
E("Em pots explicar què he de fer?","¿Puedes explicarme qué tengo que hacer?"),
E("D’acord, ho faré esta vesprada.","De acuerdo, lo haré esta tarde.")],[
C("Quina frase confirma una tasca?",["On vius?","D’acord, ho faré.","No ho entenc."],1,"D’acord + acció futura confirma el compromís."),
T("Escriu «¿Qué tengo que hacer?».",["Què he de fer"],"He de + infinitiu expressa obligació o tasca.")],{prompt:"Simula que reps una tasca, preguntes pel termini i confirmes quan la faràs.",model:"Què he de fer? Quan ho necessites? D’acord, ho faré demà."})
],
"02.08":[
U("02.08.01","Més... que i menys... que","Comparar dos elements amb una qualitat.","Més + adjectiu + que indica superioritat; menys + adjectiu + que indica inferioritat. L’adjectiu concorda amb el subjecte. També hi ha formes especials com millor i pitjor, que no necessiten més.",[
E("Esta habitació és més gran que l’altra.","Esta habitación es más grande que la otra."),
E("El tren és menys car que el taxi.","El tren es menos caro que el taxi.")],[
C("Completa: El poble és ___ tranquil que la ciutat.",["més","molts","tan de"],0,"Més + adjectiu + que compara una qualitat."),
T("Escriu «Esta mesa es más grande que la otra».",["Esta taula és més gran que l’altra","Esta taula és més gran que l'altra","Aquesta taula és més gran que l’altra","Aquesta taula és més gran que l'altra"],"Més gran que expressa superioritat.")],{prompt:"Compara dos llocs o objectes amb més i menys i digues quin preferixes.",model:"El parc és més tranquil que el carrer. El carrer és menys verd que el parc."}),
U("02.08.02","Tan... com i el més...","Expressar igualtat i destacar una qualitat dins d’un grup.","Tan + adjectiu o adverbi + com indica igualtat: tan gran com. Tant/tanta/tants/tantes + nom + com compara quantitats. El/la més + adjectiu destaca un element d’un grup: la més gran.",[
E("Esta casa és tan gran com l’altra.","Esta casa es tan grande como la otra."),
E("És la plaça més gran del poble.","Es la plaza más grande del pueblo.")],[
C("Tria la comparació d’igualtat.",["més alt que","tan alt com","menys alt que"],1,"Tan + adjectiu + com expressa igualtat."),
T("Escriu «tan grande como».",["tan gran com"],"Tan s’utilitza davant d’un adjectiu.")],{prompt:"Descriu dos objectes iguals en una qualitat i destaca un tercer dins del grup.",model:"Esta taula és tan gran com l’altra. Aquella és la més gran de les tres."}),
U("02.08.03","Molt, poc, prou i massa","Expressar intensitat i quantitat en situacions habituals.","Molt/molta/molts/moltes i poc/poca/pocs/poques concorden davant d’un nom. Amb adjectius o verbs, molt i poc no concorden: molt bonic, treballa poc. Prou expressa suficiència; massa, excés.",[
E("Tinc molta faena, però poc de temps.","Tengo mucho trabajo, pero poco tiempo."),
E("Hi ha prou cadires. Este café és massa calent.","Hay suficientes sillas. Este café está demasiado caliente.")],[
C("Completa: Tinc ___ llibres.",["moltes","molts","molt de"],1,"Llibres és masculí plural: molts."),
T("Escriu «Hay suficientes sillas».",["Hi ha prou cadires"],"Prou indica una quantitat suficient.")],{prompt:"Crea tres frases amb molt, prou i massa en un context quotidià.",model:"Tinc molta faena. Hi ha prou temps. Este soroll és massa fort."}),
U("02.08.04","Algun, cap, gens i un poc de","Expressar quantitats no concretes i absència.","Algun/alguna indica una quantitat indefinida; cap s’usa amb noms comptables en preguntes o negacions: No tinc cap llibre. Gens de s’usa per a absència de quantitat no comptable: No tinc gens de temps. Un poc de indica una quantitat menuda.",[
E("Tens alguna pregunta? No en tinc cap.","¿Tienes alguna pregunta? No tengo ninguna."),
E("Tinc un poc d’aigua, però no tinc gens de llet.","Tengo un poco de agua, pero no tengo nada de leche.")],[
C("Completa: No tinc ___ de temps.",["cap","gens","algun"],1,"Gens de expressa absència d’una quantitat no comptable."),
T("Escriu «No tengo ningún libro».",["No tinc cap llibre"],"Cap + nom comptable en singular expressa absència.")],{prompt:"Parla del que tens i del que falta en una llista de compra o de materials.",model:"Tinc algunes pomes i un poc de pa. No tinc cap botella ni gens de llet."})
],
"02.09":[
U("02.09.01","El, la, els, les com a pronoms","Substituir un complement directe determinat per un pronom feble.","Si un objecte ja és conegut, pots substituir-lo per el/la/els/les davant del verb: Compre el llibre → El compre. Davant de vocal o h muda, el i sovint la s’apostrofen segons les normes d’apostrofació. En A2 practiquem casos simples.",[
E("Veig el llibre. → El veig.","Veo el libro. → Lo veo."),
E("Compre les pomes. → Les compre.","Compro las manzanas. → Las compro.")],[
C("Quin pronom substituïx «la cadira» en «Veig la cadira»?",["el","la","els"],1,"La substituïx un complement directe femení singular."),
T("Transforma «Compre els llibres» substituint els llibres.",["Els compre"],"Els és el pronom masculí plural.")],{prompt:"Tria dos objectes coneguts i transforma les frases amb el/la/els/les.",model:"Veig la motxilla → La veig. Compre els llibres → Els compre."}),
U("02.09.02","El pronom ho","Substituir una idea, això o allò amb ho.","Ho representa una idea sencera, un complement neutre (això/allò) o certs atributs: Entenc això → Ho entenc. No distingix gènere ni nombre. No el confongues amb el/la, que representen un nom determinat.",[
E("Entens això? —Sí, ho entenc.","¿Entiendes eso? —Sí, lo entiendo."),
E("És difícil? —Sí, ho és.","¿Es difícil? —Sí, lo es.")],[
C("Completa: Saps això? Sí, ___ sé.",["la","ho","en"],1,"Ho substituïx això."),
T("Transforma «No entenc això» amb ho.",["No ho entenc"],"En una negació, no precedix el pronom i el verb.")],{prompt:"Practica respostes breus sense repetir tota la informació: entendre, saber i fer.",model:"Ho entens? Sí, ho entenc. Ho saps fer? Sí, ho sé fer."}),
U("02.09.03","El pronom en","Reconèixer i usar en amb quantitats i complements introduïts per de.","En pot substituir una quantitat o un nom no determinat: Tinc pomes → En tinc. Amb una quantitat concreta es conserva el número: En tinc dos. Davant de vocal, en s’apostrofa: N’he comprat dos.",[
E("Tens llibres? —Sí, en tinc tres.","¿Tienes libros? —Sí, tengo tres."),
E("Vols pa? —Sí, en vull un poc.","¿Quieres pan? —Sí, quiero un poco.")],[
C("Completa: Tens pomes? Sí, ___ tinc quatre.",["les","ho","en"],2,"En substituïx el nom no determinat; quatre manté la quantitat."),
T("Respon «Tengo dos» a «Tens pomes?» amb en (número en lletres).",["En tinc dos","En tinc dues"],"En tinc dos/dues conserva la quantitat.")],{prompt:"Simula una compra amb una pregunta sobre quantitat i respon amb en.",model:"Tens taronges? Sí, en tinc cinc. Vols pa? En vull un poc."}),
U("02.09.04","El pronom hi","Substituir un lloc conegut amb hi en estructures senzilles.","Hi pot representar una destinació o situació espacial: Vas a la biblioteca? Sí, hi vaig. No confongues hi amb la construcció fixa hi ha (existència). Les combinacions de pronoms es treballaran més avant.",[
E("Vas al mercat? —Sí, hi vaig.","¿Vas al mercado? —Sí, voy allí."),
E("Treballe en una oficina. → Hi treballe.","Trabajo en una oficina. → Trabajo allí.")],[
C("Completa: Vas al parc? Sí, ___ vaig.",["ho","en","hi"],2,"Hi substituïx el lloc al parc."),
T("Respon «Sí, voy allí» a «Vas a la biblioteca?» amb hi.",["Sí, hi vaig","Sí hi vaig"],"Hi representa la destinació.")],{prompt:"Formula dues preguntes sobre llocs i respon sense repetir-los.",model:"Vas al mercat? Sí, hi vaig. Treballes en una oficina? Sí, hi treballe."})
],
"02.10":[
U("02.10.01","Haver de i cal","Expressar obligacions o necessitats sense calcs del castellà.","Haver de + infinitiu expressa una obligació personal: he de, has de, ha de, hem de, heu de, han de. Cal + infinitiu formula una necessitat general. Evita el calc «tinc que» en el registre estàndard.",[
E("He de preparar els documents.","Tengo que preparar los documentos."),
E("Cal arribar a les nou.","Hay que llegar a las nueve.")],[
C("Completa: Nosaltres ___ acabar la faena.",["hem de","tenim que","ha de"],0,"Hem de correspon a nosaltres."),
T("Escriu «Tengo que estudiar».",["He d’estudiar","He d'estudiar"],"La preposició de s’apostrofa davant d’un infinitiu iniciat amb vocal.")],{prompt:"Explica dues obligacions personals i una necessitat general d’un espai compartit.",model:"He de llegir les notes. He de preparar el material. Cal respectar l’horari."}),
U("02.10.02","Pots...? Podries...?","Formular peticions i demanar permís de manera cortesa.","Poder + infinitiu permet demanar una acció o permís: Pots obrir la porta? Podries repetir? és una petició més indirecta. Per favor, si no et sap mal i gràcies són recursos de cortesia. Puc...? demana permís.",[
E("Podries parlar més a poc a poc, per favor?","¿Podrías hablar más despacio, por favor?"),
E("Puc entrar? —Sí, clar.","¿Puedo entrar? —Sí, claro.")],[
C("Quina és una petició cortesa?",["Podries ajudar-me?","Ara treballes.","He acabat."],0,"Podries + infinitiu suavitza una petició."),
T("Escriu «¿Puedo entrar?».",["Puc entrar"],"Puc + infinitiu demana permís.")],{prompt:"Demana permís i formula dues peticions, una directa i una més cortesa.",model:"Puc entrar? Pots ajudar-me? Podries repetir, per favor?"}),
U("02.10.03","Instruccions amb l’imperatiu","Comprendre i donar instruccions positives senzilles.","L’imperatiu s’utilitza en instruccions: obri, tanca, espera, llig, continua, gira. Les formes depenen del verb i del tractament. Practica primer ordres afirmatives a una persona amb tu; per a evitar un to brusc, afegeix per favor.",[
E("Obri la porta i espera ací, per favor.","Abre la puerta y espera aquí, por favor."),
E("Llig el missatge i escriu la resposta.","Lee el mensaje y escribe la respuesta.")],[
C("Quina forma és una instrucció afirmativa?",["Tancaré","Tanca","Tancava"],1,"Tanca és una forma d’imperatiu de tancar."),
T("Escriu «Espera aquí, por favor».",["Espera ací, per favor","Espera ací per favor"],"Espera és l’imperatiu per a tu.")],{prompt:"Explica tres passos d’una acció quotidiana usant instruccions clares.",model:"Obri el llibre. Llig el text. Escriu una frase."}),
U("02.10.04","Ordre, seqüència i precisió","Organitzar indicacions pas a pas i confirmar-les.","Connectors com primer, a continuació, després i finalment permeten seguir una seqüència. Per a confirmar: Així està bé?, Què he de fer després? En una instrucció de prohibició és habitual no + subjuntiu, per exemple No tanques la porta.",[
E("Primer llig el text. Després respon.","Primero lee el texto. Después responde."),
E("No tanques la porta encara. Espera un moment.","No cierres la puerta todavía. Espera un momento.")],[
C("Quin connector indica l’últim pas?",["Primer","A continuació","Finalment"],2,"Finalment introduïx l’últim pas."),
T("Escriu «No cierres la puerta».",["No tanques la porta"],"La instrucció negativa usa no tanques.")],{prompt:"Dona quatre passos d’un procés senzill i una precaució, sense emprar informació privada.",model:"Primer obri el document. Després llig-lo. A continuació escriu la resposta. Finalment guarda-la. No tanques el document encara."})
],
"02.11":[
U("02.11.01","Un missatge informal","Escriure missatges breus per organitzar una activitat.","Un missatge a una persona coneguda pot tindre quatre parts: salutació, motiu, proposta concreta i comiat. Usa frases breus i una pregunta clara. Mantín els accents i els apòstrofs també en un missatge ràpid.",[
E("Hola, Anna! Quedem demà a les sis?","¡Hola, Anna! ¿Quedamos mañana a las seis?"),
E("Em va bé. Ens veiem demà!","Me va bien. ¡Nos vemos mañana!")],[
C("Quin missatge inclou una proposta concreta?",["Hola!","Quedem demà a les sis al parc?","Adeu."],1,"La proposta especifica dia, hora i lloc."),
T("Escriu «Nos vemos mañana».",["Ens veiem demà"],"Ens veiem demà és una despedida amb retrobament previst.")],{prompt:"Escriu un missatge de tres frases per quedar amb una amiga.",model:"Hola, Anna! Et ve de gust anar al parc demà a les sis? Fins demà!"}),
U("02.11.02","Confirmar, canviar o anul·lar un pla","Comunicar un canvi de pla explicant-ne el motiu amb cortesia.","Per a confirmar: D’acord, em va bé. Per a canviar: Podríem quedar un altre dia? Per a anul·lar: Ho sent, no podré vindre. Dona una alternativa si és possible, sense necessitat d’explicar informació personal.",[
E("Ho sent, no podré vindre hui.","Lo siento, hoy no podré venir."),
E("Podríem quedar demà a la mateixa hora?","¿Podríamos quedar mañana a la misma hora?")],[
C("Quina frase proposa un canvi?",["Podríem quedar divendres?","Moltes gràcies.","Ja he arribat."],0,"Podríem quedar...? proposa una alternativa."),
T("Escriu «Lo siento, hoy no podré venir».",["Ho sent, hui no podré vindre","Ho sent hui no podré vindre","Ho sent, no podré vindre hui","Ho sent no podré vindre hui"],"Ho sent + no podré vindre comunica la cancel·lació.")],{prompt:"Escriu un missatge que anul·le una cita i propose una alternativa.",model:"Hola! Ho sent, hui no podré vindre. Podríem quedar dijous a les cinc?"}),
U("02.11.03","Un correu formal senzill","Sol·licitar informació amb una estructura clara i cortesa.","En un correu formal breu, usa una salutació adequada, explica el motiu, concreta què necessites i acomiada’t. Benvolguda / Benvolgut és una salutació possible; Atentament és un comiat formal. Mantín el tractament coherent.",[
E("Bon dia, voldria informació sobre el curs.","Buenos días, quisiera información sobre el curso."),
E("Moltes gràcies per l’atenció. Atentament,","Muchas gracias por la atención. Atentamente,")],[
C("Quin comiat és adequat en un correu formal?",["Fins ara! 😄","Atentament,","Ei!"],1,"Atentament és un comiat formal."),
T("Escriu «Quisiera información sobre el curso».",["Voldria informació sobre el curs"],"Voldria + nom permet formular una sol·licitud.")],{prompt:"Redacta un correu de quatre frases per demanar informació sobre un curs, sense dades personals.",model:"Bon dia, voldria informació sobre el curs de valencià. Quins són els horaris? Moltes gràcies per l’atenció. Atentament, Laia."}),
U("02.11.04","Coherència i revisió d’un text breu","Ordenar un missatge i revisar-ne els errors habituals.","Agrupa les idees en un ordre lògic. Connecta amb i, però, perquè, després i per això. Revisa quatre punts: concordança, temps verbal, accents i apòstrofs. Una frase clara és millor que una frase massa complicada.",[
E("Hui no puc vindre perquè tinc faena.","Hoy no puedo venir porque tengo trabajo."),
E("Per això, podem quedar demà.","Por eso, podemos quedar mañana.")],[
C("Quina frase està ben concordada?",["Les taules són grans.","Les taules és gran.","Els taules són gran."],0,"Les taules grans concorda en femení plural; són és el verb plural."),
T("Escriu «Hoy no puedo venir porque tengo trabajo».",["Hui no puc vindre perquè tinc faena"],"Perquè introduïx el motiu; faena significa treball o tasca.")],{prompt:"Redacta tres frases relacionades i revisa-les amb la llista de quatre punts.",model:"Hui tinc faena i no puc vindre. Per això, voldria canviar la cita. Demà em va bé."})
],
"02.12":[
U("02.12.01","Repàs: comprensió lectora","Interpretar informació quotidiana i deduir un canvi de pla.","Llig: «Hola, Pau. Ahir vaig comprar els bitllets per al dissabte. El tren ix a les nou i arribarà a les onze. Però Anna no podrà vindre perquè té una cita. Per això quedarem nosaltres dos a l’estació un quart abans de l’eixida. Fins dissabte! —Laia». Identifica temps, lloc, causa i canvi.",[
E("Un quart abans","Un cuarto de hora antes"),
E("Però · per això","Pero · por eso","contrast i conseqüència")],[
C("A quina hora quedaran a l’estació?",["A les nou i quart","A les huit i quaranta-cinc","A les onze"],1,"Un quart abans de les nou són les huit i quaranta-cinc."),
C("Per què Anna no podrà vindre?",["Perquè té una cita","Perquè no hi ha bitllets","Perquè viatja diumenge"],0,"El text diu que té una cita.")],{prompt:"Resumeix el missatge amb tres frases: pla, canvi i hora de trobada.",model:"Laia va comprar els bitllets per a dissabte. Anna no podrà vindre. Laia i Pau quedaran a l’estació a les huit i quaranta-cinc."}),
U("02.12.02","Repàs: comprensió oral","Comprendre horaris, plans i causes en missatges escoltats.","Escolta abans de mostrar la transcripció. Si la gravació està pendent, pots demanar a una persona que parle valencià que llija el missatge; la transcripció servix com a suport lector, no com a prova d’audició. Busca el sentit global i les dades clau.",[
E("Canvi de cita","Cambio de cita"),
E("D’ací a una hora","Dentro de una hora")],[
C("Escolta. Quan serà la nova cita?",["Dimecres a les deu","Dijous a les onze","Divendres a les nou"],1,"El missatge diu dijous a les onze."),
C("Escolta. Per què la persona no anirà al parc?",["Perquè plou","Perquè està tancat","Perquè treballa"],0,"El missatge diu perquè plou.")],{prompt:"Explica amb les teues paraules què has entés de cada missatge, sense usar la transcripció si pots.",model:"La nova cita serà dijous a les onze. La persona no anirà al parc perquè plou."}),
U("02.12.03","Repàs: producció escrita","Redactar un relat i un pla amb temps verbals i connectors bàsics.","Escriu sense mirar el model al principi. Empra un passat per a un fet anterior i un futur o present planificat per a una intenció. Connecta les idees i revisa els accents, els pronoms i la concordança.",[
E("Ahir vaig... Després...","Ayer... Después...","seqüència passada"),
E("Demà faré... Si tinc temps...","Mañana haré... Si tengo tiempo...","pla i condició")],[
T("Escriu «Ayer fui al mercado y compré pan».",["Ahir vaig anar al mercat i vaig comprar pa"],"El passat perifràstic expressa els dos fets acabats."),
T("Escriu «Si tengo tiempo, iré a la biblioteca».",["Si tinc temps, aniré a la biblioteca","Si tinc temps aniré a la biblioteca"],"Si + present i futur expressen una condició possible.")],{prompt:"Escriu un missatge de 4–5 frases amb una experiència passada i un pla pròxim. Usa almenys dos connectors.",model:"Ahir vaig visitar una amiga. Feia bon oratge i vam passejar. Demà estudiaré valencià. Si tinc temps, aniré a la biblioteca."}),
U("02.12.04","Repàs: conversa i balanç","Mantindre una interacció quotidiana i valorar l’autonomia després d’A2.","Practica una situació completa: explica una experiència, pregunta per un pla, negocia una hora, confirma i acomiada’t. Pots fer pauses o demanar aclariments. El balanç individual és orientatiu i no correspon a una certificació oficial.",[
E("Em va semblar interessant.","Me pareció interesante."),
E("Podríem quedar un altre dia?","¿Podríamos quedar otro día?")],[
C("Quina frase permet reformular un pla?",["Podríem quedar demà?","Ahir vaig arribar.","Em dic Laia."],0,"Podríem + infinitiu ofereix una alternativa cortesa."),
T("Escriu «¿Podrías repetir, por favor?».",["Podries repetir, per favor","Podries repetir per favor"],"Podries + infinitiu formula una petició cortesa.")],{prompt:"Simula una conversa d’un minut: saluda, conta una experiència, proposa un pla, demana una aclaració i confirma l’acord. Valora després què pots fer sense ajuda.",model:"—Hola! Ahir vaig anar a una exposició i em va agradar molt. Et ve de gust anar-hi demà? —Hui no puc, però demà em va bé. —A quina hora? Podries repetir, per favor? —A les sis. —D’acord, fins demà!"})
]
};
const listening=groups["02.12"][1].questions;
listening[0].audio="Bon dia. Hem canviat l’hora de la cita. Vosté pot vindre dijous a les onze.";
listening[1].audio="Hui no aniré al parc perquè plou. Si demà fa bon oratge, hi aniré.";
for(const level of window.NHV_CURRICULUM)for(const m of level.modules)if(groups[m.id])m.units=groups[m.id];
})();
