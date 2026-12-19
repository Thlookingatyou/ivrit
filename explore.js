'use strict';

// Remember the automatic welcome separately from signed-in and guest study progress.
function firstVisit(){
 if(location.hash && !['#home','#intro'].includes(location.hash))return false;
 try{
  if(localStorage.getItem('ivrit.intro.1'))return false;
  localStorage.setItem('ivrit.intro.1','seen');
 }catch{}
 return true;
}
let welcomeOpen=firstVisit();
function introduction(){
 main.innerHTML=`<article class="introduction">
 <section class="coast"><img src="assets/tel-aviv.jpg" width="1800" height="600" fetchpriority="high" alt="An AI-generated view of the Tel Aviv skyline along the Mediterranean at golden hour">
 <div><span class="eyebrow">Welcome to Ivrit</span>
 <h1>Modern Hebrew</h1>
 <div class="modern-name">${h('עִבְרִית מוֹדֶרְנִית')}${sound('עִבְרִית מוֹדֶרְנִית')}</div>
 <a class="primary" href="#learn">Start learning</a></div></section>
 <section class="story"><h2>How do you ask for the light?</h2>
 <p>In the first chapter of Genesis, God says “Let there be light.” Today, someone in a dark room in Tel Aviv might ask you to turn on the light. Listen for <em>or</em> in both sentences.</p>
 <div class="compare">
 ${[['Genesis 1:3','יְהִי אוֹר','Yehi or','Let there be light.'],['Everyday Hebrew','אֶפְשָׁר לְהַדְלִיק אֶת הָאוֹר?','Efshar lehadlik et ha-or?','Can we turn on the light?']].map(([tag,line,tr,en])=>`<div class="panel"><div class="top"><strong>${tag}</strong>${sound(line)}</div><div class="phrase">${h(line)}</div><em>${tr}</em><p>${en}</p></div>`).join('')}
 </div>
 <p>The little ${h('ה')} at the front of ${h('הָאוֹר')} means “the.” The noun ${h('אוֹר')} has kept its meaning across thousands of years. Other words have changed jobs. In the Bible, ${h('חַשְׁמַל')} describes something gleaming in Ezekiel’s vision. Today ${h('חַשְׁמַל')} <em>(khashmal)</em> means electricity.</p>
 <h2>What would sound different?</h2>
 <p>Biblical and Modern Hebrew share an alphabet, many words, and a way of building related words around consonants. The letters ${h('כ־ת־ב')} connect ${h('כָּתַב')} “he wrote” with ${h('מִכְתָּב')} “a letter.” In a biblical story you might read ${h('וַיֹּאמֶר')} <em>(vayomer)</em>, “and he said.” In conversation you’re more likely to hear ${h('וְהוּא אָמַר')} <em>(vehu amar)</em>. Today many speakers also pronounce ${h('ח')} and ${h('כ')} without a dot alike, though some communities still distinguish them.</p>
 <h2>How Hebrew came home</h2>
 <p>As Aramaic and other languages became more common in daily life, Hebrew continued to grow through prayer, study, poetry, letters and scholarship. Centuries later, Jewish writers of the Haskalah, the Jewish Enlightenment, brought new kinds of prose and journalism into Hebrew.</p>
 <p>The revival of spoken Hebrew was a collective effort. In the late 1800s, Jewish families and teachers in Ottoman Palestine took on an unusual challenge. Could children learn arithmetic, argue in the playground and come home for dinner entirely in Hebrew? In Jerusalem, Eliezer Ben-Yehuda spoke Hebrew at home, published newspapers and worked on a dictionary. Teachers had to find words for classroom objects. Children carried their new language from school to the street. By the early 20th century, a new generation was growing up speaking Hebrew as its first language.</p>
 <h2>Who speaks it now?</h2>
 <p>Hebrew is Israel’s official language. Millions of people use it there, including native speakers, immigrants learning it as adults and many Arab citizens who also speak Arabic. Beyond Israel, you’ll hear it among Israeli families abroad and in Jewish communities and classrooms. You can hear the language of a biblical verse in a rock song, or write a grocery list in a script that looks quite different from the print on this page.</p>
 <div class="sources"><a href="https://en.wikipedia.org/wiki/Modern_Hebrew" target="_blank" rel="noopener noreferrer">Modern Hebrew on Wikipedia</a><a href="https://eng.hebrew-academy.org.il/overview-of-hebrew/eliezer-ben-yehuda/" target="_blank" rel="noopener noreferrer">The Academy on Ben-Yehuda</a><a href="https://en.wikipedia.org/wiki/Revival_of_the_Hebrew_language" target="_blank" rel="noopener noreferrer">History of the revival</a></div>
 <div class="story-end"><a class="primary" href="#learn">Start learning</a><a class="link" href="#alphabet">Explore the alphabet</a></div>
 </section></article>`;
}

