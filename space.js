/* صانعة المدارات، وراسمة السماء، وبانية المجموعة الشمسية، وفريق الإنقاذ: فضاء مرصّع بالنجوم، ومشاهد أكبر وأوضح. */
"use strict";
{
/* شبكة الجاذبية: قمع حول الشمس يبيّن لماذا ينجذب الكوكب إليها */
let made=false;const fz=r=>-.085/Math.max(r,.13),make=()=>{if(made)return;made=true;const o=[],L=(a,b)=>KIT.rod(o,a,b,.0028,4);for(let j=0;j<13;j++){const r=.13+.13*j+.004*j*j;for(let i=0;i<72;i++){const a=i*TAU/72,b=(i+1)*TAU/72;L([r*Math.cos(a),r*Math.sin(a),fz(r)],[r*Math.cos(b),r*Math.sin(b),fz(r)])}}for(let i=0;i<30;i++){const a=i*TAU/30;let p=null;for(let j=0;j<=26;j++){const r=.13+2.05*Math.pow(j/26,1.6),q=[r*Math.cos(a),r*Math.sin(a),fz(r)];if(p)L(p,q);p=q}}store('fGv',o)};
const sky=()=>KIT.world([.3,-.5,.6],4,'#05060f'),grid=(z,a=.5)=>{make();emit('fGv',2,mat([0,0,z]),rgba('#5b8fe0',a))},trail=(T,z,c)=>{const n=T.length;for(let i=1;i<n;i++)G.tube([T[i-1][0],T[i-1][1],z],[T[i][0],T[i][1],z],.007+.006*i/n,c,{flat:1,a:.25+.7*i/n})},vw=(a,b,o,oz=o)=>{if(mode!=='ar'){const s=KIT.side();size=s?a:b;orig=[0,0,s?o:oz]}};
/* ---- صانعة المدارات ---- */
{const old=A15.draw;Object.assign(A15,{fx:A0.fx,size:2.7,pitch:.82,draw(){if(!WD.ready())return old.call(this);sky();const z=SUNP[2],P=stepNow?.part;
 if(P===2){vw(3.25,3.2,.30,.42);const S=[-1.62,.05,.34];G.star(S,.27,'#ffa21c',{gc:'#ff8f1f'});TAPE.forEach(([n,u,t,q],i)=>{const p=[tx(u),0,.34],on=this.u===u,k=1.25;G.ball(p,q*k,t,{B:spinB(.4,now*.4),sun:S});if(n==='زحل')G.rings(p,q*k,basis([.1,-.45,.9]),{sun:S});G.label('p'+i,V.add(p,[0,0,q*k+.10+(i%2?.17:0)]),n,on?'ok':'')});
  const e=[tx(this.u),-.36,.3];G.tube([-1.55,-.36,.3],e,.020,'#ffd23d',{flat:1});for(let x=-1.5;x<e[0]-.03;x+=.075)G.tube([x,-.36,.302],[x,-.335,.322],.0035,'#3a2a10',{flat:1});G.box([-1.55,-.36,.3],[.06,.06,.08],'#d8431f');G.ball(e,.055,'white',{col:'#d8431f'});G.tube(e,[e[0],0,.3],.005,'#ffffff',{flat:1,a:.7});G.label('e',V.add(e,[0,-.1,-.15]),`${this.u<10?this.u.toFixed(1).replace('.0',''):Math.round(this.u)} وحدة فلكية`,'hot');return}
 vw(2.35,2.5,.30,.42);grid(z,.42);G.star(SUNP,.155,'#ffa21c',{gc:'#ff8f1f'});
 if(P!==1){const c=.32,T=[];for(let i=0;i<=90;i++){const t=i/90*TAU;T.push([-c+1.1*Math.cos(t),.86*Math.sin(t)])}for(let i=1;i<T.length;i++)G.tube([...T[i-1],z],[...T[i],z],.007,'#ff9a5c',{flat:1});const t=now*.8;G.ball([-c+1.1*Math.cos(t),.86*Math.sin(t),z],.10,'earth',{B:spinB(.41,now),sun:SUNP});return}
 const b=this.b,p=b?[b.p[0],b.p[1],z]:[R0,0,z];trail(this.tr,z,'#ff9a5c');if(!(b?.off&&Math.hypot(...b.p)<.2)){G.ball(p,.10,'earth',{B:spinB(.41,now),sun:SUNP});if(b&&!b.off)G.label('pl',V.add(p,[0,0,.14]),'الكوكب')}else G.glow([b.p[0],b.p[1],z],.26,'#ffcf7a',.8);
 if(b&&!b.off){const d=Math.hypot(...b.p),g=V.mul([-b.p[0]/d,-b.p[1]/d,0],.24);G.arrow(p,V.add(p,g),.010,'#8fc0ff')}
 const t=this.tip(),run=b&&!b.off;if(!run){if(Math.hypot(...this.v)>.15)G.arrow([R0,0,z],t,.017,'#57d39b');G.ball(t,.055,'white',{col:'#2f9d74'});G.label('t',V.add(t,[0,0,.09]),'اسحبي السهم','ok')}G.label('sn',V.add(SUNP,[0,0,.24]),'الشمس')}});
 A15.steps[1].how='الشبكة الزرقاء تبيّن جاذبية الشمس: تشتد كلما اقتربتِ منها. والسهم الأزرق يبيّن اتجاه شدّها للكوكب.'}
/* ---- فريق الإنقاذ الكوني ---- */
{const old=A18.draw;Object.assign(A18,{fx:A0.fx,size:2.5,draw(){if(!WD.ready())return old.call(this);sky();const P=stepNow?.part;
 if(P===2||P===3){vw(2.65,2.6,.36,.5);old.call(this);(DP.map((_,i)=>this.at(i))).forEach((p,i)=>{const on=P===2?this.y>=LYR[i]:this.sel.includes(i);G.ball(p,on?.042:.032,'white',{col:on?'#ffd98a':'#ffffff',flat:1});G.glow(p,on?.24:.14,on?'#ffc93d':'#9fc0ff',.85)});if(P===2){const e=[-1.22,0,.5],r=this.y*.0195;if(r>.1&&this.y<130)G.glow([e[0]+r,0,e[2]],.16,'#ffd98a',.7)}return}
 vw(2.35,2.5,.30,.42);const z=.36,g=this.safe,b=this.b,p=b?[...b.p,z]:[R0,0,z];grid(z,.36);G.ring([0,0,z],.65,.70,'#57d39b',{a:g?.20:.12});for(const r of[.3,1])G.ring([0,0,z],r,.012,'#57d39b',{a:.95});G.star([0,0,z],.145,'#ffa21c',{gc:'#ff8f1f'});
 if(!this.end&&b){const T=[[b.p[0],b.p[1]],...this.path];for(let i=1;i<T.length;i++)if(i%2)G.tube([...T[i-1],z],[...T[i],z],.008,g?'#7ff0bb':'#ff8a5c',{flat:1})}
 if(!(this.end&&Math.hypot(p[0],p[1])<1)){G.ball(p,.095,this.w?'neptune':'earth',{B:spinB(.41,now),sun:[0,0,z]})}else G.glow([.1,0,z],.32,'#ffcf7a',.9);
 if(b&&!this.end){G.arrow(p,V.add(p,[b.v[0]*.34,b.v[1]*.34,0]),.016,g?'#57d39b':'#ffc93d');G.label('b',V.add(p,[0,0,.16]),g?'آمن':this.w?'يهرب!':'يسقط!',g?'ok':'hot')}G.label('zn',[0,-1.04,z],'المنطقة الآمنة','ok')}})}
/* ---- بانية المجموعة الشمسية ---- */
{const old=A17.draw,SX0=-1.72,oSl=A17.slot,RX=i=>.60+.365*i,KS=[1.9,1.7,1.75,1.8,1.3,1.12,1.45,1.5];
Object.assign(A17,{slot:i=>{if(!WD.P)return oSl(i);const x=RX(i),a=Math.asin(.27/x)*(i%2?-1:1);return[SX0+x*Math.cos(a),.1+x*Math.sin(a),.32]},fx:A0.fx,size:3.2,pitch:.95,draw(){if(act!==A17||!WD.ready())return old.call(this);sky();const P=stepNow?.part;
 if(this.f>=0&&P===2){vw(2.1,2.1,.62,.74);return old.call(this)}
 const m=this.m*this.m*(3-2*this.m),line=this.m<.02,s=KIT.side();vw(line?3.45:2.95,line?3.25:2.95,line?.22:.24,line?.36:.38);if(mode!=='ar')orig=[line?-.02:0,line?-.16:0,orig[2]];
 const S=V.mix([-1.72,.1,.32],[0,0,.32],m);G.star(S,.36-.19*this.m,'#ffa21c',{gc:'#ff8f1f'});
 if(line){for(let i=0;i<8;i++){const q=this.slot(i),h=!this.on[i]&&this.p[1]>-.42&&this.nr(this.p[0])===i&&this.n<8,b=this.bad===i&&this.badT>0,x=RX(i),w=Math.min(1.1,.62/x);let o=null;for(let j=-7;j<=7;j++){const a=j/7*w,v=[-1.72+x*Math.cos(a),.1+x*Math.sin(a),.32];if(o)G.tube(o,v,.0035,h?'#ffc93d':'#8fa9d8',{flat:1,a:.25+.6*(1-Math.abs(j)/8)});o=v}
   if(!this.on[i]){G.ring(q,h?.18:.145,.016,b?'#ff3b1f':h?'#ffc93d':'#dfe8ff',{dash:h||b?0:14});G.label('s'+i,V.add(q,[0,-.05,0]),String(i+1),h?'hot':'')}else G.label('s'+i,V.add(q,[0,0,i%2?-SOL[i][2]*KS[i]*(i===5?1.25:1)-.20:SOL[i][2]*KS[i]+.07]),SOL[i][0],'ok')}
  G.points('belt',[-1.72,.1,.32],(RX(3)+RX(4))/2,ID,.011,.35)}
 else{for(let i=0;i<8;i++)G.ring([0,0,.32],this.rad(i),.006,'#9fb8ea',{a:.7*this.m});if(this.m>.5)G.points('belt',[0,0,.32],(this.rad(3)+this.rad(4))/2,spinB(0,this.t*.12),.02,(this.m-.5)*2)}
 for(let i=0;i<8;i++)if(this.on[i]||P!==1){const p=this.pos(i),k=KS[i]+(.86-KS[i])*this.m;this.planet(i,p,k,S);if(this.m>.9)G.label('n'+i,V.add(p,[0,0,SOL[i][2]*.8+.07]),SOL[i][0],this.see[i]?'ok':'')}
 if(P===1&&this.n<8){const c=this.cur(),p=V.add(this.p,[0,0,.02*Math.sin(this.t*3)]),k=KS[c]*1.12;G.glow(p,SOL[c][2]*k*1.9,'#ffc93d',.35);this.planet(c,p,k);G.label('cur',V.add(p,[0,0,SOL[c][2]*k+.13]),'اسحبي '+SOL[c][0],'hot')}}})}
/* ---- راسمة السماء ---- */
{const old=A16.draw,oA=A16.at,oT=A16.tick,Q=[0,-.1,.80],UP=[0,-1,0],up=()=>WD.P&&mode!=='ar';
Object.assign(A16,{fx:A0.fx,size:2.5,orig:[0,0,.62],pitch:1.5,yaw:0,
 at(c,i,d=0){if(!up())return oA.call(this,c,i,d);const q=CON[c].s[i];return V.add(Q,[q[0]*1.35,d,q[1]*1.35])},
 leave(){VW.to=null;pitch=1.5;yaw=0},
 tick(dt){if(!up())return oT.call(this,dt);vwt(dt);const P=stepNow?.part;if(P!==2){pitch=clamp(pitch,1.42,1.54);yaw=clamp(yaw,-.3,.3);return}if(!pose)return;const e=V.norm(V.sub(eye(),Q)),a=Math.acos(clamp(V.dot(e,UP),-1,1))/D2R;this.w=a;if(a<24)flow.goal(0);if(a>44)flow.goal(1);const t=a<24?'المغرفة واضحة':a>44?'تفرّق الشكل!':'الشكل يتغير';if(t!==this.lt){this.lt=t;win(null)}},
 draw(){if(!WD.ready())return old.call(this);const P=stepNow?.part,s=KIT.side(),AR=mode==='ar';if(AR){KIT.world([.3,-.5,.6],4,'#05060f');return old.call(this)}
  const p2=P===2,W=KIT.world([-.4,-.5,.7],p2?4:1,p2?'#05060f':'#0b0e1c'),c=p2||P!==1?0:this.c,C=CON[c],n=p2||P!==1?C.s.length:this.k,T=C.s.map((_,i)=>this.at(c,i,p2?this.dep(i):0));const sd=clamp((this.w-18)/40,0,1);size=p2?(s?2.9:2.7)+.75*sd:s?2.45:2.3;orig=p2?[0,.15-.75*sd,s?.80:.92]:[0,0,s?.62:.76];
  if(!p2){W.girl([-.52,-.10,0],.62,2.7,['#2a6a86','#f0dfc8']);W.girl([-.30,.02,0],.50,3.0,['#c2577d','#fbeee0']);W.palm(1.15,.55,.9,1);const f=[.42,.05,0];for(let i=0;i<4;i++){const a=i*.8;G.tube([f[0]-.07*Math.cos(a),f[1]-.07*Math.sin(a),.012],[f[0]+.07*Math.cos(a),f[1]+.07*Math.sin(a),.026],.012,'#4a2f1c')}for(let i=0;i<4;i++)G.glow([f[0]+.018*Math.sin(now*5+i*2),f[1],.05+.035*i],.075-.012*i,i<2?'#ff9a3c':'#ffd98a',.8);G.glow([f[0],f[1]-.02,.03],.34,'#ff8a3c',.28)}
  T.forEach((p,i)=>{const nx=P===1&&i===this.k,k=nx?1+.35*Math.sin(now*6):1,lit=i<n;G.ball(p,.020*k,'white',{col:nx?'#ffd98a':'#ffffff',flat:1});G.glow(p,(nx?.17:lit?.12:.09)*k,nx?'#ffc93d':'#b9d2ff',.9);if(nx)G.label('nx',V.add(p,[0,0,.09]),this.k?'التالي':'ابدئي من هنا','hot')});
  for(let i=1;i<n;i++)G.tube(T[i-1],T[i],.0055,'#9fc8ff',{flat:1,a:.85});if(C.c!==undefined&&n===C.s.length)G.tube(T[n-1],T[C.c],.0055,'#9fc8ff',{flat:1,a:.85});
  if(P===1&&this.got[c]&&this.k===C.s.length)G.label('nm',[0,-.1,.40],C.n,'ok');
  if(p2){const E=[0,-1.65,.80];if(this.w>30){G.ball(E,.10,'earth',{B:spinB(.41,now*.3),dir:[.4,-.6,.6]});G.label('E',V.add(E,[0,0,.15]),'الأرض')}if(this.w>38)T.forEach((p,i)=>{G.tube(E,p,.0028,'#ffb04a',{flat:1,a:.6});if(i===0||i===5||i===6)G.label('d'+i,V.add(p,[0,0,.07]),`${i===5?'نحو 80':LYR[i]} سنة ضوئية`)});G.label('v',[0,-.1,s?.30:.36],this.w<24?'من الأرض: المغرفة واضحة':this.w>44?'من الجانب: تفرّق الشكل!':'الشكل يتغير',this.w>44?'hot':'ok')}}});
 const i2=A16.steps[2].init;A16.steps[2].init=()=>{i2();if(up()||WD.ready()&&mode!=='ar'){vwb([1.5,0],[1.36,1.25]);pitch=1.5;yaw=0}}}
}
