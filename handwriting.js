'use strict';
// Slanted handwriting from the reference table. Each path is one suggested pen
// movement. The grid, replay and tracing outline all use these same coordinates.
// The body sits between y=42 and y=103. Longer strokes can cross either guide.
const strokes={
 א:['Pull the long stroke down and left. Lift. On its right, draw a small C that opens to the right.','M57 42 Q40 81 34 103','M86 59 C54 69 50 91 73 97'],
 ב:['Curve across the top and around to the left. Make a small inward notch, then finish diagonally down to the left.','M34 49 C84 27 109 63 81 80 Q59 95 50 77 Q46 73 26 103'],
 ג:['Start high and flick right into a tiny loop. Sweep back to the left, round the bend and finish down to the right.','M56 42 Q62 63 81 59 C84 55 68 55 59 60 C32 72 34 92 51 103'],
 ד:['Sweep right in a shallow arch. Curve back to the left, double back along the middle and finish with a downward hook.','M41 48 C81 30 105 59 51 75 L36 76 Q77 69 56 103'],
 ה:['Draw a broad arch that curves back toward the lower left. Lift. Add a short curved leg to its left, leaving a gap above it.','M33 51 C86 24 122 60 66 103','M45 76 Q44 90 28 103'],
 ו:['Pull a single slanted line down to the left. Stop on the lower guide.','M71 42 Q62 72 49 103'],
 ז:['Slant down to the left. Turn sharply back to the right, then sweep around in a long curve to the lower left.','M77 42 L53 70 C96 49 98 91 42 103'],
 ח:['Draw a line down and left. Lift. Cross the line near its top with a curved roof and sweep down to the left on the far side.','M62 42 Q48 73 30 102','M38 66 C96 38 109 59 70 103'],
 ט:['Start at the upper right. Sweep left and down in a broad arc, round the bottom and curl upward inside.','M88 42 C50 38 31 72 33 92 C35 110 58 107 65 82'],
 י:['Make a short downstroke leaning left. Stop high above the lower guide.','M65 42 Q62 55 56 68'],
 כ:['Start on the left. Round the top and the right side, then sweep back to the left with a slight upturn.','M49 43 C119 34 99 122 29 97'],
 ל:['Begin above the top guide on the right. Arch left into a long descending stem. Curl into a small loop at its foot.','M91 14 C51 -10 42 51 35 90 C31 112 17 102 30 92 L36 88'],
 מ:['Go up to a short peak, dip back to the baseline and climb to a taller peak on the right.','M33 103 Q44 82 51 61 Q52 96 60 103 Q71 75 86 42'],
 נ:['Start high on the right. Sweep down and left in one long curve and flatten the foot along the lower guide.','M83 42 C76 78 68 108 36 103'],
 ס:['Start near the top. Draw a small, closed oval leaning to the right.','M52 50 C93 19 91 93 56 102 C22 109 29 63 52 50'],
 ע:['Start at the top and tilt right as you descend. Loop around the bottom to the left, cross the stem and finish to the right.','M57 42 C94 127 29 109 45 79 Q55 61 84 58'],
 פ:['Start at the upper left. Curve around the outside, then spiral inward and finish with a small downward hook.','M42 51 C73 24 102 58 78 86 C55 112 25 108 34 83 C42 61 73 66 51 86'],
 צ:['Draw two rounded lobes like a 3. Bring the upper curve in at the middle and make the lower curve a little wider.','M45 47 C95 28 94 69 53 72 C97 66 79 114 31 100'],
 ק:['Draw a small rounded cap that turns down and left. Lift. Start inside the cap and draw a separate slanting leg below the line.','M52 46 C98 26 99 82 74 96','M56 72 Q46 102 29 137'],
 ר:['Draw a short arch to the right. Round the corner and curve down to the left, leaving the bottom open.','M41 47 C81 27 90 74 57 103'],
 ש:['Start low on the left and sweep up to the right. Loop back over the top, cross the first line and curl up on the right like a lowercase e.','M34 91 C116 56 89 19 52 59 C21 96 63 123 77 84'],
 ת:['Begin at the left end of the foot. Sweep right and rise into a narrow peak, then bend down into a short right arm.','M30 103 C65 103 68 91 73 49 C75 32 94 49 90 74'],
 ך:['Start with a small hook across the top. Round the corner and slant down to the left, well below the lower guide.','M53 43 C103 36 64 92 37 137'],
 ם:['Slant up from the lower left. Form a round loop on the right and return to the stem above the foot.','M31 103 L47 58 C82 15 113 69 83 84 Q63 94 47 58'],
 ן:['Pull a long line down to the left. Continue past the lower guide, farther than for Vav.','M77 42 Q62 94 42 137'],
 ף:['Start low on the left. Curve up to the right and loop back across the top. Pull the stem below the guide and curl the tip into a small loop.','M25 98 C34 69 99 76 95 50 C92 35 64 40 55 70 Q49 90 44 124 C40 148 23 134 44 123'],
 ץ:['Start at the upper left and curve down into the crossing. Loop around the upper right, descend through the crossing and curl the tip below the guide.','M27 44 C23 86 95 72 88 48 C82 31 53 45 47 71 Q41 96 36 124 C32 148 15 135 36 123']
};
function scriptName(shape){
 const a=alphabet.find(a=>a[0]===shape||a[6]===shape);
 return (a[0]===shape?'':'Final ')+a[1];
}
function penPaths(shape){
 return strokes[shape].slice(1).map((d,i)=>`<path d="${d}" pathLength="1" style="--i:${i}"/>`).join('');
}
function cursiveGrid(){
 return '<p>Write from right to left and keep the letters separate. Choose a blue cursive letter to see one way to write it, then trace it yourself.</p>'+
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
 ${paths.map((d,i)=>{
  const [x,y]=d.slice(1).split(' ');
  return `<g transform="translate(${x} ${y})"><circle r="${paths.length===1?3.5:6}"/>${paths.length>1?`<text y="2.7" text-anchor="middle">${i+1}</text>`:''}</g>`;
 }).join('')}</g>
 <g class="ink"></g></svg>
 <small>${paths.length===1?'Start at the orange dot and trace in one stroke.':'Start at 1. Lift your pen, then start again at 2.'}</small>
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
