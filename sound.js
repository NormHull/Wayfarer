// Game night, sound.js, v3.18 (last changed in v3.12)
// The big screen's sound effects for every game, with their mute button and volume. Only the big screen plays them.
// They are all made here in code, so there are no audio files.

/* the instruments. c is the AudioContext, o where the sound goes, t when it starts */
function tone(c,o,t,f,d,{type='sine',v=.3,a=.004,to=0,cut=0,det=0}={}){const n=c.createOscillator(),g=c.createGain();n.type=type;n.detune.value=det;n.frequency.setValueAtTime(f,t);if(to)n.frequency.exponentialRampToValueAtTime(to,t+d);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+d);
  if(cut){const l=c.createBiquadFilter();l.type='lowpass';l.frequency.setValueAtTime(cut*.35,t);l.frequency.linearRampToValueAtTime(cut,t+.06);l.frequency.exponentialRampToValueAtTime(cut*.4,t+d);n.connect(l).connect(g)}else n.connect(g);
  g.connect(o);n.start(t);n.stop(t+d+.05)}
function hiss(c,o,t,d,f,v){const b=c.createBuffer(1,Math.ceil(c.sampleRate*d),c.sampleRate),x=b.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=(Math.random()*2-1)*(1-i/x.length)**3;
  const n=c.createBufferSource(),h=c.createBiquadFilter(),g=c.createGain();n.buffer=b;h.type='highpass';h.frequency.value=f;g.gain.value=v;n.connect(h).connect(g).connect(o);n.start(t)}
const bell=(c,o,t,f,v,d=1.6)=>{tone(c,o,t,f,d,{v});tone(c,o,t,f*2.76,d*.45,{v:v*.35});tone(c,o,t,f*5.4,d*.2,{v:v*.18})};
const brass=(c,o,t,f,d,v)=>{for(const det of[-7,7])tone(c,o,t,f,d,{type:'sawtooth',v,a:.03,cut:3200,det})};
const pop=(c,o,t,f,v)=>{tone(c,o,t,f,.13,{to:f*2.6,v,a:.003});tone(c,o,t+.004,f*2,.06,{type:'triangle',to:f*4,v:v*.35,a:.002})};
const noise=(c,d)=>{const b=c.createBuffer(1,Math.ceil(c.sampleRate*d),c.sampleRate),x=b.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=Math.random()*2-1;const n=c.createBufferSource();n.buffer=b;return n};
const R=(a,b)=>a+Math.random()*(b-a);
// a room of people: many wobbling voices through vowel filters, a breathy roar, whistles and clapping
function cheer(c,o,t,d,v){
  const all=c.createGain();all.connect(o);all.gain.setValueAtTime(0,t);all.gain.linearRampToValueAtTime(v,t+.25);all.gain.setValueAtTime(v,t+d*.45);all.gain.exponentialRampToValueAtTime(.001,t+d);
  const mouths=[[750,5,1],[1200,6,.7],[2600,7,.35]].map(([f,q,g])=>{const b=c.createBiquadFilter(),h=c.createGain();b.type='bandpass';b.frequency.value=f;b.Q.value=q;h.gain.value=g;b.connect(h).connect(all);return b});
  for(let i=0;i<22;i++){const n=c.createOscillator(),g=c.createGain(),w=c.createOscillator(),wg=c.createGain(),f=i%3?R(260,480):R(140,240),s=t+R(0,.3),e=s+R(d*.4,d*.9);n.type='sawtooth';
    n.frequency.setValueAtTime(f*.8,s);n.frequency.linearRampToValueAtTime(f*R(1.15,1.4),s+.3);n.frequency.linearRampToValueAtTime(f*.85,e);w.frequency.value=R(4,8);wg.gain.value=f*.03;w.connect(wg).connect(n.frequency);
    g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(R(.05,.11),s+.15);g.gain.linearRampToValueAtTime(0,e);n.connect(g);mouths.forEach(m=>g.connect(m));n.start(s);w.start(s);n.stop(e);w.stop(e)}
  const r=noise(c,d),b=c.createBiquadFilter(),g=c.createGain();b.type='bandpass';b.frequency.value=1300;b.Q.value=.6;g.gain.value=.2;r.connect(b).connect(g).connect(all);r.start(t);
  for(let i=0;i<d*26;i++)hiss(c,all,t+R(.15,d*.95),.035,R(900,1800),R(.15,.4));
  for(const s of[.35,1.1]){tone(c,all,t+s,1700,.22,{to:2700,v:.09,a:.03});tone(c,all,t+s+.24,2700,.35,{to:1500,v:.09,a:.02})}}