// Two years of readings in a reproducibly shuffled order, shared across devices by local date.
const dailyOrder=(()=>{
 let seed=0x1e295ad3;
 const order=readings.map((_,i)=>i);
 for(let i=order.length-1;i>0;i--){
  seed=(Math.imul(seed,1664525)+1013904223)>>>0;
  const j=Math.floor((seed/4294967296)*(i+1));
  [order[i],order[j]]=[order[j],order[i]];
 }
 return order;
})();
const verseToday=(day=dateKey())=>dailyOrder[((day%dailyOrder.length)+dailyOrder.length)%dailyOrder.length];
let pick=null,chosenWord=null;
function biblePreview(){
 const [ref,en]=readings[verseToday()];
 return `<a class="panel bible-mini" href="#bible"><span class="sunmark">${icon('sun',28)}</span><div><strong>Bible of today</strong><small>${esc(ref)}</small><p>${esc(en)}</p></div>${icon('chevron-right',22)}</a>`;
}
function currentReading(){return readings[pick??verseToday()]}
function spokenToken([form,,num]){
 return num===3068?form.replace(/י[ְֱֹ]*ה[ֹוָ]*ה$/u,'אֲדֹנָי'):form
}
function bible(){
 const [ref,en,tokens,alt]=currentReading(),nt=alt==='NT';
 const refDay=new Intl.DateTimeFormat('en',{weekday:'long',month:'long',day:'numeric'}).format(new Date());
 const today=pick===null;
 const wordButtons=tokens.map(([form,gloss,num,join],i)=>
  button('verseWord:'+i,h(form),'verse-token'+(chosenWord===i?' selected':''))+(join?'־':i===tokens.length-1?(nt?'.':'׃'):' ')).join('');
 const full=tokens.map(spokenToken).join(' ');
 main.innerHTML=`<div class="reading"><div class="top bible-head">
 <div><h1>Bible of today</h1><p>${today?refDay:'Another reading'}</p></div>
 <div class="chips">${today?'':button('today','Today','link')}${button('shuffleVerse',icon('shuffle',17)+'Another verse','secondary')}</div></div>
 <article class="panel verse" aria-labelledby="verse-ref">
 <div class="top"><h2 id="verse-ref">${esc(ref)}</h2>${sound(full)}</div>
 <div class="hebrew-line" dir="rtl" lang="he">${wordButtons}</div>
 <blockquote>${esc(en)}</blockquote>
 <small>${nt?'Hebrew study translation by Ivrit':'Biblical Hebrew'+(alt?' · Hebrew numbering '+esc(alt):'')} · English BSB</small>
 </article>
 <section class="panel word-note" id="wordNote" aria-live="polite"></section>
 <div class="read-tools"><a class="link" href="#dictionary">Open dictionary</a>${button('credits','Text and translation sources','link')}</div></div>`;
 explainWord(chosenWord);
}
function explainWord(index){
 const area=$('#wordNote');
 if(index===null){
  area.innerHTML=`<div class="tip">${icon('book-a',25)}<div><h2>Read one word at a time</h2><p>Select any Hebrew word for its meaning here, its dictionary entry and a flashcard you can save.</p></div></div>`;
  return;
 }
 const [,,tokens,alt]=currentReading(), [form,meaning,num]=tokens[index];
 chosenWord=index;
 const word=words[bibleOffset+num-1];
 document.querySelectorAll('.verse-token').forEach((b,i)=>{
  b.classList.toggle('selected',index===i);b.setAttribute('aria-pressed',String(index===i))
 });
 area.innerHTML=`<div class="top"><div class="spoken">${h(form,'sample')}${sound(spokenToken(tokens[index]))}</div>${bookmark(word.id)}</div>
 <small>In this verse</small><h2>${esc(meaning)}</h2>
 <div class="lex-row"><div><small>${alt==='NT'?'Hebrew study entry':'Dictionary form · H'+num}</small>
 <p>${h(word.he)} ${esc(word.en)}</p></div>${button('word:'+word.id,'View entry','link')}</div>
 <div class="word-steps">${button('verseWord:'+((index+tokens.length-1)%tokens.length),'Previous word','link')}<small>${index+1} of ${tokens.length}</small>${button('verseWord:'+((index+1)%tokens.length),'Next word','link')}</div>`;
}
function changeVerse(random){
 const old=pick??verseToday();
 pick=null;chosenWord=null;
 if(random){
  const options=dailyOrder.filter(i=>i!==old&&i!==verseToday());
  pick=options[Math.floor(Math.random()*options.length)];
 }
 bible();
}
const readingCredits=`<h3>Bible of today</h3><p>Hebrew Bible text, word glosses and lemma links adapted from the Translators Amalgamated Hebrew OT by Tyndale House, Cambridge and <a href="https://www.stepbible.org/">STEPBible.org</a> · <a href="https://stepbible.github.io/STEPBible-Data/">source data</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Ivrit selects verses, simplifies pointing and punctuation, removes cantillation and headings, adjusts glosses and maps the tags to standard Strong’s numbers. A word gloss is a reading aid, not a full translation. Numbering follows English editions.</p>
 <p>English from the <a href="https://berean.bible/terms.htm">Holy Bible, Berean Standard Bible</a> (public domain), via <a href="https://github.com/scrollmapper/bible_databases">Bible databases</a>. Standalone punctuation and headings adjusted. New Testament Hebrew is Ivrit’s own study translation from English. The New Testament was written in Greek.</p>
 <h3>Biblical dictionary</h3><p>James Strong, <em>A Concise Dictionary of the Words in the Hebrew Bible</em> (1894). Electronic edition © 2010 <a href="https://github.com/openscriptures/strongs">Open Scriptures</a>, with work by David Instone-Brewer and David Troidl, CC BY-SA. Headwords and definitions extracted and reformatted for Ivrit under <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. Some wording is dated. Hebrew and Aramaic entries include names and multiple senses of the same spelling.</p>`;
