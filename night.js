// Game night, night.js, v3.18 (last changed in v3.13)
// Shared by every page: the Firebase connection, the room, and moving everyone between games.
// The room's current game is kept at nights/ROOM/now. Every page watches it and follows.

export const GAMES={bingo:{name:'Bingo',page:'bingo.html'},trivia:{name:'Christmas trivia',page:'trivia.html'},likely:{name:'Who’s most likely to',page:'likely.html'},picture:{name:'Picture Bingo',page:'picture.html'},eyes:{name:'Whose Eyes?',page:'eyes.html'}};
const NODES={bingo:'rooms',trivia:'trivia',likely:'likely',picture:'picture',eyes:'eyes'},V='https://www.gstatic.com/firebasejs/13.5.1/firebase-',HOLD=2600;

/* saved in this browser */
const read=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}},write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
export const saved={
  get host(){const r=read('night.host');return okRoom(r)?r:''},set host(r){write('night.host',r)},
  get me(){const m=read('night.me')||{};return{name:String(m.name||read('bingo.me')?.name||read('trivia.me')?.name||'').slice(0,18),room:okRoom(m.room)?m.room:''}},set me(m){write('night.me',m)}};

/* rooms */
const AB='ABCDEFGHJKMNPRSTVWXY';
export const cleanRoom=s=>String(s||'').toUpperCase().replace(/[^A-Z]/g,''),okRoom=s=>/^[A-HJKMNPR-TV-Y]{4}$/.test(s);
export const newRoom=()=>[...crypto.getRandomValues(new Uint32Array(4))].map(n=>AB[n%20]).join('');
const root=()=>location.pathname.replace(/[^/]*$/,'');
export const siteText=()=>location.host+root(),joinUrl=room=>location.origin+root()+'?room='+room;
export function qrSvg(room){const q=qrcode(0,'M');q.addData(joinUrl(room));q.make();return q.createSvgTag({cellSize:4,margin:8,scalable:true})}

/* Firebase */
export let fb=null,uid='';
export const wait=p=>Promise.race([p,new Promise((_,n)=>setTimeout(()=>n(Error('slow')),12000))]);
export const SLOW="Can't reach Firebase. Check your connection, and databaseURL in firebase-config.js.";
export const RULES='Firebase refused that. Publish the version 3.13 database rules (README, step 4).';
export async function connect(){
  const cfg=window.firebaseConfig||{},blank=k=>!cfg[k]||/PASTE/.test(cfg[k]);
  if(blank('apiKey'))throw Error('Almost there: paste your Firebase settings into firebase-config.js (README, step 5).');
  if(blank('databaseURL'))throw Error('databaseURL is missing from firebase-config.js. Copy it from the Realtime Database page (README, step 5).');
  try{
    const[A,U,D]=await Promise.all(['app','auth','database'].map(m=>import(V+m+'.js'))),app=A.initializeApp(cfg);
    fb={...D,db:D.getDatabase(app)};uid=(await U.signInAnonymously(U.getAuth(app))).user.uid;return{fb,uid}
  }catch(x){const c=x?.code||'';throw Error(/operation-not-allowed|configuration-not-found/.test(c)?'Anonymous sign-in is off. Turn it on in Firebase (README, step 3).':/api-key/.test(c)?'The apiKey in firebase-config.js is not right (README, step 5).':/too-many|quota/.test(c)?'Too many new players joined from this network at once. Try again in a little while.':"Can't reach Firebase. Check your connection and reload."+(c?' ('+c+')':''))}}
const ref=p=>fb.ref(fb.db,p),every=(room,tail,v)=>Object.fromEntries(['nights',...Object.values(NODES)].map(n=>[n+'/'+room+tail,v]));
const putAll=u=>wait(fb.update(ref('/'),u));
// one room code and PIN open the room in every game at once, so nobody has to join again
export async function createRoom(pin){
  for(let i=0;;i++){const r=newRoom();try{await putAll(every(r,'/pin',pin))}catch(x){if(i>2||x.message=='slow')throw x;continue}
    await claimRoom(r,pin);
    await putAll({['rooms/'+r+'/game']:{round:r+Date.now().toString(36),pattern:'line'},['trivia/'+r+'/game']:{phase:'lobby'},['likely/'+r+'/game']:{phase:'lobby'},['picture/'+r+'/game']:{phase:'lobby'},['eyes/'+r+'/game']:{phase:'lobby'},['nights/'+r+'/now']:{game:'menu'}});return r}}