function roll(c,o,t,d,v){for(let s=0,i=0;s<d;i++,s+=.045+R(-.004,.004)){const k=v*(.25+.75*(s/d)**1.5)*(i%2?1:.85);tone(c,o,t+s,185,.07,{to:120,v:k*.7,a:.001});hiss(c,o,t+s,.075,1800,k*.8)}}
const crash=(c,o,t,v)=>{hiss(c,o,t,2,4000,v);tone(c,o,t,110,.6,{to:50,v:v*1.4});hiss(c,o,t,.18,900,v)};

const SOUNDS={
  /* Christmas trivia */
  // left is the seconds to go, 5 to 1. It climbs and gets louder
  tick(c,o,t,left){const f=left%2?1250:1000,v=.34+.05*(5-left);tone(c,o,t,f*(left==1?1.25:1),.09,{type:'triangle',v,a:.001});tone(c,o,t,f*2.6,.035,{v:v*.5,a:.001});hiss(c,o,t,.03,3000,.2)},
  chime(c,o,t){[783.99,1046.5,1318.51,1567.98].forEach((f,i)=>bell(c,o,t+i*.09,f,.24+(i==3?.06:0),i==3?2:1.3));for(const i of[0,1,2])hiss(c,o,t+.27+i*.11,.14,6500,.1)},
  // one note as each present rises, then the chord as the winner's name lands
  fanfare(c,o,t){[[0,392],[.45,523.25],[.9,659.25],[1.35,783.99],[1.5,783.99],[1.65,783.99]].forEach(([s,f])=>{const d=s<1.3?.42:.16;brass(c,o,t+s,f,d,.12);brass(c,o,t+s,f/2,d,.07)});
    const h=t+1.85;for(const f of[130.81,261.63,392,523.25,659.25,1046.5])brass(c,o,h,f,2.6,.085);
    tone(c,o,h,110,.9,{to:55,v:.38});hiss(c,o,h,1.8,4500,.2);[1046.5,1318.51,1567.98,2093].forEach((f,i)=>bell(c,o,h+.25+i*.12,f,.13,1.8))},
  /* Bingo, Picture Bingo, Who's most likely to */
  ball(c,o,t){pop(c,o,t,330,1.1)},
  bingo(c,o,t){[523.25,659.25,783.99,1046.5].forEach((f,i)=>brass(c,o,t+i*.1,f,i==3?.9:.16,.1));hiss(c,o,t+.3,1.2,5000,.2);cheer(c,o,t+.3,4,.75)},
  photo(c,o,t){hiss(c,o,t,.03,2500,.5);hiss(c,o,t+.09,.04,1800,.4);pop(c,o,t+.2,440,.5)},
  sheet(c,o,t){for(let i=0;i<6;i++)pop(c,o,t+i*.09,330*2**(i/6),.35);bell(c,o,t+.56,1046.5,.2);bell(c,o,t+.56,1567.98,.14);cheer(c,o,t+.55,4,.75)},
  result(c,o,t){[[0,523.25,.3],[.13,783.99,.42]].forEach(([s,f,v])=>{tone(c,o,t+s,f,.35,{v,a:.002});tone(c,o,t+s,f*4,.07,{v:v*.3,a:.001})});bell(c,o,t+.13,1567.98,.09,.9)},
  // quick leaves out the drumroll, for a screen that shows the champion straight away
  champion(c,o,t,quick){const h=quick?t:t+2.7;if(!quick)roll(c,o,t,2.6,.5);crash(c,o,h,.29);for(const f of[261.63,392,523.25,659.25])brass(c,o,h,f,1.6,.06);cheer(c,o,h+.1,4,.7)}};

/* the setting is shared by every tab of this browser, so the caller's screen can change the big screen */
const set={on:true,vol:70},boxes=[];
const read=()=>{try{const s=JSON.parse(localStorage.getItem('night.sound'))||{};set.on=s.on!==false;set.vol=Math.min(100,Math.max(0,+(s.vol??70)||0))}catch{}};read();
export const isOn=()=>set.on;
let ac=null,master=null,bus=null,heard=null,lobby=false,test='',panel=null;
const blocked=()=>!!ac&&ac.state!='running';
function show(){const wait=set.on&&blocked();
  for(const{b,r,screen}of boxes){b.textContent=screen&&wait?'Click for sound':set.on?'Sound on':'Sound off';b.setAttribute('aria-pressed',set.on);r.value=set.vol}
  panel?.classList.toggle('wait',wait);if(master){master.gain.cancelScheduledValues(0);master.gain.setValueAtTime(set.on?(set.vol/70)**2*.72:0,ac.currentTime)}}
