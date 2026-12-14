'use strict';
// Display forms, spelling matches and the saved dictionary ID are separate concepts.
const Vocab=(()=>{
 const {extra,topics,cards,tags,forms}=vocabData;
 const matches=new Map(),study=[],levels=['Starter','Everyday','Independent','Extended','Advanced'];
 const bounds=[0,500,1500,2500,3750,5000];
 const posNames={adj:'adjective',adv:'adverb',intj:'interjection',conj:'conjunction',num:'numeral',prep:'preposition',pron:'pronoun',det:'determiner'};
 let level=-1,topic=-1,mode='read',page=0,search='',hit=new Map();
 const norm=s=>clean(s).replace(/[־–—-]/g,' ').replace(/[.,?!״׳"“”]/g,'').trim().replace(/\s+/g,' ');
 const term=w=>w.study?.term||w.alias||plain(w.he);
 const gloss=w=>w.study?.gloss||w.en;
 const face=w=>w.tr&&state.vowels?w.he:w.study?.term||w.alias||(state.vowels?w.he:plain(w.he));
 const band=i=>bounds.findIndex(n=>n>i)-1;
 const position=w=>posNames[w.study?.pos]||w.study?.pos||'';
 function append(){
  for(const [he,en] of extra)words.push({he,en,forms:[],senses:[['Ivrit · contemporary usage',en]]});
 }
 function init(){
  cards.forEach(([id,term,gloss,pos,topic,ex,translation,source],i)=>{
   const w=words[id];
   w.study={i,term,gloss,pos,topic,ex,translation,source};
   w.keys.push(norm(term),...gloss.split(',').map(norm));
   if(!w.ex&&w.tr){w.ex=ex;w.translation=translation}
   study.push(w);
  });
  for(const [id,list] of Object.entries(forms)){
   for(const [tag,form] of list){
    if(!matches.has(form))matches.set(form,[]);
    matches.get(form).push([+id,tag]);
   }
  }
 }
 function explain(tag){
  let s=tags[tag],v=s.split(';');
  const type=v.shift();
  if(type==='V.MSDR')return 'Action noun';
  if(type==='N'&&s.includes('PSSD'))return v.includes('PL')?'Plural · construct or possession':'Singular · construct or possession';
  const keys={N:'Noun',ADJ:'Adjective',V:'Verb',OBS:'attested form',NDEF:'indefinite',DEF:'definite',NFIN:'infinitive',PRS:'present',PST:'past',FUT:'future',IMP:'imperative',MASC:'masculine',FEM:'feminine',SG:'singular',PL:'plural',1:'first person',2:'second person',3:'third person'};
  return [keys[type],...v.map(k=>keys[k])].filter(Boolean).join(' · ');
 }
 function analyze(q){
  hit.clear();if(!/^[א-ת]+$/.test(q))return;
  function collect(s,prefix){
   for(const [id,tag] of matches.get(s)||[]){
    const label=(prefix?'Possible prefix '+prefix+' · ':'')+explain(tag);
    if(!hit.has(id))hit.set(id,[]);
    const existing=hit.get(id);
    if(!existing.includes(label)&&existing.length<4)existing.push(label);
   }
  }
  collect(q,'');
  // Keep exact forms first. Prefix removal is only a suggestion, never a replacement.
  for(const p of ['וה','וב','ול','מה','כש','שה','כשה','שב','ה','ב','ל','מ','כ','ו','ש']){
   if(!q.startsWith(p)||q.length<p.length+2)continue;
   const base=q.slice(p.length);
   if(base.length>=3)collect(base,p);
   for(const w of heads.get(base)||[])if(!hit.has(w.id))hit.set(w.id,['Possible prefix '+p+' · '+base]);
  }
 }
 const heads=new Map();
 function prepare(){
  init();
  for(const w of words)if(!w.bib)for(const s of new Set([w.he,term(w)].map(norm))){
   if(!heads.has(s))heads.set(s,[]);
   heads.get(s).push(w);
  }
 }
 function rank(w,q){
  const notes=hit.get(w.id),k=w.keys;
  if(!w.bib&&(k[0]===q||w.study&&norm(term(w))===q||w.tr&&k[1]===q))return w.tr?0:1;
  if(notes&&!notes[0].startsWith('Possible'))return 2;
  if(notes)return 3;
  if(k.includes(q))return 4;
  if(k.some(s=>s.startsWith(q)))return 5;
  if(k.some(s=>s.includes(' '+q)))return 6;
  return k.some(s=>s.includes(q))?7:-1;
 }
 const notes=w=>filter!=='biblical'&&query&&hit.has(w.id)?hit.get(w.id):[];
 function summary(w){
  const line=notes(w).find(m=>m.includes('Verb ·')||m.includes('Noun ·'));
  const key=line?.includes('Verb')?'verb':'noun';
  const hitSense=line&&w.senses?.find(([k])=>k===key);
  return hitSense?hitSense[1]:w.study?.gloss||w.en;
 }
 function shortLabel(w){
  const info=notes(w)[0];
  return info||w.tr||position(w)||w.senses?.[0][0]||'Modern Hebrew';
 }
 function context(w){
  const a=w.study;
  if(!a)return '';
  const src=a.source;
  let label=src==='frame'?'Practice phrase':!src?'In context':src.startsWith('iahlt')?'Hebrew Wikipedia · IAHLT':'Knesset transcript · IAHLT';
  const source=src&&src!=='frame'?`<small>Excerpt · ${esc(src)}</small>`:'';
  return `<div class="vcontext"><small>${label}</small><div>${h(a.ex)}${sound(a.ex)}</div>${a.translation?'<span>'+esc(a.translation)+'</span>':''}${source}</div>`;
 }
 const cardLabel=w=>w.study?`${levels[band(w.study.i)]} · ${topics[w.study.topic]} · #${w.study.i+1}`:'';
 function detailInfo(w){
  let rows=forms[w.id]||[],a=w.study;
  let alt=a&&norm(a.term)!==norm(w.he);
  const current=location.hash==='#dictionary'?notes(w):[];
  const activeSense=current.length?summary(w):'';
  const links=a?`<p><a href="https://tatoeba.org/en/sentences/search?from=heb&amp;to=eng&amp;query=${encodeURIComponent(a.term)}" target="_blank" rel="noopener noreferrer">More examples on Tatoeba ↗</a></p>`:'';
  return (current.length?`<div class="vcontext"><strong>${h(query)}</strong>${current.map(m=>'<small>'+esc(m)+'</small>').join('')}<p>${esc(activeSense)}</p><small>Check the meaning against the sentence.</small></div>`:'')+
   (a?`<small>${esc(cardLabel(w))}</small>${alt?'<div class="spoken">'+h(a.term,'sample')+sound(a.term)+'</div>':''}${w.tr?'':'<h3>'+esc(a.gloss)+'</h3>'}${context(w)}${links}`:'')+
   (rows.length?`<details class="vforms"><summary>Word forms · ${rows.length} analyses</summary><small>Some spellings have more than one reading. Forms can belong to different senses of this headword.</small>
   ${rows.map(([tag,f])=>`<div class="item">${h(f,'sample')}<small>${esc(explain(tag))}</small>${sound(f)}</div>`).join('')}</details>`:'');
 }
 function selected(){
  const q=norm(search);
  return study.filter(w=>(level<0||band(w.study.i)===level)&&(topic<0||w.study.topic===topic)&&(!q||w.keys.some(k=>k.includes(q))));
 }
 
 function order(pool){
  const today=new Set(reviewed()),day=dateKey();
  const priority=w=>today.has(w.id)?1e7:(state.stats[w.id]?.due??day+.5);
  return [...pool].sort((a,b)=>priority(a)-priority(b));
 }
 function pageRows(){
  let rows=selected(),seen=rows.filter(w=>state.stats[w.id]).length,total=rows.length;
  const from=page*20,to=Math.min(total,from+20);
  const today=new Set(reviewed()),date=dateKey();
  const due=w=>state.stats[w.id]&&state.stats[w.id].due<=date&&!today.has(w.id);
  const ready=rows.filter(due).length;
  $('#vstats').innerHTML=`<div><strong>${seen.toLocaleString()} / ${total.toLocaleString()} reviewed</strong> · ${ready} due</div><progress max="${total||1}" value="${seen}"></progress>`;
  $('#vstart').innerHTML=total?button('vgo',icon('play',17)+'Practice '+Math.min(total,state.goal),'primary'):'';
  $('#vlist').innerHTML=total?`<div class="vbar"><strong>${from+1}–${to} of ${total.toLocaleString()}</strong>
   ${total>20?'<select aria-label="Go to card range" id="vjump">'+Array.from({length:Math.ceil(total/20)},(_,j)=>'<option value="'+j+'" '+(page===j?'selected':'')+'>'+(j*20+1)+'–'+Math.min(total,j*20+20)+'</option>').join('')+'</select>':''}
   <div class="chips">${page?button('vpage:-1','Previous','link'):''}${to<total?button('vpage:1','Next '+Math.min(20,total-to),'link'):''}</div></div>
   ${rows.slice(from,to).map(w=>`<div class="entry"><button type="button" class="wordrow" data-action="word:${w.id}"><span>${h(face(w),'sample')}<small>#${w.study.i+1} · ${levels[band(w.study.i)]}</small></span><span class="gloss">${esc(gloss(w))}<small>${esc(topics[w.study.topic])}${state.stats[w.id]?due(w)?' · Due':' · Reviewed':''}</small></span></button>${sound(face(w))}${bookmark(w.id)}</div>`).join('')}`:'<p>No cards match those filters. Try all topics or another spelling.</p>';
  if(total>20)$('#vjump').onchange=e=>{page=+e.target.value;pageRows()};
 }
 const modes=[['read','Hebrew → English'],['write','English → Hebrew'],['listen','Listen & type']];
 function controls(){
  return `<div class="chips vmode" role="group" aria-label="Practice mode">${modes.map(([k,s])=>'<button type="button" data-action="vmode:'+k+'" class="chip '+(mode===k?'on':'')+'" aria-pressed="'+(mode===k)+'">'+s+'</button>').join('')}</div>`;
 }
 function show(){
  const options=(a,id)=>a.map((n,j)=>'<option value="'+j+'" '+(id===j?'selected':'')+'>'+esc(n)+'</option>').join('');
  main.innerHTML=desc('Vocabulary','5,000 words and expressions · Choose a level, a topic or both.')+
   `<section class="panel vpanel"><div class="vbar"><div id="vstats"></div><div id="vstart"></div></div>
   <div class="vfilters"><label>Level<select id="vlevel"><option value="-1">All levels</option>${options(levels.map((l,j)=>l+' · '+(bounds[j]+1)+'–'+bounds[j+1]),level)}</select></label>
   <label>Topic<select id="vtopic"><option value="-1">All topics</option>${options(topics,topic)}</select></label></div>
   ${controls()}<small>${mode==='listen'?'Select Play Hebrew to hear your device’s Hebrew voice. If unavailable, switch to reading.':'Due cards come first, followed by new words in course order.'}</small>
   <div class="vbar vlinks">${button('start:daily','Daily practice','link')} ${state.saved.length?button('start:saved','Practice saved ('+state.saved.length+')','link'):'<a class="link" href="#dictionary">Save words in Dictionary</a>'}</div><details class="vforms"><summary>About this course</summary><p>The first 500 cards include translated examples. Later cards mix original examples, automatically assembled practice phrases and authentic Hebrew excerpts. Some excerpts illustrate an inflected form or another sense. Use the full dictionary entry to compare readings.</p>
   <p>The sequence starts with everyday needs, then uses Hebrew word frequency, word type and difficulty to order the selection. Levels describe this course. Spelling matches are suggestions. You decide what to review again.</p>
   <p>Progress counts words reviewed in any mode. A word can have more than one meaning, such as ${h('שֵׁם')} (name) and ${h('שָׁם')} (there). Daily practice draws from the whole course and your saved words.</p></details>
   </section><div class="vbar vtitle"><h2>Browse cards</h2><input id="vsearch" type="search" dir="auto" aria-label="Search the course" placeholder="Hebrew or English" maxlength="75" value="${esc(search)}"></div>
   <section id="vlist" class="panel entries"></section><details class="panel vforms"><summary>Original decks and saved words</summary>${deckGrid()}</details>`;
  $('#vlevel').onchange=e=>{level=+e.target.value;page=0;pageRows()};
  $('#vtopic').onchange=e=>{topic=+e.target.value;page=0;pageRows()};
  $('#vsearch').oninput=e=>{search=e.target.value;page=0;pageRows()};
  pageRows();
 }
 function practice(){
  const s=session,w=s.queue[0],key=term(w),meaning=gloss(w),typed=s.mode!=='read',reveal=s.show;
  const prompt=s.mode==='listen'?'<div class="spoken"><button class="primary" data-action="vplay">'+icon('volume-2')+'Play Hebrew</button></div><p>Type what you hear.</p>'+button('vtext','Switch to reading','link'):
    typed?'<h2>'+esc(meaning)+'</h2><p>Write this in Hebrew.</p>':'<div class="spoken">'+h(face(w),'bigword')+sound(face(w))+'</div><p>What does this mean?</p>';
  let answer='';
  if(reveal){
   const guess=s.guess||'';
   const expected=[key,...(w.tr?[w.he,w.alias||'']:[])].filter(Boolean).map(norm);
   const matched=!!guess.trim()&&expected.includes(norm(guess));
   answer=`${typed&&guess.trim()?'<p>'+h(guess)+' · '+(matched?'Spelling matches':'Compare with the course form')+'</p>':''}
   <div class="spoken">${h(face(w),'bigword')}${sound(face(w))}</div>
   ${w.tr?'<div class="tr">'+esc(w.tr)+'</div>':''}<h2>${esc(meaning)}</h2>
   ${w.study?'<small>'+esc(cardLabel(w))+'</small>'+context(w):''}
   ${!w.study&&w.ex?'<div class="example">'+h(w.ex)+'<div>'+esc(w.translation)+'</div></div>':''}
   ${typed?'<small>Other answers may work in context. Rate your own recall.</small>':''}`;
  }else if(typed){
   answer='<input id="vguess" dir="rtl" lang="he" maxlength="140" autocomplete="off" aria-label="Your Hebrew answer" placeholder="עברית">'+
   '<details class="vkeys"><summary>Hebrew keyboard</summary><div class="gpad">'+[...'אבגדהוזחטיכךלמםנןסעפףצץקרשת','Space','⌫'].map(k=>button('vkey:'+k,k)).join('')+'</div></details>';
  }
  const n=s.total-s.queue.length;
  dialog(esc(s.title),`<div class="flashhead"><span>Word ${n+1} of ${s.total}</span>${bookmark(w.id)}</div><progress max="${s.total}" value="${n}"></progress>
   <div class="flashbody vcard">${reveal?'':prompt}${answer}</div>
   <div class="actions">${reveal?button('rate:again',icon('rotate-ccw')+'Again','secondary')+button('rate:know',icon('check')+'Got it','primary'):button('reveal',typed?'Check answer':'Show answer','primary')}</div>`,'study');
  if(!reveal&&typed){
   const field=$('#vguess');
   field.oninput=()=>{s.guess=field.value};
   field.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();s.guess=field.value;s.show=true;flash()}};
  }
 }
 function handle(act,arg,b){
  switch(act){
   case 'vmode':mode=arg;show();break;
   case 'vgo':start('course');break;
   case 'vpage':page+=+arg;pageRows();$('#vlist').scrollIntoView({block:'start'});break;
   case 'vplay':speak(face(session.queue[0]),b);break;
   case 'vtext':session.mode='read';session.guess='';flash();break;
   case 'vkey':{
    const input=$('#vguess'),l=input.selectionStart,r=input.selectionEnd;
    input.setRangeText(arg==='Space'?' ':arg==='⌫'?'':arg,arg==='⌫'&&l===r?Math.max(0,l-1):l,r,'end');input.focus();input.oninput();break
   }
  }
 }
 return {append,prepare,study,analyze,rank,summary,notes,shortLabel,detailInfo,mode:()=>mode,term,gloss,show,selected,order,practice,handle,matches};
})();
