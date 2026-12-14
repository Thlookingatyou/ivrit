'use strict';
const book=(()=>{
 const parts=['Words and simple sentences','The noun phrase','Building a clause','Tense and argument structure','The seven verb patterns','Weak and irregular verbs','Complex sentences','Style and argument','Final examination'];
 const entries=grammarText.flatMap((part,u)=>part.split(/^@/m).slice(1).map((source,k)=>{
  const [head,...lines]=source.trim().split('\n'),[title,lead]=head.split('|');
  const tasks=lines.filter(l=>/^[?!]/.test(l)).map(l=>{
   const [prompt,key,note]=l.slice(1).split('|');
   return {open:l[0]==='!',prompt,key,note};
  });
  const num=u===8?'Exam':k===5?'Reading':u*5+k+1;
  return {title,lead,lines,tasks,u,num,source};
 }));
 const idx=n=>lessons.length+n;
 const done=n=>state.completed.includes(idx(n));
 const link=n=>'#chapter/'+(n+1);
 const label=n=>typeof entries[n].num==='number'?'Chapter '+entries[n].num:entries[n].num;
 const rich=s=>esc(s).replace(/[\u0591-\u05f4]+(?: [\u0591-\u05f4]+)*/g,t=>h(t));
 const fold=s=>s.normalize('NFD').toLowerCase().replace(/[\u0591-\u05bd\u05bf\u05c1-\u05c7\u0300-\u036f'"’‘“”״׳]/g,'').replace(/[.,?!:;()־–—-]/g,' ').trim().replace(/\s+/g,' ');
 const correct=(q,value)=>!q.open&&q.key.split('/').some(key=>fold(value)===fold(key));
 function line(n){
  const {num,title,u}=entries[n],mark=typeof num==='number'?String(num).padStart(2,'0'):icon(num==='Exam'?'graduation-cap':'book-open');
  return `<a class="lessonrow volume" href="${link(n)}"><span class="tile t${u%5}">${mark}</span><span><strong>${rich(title)}</strong><small>${done(n)?'Completed':u===8?'Two hours · 32 points':typeof num==='number'?'Unit '+(u+1)+' · '+entries[n].tasks.length+' exercises':'Cumulative review'}</small></span>${done(n)?icon('circle-check',23):icon('chevron-right')}</a>`;
 }
 const order=()=>entries.map((_,n)=>n).sort((a,b)=>Number(done(a))-Number(done(b)));
 const homeRows=()=>order().slice(0,3).map(line).join('');
 function grid(rows){
  return '<div class="gscroll" tabindex="0" role="region" aria-label="Grammar table"><table>'+rows.map((r,i)=>'<tr>'+r.map((cell,j)=>i&&j?'<td>'+rich(cell)+'</td>':'<th scope="'+(i?'row':'col')+'">'+rich(cell)+'</th>').join('')+'</tr>').join('')+'</table></div>';
 }
 // Columns are real word forms, including written irregularities. Avoid deriving them by concatenation.
 const atlas=[
 ['Pattern','Pa’al','Nif’al','Pi’el','Pu’al','Hif’il','Huf’al','Hitpa’el'],
 ['Sense','write','be examined','arrange','be arranged','invite','be invited','get dressed'],
 ['Infinitive','לכתוב','להיבדק','לסדר','—','להזמין','—','להתלבש'],
 ...`Past אני כתבתי נבדקתי סידרתי סודרתי הזמנתי הוזמנתי התלבשתי
Past אתה כתבת נבדקת סידרת סודרת הזמנת הוזמנת התלבשת
Past את כתבת נבדקת סידרת סודרת הזמנת הוזמנת התלבשת
Past הוא כתב נבדק סידר סודר הזמין הוזמן התלבש
Past היא כתבה נבדקה סידרה סודרה הזמינה הוזמנה התלבשה
Past אנחנו כתבנו נבדקנו סידרנו סודרנו הזמנו הוזמנו התלבשנו
Past אתם כתבתם נבדקתם סידרתם סודרתם הזמנתם הוזמנתם התלבשתם
Past אתן כתבתן נבדקתן סידרתן סודרתן הזמנתן הוזמנתן התלבשתן
Past הם/הן כתבו נבדקו סידרו סודרו הזמינו הוזמנו התלבשו
Present m.sg. כותב נבדק מסדר מסודר מזמין מוזמן מתלבש
Present f.sg. כותבת נבדקת מסדרת מסודרת מזמינה מוזמנת מתלבשת
Present m.pl. כותבים נבדקים מסדרים מסודרים מזמינים מוזמנים מתלבשים
Present f.pl. כותבות נבדקות מסדרות מסודרות מזמינות מוזמנות מתלבשות
Future אני אכתוב אבדק אסדר אסודר אזמין אוזמן אתלבש
Future אתה תכתוב תיבדק תסדר תסודר תזמין תוזמן תתלבש
Future את תכתבי תיבדקי תסדרי תסודרי תזמיני תוזמני תתלבשי
Future הוא יכתוב ייבדק יסדר יסודר יזמין יוזמן יתלבש
Future היא תכתוב תיבדק תסדר תסודר תזמין תוזמן תתלבש
Future אנחנו נכתוב ניבדק נסדר נסודר נזמין נוזמן נתלבש
Future אתם/אתן תכתבו תיבדקו תסדרו תסודרו תזמינו תוזמנו תתלבשו
Future הם/הן יכתבו ייבדקו יסדרו יסודרו יזמינו יוזמנו יתלבשו
Command אתה כתוב היבדק סדר — הזמן — התלבש
Command את כתבי היבדקי סדרי — הזמיני — התלבשי
Command אתם/אתן כתבו היבדקו סדרו — הזמינו — התלבשו`.split('\n').map(s=>{let [a,b,...forms]=s.split(' ');return [a+' '+b,...forms]})
 ];
 const refs=()=>`<details class="gref" ${location.hash==='#grammar/verbs'?'open':''}><summary>Verb tables · all seven binyanim</summary>
 <p>Read across to compare patterns and down to follow one verb. Scroll sideways for more columns. These are common Modern Hebrew forms in ordinary spelling. Second-person past singular endings sound different even when written alike. Compare katavta and katavt. A dash marks a form generally unavailable in that pattern.</p>${grid(atlas)}
 <p>For pronunciation and stem changes see chapters 16–24. For irregular families see chapters 26–30. Passive forms describe possible inflections even where another construction is more idiomatic.</p></details>
 <details class="gref"><summary>Terminology and notation</summary>
 ${grid([['Term','Hebrew','How to identify it'],['Root','שורש','Shared consonants of a family, such as כתב.'],['Verb pattern','בניין','A template for forming verbs. Pa’al is also called Qal.'],['Noun pattern','משקל','A template such as the one in מכתב.'],['Infinitive','שם הפועל','A verb without person or tense, e.g. לכתוב.'],['Participle','בינוני','A form like כותבת that can serve as present verb, adjective or noun.'],['Action noun','שם פעולה','An event treated as a noun, e.g. כתיבה.'],['Construct','סמיכות','Two or more linked nouns, e.g. מכתב המנהל.'],['Subject','נושא','The expression normally controlling agreement.'],['Predicate','נשוא','What is asserted about the subject.'],['Object','מושא','An argument selected by a verb, directly or via a preposition.'],['Subordinate clause','פסוקית','A subordinate unit with its own predication.'],['Pronoun','כינוי גוף','A form standing for a participant, e.g. היא.']])}
 <p>m. and f. indicate gender, sg. and pl. indicate number. Romanization approximates common Israeli speech. Read kh or ch as in Bach, ts as in cats, sh as in ship and vowels as in Spanish. Capitals within words can indicate stress. Pointed forms clarify pronunciation. Practice writing in everyday unpointed spelling.</p></details>
 <details class="gref"><summary>Scope and further reading</summary>
 <p>This course covers contemporary Israeli Hebrew, from the basic clause to edited prose. Historical, biblical and highly literary forms need separate study. Work through each reading without its translation first. Revisit errors a week later with a new example. For independent assessment, ask a proficient reader to critique your original prose.</p>
 <p>Coffin and Bolozky, <a href="https://www.cambridge.org/core/books/reference-grammar-of-modern-hebrew/3A752747E9E02EBABABCB8F3341544E0">A Reference Grammar of Modern Hebrew</a> · <a href="https://eng.hebrew-academy.org.il/our-work/language-decisions/grammar/">Academy of the Hebrew Language</a> · <a href="https://www.pealim.com/">Pealim verb dictionary</a></p>
 <p>University course outlines for comparison · Hebrew University of Jerusalem, <a href="https://overseas.huji.ac.il/wp-content/uploads/2023/07/Syllabus-Level-Aleph-2023-REVISED.pdf">Aleph</a>, <a href="https://overseas.huji.ac.il/wp-content/uploads/2023/02/Syllabus-Level-Gimel-2022.pdf">Gimel</a> and <a href="https://overseas.huji.ac.il/wp-content/uploads/2023/01/Syllabus-Level-Dalet-2022.pdf">Dalet</a>.</p></details>`;
 function contents(){
  const total=entries.filter((_,n)=>done(n)).length, next=order()[0];
  main.innerHTML=`<div class="gbook"><section class="panel gintro"><div class="gflex"><div><small>MODERN HEBREW · ${total} / 49 COMPLETE</small><h1>Grammar</h1><p>40 chapters · 8 cumulative readings · Final examination</p></div>
  <a href="${link(next)}" class="primary">${total===49?'Revisit the course':total?'Continue · '+label(next):'Begin chapter 1'} ${icon('chevron-right',18)}</a></div>
  ${refs()}</section>
  <input type="search" dir="auto" id="gfind" aria-label="Search grammar" placeholder="Search the course in English or Hebrew" maxlength="100">
  <small id="ghits" role="status"></small><div class="gparts"></div>
  <details class="panel gref"><summary>Optional primer · ${lessons.filter((_,i)=>state.completed.includes(i)).length} of 12 completed</summary>${lessons.map((_,i)=>row(i)).join('')}</details></div>`;
  const list=(value='')=>{
   const term=fold(value);let hits=0;
   $('.gparts').innerHTML=parts.map((name,u)=>{
    let rows=entries.map((e,n)=>{
     if(e.u!==u||!fold([name,label(n),e.source].join(' ')).includes(term))return '';
     hits++;return line(n);
    }).join('');
    return rows?`<section class="panel path"><small>${u===8?'CAPSTONE':'UNIT '+(u+1)}</small><h2>${name}</h2>${rows}</section>`:'';
   }).join('');
   $('#ghits').textContent=term?(hits?hits+' matching sections':'No matches. Try a shorter phrase or a different spelling.'):'';
  };
  list();$('#gfind').oninput=e=>list(e.target.value);
 }
 function prose(lines){
  let table=[],html='';
  function end(){if(table.length)html+=grid(table);table=[]}
  for(const l of lines){
   if(!l)continue;
   const s=l.slice(1);
   if(l[0]==='|'){table.push(s.split('|'));continue}
   end();
   switch(l[0]){
    case ':':html+='<h2>'+rich(s)+'</h2>';break;
    case '>':html+='<div class="gpassage">'+h(s)+sound(s)+'</div>';break;
    case '*':html+='<p class="gwords">'+rich(s)+'</p>';break;
    case '~':html+='<details class="gref"><summary>English translation</summary><p>'+rich(s)+'</p></details>';break;
    case '=':{
     const [he,tr,en,note]=s.split('|');
     html+=`<div class="gexample"><div>${h(he)} ${sound(he)}</div><small>${esc(tr)}</small><strong>${esc(en)}</strong><p>${rich(note)}</p></div>`;
     break;
    }
    default:html+='<p>'+rich(l)+'</p>';
   }
  }
  end();return html;
 }
 // Draft text remains in memory only. Keep each signed-in session separate from guest work.
 const drafts=new Map();
 function read(n){
  const {title,lead,u,lines,tasks}=entries[n],exam=u===8;
  const id=Cloud.readerKey()+'-'+n;
  if(!drafts.has(id))drafts.set(id,tasks.map(()=>({text:'',status:'',score:null})));
  const work=drafts.get(id);
  let q=0,started=false,body='',block=[];
  for(const l of lines){
   if(!/^[?!]/.test(l)){
    if(started&&l.startsWith(':'))body+=prose([l]);
    else block.push(l);
    continue;
   }
   if(!started){
    body+=prose(block)+'<section class="gpractice"><h2>'+(exam?'Answer sheet':'Exercises')+'</h2><p>Use everyday Hebrew spelling. Short answers are checked against a key. For longer answers, compare your work with the model and assess it yourself. Only completed sections are saved. Download your answers below to keep a copy before you refresh or close the tab.</p>';
    started=true;
   }
   const t=tasks[q],a=work[q];
   body+=`<div class="gquestion" data-question="${q}">
    <label for="ga${q}"><small>${q+1} · ${t.open?'Written response':'Short answer'}${exam?(t.open?' · 4 points':' · 2 points'):''}</small>${rich(t.prompt)}</label>
    <textarea id="ga${q}" dir="auto" rows="${t.open?5:1}" maxlength="${t.open?8000:500}" spellcheck="false">${esc(a.text)}</textarea>
    <div class="gtools"><button class="secondary gcheck">${t.open?'Compare with model':'Check answer'}</button><button class="link gkeys" aria-expanded="false">א Hebrew keyboard</button></div>
    <div class="gpad" hidden></div><div class="gfeedback" aria-live="polite"></div>
   </div>`;q++;
  }
  main.innerHTML=`<article class="panel reader gbook"><div class="gflex"><a class="link" href="#grammar">← Contents</a><a class="link" href="#grammar/verbs">Verb tables</a></div>
  <p class="meta">${exam?'CAPSTONE':'UNIT '+(u+1)+' · '+label(n).toUpperCase()} ${done(n)?' · COMPLETED':''}</p><h1>${rich(title)}</h1>
  <p class="glead">${rich(lead)}</p>${body}
  <div class="gfinish" role="status"></div></section>
  <details class="gref ganswer"><summary>Answer key and commentary</summary>${tasks.map((t,j)=>'<p><strong>'+(j+1)+'. '+rich(t.key)+'</strong><br>'+rich(t.note)+'</p>').join('')}</details>
  <div class="gflex gnav">${n?`<a class="link" href="${link(n-1)}">← Previous</a>`:''}<a class="link" href="#grammar">Contents</a>
  ${n<entries.length-1?`<a class="link" href="${link(n+1)}">Next · ${label(n+1)} →</a>`:''}</div></article>`;
  const result=$('.gfinish');
  function tally(){
   const finished=work.filter(a=>a.score!==null).length,complete=finished===tasks.length;
   const mark=work.reduce((s,a)=>s+(a.score||0),0);
   const passed=mark>=27&&work.slice(8).every(a=>a.score>=3);
   result.innerHTML=`<strong>${finished} of ${tasks.length} reviewed</strong>
    ${exam&&complete?`<p>Self-assessed result · ${mark}/32. ${passed?'Target reached. Seek independent feedback on Part B.':'Review the chapters listed with your answers and try a new passage.'}</p>`:''}
    <div class="gtools">${done(n)?'<strong>Completion saved</strong>':'<button class="primary" id="grecord" '+(complete?'':'disabled')+'>Record completion</button>'}
    <button class="link" id="gexport">Download answers</button><button class="link" id="grepeat">Clear answers</button></div>`;
   if(!done(n))$('#grecord').onclick=()=>{
    if(!complete||done(n))return;
    state.completed.push(idx(n));active();tally();
   };
   $('#gexport').onclick=()=>{
    const text=[title, ...lines.filter(l=>l.startsWith('>')).map(l=>l.slice(1)),
     ...tasks.map((t,j)=>(j+1)+'. '+t.prompt+'\n'+(work[j].text||'—'))].join('\n\n');
    const url=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));
    const anchor=document.createElement('a');
    anchor.href=url;anchor.download='Ivrit-'+label(n).replace(' ','-')+'-'+(u+1)+'.txt';
    anchor.click();setTimeout(()=>URL.revokeObjectURL(url),30000);
   };
   $('#grepeat').onclick=()=>{
    if(work.some(a=>a.text)&&!window.confirm('Clear these answers? Saved completion will stay.'))return;
    drafts.delete(id);read(n);$('#ga0').focus();
   };
  }
  main.querySelectorAll('[data-question]').forEach((el,i)=>{
   const t=tasks[i],a=work[i],input=el.querySelector('textarea'),out=el.querySelector('.gfeedback');
   const check=el.querySelector('.gcheck'),keys=el.querySelector('.gkeys'),pad=el.querySelector('.gpad');
   function feedback(){
    const matched=a.status==='match',review=a.status==='review';
    check.disabled=!a.text.trim();
    if(!a.status){out.innerHTML='';return}
    out.innerHTML=`<strong>${matched?'Matches the key':review?'Model answer':'Different from the key'}</strong>
    ${matched?'':'<div class="gmodel">'+rich(t.key)+'</div>'}<p>${rich(t.note)}</p>`;
    if(!matched){
     if(exam&&t.open){
      out.innerHTML+='<label>Criteria met <select><option value="">Choose a score</option>'+[0,1,2,3,4].map(k=>'<option '+(a.score===k?'selected':'')+'>'+k+'</option>').join('')+'</select></label>';
      el.querySelector('select').onchange=e=>{a.score=e.target.value===''?null:Number(e.target.value);tally()};
     }else if(a.score!==null)out.innerHTML+='<strong>'+ (exam?'Reviewed · 0 points':'Self-reviewed')+'</strong>';
     else{
      out.innerHTML+=`<button class="link">${review?'My answer meets the criteria':exam?'Record as missed':'My wording is equivalent'}</button> · Edit above to retry`;
      out.querySelector('button').onclick=()=>{a.score=exam?0:1;feedback();tally()};
     }
    }
   }
   input.oninput=()=>{a.text=input.value;a.status='';a.score=null;feedback();tally()};
   check.onclick=()=>{
    if(!input.value.trim())return;
    a.text=input.value;a.status=t.open?'review':correct(t,a.text)?'match':'different';
    a.score=a.status==='match'?2:null;feedback();tally();
   };
   keys.onclick=()=>{
    pad.hidden=!pad.hidden;keys.setAttribute('aria-expanded',String(!pad.hidden));
    if(!pad.hidden&&!pad.childElementCount){
     pad.innerHTML=[...'אבגדהוזחטיכךלמםנןסעפףצץקרשת','Space','⌫'].map(s=>'<button>'+s+'</button>').join('');
     pad.onclick=e=>{
      if(e.target.tagName!=='BUTTON')return;
      const s=e.target.textContent,l=input.selectionStart,r=input.selectionEnd;
      input.setRangeText(s==='Space'?' ':s==='⌫'?'':s,s==='⌫'&&l===r?Math.max(0,l-1):l,r,'end');
      input.focus();input.oninput();
     };
    }
   };
   feedback();
  });
  tally();
 }
 return {contents,read,homeRows,correct,entries,atlas};
})();
