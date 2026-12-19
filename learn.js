'use strict';
const Learn=(()=>{
 const groups=[
  ['First conversations','message-circle'],['Finding things','search'],['Meeting people','users'],
  ['Out for lunch','coffee'],['Getting around','map-pin'],['Everyday errands','calendar-days'],['Making plans','headphones']
 ];
 const completed=u=>state.units.includes(u.id);
 const label=u=>u.id<=10?'A0 · '+u.id:'A1 · '+(u.id-10);
 const href=u=>'#learn/'+u.id;
 const rich=s=>esc(s).replace(/[\u0591-\u05f4]+(?: [\u0591-\u05f4]+)*/g,t=>h(t));
 const act=(name,content,cls='secondary',title='')=>button('unit:'+name,content,cls,title);
 const drafts=new Map();
 let current=null,work=null,recorder=null,stream=null,clip=null,epoch=0;
 function banner(){
  const next=learnUnits.find(u=>!completed(u)),count=state.units.length;
  return `<section class="panel l-banner"><div><a href="#learn" class="eyebrow">Learn · Beginner course</a>
   <h2>${next?esc(next.title):'All 35 units complete'}</h2>
   <div class="l-meter"><progress value="${count}" max="35" aria-label="Beginner units completed"></progress>${count} / 35</div></div>
   <div class="l-actions">${next?`<a class="primary" href="${href(next)}">${count?'Continue':'Start'} · ${label(next)} ${icon('chevron-right',17)}</a>`:''}
   ${location.hash==='#learn'?'':'<a class="link" href="#learn">All units</a>'}</div></section>`;
 }
 function contents(){
  main.innerHTML=`<section class="l-path"><div class="eyebrow">Modern Hebrew · עברית</div><h1>Hebrew from scratch</h1>
  <p>Start with a greeting. Work up to changing travel plans in Hebrew. Each unit ends with a task you can try out loud.</p>${banner()}
  ${groups.map(([title,ic],index)=>{
   const part=learnUnits.slice(index*5,index*5+5);
   return `${index===0||index===2?`<h2 class="l-stage">${index?'A1 · Everyday life':'A0 · First steps'}</h2>`:''}
   <section class="panel l-group"><div class="top"><h2>${icon(ic)}${title}</h2><small>${part.filter(completed).length} / 5</small></div>
   ${part.map(u=>`<a class="l-row" href="${href(u)}"><span>${label(u)}</span><div><strong>${esc(u.title)}</strong><small>${esc(u.goal)}</small></div>
   ${completed(u)?'<span class="l-done">Done '+icon('circle-check')+'</span>':icon('chevron-right')}</a>`).join('')}</section>`;
  }).join('')}<p>A0 and A1 describe learning goals. Completing these units records practice, without certifying proficiency.</p></section>`;
 }
 function letters(u){
  return [...u.letters].map(ch=>{
   const i=alphabet.findIndex(a=>a[0]===ch||a[6]===ch),final=alphabet[i][0]!==ch;
   return button('letter:'+i+(final?':final':''),h(ch),'l-letter',(final?'Final ':'')+alphabet[i][1]+' · Sound and handwriting');
  }).join('');
 }
 function line([he,tr,en],i){
  return `<div class="l-line" data-turn="${i}"><div class="l-he"><span class="l-who">${i===5?'':i%2?'B':'A'}</span>
  ${h(he)}${act('audio:'+i,icon('volume-2'),'sound',i===5?'Play the model':'Play line '+(i+1))}</div>
  <div class="l-latin">${esc(tr)}</div><div class="l-english">${esc(en)}</div></div>`;
 }
 function show(id){
  const u=learnUnits[id-1];
  if(!u)return contents();
  current=u;
  const key=Cloud.readerKey()+'-'+id;
  if(!drafts.has(key))drafts.set(key,{text:'',heard:false,recall:false,model:false,said:false});
  work=drafts.get(key);
  const [passage,question,answer,alt,other]=u.check;
  const [prompt,...model]=u.task;
  const [group,ic]=groups[Math.floor((id-1)/5)];
  const recall=u.terms[id%u.terms.length];
  const choices=(items,action)=>shuffle(items.map((t,i)=>act(action+':'+i,t))).join('');
  document.title=u.title+' · Learn · Ivrit';
  main.innerHTML=`<article class="l-unit">
   <div class="top"><a class="link" href="#learn">← All units</a><span class="eyebrow">${label(u)} · ${group}</span></div>
   <h1>${esc(u.title)}</h1><p>${esc(u.goal)}</p>
   <div class="l-layout">
   <section class="panel l-dialog"><h2>${icon(ic)}1 · Listen and reply</h2>
    <div class="l-actions">${act('play',icon('play',16)+'Play both parts','primary')}
    <label><input type="checkbox" id="l-slow"> Slow</label></div>
    <small>Device voice · Capitals mark the stressed syllable.</small>
    <div class="l-options"><label><input type="checkbox" id="l-tr" ${id<=10?'checked':''}> Pronunciation</label>
    <label><input type="checkbox" id="l-en" checked> English</label></div>
    <div id="l-script">${u.lines.map(line).join('')}</div>
    <div class="l-actions"><label>My part <select id="l-role"><option value="">Read both</option><option value="0">A</option><option value="1">B</option></select></label></div>
    <small id="l-tip">Choose a part to hide your lines. Say each reply, then reveal it to compare.</small>
    <details class="l-help"><summary>Sound and pronunciation</summary><p>Capital letters show stress. Read kh like the end of “loch”, sh as in “ship”, ts as in “cats” and ey as in “they”. Audio uses your device’s Hebrew voice and may misread words. If unavailable, follow the pronunciation guide and read aloud.</p></details>
   </section>
   <aside class="panel l-notes"><h2>${icon('book-open')}2 · How it works</h2>
   ${u.letters?`<p>Read from the right. Choose a letter for its sound and handwriting.</p><div class="l-letters" dir="rtl">${letters(u)}</div>`:''}
   <p>${rich(u.note)}</p>
   <a class="link" href="#chapter/${u.chapter}">Grammar · ${rich(book.entries[u.chapter-1].title)} →</a>
   <h3>Words to keep</h3><small>Choose a phrase to see dictionary matches and save words for review.</small>
   ${u.terms.map(([he,en],i)=>act('term:'+i,h(he)+'<span>'+esc(en)+'</span>'+icon('search',16),'l-term')).join('')}
   </aside></div>
   <section class="panel l-check"><h2>${icon('headphones')}3 · Try a new message</h2>
   <div class="l-actions">${act('audio:4',icon('volume-2')+'Listen','primary')}
   ${act('read','Read instead','link')}</div>
   <div class="l-passage" hidden>${h(passage)}</div>
   <p>${esc(question)}</p><div id="l-meaning" class="l-actions">${choices([answer,alt,other],'meaning')}</div>
   <p id="l-feedback" role="status"></p>
   <div id="l-recall"><p>Which expression means “${esc(recall[1])}”?</p>
   <div class="l-actions">${choices([recall,...shuffle(u.terms.filter(t=>t!==recall)).slice(0,2)].map(t=>h(t[0])),'recall')}</div>
   <p id="l-feedback2" role="status"></p></div></section>
   <section class="panel l-task"><h2>${icon('message-circle')}4 · Your turn</h2>
    <p>${esc(prompt)}</p>
    <div class="l-actions">${act('record',icon('play',16)+'Record myself','secondary')}<audio controls hidden></audio></div>
    <small id="l-mic" role="status">Optional · Record up to 60 seconds. Audio stays on this device and is discarded when you leave the unit.</small>
    <label class="l-label" for="l-response">Write your reply <small>Optional · Drafts last until refresh</small></label>
    <textarea id="l-response" dir="auto" rows="2" maxlength="1200" lang="he">${esc(work.text)}</textarea>
    <details class="l-help"><summary>Hebrew keyboard</summary><div class="gpad">${[...'אבגדהוזחטיכךלמםנןסעפףצץקרשת','Space','⌫'].map((v,i)=>act('key:'+i,v,'')).join('')}</div></details>
    <div class="l-actions">${act('model','Compare with a model','secondary')}</div>
    <div id="l-model" hidden>${line(model,5)}
    <p>Other replies can work. Check the details, the person you’re addressing and the word order. Say it once more without the model.</p>
    <label><input type="checkbox" id="l-said" ${work.said?'checked':''}> I tried the task and checked my response.</label></div>
    <div class="l-finish" role="status"></div></section>
   <div class="top l-bottom">${id>1?`<a class="link" href="#learn/${id-1}">← Previous</a>`:''}<a href="#learn" class="link">All units</a>
   ${id<35?`<a class="link" href="#learn/${id+1}">Next unit →</a>`:''}</div>
  </article>`;
  const script=$('#l-script');
  function options(){
   script.classList.toggle('l-hide-tr',!$('#l-tr').checked);
   script.classList.toggle('l-hide-en',!$('#l-en').checked);
  }
  $('#l-en').onchange=$('#l-tr').onchange=options;
  options();
  $('#l-role').onchange=e=>{
   const part=e.target.value;
   script.innerHTML=u.lines.map((l,i)=>String(i%2)===part?`<div class="l-line" data-turn="${i}"><small>Your turn · ${i%2?'B':'A'}</small> ${act('reveal:'+i,'Reveal line','link')}</div>`:line(l,i)).join('');
   $('#l-tip').textContent=part?'Use the speaker buttons for the other part. Reply aloud before revealing your line.':'Choose a part to hide your lines. Say each reply, then reveal it to compare.';
  };
  $('#l-response').oninput=e=>work.text=e.target.value;
  $('#l-said').onchange=e=>{work.said=e.target.checked;finish()};
  $('#l-model').hidden=!work.model;
  if(work.heard)correct('meaning');
  if(work.recall)correct('recall');
  finish();
 }
 function correct(kind){
  const u=current;
  if(kind==='meaning'){
   work.heard=true;
   $('.l-passage').hidden=false;
   $('#l-meaning').hidden=true;
   $('#l-feedback').textContent='Correct · '+u.check[2]+'. '+u.check[5];
  }else{
   work.recall=true;
   $('#l-recall .l-actions').hidden=true;
   const t=u.terms[u.id%u.terms.length];
   $('#l-feedback2').innerHTML='Correct · '+h(t[0])+' — '+esc(t[1]);
  }
  finish();
 }
 function ready(){return work.heard&&work.recall&&work.model&&work.said}
 function finish(){
  const u=current, next=learnUnits.slice(u.id).find(x=>!completed(x))||learnUnits.find(x=>!completed(x));
  $('.l-finish').innerHTML=completed(u)?`<strong>${icon('circle-check')} Unit complete</strong> ${next?`<a class="primary" href="${href(next)}">Continue · ${esc(next.title)} →</a>`:'<a class="link" href="#learn">Review all 35 units →</a>'}`:
   ready()?act('finish','Complete unit '+icon('check'),'primary'):'<small>'+(!work.heard||!work.recall?'Answer both checks in step 3, then compare your response.':'Compare with the model and check off your attempt to finish.')+'</small>';
 }
 function dictionaryMatches(term){
  const q=clean(term);
  Vocab.analyze(q);
  const matches=words.filter(w=>!w.bib).map(w=>[w,Vocab.rank(w,q)]).filter(([,rank])=>rank>=0&&rank<=4).sort((a,b)=>a[1]-b[1]).slice(0,4);
  const parts=term.split(' ');
  dialog('Words to keep',`<div class="l-match">${h(term,'sample')} ${sound(term)}
   ${matches.map(([w])=>`<div class="item">${button('word:'+w.id,h(w.he,'sample')+'<br>'+esc(Vocab.summary(w)),'link')}${bookmark(w.id)}</div>`).join('')}
   ${!matches.length?'<p>No exact entry. Try a single word or a shorter spelling.</p>':''}
   ${parts.length>1?'<div class="l-actions">'+parts.map(p=>act('part:'+p,h(p))).join('')+'</div>':''}
   ${act('lookup:'+q,'Open dictionary →','link')}</div>`);
 }
 function retire(){
  if(recorder?.state==='recording')recorder.stop();
  stream?.getTracks().forEach(t=>t.stop());
  stream=null;recorder=null;
 }
 function leave(){
  if(!current)return;
  epoch++;retire();
  if(clip)URL.revokeObjectURL(clip);
  clip=null;current=null;work=null;synth?.cancel();
 }
 async function record(b){
  if(recorder?.state==='recording'){retire();return}
  const ticket=++epoch,msg=$('#l-mic'),audio=$('.l-task audio');
  const reset=()=>{b.disabled=false;b.textContent='Record myself'};
  b.disabled=true;
  msg.textContent='Waiting for microphone access…';
  try{
   const media=await navigator.mediaDevices.getUserMedia({audio:true});
   if(epoch!==ticket){media.getTracks().forEach(t=>t.stop());return}
   stream=media;
   const r=recorder=new MediaRecorder(media),chunks=[];
   synth?.cancel();audio.pause();
   r.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
   r.onstop=()=>{
    media.getTracks().forEach(t=>t.stop());
    if(ticket!==epoch)return;
    reset();
    if(!chunks.length){msg.textContent='No sound captured. Try again or practice aloud.';return}
    if(clip)URL.revokeObjectURL(clip);
    clip=URL.createObjectURL(new Blob(chunks,{type:r.mimeType}));
    audio.src=clip;audio.hidden=false;
    msg.textContent='Play it back and compare. This recording is temporary.';
   };
   r.start();b.disabled=false;b.textContent='Stop recording';
   msg.textContent='Recording locally · Stops after one minute';
   setTimeout(()=>{if(recorder===r)retire()},60000);
  }catch{
   if(ticket!==epoch)return;
   retire();reset();msg.textContent='Microphone unavailable. Say your reply aloud or write it below.';
  }
 }
 function handle(action,arg,b){
  const u=current,i=+arg;
  if(!u)return;
  switch(action){
   case 'audio':case 'play':{
    const s=action==='play'?u.lines.map(l=>l[0]).join(' '):i===4?u.check[0]:i===5?u.task[1]:u.lines[i][0];
    speak(s,b,$('#l-slow').checked ? .65 : .95);break
   }
   case 'reveal':b.closest('.l-line').outerHTML=line(u.lines[i],i);break;
   case 'term':dictionaryMatches(u.terms[i][0]);break;
   case 'part':dictionaryMatches(arg);break;
   case 'lookup':query=arg;filter='all';modal.close();location.hash='dictionary';break;
   case 'read':$('.l-passage').hidden=false;break;
   case 'meaning':case 'recall':
    if(!i)correct(action);
    else{b.disabled=true;$(action==='meaning'?'#l-feedback':'#l-feedback2').textContent=action==='meaning'?'Try again. Listen once more or reveal the message.':'Try again. Check Words to keep in step 2.'}
    break;
   case 'model':work.model=true;$('#l-model').hidden=false;finish();break;
   case 'record':record(b);break;
   case 'key':{
    const area=$('#l-response'),v=b.textContent,from=area.selectionStart,to=area.selectionEnd;
    if(area.value.length<1200||v==='⌫')area.setRangeText(v==='Space'?' ':v==='⌫'?'':v,v==='⌫'&&from===to?Math.max(0,from-1):from,to,'end');
    work.text=area.value;area.focus({preventScroll:true});break
   }
   case 'finish':
    if(ready()&&!completed(u)){state.units.push(u.id);active();finish()}
    break;
  }
 }
 window.addEventListener('pagehide',leave);
 return {show,banner,leave,handle};
})();
