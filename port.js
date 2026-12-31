/* سجل الميناء بشكل واقعي: ميناء وقت الغروب يعلو ماؤه ويهبط، وفوقه رسم للأرض والقمر والشمس يبيّن السبب. */
"use strict";
{
const K=KIT.make(`
/* F: مستوى الماء، سعة المد، عشوائي، هل نحن فوق البطاقة */
const vec3 SD=vec3(-.72,.62,.30);
float bed(vec2 p){return -.44+.60*smoothstep(-.1,1.25,p.x*.62-p.y*.95-.62)+.03*sin(p.x*3.+p.y*2.);}
vec3 sky(vec3 d){float z=max(d.z,0.),s=max(dot(normalize(d+1e-4),normalize(vec3(-.72,.62,.06))),0.);vec3 c=mix(vec3(.95,.42,.20),vec3(.46,.24,.33),smoothstep(0.,.13,z));c=mix(c,vec3(.085,.115,.27),smoothstep(.08,.36,z));c=mix(c,vec3(.012,.022,.075),smoothstep(.3,.9,z));return c*.62+vec3(1.,.5,.18)*(pow(s,7.)*.42+pow(s,90.)*.8);}
vec3 lampL(vec3 p){vec3 o=vec3(0.);o+=vec3(1.,.62,.26)*(1./(1.+18.*dot(p-vec3(-.36,-.38,.50),p-vec3(-.36,-.38,.50)))+1./(1.+18.*dot(p-vec3(.10,.42,.60),p-vec3(.10,.42,.60)))+1./(1.+18.*dot(p-vec3(.82,.42,.60),p-vec3(.82,.42,.60))));return o;}
void main(){vec3 N=normalize(vn),V=normalize(E-w);
 if(k==17){vec3 d=normalize(l);vec3 c=sky(d);float an=atan(d.y,d.x);vec2 q=vec2(an*2.6,d.z*4.);float n=fbm(vec2(an*2.2-T*.004,d.z*9.)),n2=fbm(vec2(an*2.2-T*.004+.05,d.z*9.+.25));float a=smoothstep(.50,.72,n)*smoothstep(.0,.05,d.z)*(1.-smoothstep(.22,.42,d.z));c=mix(c,mix(vec3(.16,.09,.16),vec3(1.,.46,.26),clamp(.5+(n-n2)*4.,0.,1.)),a*.75);c+=vec3(.9,.93,1.)*star(q,9.,.70,.07)*smoothstep(.12,.4,d.z)*(.6+.4*sin(T*2.+floor(an*20.)));
  float hl=.004+.020*fbm(vec2(an*5.,1.))+.010*ns(vec2(an*17.,4.));if(d.z<hl)c=mix(vec3(.07,.05,.09),vec3(.45,.20,.16),.3);gl_FragColor=vec4(tone(c*1.2),1.);return;}
 if(k==18){vec2 p=w.xy;float r=length(p);if(F.w>.5&&r>1.24)discard;float dist=length(E-w);float bd=r<3.2?bed(p):-.44;float dp=w.z-bd;float t=T;
  vec2 q=p*3.4;float e=.02;vec2 fl=vec2(t*.22,-t*.16);float h0=fbm(q+fl)+.5*fbm(q*2.3-fl*1.5);float hx=fbm(q+fl+vec2(e*3.,0.))+.5*fbm(q*2.3-fl*1.5+vec2(e*7.,0.)),hy=fbm(q+fl+vec2(0.,e*3.))+.5*fbm(q*2.3-fl*1.5+vec2(0.,e*7.));float far=smoothstep(1.5,9.,dist);vec3 n=normalize(vec3((h0-hx)*3.2,(h0-hy)*3.2,1.)*vec3(mix(1.,.45,far),mix(1.,.45,far),1.));
  float nv=max(dot(n,V),0.),fr=.03+.97*pow(1.-nv,4.2);vec3 R=reflect(-V,n);R.z=abs(R.z);vec3 rf=sky(R);float s=max(dot(R,normalize(vec3(-.72,.62,.10))),0.);rf+=vec3(1.6,.75,.28)*pow(s,120.)*1.4;vec3 L1=lampL(vec3(p+R.xy*.35,.35));rf+=L1*.55*(.4+.6*fr);
  float dd=clamp(dp*3.2,0.,1.);vec3 bc=mix(vec3(.10,.19,.19),vec3(.012,.040,.068),dd);vec3 c=mix(bc,rf,fr*.92);float fo=(1.-smoothstep(.0,.035,dp+.018*(h0-.75)))*step(0.,dp)*step(r,2.6);float wq=smoothstep(.42,.36,p.y)*step(-1.4,p.x);fo+=.55*smoothstep(.022,.0,abs(p.y-.338))*step(abs(p.x),1.75)*smoothstep(.45,.75,ns(vec2(p.x*22.,t)));c=mix(c,vec3(.72,.68,.68),clamp(fo,0.,1.)*.7);
  c=mix(c,sky(vec3(normalize(p-E.xy),.012))*.85,1.-exp(-max(dist-5.,0.)*.055));float a=clamp(.38+dd*.62+fr*.5+fo*.5,0.,1.);c=tone(c*1.15);gl_FragColor=vec4(c*a,a);return;}
 if(k==19){float u=(l.x+1.)*.5;float a=exp(-l.y*l.y*7./(.08+u*u))*pow(1.-u,1.3)*col.a;gl_FragColor=vec4(vec3(1.,.90,.66)*a,a*.15);return;}
 if(k==22){/* نافذة الفضاء */vec2 q=l.xy*S;vec2 e=abs(q)-S+.16;float r=length(max(e,0.))-.16;if(r>0.)discard;vec3 c=mix(vec3(.004,.007,.020),vec3(.020,.018,.055),fbm(q*3.+4.))+vec3(.85,.9,1.)*(star(q+9.,15.,.72,.10)*.8+star(q+3.,31.,.80,.13)*.4);c=mix(c,vec3(.75,.55,.30),smoothstep(-.012,-.006,r));gl_FragColor=vec4(tone(c*1.2),1.);return;}
 if(k==21){float a=pow(max(1.-length(l.xy),0.),1.3)*col.a;gl_FragColor=vec4(0.,0.,0.,a);return;}
 vec3 c=pow(col.rgb,vec3(2.2));float ro=col.a,me=S.x;float K=S.y;vec3 em=vec3(0.);float wet=1.-smoothstep(F.y-.01,F.y+.035,w.z);float under=1.-smoothstep(F.x-.004,F.x+.004,w.z);
 if(K>.5&&K<1.5){/* حجر الرصيف */vec2 g=abs(N.y)>.6?vec2(w.x*7.5,w.z*13.):abs(N.x)>.6?vec2(w.y*7.5,w.z*13.):w.xy*vec2(5.5,5.5);g.x+=.5*mod(floor(g.y),2.);vec2 f=fract(g);float ln=min(smoothstep(.0,.07,f.x)*smoothstep(1.,.93,f.x),smoothstep(.0,.10,f.y)*smoothstep(1.,.90,f.y));c*=(.62+.62*h1(floor(g)))*(.7+.55*fbm(g*2.3))*mix(.42,1.,ln);if(N.z<.5){vec3 al=mix(vec3(.030,.042,.020),vec3(.055,.050,.032),ns(w.xz*30.));c=mix(c,al,wet*(.55+.4*fbm(w.xz*14.)));ro=mix(ro,.32,wet);}}
 else if(K>1.5&&K<2.5){/* ألواح خشب */float a=S.x>.5?w.x*30.:w.z*34.+l.x*.0;if(N.z>.75)a=l.y*9.;float f=fract(a);c*=(.66+.5*h1(vec2(floor(a),3.)))*(.72+.5*fbm(vec2(l.x*5.,a*.7)))*mix(.45,1.,smoothstep(0.,.10,f)*smoothstep(1.,.9,f));me=0.;}
 else if(K>2.5&&K<3.5){/* بيوت: نوافذ مضيئة */vec2 g=abs(N.y)>.6?vec2(l.x*2.5,l.z*2.):vec2(l.y*2.5,l.z*2.);if(N.z<.5){vec2 i=floor(g+.5),f=fract(g+.5)-.5;float wn=step(abs(f.x),.17)*step(abs(f.y+.02),.27);float ar=step(length((f-vec2(0.,.20))*vec2(1.,1.)),.17);wn=max(wn,ar);float on=step(.30,h1(i+col.rg*17.));c*=.8+.35*fbm(g*4.);c=mix(c,vec3(.03),wn);em=vec3(1.,.56,.20)*wn*on*1.9;}}
 else if(K>3.5&&K<4.5){/* مسطرة القياس: كل نصف متر لون */float m=(w.z+.0525*4.)/.0525;float r=mod(floor(m),2.);c=mix(vec3(.62,.035,.02),vec3(.80,.78,.74),r);c*=mix(1.,.55,wet*.6);}
 else if(K>4.5&&K<5.5){/* شراع */c*=.82+.25*fbm(l.xy*vec2(3.,14.));float st=smoothstep(.03,.0,abs(fract(l.x*4.)-.5));c*=1.-.18*st;if(dot(N,V)<0.)N=-N;em=c*.10*vec3(1.,.6,.35);}
 else if(K>5.5&&K<6.5){if(dot(N,V)<0.)N=-N;c*=.6+.8*ns(l.xy*20.);}
 else if(K>6.5&&K<7.5){/* رمل القاع والشاطئ */float b=fbm(w.xy*6.),f=ns(w.xy*90.);float rp=sin((w.x*.6-w.y)*60.+4.*fbm(w.xy*3.));c*=(.7+.45*b)*(.88+.22*f)*(1.+.08*rp);c*=mix(1.,.52,1.-smoothstep(F.x,F.x+.05+F.y*.4,w.z));ro=mix(.95,.4,1.-smoothstep(F.x,F.x+.04,w.z));if(F.w>.5&&length(w.xy)>1.24)discard;}
 vec3 L=normalize(SD),M=normalize(vec3(.25,-.72,.62)),H=normalize(L+V),R=reflect(-V,N);float df=max(dot(N,L),0.),dm=max(dot(N,M),0.),nh=max(dot(N,H),0.),fr=pow(1.-max(dot(N,V),0.),5.),q=2./(ro*ro*ro*ro+.002);vec3 f0=mix(vec3(.04),c,me),fs=f0+(max(vec3(1.-ro),f0)-f0)*fr;
 vec3 o=c*(1.-me)*(vec3(2.3,1.0,.42)*df+vec3(.23,.27,.44)*dm+vec3(.10,.10,.17)*(.6+.4*N.z)+lampL(w)*2.4)+vec3(2.6,1.25,.55)*df*fs*pow(nh,q)*(q+8.)*.035+sky(vec3(R.xy,abs(R.z)))*fs*(1.-ro*.6)+em;
 gl_FragColor=vec4(tone(o*1.1),1.);}`,build);
const{lathe,rod,bar,dome}=KIT,bed=(x,y)=>{const t=clamp((x*.62-y*.95-.62+.1)/1.35,0,1);return -.44+.6*t*t*(3-2*t)+.03*Math.sin(x*3+y*2)};
const QY=.35,QT=.31;
function build(){let o=[];const n=52,h=3.2,q=(i,j)=>{const x=-h+2*h*i/n,y=-h+(h+.6)*j/n,e=.02;return[[x,y,bed(x,y)],V.norm([(bed(x-e,y)-bed(x+e,y))/(2*e),(bed(x,y-e)-bed(x,y+e))/(2*e),1])]};for(let i=0;i<n;i++)for(let j=0;j<n;j++)tri(o,q(i,j),q(i+1,j),q(i+1,j+1),q(i,j),q(i+1,j+1),q(i,j+1));store('pbd',o);
 o=[];bar(o,[0,QY+.55,-.1],[1.72,.55,QT+.1]);bar(o,[0,QY+.02,QT+.012],[1.73,.035,.016]);store('pqy',o);
 o=[];for(let j=0;j<5;j++)bar(o,[1.02,QY-.03-j*.045,QT-.05-j*.075],[.09,.03+j*.0,.3]);store('pst',o);
 /* مرسى خشبي */
 o=[];bar(o,[-.36,-.02,.262],[.085,.37,.012]);store('pdk',o);o=[];for(const y of[-.36,-.18,0,.18])for(const s of[-1,1])rod(o,[-.36+s*.075,y,-.5],[-.36+s*.075,y,s*y>-9?.33-(y===-.36?0:.05):.3],.014,10);for(const y of[-.27,-.09,.09])for(const s of[-1,1])rod(o,[-.36+s*.075,y-.09,-.02],[-.36+s*.075,y+.09,.24],.007,6);store('ppl',o);
 /* المسطرة */
 o=[];bar(o,[.3,QY-.022,-.05],[.036,.012,.42]);store('pga',o);
 /* المنارة */
 for(const[k,L]of[['plw',[[0,.1],[.2,.3]]],['plr',[[.1,.2],[.3,.4]]]]){o=[];const r=z=>.085-.075*z;for(const[a,b]of L)lathe(o,[[r(a),a],[r(b),b]],28);store(k,o)}
 o=[];lathe(o,[[.11,-.0],[.11,.02],[.09,.02]],28);lathe(o,[[0,.4],[.075,.4],[.075,.415],[.036,.415]],24);lathe(o,[[.05,.485],[.052,.49],...dome(.05,.49,6)],24);for(let i=0;i<8;i++){const a=i*TAU/8;rod(o,[.07*Math.cos(a),.07*Math.sin(a),.415],[.07*Math.cos(a),.07*Math.sin(a),.445],.0025,5);rod(o,[.036*Math.cos(a),.036*Math.sin(a),.415],[.042*Math.cos(a),.042*Math.sin(a),.488],.003,5)}store('plk',o);o=[];lathe(o,[[0,.42],[.022,.42],[.022,.48],[0,.48]],16);store('pll',o);
 o=[];bar(o,[0,0,0],[1,1,1]);store('pbx',o);
 /* السنبوك: بدن خشبي وصارٍ مائل وشراع مثلثي */
 const HL=.36,bm=x=>.098*Math.pow(Math.max(0,1-Math.pow(Math.abs(x),x>0?2.1:4)),.62),ke=x=>-.055+.075*Math.pow(Math.abs(x),x>0?2.4:5),sh=x=>.065+(x>0?.085*x*x*x:.075*x*x),P=(x,v,s)=>[x*HL+(x>0?.05*v*x*x:-.02*v*x*x),s*bm(x)*Math.pow(v,.5),ke(x)+(sh(x)-ke(x))*v];
 o=[];const nx=34,nv=9;for(const s of[-1,1])for(let i=0;i<nx;i++)for(let j=0;j<nv;j++){const g=(i,j)=>{const x=clamp(i/nx*2-1,-.995,.995),v=j/nv,e=.02,a=V.sub(P(clamp(x+e,-.995,.995),v,s),P(clamp(x-e,-.995,.995),v,s)),b=V.sub(P(x,Math.min(1,v+.05),s),P(x,Math.max(0,v-.05),s));let N=V.norm(V.cross(a,b));if(N[1]*s<0)N=V.mul(N,-1);return[P(x,v,s),N]};tri(o,g(i,j),g(i+1,j),g(i+1,j+1),g(i,j),g(i+1,j+1),g(i,j+1))}store('phl',o);
 o=[];for(let i=0;i<nx;i++){const g=(i,s)=>{const x=clamp(i/nx*2-1,-.98,.98),p=P(x,.72,s);return[[p[0],p[1]*.96,p[2]],[0,0,1]]};tri(o,g(i,-1),g(i+1,-1),g(i+1,1),g(i,-1),g(i+1,1),g(i,1))}bar(o,[-.2,0,.07],[.07,.05,.022]);store('pdc',o);
 o=[];for(const s of[-1,1])for(let i=0;i<nx;i++){const a=P(clamp(i/nx*2-1,-.995,.995),1,s),b=P(clamp((i+1)/nx*2-1,-.995,.995),1,s);rod(o,a,b,.0055,6)}rod(o,[.05,0,.02],[.08,0,.44],.0085,8);rod(o,[-.17,0,.2],[.27,0,.56],.006,8);rod(o,[.36,0,.13],[.08,0,.43],.0015,4);rod(o,[-.33,0,.13],[.08,0,.43],.0015,4);store('pms',o);
 o=[];{const A=[-.17,0,.2],B=[.27,0,.56],C=[-.13,0,.115],m=12,S=(u,v)=>{const a=V.mix(A,B,u),b=V.mix(C,[.2,0,.17],u),p=V.mix(a,b,v*(1-.0*u));return[p[0],-.075*Math.sin(Math.PI*v)*Math.sin(Math.PI*Math.min(1,u*.9+.1)),p[2]]};for(let i=0;i<m;i++)for(let j=0;j<m;j++){const g=(i,j)=>{const u=i/m,v=j/m,e=.02;return[S(u,v),V.norm(V.cross(V.sub(S(u+e,v),S(u-e,v)),V.sub(S(u,v+e),S(u,v-e))))]};tri(o,g(i,j),g(i+1,j),g(i+1,j+1),g(i,j),g(i+1,j+1),g(i,j+1))}}store('psl',o);
 /* نخلة، وقارب صغير، وعمود إنارة */
 o=[];let p0=[0,0,0];for(let i=1;i<=7;i++){const p=[.03*Math.pow(i/7,2),0,.3*i/7];rod(o,p0,p,.013-.0008*i,8);p0=p}store('ptk',o);o=[];for(let i=0;i<11;i++){const a=i*TAU/11+.2,c=Math.cos(a),s=Math.sin(a),L=.15+.02*(i%3),f=t=>[.03+c*L*t,s*L*t,.3+.075*Math.sin(t*2.6)-.12*t*t];for(let j=0;j<7;j++){const t=j/7,u=(j+1)/7,wd=t=>.022*Math.sin(Math.PI*(.12+.86*t)),A=f(t),B=f(u),q=(p,t,g)=>[[p[0]-s*wd(t)*g,p[1]+c*wd(t)*g,p[2]-.006],[g*-s*.4,g*c*.4,.9]];tri(o,q(A,t,-1),q(B,u,-1),[B,[0,0,1]],q(A,t,-1),[B,[0,0,1]],[A,[0,0,1]]);tri(o,q(A,t,1),q(B,u,1),[B,[0,0,1]],q(A,t,1),[B,[0,0,1]],[A,[0,0,1]])}}store('pfr',o);
 o=[];rod(o,[0,0,0],[0,0,.24],.005,8);rod(o,[0,0,.24],[0,-.045,.255],.004,6);lathe(o,[[0,.0],[.013,0],[.009,.012],[0,.014]],12,[0,-.045,.245]);store('plp',o)}
const D=[.0,1.35,1.3],TL=.98,DU=[1,0,0],DV=[0,Math.cos(TL),Math.sin(TL)],DN=V.cross(DU,DV),OR=.47,dp=(r,a)=>V.add(D,V.add(V.mul(DU,r*Math.cos(a)),V.mul(DV,r*Math.sin(a))));
const old=A4.draw,oG=A4.grabs,oT=A4.tick,oS=A4.set,U1=[1,1,1],c4=(h,a)=>[...hex(h),a],BLD=[[-1.32,.75,.16,.13,.17,'#d9c3a0'],[-.98,.95,.13,.12,.24,'#c9ab84'],[-.18,.88,.2,.13,.14,'#e0ceb0'],[.3,1.0,.13,.12,.21,'#cfb48f'],[.68,.86,.17,.12,.15,'#dcc7a6'],[1.32,.9,.17,.14,.2,'#cbb08a']],POS=['القمر بين الأرض والشمس، والثلاثة على خط واحد.','القمر والشمس على زاوية قائمة مع الأرض.','الأرض بين القمر والشمس، والثلاثة على خط واحد.','القمر والشمس على زاوية قائمة مع الأرض.'];
Object.assign(A4,{fx:A0.fx,size:2.8,orig:[0,.2,.5],pitch:1.33,yaw:0,
 grabs(){if(!K.P)return oG.call(this);if(stepNow?.k!=='explore')return[];const p=dp(OR,this.a);return[{p,r:.13,drag:(x,y)=>{const e=eye(),d=V.sub([x,y,p[2]],e),k=V.dot(V.sub(D,e),DN)/V.dot(d,DN),q=V.sub(V.add(e,V.mul(d,k)),D);this.to=null;this.set(Math.atan2(V.dot(q,DV),V.dot(q,DU)))}}]},
 set(a){oS.call(this,a);const i=[0,1,2,3].findIndex(i=>gap(this.a,i*Math.PI/2)<.01),e=$('nt');press(['f0','f1','f2','f3'],i);if(!e)return;const all=this.rec.every(Boolean),f=ar(this.r.toFixed(1))+' م';e.innerHTML=(i>=0?`<b>${PH[i*2]}:</b> ${POS[i]} الفرق ${f}.`:`الفرق الآن ${f}. انقلي القمر إلى أحد الأطوار الأربعة لتسجّليه.`)+(all?'<br><b>قارني:</b> متى كان الفرق كبيرًا؟ وأين كان القمر من الشمس؟':'')},
 tick(dt){if(!K.P)return oT.call(this,dt);this.st+=calm?0:dt*.75;if(this.to!==null&&this.to!==undefined){let d=norm360(this.to-this.a+Math.PI)-Math.PI;const v=(calm?9:2.4)*dt;if(Math.abs(d)<=v){const t=this.to;this.to=null;this.set(t)}else{const r=this.rec.slice(),g=flow.got.slice();this.a=norm360(this.a+Math.sign(d)*v);const{A}=this.tide();this.r=1.05+1.4*A;if($('mo'))$('mo').value=this.a/D2R}}},
 draw(){if(!K.ready())return old.call(this);const AR_=mode==='ar';KIT.stage(0,'#2a2030');if(AR_){pose={...pose,t:V.add(pose.t,V.mul(pose.R[2],.2))}}
  else if(!anchored){const s=KIT.side(),q=view.h/view.w;size=s?2.75:2.45+clamp(1-q,0,.5)*2.9;orig=[.05,.2,s?.56:.93]}
  const{A,ax}=this.tide();this.am=this.am===undefined?A:this.am+(A-this.am)*.06;const amp=.0525*(1.05+1.4*this.am),L=amp*Math.cos(2*(this.st-ax));const F0=[L,amp,0,AR_?1:0];K.F=()=>F0;const put=K.put,m=(id,O,c,ro,me,kd=0)=>put(id,0,O,c4(c,ro),[me,kd]),at=(p,s=1,B)=>mat(p,[s,s,s],B||ID),rz=a=>{const c=Math.cos(a),n=Math.sin(a);return[[c,n,0],[-n,c,0],[0,0,1]]};
  if(!AR_)K.sky(17);else{G.shadow(0,0,1.25,.8);G.disc([0,0,L-.012],1.24,'#12242e')}
  if(!AR_)m('pbd',at([0,0,0]),'#b08a5e',.95,0,7);
  const sc=AR_?mat([0,0,0],[.62,1,1]):at([0,0,0]);if(!AR_||1){m('pqy',AR_?mat([0,.0,0],[.6,.5,1]):sc,'#a58f74',.85,0,1);if(!AR_)m('pst',sc,'#9a856c',.85,0,1)}
  m('pdk',at([0,0,0]),'#8a5f3a',.8,1,2);m('ppl',at([0,0,0]),'#5d4028',.85,0,2);m('pga',at([0,0,0]),'#ffffff',.5,0,4);
  if(!AR_){for(const[x,y,a,b,h,c]of BLD)m('pbx',mat([x,y,QT+h],[a,b,h]),c,.9,0,3);
   for(const[x,y,s]of[[-.72,.62,1.15],[.02,.58,1.0],[1.0,.66,1.2],[-1.55,.55,1]]){m('ptk',at([x,y,QT],s,rz(x*3)),'#6b4c30',.95,0);m('pfr',at([x,y,QT],s,rz(x*3)),'#3f6b34',.8,0,6)}
   const lh=[-1.12,.55,QT];for(const[k,c]of[['plw','#efe9de'],['plr','#b3261a'],['plk','#3a3f45']])m(k,at(lh,1.25),c,.5,k==='plk'?.4:0);const top=V.add(lh,[0,0,.56]);G.glow(top,.2,'#ffe6a8',.9);G.ball(top,.03,'white',{col:'#fff3cf',flat:1});const a=now*(calm?0:.55);for(const s of[0,Math.PI]){const d=[Math.cos(a+s),Math.sin(a+s),-.02],n=V.norm(V.cross(d,V.sub(eye(),top)));put('quad',19,mat(V.add(top,V.mul(d,.95)),[.95,.17,1],[d,n,V.cross(d,n)]),[1,1,1,.5],[0,0],F0,1)}}
  for(const[x,y,z]of AR_?[[-.36,-.38,.25]]:[[-.36,-.38,.25],[.1,.44,QT],[.82,.44,QT],[-.66,.44,QT]]){m('plp',at([x,y,z],1.2),'#2f3338',.5,.5);G.glow([x,y-.054,z+.3],.12,'#ffcf86',.7)}
  /* المراكب تعلو وتهبط مع الماء */
  const wv=(i)=>L+.006*Math.sin(now*1.3+i*2),bt=(x,y,a,s,i)=>{const r=.035*Math.sin(now*.9+i),B0=rz(a),c=Math.cos(r),n=Math.sin(r),B=[B0[0],V.add(V.mul(B0[1],c),[0,0,n]),V.add(V.mul(B0[1],-n),[0,0,c])],fl=Math.max(wv(i),bed(x,y)+.055*s),O=at([x,y,fl],s,B);m('phl',O,'#7a4a28',.55,0,2);m('pdc',O,'#a87a4c',.8,1,2);m('pms',O,'#4c3020',.7,0);m('psl',O,'#e9dcc0',.9,0,5);G.glow(V.add([x,y,fl],[0,0,.13*s]),.09*s,'#ffc070',.45)};
  if(AR_){bt(-.75,-.35,.1,1,0);bt(.35,-.55,2.9,.8,1)}else{bt(-.88,-.28,.12,1.15,0);bt(1.12,-.42,3.0,1,1);bt(1.9,.0,.4,.9,2)}
  /* قارب صغير على الشاطئ: يستقر على الرمل عند الجزر */
  {const x=.86,y=-1.02,b=bed(x,y),f=Math.max(L,b+.02);if(!AR_)m('phl',mat([x,y,f+.01],[.42,.55,.5],rz(.5)),'#2c6d86',.5,0),m('pdc',mat([x,y,f+.005],[.42,.55,.4],rz(.5)),'#c9a677',.8,1,2)}
  put('quad',18,mat([0,0,L],AR_?[1.24,1.24,1]:[24,24,1]),[1,1,1,1],[0,0],F0,1);
  /* أعلى مد وأدنى جزر على الرصيف */
  const gx=.3,gy=QY-.045;for(const[z,c,t]of[[amp,'#ffd24d','أعلى مد'],[-amp,'#7fd4ff','أدنى جزر']]){G.tube([gx-.1,gy,z],[gx+.3,gy,z],.0045,c,{flat:1});G.label('hl'+t,[gx+.45,gy,z],t)}
  G.arrow([gx+.2,gy,0],[gx+.2,gy,amp*.92],.007,'#ffffff');G.arrow([gx+.2,gy,0],[gx+.2,gy,-amp*.92],.007,'#ffffff');G.label('df',[gx-.27,gy,.0],`الفرق ${ar((1.05+1.4*A).toFixed(1))} م`,'ok');
  /* السبب: الأرض والقمر والشمس كما تُرى من الفضاء */
  const M=dp(OR,this.a),S=dp(1.06,0),u=dp(1,ax),w=dp(1,ax+Math.PI/2),ua=V.sub(u,D),wa=V.sub(w,D),BT=[DU,DV,DN];
  {const c=V.add(D,V.mul(DU,.3)),e=eye(),d=V.sub(c,e),l=V.len(d),k=1+.34/l;if(!AR_)put('quad',22,mat(V.add(e,V.mul(d,k)),[1.02*k,.68*k,1],BT),[1,1,1,1],[1.02,.68])};G.ring(D,OR,.011,'#ff8a5c',{B:BT,dash:28});G.ball(D,.135,'earth',{B:BT,dir:DU});G.blob(D,[.15+.055*this.am,.155-.01*this.am,.15],'#4fb3e8',.72,[ua,wa,DN]);G.ball(M,.066,'moon',{dir:DU});G.sunball(S,.11);
  const pp=dp(.17+.045*this.am*Math.cos(2*(this.st-ax)),this.st);G.ball(pp,.017,'white',{col:'#ff3b1f',flat:1});for(const q of[-.2,.2]){const f=V.add(D,V.add(V.mul(DU,.92),V.mul(DV,q)));G.arrow(f,V.add(f,V.mul(DU,-.17)),.007,'#ffb52e')}
  if(view.w>480)G.label('m',dp(OR+(Math.abs(Math.sin(this.a))>.7?-.15:.12),this.a),phName(this.a/TAU),'');G.label('sn',view.w>480?V.add(S,[0,0,.17]):dp(1.16,-.42),'الشمس')}});
const s=A4.steps[0];s.q='انقلي القمر، وسجّلي فرق ارتفاع الماء.';s.how='القراءات تدريبية، وارتفاع الماء مبالغ فيه للتوضيح.';
s.ui=`<div class="tb tbb">${[0,2,4,6].map((p,i)=>`<button id="f${i}"><i id="b${i}"></i><b>؟</b><span>${PH[p]}</span></button>`).join('')}</div>`+slide('mo',0,359,1,40,'أو حرّكي القمر بنفسك')+'<p class="box" id="nt" role="status" style="min-height:4.7em;margin:6px 0 8px"></p>';
s.init=()=>{A4.rec=[0,0,0,0];A4.to=null;win(null);$('mo').oninput=e=>{A4.to=null;A4.set(e.target.value*D2R)};[0,1,2,3].forEach(i=>$('f'+i).onclick=()=>{A4.to=i*Math.PI/2});A4.set(A4.a);if(!K.ready())[0,1,2,3].forEach(i=>$('f'+i).onclick=()=>A4.set(i*Math.PI/2))};
}
