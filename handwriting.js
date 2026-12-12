'use strict';
// One common Israeli hand. The body sits between y=42 and the baseline at y=103.
// Each path is one uninterrupted movement in writing order.
const strokes={
 א:['Draw a straight line down on the right. Lift your pen and make a curve like a C on the left.','M81 41 L80 103','M60 42 C16 51 23 96 61 103'],
 ב:['Start at the upper left. Round to the right, sweep down and left, then turn back right along the line.','M37 43 C99 34 94 84 30 103 Q56 100 92 103'],
 ג:['Curve from left to right across the top. Come down, then flick right. Add the short foot on the left.','M39 45 Q65 33 65 57 Q62 91 84 103','M36 103 Q42 85 68 82'],
 ד:['Begin low on the left and curve up to the right. Loop back across the top, then swing down to the right.','M33 103 C65 92 103 41 68 41 C34 41 52 87 88 103'],
 ה:['Draw the roof from left to right and bend down. Lift and add a short leg on the left, leaving a gap.','M34 44 Q89 31 86 64 L85 103','M36 72 L35 103'],
 ו:['Pull one line down from the top to the baseline. Keep it much taller than Yod.','M61 42 L59 103'],
 ז:['Sweep right across the top, angle back to the left, then round down and right.','M36 44 Q63 41 79 43 C61 59 35 86 78 103'],
 ח:['Start at the lower left, climb up, round over the top and come down on the right.','M33 103 L34 44 Q87 33 87 64 L86 103'],
 ט:['Begin near the upper left. Sweep down and around the bowl, then curl inward from the upper right.','M35 42 C21 123 91 117 90 71 Q89 27 62 53'],
 י:['Make a short downward mark near the top. Stop well above the baseline.','M61 42 L59 65'],
 כ:['Start at the upper left and sweep clockwise in a single broad curve back to the lower left.','M35 43 C101 30 105 109 34 102'],
 ל:['Start at the upper left of the body. Rise above the line, loop back down and curve left at the bottom.','M27 43 C84 53 108 6 84 7 C63 7 80 100 37 103'],
 מ:['Make a small hook on the left. Bring the pen up into a high arch, then down to the baseline.','M34 44 C46 75 24 116 30 88 C49 22 91 30 87 69 L86 103'],
 נ:['Start near the upper right. Pull down and bend into a short foot toward the left.','M62 42 C85 97 64 104 34 102'],
 ס:['Start at the upper left, sweep right and around. Close the oval at your starting point.','M39 48 C86 17 111 100 61 103 C25 105 23 61 39 48'],
 ע:['Draw down on the left, then up and around the right arm. Sweep back left along the baseline.','M33 43 L48 101 C99 51 73 23 68 57 Q66 95 24 104'],
 פ:['Draw a small loop at the upper left. Round out to the right and return left along the baseline.','M56 46 C66 78 18 76 39 51 C69 20 121 91 34 103'],
 צ:['Start at the top left. Draw a small upper curve and a larger lower curve, like a flowing 3.','M38 43 C78 33 90 56 54 69 C102 63 104 102 33 103'],
 ק:['Draw the roof to the right and curl its end left. Lift and pull a separate left leg below the baseline.','M32 44 C95 26 99 74 64 95','M39 71 L36 138'],
 ר:['Go from left to right across the top. Round the corner and draw down to the line.','M34 44 Q87 31 85 65 L84 103'],
 ש:['Start on the left at mid-height. Loop up to the right, then sweep down and round the bowl to the right.','M29 73 C93 73 67 18 44 52 C10 104 90 132 89 42'],
 ת:['Begin at the left foot. Rise in a narrow curve, turn across the roof and come down at the right.','M19 99 Q45 114 42 44 Q90 31 89 64 L88 103'],
 ך:['Draw down past the baseline on the right. Come back up and sweep left across the top.','M81 42 L80 139 Q84 87 70 61 Q60 40 28 44'],
 ם:['Start on the right and sweep left along the baseline. Loop up and over, then extend down on the right.','M85 102 Q59 105 34 102 C18 40 85 18 86 71 L85 118'],
 ן:['Make a single long downward stroke. Continue well below the baseline.','M61 42 L57 139'],
 ף:['Loop out to the left near the top. Return to the right, then pull the stem below the line.','M77 43 C80 112 22 96 38 62 Q48 41 77 43 L78 139'],
 ץ:['Draw down to a small loop on the left. Swing through it and curve right, below the baseline.','M40 43 C43 121 8 71 43 76 Q91 81 81 138']
};
function scriptName(shape){
 const a=alphabet.find(a=>a[0]===shape||a[6]===shape);
 return (a[0]===shape?'':'Final ')+a[1];
}
function penPaths(shape){
 return strokes[shape].slice(1).map((d,i)=>`<path d="${d}" pathLength="1" style="--i:${i}"/>`).join('');
}
function cursiveGrid(){
 return '<p>Write from right to left. Keep letters separate, even in cursive. Pick a letter to watch the pen and trace its path.</p>'+
 [alphabet,finals].map((group,i)=>`<h2>${i?'Final forms':'Print and cursive'}</h2><div dir="rtl" class="letters">`+
 group.map(a=>{
  const s=a[i?6:0];
  return button('write:'+s,`<span>${h(s)}<svg class="pen" aria-hidden="true" viewBox="0 0 120 150">${penPaths(s)}</svg></span><strong>${scriptName(s)}</strong>`,'panel glyph script-tile')
 }).join('')+'</div>').join('');
}
function writing(shape){
 const [tip,...paths]=strokes[shape],list=Object.keys(strokes),n=list.indexOf(shape);
 dialog(scriptName(shape)+' · '+h(shape),`<div class="top ink-label"><small>Cursive · ${paths.length===1?'1 stroke':'2 strokes'}</small>${button('replay:'+shape,icon('play',16)+' Replay','link')}</div>
 <p>${tip}</p>
 <svg class="pad pen" viewBox="0 0 220 150" aria-label="Practice writing ${scriptName(shape)}">
 <path class="rules" d="M0 42 H220 M0 103 H220"/>
 <g class="guide" transform="translate(50 0)"><g class="ghost">${penPaths(shape)}</g><g class="demo">${penPaths(shape)}</g>
 ${paths.map(d=>`<circle cx="${d.split(' ')[0].slice(1)}" cy="${d.split(' ')[1]}" r="3"/>`).join('')}</g>
 <g class="ink"></g></svg>
 <small>Trace from the orange dot. Lift between strokes.</small>
 <div class="top ink-label">${button('guide','Hide guide','link')}${button('erase','Clear ink','link')}</div>
 <div class="actions">${button('write:'+list[(n+list.length-1)%list.length],'Previous','secondary')}${button('write:'+list[(n+1)%list.length],'Next letter','primary')}</div>`,'writing');
 const pad=$('.pad'),ink=$('.ink');
 let pointer=null,line;
 function point(e){
  const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(pad.getScreenCTM().inverse());
  return p.x.toFixed(1)+' '+p.y.toFixed(1)
 }
 pad.onpointerdown=e=>{
  if(pointer!==null||e.button!==0)return;
  pad.setPointerCapture(e.pointerId);pointer=e.pointerId;
  line=document.createElementNS('http://www.w3.org/2000/svg','path');
  line.setAttribute('d','M'+point(e)+'l0 .1');ink.append(line)
 };
 pad.onpointermove=e=>{
  if(pointer===e.pointerId)line.setAttribute('d',line.getAttribute('d')+'L'+point(e))
 };
 pad.onlostpointercapture=()=>{pointer=null};
}
function showGuide(visible){
 $('.guide').style.display=visible?'':'none';
 $('[data-action="guide"]').textContent=visible?'Hide guide':'Show guide';
}
