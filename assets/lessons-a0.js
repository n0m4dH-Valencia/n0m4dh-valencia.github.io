/* NHV · A0 Activació. Contingut original, pensat per a alumnat amb comprensió receptiva. */
(()=>{"use strict";
const C=(prompt,options,answer,feedback)=>({type:"choice",prompt,options,answer,feedback});
const T=(prompt,answer,feedback)=>({type:"text",prompt,answer,feedback});
const E=(va,es,note="")=>({va,es,note});
const U=(id,title,goal,explanation,examples,questions,practice)=>({id,title,goal,explanation,examples,questions,practice,minutes:5});
const groups={
"00.01":[
U("00.01.01","Què entens quan lliges?","Reconocer el sentido global de un texto breve sin traducir palabra por palabra.","Diagnóstico inicial: lee primero las frases en valenciano y responde sin consultar el modelo. Si no sabes algo, no pasa nada: el resultado nos orienta, no te califica.",[
E("La botiga obri a les nou i tanca a les dos.","La tienda abre a las nueve y cierra a las dos."),
E("Hui fa fred, però demà farà sol.","Hoy hace frío, pero mañana hará sol.")],[
C("La biblioteca està tancada els diumenges. ¿Cuándo no puedes entrar?",["Los lunes","Los domingos","Los sábados"],1,"Els diumenges = los domingos; tancada = cerrada."),
C("Porte un paraigua perquè plou. ¿Por qué lleva un paraguas?",["Porque hace sol","Porque va de viaje","Porque llueve"],2,"Perquè plou = porque llueve.")],{prompt:"Lee: «La reunió serà demà a les deu.» Explica en castellano qué has entendido sin mirar ninguna fuente.",model:"La reunión será mañana a las diez."}),
U("00.01.02","Què entens quan escoltes?","Comprobar tu comprensión auditiva de frases cotidianas.","Escucha las grabaciones en valenciano del curso. Intenta escuchar antes de leer. Si alguna grabación está pendiente, puedes pedir a alguien que hable valenciano que la lea; hacerla solo como lectura no evalúa comprensión auditiva.",[
E("Bon dia! Vols un café?","¡Buenos días! ¿Quieres un café?"),
E("El tren eixirà a les huit.","El tren saldrá a las ocho.")],[
C("Escucha: «La consulta és el dimarts de matí.» ¿Cuándo es la consulta?",["El martes por la mañana","El jueves por la tarde","Hoy por la noche"],0,"Dimarts = martes; de matí = por la mañana."),
C("Escucha: «No he trobat les claus.» ¿Qué no ha encontrado?",["Las gafas","Las llaves","Los libros"],1,"Les claus = las llaves.")],{prompt:"Escucha «Torna a casa abans de les sis» y explica lo que significa. Si no hubo audio, selecciona «Necessite practicar» y repite cuando tengas una voz o una persona que lea.",model:"Vuelve a casa antes de las seis."}),
U("00.01.03","Què pots escriure?","Detectar qué estructuras puedes producir de forma autónoma.","Comprender una palabra no significa necesariamente poder escribirla. Responde antes de consultar el modelo; se conservan los acentos porque forman parte de la escritura.",[
E("Bona vesprada.","Buenas tardes."),
E("Visc a Castelló.","Vivo en Castellón.")],[
T("Escribe «Buenos días» en valenciano.",["Bon dia"],"Bon dia es el saludo de la mañana."),
T("Escribe «Muchas gracias» en valenciano.",["Moltes gràcies"],"Moltes gràcies lleva acento grave en gràcies.")],{prompt:"Escribe tres frases sobre ti: cómo te llamas, dónde vives y una cosa que te gusta. No mires el modelo hasta intentarlo.",model:"Em dic Maria. Visc a Castelló. M’agrada llegir."}),
U("00.01.04","Què pots dir?","Observar qué puedes expresar oralmente sin depender de un guion.","La producción oral requiere recuperar palabras y construir frases en tiempo real. No se grabará ni se calificará tu voz. Di las siguientes frases primero por tu cuenta y después compara con los ejemplos.",[
E("Em dic Maria.","Me llamo María."),
E("Entenc el valencià, però encara em costa parlar-lo.","Entiendo el valenciano, pero aún me cuesta hablarlo.")],[
C("¿Qué expresión sirve para indicar que no entiendes?",["No ho entenc.","No tinc pressa.","Bona nit."],0,"No ho entenc = no lo entiendo."),
C("¿Cómo dices que estás aprendiendo valenciano?",["Estic aprenent valencià.","Estic a casa.","Vull aigua."],0,"Estic aprenent valencià expresa una acción en desarrollo.")],{prompt:"Preséntate en voz alta durante 20 segundos. Habla sin mirar los ejemplos, incluso si necesitas pausas. Después repite con apoyo.",model:"Bon dia. Em dic Maria, visc a Castelló i estic aprenent valencià."}),
U("00.01.05","El meu punt de partida","Distinguir comprensión, escritura y habla y elegir un objetivo pequeño.","No hay una única nota que describa tu perfil lingüístico. Puedes entender mucho y necesitar práctica para hablar o escribir. El resumen del módulo muestra los ejercicios acertados al primer intento y tu autoevaluación, sin equivaler a un examen de nivel.",[
E("Entenc molt, però parle poc.","Entiendo mucho, pero hablo poco."),
E("Vull practicar cinc minuts cada dia que puga.","Quiero practicar cinco minutos cada día que pueda.")],[
C("Si entiendes un texto pero no consigues escribir una respuesta, ¿qué competencia necesita más práctica?",["Comprensión lectora","Producción escrita","Ninguna"],1,"La comprensión y la producción pueden progresar a ritmos distintos."),
C("¿Cuál es un objetivo útil y concreto?",["Hablar perfectamente mañana","Evitar todos los errores","Presentarme con dos frases en valenciano"],2,"Un paso breve y observable ayuda a activar lo que ya conoces.")],{prompt:"Anota un objetivo concreto para A0. Escoge algo que puedas comprobar por ti misma.",model:"En acabar A0, em presentaré en valencià amb tres frases."})
],
"00.02":[
U("00.02.01","Les vocals obertes i tancades","Identificar la diferencia entre e/o abiertas y cerradas.","El valenciano tiene habitualmente siete vocales tónicas: a, i, u y dos grados de apertura para e y o. Cuando una e u o lleva acento escrito, el grave (è, ò) señala apertura y el agudo (é, ó), cierre. No todas las vocales tónicas llevan tilde; no deduzcas la apertura de las que no la llevan solo por su escritura.",[
E("cafè · també","café · también","è abierta / é cerrada"),
E("açò · camió","esto · camión","ò abierta / ó cerrada")],[
C("¿Qué vocal tónica tiene acento grave y es abierta?",["é","è","i"],1,"è indica e abierta."),
C("¿Cuál de estas palabras contiene una o abierta marcada con acento?",["camió","açò","també"],1,"En açò, ò indica o abierta.")],{prompt:"Escucha y repite despacio cafè, també, açò y camió. Abre un poco más la boca en las vocales abiertas; no fuerces la voz.",model:"cafè → també · açò → camió. Compara los pares."}),
U("00.02.02","Ny i ll","Reconocer dos grafías frecuentes y practicarlas oralmente.","Ny representa el sonido habitual de la ñ castellana. Ll representa tradicionalmente un sonido lateral palatal, aunque la pronunciación varía entre hablantes; no confundas su grafía con y o ny.",[
E("any · muntanya","año · montaña","ny"),
E("lluna · llibre","luna · libro","ll")],[
T("Escribe «año» en valenciano.",["any"],"Any termina en ny."),
C("¿Cuál es la grafía valenciana de «libro»?",["libre","llibre","nyibre"],1,"Llibre se escribe con ll inicial.")],{prompt:"Di dos veces «Un any, una muntanya, la lluna i un llibre». Pronuncia despacio, manteniendo las diferencias que reconozcas.",model:"Un any, una muntanya, la lluna i un llibre."}),
U("00.02.03","S, ss, c i ç","Reconocer grafías frecuentes del sonido s y evitar confusiones ortográficas.","Entre vocales, la s simple suele representar una s sonora, como en casa; ss representa una s sorda, como en passar. C ante e/i y ç ante a/o/u o al final pueden representar s sorda. Hay variación dialectal y pronunciaciones apitxades; aprende primero la grafía normativa.",[
E("casa · passar","casa · pasar","s / ss"),
E("cinc · plaça · braç","cinco · plaza · brazo","c / ç")],[
C("¿Qué palabra tiene ss entre vocales?",["casa","passar","plaça"],1,"Passar se escribe con ss entre vocales."),
T("Escribe «plaza» en valenciano.",["plaça"],"Plaça lleva ç ante a.")],{prompt:"Lee en voz alta «A casa, en la plaça, passen cinc persones». Compara casa y passen sin exigir una pronunciación idéntica a la voz artificial.",model:"A casa, en la plaça, passen cinc persones."}),
U("00.02.04","R, rr i h","Reconocer la vibrante simple, la múltiple y la h muda.","Entre vocales, r suele ser simple y rr múltiple; al inicio de palabra, r suele ser múltiple. La h normalmente no representa un sonido. La pronunciación de la r final puede variar según la zona.",[
E("cara · carro","cara · carro","r simple / rr múltiple"),
E("hora · hui","hora · hoy","h muda")],[
C("¿Cuál tiene rr entre vocales?",["cara","carro","hora"],1,"Carro lleva rr para la vibrante múltiple."),
T("Escribe «hoy» en valenciano.",["hui"],"Hui se escribe con h, aunque sea muda.")],{prompt:"Practica «cara, carro, hora, hui» y después di «Hui és una bona hora per a practicar».",model:"Hui és una bona hora per a practicar."}),
U("00.02.05","Qu, gu i la dièresi","Identificar cuándo se pronuncia la u en determinadas grafías.","En que/qui y gue/gui, la u normalmente no suena; mantiene el sonido de q/g ante e/i. La diéresis (ü) indica que la u sí se pronuncia en combinaciones como güe/güi y qüe/qüi. No confundir la diéresis con un acento tónico.",[
E("qui · guitarra","quién · guitarra","u muda"),
E("aigües · qüestió","aguas · cuestión","ü pronunciada")],[
C("¿En cuál se pronuncia la u por llevar diéresis?",["guitarra","qui","aigües"],2,"Aigües lleva ü y la u se pronuncia."),
T("Escribe «cuestión» en valenciano.",["qüestió"],"Qüestió lleva diéresis en ü y acento agudo en ó.")],{prompt:"Repite «qui, guitarra, aigües, qüestió». Identifica cuáles tienen sonido u.",model:"U muda en qui y guitarra; u pronunciada en aigües y qüestió."})
],
"00.03":[
U("00.03.01","Paraules transparents","Aprovechar palabras parecidas sin traducir mecánicamente.","Muchas palabras castellanas y valencianas comparten origen. La terminación castellana -ción corresponde a menudo a -ció: es un patrón útil, no una regla universal. Recupera la forma valenciana completa y su acento.",[
E("informació · situació","información · situación"),
E("comunicació · educació","comunicación · educación")],[
C("¿Cuál es «información»?",["informació","informacion","informacióne"],0,"Informació termina en -ció."),
T("Escribe «educación» en valenciano.",["educació"],"Educació mantiene la terminación -ció.")],{prompt:"Di y escribe una frase que contenga informació. El modelo es una posibilidad, no la única respuesta.",model:"Necessite més informació."}),
U("00.03.02","Articles i plural","Reconocer los artículos más frecuentes y formar plurales básicos.","Los artículos definidos básicos son el, la, els, les. Ante vocal, el y la se apostrofan en muchos casos: l’ordinador, l’amiga. Hay excepciones que veremos más adelante. Muchos plurales terminan en -s; algunas palabras cambian -a por -es.",[
E("el llibre → els llibres","el libro → los libros"),
E("la casa → les cases","la casa → las casas"),
E("l’amiga → les amigues","la amiga → las amigas")],[
C("Completa: ___ cases.",["els","les","la"],1,"Cases es un plural femenino: les cases."),
T("Escribe «el ordenador» en valenciano.",["l’ordinador","l'ordinador"],"L'ordinador lleva el artículo apostrofado.")],{prompt:"Elige tres objetos cercanos y nómbralos con su artículo en valenciano.",model:"El llibre, la taula, l’ordinador."}),
U("00.03.03","Paraules del dia a dia","Activar equivalentes cotidianos que no se parecen tanto al castellano.","Algunas palabras no tienen una correspondencia transparente. Apréndelas en pares ligados a situaciones reales, no como listas largas.",[
E("hui · demà · ahir","hoy · mañana · ayer"),
E("ací · allí · ara","aquí · allí · ahora"),
E("aigua · faena","agua · trabajo/tarea")],[
T("Escribe «mañana» (el día siguiente).",["demà"],"Demà lleva acento grave."),
C("Quina paraula significa «ahora»?",["ací","ahir","ara"],2,"Ara = ahora; ací = aquí; ahir = ayer.")],{prompt:"Completa en voz alta: «Hui estic ací. Demà...». Puedes cambiar la última frase.",model:"Hui estic ací. Demà estaré a casa."}),
U("00.03.04","Verbs que ja necessites","Activar cinco formas verbales de uso muy frecuente.","No memorices todavía conjugaciones completas. Empieza por las formas de primera persona que te permiten pedir, explicar y actuar: soc, tinc, vull, puc, vaig.",[
E("Soc de Castelló. Tinc un llibre.","Soy de Castellón. Tengo un libro."),
E("Vull aigua. Puc vindre. Vaig a casa.","Quiero agua. Puedo venir. Voy a casa.")],[
C("¿Qué forma significa «puedo»?",["tinc","puc","vull"],1,"Puc = puedo."),
T("Escribe «Quiero agua».",["Vull aigua"],"Vull aigua es una petición básica.")],{prompt:"Di tres frases sobre ti utilizando tinc, vull y puc.",model:"Tinc temps. Vull aprendre. Puc practicar."}),
U("00.03.05","No tot es traduïx literalment","Detectar las interferencias y aprender expresiones como unidades.","Una traducción palabra por palabra puede sonar poco natural. Aprender grupos de palabras ayuda a producir expresiones habituales. Las formas pueden variar por contexto y zona: compara significado, no solo parecido visual.",[
E("Tinc fam.","Tengo hambre."),
E("Tinc fred. Em fa mal el cap.","Tengo frío. Me duele la cabeza."),
E("Bon profit!","¡Que aproveche!")],[
C("¿Cuál es la expresión habitual para «tengo hambre»?",["Tinc fam.","Soc fam.","Faig fam."],0,"Tinc fam expresa hambre."),
T("Escribe «Tengo frío».",["Tinc fred"],"Tinc fred es la construcción habitual.")],{prompt:"Construye una frase para expresar una necesidad real de hoy.",model:"Tinc fam i vull esmorzar."})
],
"00.04":[
U("00.04.01","Saludar i acomiadar-se","Iniciar y terminar una interacción breve con confianza.","Utiliza saludos completos en lugar de traducir palabra a palabra. Bon dia, bona vesprada y bona nit se adaptan al momento; hola y fins després funcionan en muchos contextos.",[
E("Bon dia! Com estàs?","¡Buenos días! ¿Cómo estás?"),
E("Molt bé, gràcies. Fins després!","Muy bien, gracias. ¡Hasta luego!")],[
C("¿Cómo saludas por la tarde?",["Bon dia","Bona vesprada","Fins demà"],1,"Bona vesprada es el saludo de la tarde."),
T("Escribe «Hasta mañana».",["Fins demà"],"Fins demà es una despedida.")],{prompt:"Representa un saludo y una despedida con dos turnos, en voz alta.",model:"—Bon dia! Com estàs? —Molt bé, gràcies. Fins després!"}),
U("00.04.02","Presentar-te","Construir una presentación personal de tres frases.","Combina tres piezas útiles: em dic + nombre, soc de + procedencia, visc a + lugar. Puedes elegir qué información compartir. No necesitas una frase perfecta para comunicarte.",[
E("Em dic Maria.","Me llamo María."),
E("Soc de València. Visc a Castelló.","Soy de Valencia. Vivo en Castellón.")],[
C("¿Cómo dices «Me llamo...»?",["Em dic…","Tinc…","Vaig…"],0,"Em dic introduce tu nombre."),
T("Escribe «Vivo en Castellón» usando el topónimo valenciano.",["Visc a Castelló"],"Visc a Castelló: el verbo es visc y la preposición, a.")],{prompt:"Preséntate con tres frases reales o ficticias: nombre, procedencia y residencia.",model:"Em dic Maria. Soc de València. Visc a Castelló."}),
U("00.04.03","Dir el que entens i no entens","Expresar tu nivel de comprensión y pedir ayuda lingüística.","Puedes mantener la interacción en valenciano incluso cuando una parte no se entiende. Entenc... / No ho entenc... permite explicar el estado; Pots repetir? te ayuda a pedir apoyo.",[
E("Entenc el valencià, però parle poc.","Entiendo el valenciano, pero hablo poco."),
E("Pots repetir, per favor?","¿Puedes repetir, por favor?")],[
C("¿Qué dices si no entiendes algo?",["No ho entenc.","No tinc temps.","Adeu."],0,"No ho entenc expresa falta de comprensión."),
T("Escribe «¿Puedes repetir?»",["Pots repetir"],"Pots repetir? es una petición directa; per favor añade cortesía.")],{prompt:"Imagina que alguien habla demasiado rápido. Responde en valenciano y pide que hable más despacio.",model:"No ho he entés. Pots parlar més a poc a poc, per favor?"}),
U("00.04.04","Demanar alguna cosa","Utilizar una estructura sencilla para pedir algo educadamente.","Vull + nombre o infinitivo sirve para decir qué quieres. En una petición, m’agradaria + nombre o infinitivo, per favor y gràcies ayudan a sonar cortés.",[
E("Vull un café, per favor.","Quiero un café, por favor."),
E("M’agradaria comprar pa.","Me gustaría comprar pan.")],[
C("¿Qué expresión es una petición cortés?",["M’agradaria un café, per favor.","Soc un café.","No ho entenc."],0,"M’agradaria y per favor forman una petición cortés."),
T("Escribe «Quiero pan, por favor».",["Vull pa, per favor","Vull pa per favor"],"Vull pa, per favor es una petición simple.")],{prompt:"Simula pedir algo en una cafetería o tienda. Cierra la interacción dando las gracias.",model:"Bon dia. Vull un café, per favor. Moltes gràcies!"}),
U("00.04.05","Una conversa de principi a fi","Integrar saludo, presentación, petición, reparación y despedida.","Las conversaciones se construyen por bloques pequeños. Saluda, expresa una necesidad, pide aclaración si hace falta y termina con una despedida. Tu objetivo es mantener el intercambio, no traducir mentalmente cada palabra.",[
E("Bon dia! Em dic Maria i estic aprenent valencià.","¡Buenos días! Me llamo María y estoy aprendiendo valenciano."),
E("Pots repetir, per favor? Moltes gràcies. Fins després!","¿Puedes repetir, por favor? Muchas gracias. ¡Hasta luego!")],[
C("¿Qué orden permite una interacción natural?",["Acomiadar-se → saludar → demanar","Saludar → demanar → donar les gràcies → acomiadar-se","Demanar → acomiadar-se → saludar"],1,"Saludo, petición, agradecimiento y despedida forman una secuencia clara."),
T("Escribe «Estoy aprendiendo valenciano».",["Estic aprenent valencià"],"Estic aprenent valencià expresa lo que estás haciendo ahora.")],{prompt:"Haz una conversación de 30–60 segundos: saludo, presentación, petición de aclaración, agradecimiento y despedida. Repítela reduciendo el apoyo del modelo.",model:"—Bon dia! Em dic Maria i estic aprenent valencià. —Molt de gust! —Pots parlar més a poc a poc, per favor? —Sí, clar. —Moltes gràcies. Fins després!"})
]};
const listening=groups["00.01"][1].questions;
listening[0].prompt="Escolta. ¿Cuándo es la consulta?";
listening[0].audio="La consulta és el dimarts de matí.";
listening[1].prompt="Escolta. ¿Qué no ha encontrado?";
listening[1].audio="No he trobat les claus.";
for(const level of window.NHV_CURRICULUM)for(const m of level.modules)if(groups[m.id])m.units=groups[m.id];
})();
