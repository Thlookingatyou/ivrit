'use strict';
const $=s=>document.querySelector(s), main=$('main'), modal=$('dialog');
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const clean=s=>s.normalize('NFD').toLowerCase().replace(/[\u0591-\u05c7\u0300-\u036f'’]/g,'').trim();
const h=(s,c='')=>`<bdi dir="rtl" lang="he" class="${c}">${esc(s)}</bdi>`;
const icon=(id,size=20)=>`<svg width="${size}" height="${size}" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${icons[id]}</svg>`;
icons.cards='<rect x="7.5" y="6.5" width="14" height="15" rx="2.5"/><path d="m15 3-9.5-.5a2.4 2.4 0 0 0-2.6 2.2L2 16a2 2 0 0 0 2 2.3"/>';
icons.abc='<path d="M5 3c2.5 6 11.5 12.5 14 18M5 20c-1-5 2-8 5-10M15 14c4-3 4-7 3-11" stroke-width="2.7"/>';
const button=(action,content,cls='',label='')=>`<button type="button" class="${cls}" data-action="${esc(action)}" ${label?`aria-label="${esc(label)}" title="${esc(label)}"`:''}>${content}</button>`;
const sound=text=>button('sound:'+text,icon('volume-2',21),'sound','Listen to '+text);
const plain=s=>s.replace(/[\u0591-\u05c7]/g,'');
const core=decks.flatMap(([title,ic,rows],deck)=>rows.split('\n').map(row=>{
 const [he,tr,en,ex,translation,alias]=row.split('|');
 return {he,tr,en,ex,translation,alias,deck};
}));
const words=[...core,...reference.map(([he,senses,forms])=>({he,en:senses.map(a=>a[1]).join(' • '),senses,forms}))];
// Append in source order. Existing saved words and review IDs must remain stable.
const bibleOffset=words.length;
[...biblicalLexicon,...studyForms].forEach(([he,en,ar],i)=>{
 const bib=i+1, label=i>=biblicalLexicon.length?'NT study form':(ar?'Aramaic':'Biblical Hebrew')+' · H'+bib;
 words.push({he,en,bib,senses:[[label,en]],forms:[]});
});
words.forEach((w,id)=>{w.id=id; w.keys=[w.he,w.tr,w.alias,...w.en.split(/[,•()]/)].filter(Boolean).map(clean)});
for(const w of words.slice(bibleOffset))if(w.bib<=biblicalLexicon.length)w.keys.push('h'+w.bib);
for(const [,,tokens] of readings)for(const [form,,num] of tokens){
 const w=words[bibleOffset+num-1];
 if(!w.keys.includes(clean(form)))w.keys.push(clean(form));
 if(w.he!==form&&!w.forms.includes(form))w.forms.push(form);
}
const exampleWords=core.filter(w=>w.ex);
const dateKey=(date=new Date())=>Date.UTC(date.getFullYear(),date.getMonth(),date.getDate())/86400000;
let state=StudyData.guest();
let timer;
function notify(text){
 const box=$('#toast');box.textContent=text;box.classList.add('show');clearTimeout(timer);timer=setTimeout(()=>box.classList.remove('show'),3200);
}
function persist(){if(Cloud.save())return;try{const value=JSON.stringify(state);
 if(localStorage.getItem('ivrit1')!==value){
  localStorage.setItem('ivrit1',value);
  localStorage.setItem('ivrit.guest.version',String(Date.now()));
 }}catch{notify('Storage unavailable. Progress will last for this visit only.')}}
persist();
function active(){state.days[dateKey()]??=[];persist();account()}
function streak(){let d=dateKey(),n=0;if(!state.days[d])d--;while(state.days[d--])n++;return n}
const reviewed=()=>state.days[dateKey()]||[];
const remaining=()=>Math.max(0,state.goal-reviewed().length);
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const studyNav=[['home','house','Home'],['alphabet','abc','Alphabet'],['flashcards','cards','Flashcards'],['grammar','book-open','Grammar'],['dictionary','book-a','Dictionary'],['bible','sun','Bible'],['discover','globe','Discover']];
function account(){
 $('#account').innerHTML=Cloud.header()+button('progress',`<svg width="22" height="25" viewBox="0 0 24 26" aria-hidden="true"><path fill="#ff832d" d="M12 1c1 4 7 6 6 12 2-1 2-3 2-4 6 10-1 16-8 16C5 25-1 18 5 9c0 2 1 3 2 3C6 7 12 6 12 1"/><path fill="#ffce55" d="M12 12c0 3-5 4-4 9 1 5 9 4 9-1 0-4-3-4-5-8"/></svg><span>${streak()}<span class="long"> day streak</span></span>`,'streak','Study progress')+button('settings',`<span class="avatar">${esc([...(state.name || 'א')][0].toUpperCase())}</span>${icon('chevron-down',16)}`,'profile','Study settings')
}
function dialog(title,body,cls=''){
 modal.className=cls;
 modal.innerHTML=`<div class="top"><h2 id="dialogTitle">${title}</h2>${button('close',icon('x'),'icon','Close')}</div>${body}`;
 if(!modal.open)modal.showModal();modal.scrollTop=0;
}
const bookmark=id=>button('save:'+id,icon('bookmark',23),'icon mark '+(state.saved.includes(id)?'saved':''),state.saved.includes(id)?'Remove from saved words':'Save word');
const desc=(title,sub)=>`<div class="pagehead"><h1>${title}</h1><p>${sub}</p></div>`;
const logoTile=(i)=>`<span class="tile t${i%5}">${i===0?h('א'):i===1?h('בַּ'):icon(['book-open','type','users','message-circle','library-big','pencil','sparkles','lightbulb','heart','map-pin','graduation-cap','check-check'][i],26)}</span>`;
function row(i){
 const done=state.completed.includes(i);
 return `<a class="lessonrow" href="#lesson/${i}">${logoTile(i)}<span><strong>${lessons[i][0]}</strong><small>Lesson ${i+1}<i>·</i>${done?'Completed':([5,5,4,3,4,3,4,4,4,4,5,4][i]+' min')}</small></span>${done?icon('circle-check',23):icon('chevron-right',20)}</a>`
}
function home(){
 let w=exampleWords[Math.abs(dateKey()-state.start)%exampleWords.length],n=remaining();
 const next=lessons.map((_,i)=>i).sort((a,b)=>Number(state.completed.includes(a))-Number(state.completed.includes(b))).slice(0,3);
 main.innerHTML=`<section class="hero">
 <div class="welcome"><h1>Shalom${state.name ? ', ' + esc(state.name) : ''}!</h1>
 <p>${n?`You have <strong>${n} ${n===1?'word':'words'}</strong> to practice today.`:'You’ve reached your daily goal!'}</p>
 ${button('start:daily',icon('play',18)+(n?'Start practice':'Practice more'),'primary play')}</div>
 <div class="art" aria-hidden="true"><div class="paper back"></div><div class="paper front">${h('א')}</div><b>✦</b><b>✦</b><b>✦</b></div></section>
 <div class="homegrid"><section class="panel path"><div class="top"><h2>${icon('book-open',24)} Grammar lessons</h2><a href="#grammar" class="link">View all</a></div>${next.map(row).join('')}</section>
 <section class="panel daily"><div class="top"><h2>${icon('sun',25)}Word of the day</h2>${bookmark(w.id)}</div>
 <div class="featured"><div class="spoken">${button('word:'+w.id,h(w.he),'bigword')}${sound(w.he)}</div><span class="tr">${w.tr}</span><div class="meaning">${w.en}</div></div>
 <div class="example">${h(w.ex)}<div>${w.translation}</div></div></section></div>
 ${biblePreview()}
 <form class="panel quick" id="quick"><h2>${icon('search',23)}Quick lookup</h2><input aria-label="Look up a word" placeholder="Search in English or Hebrew" maxlength="100" dir="auto" required><button class="secondary">Search</button></form>`;
 $('#quick').onsubmit=e=>{e.preventDefault();query=$('#quick input').value;filter='all';location.hash='dictionary'}
}
function grammar(){
 main.innerHTML=desc('Grammar lessons',`${state.completed.length} of ${lessons.length} lessons completed · Modern Hebrew for beginners`)+
 `<div class="units">${['Reading & introductions','Building sentences','Everyday grammar'].map((name,k)=>`<section class="panel path"><h2>${name}</h2>${[0,1,2,3].map(j=>row(k*4+j)).join('')}</section>`).join('')}</div>`
}
const example=([he,tr,en])=>`<div class="item"><div>${h(he,'sample')}<div class="tr">${esc(tr)}</div><div>${esc(en)}</div></div>${sound(he)}</div>`;
const vowelTable=()=>`<div class="vowels">${vowels.map(([v,read,name,tip])=>`<div>${h(v)}<span><strong>${name} · ${read}</strong><small>${tip}</small></span></div>`).join('')}</div>`;
function lesson(i){
 let [title,idea,body,samples,prompt,options,why]=lessons[i];
 main.innerHTML=`<article class="panel reader"><a class="link" href="#grammar">All grammar lessons</a><p class="meta">LESSON ${i+1} OF ${lessons.length}</p><h1>${title}</h1><h2>${idea}</h2><p>${body}</p>
 ${i===0?'<a class="link" href="#alphabet">Explore all 22 letters</a>':i===1?vowelTable():''}
 <section class="examples">${samples.map(example).join('')}</section>
 <div class="test"><h2>Quick check</h2><p>${prompt}</p><div class="choices">${shuffle(options).map(o=>button('answer:'+options.indexOf(o),/[א-ת]/.test(o)?h(o):o,'secondary')).join('')}</div><p role="status" id="feedback"></p></div>
 <div id="lessonEnd"></div></article>`;
 main.querySelectorAll('.choices button').forEach(b=>b.onclick=()=>{
  const ok=b.dataset.action==='answer:0';b.classList.add(ok?'correct':'mistake');
  $('#feedback').textContent=ok?'Correct! '+why:'Try again. Look at the examples above.';
  if(ok){if(!state.completed.includes(i))state.completed.push(i);active();main.querySelectorAll('.choices button').forEach(el=>el.disabled=true);
   $('#lessonEnd').innerHTML=`<a class="primary" href="#${i<lessons.length-1?'lesson/'+(i+1):'grammar'}">${i<lessons.length-1?'Next lesson':'Finish course'}</a>`;$('#lessonEnd').scrollIntoView({block:'nearest'})}
 });
}
let alphaTab='letters',quiz;
const finals=alphabet.filter(a=>a[6]);
function alphabetPage(){
 const tab=(k,t)=>button('tab:'+k,t,alphaTab===k?'chip on':'chip');
 const tile=(a,final=false)=>button('letter:'+alphabet.indexOf(a)+(final?':final':''),`${h(a[final?6:0])}<strong>${final?'Final ':''}${a[1]}</strong>${state.known.includes(a[final?6:0])?icon('circle-check',17):''}`,'panel glyph');
 main.innerHTML=desc('Hebrew alphabet','Read from right to left. Select a letter to see its sound and an example word.')+
 `<div class="toolbar"><div class="chips">${tab('letters','22 letters')}${tab('finals','5 final forms')}${tab('vowels','Vowel marks')}${tab('cursive','Cursive')}</div>${alphaTab==='cursive'?button('write:א',icon('pencil')+'Start writing','primary'):button('quiz',icon('graduation-cap')+'Practice letters','primary')}</div>`+
 (alphaTab==='cursive'?cursiveGrid():alphaTab==='vowels'?`<section class="panel"><h2>Vowel marks on Bet</h2>${vowelTable()}<a class="link" href="#lesson/1">Read the vowel lesson</a></section>`:
 `<p>${alphaTab==='letters'?alphabet.filter(a=>state.known.includes(a[0])).length+' of 22 letters learned':'At the end of a word these five letters change shape.'}</p><div dir="rtl" class="letters">${(alphaTab==='letters'?alphabet:finals).map(a=>tile(a,alphaTab==='finals')).join('')}</div>`)
}
function letter(i,last=false){
 let a=alphabet[i],shape=a[last?6:0],name=(last?'Final ':'')+a[1],k=state.known.includes(shape);
 dialog(name,`<div class="letterdetail">${h(shape)}<p>${last?(a[0]==='פ'?'f as in leaf':a[0]==='כ'?'Usually kh as in loch':a[2]):a[2]}</p>${a[6]?button('letter:'+i+(last?'':':final'),(last?'Regular':'Final')+' form · '+h(a[last?0:6]),'link'):''}</div>${example(a.slice(last?7:3,last?10:6))}<div class="write-link">${button('write:'+shape,icon('pencil',17)+' Write in cursive','link')}</div><div class="actions">${button('learn:'+shape,icon('check')+(k?'Learned':'Mark learned'),k?'secondary correct':'secondary')}${button('letter:'+(last?alphabet.indexOf(finals[(finals.indexOf(a)+1)%5])+':final':(i+1)%22),'Next letter','primary')}</div>`)
}
function showQuiz(){
 if(quiz.n===quiz.rounds.length){active();dialog('Practice complete',`<p>You got ${quiz.score} of ${quiz.n} right on your first try.</p>${button('quiz','Practice again','primary')}`);return}
 let [shape,answer]=quiz.rounds[quiz.n],others=shuffle(quiz.pool.filter(a=>a[0]!==shape)).slice(0,3);
 quiz.options=shuffle([answer,...others.map(a=>a[1])]);quiz.missed=false;
 dialog(`Question ${quiz.n+1} of ${quiz.rounds.length}`,`<div class="letterdetail">${h(shape)}<p>${alphaTab==='vowels'?'Which vowel sound?':'Which letter is this?'}</p></div><div class="choices">${quiz.options.map((s,i)=>button('guess:'+i,s,'secondary')).join('')}</div><p role="status" id="hint"></p>`)
}

let filter='all',query='',limit=30,results=[];
function dictionary(){
 main.innerHTML=desc('Dictionary',words.length.toLocaleString()+' entries across modern and biblical sources. Search Hebrew, English, a beginner transliteration or a Strong’s number.')+
 `<div class="search">${icon('search',24)}<input type="text" aria-label="Search dictionary" placeholder="Try shalom, שלום or hello" value="${esc(query)}" dir="auto" maxlength="100">${button('clear',icon('x'),'icon','Clear search')}${button('keyboard',icon('keyboard',24),'icon','Hebrew keyboard')}</div><div id="keyboard" hidden>${[...'קראטוןםפ',...'שדגכעיחלךף',...'זסבהנמצתץ',' ','⌫'].map(l=>button('key:'+l,l===' '?'Space':l,'secondary')).join('')}</div>
 <div class="toolbar"><div class="chips">${[['all','All words'],['core','Beginner'],['biblical','Bible'],['saved','Saved ('+state.saved.length+')']].map(([key,name])=>button('filter:'+key,name,'chip '+(filter===key?'on':''))).join('')}</div>${filter==='saved'&&state.saved.length?button('start:saved','Practice saved','primary'):''}</div><div id="matches"></div>`;
 $('.search input').oninput=e=>{query=e.target.value;lookup()};lookup()
}
const refLink=he=>`<a class="link" target="_blank" rel="noopener noreferrer" href="https://en.wiktionary.org/wiki/${encodeURIComponent(he)}#Hebrew">Wiktionary entry</a>`;
function lookup(){
 limit=30;let q=clean(query);$('.search [data-action=clear]').hidden=!query;
 const source=filter==='core'?core:filter==='biblical'?words.slice(bibleOffset):filter==='saved'?state.saved.map(id=>words[id]):words;
 if(!q)results=source;else{
 const ranks=[[],[],[],[],[]];
 for(let w of source){
 const k=w.keys;
 const r=k[0]===q||w.tr&&k[1]===q?0:k.includes(q)?1:k.some(s=>s.startsWith(q))?2:k.some(s=>s.includes(' '+q))?3:k.some(s=>s.includes(q))?4:-1;
 if(r>=0)ranks[r].push(w)
 }results=ranks.flat()}
 drawWords();
}
function drawWords(){
 $('#matches').innerHTML=`<p class="count" role="status">${results.length.toLocaleString()} ${results.length===1?'entry':'entries'}</p>`+(results.length?
 `<section class="panel entries">${results.slice(0,limit).map(w=>`<div class="entry">${button('word:'+w.id,`<span>${h(w.he,'sample')}<span class="tr">${esc(w.tr||w.senses[0][0])}</span></span><span class="gloss">${esc(w.en)}</span>`,'wordrow')}${sound(w.he)}${bookmark(w.id)}</div>`).join('')}</section>${results.length>limit?button('more','Show more','secondary more'):''}`:
 `<div class="panel empty">${filter==='saved'&&!state.saved.length?'Use the bookmark on a word to add it to your saved deck.':"No matching entries. Try a shorter word or check the spelling."}<p>${filter!=='all'?button('filter:all','Browse all words','link'):refLink(plain(query))}</p></div>`)
}
function detail(w){
 dialog(w.tr?'Beginner word':w.bib?'Bible dictionary':'Wiktionary reference',`<div class="top detail">${h(w.he,'sample')}${sound(w.he)}${bookmark(w.id)}</div>${w.tr?`<p class="tr">${w.tr} · ${decks[w.deck][0]}</p><h2>${w.en}</h2>${w.alias?`<p>Everyday spelling · ${h(w.alias)}</p>`:''}${w.ex?example([w.ex,'',w.translation]):''}`:`${w.forms.length?`<p>Recorded forms · ${w.forms.map(f=>h(f)).join(' · ')}</p>`:''}${w.senses.map(([pos,en])=>`<h3>${esc(pos)}</h3><p>${esc(en)}</p>`).join('')}<small>${w.bib?'Forms shown are from the reading collection. Meanings depend on the passage.':'Different readings can share this spelling. Audio may reflect just one reading.'}</small>`}<p>${w.bib&&w.bib<=biblicalLexicon.length?`<a class="link" href="https://biblehub.com/hebrew/${w.bib}.htm" target="_blank" rel="noopener noreferrer">Strong’s H${w.bib} on Bible Hub</a>`:refLink(w.alias||plain(w.he))}</p>`)
}
let session=null;
function flashcards(){
 let n=remaining();
 main.innerHTML=desc('Flashcards','Practice with spaced repetition. Words you miss return sooner.')+`<section class="panel toolbox"><div><h2>${icon('target',25)}Daily practice</h2><p>${reviewed().length} of ${state.goal} words reviewed today</p><progress value="${reviewed().length}" max="${state.goal}"></progress></div>${button('start:daily',icon('play',17)+(n?'Start practice':'Practice more'),'primary play')}</section>
 <h2 class="subhead">Choose a deck</h2><div class="decks">${[['Saved words','bookmark'],...decks].map(([title,ic],i)=>{
 const count=i?core.filter(w=>w.deck===i-1).length:state.saved.length;
 return button(count?'start:'+(i?i-1:'saved'):'browse',`<span class="tile t${i%5}">${icon(ic,25)}</span><span><strong>${title}</strong><small>${count?count+' words':'Save words in Dictionary'}</small></span>${icon('chevron-right')}`,'panel lessonrow')
 }).join('')}</div>`
}
function start(deck){
 let pool=deck==='saved'?state.saved.map(id=>words[id]):deck==='daily'?[...core,...state.saved.filter(id=>id>=core.length).map(id=>words[id])]:core.filter(w=>w.deck===+deck);
 if(!pool.length){notify('Save a word in the dictionary first.');return}
 if(deck==='daily'){
 const rank=w=>reviewed().includes(w.id)?1e7:state.stats[w.id]?.due??dateKey()+0.5;
 pool.sort((a,b)=>rank(a)-rank(b));pool=pool.slice(0,remaining()||state.goal)
 }else pool=shuffle(pool);
 session={deck,title:deck==='daily'?'Daily practice':deck==='saved'?'Saved words':decks[deck][0],queue:pool,total:pool.length,again:[],show:false};
 flash()
}
function flash(){
 let s=session,w=s.queue[0],n=s.total-s.queue.length;
 if(!w){dialog('Session complete',`<div class="complete">${icon('circle-check',54)}<h2>${n} ${n===1?'word':'words'} reviewed</h2><p>${s.again.length?`${s.again.length} marked for more practice.`:'You knew every word in this round.'}</p></div><div class="actions">${s.again.length?button('retry','Review missed','secondary'):''}${button('close','Done','primary')}</div>`);return}
 let text=state.vowels?w.he:w.alias||plain(w.he);
 dialog(esc(s.title),`<div class="flashhead"><span>Word ${n+1} of ${s.total}</span>${bookmark(w.id)}</div><progress max="${s.total}" value="${n}"></progress>
 <div class="flashbody"><div class="spoken">${h(text,'bigword')}${sound(w.he)}</div>
 ${s.show?`<div class="tr">${esc(w.tr||w.senses[0][0])}</div><h2>${esc(w.en)}</h2>${w.ex?`<div class="example">${h(w.ex)}<div>${w.translation}</div></div>`:''}`:'<p>What does this mean?</p>'}</div>
 <div class="actions">${s.show?button('rate:again',icon('rotate-ccw')+'Again','secondary')+button('rate:know',icon('check')+'Got it','primary'):button('reveal','Show answer','primary')}</div>`,'study');
}
function rate(known){
 let s=session,w=s.queue.shift(),day=dateKey(),last=state.stats[w.id];
 if(!known)s.again.push(w);
 const span=known?(last?.rated===day?Math.max(1,last.span):Math.min(60,(last?.span||0)*2+1)):0;
 state.stats[w.id]={rated:day,due:day+span,span};
 state.days[day]??=[];if(!reviewed().includes(w.id))state.days[day].push(w.id);
 active();s.show=false;flash()
}
function progress(){
 dialog('Study progress',`<div class="numbers">${[[streak(),'Day streak'],[Object.keys(state.stats).length,'Words reviewed'],[state.known.length,'Letter forms learned'],[state.completed.length,'Lessons completed']].map(([n,label])=>`<div><strong>${n}</strong>${label}</div>`).join('')}</div><p>Today · ${reviewed().length} of ${state.goal} words</p><progress value="${reviewed().length}" max="${state.goal}"></progress><p>A review, a completed lesson, or letter practice counts toward your streak.</p><small>${Cloud.detail()}</small>`)
}
function settings(){
 dialog('Study settings',`<form id="prefs"><label>First name<input name="student" maxlength="24" placeholder="Optional" value="${esc(state.name)}"></label><label>Daily word goal<select name="goal">${[5,10,15,20,30].map(n=>`<option ${state.goal===n?'selected':''}>${n}</option>`).join('')}</select></label>
 <label><input type="checkbox" name="points" ${state.vowels?'checked':''}> Show vowel marks on flashcard fronts</label><small>Hebrew audio uses your device’s speech voices. </small><small>${Cloud.detail()}</small><div class="actions"><button class="primary">Save settings</button></div></form>`);
 $('#prefs').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);state.name=f.get('student').trim();state.goal=+f.get('goal');state.vowels=f.has('points');persist();modal.close();render(false)}
}
function credits(){
 dialog('Sources & licenses',`<h3>Dictionary</h3><p>${reference.length.toLocaleString()} reference entries from <a href="https://github.com/Vuizur/Wiktionary-Dictionaries" target="_blank" rel="noopener">Vuizur’s Wiktionary Dictionaries</a>, extracted from English <a href="https://en.wiktionary.org/wiki/Wiktionary:Main_Page">Wiktionary</a> by its contributors via <a href="https://kaikki.org/dictionary/Hebrew/">Kaikki.org</a> and Wiktextract. Filtered and reformatted, with some alternative readings retained. Reference data is available under <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>. Some entries include historical senses.</p>
 <h3>Beginner materials</h3><p>${core.length} hand-selected practice cards, simplified pronunciation guides, grammar notes and exercises. Further reading from Wikibooks contributors · <a href="https://en.wikibooks.org/wiki/Hebrew/Introduction/Alphabet">The alphabet</a> and <a href="https://en.wikibooks.org/wiki/Hebrew">Israeli Hebrew</a>.</p>
 ${readingCredits}
 <h3>Handwriting</h3><p>Ivrit illustrates one common way to form each letter. Handwriting varies. For more practice, see the <a href="https://www.etz-hayim.com/hebrew/learning_resources/writing_practice_sheet.pdf">Etz Hayim worksheet (PDF)</a>.</p>
 <h3>Type & icons</h3><p><a href="assets/dmsans-LICENSE.txt">DM Sans</a> and <a href="assets/heebo-LICENSE.txt">Heebo</a> · SIL Open Font License. <a href="assets/lucide-LICENSE.txt">Lucide icons</a> · ISC and MIT licenses.</p>`)
}
const synth=window.speechSynthesis;
synth?.getVoices();
function speak(text,b){
 const missing=()=>{const parent=b.parentElement;
 const message='No Hebrew audio available. Enable a Hebrew voice in your device’s speech settings.';
 if(!modal.open)return notify(message);
 if(!modal.querySelector('.unavailable'))parent.insertAdjacentHTML('afterend','<small class="unavailable" role="status">'+message+'</small>')};
 if(!synth||!window.SpeechSynthesisUtterance)return missing();
 synth.cancel();const u=new SpeechSynthesisUtterance(text),voices=synth.getVoices(),voice=voices.find(v=>/^(he|iw)(-|_|$)/i.test(v.lang));
 if(voices.length&&!voice)return missing();
 u.lang='he-IL';if(voice)u.voice=voice;u.rate=.82;
 u.onstart=()=>b.classList.add('playing');u.onend=()=>b.classList.remove('playing');
 u.onerror=e=>{u.onend();if(!['interrupted','canceled'].includes(e.error))missing()};synth.speak(u)
}
function render(scroll=true){
 let [page,id]=location.hash.slice(1).split('/');
 if(page==='lesson'&&!lessons[+id]||!['intro','lesson'].includes(page)&&!studyNav.some(([k])=>k===page))page='home';
 if(page==='home'&&welcomeOpen)page='intro';
 if(page==='alphabet'){
  if(id==='cursive')alphaTab='cursive';
  else if(alphaTab==='cursive')alphaTab='letters';
 }
 if(modal.open)modal.close();
 let selected=page==='lesson'?'grammar':page;
 $('nav').innerHTML=studyNav.map(([k,ic,n])=>`<a href="#${k}" ${selected===k?'aria-current="page"':''}>${icon(ic,20)}${n}</a>`).join('');
 document.title=(page==='intro'?'Modern Hebrew':page==='lesson'?lessons[+id][0]:studyNav.find(([k])=>k===page)[2])+' · Ivrit';
 account();({intro:introduction,discover:discovery.show,bible,home,alphabet:alphabetPage,grammar,lesson,dictionary,flashcards})[page](page==='discover'?id:+id);
 if(scroll)window.scrollTo(0,0)
}
document.addEventListener('click',e=>{
 if(welcomeOpen&&location.hash==='#home'&&e.target.closest('a[href="#home"]')){
  welcomeOpen=false;render();return
 }
 let b=e.target.closest('[data-action]');if(!b)return;
 let [act,arg,opt]=b.dataset.action.split(':'),id=+arg;
 switch(act){
 case 'surprise':discovery.surprise(arg);break;
 case 'verseWord':explainWord(id);break;
 case 'shuffleVerse':changeVerse(true);break;
 case 'today':changeVerse(false);break;
 case 'write':writing(arg);break;
 case 'replay':showGuide(true);$('.demo').innerHTML=penPaths(arg);break;
 case 'erase':$('.ink').replaceChildren();break;
 case 'guide':showGuide($('.guide').style.display==='none');break;
 case 'cloud':case 'google':case 'logout':case 'importGuest':case 'retrySync':case 'reconnect':Cloud.action(act);break;
 case 'close':modal.close();break;
 case 'credits':credits();break;
 case 'progress':progress();break;
 case 'settings':settings();break;
 case 'word':detail(words[id]);break;
 case 'save':{
 const saving=!state.saved.includes(id);
 state.saved=saving?[id,...state.saved]:state.saved.filter(i=>i!==id);persist();
 document.querySelectorAll('[data-action="save:'+id+'"]').forEach(el=>el.outerHTML=bookmark(id));
 if(location.hash==='#dictionary')dictionary();
 if(location.hash==='#flashcards')flashcards();
 if(!modal.open)notify(saving?'Saved to flashcards':'Removed from saved words');
 break}
 case 'sound':speak(b.dataset.action.slice(6),b);break;
 case 'tab':alphaTab=arg;
 if(location.hash.startsWith('#alphabet'))location.hash=arg==='cursive'?'#alphabet/cursive':'#alphabet';
 alphabetPage();break;
 case 'letter':letter(id,!!opt);break;
 case 'learn':{
 let learned=!state.known.includes(arg);
 state.known=learned?[...state.known,arg]:state.known.filter(a=>a!==arg);
 if(learned)active();else persist();alphabetPage();let i=alphabet.findIndex(a=>a[0]===arg||a[6]===arg);letter(i,alphabet[i][6]===arg);break}
 case 'quiz':{
 let pool=alphaTab==='vowels'?vowels.map(a=>[a[0],a[1]+' · '+a[2]]):alphaTab==='finals'?finals.map(a=>[a[6],a[1]]):alphabet;
 quiz={rounds:shuffle(pool).slice(0,10),pool,n:0,score:0};showQuiz();break}
 case 'guess':if(quiz.options[id]===quiz.rounds[quiz.n][1]){
 if(!quiz.missed)quiz.score++;quiz.n++;showQuiz()
 }else{b.classList.add('mistake');b.disabled=true;quiz.missed=true;$('#hint').textContent='Try another answer.'}break;
 case 'filter':filter=arg;dictionary();break;
 case 'clear':query='';$('.search input').value='';lookup();$('.search input').focus();break;
 case 'keyboard':$('#keyboard').hidden=!$('#keyboard').hidden;break;
 case 'key':{let input=$('.search input');input.value=arg==='⌫'?input.value.slice(0,-1):input.value+arg;query=input.value;lookup();break}
 case 'more':limit+=30;drawWords();break;
 case 'browse':query='';filter='all';location.hash='dictionary';break;
 case 'start':start(arg);break;
 case 'reveal':session.show=true;flash();break;
 case 'rate':rate(arg==='know');break;
 case 'retry':session.queue=session.again;session.total=session.queue.length;session.again=[];session.show=false;flash();break;
 }
});
modal.addEventListener('close',()=>{synth?.cancel();if(session){session=null;render(false)}});
modal.onclick=e=>{if(e.target===modal){let r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}};
window.addEventListener('hashchange',()=>{welcomeOpen=false;pick=null;chosenWord=null;render()});
window.addEventListener('pageshow',()=>{if(!modal.open)render(false)});
let today=dateKey();setInterval(()=>{if(today!==dateKey()&&!modal.open){today=dateKey();pick=null;chosenWord=null;render(false)}},30000);
render();


Cloud.boot();
