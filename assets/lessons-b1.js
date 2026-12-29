/* NHV · B1 Autonomia. Producció i comprensió de textos i converses connectades. */
(()=>{"use strict";
const C=(prompt,options,answer,feedback)=>({type:"choice",prompt,options,answer,feedback});
const T=(prompt,answer,feedback)=>({type:"text",prompt,answer,feedback});
const E=(va,es,note="")=>({va,es,note});
const U=(id,title,goal,explanation,examples,questions,practice)=>({id,title,goal,explanation,examples,questions,practice,minutes:7});
const groups={
"03.01":[
U("03.01.01","Situar una experiència","Presentar el context d’una experiència amb temps, lloc i participants.","Una narració comença situant qui, quan i on. Usa l’imperfet si descrius el marc o un estat anterior, i el passat perifràstic si presentes un fet acabat. No cal contar-ho tot: selecciona els detalls rellevants.",[
E("Fa uns anys vivia en un poble menut.","Hace unos años vivía en un pueblo pequeño."),
E("Un dia vaig conéixer una persona molt interessant.","Un día conocí a una persona muy interesante.")],[
C("Quina frase crea un marc narratiu?",["Vaig arribar a les sis.","En aquella època vivia a Castelló.","Finalment vaig tornar a casa."],1,"En aquella època i vivia situen el context."),
T("Escriu «En aquella época vivía en Valencia».",["En aquella època vivia a València"],"Època porta accent greu; vivia és l’imperfet.")],{prompt:"Presenta una experiència real o inventada en tres frases: quan, on i amb qui.",model:"Fa uns anys vivia a Castelló. Era una època de canvis. Un dia vaig conéixer una amiga que compartia les meues aficions."}),
U("03.01.02","Ordenar els esdeveniments","Construir una narració amb una seqüència temporal clara.","Els connectors temporals ajuden a reconstruir una successió de fets: al principi, poc després, mentrestant, més tard i al final. Mentrestant expressa simultaneïtat; no anuncia necessàriament l’acció següent.",[
E("Al principi no sabia on anar. Poc després vaig trobar l’estació.","Al principio no sabía adónde ir. Poco después encontré la estación."),
E("Jo preparava el menjar; mentrestant, ella posava la taula.","Yo preparaba la comida; mientras tanto, ella ponía la mesa.")],[
C("Quin connector indica simultaneïtat?",["Poc després","Mentrestant","Al final"],1,"Mentrestant relaciona accions que coincidixen en el temps."),
T("Escriu «Poco después encontré la estación».",["Poc després vaig trobar l’estació","Poc després vaig trobar l'estació"],"Poc després ordena un fet posterior.")],{prompt:"Conta quatre fets d’una jornada difícil o sorprenent, amb connectors temporals.",model:"Al principi no trobava les claus. Poc després una amiga em va ajudar. Mentrestant, plovia. Al final vam arribar a temps."}),
U("03.01.03","Contar una dificultat i la seua resolució","Relacionar un problema, la seua causa i una solució.","Una narració de problema seguix una estructura útil: situació → dificultat → acció → resultat. Perquè introdueix una causa; per això o així que en presenten una conseqüència. Tot i això marca un contrast.",[
E("Vaig perdre el tren perquè vaig arribar tard.","Perdí el tren porque llegué tarde."),
E("Per això vaig buscar una altra manera d’arribar.","Por eso busqué otra manera de llegar.")],[
C("Quin connector introduïx la conseqüència?",["Perquè","Per això","Abans"],1,"Per això connecta la causa amb el resultat."),
T("Escriu «Perdí el tren porque llegué tarde».",["Vaig perdre el tren perquè vaig arribar tard"],"Perquè presenta el motiu del fet.")],{prompt:"Narra un inconvenient quotidià i com el vas resoldre. Usa una causa i una conseqüència.",model:"Vaig oblidar el paraigua i va començar a ploure. Per això vaig entrar en una botiga. Tot i això, vaig arribar a la cita a temps."}),
U("03.01.04","Què vaig aprendre?","Afegir una valoració personal després d’una experiència.","Una narració no és només una llista de fets. Pots tancar-la amb em vaig adonar que, vaig aprendre que, em va sorprendre o des d’aleshores. L’imperfet o el present poden expressar una idea que continua sent rellevant.",[
E("Em vaig adonar que necessitava més temps.","Me di cuenta de que necesitaba más tiempo."),
E("Des d’aleshores, prepare les coses la nit anterior.","Desde entonces, preparo las cosas la noche anterior.")],[
C("Quina expressió presenta una conclusió personal?",["Al matí","Em vaig adonar que...","A les huit"],1,"Em vaig adonar que introduïx una presa de consciència."),
T("Escriu «Me di cuenta de que necesitaba más tiempo».",["Em vaig adonar que necessitava més temps","Vaig adonar-me que necessitava més temps"],"Adonar-se que expressa una presa de consciència.")],{prompt:"Conta una experiència en 45–60 segons i tanca-la amb un aprenentatge.",model:"Un dia vaig arribar tard perquè no havia preparat el material. Em vaig adonar que necessitava organitzar-me millor. Des d’aleshores, prepare una llista breu abans d’eixir."})
],
"03.02":[
U("03.02.01","Perfet i passat perifràstic","Triar una forma passada segons el marc temporal i la perspectiva.","El perfet (he fet) sovint presenta un fet relacionat amb el present; el passat perifràstic (vaig fer) presenta un fet acabat en un marc passat. L’ús real de hui, ahir o este matí varia segons la zona i la perspectiva: practica aquests contrastos com a models, no com a regles absolutes.",[
E("Esta setmana he acabat un curs.","Esta semana he terminado un curso."),
E("L’any passat vaig acabar un altre curs.","El año pasado terminé otro curso.")],[
C("Tria la frase que presenta un fet acabat l’any passat.",["L’any passat acabaré un curs.","L’any passat vaig acabar un curs.","L’any passat acabe un curs."],1,"Vaig acabar situa el fet en un passat acabat."),
T("Amb el perfet, escriu «He leído el mensaje».",["He llegit el missatge"],"He + participi llegit forma el perfet.")],{prompt:"Conta dos fets relacionats amb hui i dos situats en un període anterior.",model:"Hui he estudiat i he fet la compra. L’any passat vaig visitar un museu i vaig començar un curs."}),
U("03.02.02","L’imperfet i l’acció en curs","Contrastar accions en desenvolupament i interrupcions.","L’imperfet pot descriure una acció que estava en curs quan en va ocórrer una altra. La construcció estar + gerundi destaca el procés: estava llegint. Usa el passat perifràstic per al fet puntual que interromp o fa avançar la història.",[
E("Llegia tranquil·lament quan va sonar el telèfon.","Leía tranquilamente cuando sonó el teléfono."),
E("Estàvem parlant quan va arribar Anna.","Estábamos hablando cuando llegó Anna.")],[
C("Completa: Jo ___ quan va telefonar.",["sopava","vaig sopar demà","soparé"],0,"Sopava descriu l’acció en curs."),
T("Escriu «Estábamos hablando».",["Estàvem parlant"],"Estàvem + gerundi parlant destaca l’acció en curs.")],{prompt:"Crea dues situacions en què una acció en curs va ser interrompuda.",model:"Estava llegint quan va sonar el timbre. Passejava quan va començar a ploure."}),
U("03.02.03","El plusquamperfet: havia fet","Referir-te a una acció anterior a una altra del passat.","El plusquamperfet combina l’imperfet de haver (havia, havies, havia, havíem, havíeu, havien) amb un participi. Expressa anterioritat respecte d’un punt de referència passat: quan vaig arribar, ja havia començat.",[
E("Quan vaig arribar, la reunió ja havia començat.","Cuando llegué, la reunión ya había empezado."),
E("No podia entrar perquè havia perdut les claus.","No podía entrar porque había perdido las llaves.")],[
C("Què va passar primer: «Quan vaig arribar, ja havien sopat»?",["Vaig arribar","Van sopar","Els dos fets són futurs"],1,"Havien sopat és anterior a vaig arribar."),
T("Escriu «Ya había terminado».",["Ja havia acabat"],"Havia + participi acabat forma el plusquamperfet.")],{prompt:"Narra una situació on un fet anterior explica el que passa després.",model:"Vaig arribar a l’estació, però el tren ja havia eixit. Havia oblidat mirar l’horari."}),
U("03.02.04","El passat simple en textos","Reconèixer formes de passat simple i combinar temps del passat.","En textos narratius pots trobar el passat simple: parlà, arribà, digué, féu. En valencià també s’usa oralment en algunes zones. El passat simple i el perifràstic poden expressar fets acabats: arribà equival ací a va arribar. Per a la producció, continua practicant el perifràstic si et resulta més natural.",[
E("La viatgera arribà al poble de nit.","La viajera llegó al pueblo de noche."),
E("Obrí la porta i digué bon dia.","Abrió la puerta y dijo buenos días.")],[
C("Quina forma equival a «va arribar»?",["arribava","arribà","arribarà"],1,"Arribà és tercera persona singular del passat simple."),
T("Reescriu «La viatgera arribà al poble» amb el passat perifràstic.",["La viatgera va arribar al poble"],"Va arribar manté el valor de fet passat acabat.")],{prompt:"Reescriu un fragment narratiu amb les formes perifràstiques i afegeix un context en imperfet.",model:"Feia fred. La viatgera va arribar al poble, va obrir la porta i va dir bon dia."})
],
"03.03":[
U("03.03.01","Donar una opinió","Presentar un punt de vista i diferenciar-lo d’un fet.","Expressions com pense que, crec que, des del meu punt de vista i al meu parer indiquen una opinió. Amb una afirmació de creença es fa servir habitualment l’indicatiu. Afig un motiu o una observació que permeta entendre la teua posició.",[
E("Crec que el transport públic és útil.","Creo que el transporte público es útil."),
E("Al meu parer, cal millorar els horaris.","En mi opinión, hay que mejorar los horarios.")],[
C("Quina expressió marca un punt de vista?",["A les sis","Al meu parer","Darrere de la porta"],1,"Al meu parer introduïx una opinió."),
T("Escriu «Creo que es una buena idea».",["Crec que és una bona idea"],"Crec que + indicatiu presenta una opinió afirmativa.")],{prompt:"Dona una opinió sobre una activitat quotidiana i explica un motiu.",model:"Crec que estudiar amb unitats breus és útil perquè em permet adaptar-me al meu ritme."}),
U("03.03.02","Estar d’acord i discrepar","Expressar coincidència o desacord sense desqualificar.","Estic d’acord amb... manifesta acord; no hi estic d’acord expressa desacord amb una idea anterior. Entenc el teu punt de vista, però... permet reconéixer la perspectiva d’una altra persona abans d’exposar la pròpia.",[
E("Estic d’acord amb tu en este punt.","Estoy de acuerdo contigo en este punto."),
E("Entenc el teu punt de vista, però no hi estic d’acord.","Entiendo tu punto de vista, pero no estoy de acuerdo.")],[
C("Quina resposta reconeix i discrepa?",["No saps res.","Entenc el que dius, però pense una altra cosa.","Això no importa."],1,"Reconeix la idea i presenta una diferència sense atac personal."),
T("Escriu «No estoy de acuerdo» amb el pronom hi.",["No hi estic d’acord","No hi estic d'acord"],"Hi representa allò amb què no estàs d’acord.")],{prompt:"Simula un desacord sobre un pla de temps lliure i proposa una alternativa.",model:"Entenc que preferisques el cinema, però jo preferisc passejar. Podríem fer les dos coses un altre dia."}),
U("03.03.03","Justificar una preferència","Argumentar una elecció amb criteris i exemples breus.","Per a justificar una preferència, presenta l’opció, el motiu i, si pots, un exemple. Preferisc... perquè... és una estructura clara; el que més m’agrada és... destaca una característica.",[
E("Preferisc el tren perquè puc llegir durant el trajecte.","Prefiero el tren porque puedo leer durante el trayecto."),
E("El que més m’agrada és la tranquil·litat.","Lo que más me gusta es la tranquilidad.")],[
C("Quina frase conté una justificació?",["Preferisc el tren perquè puc llegir.","El tren ix a les nou.","M’agrada el tren."],0,"Perquè vincula la preferència amb un motiu."),
T("Escriu «Lo que más me gusta es la tranquilidad».",["El que més m’agrada és la tranquil·litat","El que més m'agrada és la tranquil·litat"],"El que més m’agrada destaca la qualitat preferida.")],{prompt:"Compara dues activitats, tria'n una i explica dos motius concrets.",model:"Preferisc estudiar a casa perquè hi ha menys soroll i puc fer pauses. Per exemple, puc descansar entre unitats."}),
U("03.03.04","Matisar una afirmació","Expressar incertesa, contrast i una conclusió equilibrada.","Les opinions poden ser matisades: en general, en part, fins a cert punt, potser, depén de. No totes les afirmacions han de ser absolutes. Usa d’una banda... de l’altra... per a mostrar dos aspectes.",[
E("En general, em sembla una bona proposta.","En general, me parece una buena propuesta."),
E("D’una banda és pràctic; de l’altra, costa diners.","Por un lado es práctico; por otro, cuesta dinero.")],[
C("Quina expressió reduïx una afirmació absoluta?",["Sempre i sense excepcions","En part","De cap manera"],1,"En part indica que l’acord o la validesa no és total."),
T("Escriu «Depende de la situación».",["Depén de la situació"],"Depén de expressa que el resultat varia segons les circumstàncies.")],{prompt:"Valora una proposta amb un avantatge, un inconvenient i una conclusió matisada.",model:"D’una banda, el transport públic és econòmic. De l’altra, els horaris no sempre són adequats. En general, em sembla una bona opció."})
],
"03.04":[
U("03.04.01","Descriure emocions i estats","Expressar com et sents i distingir l’estat de les característiques personals.","Estar amb un adjectiu situa un estat: estic contenta, inquieta, preocupada; sentir-se permet una descripció personal: em sent tranquil·la. Una emoció pot canviar amb el temps. No cal donar informació íntima per a practicar.",[
E("Hui em sent tranquil·la i amb energia.","Hoy me siento tranquila y con energía."),
E("Estava preocupada perquè no tenia notícies.","Estaba preocupada porque no tenía noticias.")],[
C("Quina expressió descriu un estat actual?",["Em sent tranquil·la.","Soc de Castelló.","Vaig anar al parc."],0,"Em sent + adjectiu expressa com et trobes."),
T("Escriu «Me siento tranquila».",["Em sent tranquil·la"],"Tranquil·la s’escriu amb ela geminada.")],{prompt:"Descriu dos estats emocionals ficticis i els contextos en què apareixen.",model:"Em sent contenta quan acabe una tasca. Estic inquieta quan no sé què passarà."}),
U("03.04.02","Expressar necessitats i límits","Comunicar necessitats personals amb claredat i respecte.","Una petició clara pot combinar una observació, una necessitat i una proposta: quan... em sent... necessite... Podem...? També pots dir ara no em va bé o preferisc deixar-ho per a més tard. No cal justificar tots els límits.",[
E("Necessite un moment de tranquil·litat.","Necesito un momento de tranquilidad."),
E("Ara no em va bé. Podem parlar més tard?","Ahora no me viene bien. ¿Podemos hablar más tarde?")],[
C("Quina frase expressa un límit amb una alternativa?",["No sé res.","Ara no em va bé; podem parlar demà?","Sempre fas el mateix."],1,"Indica una necessitat temporal i proposa un altre moment."),
T("Escriu «¿Podemos hablar más tarde?».",["Podem parlar més tard"],"Podem + infinitiu formula una proposta.")],{prompt:"Crea una situació fictícia on comuniques un límit i proposes una alternativa.",model:"Ara necessite descansar. No em va bé continuar la conversa. Podem parlar demà?"}),
U("03.04.03","Mostrar empatia i escoltar","Respondre a una experiència sense imposar una solució.","Pots reconéixer allò que una persona et conta amb entenc que siga difícil, gràcies per contar-m’ho o vols que t’escolte? Evita assegurar què sent exactament l’altra persona. Una pregunta oberta permet aclarir què necessita.",[
E("Entenc que siga una situació difícil.","Entiendo que sea una situación difícil."),
E("Vols que t’escolte o preferixes parlar-ne més tard?","¿Quieres que te escuche o prefieres hablar de ello más tarde?")],[
C("Quina resposta deixa espai a l’altra persona?",["Sé exactament què sents.","Vols que t’escolte?","No hauries de sentir-te així."],1,"La pregunta convida a expressar una necessitat."),
T("Escriu «Gracias por contármelo».",["Gràcies per contar-m’ho","Gràcies per contar-m'ho"],"Contar-m’ho combina l’infinitiu amb pronoms; ho representa allò que s’ha contat.")],{prompt:"Respon a una persona fictícia que explica un dia difícil. Mostra escolta i pregunta si necessita ajuda.",model:"Gràcies per contar-m’ho. Entenc que siga difícil. Vols que t’escolte o necessites alguna cosa?"}),
U("03.04.04","Resoldre un malentés","Reformular un missatge i arribar a un acord senzill.","Quan hi ha un malentés, comprova la interpretació: Si t’he entés bé...; aclareix la teua intenció: El que volia dir era...; i proposa una solució. Admetre una confusió facilita reprendre la conversa.",[
E("Si t’he entés bé, vols canviar l’hora.","Si te he entendido bien, quieres cambiar la hora."),
E("El que volia dir era que hui no puc vindre.","Lo que quería decir era que hoy no puedo venir.")],[
C("Quina expressió verifica la interpretació?",["Si t’he entés bé...","De totes maneres...","Fins demà!"],0,"Aquesta estructura permet confirmar el significat."),
T("Escriu «Lo que quería decir era que hoy no puedo».",["El que volia dir era que hui no puc"],"El que volia dir permet reformular la intenció.")],{prompt:"Simula un malentés sobre una cita i resol-lo amb una pregunta, aclariment i acord.",model:"Si t’he entés bé, pensaves que quedàvem hui. El que volia dir era demà. Podem quedar a les sis? D’acord."})
],
"03.05":[
U("03.05.01","El present de subjuntiu","Reconèixer les formes bàsiques del subjuntiu en desitjos i peticions.","El subjuntiu presenta una acció com a desitjada, possible o no afirmada com un fet. En parlar: parle, parles, parle, parlem, parleu, parlen. Formes freqüents de ser i tindre: siga, sigues, tinga, tingues. No confongues la forma parle de jo en indicatiu amb la de tercera persona en subjuntiu: el context les distingix.",[
E("Vull que parles més a poc a poc.","Quiero que hables más despacio."),
E("Espere que tingues un bon dia.","Espero que tengas un buen día.")],[
C("Completa: Espere que tu ___ temps.",["tens","tingues","tindràs"],1,"Espere que + subjuntiu: tingues."),
T("Escriu «Quiero que hables más despacio».",["Vull que parles més a poc a poc"],"Vull que requerix subjuntiu quan el subjecte canvia.")],{prompt:"Expressa dos desitjos o peticions dirigits a una altra persona.",model:"Vull que vingues demà. Espere que tingues un bon dia."}),
U("03.05.02","Desig, necessitat i valoració","Usar el subjuntiu després de verbs i expressions de necessitat.","Vull que, espere que, cal que i és important que solen introduir subjuntiu. Amb un únic subjecte, sovint s’usa l’infinitiu: vull estudiar. Amb un altre subjecte: vull que estudies. Formes útils: faça (fer), vinga (vindre), puga (poder).",[
E("Cal que arribes a temps.","Hace falta que llegues a tiempo."),
E("És important que la reunió siga breu.","Es importante que la reunión sea breve.")],[
C("Completa: Cal que ella ___ els documents.",["fa","faça","farà"],1,"Cal que + subjuntiu: faça."),
T("Escriu «Espero que puedas venir».",["Espere que pugues vindre","Espere que pugues venir"],"Espere que + pugues, subjuntiu de poder.")],{prompt:"Expressa una necessitat general i una valoració sobre una activitat.",model:"Cal que tothom arribe a temps. És important que l’activitat siga accessible."}),
U("03.05.03","Dubte i certesa","Distingir indicatiu i subjuntiu en opinions afirmatives i dubtes.","Amb crec que o pense que en afirmatiu, l’indicatiu és habitual quan presentes una creença. Amb no crec que, dubte que o és possible que, el subjuntiu és habitual perquè presentes una idea no confirmada. La tria depén també de la intenció comunicativa.",[
E("Crec que la notícia és certa.","Creo que la noticia es cierta."),
E("No crec que la notícia siga certa.","No creo que la noticia sea cierta.")],[
C("Completa: És possible que ella ___ demà.",["ve","vinga","vindrà"],1,"És possible que introdueix el subjuntiu."),
T("Escriu «No creo que sea cierto» (masculí).",["No crec que siga cert"],"No crec que + subjuntiu siga.")],{prompt:"Formula una creença, un dubte i una possibilitat sense afirmar allò que no saps.",model:"Crec que la reunió és demà. No crec que siga a les huit. És possible que comence a les nou."}),
U("03.05.04","Quan arribes i perquè pugues","Usar el subjuntiu en referències futures i finalitats.","Quan + subjuntiu pot introduir una acció futura encara no realitzada: quan arribes, telefona’m. Perquè + subjuntiu pot indicar finalitat, és a dir, per a què fem una acció. Si perquè expressa una causa afirmada, habitualment usa indicatiu.",[
E("Quan arribes a casa, avisa’m.","Cuando llegues a casa, avísame."),
E("T’ho explique perquè ho pugues entendre.","Te lo explico para que puedas entenderlo.")],[
C("Completa: Quan ___ a casa, et telefonaré.",["arribe","vaig arribar","arribava"],0,"Quan + subjuntiu arribe situa una acció futura."),
T("Escriu «Te lo explico para que puedas entenderlo».",["T’ho explique perquè ho pugues entendre","T'ho explique perquè ho pugues entendre"],"Perquè + subjuntiu expressa la finalitat.")],{prompt:"Crea una frase amb quan i una altra amb perquè de finalitat.",model:"Quan acabe la classe, t’avisaré. Prepare un esquema perquè el pugues llegir fàcilment."})
],
"03.06":[
U("03.06.01","Complement directe i indirecte","Distingir què es comunica o entrega i a qui.","El complement directe representa allò que rep l’acció; el/la/els/les i ho són pronoms habituals. El complement indirecte representa a qui va destinada l’acció: li (singular), els (plural). En Done el llibre a Anna, el llibre és directe i a Anna és indirecte.",[
E("Veig la pel·lícula. → La veig.","Veo la película. → La veo."),
E("Escric a Anna. → Li escric.","Escribo a Anna. → Le escribo.")],[
C("Quin pronom substituïx «a les amigues» en «Escric a les amigues»?",["les","els","ho"],1,"Els és el pronom de complement indirecte plural."),
T("Substituïx «a Anna» en «Done el llibre a Anna».",["Li done el llibre"],"Li representa la destinatària singular.")],{prompt:"Transforma una frase amb complement directe i una altra amb complement indirecte.",model:"Compre la revista → La compre. Telefone a Anna → Li telefone."}),
U("03.06.02","Pronoms reflexius i posició","Usar em, et, es, ens, vos/us i es, i situar els pronoms.","Els pronoms personals febles poden indicar que l’acció recau sobre la persona: em rente, et prepares, es pentina. Davant d’un verb conjugat se solen posar abans: em prepare. Amb infinitiu o imperatiu afirmatiu es posen després: preparar-me, prepara’t.",[
E("Em prepare per a eixir.","Me preparo para salir."),
E("Prepara’t amb temps.","Prepárate con tiempo.")],[
C("Quina forma és correcta en imperatiu afirmatiu?",["Et prepara","Prepara’t","Prepara et"],1,"L’imperatiu afirmatiu porta el pronom darrere."),
T("Escriu «Me preparo».",["Em prepare"],"Em precedix el verb conjugat en primera persona.")],{prompt:"Descriu dos accions personals i dona una instrucció afirmativa amb un pronom reflexiu.",model:"Em rente i em vestisc. Prepara’t amb temps."}),
U("03.06.03","Infinitiu, imperatiu i negació","Col·locar pronoms davant o darrere del verb segons l’estructura.","Amb un verb conjugat, el pronom normalment precedix: el compre. Amb infinitiu: comprar-lo; amb imperatiu afirmatiu: compra’l. En una perífrasi com vull comprar-lo, també és possible el vull comprar. L’imperatiu negatiu porta el pronom davant: no el compres.",[
E("Vull comprar-lo. / El vull comprar.","Quiero comprarlo."),
E("Compra’l. / No el compres.","Cómpralo. / No lo compres.")],[
C("Tria la forma de prohibició correcta.",["No compra’l","No el compres","No compres-lo"],1,"En l’imperatiu negatiu el pronom va davant."),
T("Escriu «Cómpralo» referit a un llibre.",["Compra’l","Compra'l"],"L’imperatiu afirmatiu porta el pronom el darrere amb apòstrof.")],{prompt:"Transforma una frase amb el llibre en desig, instrucció afirmativa i prohibició.",model:"El vull comprar. Compra’l. No el compres."}),
U("03.06.04","Combinacions senzilles de pronoms","Reconèixer combinacions freqüents sense repetir complements.","Quan dos complements ja són coneguts, poden combinar-se pronoms: Em dones el llibre? → Me’l dones?; Li dones el llibre? → Li’l dones? En valencià estàndard són habituals li’l, li la, li’ls i li les. Ho, en i hi tenen combinacions pròpies que practicarem gradualment.",[
E("Em presentes la teua amiga? → Me la presentes?","¿Me presentas a tu amiga? → ¿Me la presentas?"),
E("Li dones el llibre? → Li’l dones?","¿Le das el libro? → ¿Se lo das?")],[
C("Quina forma substituïx «el llibre» en «Em dones el llibre?»?",["Me’l dones?","Em la dones?","Li dones?"],0,"Me’l combina em i el."),
T("Transforma «Li dones la clau?» amb dos pronoms.",["Li la dones"],"Li és indirecte i la representa la clau.")],{prompt:"Fes tres preguntes curtes substituint un objecte ja conegut per pronoms.",model:"Em dones el llibre? Me’l dones? Li dones la clau? Li la dones?"})
],
"03.07":[
U("03.07.01","El condicional simple","Parlar de possibilitats i accions hipotètiques.","El condicional regular es forma amb l’infinitiu i les terminacions -ia, -ies, -ia, -íem, -íeu, -ien. Alguns verbs tenen una arrel irregular: tindria, faria, podria, aniria.",[
E("Viatjaria més sovint.","Viajaría más a menudo."),E("Amb més temps, faria un curs de fotografia.","Con más tiempo, haría un curso de fotografía.")],[
C("Completa: Nosaltres ___ a viure prop de la mar.",["aniríem","aniria","aniré"],0,"Aniríem és el condicional de la primera persona plural."),
T("Escriu «Yo tendría más tiempo».",["Jo tindria més temps","Tindria més temps"],"Tindre → tindria.")],{prompt:"Escriu tres coses que faries amb més temps.",model:"Llegiria més, aprendria a cuinar i visitaria altres pobles."}),
U("03.07.02","Consells i peticions","Formular suggeriments i peticions amb cortesia.","Amb el condicional pots suavitzar una petició o proposar una opció sense imposar-la. Usa podries, voldria, hauries de o seria convenient.",[
E("Podries explicar-m’ho una altra vegada?","¿Podrías explicármelo otra vez?"),E("Jo descansaria un poc abans de continuar.","Yo descansaría un poco antes de continuar.")],[
C("Quina petició és més cortesa?",["Calla.","Parla més baix!","Podries parlar més baix, per favor?"],2,"El condicional presenta la petició com una possibilitat."),
T("Escriu «Me gustaría reservar una mesa».",["M’agradaria reservar una taula","M'agradaria reservar una taula"],"M’agradaria + infinitiu expressa un desig.")],{prompt:"Formula una petició, un consell i una proposta.",model:"Podries enviar-me l’adreça? Hauries de descansar. Podríem quedar demà."}),
U("03.07.03","Hipòtesis possibles i imaginades","Distingir una condició realista d’una situació imaginària.","Amb si + present i futur es planteja una possibilitat oberta. Amb si + imperfet de subjuntiu i condicional es presenta una hipòtesi imaginada: si tinguera, si poguera, si fora.",[
E("Si tinc temps, vindré.","Si tengo tiempo, vendré."),E("Si tinguera temps, vindria.","Si tuviera tiempo, vendría.")],[
C("Completa la hipòtesi: Si poguera, ___ més sovint.",["viatge","viatjaria","viatjava"],1,"Poguera combina amb el condicional viatjaria."),
T("Escriu «Si tuviera dinero, viajaría».",["Si tinguera diners, viatjaria"],"Tinguera és l’imperfet de subjuntiu de tindre.")],{prompt:"Imagina dos escenaris i explica què faries.",model:"Si visquera prop de la mar, passejaria cada matí. Si poguera triar, treballaria des de casa."}),
U("03.07.04","Negociar alternatives","Proposar solucions i valorar-ne les conseqüències.","Quan negocies, identifica el problema, proposa una alternativa i pregunta l’opinió de l’altra persona. Les fórmules què et semblaria si…? i en eixe cas… ajuden a fer avançar la conversa.",[
E("Què et semblaria si canviàrem l’hora?","¿Qué te parecería si cambiáramos la hora?"),E("En eixe cas, podríem quedar més tard.","En ese caso, podríamos quedar más tarde.")],[
C("Quina resposta proposa una alternativa?",["No puc vindre a les sis.","Podríem quedar a les set.","Ahir vaig quedar a les set."],1,"Podríem introduïx una solució."),
T("Escriu «En ese caso, sería mejor esperar».",["En eixe cas, seria millor esperar","En aquest cas, seria millor esperar","En aquell cas, seria millor esperar"],"Seria millor permet valorar una alternativa.")],{prompt:"Simula una conversa per canviar una cita sense imposar la teua preferència.",model:"—No puc a les sis. —Què et semblaria si quedàrem a les set? —Em va bé. —Perfecte, fins després!"})
],
"03.08":[
U("03.08.01","La vida en comunitat","Descriure necessitats i recursos del barri.","Per parlar d’un entorn compartit pots usar veïnat, espais públics, serveis, associació i convivència. Distinguix què hi ha, què falta i què es podria millorar.",[
E("Al barri hi ha una biblioteca pública.","En el barrio hay una biblioteca pública."),E("Ens calen més espais tranquils.","Necesitamos más espacios tranquilos.")],[
C("Quina frase identifica una necessitat?",["Hi ha una plaça.","Ens cal un centre de salut.","Ahir vaig al mercat."],1,"Ens cal expressa necessitat."),
T("Escriu «En el barrio falta una biblioteca».",["Al barri falta una biblioteca","Al barri hi falta una biblioteca"],"Faltar indica alguna cosa necessària que no hi ha.")],{prompt:"Descriu el teu barri i suggerix una millora.",model:"Al meu barri hi ha comerços i un parc. Ens cal un autobús més freqüent."}),
U("03.08.02","Drets, deures i normes","Diferenciar una obligació, una prohibició i un dret.","Cal + infinitiu i s’ha de + infinitiu expressen obligació general. No es pot indica prohibició; tindre dret a expressa un dret.",[
E("Cal respectar el descans del veïnat.","Hay que respetar el descanso del vecindario."),E("Totes les persones tenen dret a participar.","Todas las personas tienen derecho a participar.")],[
C("Quina frase expressa una prohibició?",["Es pot entrar.","No es pot fumar ací.","Cal saludar."],1,"No es pot indica que una acció no està permesa."),
T("Escriu «Hay que cuidar los espacios comunes».",["Cal cuidar els espais comuns","S’han de cuidar els espais comuns","S'han de cuidar els espais comuns"],"Cal + infinitiu és una construcció impersonal.")],{prompt:"Redacta tres normes de convivència i justifica’n una.",model:"Cal escoltar les altres persones. No es pot deixar fem a terra. Tothom té dret al descans."}),
U("03.08.03","Diversitat i respecte","Expressar desacord sense desqualificar.","En una discussió, separa la persona de la seua opinió. Pots reconéixer un punt de vista i explicar el teu amb entenc que, tot i això o des del meu punt de vista.",[
E("Entenc el teu punt de vista, però no el compartisc.","Entiendo tu punto de vista, pero no lo comparto."),E("Ens convé escoltar totes les propostes.","Nos conviene escuchar todas las propuestas.")],[
C("Quina resposta mostra desacord respectuós?",["No tens ni idea.","No ho veig igual; puc explicar-te per què?","No vull que parles."],1,"La resposta expressa desacord i obri el diàleg."),
T("Escriu «No comparto tu opinión».",["No compartisc la teua opinió"],"Compartisc és la primera persona de compartir.")],{prompt:"Expressa desacord amb una proposta fictícia i presenta una alternativa.",model:"Entenc la proposta, però crec que hi ha una altra opció. Podríem consultar el veïnat abans de decidir."}),
U("03.08.04","Participar en una reunió","Demanar el torn, aportar idees i resumir acords.","En una reunió pots demanar el torn amb puc afegir una cosa?, introduir una idea amb propose que… i resumir amb hem acordat que… .",[
E("Propose que aprofitem la sala del centre cultural.","Propongo que aprovechemos la sala del centro cultural."),E("Hem acordat reunir-nos el mes que ve.","Hemos acordado reunirnos el mes que viene.")],[
C("Quina fórmula resumix una decisió compartida?",["Supose que…","Hem acordat que…","No sabia que…"],1,"Hem acordat introduïx una decisió."),
T("Escriu «¿Puedo añadir una cosa?».",["Puc afegir una cosa"],"Afegir significa añadir.")],{prompt:"Imagina una reunió del barri: demana la paraula, proposa una acció i resumix l’acord.",model:"Puc afegir una cosa? Propose que plantem arbres. Hem acordat presentar la proposta a l’associació."})
],
"03.09":[
U("03.09.01","Dispositius i aplicacions","Explicar l’ús de ferramentes digitals.","Per descriure una acció digital usa verbs com encendre, descarregar, guardar, adjuntar, iniciar sessió i compartir. L’estructura per a + infinitiu indica la finalitat.",[
E("Guarde els documents en una carpeta.","Guardo los documentos en una carpeta."),E("Utilitze esta aplicació per a estudiar.","Utilizo esta aplicación para estudiar.")],[
C("Què fas quan poses un arxiu en un correu?",["L’adjunte.","L’apague.","El telefone."],0,"Adjuntar és afegir un arxiu al missatge."),
T("Escriu «He guardado el archivo».",["He guardat l’arxiu","He guardat l'arxiu","He guardat el fitxer"],"Arxiu i fitxer són formes vàlides.")],{prompt:"Explica per a què utilitzes tres ferramentes digitals.",model:"Utilitze el mòbil per a comunicar-me, l’agenda per a organitzar-me i l’ordinador per a estudiar."}),
U("03.09.02","Explicar un procés","Donar instruccions ordenades i comprensibles.","Ordena les accions amb primer, després, a continuació i finalment. Usa una forma verbal coherent: infinitius en llistes o imperatius quan et dirigixes a una persona.",[
E("Primer, obri l’aplicació.","Primero, abre la aplicación."),E("A continuació, selecciona el document.","A continuación, selecciona el documento.")],[
C("Quin connector indica l’últim pas?",["Finalment","Abans","Mentrestant"],0,"Finalment tanca la seqüència."),
T("Escriu «Después, guarda el documento».",["Després, guarda el document","Després guarda el document"],"Guarda és l’imperatiu de guardar.")],{prompt:"Explica en quatre passos com guardar un document en una carpeta.",model:"Primer, obri el document. Després, tria l’opció de guardar. Selecciona la carpeta i, finalment, confirma."}),
U("03.09.03","Incidències i ajuda","Descriure un problema tècnic i demanar ajuda.","Per explicar una incidència, indica què volies fer, què ha passat i què has provat. Usa no funciona, no he pogut, apareix un avís i he intentat.",[
E("He intentat obrir el document, però no he pogut.","He intentado abrir el documento, pero no he podido."),E("Em podries ajudar a resoldre el problema?","¿Podrías ayudarme a resolver el problema?")],[
C("Quina frase descriu un intent fallit?",["El document és blau.","He intentat obrir-lo, però no s’ha obert.","Demà el llegiré."],1,"La frase indica l’acció i el resultat."),
T("Escriu «No he podido iniciar sesión».",["No he pogut iniciar sessió"],"El participi de poder és pogut.")],{prompt:"Descriu una incidència senzilla i demana ajuda amb cortesia.",model:"Bon dia. He intentat enviar un document, però apareix un avís. Em podríeu ajudar, per favor?"}),
U("03.09.04","Informació digital","Resumir informació i distingir fets d’opinions.","Una notícia pot contindre fets, valoracions i afirmacions pendents de comprovar. Usa segons el text, l’autora afirma que, no sabem si i cal comprovar.",[
E("Segons el text, la biblioteca obrirà dilluns.","Según el texto, la biblioteca abrirá el lunes."),E("No sabem si la informació està actualitzada.","No sabemos si la información está actualizada.")],[
C("Quina frase presenta una opinió?",["La biblioteca obri a les nou.","Crec que l’horari és poc pràctic.","El cartell diu que obri a les nou."],1,"Crec que introduïx una valoració."),
T("Escriu «Hay que comprobar la información».",["Cal comprovar la informació","S’ha de comprovar la informació","S'ha de comprovar la informació"],"Comprovar és verificar.")],{prompt:"Llig una notícia curta i separa un fet d’una opinió.",model:"Segons el text, el servei començarà en gener. L’autora creu que serà útil. Cal comprovar la data."})
],
"03.10":[
U("03.10.01","Afegir i ordenar idees","Connectar idees en un text breu.","A més, també i així mateix afegixen informació. En primer lloc, després i finalment organitzen el discurs. Tria connectors pel seu significat i evita repetir-los sense necessitat.",[
E("És pràctic i, a més, és econòmic.","Es práctico y, además, es económico."),E("En primer lloc, explicaré el problema.","En primer lugar, explicaré el problema.")],[
C("Quin connector afig informació?",["A més","Malgrat això","Per tant"],0,"A més introduïx una idea addicional."),
T("Escriu «Además, es muy útil».",["A més, és molt útil","A més és molt útil"],"A més equival a además.")],{prompt:"Presenta dues raons a favor d’una activitat amb connectors d’addició.",model:"En primer lloc, és gratuïta. A més, ens permet conéixer gent."}),
U("03.10.02","Contrast i concessió","Expressar un contrast o una dificultat que no impedix el resultat.","Però i en canvi indiquen contrast. Encara que introduïx una concessió; tot i això relaciona una dificultat amb un resultat inesperat.",[
E("És car; en canvi, dura molts anys.","Es caro; en cambio, dura muchos años."),E("Estava cansada. Tot i això, vaig acabar la faena.","Estaba cansada. Aun así, terminé el trabajo.")],[
C("Completa: Feia fred. ___, vam eixir.",["Per això","Tot i això","A més"],1,"Tot i això indica que vam eixir malgrat el fred."),
T("Escriu «Es difícil, pero es posible».",["És difícil, però és possible","És difícil però és possible"],"Però marca contrast.")],{prompt:"Descriu una decisió amb un avantatge i un inconvenient.",model:"El tren és més tranquil, però tarda més. Tot i això, preferisc anar en tren."}),
U("03.10.03","Causa i conseqüència","Justificar idees i relacionar fets.","Perquè i ja que introduïxen una causa. Per això, per tant i així doncs introduïxen una conseqüència. Observa quin fet explica l’altre.",[
E("No he eixit perquè plovia.","No he salido porque llovía."),E("Plovia; per això no he eixit.","Llovía; por eso no he salido.")],[
C("Completa: No hi havia places. ___, vam buscar un altre lloc.",["En canvi","Per això","Encara que"],1,"Per això introduïx la conseqüència."),
T("Escriu «No he venido porque estaba enferma».",["No he vingut perquè estava malalta"],"Perquè introduïx el motiu.")],{prompt:"Explica una decisió amb una causa i una conseqüència.",model:"Estava cansada perquè havia treballat molt. Per això, vaig decidir descansar."}),
U("03.10.04","Construir un text coherent","Organitzar una introducció, un desenvolupament i un tancament.","Un text coherent té un tema identificable, idees relacionades i un final que recupera el punt principal. Usa referències clares: esta situació, eixa proposta, el problema o els pronoms quan el referent és inequívoc.",[
E("La proposta és interessant. Esta iniciativa pot beneficiar tot el barri.","La propuesta es interesante. Esta iniciativa puede beneficiar a todo el barrio."),E("En conclusió, considere que val la pena provar-ho.","En conclusión, considero que merece la pena intentarlo.")],[
C("Quina expressió és adequada per a tancar un text?",["En conclusió","En primer lloc","A continuació"],0,"En conclusió marca el tancament."),
T("Escriu «En resumen, necesitamos más tiempo».",["En resum, necessitem més temps","En resum necessitem més temps"],"En resum presenta una síntesi.")],{prompt:"Escriu un text de cinc frases: tema, dues raons, contrast i conclusió.",model:"M’agradaria que el barri tinguera més arbres. En primer lloc, donen ombra. A més, milloren l’espai públic. És cert que cal cuidar-los. En conclusió, pense que val la pena."})
],
"03.11":[
U("03.11.01","Missatges informals","Escriure missatges breus a persones conegudes.","Un missatge informal pot començar amb Hola! o Com va? i acabar amb Fins prompte! o Una abraçada. Identifica el motiu del missatge i el que esperes de la persona destinatària.",[
E("Hola, Laia! Et ve de gust quedar demà?","¡Hola, Laia! ¿Te apetece quedar mañana?"),E("Ja em diràs. Una abraçada!","Ya me dirás. ¡Un abrazo!")],[
C("Quin comiat és propi d’un missatge informal?",["Atentament","Una abraçada!","A qui corresponga"],1,"Una abraçada és una fórmula pròxima."),
T("Escriu «¿Te va bien el viernes?».",["Et va bé divendres","Et va bé el divendres"],"Et va bé servix per a negociar una data.")],{prompt:"Escriu a una amiga per a proposar-li un pla i confirmar l’hora.",model:"Hola! Et ve de gust anar al cinema divendres? Podríem quedar a les sis. Ja em diràs. Una abraçada!"}),
U("03.11.02","El correu formal","Redactar un correu amb registre adequat.","Un correu formal inclou assumpte, salutació, motiu, petició i comiat. Usa un tractament coherent: vosté o vostés quan siga apropiat. Evita abreviatures informals.",[
E("Benvolguda directora, em pose en contacte amb vosté per a demanar informació.","Estimada directora, me pongo en contacto con usted para solicitar información."),E("Gràcies per la seua atenció. Atentament, Anna.","Gracias por su atención. Atentamente, Anna.")],[
C("Quina fórmula és adequada per a un correu formal?",["Ei, què passa?","Em pose en contacte amb vosté per a…","Besets!"],1,"Em pose en contacte és una obertura formal."),
T("Escriu «Gracias por su atención».",["Gràcies per la seua atenció"],"Seua concorda amb atenció.")],{prompt:"Redacta un correu formal breu per a demanar informació sobre un curs.",model:"Bon dia, voldria rebre informació sobre els horaris del curs. Em podrien indicar també el termini d’inscripció? Gràcies per la seua atenció. Atentament, Anna."}),
U("03.11.03","Sol·licituds i reclamacions","Descriure un problema i sol·licitar una resposta.","En una reclamació, presenta fets concrets, explica la conseqüència i indica què demanes. Mantín un registre respectuós amb fórmules com sol·licite que… i agrairia que… .",[
E("El dia 12 vaig rebre un producte defectuós.","El día 12 recibí un producto defectuoso."),E("Sol·licite que revisen la incidència.","Solicito que revisen la incidencia.")],[
C("Quina frase formula una petició clara?",["Això és terrible!","Sol·licite que em canvien el producte.","No diré res."],1,"Sol·licite que + subjuntiu explicita la solució demanada."),
T("Escriu «Me gustaría recibir una respuesta».",["M’agradaria rebre una resposta","M'agradaria rebre una resposta"],"Rebre significa recibir.")],{prompt:"Escriu una reclamació fictícia de quatre frases: fet, problema, petició i comiat.",model:"Bon dia. Ahir vaig rebre un producte danyat i no el puc utilitzar. Sol·licite que me’l canvien. Gràcies per la seua atenció."}),
U("03.11.04","Respondre i confirmar","Respondre a una invitació o comunicació amb el registre adequat.","Comença acusant recepció o agraint el missatge. Respon les preguntes, confirma les dades i, si cal, planteja una alternativa. Revisa noms, dates i hora abans d’enviar.",[
E("Gràcies pel seu missatge. Li confirme l’assistència.","Gracias por su mensaje. Le confirmo la asistencia."),E("Malauradament, no hi podré assistir.","Lamentablemente, no podré asistir.")],[
C("Quina resposta confirma l’assistència?",["Li confirme que assistiré a la reunió.","No sé on és la reunió.","No podré vindre."],0,"Assistiré confirma una acció futura."),
T("Escriu «¿Podríamos cambiar la fecha?».",["Podríem canviar la data"],"Podríem presenta una alternativa cortesa.")],{prompt:"Respon a una invitació formal proposant canviar l’hora.",model:"Bon dia, gràcies per la invitació. Puc assistir a la reunió, però tinc un compromís a les deu. Podríem canviar l’hora? Atentament, Anna."})
],
"03.12":[
U("03.12.01","Repàs: comprensió escrita","Identificar la idea principal i una inferència en un text connectat.","Llig: «L’any passat, Laia va començar a treballar en un poble. Al principi li costava conéixer gent perquè vivia lluny del centre. Després es va apuntar a una associació. Ara participa en activitats del veïnat i, si tinguera més temps, col·laboraria en altres projectes.» Identifica els canvis, la causa i una hipòtesi.",[
E("Al principi li costava conéixer gent.","Al principio le costaba conocer gente."),E("Si tinguera més temps, col·laboraria.","Si tuviera más tiempo, colaboraría.")],[
C("Quin és el canvi principal de Laia?",["Ha deixat de treballar.","S’ha integrat més en la comunitat.","Ha canviat de poble."],1,"L’associació i les activitats mostren que participa més."),
T("Completa amb una paraula del text: Si ___ més temps, col·laboraria.",["tinguera"],"La condició imaginada usa l’imperfet de subjuntiu.")],{prompt:"Resumix el text en tres frases i explica què li ha facilitat la integració.",model:"Laia va començar a treballar en un poble. Al principi coneixia poca gent. Gràcies a una associació, ara participa en la comunitat."}),
U("03.12.02","Repàs: comprensió oral","Comprendre el motiu i les condicions d’un missatge oral.","Escolta els dos missatges si hi ha una veu de valencià o català disponible al dispositiu. Si no n’hi ha, usa la transcripció del botó de suport. Primer busca la idea principal, després els detalls.",[
E("Hem hagut d’ajornar l’activitat.","Hemos tenido que aplazar la actividad."),E("En cas que ploga, ens reunirem dins.","En caso de que llueva, nos reuniremos dentro.")],[
C("Per què han ajornat l’activitat?",["Per l’oratge.","Per falta de participants.","Perquè han canviat de lloc."],0,"El missatge indica que l’oratge és el motiu."),
T("A quina hora començarà la reunió? Escriu l’hora en lletres.",["A les sis","Les sis","Sis"],"El missatge indica les sis.")],{prompt:"Torna a escoltar o llegir els missatges i conta amb les teues paraules què passarà.",model:"L’activitat s’ha ajornat perquè es preveu pluja. La reunió serà a les sis, dins del centre cultural."}),
U("03.12.03","Repàs: expressió escrita","Redactar un text connectat amb una finalitat clara.","Tria una situació: una experiència personal o una petició formal. Escriu entre 80 i 120 paraules. Organitza el text en paràgrafs, usa connectors i revisa els temps verbals. La qualitat de la comunicació és més important que no cometre cap errada.",[
E("Tot i això, l’experiència va ser positiva.","Aun así, la experiencia fue positiva."),E("Agrairia que m’enviaren més informació.","Agradecería que me enviaran más información.")],[
C("Quin criteri ajuda a construir un text coherent?",["Usar sempre el present.","Relacionar idees i mantindre un tema clar.","Escriure frases sense connexió."],1,"La coherència depén del tema i la relació entre idees."),
T("Escriu «Por eso, me gustaría participar».",["Per això, m’agradaria participar","Per això m’agradaria participar","Per això, m'agradaria participar"],"Per això indica conseqüència i m’agradaria expressa desig.")],{prompt:"Escriu un correu per a demanar informació sobre una activitat, explica el teu interés i proposa un horari alternatiu.",model:"Bon dia, m’agradaria participar en les activitats del centre cultural perquè fa temps que vull conéixer altres persones amb els mateixos interessos. He llegit la informació del programa, però no he trobat els horaris de totes les sessions. Em podrien indicar quins dies se celebra el taller? Els dimarts treballe de vesprada; per això, si fora possible, preferiria assistir-hi un dijous. També voldria saber si cal portar algun material i si encara queden places disponibles. Agrairia que m’enviaren més informació. Moltes gràcies per la seua atenció. Atentament, Anna."}),
U("03.12.04","Repàs: expressió oral i balanç","Mantindre una conversa i valorar les competències B1.","Prepara una intervenció d’un o dos minuts sobre un tema conegut: situa una experiència, expressa l’opinió, justifica-la i planteja una hipòtesi. Si et bloqueges, reformula amb és a dir, vull dir que o deixa’m pensar. El balanç és orientatiu, no una certificació oficial.",[
E("Des del meu punt de vista, és una bona idea.","Desde mi punto de vista, es una buena idea."),E("Si poguera, ho faria d’una altra manera.","Si pudiera, lo haría de otra manera.")],[
C("Quina expressió ajuda a reformular?",["És a dir…","En cap lloc…","L’any passat…"],0,"És a dir introduïx una explicació alternativa."),
T("Escriu «Si pudiera, lo haría».",["Si poguera, ho faria","Si poguera ho faria"],"Poguera + faria construeix una hipòtesi.")],{prompt:"Parla durant un o dos minuts sobre alguna cosa que has aprés, per què t’interessa i què faries en el futur. Després valora quines competències necessites reforçar.",model:"Fa uns mesos vaig començar a aprendre valencià. Al principi entenia molt, però em costava parlar. Ara puc explicar experiències i donar la meua opinió. Si tinguera més oportunitats, practicaria amb altres persones. En conclusió, vull continuar aprenent al meu ritme."})
]
};
const listening=groups["03.12"][1].questions;
listening[0].audio="Bon dia. Hem hagut d’ajornar l’activitat de dissabte perquè es preveu molta pluja. Vos avisarem quan tinguem una nova data.";
listening[1].audio="La reunió del veïnat començarà a les sis. En cas que ploga, ens reunirem dins del centre cultural.";
for(const level of window.NHV_CURRICULUM)for(const m of level.modules)if(groups[m.id])m.units=groups[m.id];
})();
