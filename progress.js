'use strict';
// Keep stored IDs aligned with course.js and reference.js. Never render unvalidated cloud fields.
const StudyData = (() => {
 const fresh = () => ({name:'',goal:10,saved:[],completed:[],units:[],known:[],stats:{},days:{},start:dateKey(),vowels:true});
 const day = n => Number.isInteger(n) && n>=0 && n<100000;
 const ids = (list,max) => Array.isArray(list) ? [...new Set(list.filter(n=>Number.isInteger(n)&&n>=0&&n<max))] : [];
 function normalize(raw) {
  const s=fresh();
  if(!raw || typeof raw!=='object') return s;
  if(typeof raw.name==='string') s.name=raw.name.slice(0,24);
  if([5,10,15,20,30].includes(raw.goal)) s.goal=raw.goal;
  if(typeof raw.vowels==='boolean') s.vowels=raw.vowels;
  if(day(raw.start)) s.start=raw.start;
  s.units=ids(raw.units,learnUnits.length+1).filter(Boolean);
  s.saved=ids(raw.saved,words.length);
  s.completed=ids(raw.completed,lessons.length+book.entries.length);
  const shapes=new Set(alphabet.flatMap(a=>[a[0],a[6]]).filter(Boolean));
  if(Array.isArray(raw.known))s.known=[...new Set(raw.known.filter(a=>shapes.has(a)))];
  for(const [key,v] of Object.entries(raw.stats||{})){
   if(!/^\d+$/.test(key)||+key>=words.length||!day(v?.rated)||!Number.isInteger(v.span)||v.span<0||v.span>60)continue;
   s.stats[+key]={rated:v.rated,span:v.span,due:v.rated+v.span};
  }
  for(const [key,v] of Object.entries(raw.days||{})){
   if(/^\d+$/.test(key)&&day(+key)&&Array.isArray(v))s.days[+key]=ids(v,words.length);
  }
  return s;
 }
 function guest(){
  try{return normalize(JSON.parse(localStorage.getItem('ivrit1')))}catch{return fresh()}
 }
 const union=(a,b)=>[...new Set([...a,...b])];
 function combine(account,local,first){
  const out=normalize(account);
  for(const key of ['saved','known','completed','units'])out[key]=union(out[key],local[key]);
  for(const [id,stat] of Object.entries(local.stats))
   if(!out.stats[id]||out.stats[id].rated<stat.rated)out.stats[id]=stat;
  for(const [key,values] of Object.entries(local.days))out.days[key]=union(out.days[key]||[],values);
  out.start=Math.min(account.start,local.start);
  if(first)for(const key of ['name','goal','vowels'])out[key]=local[key];
  return out;
 }
 // Merge only fields this action changed. Concurrent reviews of different words stay independent.
 function changes(old,s,first,add){
  const patch={};
  const put=(part,field,value)=>{(patch[part]??={})[field]=value};
  for(const k of ['name','goal','vowels','start'])if(first||s[k]!==old[k])put('profile',k,s[k]);
  for(const k of ['saved','known','completed','units']){
   const before=new Set(old[k]),after=new Set(s[k]);
   for(const id of union(old[k],s[k])){
    if(before.has(id)===after.has(id))continue;
    const part=k==='saved'?'words'+Math.floor(id/500):'profile';
    put(part,k+'_'+id,after.has(id)?(k==='saved'?Date.now():true):false);
   }
  }
  for(const [id,v] of Object.entries(s.stats)){
   const prev=old.stats[id];
   if(v.rated!==prev?.rated||v.span!==prev.span)put('words'+Math.floor(+id/500),'card_'+id,v);
  }
  for(const [d,values] of Object.entries(s.days)){
   const seen=new Set(old.days[d]),more=values.filter(x=>!seen.has(x));
   if(!old.days[d]||more.length)put('days'+Math.floor(+d/25),'day_'+d,add(...more));
  }
  return patch;
 }
 function decode(docs){
  const raw=fresh(),saved=[];
  for(const doc of docs){
   for(const [key,value] of Object.entries(doc.data())){
    if(['name','goal','start','vowels'].includes(key)){raw[key]=value;continue}
    const [kind,id]=key.split('_');
    if(!id||!value)continue;
    if(kind==='known')raw.known.push(id);
    if(!/^\d+$/.test(id))continue;
    if(kind==='saved'&&Number.isFinite(value))saved.push([+id,value]);
    if(kind==='units'&&value===true)raw.units.push(+id);
    if(kind==='completed')raw.completed.push(+id);
    if(kind==='card')raw.stats[id]=value;
    if(kind==='day')raw.days[id]=value;
   }
  }
  raw.saved=saved.sort((a,b)=>b[1]-a[1]).map(v=>v[0]);
  return normalize(raw);
 }
 const hasData=s=>Boolean(s.name||s.units.length||s.saved.length||s.known.length||s.completed.length||Object.keys(s.days).length||Object.keys(s.stats).length||s.goal!==10||!s.vowels);
 return {fresh,normalize,guest,combine,changes,decode,hasData};
})();
