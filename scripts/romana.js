
'use strict';
const $=id=>document.getElementById(id);
const icon=name=>'<svg aria-hidden="true"><use href="#'+name+'"/></svg>';
const two=n=>String(n).padStart(2,'0');
const subjects=['Matematică','Fizică','Biologie','Geografie'];
const image=i=>'<div aria-hidden="true" class="art a'+i+'"></div>';
const pages=[
["Copertă","Româna dincolo de ora de română",10,"Vi s-a întâmplat să știți rezolvarea, dar să pierdeți puncte pentru că ați citit prea repede cerința? Mie mi se pare că acolo începe ora de română."],
["Limba română în viața mea școlară","Două rădăcini. E de ajuns?",20,"Pe foaie am scris 2 și 3. Dacă cerința era să determin rădăcinile ecuației, am găsit rezultatul. Dacă însă trebuia să justific de ce există două rădăcini reale distincte, colegul care îmi citește lucrarea trebuie să vadă și raționamentul. Diferența stă într-un verb.","Apasă pe „Justifică” și explică ce informație aduce discriminantul."],
["Limba română în viața mea școlară","Ce schimbă o prepoziție?",20,"Să zicem că pădurea acoperă jumătate dintr-o regiune. Dacă ponderea ei scade cu douăzeci la sută, pierdem o cincime din jumătate și rămânem cu patruzeci la sută. Dacă scade la douăzeci la sută, situația e mult mai gravă. Un singur cuvânt schimbă știrea.","Schimbă „cu” în „la” și urmărește lungimea barei. Datele sunt un exemplu ipotetic."],
["Limba română în viața mea școlară","„Știu, dar nu știu cum să explic.”",20,"Cred că spunem asta mai ales când am reținut definiția, dar încă nu am găsit un exemplu. Dacă un coleg mă întreabă despre inerție, i-aș aminti drumul spre liceu. Când troleibuzul frânează, amândoi facem un pas înainte. De aici putem începe discuția."],
["Harta disciplinelor","În câte feluri pot citi?",15,"Pot citi o ecuație, un grafic, o imagine la microscop sau o hartă. Dacă vă întreb ce înseamnă „a citi” în fiecare caz, cred că vom găsi patru răspunsuri diferite.","Selectează o fotografie și adresează clasei întrebarea care apare dedesubt."],
["Harta disciplinelor","Cum trec de la date la idei?",20,"La matematică, „deoarece” mă obligă să dau un motiv. La fizică, „în timp ce” mă ajută să urmăresc două mișcări simultane. La biologie separ observația de explicație. La geografie, dacă folosesc „mai mare”, trebuie să spun și cu ce compar."],
["Harta disciplinelor","A plouat mai mult. Dar cât?",25,"Să presupunem că pregătim un articol pentru revista liceului. Titlul propus e „Cea mai ploioasă lună mai din istorie”. Avem însă date din doar doi ani. Putem arăta că a plouat cu cincizeci la sută mai mult decât în mai anul trecut. Pentru un record istoric ne-ar trebui o serie mult mai lungă.","Întreabă ce titlu ar fi justificat de date. Un exemplu bun ar fi „În luna mai s-au înregistrat cu 50% mai multe precipitații decât în mai anul trecut”."],
["Patru discipline · 12 termeni","Dicționar interdisciplinar",45,"Pentru fiecare termen am căutat un exemplu pe care l-aș putea explica fără manual. Discriminantul mă ajută să spun câte rădăcini reale are o ecuație de gradul al doilea. Inerția explică pasul pe care îl fac la frânare. Perișorii absorbanți ai rădăcinii mă ajută să înțeleg cum ajunge apa în plantă. La geografie, chiar și ordinea numelor contează. Prutul este afluentul Dunării, iar dacă inversez numele, enunțul devine fals.","Deschide pe rând cele patru discipline. Alege un singur exemplu din fiecare pentru prezentarea orală."],
["Dicționarul meu interdisciplinar","Un cuvânt, mai multe sensuri",25,"„Am găsit două rădăcini.” Dacă auziți doar atât, vă gândiți la ecuații sau la plante? Un singur detaliu, de exemplu „în sol”, lămurește totul. În cazul cuvântului „pantă”, cele două sensuri rămân apropiate prin ideea de înclinare.","După ce colegii propun câte un context, treci la „Pantă”."],
["Laboratorul greșelilor","Ce a scăpat la recitire?",25,"Imaginați-vă că proiectul trebuie trimis în cinci minute. Un coleg a scris rezultatele, altul a pus graficul, iar eu recitesc textul. Ce ați schimba în aceste trei fragmente? Fiți atenți și la ultima propoziție. Gramatical pare în regulă.","Așteaptă răspunsurile clasei înainte să afișezi corecturile."],
["Laboratorul greșelilor","Cum îmi verific formularea?",25,"Întâi întreb ce a rămas în tabel. Două valori, deci folosesc pluralul. În al doilea exemplu, eu am inclus graficul în proiect, de aceea spun „pe care l-am inclus”. În ultimul, unitatea de măsură trădează eroarea. În secunde măsor timpul, nu viteza."],
["Prima provocare","Ghicește disciplina!",40,"Încep cu un singur cuvânt. Dacă vi se pare că s-ar potrivi la mai multe ore, cereți încă un indiciu. Înainte de vot, aș vrea să aud ce v-a convins să alegeți disciplina respectivă.","Dezvăluie indiciile pe rând. Fiecare rundă are o singură soluție după al treilea indiciu."],
["A doua provocare","Detectivii limbajului",45,"Să presupunem că acestea sunt mesaje din grupul clasei înaintea unei prezentări. Cum le-ați reformula dacă ar trebui să le citiți cu voce tare? Alegeți varianta corectă și încercați să explicați regula înainte de a vedea răspunsul.","Invită câte un coleg să justifice fiecare corectură."],
["Reflecție finală","Cum știu că am înțeles?",25,"La început v-am arătat două numere, 2 și 3. Acum aș adăuga o propoziție care explică de ce sunt ambele soluții. Asta vreau să schimb la mine. Când mă pregătesc pentru o oră, o să închid caietul și o să încerc să îi explic unui coleg ideea. Dacă mă blochez, știu unde să revin."],
];
const dict=[
[['Rădăcină','Valoare a necunoscutei care verifică o ecuație.','Numărul 2 este o rădăcină a ecuației x² − 5x + 6 = 0.'],['Discriminant','Pentru ecuația ax² + bx + c = 0, cu a ≠ 0, este expresia Δ = b² − 4ac.','Discriminantul este pozitiv, deci ecuația are două rădăcini reale distincte.'],['Pantă','Raportul dintre variația lui y și cea a lui x pe o dreaptă neverticală.','Dreapta de ecuație y = 2x + 1 are panta 2.']],
[['Inerție','Proprietatea corpurilor de a se opune schimbării vitezei.','Când troleibuzul frânează, mă înclin înainte din cauza inerției.'],['Forță','Mărime vectorială care descrie o interacțiune între corpuri.','Când întind arcul, exercit o forță asupra lui.'],['Accelerație','Mărime care arată cât de repede se schimbă viteza în timp.','Bicicleta are accelerație chiar și atunci când frânez.']],
[['Rădăcină','Organ care, de obicei, fixează planta în sol și absoarbe apă și săruri minerale.','Rădăcina absoarbe apă din sol prin perișorii absorbanți.'],['Celulă','Unitatea de bază a structurii și funcționării organismelor vii.','La microscop am văzut celulele din foița de ceapă.'],['Fotosinteză','Proces prin care plantele verzi folosesc lumina pentru a produce substanțe organice din apă și dioxid de carbon.','Prin fotosinteză, planta eliberează oxigen.']],
[['Pantă','Gradul de înclinare a terenului față de orizontală.','Pe hartă, curbele de nivel apropiate indică o pantă abruptă.'],['Altitudine','Înălțimea unui punct față de nivelul mediu al mării.','Pe hartă am găsit un vârf situat la 1 200 m altitudine.'],['Afluent','Curs de apă care se varsă într-un alt curs de apă.','Prutul este un afluent al Dunării.']]
];
const mistakes=[
['În tabel ','a rămas','au rămas',' două valori greșite.','Dezacord','Subiectul „două valori” apare după verb. Chiar și în această ordine, verbul se acordă la plural.'],
['Graficul ','care','pe care',' l-am inclus în proiect e neclar.','Lipsește „pe”','Pronumele relativ are funcția de complement direct. Îl folosesc cu „pe” și îl reiau prin „l-” în „l-am inclus”.'],
['La proba de 100 m, ','viteza mea','timpul meu',' a fost de 14 secunde.','Termen impropriu','Secundele măsoară timpul. Ca să exprim viteza medie, împart 100 m la 14 s și obțin aproximativ 7,14 m/s.']
];
const quizzes=[
[[['Rădăcină','Discriminant','Ecuație de gradul al doilea'],subjects,0,'Discriminantul arată câte rădăcini reale are ecuația de gradul al doilea.'],[['Pantă','Altitudine','Curbă de nivel'],subjects,3,'Curbele de nivel unesc pe hartă puncte cu aceeași altitudine.'],[['Rădăcină','Țesut','Sevă brută'],subjects,2,'Prin vasele lemnoase, seva brută urcă de la rădăcină spre frunze.']],
[['„Mi-ar place să prezint eu concluziile.”',['Mi-ar plăcea să prezint concluziile.','Mi-ar place să prezint concluziile.'],0,'La condiționalul prezent folosim infinitivul „a plăcea”. Forma corectă este „mi-ar plăcea”.'],['„Mai avem decât cinci minute.”',['Avem decât cinci minute.','Mai avem doar cinci minute.'],1,'Într-o construcție afirmativă folosim „doar”. Cu „decât” spunem „Nu mai avem decât cinci minute”.'],['„Proiectul a cărui concluzii le citesc e gata.”',['Proiectul ale cărui concluzii le citesc e gata.','Proiectul ale cărei concluzii le citesc e gata.'],0,'„Ale” se acordă cu „concluzii”, iar „cărui” se referă la „proiectul”.']]
];
const state={1:0,2:0,4:0,7:0,8:0,9:0};
const games=[0,1].map(()=>({hints:1,round:0,answers:[]}));
let page=0;