export const claimRoom=(room,pin)=>putAll(every(room,'/callers/'+uid,pin));
export const closeRoom=room=>putAll(every(room,'',null));
export const isHost=async room=>(await wait(fb.get(ref('nights/'+room+'/callers/'+uid)))).exists();
export const roomGame=async room=>(await wait(fb.get(ref('nights/'+room+'/now')))).val()?.game||'';
export const switchTo=(room,game)=>wait(fb.set(ref('nights/'+room+'/now'),{game}));

/* moving between pages */
const query=(role,room)=>role=='player'?'?room='+room:'?'+role;
export const open=(game,role,room)=>location.replace((GAMES[game]?.page||'index.html')+query(role,room));
// back to the landing page, with a message to show there
export function home(role,msg=''){try{msg?sessionStorage.setItem('night.msg',msg):sessionStorage.removeItem('night.msg')}catch{}
  if(role=='screen'&&framed())top.location.replace('index.html');else location.replace('index.html'+(role=='caller'?'?caller':role=='player'?'?room=':''))}
export function message(){try{const m=sessionStorage.getItem('night.msg')||'';sessionStorage.removeItem('night.msg');return m}catch{return''}}

let curtainEl=null;
function curtain(game){curtainEl?.remove();curtainEl=null;if(!game)return;
  const d=curtainEl=document.createElement('div'),s=document.createElement('small'),b=document.createElement('strong');s.textContent='Next up';b.textContent=GAMES[game].name;d.append(s,b);d.className='curtain '+game;d.setAttribute('role','alert');document.body.append(d)}
const css=document.createElement('style');css.textContent=`.curtain{position:fixed;inset:0;z-index:20;display:grid;place-content:center;justify-items:center;gap:.3em;padding:24px;text-align:center;color:#fff;font:400 clamp(40px,9vmin,130px)/1.05 "Bowlby One","Arial Black",sans-serif;background:#b5123f;animation:curtain .45s cubic-bezier(.2,.8,.2,1)}
.curtain.trivia{background:#0e5140;font-family:"Lilita One","Arial Black",sans-serif}.curtain.likely{background:#3b1450;font-family:"Titan One","Arial Black",sans-serif}.curtain.picture{background:#0f2a47;font-family:"Bagel Fat One","Arial Black",sans-serif}.curtain.eyes{background:#3a47f0;font-family:Chango,"Arial Black",sans-serif}.curtain small{font:700 .4em/1.2 Rubik,system-ui,sans-serif;color:#ffd23f}.curtain strong{font-weight:400}
@keyframes curtain{from{transform:translateY(100%)}}.fs header{display:none!important}@media(prefers-reduced-motion:reduce){.curtain{animation:none}}`;document.head.append(css);

/* watch the room, and follow it when the caller picks another game. here is this page's game, or "menu" */
export function follow(room,here,role,{closed,denied,seen}){
  let first=true,t=0;
  const stop=fb.onValue(ref('nights/'+room+'/now'),s=>{
    clearTimeout(t);curtain();if(!s.exists())return closed();
    const g=s.val().game,now=first;first=false;seen?.(g);
    if(g==here||g!='menu'&&!GAMES[g])return;
    if(now||role=='caller'||g=='menu')return open(g,role,room);
    curtain(g);t=setTimeout(()=>open(g,role,room),HOLD)},denied);
  return()=>{clearTimeout(t);curtain();stop()}}

/* big screen: it runs inside screen.html, which stays full screen while the page inside changes */
export const framed=()=>{try{return window!=top&&!!top.document}catch{return false}};
export const canFull=()=>framed()&&top.document.fullscreenEnabled;
export const toggleFull=()=>{const d=framed()?top.document:document;d.fullscreenElement?d.exitFullscreen():d.documentElement.requestFullscreen?.().catch(()=>{})};
if(framed()){const d=top.document,f=()=>document.documentElement.classList.toggle('fs',!!d.fullscreenElement);f();d.addEventListener('fullscreenchange',f);addEventListener('pagehide',()=>d.removeEventListener('fullscreenchange',f))}

/* a game page asks who it is running for. Anyone without a room goes to the landing page */
export async function arrive(){
  const q=new URLSearchParams(location.search),screen=q.has('screen'),caller=q.has('caller');
  if(screen&&!framed()){location.replace('screen.html');return null}
  if(screen||caller){const r=saved.host;if(r){await connect();if(await isHost(r))return{room:r,role:screen?'screen':'caller'}}
    location.replace('index.html'+(screen?'?screen':'?caller'));return null}
  const link=cleanRoom(q.get('room')),me=saved.me;
  if(!okRoom(link)||link!=me.room||!me.name){location.replace('index.html'+(okRoom(link)?'?room='+link:''));return null}
  await connect();return{room:link,role:'player',name:me.name}}
