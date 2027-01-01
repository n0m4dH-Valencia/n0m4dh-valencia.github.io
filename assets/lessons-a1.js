/* NHV · A1 Iniciació. Microunitats de comunicació bàsica. */
(()=>{"use strict";
const C=(prompt,options,answer,feedback)=>({type:"choice",prompt,options,answer,feedback});
const T=(prompt,answer,feedback)=>({type:"text",prompt,answer,feedback});
const E=(va,es,note="")=>({va,es,note});
const U=(id,title,goal,explanation,examples,questions,practice)=>({id,title,goal,explanation,examples,questions,practice,minutes:5});
const groups={
"01.01":[
U("01.01.01","Bon dia, com estàs?","Saludar y preguntar por el estado de otra persona.","Asocia cada saludo a su contexto. Bon dia se usa por la mañana o al iniciar una interacción; bona vesprada por la tarde y bona nit por la noche. Com estàs? es una pregunta informal; Com està? es de tratamiento formal.",[
E("Bon dia! Com estàs?","¡Buenos días! ¿Cómo estás?"),E("Bona vesprada. Com està?","Buenas tardes. ¿Cómo está usted?")],[
C("Tria la salutació de la vesprada.",["Bona nit","Bona vesprada","Fins demà"],1,"Bona vesprada es el saludo de la tarde."),
T("Escribe «¿Cómo estás?» (tú).",["Com estàs"],"Estàs corresponde a tu y lleva acento grave.")],{prompt:"Saluda a una persona conocida y después a una desconocida. Cambia el tratamiento.",model:"Bon dia! Com estàs? / Bona vesprada. Com està?"}),
U("01.01.02","Gràcies i per favor","Usar expresiones básicas de cortesía y reparación.","Per favor acompaña una petición. Gràcies agradece y de res responde al agradecimiento. Perdona (tú) o perdone (usted) permiten disculparse o llamar la atención.",[
E("Perdona, pots ajudar-me, per favor?","Perdona, ¿puedes ayudarme, por favor?"),E("Moltes gràcies! —De res.","¡Muchas gracias! —De nada.")],[
C("Algú et diu «Gràcies». Què respons?",["De res","Bon profit","Bona nit"],0,"De res responde a un agradecimiento."),
T("Escribe «Por favor».",["Per favor"],"Per favor: dos palabras.")],{prompt:"Representa una petición de ayuda con saludo, per favor, gràcies y respuesta.",model:"Perdona, pots ajudar-me, per favor? Moltes gràcies! —De res."}),
U("01.01.03","Com et dius?","Presentarte y preguntar por el nombre.","El verbo dir-se cambia según la persona: em dic (yo), et dius (tú), es diu (él/ella/usted). El pronombre va delante de la forma verbal. Molt de gust sirve para responder a una presentación.",[
E("Com et dius? —Em dic Laia.","¿Cómo te llamas? —Me llamo Laia."),E("Ella es diu Anna. Molt de gust!","Ella se llama Anna. ¡Mucho gusto!")],[
C("Completa: Jo ___ dic Pau.",["et","es","em"],2,"Em corresponde a la primera persona singular."),
T("Escribe «¿Cómo te llamas?»",["Com et dius"],"Com et dius? usa et con dius.")],{prompt:"Di tu nombre y pregunta el nombre a otra persona. Después presenta a una tercera persona ficticia.",model:"Em dic Laia. Com et dius? Ella es diu Anna."}),
U("01.01.04","Una primera trobada","Encadenar una presentación breve y una despedida.","Una interacción básica puede organizarse en cuatro turnos: salutació → nom → resposta → comiat. Usa frases cortas y deja espacio a la respuesta de otra persona.",[
E("Hola! Em dic Marta. I tu?","¡Hola! Me llamo Marta. ¿Y tú?"),E("Molt de gust. Fins després!","Mucho gusto. ¡Hasta luego!")],[
C("Quina expressió és un comiat?",["Molt de gust","Fins després","Com et dius?"],1,"Fins després es una despedida."),
T("Escribe «Mucho gusto».",["Molt de gust"],"Molt de gust se usa al conocer a alguien.")],{prompt:"Haz una conversación de cuatro turnos con alguien que conoces por primera vez.",model:"—Hola, em dic Marta. I tu? —Em dic Joan. —Molt de gust! —Igualment. Fins després!"})
],
"01.02":[
U("01.02.01","Jo, tu, ell, ella","Relacionar pronombres personales con las personas del discurso.","Jo = yo, tu = tú, ell/ella = él/ella, nosaltres = nosotros/as, vosaltres = vosotros/as, ells/elles = ellos/ellas. Vosté y vostés son tratamientos formales. El pronombre puede omitirse cuando el verbo deja clara la persona.",[
E("Jo soc de Castelló. Tu vius ací.","Yo soy de Castellón. Tú vives aquí."),E("Nosaltres parlem valencià. Elles també.","Nosotras hablamos valenciano. Ellas también.")],[
C("Quin pronom correspon a «vosotras»?",["Nosaltres","Vosaltres","Elles"],1,"Vosaltres se refiere a las personas a las que hablas."),
T("Escribe el pronombre «yo».",["Jo"],"Jo es el pronombre de primera persona singular.")],{prompt:"Señala a personas imaginarias y di jo, tu, ella, nosaltres, vosaltres y elles.",model:"Jo soc Laia. Tu eres Pau. Nosaltres som amigues."}),
U("01.02.02","D’on eres?","Expresar procedencia y nacionalidad con concordancia básica.","Ser de + lugar indica procedencia. Los gentilicios pueden variar en género y número: valencià/valenciana, francés/francesa. Usa el topónimo valenciano cuando corresponda.",[
E("D’on eres? —Soc de València.","¿De dónde eres? —Soy de Valencia."),E("Ella és valenciana. Ell és francés.","Ella es valenciana. Él es francés.")],[
C("Completa: Ella és ___.",["valencià","valenciana","valencians"],1,"Valenciana concuerda en femenino singular."),
T("Escribe «Soy de Castellón».",["Soc de Castelló"],"Soc de Castelló indica procedencia.")],{prompt:"Di de dónde eres y pregunta a otra persona de dónde es.",model:"Soc de València. D’on eres? Eres valenciana?"}),
U("01.02.03","Quants anys tens?","Decir la edad usando tindre y anys.","Para la edad se utiliza tindre + número + anys: tinc, tens, té. No se expresa con ser. Any se escribe con ny. Pregunta Quants anys tens? de manera informal.",[
E("Quants anys tens? —Tinc vint anys.","¿Cuántos años tienes? —Tengo veinte años."),E("La meua amiga té trenta anys.","Mi amiga tiene treinta años.")],[
C("Completa: Jo ___ trenta anys.",["soc","tinc","té"],1,"Tinc es la primera persona de tindre."),
T("Escribe «Tengo veinte años» (el número en letras).",["Tinc vint anys"],"Vint = veinte; anys = años.")],{prompt:"Di tu edad o una edad ficticia y pregunta la de otra persona.",model:"Tinc trenta anys. I tu, quants anys tens?"}),
U("01.02.04","On vius i què fas?","Explicar dónde vives y una ocupación o actividad.","Viure a + localidad expresa residencia. Per a dir què fas, usa una frase sencilla: treballe..., estudie..., soc... . Las profesiones pueden tener distintas formas de género.",[
E("On vius? —Visc a Benlloc.","¿Dónde vives? —Vivo en Benlloc."),E("Què fas? —Treballe en una botiga.","¿Qué haces? —Trabajo en una tienda.")],[
C("Què significa «estudie»?",["Vivo","Estudio","Trabajo"],1,"Estudie es la primera persona del verbo estudiar."),
T("Escribe «Vivo en Valencia».",["Visc a València"],"Visc a València: verbo viure y preposición a.")],{prompt:"Prepara una presentación de tres frases: nombre, residencia y actividad (real o ficticia).",model:"Em dic Anna. Visc a Castelló. Estudie valencià."})
],
"01.03":[
U("01.03.01","El, la, els, les","Elegir el artículo definido según género y número.","El artículo definido identifica algo conocido: el (masculino singular), la (femenino singular), els (masculino plural), les (femenino plural). Aprende siempre el sustantivo con el artículo.",[
E("el carrer → els carrers","la calle → las calles","carrer es masculino en valenciano"),E("la taula → les taules","la mesa → las mesas")],[
C("Completa: ___ taules.",["Els","El","Les"],2,"Taules es femenino plural: les taules."),
T("Escribe «la casa».",["La casa"],"La es el artículo femenino singular.")],{prompt:"Nombra cuatro objetos de tu entorno con sus artículos.",model:"El telèfon, la porta, els llibres i les cadires."}),
U("01.03.02","Un, una i l’apòstrof","Usar artículos indefinidos y reconocer la elisión.","Un y una introducen un elemento no identificado; uns y unes, varios. El y la adoptan l’ ante muchas palabras que comienzan con vocal o h muda. Excepción frecuente: la informació, porque la i inicial es átona.",[
E("un llibre · una cadira","un libro · una silla"),E("l’amiga · l’hora · la informació","la amiga · la hora · la información")],[
C("Completa: ___ hora.",["La","L’","El"],1,"L’hora lleva apóstrofo ante h muda."),
T("Escribe «una silla».",["Una cadira"],"Cadira es femenino: una cadira.")],{prompt:"Contrasta una cosa nueva y una conocida: un objeto primero, el mismo objeto después.",model:"Tinc un llibre. El llibre és nou."}),
U("01.03.03","Masculí i femení","Reconocer el género gramatical y formar adjetivos básicos.","El género del sustantivo condiciona el artículo y, en muchos casos, el adjetivo. Algunos adjetivos añaden -a para el femenino; otros cambian menos o tienen una sola forma. Aprende cada palabra en contexto.",[
E("un llibre nou · una cadira nova","un libro nuevo · una silla nueva"),E("un carrer gran · una plaça gran","una calle grande · una plaza grande","gran no cambia en singular")],[
C("Completa: una casa ___.",["nou","nova","nous"],1,"Casa es femenino singular: nova."),
T("Escribe «una plaza grande».",["Una plaça gran"],"Gran tiene la misma forma en masculino y femenino singular.")],{prompt:"Describe dos objetos, uno masculino y otro femenino, con un adjetivo.",model:"Un telèfon nou i una taula nova."}),
U("01.03.04","Singular i plural","Aplicar la concordancia de número en grupos nominales.","Muchas palabras forman el plural con -s. Las acabadas en -a suelen cambiar a -es: casa → cases. Hay cambios ortográficos y otros plurales que aprenderemos por familias léxicas.",[
E("el llibre nou → els llibres nous","el libro nuevo → los libros nuevos"),E("la cadira nova → les cadires noves","la silla nueva → las sillas nuevas")],[
C("Tria el plural de «la casa nova».",["les cases noves","els cases nous","la cases nova"],0,"Artículo, sustantivo y adjetivo concuerdan."),
T("Escribe «los libros nuevos».",["Els llibres nous"],"Llibres y nous son plurales masculinos.")],{prompt:"Convierte dos grupos nominales del singular al plural en voz alta.",model:"Una taula gran → unes taules grans. Un llibre nou → uns llibres nous."})
],
"01.04":[
U("01.04.01","El present dels verbs en -ar","Conjugar parlar y usar el presente para acciones habituales.","En valenciano, el presente de parlar sigue este patrón: parle, parles, parla, parlem, parleu, parlen. El patrón se aplica a muchos verbos en -ar, como estudiar o treballar.",[
E("Jo parle valencià. Tu parles castellà.","Yo hablo valenciano. Tú hablas castellano."),E("Nosaltres treballem. Elles treballen.","Nosotras trabajamos. Ellas trabajan.")],[
C("Completa: Nosaltres ___ valencià.",["parle","parlem","parlen"],1,"Parlem corresponde a nosaltres."),
T("Escribe «Yo estudio valenciano» (incluye el pronombre).",["Jo estudie valencià"],"Estudie es la primera persona del presente valenciano.")],{prompt:"Conjuga parlar en voz alta y di tres frases con personas distintas.",model:"Jo parle. Tu parles. Ella parla. Nosaltres parlem. Vosaltres parleu. Elles parlen."}),
U("01.04.02","Verbs en -er, -re i -ir","Reconocer tres modelos frecuentes del presente.","No todos los verbos comparten terminaciones. Como referencia: perdre → perd, perds, perd, perdem, perdeu, perden; córrer → córrec, corres, corre, correm, correu, corren; dormir → dorm, dorms, dorm, dormim, dormiu, dormen; llegir → llig, lliges, llig, llegim, llegiu, lligen. Aprende por modelos, no como una regla única.",[
E("Jo perd el tren. Nosaltres perdem el tren.","Yo pierdo el tren. Nosotros perdemos el tren."),E("Ella corre. Nosaltres correm.","Ella corre. Nosotros corremos."),E("Ella dorm. Vosaltres dormiu. Jo llig.","Ella duerme. Vosotras dormís. Yo leo.")],[
C("Completa: Nosaltres ___ huit hores.",["dorm","dormim","dormen"],1,"Dormim corresponde a nosaltres."),
T("Escribe «Yo leo un libro» con jo.",["Jo llig un llibre"],"Llig es la forma de primera persona de llegir.")],{prompt:"Elige un verbo que usas a menudo y crea dos frases en presente.",model:"Jo llig un llibre. Nosaltres llegim cada dia."}),
U("01.04.03","Ser, estar i tindre","Distinguir identidad, estado y posesión en frases simples.","Ser identifica o caracteriza: soc, eres, és, som, sou, són. Estar expresa estados o situaciones: estic, estàs, està, estem, esteu, estan. Tindre expresa posesión, edad y algunas sensaciones: tinc, tens, té, tenim, teniu, tenen.",[
E("Soc professora. Estic cansada.","Soy profesora. Estoy cansada."),E("Tinc un llibre. Ella té fam.","Tengo un libro. Ella tiene hambre.")],[
C("Completa: Hui jo ___ cansada.",["soc","estic","tinc"],1,"Estic expresa un estado."),
T("Escribe «Tengo un libro».",["Tinc un llibre"],"Tinc expresa posesión.")],{prompt:"Di una frase sobre quién eres, cómo estás y qué tienes.",model:"Soc estudiant. Estic contenta. Tinc temps."}),
U("01.04.04","Vull, puc i vaig","Construir intenciones, posibilidades y desplazamientos.","Combina voler y poder con un infinitivo: vull aprendre, puc llegir. Anar expresa desplazamiento: vaig a casa. Formas útiles: vull/vols/vol; puc/pots/pot; vaig/vas/va.",[
E("Vull aprendre valencià.","Quiero aprender valenciano."),E("Puc anar a casa. Ella va al mercat.","Puedo ir a casa. Ella va al mercado.")],[
C("Completa: Tu ___ ajudar-me?",["puc","pots","pot"],1,"Pots es la segunda persona de poder."),
T("Escribe «Voy a casa».",["Vaig a casa"],"Vaig expresa desplazamiento en primera persona.")],{prompt:"Expresa qué quieres hacer, qué puedes hacer y adónde vas.",model:"Vull estudiar. Puc practicar. Vaig a la biblioteca."})
],
"01.05":[
U("01.05.01","La família","Nombrar familiares y personas significativas sin presupuestos sobre la familia.","Aprende el vocabulario con su artículo: mare, pare, germà/germana, fill/filla, avi/àvia. Puedes describir familias reales o ficticias; no hace falta compartir datos personales.",[
E("La mare, el pare, els fills.","La madre, el padre, los hijos."),E("Tinc una germana i un germà.","Tengo una hermana y un hermano.")],[
C("Què significa «la filla»?",["La hija","La madre","La hermana"],0,"Filla = hija."),
T("Escribe «Tengo una hermana».",["Tinc una germana"],"Germana = hermana.")],{prompt:"Nombra tres personas de una familia real o inventada.",model:"Tinc una germana, una filla i un avi."}),
U("01.05.02","El meu, la meua, els meus, les meues","Usar posesivos valencianos con concordancia.","Los posesivos concuerdan con lo poseído, no con la persona que posee: el meu germà, la meua germana, els meus germans, les meues germanes. Para tú: teu, teua, teus, teues; para él/ella: seu, seua, seus, seues.",[
E("La meua mare · el meu pare","Mi madre · mi padre"),E("Les teues amigues · els seus llibres","Tus amigas · sus libros")],[
C("Completa: ___ germana.",["El meu","La meua","Els meus"],1,"Germana es femenino singular: la meua."),
T("Escribe «mi amiga».",["La meua amiga"],"La meua concuerda con amiga.")],{prompt:"Presenta a dos personas utilizando meu/meua y teu/teua.",model:"La meua amiga es diu Anna. Com es diu la teua amiga?"}),
U("01.05.03","Com és?","Describir características personales con adjetivos sencillos.","Para describir a una persona usa ser + adjetivo. Recuerda la concordancia: alta/alt, simpàtica/simpàtic, tranquil·la/tranquil. Evita juzgar personas por características; practica con descripciones neutras.",[
E("Ella és tranquil·la. Ell és simpàtic.","Ella es tranquila. Él es simpático."),E("Les meues amigues són simpàtiques.","Mis amigas son simpáticas.")],[
C("Completa: Ella és ___.",["simpàtic","simpàtica","simpàtics"],1,"Simpàtica concuerda con ella."),
T("Escribe «Ella es alta».",["Ella és alta"],"És lleva acento; alta concuerda en femenino.")],{prompt:"Describe a una persona ficticia con dos adjetivos o características.",model:"És alta i tranquil·la. És una persona amable."}),
U("01.05.04","Amistats i relacions","Expresar vínculos y actividades compartidas.","Una persona puede ser una amiga, un amic, una companya o un company. Amb indica compañía. Quedar amb algú sirve para organizar un encuentro; eixir amb algú puede referirse a salir en compañía, según el contexto.",[
E("Laia és la meua amiga.","Laia es mi amiga."),E("Quede amb les meues amigues demà.","He quedado con mis amigas mañana.")],[
C("Quina paraula significa «con»?",["sense","amb","per"],1,"Amb expresa compañía."),
T("Escribe «Con mi amiga».",["Amb la meua amiga"],"Amb la meua amiga expresa compañía.")],{prompt:"Explica con quién haces una actividad cotidiana, real o inventada.",model:"Quede amb una amiga. Anem a passejar."})
],
"01.06":[
U("01.06.01","Els nombres del zero al vint","Reconocer y producir los números básicos.","Aprende primero 0–10: zero, u, dos, tres, quatre, cinc, sis, set, huit, nou, deu. De 11 a 20: onze, dotze, tretze, catorze, quinze, setze, dèsset, díhuit, dènou, vint. En ciertos contextos aparece un/una como numeral ante un sustantivo.",[
E("Cinc llibres i huit cadires.","Cinco libros y ocho sillas."),E("Tinc dènou anys.","Tengo diecinueve años.")],[
C("Quin nombre és «huit»?",["6","8","9"],1,"Huit = ocho."),
T("Escribe el número 16 en letras.",["setze"],"Setze = dieciséis.")],{prompt:"Cuenta de cero a veinte en voz alta. Después di tres números al azar.",model:"Zero, u, dos, tres, quatre, cinc, sis, set, huit, nou, deu, onze, dotze, tretze, catorze, quinze, setze, dèsset, díhuit, dènou, vint."}),
U("01.06.02","Del vint al cent","Construir números de dos cifras y reconocer los guiones.","Las decenas son vint, trenta, quaranta, cinquanta, seixanta, setanta, huitanta, noranta, cent. Entre decenas y unidades se usa guion. En la serie del veinte aparece -i-: vint-i-u, vint-i-dos. El resto: trenta-dos, quaranta-cinc.",[
E("Vint-i-cinc · trenta-dos","Veinticinco · treinta y dos"),E("Seixanta-dos · noranta-nou","Sesenta y dos · noventa y nueve")],[
C("Tria la forma de 25.",["vint-cinc","vint-i-cinc","vint i cinc"],1,"La serie del veinte utiliza -i- con guiones."),
T("Escribe 42 en letras.",["quaranta-dos"],"Quaranta-dos: guion entre decena y unidad.")],{prompt:"Di tres precios o edades inventados que estén entre 20 y 100.",model:"Vint-i-tres euros, cinquanta anys i huitanta-nou euros."}),
U("01.06.03","Els dies, els mesos i les dates","Expresar fechas sencillas en valenciano.","Días: dilluns, dimarts, dimecres, dijous, divendres, dissabte, diumenge. Meses: gener, febrer, març, abril, maig, juny, juliol, agost, setembre, octubre, novembre, desembre. Los días y meses se escriben generalmente en minúscula. Fecha: el 19 d’agost.",[
E("Hui és dilluns.","Hoy es lunes."),E("El meu aniversari és el 19 d’agost.","Mi cumpleaños es el 19 de agosto.")],[
C("Quin dia correspon a «miércoles»?",["dijous","dimecres","dimarts"],1,"Dimecres = miércoles."),
T("Escribe «el 5 de mayo» (con cifra).",["el 5 de maig"],"Maig = mayo.")],{prompt:"Di qué día es hoy y una fecha significativa, real o ficticia.",model:"Hui és dimarts. La cita és el 12 de juny."}),
U("01.06.04","Quina hora és?","Preguntar y decir la hora con expresiones habituales.","És la una; són les dos, les tres... Para minutos, una forma muy habitual en valenciano es «les tres i deu», «les tres i quart», «les tres i mitja», «les quatre menys quart». Para una cita: a la una, a les huit.",[
E("Són les tres i mitja.","Son las tres y media."),E("La cita és a les huit i quart.","La cita es a las ocho y cuarto.")],[
C("Quina hora és «les quatre menys quart»?",["4:15","4:30","3:45"],2,"Un cuarto antes de las cuatro = 3:45."),
T("Escribe «Son las dos y media».",["Són les dos i mitja"],"Són les dos i mitja es la forma habitual en valenciano.")],{prompt:"Di tres horas de tu rutina, una en punto, una y media y una menos cuarto.",model:"Em desperte a les huit. Dine a la una i mitja. Són les set menys quart."})
],
"01.07":[
U("01.07.01","Les habitacions de casa","Nombrar los espacios principales de una vivienda.","Asocia los nombres con espacios reales: la cuina, el bany, el menjador, el dormitori, la sala d’estar i el balcó. Habitació puede referirse a una estancia o dormitorio, según el contexto.",[
E("La cuina i el menjador.","La cocina y el comedor."),E("El bany està al costat del dormitori.","El baño está al lado del dormitorio.")],[
C("On prepares el menjar?",["A la cuina","Al bany","Al balcó"],0,"Cuina = cocina."),
T("Escribe «el baño».",["el bany"],"Bany se escribe con ny.")],{prompt:"Recorre mentalmente tu casa, o una ficticia, y nombra cuatro espacios.",model:"La cuina, el bany, el menjador i el dormitori."}),
U("01.07.02","Els mobles i els objectes","Nombrar muebles y objetos cotidianos con su artículo.","Aprende los objetos por escenas: en el dormitorio, el llit i l’armari; en el comedor, la taula i les cadires; cerca de la entrada, la porta i les claus.",[
E("El llit i l’armari són al dormitori.","La cama y el armario están en el dormitorio."),E("La taula té quatre cadires.","La mesa tiene cuatro sillas.")],[
C("Què significa «el llit»?",["La cama","La mesa","La puerta"],0,"Llit = cama, masculino en valenciano."),
T("Escribe «las sillas».",["les cadires"],"Cadira → cadires; les es femenino plural.")],{prompt:"Mira tu entorno y di cinco objetos en valenciano sin traducirlos primero en la mente.",model:"El llit, l’armari, la taula, la cadira i la porta."}),
U("01.07.03","Hi ha o està?","Distinguir existencia y localización de objetos.","Hi ha indica que algo existe o está presente: hi ha una taula. Para situar un objeto conocido puedes usar estar o ser según el contexto: les claus estan a la taula. De momento, practica hi ha + objeto nuevo y està/estan + ubicación.",[
E("Hi ha una cadira a la cuina.","Hay una silla en la cocina."),E("Les claus estan a la taula.","Las llaves están en la mesa.")],[
C("Completa: ___ tres llibres a l’habitació.",["Hi ha","És","Tinc que"],0,"Hi ha indica existencia y no cambia con el plural."),
T("Escribe «Hay una mesa».",["Hi ha una taula"],"Hi ha es la expresión de existencia.")],{prompt:"Describe una habitación con dos frases de existencia y una de ubicación.",model:"Hi ha un llit i una cadira. La cadira està a la vora de la finestra."}),
U("01.07.04","Davant, darrere, damunt i davall","Situar objetos mediante relaciones espaciales.","Davant de = delante de; darrere de = detrás de; damunt de = encima de; davall de = debajo de; al costat de = al lado de. Con el artículo el aparece la contracción del: damunt del llibre.",[
E("El telèfon està damunt de la taula.","El teléfono está encima de la mesa."),E("La cadira està al costat del llit.","La silla está al lado de la cama.")],[
C("Quina expressió significa «debajo de»?",["damunt de","darrere de","davall de"],2,"Davall de significa debajo de."),
T("Escribe «al lado de la mesa».",["al costat de la taula"],"Al costat de indica proximidad.")],{prompt:"Coloca dos objetos y descríbelos oralmente sin mirar el modelo.",model:"El llibre està damunt de la taula. El telèfon està al costat del llibre."})
],
"01.08":[
U("01.08.01","La rutina del matí","Describir acciones habituales del inicio del día.","Usa verbos de acción en presente y en primera persona. Me desperte, m’alce, em rente, em vestisc son formas pronominales; desdejune o esmorce pueden designar comidas de la mañana según la costumbre y el momento.",[
E("Em desperte i m’alce a les huit.","Me despierto y me levanto a las ocho."),E("Em rente, em vestisc i desdejune.","Me lavo, me visto y desayuno.")],[
C("Completa: Jo ___ desperte a les set.",["et","em","es"],1,"Em corresponde a jo."),
T("Escribe «Me despierto a las ocho».",["Em desperte a les huit"],"Em desperte + a les huit.")],{prompt:"Explica tres acciones de tu mañana en el orden habitual.",model:"Em desperte a les huit. M’alce i desdejune."}),
U("01.08.02","El migdia, la vesprada i la nit","Organizar actividades en momentos del día.","Els moments del dia son el matí, el migdia, la vesprada y la nit. Usa de matí / al matí, a migdia, de vesprada / a la vesprada y de nit / a la nit según el contexto.",[
E("De matí estudie. A migdia dine.","Por la mañana estudio. Al mediodía como."),E("De vesprada passege. A la nit sope.","Por la tarde paseo. Por la noche ceno.")],[
C("Quin verb correspon a la cena?",["dinar","sopar","desdejunar"],1,"Sopar = cenar."),
T("Escribe «Por la tarde paseo», usando de vesprada.",["De vesprada passege"],"De vesprada + passege.")],{prompt:"Divide tu día en cuatro partes y di una actividad para cada una.",model:"De matí estudie, a migdia dine, de vesprada passege i a la nit sope."}),
U("01.08.03","Sempre, sovint, de vegades, mai","Expresar frecuencia de una actividad.","Sempre = siempre; sovint = a menudo; de vegades = a veces; mai = nunca. La frecuencia puede situarse antes o después del verbo. Con mai después del verbo, la estructura negativa habitual lleva no: No menge mai això.",[
E("Sempre desdejune a casa.","Siempre desayuno en casa."),E("De vegades llig. No fume mai.","A veces leo. No fumo nunca.")],[
C("Quina expressió significa «a veces»?",["sempre","mai","de vegades"],2,"De vegades expresa frecuencia ocasional."),
T("Escribe «Siempre estudio».",["Sempre estudie","Estudie sempre"],"Sempre expresa una frecuencia habitual.")],{prompt:"Di una actividad que haces siempre, otra de vez en cuando y una que no haces nunca.",model:"Sempre llig de matí, de vegades passege i no fume mai."}),
U("01.08.04","M’agrada i no m’agrada","Expresar gustos mediante agradar.","Con agradar, la cosa que gusta determina el número del verbo: m’agrada + singular o infinitivo; m’agraden + plural. No m’agrada expresa desagrado. A mi m’agrada permite enfatizar la persona.",[
E("M’agrada llegir. M’agrada la música.","Me gusta leer. Me gusta la música."),E("M’agraden els llibres.","Me gustan los libros.")],[
C("Completa: M’___ les plantes.",["agrada","agraden","agrade"],1,"Les plantes es plural: agraden."),
T("Escribe «Me gusta leer».",["M'agrada llegir","M’agrada llegir"],"M’agrada + infinitivo.")],{prompt:"Di dos cosas que te gustan y una que no te gusta.",model:"M’agrada llegir. M’agraden els llibres. No m’agrada córrer."})
],
"01.09":[
U("01.09.01","Aliments i begudes","Nombrar alimentos y bebidas habituales.","Relaciona cada palabra con su categoría: pa, arròs, fruita, verdura, formatge, llet, aigua, café. Algunos sustantivos cambian de género respecto al castellano; memoriza el artículo.",[
E("El pa, l’arròs, la fruita.","El pan, el arroz, la fruta."),E("Una botella d’aigua i un got de llet.","Una botella de agua y un vaso de leche.")],[
C("Què significa «formatge»?",["Carne","Queso","Pescado"],1,"Formatge = queso."),
T("Escribe «el arroz».",["l'arròs","l’arròs"],"Arròs lleva apóstrofo y acento grave.")],{prompt:"Di tres alimentos y dos bebidas que tomarías hoy.",model:"Pa, fruita, formatge, aigua i llet."}),
U("01.09.02","Quantitats i envasos","Pedir cantidades sencillas de alimentos.","Utiliza número + unidad + de + producto: un quilo de, mig quilo de, un litre de, una botella de, un got de. Con vocal aparece d’: un litre d’aigua. Mig quilo significa medio kilo.",[
E("Un quilo de pomes.","Un kilo de manzanas."),E("Mig quilo d’arròs i un litre d’aigua.","Medio kilo de arroz y un litro de agua.")],[
C("Què significa «mig quilo»?",["Un kilo","Medio kilo","Dos kilos"],1,"Mig quilo = medio kilo."),
T("Escribe «un litro de agua».",["un litre d’aigua","un litre d'aigua"],"Litre + d’aigua con apóstrofo.")],{prompt:"Prepara una lista de compra con tres cantidades en valenciano.",model:"Un quilo de pomes, mig quilo d’arròs i un litre d’aigua."}),
U("01.09.03","Al bar o al restaurant","Pedir comida y bebida con cortesía.","Vull... es directo; voldria... o m’agradaria... suavizan una petición. Per favor y gràcies ayudan a mantener una interacción cortés. El compte, per favor sirve para pedir la cuenta.",[
E("Voldria un café amb llet, per favor.","Querría un café con leche, por favor."),E("El compte, per favor. Moltes gràcies.","La cuenta, por favor. Muchas gracias.")],[
C("Quina frase servix per a demanar el compte?",["El compte, per favor.","On vius?","Bona nit."],0,"El compte es la cuenta del establecimiento."),
T("Escribe «Querría un café con leche».",["Voldria un café amb llet","Voldria un cafè amb llet"],"Voldria + producto permite una petición cortés.")],{prompt:"Simula una petición de bebida y comida y después pide la cuenta.",model:"Bon dia. Voldria un café amb llet i pa amb tomaca, per favor. El compte, per favor."}),
U("01.09.04","Quant costa?","Preguntar precios y decidir una compra.","Quant costa? pregunta por el precio de un objeto; Quant costen? se usa para varios. Pots responder amb costa/costen + cantidad. Massa car/cara indica que algo es demasiado caro.",[
E("Quant costa el pa? —Costa dos euros.","¿Cuánto cuesta el pan? —Cuesta dos euros."),E("Quant costen les pomes? —Costen tres euros.","¿Cuánto cuestan las manzanas? —Cuestan tres euros.")],[
C("Completa: Quant ___ les taronges?",["costa","costen","coste"],1,"Les taronges es plural: costen."),
T("Escribe «¿Cuánto cuesta?».",["Quant costa"],"Quant costa? pregunta por el precio singular.")],{prompt:"Haz de cliente y habla de dos productos, sus precios y tu elección.",model:"Quant costa el pa? Quant costen les pomes? Vull el pa, gràcies."})
],
"01.10":[
U("01.10.01","Llocs del poble i de la ciutat","Identificar lugares y servicios de uso cotidiano.","Aprende el vocabulario de un entorno pequeño: l’ajuntament, el mercat, la farmàcia, el centre de salut, l’escola, la biblioteca, la parada d’autobús. Asocia cada lugar con la actividad que realizas allí.",[
E("Vaig a la farmàcia.","Voy a la farmacia."),E("La biblioteca està prop del mercat.","La biblioteca está cerca del mercado.")],[
C("On pots comprar medicaments?",["A la biblioteca","A la farmàcia","A l’ajuntament"],1,"Farmàcia = farmacia."),
T("Escribe «el mercado».",["el mercat"],"Mercat es masculino: el mercat.")],{prompt:"Nombra cinco sitios que encuentras en un pueblo o ciudad.",model:"L’ajuntament, la farmàcia, el mercat, la biblioteca i el centre de salut."}),
U("01.10.02","On és?","Preguntar dónde está un lugar y comprender respuestas sencillas.","On és...? pregunta por una ubicación. Prop de significa cerca de; lluny de, lejos de; al costat de, al lado de. Usa una referencia conocida para localizar el destino.",[
E("On és la farmàcia? —És prop del mercat.","¿Dónde está la farmacia? —Está cerca del mercado."),E("L’estació està lluny de casa.","La estación está lejos de casa.")],[
C("Què significa «prop de»?",["lejos de","cerca de","detrás de"],1,"Prop de indica cercanía."),
T("Escribe «¿Dónde está la farmacia?».",["On és la farmàcia","On està la farmàcia"],"On és o On està permiten preguntar por la ubicación en distintos contextos.")],{prompt:"Pregunta por un lugar y responde utilizando prop de o al costat de.",model:"On és el mercat? És al costat de l’ajuntament."}),
U("01.10.03","A la dreta i a l’esquerra","Comprender indicaciones espaciales cortas.","A la dreta = a la derecha; a l’esquerra = a la izquierda; tot recte = todo recto. Gira a... y continua tot recte son instrucciones básicas. Aprende la secuencia como un trayecto.",[
E("Continua tot recte.","Continúa todo recto."),E("Gira a l’esquerra i després a la dreta.","Gira a la izquierda y después a la derecha.")],[
C("Quina indicació significa «todo recto»?",["A la dreta","Tot recte","A l’esquerra"],1,"Tot recte indica seguir en línea recta."),
T("Escribe «a la derecha».",["a la dreta"],"Dreta = derecha.")],{prompt:"Dibuja o imagina un recorrido de dos giros y da las indicaciones oralmente.",model:"Continua tot recte. Gira a la dreta i després a l’esquerra."}),
U("01.10.04","Com vas? El transport","Expresar cómo te desplazas y preguntar por el transporte.","Anar a peu es ir andando; en autobús, en cotxe, en tren o en bicicleta expresan el medio de transporte. La parada d’autobús y l’estació son puntos de partida o llegada. En preguntas de horarios, a quina hora...? resulta útil.",[
E("Vaig a peu al mercat.","Voy andando al mercado."),E("Vaig a València en tren. A quina hora ix?","Voy a Valencia en tren. ¿A qué hora sale?")],[
C("Què significa «a peu»?",["En coche","Andando","En tren"],1,"A peu = andando."),
T("Escribe «Voy en autobús».",["Vaig en autobús"],"Vaig en + medio de transporte.")],{prompt:"Cuenta cómo te desplazas a dos lugares diferentes; real o imaginario.",model:"Vaig al mercat a peu i a València en tren."})
],
"01.11":[
U("01.11.01","Què, qui, on i quan","Elegir la palabra interrogativa según la información que buscas.","Què pregunta por algo; qui por una persona; on por un lugar; quan por el momento. Com pregunta por la manera, quant por cantidad. En valenciano suele escribirse el signo de interrogación al final, aunque también puede usarse al inicio para evitar ambigüedad.",[
E("Qui és? On viu?","¿Quién es? ¿Dónde vive?"),E("Què fas? Quan vens?","¿Qué haces? ¿Cuándo vienes?")],[
C("Quina paraula pregunta pel lloc?",["Qui","Quan","On"],2,"On pregunta por un lugar."),
T("Escribe «¿Qué haces?».",["Què fas"],"Què lleva acento grave.")],{prompt:"Formula cuatro preguntas cortas a una persona imaginaria: persona, lugar, actividad y momento.",model:"Qui eres? On vius? Què fas? Quan vens?"}),
U("01.11.02","La negació amb no","Negar una frase básica en presente.","No se coloca normalmente delante del verbo o del grupo pronominal: vull → no vull; m’agrada → no m’agrada; ho entenc → no ho entenc. También puede responder por sí solo: No, gràcies.",[
E("Tinc temps. → No tinc temps.","Tengo tiempo. → No tengo tiempo."),E("Ho entenc. → No ho entenc.","Lo entiendo. → No lo entiendo.")],[
C("Tria la negació de «M’agrada el café».",["M’agrada no el café.","No m’agrada el café.","M’agrada el café no."],1,"No precede al grupo pronominal m’agrada."),
T("Escribe «No tengo tiempo».",["No tinc temps"],"No precede a tinc.")],{prompt:"Convierte tres frases afirmativas en negativas oralmente.",model:"Vull pa → No vull pa. Tinc temps → No tinc temps. Ho entenc → No ho entenc."}),
U("01.11.03","Sí, no i respostes breus","Responder a preguntas de sí/no con claridad.","Sí (con acento) confirma; no niega. Añade el verbo o una frase corta para especificar: Sí, tinc temps; No, no puc. També expresa acuerdo o semejanza; tampoc se usa en contextos negativos.",[
E("Tens temps? —Sí, tinc temps.","¿Tienes tiempo? —Sí, tengo tiempo."),E("No puc vindre. —Jo tampoc.","No puedo venir. —Yo tampoco.")],[
C("Algú diu «No puc vindre». Coincidixes: ___",["Jo també","Jo tampoc","Bon profit"],1,"Tampoc acompaña una coincidencia negativa."),
T("Escribe «Sí, puedo».",["Sí, puc","Sí puc"],"Sí lleva acento cuando es afirmación.")],{prompt:"Responde a dos preguntas de sí/no y agrega una breve explicación.",model:"Vols café? Sí, gràcies. Pots vindre hui? No, no puc."}),
U("01.11.04","I, però i perquè","Conectar ideas sencillas para ampliar tus respuestas.","I suma información; però introduce un contraste; perquè introduce una causa. Estas tres piezas convierten frases sueltas en una pequeña explicación. Distingue la pregunta per què (separado) de la respuesta perquè (junto).",[
E("Entenc el valencià, però parle poc.","Entiendo el valenciano, pero hablo poco."),E("Per què estudies? —Perquè vull aprendre.","¿Por qué estudias? —Porque quiero aprender.")],[
C("Completa: Vull practicar ___ m’agrada el valencià.",["perquè","però","on"],0,"Perquè introduce la causa."),
T("Escribe «¿Por qué estudias?».",["Per què estudies"],"Per què interrogativo se escribe en dos palabras.")],{prompt:"Une tres ideas sobre lo que haces o quieres hacer con i, però y perquè.",model:"Estudie i practique, però a poc a poc, perquè vull aprendre."})
],
"01.12":[
U("01.12.01","Repàs: comprensió lectora","Interpretar información esencial de un mensaje cotidiano.","Lee el texto sin mirar las traducciones: «Bon dia, Laia! Demà quedem a les quatre i mitja al mercat. Comprem pa i fruita. Després podem anar a casa. Fins demà! —Pau». Busca quién, cuándo, dónde y qué actividad.",[
E("Hui · demà · després","hoy · mañana · después","marcadores de tiempo"),E("Quedar al mercat","quedar en el mercado","lugar de encuentro")],[
C("Segons el missatge, a quina hora queden?",["A les quatre i mitja","A les cinc","A les huit"],0,"El mensaje dice a les quatre i mitja."),
C("Què compren?",["Llet i formatge","Pa i fruita","Arròs i aigua"],1,"El mensaje dice Comprem pa i fruita.")],{prompt:"Resume el mensaje con dos frases sencillas en valenciano. Consulta el modelo después.",model:"Laia i Pau queden demà al mercat. Compren pa i fruita."}),
U("01.12.02","Repàs: comprensió oral","Reconocer información básica en dos mensajes escuchados.","Escucha las frases antes de abrir la transcripción. Si alguna grabación está pendiente, puedes pedir a alguien que hable valenciano que las lea; usar la transcripción evalúa lectura, no audición. No es una prueba oficial de nivel.",[
E("A quina hora? · On?","¿A qué hora? · ¿Dónde?"),E("Costa... · Vull...","Cuesta... · Quiero...")],[
C("Escolta. On és la persona?",["A la farmàcia","A la biblioteca","Al mercat"],1,"El mensaje dice Estic a la biblioteca."),
C("Escolta. Quin preu té el producte?",["Tres euros","Cinc euros","Huit euros"],1,"El mensaje indica cinc euros.")],{prompt:"Explica en voz alta qué has entendido de las dos frases, sin abrir la transcripción si puedes.",model:"La persona està a la biblioteca. El producte costa cinc euros."}),
U("01.12.03","Repàs: producció escrita","Redactar información personal y cotidiana con frases cortas.","Escribe primero sin consultar los modelos. Recuerda comprobar artículos, concordancia, apóstrofos y acentos. Puedes utilizar información inventada. No hace falta construir frases largas: claridad antes que complejidad.",[
E("Em dic... Visc a...","Me llamo... Vivo en...", "estructura para presentarse"),E("De matí... A la nit...","Por la mañana... Por la noche...", "estructura para la rutina")],[
T("Escribe «Vivo en Valencia y estudio valenciano».",["Visc a València i estudie valencià"],"Visc a València i estudie valencià une dos acciones en presente."),
T("Escribe «Me gusta leer, pero no tengo tiempo».",["M’agrada llegir, però no tinc temps","M'agrada llegir però no tinc temps","M’agrada llegir però no tinc temps"],"Però introduce el contraste y no tinc expresa negación.")],{prompt:"Escribe cuatro frases: presentación, residencia, rutina y gusto personal.",model:"Em dic Laia. Visc a Castelló. De matí estudie valencià. M’agrada llegir i passejar."}),
U("01.12.04","Repàs: conversa i balanç","Mantener un intercambio básico y valorar tu autonomía al acabar A1.","Una conversación A1 puede incluir saludo, presentación, pregunta, respuesta, petición de aclaración y despedida. Practica de manera autónoma primero y utiliza el modelo si lo necesitas. Tus resultados son una orientación de aprendizaje, no una certificación.",[
E("Bon dia! Com estàs?","¡Buenos días! ¿Cómo estás?"),E("Pots repetir, per favor?","¿Puedes repetir, por favor?")],[
C("Quina frase ajuda si no entens la pregunta?",["Pots repetir, per favor?","Fins demà!","Tinc una cadira."],0,"Pedir que repitan te permite continuar la interacción."),
T("Escribe «Muchas gracias, hasta mañana».",["Moltes gràcies, fins demà","Moltes gràcies fins demà"],"Moltes gràcies + fins demà cierra la interacción.")],{prompt:"Haz una conversación de un minuto: saluda, preséntate, explica dónde vives o qué haces, pregunta algo y despídete. Valora tu autonomía sin exigirte perfección.",model:"—Bon dia! Em dic Laia. Visc a Castelló i estudie valencià. I tu? —Em dic Pau. —Molt de gust! Pots repetir, per favor? Moltes gràcies. Fins demà!"})
]
};
const listening=groups["01.12"][1].questions;
listening[0].audio="Estic a la biblioteca. Vine a les cinc, per favor.";
listening[1].audio="El llibre costa cinc euros.";
for(const level of window.NHV_CURRICULUM)for(const m of level.modules)if(groups[m.id])m.units=groups[m.id];
})();