const tabs=labels=>'<div class="tabs">'+labels.map((label,i)=>`<button data-choice="${i}" aria-pressed="${i===state[page]}">${label}</button>`).join('')+'</div>';
const heading=(title=pages[page][1])=>`<div class="eyebrow">${pages[page][0]}</div><h1>${title}</h1>`;
const book='';
const example=(term,txt)=>`<div class="example"><h3>${term}</h3><p>${txt}</p></div>`;
function content(){
const s=state[page];
switch(page){
case 0:return `<div class="covertext"><div class="eyebrow">Proiect de echipă <b>✦</b> Clasa a X-a R</div><h1>Româna <em>dincolo de ora<br>de română</em></h1><div id="author">de Ojog Marius și Titei Daniel</div><button class="primary" data-page="1">${icon('play')}Începe prezentarea</button></div>${book}`;
case 1:return `<div>${heading()}<p class="lead">La un test, pot să găsesc răspunsul corect și totuși să pierd puncte. Totul depinde de <strong>verbul din cerință.</strong></p>${tabs(["Determină","Justifică"])}</div>
<div class="chalk" aria-live="polite"><div class="equation">x² − 5x + 6 = 0</div><h3>${s?'Justifică de ce ecuația are două rădăcini reale distincte.':'Determină rădăcinile reale ale ecuației.'}</h3><p>${s?'Discriminantul este pozitiv, deoarece Δ = 25 − 24 = 1. Prin urmare, ecuația are două soluții reale distincte.':'Descompun în factori și obțin (x − 2)(x − 3) = 0. Soluțiile sunt 2 și 3.'}</p></div>`;
case 2:return `<div>${heading()}<p class="lead">Într-o regiune, pădurea acoperă <strong>50% din teritoriu.</strong> Cum interpretez titlul unui articol despre defrișări?</p>${tabs(['Scade cu 20%','Scade la 20%'])}</div><div class="report" aria-live="polite"><div class="eyebrow">Exemplu ipotetic</div><h3>„Ponderea pădurilor scade <em>${s?'la':'cu'} 20%.”</em></h3><div class="plot">Inițial <b>50%</b><div><i></i></div>După scădere <b>${s?20:40}%</b><div><i style="width:${s?20:40}%"></i></div></div><p>${s?'„La” indică valoarea finală. Diferența față de 50% este de 30 de puncte procentuale.':'„Cu” indică reducerea relativă. Pierdem o cincime din suprafața împădurită. Pădurea ajunge să acopere 40% din teritoriu.'}</p></div>`;
case 3:return `<div>${heading()}<p class="lead">Eu îmi dau seama că am înțeles o idee când pot să i-o explic unui coleg fără să deschid manualul.</p></div><div class="quote">${image(1)}<blockquote>„De ce fac un pas înainte când frânează troleibuzul?”</blockquote><p>În timp ce troleibuzul încetinește, corpul meu tinde să își continue mișcarea. Așa simt <strong>inerția</strong> în drum spre liceu.</p></div>`;
case 4:return `${heading()}<div class="subjects">${subjects.map((t,i)=>`<button data-choice="${i}" aria-pressed="${s===i}">${image(i)}<span>${t}</span></button>`).join('')}</div><div class="prompt" aria-live="polite">${['Ce îmi spun intersecțiile unei parabole cu axa Ox?','Cum recunosc frânarea pe un grafic al vitezei în timp?','Cum recunosc la microscop o celulă vegetală?','Cum recunosc pe hartă sensul de curgere al unui râu?'][s]}</div>`;
case 5:return `${heading()}<div class="usage">${['Îmi justific răspunsul. „Ecuația are două rădăcini reale distincte, <strong>deoarece</strong> Δ este pozitiv.”','Descriu două mișcări. „Troleibuzul frânează <strong>în timp ce</strong> eu tind să mă deplasez înainte.”','Separ observația de explicație. „Văd perișori pe rădăcină. <strong>Rolul lor</strong> este să mărească suprafața de absorbție.”','Precizez termenul de comparație. „Pe acest versant, panta este mai abruptă <strong>decât</strong> pe cel opus.”'].map((t,i)=>`<div>${image(i)}${example(subjects[i],t)}</div>`).join('')}</div>`;
case 6:return `<div>${heading()}<p class="lead">„Cea mai ploioasă lună mai din istorie”</p><p class="detail">Aș publica acest titlu în revista liceului?</p><div class="rain"><div class="eyebrow">Date ipotetice</div><span>Mai 2025 <b>40 mm</b></span><span>Mai 2026 <b>60 mm</b></span></div></div><div class="steps">${[['Citesc','Verific anii și unitatea de măsură.'],['Scriu','Notez diferența de 20 mm.'],['Descriu','În mai 2026 a plouat mai mult decât în mai 2025.'],['Explic','Împart 20 la 40 și obțin o creștere de 50%.'],['Argumentez','Aș schimba titlul. Datele din doi ani nu dovedesc un record istoric.']].map(([k,v])=>example(k,v)).join('')}</div>`;
case 7:return `${heading()}${tabs(subjects)}<div class="dictionary">${image(s)}<div>${dict[s].map(([term,def,ex])=>`<section><h3>${term}</h3><div><p>${def}</p><p class="sample">„${ex}”</p></div></section>`).join('')}</div></div>`;
case 8:return `${heading()}${tabs(['Rădăcină','Pantă'])}<div class="senses">${(s?[[0,'Pe dreapta y = 2x + 1, când x crește cu 1, y crește cu 2. Panta este 2.'],[3,'Poteca urcă abrupt. Aici, panta arată cât de înclinat este terenul.']]:[[0,'În ecuația x² − 5x + 6 = 0, o rădăcină este o valoare care verifică egalitatea, de exemplu 3.'],[2,'Prin rădăcină, planta absoarbe apă și săruri minerale din sol.']]).map(([i,txt])=>`<section>${image(i)}${example(subjects[i],txt)}</section>`).join('')}</div>`;
case 9:return `${heading()}<div class="corrections">${mistakes.map(([a,b,c,d])=>`<section><div>${a}<del>${b}</del>${d}</div>${s?`<div>${a}<ins>${c}</ins>${d}</div>`:''}</section>`).join('')}</div><button data-choice="${1-s}" class="primary">${s?'Ascunde corecturile':'Arată corecturile'}</button>`;
case 10:return `${heading()}<div class="reasons">${mistakes.map(([a,b,c,d,t,e])=>`<section><div><del>${b}</del> <ins>${c}</ins></div>${example(t,e)}</section>`).join('')}</div>`;
case 11:case 12:return quiz(page-11);
case 13:return `<div>${heading()}<div class="reflection">${example('Când citesc','Mă opresc la verbul din cerință. „Determină” și „justifică” cer răspunsuri diferite.')}${example('Când vorbesc','Prin „inerție” explic ce simt în troleibuz când șoferul frânează.')}${example('Ce vreau să schimb','Vreau să închid caietul după fiecare lecție și să explic ideea printr-un exemplu al meu.')}</div><button class="plain" data-page="0">${icon('reset')}Înapoi la copertă</button></div>${book}`;
}}

