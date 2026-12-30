(()=>{"use strict";
const levels=window.NHV_CURRICULUM, main=document.getElementById("main"), doneKey="nhv.progress.v1", stateKey="nhv.state.v1";
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const allModules=levels.flatMap(l=>l.modules), units=allModules.flatMap(m=>m.units);
const moduleBy=id=>allModules.find(m=>m.id===id), unitBy=id=>units.find(u=>u.id===id), levelByModule=m=>levels.find(l=>l.modules.includes(m));
let storageOK=true, state={}, done=new Set();
try{const d=JSON.parse(localStorage.getItem(doneKey)||"[]"),s=JSON.parse(localStorage.getItem(stateKey)||"{}");if(Array.isArray(d))done=new Set(d);if(s&&typeof s==="object"&&!Array.isArray(s))state=s}catch{storageOK=false}
function save(){try{localStorage.setItem(doneKey,JSON.stringify([...done]));localStorage.setItem(stateKey,JSON.stringify(state));storageOK=true}catch{storageOK=false}}
function record(u){if(!state[u.id]||typeof state[u.id]!=="object")state[u.id]={q:{},self:""};if(!state[u.id].q)state[u.id].q={};return state[u.id]}
function qr(u,i){const s=record(u);return s.q[i]||(s.q[i]={value:"",result:"",first:null})}
function counts(list){return {done:list.filter(u=>done.has(u.id)).length,total:list.length}}
function bar(d,t){const p=t?Math.round(d/t*100):0;return '<div class="progressbar" role="progressbar" aria-label="Progrés" aria-valuenow="'+p+'" aria-valuemin="0" aria-valuemax="100"><span style="width:'+p+'%"></span></div>'}
function status(d,t){return !t?"Pendent de publicar":d===t?"Completat":d+" / "+t+" unitats"}
function nextIncomplete(list=units){return list.find(u=>!done.has(u.id))}
function link(u,label="Continua"){return '<a class="btn" href="#unit/'+u.id+'">'+esc(label)+' <span aria-hidden="true">→</span></a>'}
function levelCard(l){const p=counts(l.modules.flatMap(m=>m.units));return '<a class="card level-card" href="#level/'+l.id+'"><span class="level-code">'+l.id+'</span><h3>'+esc(l.title)+'</h3><p>'+esc(l.description)+'</p><div class="count"><span>'+l.modules.length+' mòduls'+(p.total?' · '+p.done+'/'+p.total+' unitats':'')+'</span><span aria-hidden="true">→</span></div>'+(p.total?bar(p.done,p.total):'')+'</a>'}
function home(){const u=nextIncomplete();return '<section class="hero"><div><h1>Del que ja entens<br>al que <em>pots expressar.</em></h1><p>Aprén valencià de 0 a C1, amb unitats breus, pràctica oral i escrita i un itinerari que respecta el teu ritme.</p>'+(u?link(u,done.size?"Continua el curs":"Comença per A0"):'<a class="btn" href="#curriculum">Repassa els mòduls →</a>')+'</div><div class="route" aria-label="Itinerari">'+levels.map(l=>'<a class="route-item" href="#level/'+l.id+'"><b>'+l.id+'</b><span>'+esc(l.title)+'</span></a>').join("")+'</div></section><section class="section"><h2>El teu itinerari</h2><p class="sub">Tria un nivell per a explorar els seus mòduls. No cal començar de zero si ja tens una base.</p><div class="grid">'+levels.map(levelCard).join("")+'</div></section><section class="section"><h2>Una unitat, un concepte</h2><div class="grid"><article class="card"><h3>5–10 minuts</h3><p class="muted">Objectius curts i concrets. Para o continua quan vullgues.</p></article><article class="card"><h3>Pràctica activa</h3><p class="muted">Del reconeixement de paraules a l’expressió oral i escrita.</p></article><article class="card"><h3>Progrés local</h3><p class="muted">Sense comptes, pressa ni ratxes obligatòries.</p></article></div></section><aside class="note"><p><strong>Itinerari complet: d’A0 a C1.</strong> Tots els nivells estan disponibles.</p></aside>'}
function curriculum(){return '<div class="page-head"><h1>Programa curricular</h1><p class="sub">Sis etapes, 64 mòduls. Itinerari propi inspirat en el MCER; no equival a una titulació oficial.</p></div><div class="grid">'+levels.map(levelCard).join("")+'</div>'}
function level(l){const p=counts(l.modules.flatMap(m=>m.units));return '<p class="crumb"><a href="#curriculum">Mòduls</a> / '+l.id+'</p><div class="page-head"><h1>'+l.id+' · '+esc(l.title)+'</h1><p class="sub">'+esc(l.description)+'</p>'+(p.total?'<div class="level-progress">'+bar(p.done,p.total)+'<span>'+p.done+' / '+p.total+' unitats completades</span></div>':'')+'</div><nav class="tabs" aria-label="Nivells">'+levels.map(x=>'<a href="#level/'+x.id+'" '+(x===l?'aria-current="page"':'')+'>'+x.id+'</a>').join("")+'</nav><div class="modules">'+l.modules.map(m=>{const s=counts(m.units),body='<code>'+m.id+'</code><div><h3>'+esc(m.title)+'</h3>'+(s.total?bar(s.done,s.total):'')+'</div><span class="status '+(s.total&&s.done===s.total?'done':'')+'">'+status(s.done,s.total)+(s.total?' →':'')+'</span>';return m.units.length?'<a class="module available" href="#module/'+m.id+'">'+body+'</a>':'<article class="module">'+body+'</article>'}).join("")+'</div>'+(p.total?'':'<aside class="note"><p>Les unitats d’aquest nivell encara no estan disponibles.</p></aside>')}
function diagnosis(m){const review=m.id!=="00.01";let total=0,correct=0,attempted=0;for(const u of m.units)for(let i=0;i<u.questions.length;i++){total++;const f=qr(u,i).first;if(typeof f==="boolean"){attempted++;if(f)correct++}}return '<aside class="card diagnostic"><h3>'+(review?"Balanç "+levelByModule(m).id:"El meu punt de partida")+'</h3><p class="muted">Resultats orientatius dels exercicis autocorregibles. No són una nota ni un nivell oficial; la parla no s’avalua automàticament.</p><div class="stats"><div class="stat"><strong>'+correct+'</strong><span>Encerts al primer intent</span></div><div class="stat"><strong>'+attempted+'/'+total+'</strong><span>Exercicis intentats</span></div></div><div class="self-summary">'+m.units.map(u=>'<div><span>'+esc(u.title)+'</span><strong>'+esc(record(u).self||"Sense autoavaluar")+'</strong></div>').join("")+'</div></aside>'}
function modulePage(m){const l=levelByModule(m), p=counts(m.units), u=nextIncomplete(m.units);return '<p class="crumb"><a href="#level/'+l.id+'">'+l.id+' · '+esc(l.title)+'</a> / '+m.id+'</p><div class="page-head"><h1>'+m.id+' · '+esc(m.title)+'</h1><p class="sub">'+p.done+' de '+p.total+' unitats completades</p>'+bar(p.done,p.total)+(u?link(u,p.done?"Continua el mòdul":"Comença el mòdul"):'')+'</div><div class="modules">'+m.units.map((x,i)=>'<a class="module available" href="#unit/'+x.id+'"><code>U'+String(i+1).padStart(2,"0")+'</code><div><h3>'+esc(x.title)+'</h3><p class="muted compact">'+esc(x.goal)+'</p></div><span class="status '+(done.has(x.id)?'done':'')+'">'+(done.has(x.id)?'Feta ✓':x.minutes+' min →')+'</span></a>').join("")+'</div>'+(["00.01","01.12","02.12","03.12","04.12","05.12"].includes(m.id)?diagnosis(m):'')}
const audioFiles=window.NHV_AUDIO?.files||Object.create(null);
function recordingFor(text){
 const file=Object.hasOwn(audioFiles,text)?audioFiles[text]:null;
 return typeof file==="string"&&/^assets\/audio\/[a-f0-9]{24}\.mp3$/.test(file)?file:null;
}
function unitAudioTexts(u){return u?[...u.examples.map(e=>e.va),u.practice.model,...u.questions.filter(q=>q.audio).map(q=>q.audio)]:[]}
function audioStatus(){
 const texts=unitAudioTexts(activeUnit),recorded=texts.filter(recordingFor).length;
 if(recorded&&recorded===texts.length)return "Àudio del curs: tots els textos d’esta unitat tenen una gravació pròpia.";
 if(recorded)return "Àudio del curs: "+recorded+" de "+texts.length+" textos disponibles. La resta de gravacions està pendent de publicació."+(compatibleVoice()?" "+voiceMessage():"");
 return "Les gravacions pròpies d’esta unitat estan pendents de publicació."+(compatibleVoice()?" "+voiceMessage():" No cal canviar la configuració del dispositiu.");
}
function sayButton(text,label="Escolta"){const pending=!recordingFor(text)&&!compatibleVoice();return '<button class="audio-btn" type="button" data-say="'+esc(text)+'" data-audio-label="'+esc(label)+'" aria-label="'+esc(pending?"Àudio pendent":label)+'" '+(pending?'disabled data-audio-pending="true"':'')+'>'+(pending?'Àudio pendent':'<span aria-hidden="true">♪</span> '+esc(label))+'</button>'}
const synth=window.speechSynthesis;
function availableVoices(){try{return synth?Array.from(synth.getVoices()):[]}catch{return []}}
function compatibleVoice(voices=availableVoices()){
 const ca=voices.filter(v=>/^ca(?:[-_]|$)/i.test(v.lang||"")||/^val(?:[-_]|$)/i.test(v.lang||""));
 return ca.find(v=>/valenc/i.test((v.lang||"")+" "+(v.name||"")))||ca[0]||null;
}
function voiceMessage(voices=availableVoices()){
 if(!synth||typeof window.SpeechSynthesisUtterance!=="function")return "Este navegador no oferix síntesi de veu. Prova un altre navegador.";
 const v=compatibleVoice(voices);
 if(v)return "Veu disponible: "+v.name+" ("+v.lang+"). La pronunciació depén de la variant de la veu.";
 if(!voices.length)return "Encara no s’han carregat les veus del navegador. Si el problema persistix, activa una veu en valencià o català al dispositiu i torna-ho a provar.";
 return "No hi ha cap veu en valencià o català disponible en este navegador. Instal·la o activa una veu compatible al dispositiu i torna a obrir el navegador. També pots provar un altre navegador.";
}
function audioNote(){return '<p class="audio-note muted" id="audio-note" role="status">'+esc(audioStatus())+'</p>'}
function resetAudioButton(b){const label=b.dataset.audioLabel||"Escolta";b.textContent="♪ "+label;b.setAttribute("aria-label",label);delete b.dataset.audioFailed}
function updateAudioStatus(){
 const note=document.getElementById("audio-note");if(note)note.textContent=audioStatus();
 document.querySelectorAll("[data-say]").forEach(b=>{const playable=!!recordingFor(b.dataset.say)||!!compatibleVoice();if(!playable){b.disabled=true;b.dataset.audioPending="true";b.textContent="Àudio pendent";b.setAttribute("aria-label","Àudio pendent");}else if(b.dataset.audioPending){b.disabled=false;delete b.dataset.audioPending;resetAudioButton(b);}});
}
function qHtml(u,q,i){const r=qr(u,i),resolved=r.result==="correct"||r.result==="revealed",field="q-"+i;let inputs=q.type==="choice"?'<div class="choices">'+q.options.map((o,j)=>'<label class="choice '+(String(r.value)===String(j)?'selected':'')+'"><input type="radio" name="'+field+'" value="'+j+'" '+(String(r.value)===String(j)?'checked':'')+' '+(resolved?'disabled':'')+'><span>'+esc(o)+'</span></label>').join("")+'</div>':'<label class="write-label" for="'+field+'">La teua resposta</label><input id="'+field+'" name="'+field+'" class="answer" type="text" autocomplete="off" spellcheck="false" lang="ca-valencia" value="'+esc(r.value)+'" '+(resolved?'disabled':'')+' placeholder="Escriu en valencià">';
return '<form class="question" data-question="'+i+'"><fieldset><legend>'+esc(q.prompt)+'</legend>'+(q.audio?sayButton(q.audio,"Escolta la frase"):'')+(q.audio?'<details class="transcript"><summary>Mostra la transcripció (si necessites ajuda)</summary><p lang="ca-valencia">'+esc(q.audio)+'</p></details>':'')+inputs+'</fieldset><div class="q-actions">'+(resolved?'<span class="result-label">'+(r.result==="correct"?'Correcte ✓':'Solució revisada ✓')+'</span>':'<button class="btn small" type="submit">Comprova</button>'+(r.result==="wrong"?'<button class="btn outline small" type="button" data-reveal="'+i+'">Mostra una solució</button>':''))+'</div>'+(r.result?'<p tabindex="-1" id="feedback-'+i+'" role="status" class="feedback '+(resolved?'good':'retry')+'">'+(r.result==="correct"?'Molt bé! ':r.result==="revealed"?'Solució: '+esc(q.type==="choice"?q.options[q.answer]:q.answer[0])+'. ':'Torna-ho a provar. ')+esc(r.result==="wrong"?"Revisa el concepte o usa la solució quan la necessites.":q.feedback)+'</p>':'')+'</form>'}
function unitPage(u){const m=moduleBy(u.id.split(".").slice(0,2).join(".")),l=levelByModule(m),i=m.units.indexOf(u),completed=done.has(u.id),s=record(u),can=u.questions.every((q,j)=>["correct","revealed"].includes(qr(u,j).result))&&!!s.self,next=units[units.indexOf(u)+1],opts=["De manera autònoma","Amb ajuda","Necessite practicar"];
const ex=u.examples.map(x=>'<div class="example"><div><strong lang="ca-valencia">'+esc(x.va)+'</strong><p>'+esc(x.es)+'</p>'+(x.note?'<span class="example-note">'+esc(x.note)+'</span>':'')+'</div>'+sayButton(x.va)+'</div>').join("");
return '<p class="crumb"><a href="#level/'+l.id+'">'+l.id+'</a> / <a href="#module/'+m.id+'">'+m.id+' · '+esc(m.title)+'</a> / U'+String(i+1).padStart(2,"0")+'</p><div class="lesson"><div class="page-head"><div class="unit-meta"><span>Unitat '+(i+1)+' de '+m.units.length+' · '+u.minutes+' min</span><span class="status '+(completed?'done':'')+'">'+(completed?'Completada ✓':'En curs')+'</span></div><div class="unit-track" aria-label="Unitat '+(i+1)+' de '+m.units.length+'">'+m.units.map((x,j)=>'<a href="#unit/'+x.id+'" title="'+esc(x.title)+'" aria-label="Unitat '+(j+1)+': '+esc(x.title)+'" class="'+(done.has(x.id)?'finished ':'')+(x===u?'active':'')+'" '+(x===u?'aria-current="step"':'')+'></a>').join("")+'</div><h1>'+esc(u.title)+'</h1><p class="sub">'+esc(u.goal)+'</p></div><section class="card lesson-block"><h2>El concepte</h2><p>'+esc(u.explanation)+'</p></section><section class="card lesson-block"><h2>Exemples</h2>'+ex+audioNote()+'</section><section class="card lesson-block"><h2>Pràctica guiada</h2><p class="sub">Respon, comprova i revisa. Pots tornar-ho a provar sense penalització.</p>'+u.questions.map((q,j)=>qHtml(u,q,j)).join("")+'</section><section class="card lesson-block"><h2>Posa-ho en pràctica</h2><p>'+esc(u.practice.prompt)+'</p><details class="model"><summary>Mostra un model després d’intentar-ho</summary><div class="example"><div><strong>'+esc(u.practice.model)+'</strong></div>'+sayButton(u.practice.model)+'</div></details><label for="self">Com t’ha anat? (Autoavaluació)</label><select id="self" class="answer"><option value="">Selecciona una opció</option>'+opts.map(x=>'<option '+(s.self===x?'selected':'')+'>'+x+'</option>').join("")+'</select><p class="muted compact">La pràctica oral és autoavaluada: l’aplicació no grava ni valora la teua veu.</p></section><section class="card finish">'+(completed?'<h2>Unitat completada ✓</h2><p>Has revisat el concepte i practicat. Pots parar ací o continuar.</p>'+(next?link(next,"Següent unitat"):'<a class="btn" href="#progress">Veure el meu progrés →</a>'):'<h2>Tanca la unitat</h2><p id="completion-help">'+(can?'Ja pots donar-la per completada.':'Comprova els exercicis i fes l’autoavaluació.')+'</p><button class="btn" id="complete" '+(can?'':'disabled')+'>Marca com a completada ✓</button>')+'<a class="quiet-link" href="#module/'+m.id+'">Torna al mòdul</a></section></div>'}
function progress(){const c=counts(units);return '<div class="page-head"><h1>El meu progrés</h1><p class="sub">El progrés es guarda en aquest navegador. No es compartix entre dispositius.</p>'+(storageOK?'':'<p class="note">No s’ha pogut accedir al guardat local; el progrés pot perdre’s quan tanques la pàgina.</p>')+'</div><div class="stats"><div class="stat"><strong>'+c.done+'</strong><span>Unitats completades</span></div><div class="stat"><strong>'+c.total+'</strong><span>Unitats publicades</span></div><div class="stat"><strong>'+allModules.length+'</strong><span>Mòduls planificats</span></div></div><div class="progress-list">'+levels.map(l=>{const p=counts(l.modules.flatMap(m=>m.units));return '<a href="#level/'+l.id+'" class="card progress-row"><span class="level-code">'+l.id+'</span><div><h3>'+esc(l.title)+'</h3>'+bar(p.done,p.total)+'<p>'+ (p.total?p.done+' / '+p.total+' unitats':'Encara no hi ha unitats publicades')+'</p></div></a>'}).join("")+'</div>'+(["00.01","01.12","02.12","03.12","04.12","05.12"].map(moduleBy).filter(m=>m&&m.units.length).map(diagnosis).join(""))}
let activeUnit=null;
function render(reset=true){const [route,id]=location.hash.slice(1).split("/");const current=["level","module","unit","curriculum"].includes(route)?"curriculum":route==="progress"?"progress":"home";document.querySelectorAll("[data-nav]").forEach(a=>a.dataset.nav===current?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current"));const l=levels.find(x=>x.id===id),m=moduleBy(id),u=unitBy(id);activeUnit=route==="unit"?u:null;main.innerHTML=route==="level"&&l?level(l):route==="module"&&m?modulePage(m):route==="unit"&&u?unitPage(u):current==="curriculum"?curriculum():route==="progress"?progress():home();if(reset)window.scrollTo(0,0)}
function norm(s){return String(s??"").normalize("NFC").toLocaleLowerCase("ca").replace(/[’‘ʼ]/g,"'").trim().replace(/^[¿¡]+|[.?!¡¿]+$/g,"").trim().replace(/\s+/g," ").replace(/\s*,\s*/g,", ")}
function refresh(focus){const pos=window.scrollY;render(false);window.scrollTo(0,pos);if(focus)document.getElementById(focus)?.focus({preventScroll:true})}
main.addEventListener("input",e=>{if(!activeUnit)return;const form=e.target.closest("[data-question]");if(form&&e.target.matches("input")){const r=qr(activeUnit,Number(form.dataset.question));r.value=e.target.value;if(r.result==="wrong")r.result="";save()}if(e.target.id==="self"){record(activeUnit).self=e.target.value;save();const b=document.getElementById("complete");if(b){const can=activeUnit.questions.every((q,i)=>["correct","revealed"].includes(qr(activeUnit,i).result))&&!!e.target.value;b.disabled=!can;document.getElementById("completion-help").textContent=can?"Ja pots donar-la per completada.":"Comprova els exercicis i fes l’autoavaluació."}}});
main.addEventListener("submit",e=>{const f=e.target.closest("[data-question]");if(!f||!activeUnit)return;e.preventDefault();const i=Number(f.dataset.question),q=activeUnit.questions[i],r=qr(activeUnit,i);if(String(r.value).trim()===""){f.querySelector("input")?.focus();return}const ok=q.type==="choice"?String(q.answer)===String(r.value):q.answer.some(a=>norm(a)===norm(r.value));if(r.first===null)r.first=ok;r.result=ok?"correct":"wrong";save();refresh("feedback-"+i)});
let currentUtterance=null,currentMedia=null;
function stopAudio(){
 if(currentMedia){const old=currentMedia;currentMedia=null;old.pause()}
 currentUtterance=null;if(synth)synth.cancel();
}
function speak(s,b){
 stopAudio();
 const path=recordingFor(s);
 if(!path||typeof window.Audio!=="function"){browserSpeak(s,b);return}
 const note=document.getElementById("audio-note");
 const inform=msg=>{if(note)note.textContent=msg;b.textContent="Torna-ho a provar";b.setAttribute("aria-label","Torna a provar l’àudio");b.dataset.audioFailed="true"};
 let media;
 try{
  media=new window.Audio(path);currentMedia=media;resetAudioButton(b);
  if(note)note.textContent="Escoltant l’àudio del curs.";
  const fail=()=>{
   if(currentMedia!==media)return;
   currentMedia=null;media.pause();
   if(compatibleVoice())browserSpeak(s,b,"No s’ha pogut reproduir la gravació; s’utilitza la veu del navegador. ");
   else inform("No s’ha pogut carregar la gravació. Torna-ho a provar.");
  };
  media.onerror=fail;
  media.onended=()=>{if(currentMedia===media){currentMedia=null;if(note)note.textContent=audioStatus()}};
  const playback=media.play();if(playback&&typeof playback.catch==="function")playback.catch(fail);
 }catch{currentMedia=null;inform("No s’ha pogut iniciar la gravació. Torna-ho a provar.")}
}
function browserSpeak(s,b,prefix=""){
 const note=document.getElementById("audio-note");
 const inform=(msg)=>{if(note)note.textContent=msg;b.textContent="Torna-ho a provar";b.setAttribute("aria-label","Torna a provar l’àudio");b.dataset.audioFailed="true"};
 if(!synth||typeof window.SpeechSynthesisUtterance!=="function"){if(!recordingFor(s))updateAudioStatus();else inform(voiceMessage());return}
 const voices=availableVoices(),v=compatibleVoice(voices);
 if(!v){if(!recordingFor(s))updateAudioStatus();else inform(voiceMessage(voices));return}
 resetAudioButton(b);if(note)note.textContent=prefix+voiceMessage(voices);
 try{
  currentUtterance=null;synth.cancel();
  const utt=new window.SpeechSynthesisUtterance(s);currentUtterance=utt;
  utt.voice=v;utt.lang=v.lang;utt.rate=.85;
  utt.onerror=e=>{if(currentUtterance===utt&&!["canceled","interrupted"].includes(e.error))inform("No s’ha pogut reproduir l’àudio amb "+v.name+". Torna-ho a provar o prova una altra veu o navegador.");if(currentUtterance===utt)currentUtterance=null};
  utt.onend=()=>{if(currentUtterance===utt)currentUtterance=null};
  synth.speak(utt);
 }catch{currentUtterance=null;inform("No s’ha pogut iniciar l’àudio. Torna-ho a provar o prova un altre navegador.")}
}
main.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;if(b.dataset.say){speak(b.dataset.say,b);return}if(!activeUnit)return;if(b.dataset.reveal!==undefined){const i=Number(b.dataset.reveal),r=qr(activeUnit,i);if(r.first===null)r.first=false;r.result="revealed";save();refresh("feedback-"+i)}if(b.id==="complete"&&!b.disabled){const u=activeUnit;if(u.questions.every((q,i)=>["correct","revealed"].includes(qr(u,i).result))&&record(u).self){done.add(u.id);save();refresh();document.querySelector(".finish")?.scrollIntoView({block:"start"})}}});
if(synth){availableVoices();if(typeof synth.addEventListener==="function")synth.addEventListener("voiceschanged",updateAudioStatus);else synth.onvoiceschanged=updateAudioStatus;}
window.addEventListener("hashchange",()=>{stopAudio();render();main.focus({preventScroll:true})});render();
})();
