/* الصوت: كل المؤثرات مولّدة داخل المتصفح بلا ملفات. الأصوات للتوضيح، فالفضاء الحقيقي بلا صوت. */
"use strict";
const snd={on:true,ctx:null,out:null,log:[],
 start(){if(!this.on||navigator.userActivation&&!navigator.userActivation.hasBeenActive)return null;try{if(!audio)audio=new (window.AudioContext||window.webkitAudioContext)();if(this.ctx!==audio){this.ctx=audio;const c=audio.createDynamicsCompressor(),g=audio.createGain();g.gain.value=2.7;g.connect(c);c.connect(audio.destination);this.out=g;this.bed=this.vo=null}if(audio.state!=='running'&&audio.resume)audio.resume().catch(()=>{});return audio}catch{return null}},
 route(node,pan){const c=this.ctx;if(pan&&c.createStereoPanner){const p=c.createStereoPanner();p.pan.value=pan;node.connect(p);p.connect(this.out)}else node.connect(this.out)},
 tone(f,d=.2,o={}){const c=this.start();if(!c)return;const t=c.currentTime+(o.t||0),s=c.createOscillator(),g=c.createGain(),v=o.g??.2;s.type=o.type||'sine';s.frequency.setValueAtTime(f,t);if(o.to)s.frequency.exponentialRampToValueAtTime(o.to,t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+(o.a||.012));g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(g);this.route(g,o.pan);s.start(t);s.stop(t+d+.03)},
 buf(){const c=this.ctx;if(this.nb?.sampleRate===c.sampleRate)return this.nb;const b=c.createBuffer(1,c.sampleRate*2,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return this.nb=b},
 noise(d=.4,o={}){const c=this.start();if(!c)return;const t=c.currentTime+(o.t||0),s=c.createBufferSource(),q=c.createBiquadFilter(),g=c.createGain();s.buffer=this.buf();s.loop=true;q.type=o.type||'bandpass';q.Q.value=o.q??.8;q.frequency.setValueAtTime(o.f||800,t);if(o.to)q.frequency.exponentialRampToValueAtTime(o.to,t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(o.g??.25,t+(o.a||.02));g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(q);q.connect(g);this.route(g);s.start(t,Math.random());s.stop(t+d+.03)},
 /* نغمة مستمرة تتبع الشريط أو السحب، وتخفت وحدها عند التوقف */
 hum(f,v=.07,type='triangle'){const c=this.start();if(!c)return;const t=c.currentTime;if(!this.vo){const s=c.createOscillator(),g=c.createGain();g.gain.value=0;s.connect(g);g.connect(this.out);s.frequency.value=f;s.start();this.vo={s,g}}const{s,g}=this.vo;s.type=type;s.frequency.setTargetAtTime(f,t,.03);g.gain.cancelScheduledValues(t);g.gain.setTargetAtTime(v,t,.03);g.gain.setTargetAtTime(0,t+.16,.09);this.last='hum'},
 /* خلفية هادئة: همس فضاء أو بحر */
 bg(kind){if(this.bed&&this.bed.kind===kind)return;if(this.bed){const b=this.bed,t=this.ctx.currentTime;b.g.gain.cancelScheduledValues(t);b.g.gain.setTargetAtTime(0,t,.3);b.n.forEach(x=>x.stop(t+1.6));this.bed=null}if(!kind)return;const c=this.start();if(!c)return;const g=c.createGain(),n=[],t=c.currentTime;g.gain.value=0;g.connect(this.out);
  const lfo=(rate,depth,param)=>{const l=c.createOscillator(),k=c.createGain();l.frequency.value=rate;k.gain.value=depth;l.connect(k);k.connect(param);l.start();n.push(l)};
  if(kind==='sea'){const s=c.createBufferSource(),q=c.createBiquadFilter(),m=c.createGain();s.buffer=this.buf();s.loop=true;q.type='lowpass';q.frequency.value=700;m.gain.value=.55;s.connect(q);q.connect(m);m.connect(g);s.start();n.push(s);lfo(.13,.4,m.gain);g.gain.setTargetAtTime(.09,t,.8)}
  else{for(const[f,v]of[[196,.5],[294,.32],[392.6,.22],[587,.1]]){const s=c.createOscillator(),m=c.createGain();s.type='sine';s.frequency.value=f;m.gain.value=v;s.connect(m);m.connect(g);s.start();n.push(s);lfo(.05+f/9000,v*.6,m.gain)}g.gain.setTargetAtTime(.028,t,1.2)}
  this.bed={kind,g,n}},
 play(k,x=0,pan=0){if(!this.on)return;if(!SFX[k])return;this.log.push(k);if(this.log.length>400)this.log.shift();SFX[k](x,pan)}};
const N=[523.25,587.33,659.25,783.99,880,1046.5,1174.66,1318.5,1567.98,1760],T=(f,d,o)=>snd.tone(f,d,o),Z=(d,o)=>snd.noise(d,o);
const SFX={
 tap(){T(620,.08,{g:.14,type:'triangle',to:480})},
 open(){Z(.55,{f:300,to:2200,g:.12,a:.2});T(392,.5,{g:.07,to:784,a:.15})},
 ping(){T(1318,.16,{g:.12});T(1976,.22,{g:.07,t:.06})},
 goal(i){const n=N[(i*2)%8];T(n,.28,{g:.16,type:'triangle'});T(n*1.5,.4,{g:.12,t:.09})},
 all(){[0,2,3,5].forEach((n,i)=>T(N[n],.45,{g:.15,t:.1+i*.085,type:'triangle'}))},
 win(){[0,2,3,5,7].forEach((n,i)=>T(N[n],.5,{g:.16,t:i*.1,type:'triangle'}));[0,2,3].forEach(n=>T(N[n],1.3,{g:.09,t:.55}));for(let i=0;i<7;i++)T(2000+i*260,.16,{g:.035,t:.6+i*.07})},
 part(){T(N[0],.25,{g:.15,type:'triangle'});T(N[2],.45,{g:.14,t:.16,type:'triangle'})},
 again(){T(440,.22,{g:.13,type:'triangle'});T(392,.42,{g:.12,t:.17,type:'triangle'})},
 no(){T(247,.13,{g:.13,type:'triangle'});T(220,.2,{g:.13,t:.12,type:'triangle'})},
 place(i){Z(.06,{f:1800,g:.2,a:.004});T(N[i%10],.35,{g:.16,type:'triangle',t:.03})},
 star(i){T(N[i%10],.6,{g:.14});T(N[i%10]*2,.4,{g:.05,t:.02})},
 beep(x){T(x?1175:784,x?.6:.16,{g:.17,type:'square',a:.005})},
 whoosh(){Z(.7,{f:350,to:2600,g:.55,a:.18})},
 fall(){T(900,.9,{to:150,g:.15});Z(.7,{f:420,to:160,g:.5,t:.8,type:'lowpass',a:.01})},
 away(){T(300,1.1,{to:1900,g:.13,a:.05});Z(1,{f:500,to:4500,g:.12,a:.3})},
 boom(){Z(1.8,{f:1500,to:160,g:.75,type:'lowpass',a:.01});T(190,1.1,{to:50,g:.4});for(let i=0;i<8;i++)T(900+i*330,.2,{g:.03,t:.3+i*.09})},
 meteor(){T(2100,.62,{to:420,g:.11,a:.05});Z(.62,{f:3000,to:700,g:.12,a:.1})},
 hit(s){Z(.45,{f:1100,to:180,g:.65,type:'lowpass',a:.004});T(230-s*500,.3,{to:70,g:.4,a:.004})},
 lava(){Z(3.8,{f:260,to:520,g:.45,type:'lowpass',a:.8});for(let i=0;i<13;i++)T(170+Math.random()*190,.12,{to:360+Math.random()*160,g:.12,t:.4+i*.26})},
 cool(){Z(1.1,{f:5200,to:2400,g:.1,type:'highpass',a:.05})},
 send(){T(700,.1,{g:.14});T(1050,.1,{g:.14,t:.1});T(1400,.22,{g:.14,t:.2})},
 year(){T(1500,.07,{g:.16,type:'square',a:.004})},
 got(){T(1400,.1,{g:.14});T(1050,.1,{g:.12,t:.1});T(1400,.3,{g:.15,t:.2})},
 off(){T(520,.9,{to:90,g:.17,type:'triangle'})},
 wind(){Z(3.2,{f:500,to:1100,g:.45,q:1.6,a:.7});Z(2.4,{f:1500,to:600,g:.16,q:4,t:.4,a:.6})},
 land(){Z(.35,{f:700,to:180,g:.5,type:'lowpass',a:.005});T(659,.2,{g:.1,t:.22});T(988,.35,{g:.1,t:.32})},
 gas(){for(let i=0;i<7;i++)T(260+i*34,.14,{to:480+i*50,g:.12,t:i*.1});Z(1,{f:900,to:300,g:.14,a:.2})},
 thrust(x){Z(.4,{f:x?500:1500,to:x?1700:420,g:.8,a:.02})},
 alarm(){T(740,.14,{g:.12,type:'square'});T(590,.14,{g:.12,type:'square',t:.18});T(740,.14,{g:.12,type:'square',t:.36})},
 shade(){T(294,1.2,{g:.15,a:.2});T(349,1.2,{g:.12,a:.25});T(440,1.3,{g:.1,a:.3})},
 gavel(){for(const t of[0,.24]){Z(.09,{f:900,g:.7,q:2,t,a:.003});T(260,.13,{to:140,g:.45,t,a:.003})}},
 robot(){for(let i=0;i<6;i++)T(380+Math.random()*760,.075,{g:.075,type:'square',t:i*.085})},
 robotOk(){T(660,.1,{g:.09,type:'square'});T(990,.2,{g:.09,type:'square',t:.11})},
 robotSad(){T(520,.18,{to:380,g:.09,type:'square'});T(380,.3,{to:240,g:.09,type:'square',t:.19})},
 band(b){const f=WF[b];T(f,.7,{g:f<260?.3:f>1200?.08:.17,type:f<260?'triangle':'sine',a:.03})},
 block(){Z(.16,{f:420,g:.6,type:'lowpass',a:.004});T(200,.2,{to:120,g:.35})},
 magnet(){Z(.05,{f:3000,g:.35,a:.002});T(1900,.25,{g:.1,a:.003});T(2850,.2,{g:.06,a:.003})},
 clunk(){Z(.07,{f:1300,g:.45,q:2,a:.003});T(330,.16,{to:220,g:.28,type:'triangle'})},
 near(x,p){T(880,.13,{g:.12,pan:p});T(1175,.2,{g:.12,t:.13,pan:p})}};
const WF=[165,220,294,440,740,1245,2093];
/* نغمة الشريط لكل نشاط: النغمة تحمل معنى، كلما زادت القيمة ارتفعت */
const SON={8:A=>200*Math.pow(5,(A.T-3000)/12000),22:A=>880*Math.pow(2,-A.err()*4.5),24:(A,f)=>stepNow?.part===1?190*Math.pow(.358/CP(A.t).r,1.1)*4+120:240+f*120,21:()=>0,0:()=>0};
{const hook=(A,m,snap,after)=>{const o=A[m];if(!o)throw Error('sound '+A.id+' '+m);A[m]=function(...x){const s=snap&&snap(this,...x),r=o.apply(this,x);try{after(this,s,...x)}catch(e){console.error(e)}return r}},P=(k,x)=>snd.play(k,x);
 const own=[A16,A17,A20,A21,A22,A23,PRE,POST];
 for(const a of[A0,...SEQ])if(a.scan&&!own.includes(a))hook(a,'scan',null,()=>P('ping'));
 hook(A0,'tick',s=>[s.cd>0?Math.ceil(s.cd-.6):0,s.fuel],(s,[c,f])=>{const n=s.cd>0?Math.ceil(s.cd-.6):0;if(n!==c&&s.cd>0)P('beep',n<=0);else if(s.fuel>f)snd.hum(180+s.fuel*560,.09)});
 hook(A3,'show',s=>s.was3,(s)=>{const n=s.state();if(n&&n!==s.was3)P('shade');s.was3=n});
 hook(A9,'set',s=>Math.min(4,Math.floor(s.u*5)),(s,i)=>{const n=Math.min(4,Math.floor(s.u*5));if(n!==i&&n>i)P(n===3&&s.s?'boom':n===4&&s.s===2?'off':'star',n)});
 hook(A11,'send',s=>s.m,(s,m,k)=>{if(!m&&s.m)P(k==='off'?'off':'send')});
 hook(A11,'tick',s=>[s.m,Math.floor(s.y)],(s,[m,y])=>{if(m&&!s.m)P(m==='off'?'shade':'got');else if(s.m&&Math.floor(s.y)>y)P('year')});
 hook(A12,'test',null,s=>P(s.storm>0?'wind':'no'));
 hook(A15,'go',null,()=>P('whoosh'));hook(A15,'stop',null,(s,_,t,g)=>{if(g===1)P('fall');else if(g===2)P('away')});
 hook(A16,'scan',s=>s.k,(s,k)=>{if(s.k!==k)P('star',s.k-1)});
 hook(A17,'put',s=>s.n,(s,n)=>P(s.n>n?'place':'no',s.n-1));hook(A17,'scan',null,()=>P('whoosh'));
 hook(A17,'tick',s=>s.ft,(s,o)=>{if(s.f>=0&&o<1.7&&s.ft>=1.7)P(SOL[s.f][4]?'land':'gas')});
 hook(A18,'begin',null,()=>P('alarm'));hook(A18,'push',s=>!!s.b&&!s.end,(s,ok,k)=>ok&&P('thrust',k>0));
 hook(A18,'tick',s=>s.end,(s,e)=>{if(!e&&s.end)P(Math.hypot(...s.b.p)<1?'fall':'away')});
 hook(A20,'ask',null,s=>{P('robot');snd.later(()=>{if(act===s&&s.st==='ask'&&snd.on&&arVoice())speak(s.c.t,.55)},650)});
 hook(A20,'judge',null,s=>P(s.st==='proof'?'robotOk':'no'));
 hook(A20,'scan',s=>s.st,(s,b)=>{if(b==='proof'&&s.st!=='end')P(s.st==='proof'?'no':'robotSad')});hook(A20,'end',null,()=>P('robotOk'));
 hook(A21,'set',s=>s.b,(s,b)=>{if(s.b!==b)P('band',s.b)});hook(A21,'shoot',null,(s,_,b)=>P('band',b));
 hook(A21,'tick',s=>s.ry?s.ry.t:1,(s,t)=>{if(s.ry&&t<1&&s.ry.t>=1)P(s.ry.b===0||s.ry.b===3?'got':'block')});
 hook(A22,'put',null,s=>P(s.fit?'clunk':'no'));
 hook(A23,'scan',null,()=>P('ping'));hook(A23,'hit',s=>s.rock,(s,r)=>{if(!r&&s.rock)P('meteor')});
 hook(A23,'tick',s=>[s.rock,s.lava],(s,[r,l])=>{if(r&&!s.rock)P('hit',r.s);if(!l&&s.lava)P('lava');if(l&&l<1&&s.lava>=1)P('cool')});
 hook(A24,'mag',s=>s.near1,(s,b)=>{if(s.near1>=0&&s.near1!==b)P('magnet')});
 for(const q of[PRE,POST])hook(q,'choose',s=>s.st,(s,o)=>{if(o==='ask')P('whoosh')});
 hook(PRE,'go',null,s=>P('star',s.n));hook(POST,'fix',null,s=>P(right(s.v,s.i)?'goal':'again',1));
}
snd.later=(f,ms)=>setTimeout(f,ms);
/* قراءة الشاشة الحالية بصوت الجهاز العربي */
const readSheet=()=>{const out=[];sheet.querySelectorAll('h1,h2,p,.box,.tag,.opts button,.pics button,.map span').forEach(e=>{if(e.closest('[hidden]')||e.parentElement.closest('.box'))return;const t=e.textContent.trim();if(t)out.push(/[.؟!:»]$/.test(t)?t:t+'.')});return out.join(' ')};
const icon=p=>`<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="display:block;margin:auto">${p}</svg>`;
{const b=$('mute'),r=$('read'),SP='<path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/>';try{snd.on=localStorage.getItem('space-snd')!=='0'}catch{}
 const paint=()=>{b.innerHTML=icon(SP+(snd.on?'<path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a9 9 0 0 1 0 12"/>':'<path d="M17 9l5 6M22 9l-5 6"/>'));b.setAttribute('aria-label',snd.on?'كتم الصوت':'تشغيل الصوت');b.setAttribute('aria-pressed',!snd.on)};paint();
 b.onclick=()=>{if(snd.on){hush();window.tutorHide?.();snd.bg(null);snd.on=false;if(audio)audio.suspend?.()}else{snd.on=true;snd.start();SFX.goal(1)}try{localStorage.setItem('space-snd',snd.on?'1':'0')}catch{}paint()};
 r.innerHTML=icon('<path d="M4 5h9M4 10h7M4 15h5" /><path d="M13 14v3h2l3 2.5v-8L15 14z" fill="currentColor"/><path d="M20.5 13.5a3.5 3.5 0 0 1 0 4"/>');
 r.onclick=()=>{try{if(speechSynthesis.speaking){hush();return}}catch{}speak(readSheet())};
 const v=()=>{r.hidden=!arVoice()};v();try{speechSynthesis.addEventListener('voiceschanged',v)}catch{}}
addEventListener('pointerdown',()=>snd.start(),true);
/* الآيفون لا ينطق إلا إذا بدأ أول كلام بلمسة، فنفتح القناة بعبارة صامتة */
addEventListener('click',()=>{try{const u=new SpeechSynthesisUtterance(' ');u.volume=0;u.lang='ar-SA';speechSynthesis.speak(u)}catch{}},{once:true,capture:true});
/* زر: نقرة خفيفة. الأزرار التي لها صوت خاص لا تنقر */
const QUIET=new Set(['mute','read','say','fu','mt','lv','r0','r1','r2','r3','m1','m2','m3','up','br','g0','g1','pt','ok']);
document.addEventListener('click',e=>{const b=e.target.closest?.('button');if(b&&!b.disabled&&!(QUIET.has(b.id)&&!(b.id[0]==='g'&&act===A10)&&!(b.id==='ok'&&stepNow?.k!=='explore')))snd.play('tap')},true);
addEventListener('visibilitychange',()=>{if(document.hidden){hush();audio?.suspend?.()}else if(snd.on)audio?.resume?.()});
{let el=null,old=0,wait=0;setInterval(()=>{if(!snd.on||document.hidden||!snd.ctx)return;
  let talk=false;try{talk=speechSynthesis.speaking}catch{}
  snd.bg(mode==='hub'||!stepNow||talk?null:act===A4?'sea':[A20,PRE,POST].includes(act)||act===A0&&act.t>=0&&act.t<5?null:'space');
  const i=stepNow?.k==='explore'?sheet.querySelector('input[type=range]'):null;if(i!==el){el=i;old=i?+i.value:0}
  else if(i&&+i.value!==old){old=+i.value;const f=(old-i.min)/(i.max-i.min||1),h=SON[act.id]?SON[act.id](act,f):220*Math.pow(2.6,f);if(h)snd.hum(clamp(h,120,1500))}
  /* نبضة من جهة الجسم الخارج عن الشاشة: يمين أو يسار */
  const d=$('dir');if(d.hidden)wait=6;else if(++wait>=26){wait=0;snd.play('near',0,d.classList.contains('r')?.9:d.classList.contains('l')?-.9:0)}
 },60)}