const save=()=>{try{localStorage.setItem('night.sound',JSON.stringify(set))}catch{}show()};
// hear the level while you set it, but never in the middle of a game
const sample=()=>{if(ac&&set.on&&lobby)play(test)};
function controls(screen){const b=document.createElement('button'),r=document.createElement('input');b.type='button';Object.assign(r,{type:'range',min:0,max:100,step:5});r.setAttribute('aria-label','Big screen volume');
  b.onclick=()=>{if(screen&&set.on&&blocked())return;set.on=!set.on;save();sample()};r.oninput=()=>{set.vol=+r.value;set.on=true;save()};r.onchange=sample;boxes.push({b,r,screen});return[b,r]}
let later=0;addEventListener('storage',e=>{if(e.key!='night.sound')return;read();show();clearTimeout(later);later=setTimeout(sample,250)});

/* the caller's screen: a box under "Open the big screen" */
export function hostControls(){const s=document.createElement('section'),h=document.createElement('h2'),d=document.createElement('div'),p=document.createElement('p');s.className='paper';h.textContent='Big screen sound';p.className='dim';p.textContent='Works when the big screen is open in this browser. On another computer, use the controls there.';
  const[b,r]=controls(false);d.style.cssText='display:flex;align-items:center;gap:14px';b.style.flex='none';r.style.cssText='flex:1;min-width:0;padding:0;border:0;background:none;accent-color:#c81e3a';d.append(b,r);s.append(h,d,p);document.getElementById('toScreen').after(s);show()}

/* the big screen. name is the sound to test the volume with */
export function start(framed,name){test=name;
  // the audio belongs to screen.html, which stays open between games, so one click lasts all night
  try{const w=framed?top:window;ac=w.nightAudio??=new w.AudioContext();const squash=ac.createDynamicsCompressor();master=ac.createGain();master.gain.value=0;squash.connect(ac.destination);master.connect(squash)}catch{ac=null;return}
  const css=document.createElement('style');css.textContent=`#sound{position:fixed;left:14px;bottom:14px;z-index:10;display:flex;align-items:center;gap:12px;padding:6px 16px 6px 6px;border-radius:14px;background:#1b1420;opacity:0;pointer-events:none;transition:opacity .3s}#sound.wait,#sound.stir,#sound:has(:focus-visible),html:not(.fs) #sound.inlobby{opacity:1;pointer-events:auto}
#sound button{min-height:44px;padding:0 14px;border:0;border-radius:10px;background:none;color:#fff;font:500 16px/1 Rubik,system-ui,sans-serif;cursor:pointer}#sound input{width:130px;min-height:44px;padding:0;border:0;background:none;accent-color:#ffd23f}#sound :focus-visible{outline:3px solid #fff}
#sound.wait{padding:6px}#sound.wait input{display:none}#sound.wait button{background:#ffd23f;color:#1b1420;font-weight:700}`;document.head.append(css);
  panel=document.createElement('div');panel.id='sound';panel.append(...controls(true));document.body.append(panel);
  ac.addEventListener('statechange',show);setTimeout(show,400);if(ac.state=='running')show();
  const wake=()=>{if(blocked())ac.resume().then(()=>{show();sample()}).catch(()=>{})};addEventListener('click',wake,true);addEventListener('keydown',wake,true);
  let idle=0;const stir=()=>{panel.classList.add('stir');clearTimeout(idle);idle=setTimeout(()=>panel.classList.remove('stir'),3000)};addEventListener('pointermove',stir);addEventListener('pointerdown',stir);
  addEventListener('pagehide',()=>{ac.removeEventListener('statechange',show);master.disconnect()})}

function hush(){if(!bus)return;const b=bus;bus=null;b.gain.setTargetAtTime(0,ac.currentTime,.05);setTimeout(()=>b.disconnect(),500)}
// when is in seconds from now. A new sound cuts the last one short, except the countdown ticks
export function play(name,when=0,arg){if(!ac||!set.on||blocked())return;if(name!='tick')hush();if(!bus){bus=ac.createGain();bus.connect(master)}SOUNDS[name](ac,bus,ac.currentTime+.02+when,arg)}
// true when the game has just moved on to key. Not for where it already was when this page opened
export function moved(key,inLobby){lobby=inLobby;panel?.classList.toggle('inlobby',inLobby);if(key===heard)return false;const live=heard!==null;heard=key;if(live&&ac)hush();return live}