function quiz(k){
 const g=games[k],q=quizzes[k],r=g.round,[question,options,key,why]=q[r],a=g.answers[r],answered=a!==undefined;
 const score=g.answers.filter((n,i)=>q[i][2]===n).length;
 return `<div class="intro">${heading()}<p class="detail">${k?'Corectați enunțul cu voce tare, apoi alegeți varianta corectă.':'Un singur cuvânt poate duce la mai multe răspunsuri. Cereți un indiciu înainte de a vota.'}</p><div class="tally">Runda ${r+1} din 3 <b>✦</b> Scor ${score} / 3</div></div>
 <div class="game"><h3 aria-live="polite">${k?question:question.slice(0,answered?3:g.hints).join(" · ")}</h3>${!k&&!answered&&g.hints<3?`<button class="hint" id="hint">Dezvăluie indiciul ${g.hints+1}</button>`:""}
 <div class="options">${options.map((o,i)=>`<button data-answer="${i}" ${answered||(!k&&g.hints<2)?'disabled':''} class="${answered?i===key?'correct':i===a?'wrong':'':''}"><span>${answered&&(i===key||a===i)?icon(i===key?'tick':'cross'):String.fromCharCode(65+i)}</span>${o}</button>`).join('')}</div>
 ${answered?`<div class="feedback" role="status"><p><strong>${a===key?'Corect!':'Răspunsul corect este '+String.fromCharCode(65+key)+'.'}</strong> ${why}</p>${r<2?'<button class="primary" id="advance">Runda următoare</button>':`<div class="endgame"><button class="primary" data-page="${page+1}">${k?'Reflecție finală':'Al doilea joc'}</button><button class="plain" id="again">${icon('reset')}Reia jocul</button></div>`}</div>`:''}</div>`;
}
const slide=$('stage'),panel=$('panel');
function render(keep=false){
 const y=slide.scrollTop;
 $('deck').dataset.p=page;
 document.body.classList.toggle('photograph',page===0||page===13);
 slide.innerHTML='<article class="'+([0,1,2,3,6,11,12,13].includes(page)?'split':'stack')+(keep?'':' enter')+'">'+content()+'</article>';

 slide.scrollTop=keep?y:0;
 $('count').innerHTML=page?`<b>${two(page)}</b><span>/</span>13`:'<b>Copertă</b>';
 $('progress').innerHTML=pages.slice(1).map((t,i)=>`<button data-page="${i+1}" title="${i+1}. ${t[1]}" aria-label="${i+1}. ${t[1]}" class="${page>i?'done':''}" ${page===i+1?'aria-current="step"':''}></button>`).join('');
 $('prev').disabled=!page;$('next').disabled=page===13;
 if(!keep)$('status').textContent=(page?'Slide '+page+'. ':'')+pages[page][1];
}
function go(n){
 if(n<0||n>13)return;
 if(panel.open)panel.close();
 page=n;render();
}
function showNotes(){
 const [section,title,time,note,tip]=pages[page];
 $('heading').textContent='Notițe pentru prezentare';
 $('inside').innerHTML=`<div class="notes"><div class="timing">${page?'Slide '+page:'Copertă'} · ${time} secunde · Total 6 min</div><h3>${title}</h3><p>${note}</p>${tip?'<aside>'+tip+'</aside>':''}

 <details><summary>Ghid de prezentare</summary><p>Folosește tastele ← și → sau glisează pe ecran. C deschide cuprinsul, N deschide notițele, F activează ecranul complet. Tasta Esc închide fereastra.</p><p>La slide-ul 7, alege pe rând disciplinele. La jocuri, adună voturile colegilor înainte de a apăsa pe răspuns.</p></details>
 <details><summary>Surse și licențe</summary><p>Repere lexicale din DEX, consultate pe dexonline.ro</p><div class="sources">${['rădăcină','pantă','pleonasm'].map(w=>`<a target="_blank" rel="noopener" href="https://dexonline.ro/definitie/${encodeURIComponent(w)}">${w}</a>`).join('')}</div><p>Datele numerice despre păduri și precipitații sunt exemple ipotetice.</p><a href="Manrope-OFL.txt" target="_blank" rel="noopener">Manrope · SIL Open Font License</a></details></div>`;
 openPanel();
}
function openPanel(){panel.showModal();panel.scrollTop=0;$('close').focus()}
function contents(){
 $('heading').textContent='Cuprins';
 $('inside').innerHTML='<div class="list">'+pages.map((p,i)=>`<button data-page="${i}" ${page===i?'aria-current="page"':''}><span>${i?two(i):icon('book')}</span>${i?p[1]:'Copertă'}</button>`).join('')+'</div>';openPanel();
}
$('toc').onclick=contents;$('notes').onclick=showNotes;
$('close').onclick=()=>panel.close();panel.onclick=e=>{if(e.target===panel){const b=panel.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)panel.close()}};
$('prev').onclick=()=>go(page-1);$('next').onclick=()=>go(page+1);
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b||b.disabled)return;
 const {choice,page:n,answer}=b.dataset;
 if(n!==undefined)return go(+n);
 if(choice!==undefined){state[page]=+choice;render(true);slide.querySelector('[data-choice][aria-pressed="true"],[data-choice].primary')?.focus({preventScroll:true});return}
 const g=games[page-11];
 if(!g)return;
 if(b.id==='hint'){g.hints=Math.min(3,g.hints+1);render(true);( $('hint')||slide.querySelector('.options button')).focus({preventScroll:true});return}
 if(answer!==undefined){g.answers.push(+answer);render(true);slide.querySelector('.feedback .primary').focus({preventScroll:true});slide.querySelector('.feedback').scrollIntoView({block:'nearest'})}
 if(b.id==='advance'||b.id==='again'){g.hints=1;if(b.id==='advance')g.round++;else{g.round=0;g.answers=[]}render(true);($('hint')||slide.querySelector('.options button')).focus();slide.querySelector('.game').scrollIntoView({block:'nearest'})}
});
const label=(id,txt,name)=>{const el=$(id);el.title=txt;el.setAttribute('aria-label',txt);el.innerHTML=icon(name)};
if(!document.fullscreenEnabled)$('full').hidden=true;
$('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{$('full').hidden=true}};
document.addEventListener('fullscreenchange',()=>document.fullscreenElement?label('full','Ieși din ecran complet (F)','shrink'):label('full','Ecran complet (F)','expand'));
document.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||e.target.tagName==='INPUT')return;
 const k=e.key.toLowerCase();
 if(panel.open){if(['n','c'].includes(k))panel.close();return}
 if(['arrowright','pagedown'].includes(k))go(page+1);
 else if(['arrowleft','pageup'].includes(k))go(page-1);
 else if(k==='home')go(0);else if(k==='end')go(13);
 else if(k==='c')contents();else if(k==='n')showNotes();else if(k==='f')$('full').click();
 else if(k===' '&&!e.target.closest('button'))$('motion').click();else return;
 e.preventDefault();
});
let touch;
slide.addEventListener('touchstart',e=>{touch=e.touches.length===1?e.touches[0]:null},{passive:true});
slide.addEventListener('touchend',e=>{if(!touch)return;const x=touch.clientX-e.changedTouches[0].clientX,y=touch.clientY-e.changedTouches[0].clientY;if(Math.abs(x)>Math.max(60,Math.abs(y)*1.7))go(page+Math.sign(x));touch=null},{passive:true});
// Praf auriu pe fundal, cu animații oprite la cererea utilizatorului.
const canvas=$('dust'),ctx=canvas.getContext('2d');
let paused=matchMedia('(prefers-reduced-motion: reduce)').matches,raf,t=0,prev=0;
const stars=Array.from({length:95},()=>[Math.random(),Math.random(),Math.random(),Math.random()*6.28]);
function paint(now){
 if(!paused)raf=requestAnimationFrame(paint);
 if(now&&now-prev<32)return;
 prev=now||0;
 const w=innerWidth,h=innerHeight;
 ctx.clearRect(0,0,w,h);
 stars.slice(0,w<650?75:215).forEach(([u,v,r,phase],i)=>{
 const x=u*w+Math.cos(phase+t*.24)*6,y=(v*h-t*(.8+2*r)+h*10)%h,l=.56+.39*Math.sin(phase+t*.7);
 ctx.fillStyle='#ffdb98';ctx.globalAlpha=l*(.12+.46*r);
 ctx.beginPath();ctx.arc(x,y,.35+r*.92,0,Math.PI*2);ctx.fill();

 });
 if(!paused)t+=.033;
}
function resize(){
 const d=Math.min(devicePixelRatio,1.5);
 canvas.width=innerWidth*d;canvas.height=innerHeight*d;ctx.setTransform(d,0,0,d,0,0);
 cancelAnimationFrame(raf);paint();
}
function motion(){
 document.body.classList.toggle('paused',paused);
 label('motion',paused?'Pornește animațiile':'Oprește animațiile',paused?'play':'pause');
 resize();
}
$('motion').onclick=()=>{paused=!paused;motion()};window.addEventListener('resize',resize);motion();render();






