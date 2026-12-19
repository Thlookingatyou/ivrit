'use strict';

// Each link goes to the publisher, artist platform, distributor or archive.
const discovery=(()=>{
 const video=(id,he,title,by,blurb)=>[he,title,by,blurb,["Watch on YouTube","https://www.youtube.com/watch?v="+id]];
 const shelves={
  music:{name:"Music",items:[
   ["סוף עונת התפוזים","Sof Onat HaTapuzim","Tamuz","A little Beatles, a lot of electric guitar. Best played with the windows down.",["Spotify","https://open.spotify.com/track/5s7ZFf3JUHToJlR3rxzM1Z"],["YouTube","https://www.youtube.com/watch?v=_X_MAbcGMrk"]],
   ["אני ואתה","Ani Ve’ata","Arik Einstein","Two people, one big plan to change the world. A warm, unhurried classic.",["Apple Music","https://music.apple.com/us/song/1133159451"],["Find on Spotify","https://open.spotify.com/search/%D7%90%D7%A8%D7%99%D7%A7%20%D7%90%D7%99%D7%99%D7%A0%D7%A9%D7%98%D7%99%D7%99%D7%9F%20%D7%90%D7%A0%D7%99%20%D7%95%D7%90%D7%AA%D7%94"]],
   ["יו יה","Yo Ya","Kaveret · Live","Kaveret live, with a chorus that sounds like the whole room is in on the joke.",["Spotify","https://open.spotify.com/track/4bhmwEaFyhSbaRUcu4RCOm"]],
   ["יום הדין","Yom HaDin","Gabi Shoshan","That guitar riff deserves a second listen. And probably a third.",["YouTube","https://www.youtube.com/watch?v=QwIQpO0d5dg"],["Find on Spotify","https://open.spotify.com/search/%D7%92%D7%91%D7%99%20%D7%A9%D7%95%D7%A9%D7%9F%20%D7%99%D7%95%D7%9D%20%D7%94%D7%93%D7%99%D7%9F"]],
   ["רוקדים צמודים","Rokdim Tzmudim","Jane Bordeaux","A little country swing from a Tel Aviv band. Make room in the kitchen for two.",["Spotify","https://open.spotify.com/track/6of7p77aXaaC7nDn0qyb3N"]],
   ["מחכה","Mechaka","Rita","Rita makes the quiet moments hit just as hard as the big ones.",["Spotify","https://open.spotify.com/track/05fmjmDag1xjIcIxuissuG"]],
   ["שיר אהבה פשוט","Shir Ahava Pashut","Aya Korem · 2022 version","A love song for anyone who usually skips love songs.",["Spotify","https://open.spotify.com/track/1zqvEwnQO4HoO9b73PfbXu"]],
   ["סע לאט","Sa Le’at","Arik Einstein","A whole road trip squeezed into a conversation between friends.",["Spotify","https://open.spotify.com/track/4EzbthTNzKoMYpegV5Rxky"]],
   ["מכה אפורה","Maka Afura","Monica Sex","Crunchy guitars and a shot of ’90s Tel Aviv rock.",["Spotify","https://open.spotify.com/track/1z7qiAoA5N97HuQbSnYYZc"]],
   ["אצלך בעולם","Etzlech Ba’olam","Meir Banai","A late-night song for the walk home.",["Spotify","https://open.spotify.com/track/4gDeJy3amRXeMxjllepwH7"]],
   ["תתארו לכם","Teta’aru Lachem","Shlomo Artzi","An invitation to daydream for a few minutes.",["Spotify","https://open.spotify.com/track/0CgiwDmWBRlmD4wYXBsQ5I"]],
   ["אחי","Achi","Hanan Ben Ari","A song that feels like a conversation between brothers.",["Spotify","https://open.spotify.com/track/1eoLRYCYyjV1hBuJsHtHKu"]],
   ["עטור מצחך","Atur Mitzchech","Arik Einstein & Yoni Rechter","A poem set to music, with a melody that keeps changing shape.",["Spotify","https://open.spotify.com/track/6vlsdAGCsfpF71Vz1rQtbI"]]
  ]},
  videos:{name:"Videos",items:[
   video("xF2tdJ2Ojjo","מה אוהבים בתל אביב?","Why Tel Aviv?","Easy Hebrew · Hebrew & English subtitles","Give a stranger a microphone and ask what they love about their city. What would you say about yours?"),
   video("pDr1bOPTWDQ","חומוס ביתי","Homemade hummus","Piece of Hebrew · English subtitles","A bowl of hummus from scratch. Bring warm pita and a little patience."),
   video("WKrQISeFhlU","מה אתם לומדים?","On campus in Tel Aviv","Easy Hebrew · Hebrew & English subtitles","A walk around Tel Aviv University with one question for the students. What are you studying?"),
   video("aTgoOmOLavM","ערב קומדיה","Comedy night at the office","Frankie Simon · Hebrew & English captions","Imagine doing a comedy set with your coworkers in the front row. Frankie actually did it."),
   video("0U9AxSfRvrA","קמפינג בצפון","Camping in northern Israel","Piece of Hebrew · English subtitles","Pack a tent and head north for a change of scenery."),
   video("xsnvGOXtMyQ","מה אתם אוהבים בעצמכם?","Give yourself a compliment","Easy Hebrew · Hebrew & English subtitles","People in Tel Mond get a surprisingly tricky question. What do you like most about yourself?"),
   video("3GLZ_TbmfAo","מרק לחורף","A pot of winter soup","Piece of Hebrew · English subtitles","A quiet evening in the kitchen. Even if you miss a few words, you can still follow the recipe."),
   video("mH0pMTuTpQA","אמנות בתל אביב","At the gallery","Easy Hebrew · Hebrew & English subtitles","Asya takes a microphone to an art exhibition in Tel Aviv. Half the fun is hearing what visitors make of it."),
   video("zgHHph-CrC8","מעגלים","Circles","Jane Bordeaux · Animated music video","A tiny mechanical world turns to the rhythm of an Israeli folk song. Watch the little details in the background."),
   video("5NChY0YrLXM","קופה ראשית","Checkout","Kan 11 · Supermarket comedy","How friendly should you get with a customer? A supermarket sitcom takes the question seriously for all the wrong reasons."),
   video("TDJvuFHhv0Y","למה הצימרים כל כך יקרים?","The price of a weekend away","Kan Digital · Money","A cabin costs a fortune for one night. How much of that money does the owner actually keep?"),
   video("5iW_elGMG_0","תנים בפארק","Jackals in the park","Kan News · Urban wildlife","Some of Tel Aviv’s neighbors have four legs and a howl. Could living near humans be changing them?"),
   video("rmhAvta4yY4","עצת אחיתופל","The adviser with a bad reputation","Kan Digital · Word stories","A royal adviser from the Book of Samuel has spent centuries getting blamed for bad advice. Was it fair?")
  ]},
  news:{name:"News",items:[
   ["הארץ","Haaretz","Daily newspaper · News, opinion and culture","A good Sunday read any day of the week. Try the culture pages or settle into a long feature.",["Visit site","https://www.haaretz.co.il/"]],
   ["","Ynet","Yedioth Ahronoth · News and sport","Headlines, sports and the stories everyone is talking about.",["Visit site","https://www.ynet.co.il/"]],
   ["מעריב","Maariv","Daily newspaper · National news and sport","Catch up on Israeli news or go straight to the sports pages.",["Visit site","https://www.maariv.co.il/"]],
   ["ישראל היום","Israel Hayom","Daily newspaper · News and current affairs","A mix of national headlines, travel ideas and entertainment.",["Visit site","https://www.israelhayom.co.il/"]],
   ["גלובס","Globes","Business newspaper · Markets and monetary policy","For days when the Bank of Israel is more interesting than the football scores.",["Visit site","https://www.globes.co.il/"]],
   ["כלכליסט","Calcalist","Business newspaper · Technology and finance","From startup deals to the Tel Aviv stock market, with plenty of business gossip along the way.",["Visit site","https://www.calcalist.co.il/"]]
  ]},
  film:{name:"Film & TV",items:[
   ["ביקור התזמורת","The Band’s Visit","Eran Kolirin · 2007 · Hebrew, Arabic and English","An Egyptian band ends up in the wrong Israeli town. A missed connection turns into a beautifully strange night.",["Film details","https://jfc.org.il/en/movie/25114-2/"]],
   ["אפס ביחסי אנוש","Zero Motivation","Talya Lavie · 2014 · Dark comedy","A very dark office comedy about friendship, boredom and paperwork on a remote army base.",["Film details","https://zeitgeistfilms.com/film/zeromotivation"]],
   ["הערת שוליים","Footnote","Joseph Cedar · 2011 · Drama","Two professors, one prestigious prize. It gets awkward when the professors are father and son.",["Film details","https://jfc.org.il/en/movie/37160-2/"]],
   ["שטיסל","Shtisel","TV series · Family drama · Hebrew and Yiddish","Love, art and family arguments around the kitchen table in Jerusalem.",["Series details","https://www.chaiflicks.com/shtisel"]],
   ["פעם הייתי","The Matchmaker","Avi Nesher · 2010 · Coming of age","A teenager spends the summer working for a mysterious matchmaker in Haifa.",["Film details","https://www.haifaff.co.il/eng/Films/5830/The_Matchmaker"]],
   ["הקיץ של אביה","The Summer of Aviya","Eli Cohen · 1988 · Family drama","A girl and her mother try to find a place for themselves in the summer of 1951.",["Film details","https://jfi.org/programs/jfi-film-archive/the-summer-of-aviya"]]
  ]},
  podcasts:{name:"Podcasts",items:[
   ["שיר אחד","One Song","Kan · Music documentary in Hebrew","One Israeli song per episode, told by the people who wrote it, recorded it and made it a hit.",["Apple Podcasts","https://podcasts.apple.com/us/podcast/%D7%A9%D7%99%D7%A8-%D7%90%D7%97%D7%93-one-song/id1201883177"]],
   ["חיות כיס","Hayot Kiss","Kan · Economics in everyday Hebrew","Curious stories about money, from the cost of lunch to the economics of a doughnut shop.",["Apple Podcasts","https://podcasts.apple.com/il/podcast/%D7%97%D7%99%D7%95%D7%AA-%D7%9B%D7%99%D7%A1-hayot-kiss/id1198989209"]],
   ["התשובה","The Answer","Doron Fishler · Curiosities","Listeners send in the questions they feel silly asking out loud. Doron Fishler takes them seriously.",["Apple Podcasts","https://podcasts.apple.com/il/podcast/%D7%94%D7%AA%D7%A9%D7%95%D7%91%D7%94-%D7%A2%D7%9D-%D7%93%D7%95%D7%A8%D7%95%D7%9F-%D7%A4%D7%99%D7%A9%D7%9C%D7%A8-hatshuva-with-doron-fishler/id1441947841"]],
   ["סינמסקופ","Cinemascope","Yair Raveh · Cinema","For the ride home from the movies, when you still want to talk about the ending.",["Apple Podcasts","https://podcasts.apple.com/il/podcast/%D7%A1%D7%99%D7%A0%D7%9E%D7%A1%D7%A7%D7%95%D7%A4-%D7%A4%D7%95%D7%93%D7%A7%D7%90%D7%A1%D7%98-%D7%A7%D7%95%D7%9C%D7%A0%D7%95%D7%A2-%D7%A2%D7%9D-%D7%99%D7%90%D7%99%D7%A8-%D7%A8%D7%95%D7%94/id1590730953"]]
  ]},
 };
 const covers={
  music:`<g transform="rotate(-9 165 120)">
    <circle cx="208" cy="124" r="96" fill="#122447"/>
    <g fill="none" stroke="#415374" stroke-width="1">${[40,45,53,58,64,72,76,80,86,91].map(r=>`<circle cx="208" cy="124" r="${r}"/>`).join('')}</g>
    <circle cx="208" cy="124" r="32" fill="#ff8653"/><circle cx="208" cy="124" r="6" fill="#fff4d8"/>
    <rect x="26" y="23" width="196" height="202" rx="4" fill="#f87536"/>
    <circle cx="124" cy="111" r="65" fill="#ffda69"/>
    <path fill="#fff1d6" d="M26 128Q64 107 117 132T222 123V225H26Z"/>
    <path fill="#2967cf" d="M26 146Q70 122 120 145T222 139V225H26Z"/>
    <path fill="#123771" d="M26 174Q68 144 124 171T222 163V225H26Z"/>
    <path stroke="#ffdd8e" stroke-width="3" fill="none" d="M41 191Q75 169 124 192T208 189"/>
    <path stroke="#17345d" stroke-width="4" fill="none" stroke-linecap="round" d="M67 76q10 -4 17 5q3 -9 15 -11M142 93q7 -4 14 2q1 -6 10 -9"/></g>`,
  videos:`<g transform="rotate(-6 165 123)">
    <path d="M115 15l46 44 54-48" fill="none" stroke="#143758" stroke-width="8" stroke-linecap="round"/>
    <rect x="25" y="54" width="280" height="176" rx="28" fill="#143758"/>
    <rect x="25" y="46" width="280" height="174" rx="28" fill="#25688c"/>
    <rect x="39" y="60" width="206" height="146" rx="22" fill="#143758"/>
    <rect x="47" y="68" width="190" height="130" rx="16" fill="#ffcf79"/>
    <path fill="#e66c42" d="M121 96v74l60-37Z"/>
    <circle cx="274" cy="89" r="15" fill="#fff4d3"/><circle cx="274" cy="130" r="15" fill="#fff4d3"/>
    <path d="M268 94l12-10m-12 40 12 12m-17 31h22m-22 12h22m-22 12h22" stroke="#143758" stroke-width="5" stroke-linecap="round"/></g>`,
  news:`<g transform="rotate(-8 160 120)"><rect x="55" y="34" width="236" height="188" rx="6" fill="#264a86"/>
    <rect x="39" y="20" width="236" height="188" rx="6" fill="#fffefa"/>
    <text x="157" y="71" text-anchor="middle" font-size="48" font-family="Heebo" font-weight="850" fill="#153565">חדשות</text>
    <path stroke="#153565" stroke-width="4" d="M56 84H258"/><path stroke="#879dbc" stroke-width="7" d="M56 104H142M56 122H142M56 140H126M56 166H258M56 185H258"/>
    <path fill="#a7dafa" d="M156 98h102v52H156z"/><circle cx="230" cy="116" r="12" fill="#ffaa53"/>
    <path fill="#3164bd" d="M156 142l27 -24 27 21 17 -11 31 16v6H156Z"/></g>`,
  film:`<g transform="rotate(-6 160 120)"><rect x="48" y="85" width="224" height="135" rx="10" fill="#152e52"/>
    <path fill="#fff7ec" d="M48 84h224v30H48Z"/><g stroke="#132d50" stroke-width="19"><path d="M62 85l26 29m19 -29 26 29m19 -29 26 29m19 -29 26 29m19 -29 26 29"/></g>
    <g transform="rotate(-15 48 83)"><path fill="#fff7ec" d="M48 51h224v31H48Z"/><path stroke="#132d50" stroke-width="19" d="M65 82l26 -31m19 31 26 -31m19 31 26 -31m19 31 26 -31m19 31 20 -31"/></g>
    <path fill="#ffb25a" d="M144 138l49 28 -49 28z"/></g>`,
  podcasts:`<g transform="rotate(7 160 120)"><path d="M61 137V117a99 99 0 0 1 198 0v20" stroke="#162d58" stroke-width="20" fill="none"/>
    <g fill="#204279"><rect x="36" y="112" width="56" height="95" rx="26"/><rect x="228" y="112" width="56" height="95" rx="26"/></g>
    <g fill="#ff995b"><rect x="75" y="105" width="27" height="110" rx="13"/><rect x="218" y="105" width="27" height="110" rx="13"/></g>
    <path fill="none" stroke="#204279" stroke-width="9" stroke-linecap="round" d="M121 148v17m19 -35v49m20 -67v90m20 -77v58m19 -42v30"/></g>`
 };
 const arrow='<svg width="15" height="15" aria-hidden="true" viewBox="0 0 16 16" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" fill="none"><path d="M3 13 13 3M4 3h9v9"/></svg>';
 const indices={};
 function show(key){
  if(!Object.hasOwn(shelves,key))key='music';
  const {items}=shelves[key];
  const current=indices[key]||0;
  const card=([he,title,by,blurb,...links],hero)=>{
   const actions=links.map(([label,url],n)=>
    `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer" class="${hero&&!n?'primary':'link'}" aria-label="${esc(label+' · '+title)}">${esc(label)}${arrow}</a>`).join('');
   return `<article class="${hero?'pick':'panel selection'}">
    <div class="pick-info">
     <h2>${he?h(he):esc(title)}</h2>
     <div class="pick-by">${he?`<strong>${esc(title)}</strong> · `:''}${esc(by)}</div>
     <p>${esc(blurb)}</p><div class="outgoing">${actions}</div>
    </div>
    ${hero?`<svg class="sleeve" viewBox="0 0 330 245" aria-hidden="true">${covers[key]}</svg>`:''}
   </article>`;
  };
  main.innerHTML=`<section class="discover shelf-${key}">
   <div class="top"><h1>Discover</h1>${button('surprise:'+key,icon('shuffle',18)+'Surprise me','secondary')}</div>
   <div class="shelves">${Object.entries(shelves).map(([k,group])=>`<a href="#discover/${k}" class="chip${key===k?' on':''}" ${key===k?'aria-current="page"':''}>${group.name}</a>`).join('')}</div>
   <div aria-live="polite">${card(items[current],true)}</div>
   <div class="selections">${items.map((item,i)=>i===current?'':card(item,false)).join('')}</div>
  </section>`;
 }
 function surprise(key){
  const size=shelves[key].items.length;
  indices[key]=((indices[key]||0)+1+Math.floor(Math.random()*(size-1)))%size;
  show(key);
  $('.discover .secondary').focus({preventScroll:true});
 }
 return {show,surprise};
})();
