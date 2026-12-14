'use strict';
const Cloud = (() => {
 const enabled=typeof ivritFirebase!=='undefined' && !!ivritFirebase?.appId && location.protocol==='https:';
 let sdk,auth,db,load,user,stop,base,active=false,first=false,pending=0,epoch=0;
 let status='',importPending=false,canImport=false,loginStarted=false,failed=[],unavailable=false,dirtyView=false;
 const remembered='ivrit.sync.enabled';
 function remember(value){
  try{if(value)localStorage.setItem(remembered,'1');else localStorage.removeItem(remembered)}catch{}
 }
 function header(){
  if(!enabled)return '';
  const label=active?(failed.length?'Retry':pending?'Saving…':status==='Synced'?'Synced':'Offline'):user?'Account':'Sign in';
  return button('cloud',label,'sync-pill'+(failed.length?' warning':''),label+' · Google account and progress sync');
 }
 function detail(){
  if(!enabled)return 'Study progress is saved in this browser.';
  const message=active?status:'Guest progress stays in this browser.';
  return '<span id="syncDetail">'+esc(message)+'</span> '+button('cloud',user?'Manage account':'Sign in','link');
 }
 function update(value){
  status=value;
  account();
  const line=$('#syncStatus');
  if(line)line.textContent=status;
  const detail=$('#syncDetail');
  if(detail&&active)detail.textContent=status;
  const retry=$('#syncRetry');
  if(retry)retry.hidden=!failed.length;
 }
 function show(){
  if(!enabled)return;
  let body;
  if(!user){
   body='<p>Use the same Google account on each device to sync lessons, letters, saved words, flashcard reviews, streaks and settings.</p>'+
    '<p>Guest progress stays here unless you choose to import it. Google Firebase stores your account and synced study data.</p>'+
    '<div class="actions">'+button('google','Sign in with Google','secondary')+'</div>'+
    '<small>On a shared device, sign out before you leave.</small>';
  }else{
   body='<p>Signed in as <strong>'+esc(user.email||user.displayName||'Google user')+'</strong></p>'+
    (active?'<p>Your account and guest progress stay separate. Signing out brings back this browser’s guest progress.</p>':
    '<p>You are studying as a guest until your account loads.</p>'+button('reconnect','Reconnect','link'))+
    (active&&canImport?'<div class="import"><strong>Keep your guest progress?</strong><p>Add lessons, letters, saved words and review history from this browser. Existing account settings take priority. The guest copy stays here.</p>'+button('importGuest','Import guest progress','secondary')+'</div>':'')+
    '<div id="syncRetry" '+(failed.length?'':'hidden')+'>'+button('retrySync','Retry saving','primary')+'</div>'+
    '<div class="actions">'+button('logout','Sign out','secondary')+'</div>';
  }
  dialog(user?'Your account':'Save your progress',body+'<p id="syncStatus" role="status">'+esc(status)+'</p>','cloud');
 }
 async function init(){
  if(!load)load=(async()=>{
   const url='https://www.gstatic.com/firebasejs/13.4.0/firebase-';
   const [app,identity,store]=await Promise.all([import(url+'app.js'),import(url+'auth.js'),import(url+'firestore.js')]);
   const instance=app.initializeApp(ivritFirebase,'ivrit');
   auth=identity.getAuth(instance);
   db=store.getFirestore(instance);
   sdk={...identity,...store};
   identity.onAuthStateChanged(auth,connect,()=>update('Google sign-in is unavailable. Guest mode still works.'));
  })().catch(e=>{load=null;throw e});
  return load;
 }
 function prepare(){
  if(!enabled)return;
  if(!load)update('Connecting to Google…');
  init().catch(()=>update('Could not reach Google. Check your connection and try again.'));
 }
 async function login(){
  if(loginStarted)return;
  if(!auth){prepare();update('Connecting to Google. Tap sign in again when ready.');return}
  loginStarted=true;
  update('Choose a Google account in the pop-up.');
  try{
   const provider=new sdk.GoogleAuthProvider();
   provider.setCustomParameters({prompt:'select_account'});
   await sdk.signInWithPopup(auth,provider);
  }catch(e){
   const messages={'auth/popup-closed-by-user':'Sign-in cancelled. You can continue as a guest.',
    'auth/popup-blocked':'Allow pop-ups for Ivrit, then try again.',
    'auth/unauthorized-domain':'This address is not enabled for sign-in yet.'};
   update(messages[e.code]||'Could not sign in. Check your connection and try again.');
  }finally{loginStarted=false}
 }
 function repaint(){
  if(modal.open||document.activeElement?.matches?.('input, select, textarea'))dirtyView=true;
  else{dirtyView=false;render(false)}
 }
 function refresh(){if(dirtyView&&!modal.open)repaint()}
 function connect(next){
  const gen=++epoch;
  stop?.();stop=null;
  const wasSigned=!!user;
  if(active){state=StudyData.guest();session=null;query='';filter='all';render(false)}
  user=next;active=false;pending=0;failed=[];base=null;importPending=false;canImport=false;dirtyView=false;
  if(!user){
   if(!loginStarted)remember(false);
   if(wasSigned){if(modal.open)modal.close();update('');notify('Signed out. Guest progress restored.')}
   else if(!loginStarted)update('');
   return;
  }
  remember(true);
  update('Loading your progress…');
  if(modal.open&&modal.className==='cloud')show();
  const collection=sdk.collection(db,'users',user.uid,'progress');
  stop=sdk.onSnapshot(collection,{includeMetadataChanges:true},snapshot=>{
   if(epoch!==gen||auth.currentUser?.uid!==next.uid)return;
   unavailable=snapshot.metadata.fromCache;
   if(!active&&unavailable){update('Waiting for a connection. Guest mode is available.');return}
   // Acknowledge our writes before adopting the server view. This also avoids stale echoes.
   if(failed.length||pending||snapshot.metadata.hasPendingWrites)return;
   const initial=!active;
   const loaded=StudyData.decode(snapshot.docs);
   first=snapshot.empty;
   const changed=initial||JSON.stringify(loaded)!==JSON.stringify(base);
   if(changed){state=loaded;base=structuredClone(loaded)}
   active=true;
   update(unavailable?'Offline. Keep this tab open until synced.':'Synced');
   if(initial){
    const inDialog=modal.open&&modal.className==='cloud';
    canImport=StudyData.hasData(StudyData.guest());
    try{if(localStorage.getItem('ivrit.import.'+user.uid)===(localStorage.getItem('ivrit.guest.version')||'original'))canImport=false}catch{}
    session=null;render(false);
    if(inDialog)show();else notify('Your study progress is synced.');
   }else if(changed)repaint();
  },()=>{
   if(epoch!==gen)return;
   unavailable=true;
   update('Unable to read your progress. Check your connection and reconnect.');
   if(modal.open&&modal.className==='cloud')show();
  });
 }
 function finishImport(){
  if(!importPending)return;
  try{localStorage.setItem('ivrit.import.'+user.uid,importPending)}catch{}
  importPending=false;
 }
 function send(patch){
  const gen=epoch;
  const batch=sdk.writeBatch(db);
  for(const [part,data] of Object.entries(patch)){
   batch.set(sdk.doc(db,'users',user.uid,'progress',part),data,{merge:true});
  }
  pending++;update(unavailable?'Offline. Keep this tab open until synced.':'Saving…');
  batch.commit().catch(()=>{
   if(epoch===gen)failed.push(patch);
  }).finally(()=>{
   if(epoch!==gen)return;
   pending--;
   if(failed.length)update('Changes unsaved. Keep this tab open and retry.');
   else if(!pending){
    finishImport();
    update(unavailable?'Offline. Keep this tab open until synced.':'Synced');
    // A snapshot can arrive before the write promise settles.
    sdk.getDocsFromCache(sdk.collection(db,'users',user.uid,'progress')).then(s=>{
     if(epoch!==gen||pending||failed.length||s.empty||s.metadata.hasPendingWrites)return;
     const latest=StudyData.decode(s.docs);
     if(JSON.stringify(base)!==JSON.stringify(latest)){
      state=latest;base=structuredClone(latest);repaint();
     }
    }).catch(()=>{});
   }
  });
 }
 function save(){
  if(!active)return false;
  if(auth.currentUser?.uid!==user.uid){update('Account changed. Please sign in again.');return true}
  const patch=StudyData.changes(base,state,first,sdk.arrayUnion);
  if(Object.keys(patch).length){
   base=structuredClone(state);first=false;
   if(failed.length)failed.push(patch);else send(patch);
  }
  return true;
 }
 async function action(name){
  if(!enabled)return;
  if(name==='cloud'){prepare();show()}
  if(name==='google')await login();
  if(name==='reconnect'&&user&&!pending&&!failed.length)connect(user);
  if(name==='importGuest'&&active&&canImport){
   state=StudyData.combine(state,StudyData.guest(),first);
   try{importPending=localStorage.getItem('ivrit.guest.version')||'original'}catch{}
   canImport=false;save();
   if(!pending&&!failed.length)finishImport();
   render(false);show();
  }
  if(name==='retrySync'&&!pending&&user&&active){
   const queue=failed;failed=[];queue.forEach(send);
  }
  if(name==='logout'&&auth){
   if(pending||failed.length){update('Wait for changes to sync before signing out.');return}
   try{await sdk.signOut(auth)}catch{update('Unable to sign out. Please try again.')}
  }
 }
 function boot(){
  if(!enabled)return;
  window.addEventListener('beforeunload',e=>{if(pending||failed.length){e.preventDefault();e.returnValue=true}});
  window.addEventListener('focus',refresh);
  modal.addEventListener('close',refresh);
  try{if(localStorage.getItem(remembered))prepare()}catch{}
 }
 return {header,detail,action,boot,save,readerKey:()=>active?'account'+epoch:'guest'};
})();
