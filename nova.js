/* نظارة الأشعة، وما مصير هذا النجم: سديم ونجوم مرسومة كما تصورها المراصد. */
"use strict";
{
/* ===== نظارة الأشعة ===== */
const K=KIT.mural(`
/* F: النوع السابق، النوع الحالي (10 الغلاف الجوي)، تقدم العدسة، فوق البطاقة؟  col: لون الموجة وعدد موجاتها  S: موضع الشعاع ونهايته */
const float WC=.72;
float el(vec2 p,float x,float y,float a,float b){vec2 d=(p-vec2(x,y))/vec2(a,b);return exp(-dot(d,d)*1.5);}
float dens(vec2 p){vec2 q=p+(vec2(fbm(p*2.6+1.),fbm(p*2.6+8.))-.5)*.34;float s=el(q,-.30,.56,.40,.24)+el(q,.22,.72,.42,.28)+el(q,0.,.44,.50,.17)+el(q,-.06,.98,.24,.26)+el(q,.46,.50,.24,.16)+.55*el(q,.12,.12,.13,.34);return s*(.62+.75*fbm(p*4.6+4.));}
vec3 hid(vec2 p,float r,vec3 c){return spk(p-vec2(-.22,.62),r,c)+spk(p-vec2(.12,.80),r*1.25,c)+spk(p-vec2(.02,.50),r*.8,c)+spk(p-vec2(.28,.60),r,c)+spk(p-vec2(-.08,.92),r*.85,c);}
vec3 vis(vec2 p,float D){vec3 b=vec3(.010,.010,.022)+vec3(.30,.045,.050)*pow(fbm(p*1.3+vec2(2.,5.)),2.)*1.1+vec3(.03,.06,.16)*pow(fbm(p*1.6+11.),2.);b*=.38;b+=stars(p,1.)+spk(p-vec2(-.95,1.12),.020,vec3(.6,.75,1.))+spk(p-vec2(.92,1.18),.024,vec3(1.,.75,.45))+spk(p-vec2(-1.02,.40),.016,vec3(1.,.85,.6));float a=smoothstep(.30,.62,D);float rim=smoothstep(.20,.36,D)*(1.-smoothstep(.36,.60,D));vec3 k=vec3(.040,.024,.018)*(.35+1.2*fbm(p*7.));return mix(b,k,a)+vec3(.30,.11,.055)*rim*(.4+fbm(p*9.));}
vec3 bnd(float b,vec2 p){float D=dens(p);
 if(b>2.5&&b<3.5)return vis(p,D);
 if(b>1.5&&b<2.5){vec3 c=vec3(.028,.010,.010)+stars(p,1.5)*vec3(1.25,.85,.65)+stars(p*1.3+4.,1.)*vec3(1.2,.7,.5);float f=fbm(p*8.);c+=vec3(.62,.17,.045)*smoothstep(.10,1.1,D)*(.35+.95*f)+vec3(.55,.32,.12)*smoothstep(.55,1.2,D)*f*.45;return c+hid(p,.030,vec3(1.,.72,.42));}
 if(b>.5&&b<1.5){float d=smoothstep(.02,1.15,D*.6+.55*(el(p,0.,.66,.75,.5))*(.6+.6*fbm(p*2.2)));vec3 c=mix(vec3(.015,.03,.12),vec3(.10,.25,.45),smoothstep(0.,.35,d));c=mix(c,vec3(.85,.42,.08),smoothstep(.3,.62,d));return mix(c,vec3(1.,.85,.45),smoothstep(.62,.95,d))*(.85+.25*ns(p*26.));}
 if(b<.5){float d=el(p,.02,.66,.95,.66)*(.55+.75*fbm(p*1.7+2.))+.35*el(p,-.75,.95,.3,.2);float ln=smoothstep(.10,.0,abs(fract(d*8.)-.5)-.0)*.35;vec3 c=mix(vec3(.030,.012,.08),vec3(.30,.09,.42),smoothstep(.08,.4,d));c=mix(c,vec3(.95,.30,.16),smoothstep(.4,.72,d));return mix(c,vec3(1.,.78,.40),smoothstep(.72,1.,d))+ln*vec3(.5,.35,.6);}
 if(b<4.5){float rim=smoothstep(.10,.34,D)*(1.-smoothstep(.36,.85,D));vec3 c=vec3(.012,.008,.035)+stars(p+2.,.35)*vec3(.6,.6,1.4);c+=vec3(.36,.16,.95)*rim*(.35+1.1*fbm(p*7.));c*=1.-.75*smoothstep(.5,.9,D);return c+spk(p-vec2(-.62,.95),.042,vec3(.62,.48,1.))+spk(p-vec2(.68,.92),.040,vec3(.55,.55,1.))+spk(p-vec2(.05,1.22),.046,vec3(.7,.5,1.));}
 if(b<5.5){float g=fbm(p*2.1+vec2(T*.02,3.));vec3 c=vec3(.002,.004,.012)+vec3(.05,.24,.85)*pow(g,1.7)*el(p,.05,.72,1.05,.75)*1.25*(1.-.55*smoothstep(.35,.9,D));vec2 i=floor(p*70.);c+=vec3(.25,.55,1.)*step(.985,h1(i+floor(T*6.)))*.5;for(int n=0;n<14;n++){float a=float(n)*2.4,h=.12+.50*sqrt(float(n)/14.);vec2 q=vec2(h*1.35*cos(a),.72+h*.8*sin(a));float r=length(p-q);c+=vec3(.55,.80,1.)*(exp(-r*r*2600.)*1.6+exp(-r*26.)*.28);}return c;}
 vec2 q=(floor(p*11.)+.5)/11.;float pu=.55+.45*sin(T*4.);float v=.07*h1(q*7.+floor(T*3.))+1.25*exp(-dot(q-vec2(.12,.80),q-vec2(.12,.80))*34.)*(.45+.7*pu);vec3 c=mix(vec3(.02,.0,.07),vec3(.42,.02,.50),smoothstep(.02,.35,v));c=mix(c,vec3(1.,.35,.15),smoothstep(.35,.7,v));return mix(c,vec3(1.,.95,.7),smoothstep(.7,1.2,v));}
vec3 ray(vec3 c,vec2 p){float z0=1.52;if(col.a<-.5)return c;float x=-.12+.055*sin(p.y*col.a*8.8-T*5.);float on=step(S.x,p.y)*step(p.y,z0);float d=abs(p.x-x)/sqrt(1.+pow(.055*col.a*8.8*cos(p.y*col.a*8.8-T*5.),2.));vec3 K=pow(col.rgb,vec3(2.2));c+=on*(K*exp(-d*70.)*1.5+vec3(1.)*exp(-d*d*9000.));float r=length((p-vec2(-.12,S.x))*vec2(1.,1.6));return c+K*exp(-r*r*70.)*1.3;}
vec3 air(vec2 p){float z=p.y;vec3 c=vec3(.004,.005,.014)+milky(p-vec2(.2,1.5))*.6+stars(p,.9);float t=clamp(z/1.05,0.,1.);float a=1.-smoothstep(.12,1.,t);vec3 at=mix(vec3(.46,.62,.78),vec3(.055,.16,.46),smoothstep(0.,.55,t));c=mix(c,at,a);c+=vec3(.12,.30,.75)*exp(-pow((t-.72)*7.,2.))*.35;float cl=smoothstep(.52,.75,fbm(vec2(p.x*1.6+T*.01,z*8.)))*exp(-pow((z-.34)*7.,2.));c=mix(c,vec3(.85,.88,.92),cl*.75);
 float m1=.16+.20*fbm(vec2(p.x*1.4+3.,1.)),m2=.02+.10*fbm(vec2(p.x*2.2+8.,4.))+.17*exp(-pow((p.x-.75)*2.6,2.));if(z<m1)c=mix(vec3(.17,.20,.27),vec3(.30,.36,.44),.45+.4*fbm(p*9.));if(z<m2){float s=fbm(p*vec2(8.,14.));c=mix(vec3(.10,.075,.045),vec3(.34,.24,.14),s)*(.7+.5*smoothstep(-.4,m2,z));}return c;}
vec3 sc(vec2 p){if(F.y>9.)return ray(air(p),p);float x=mix(-2.6,7.,F.z)+.10*sin(p.y*3.);vec3 c=bnd(p.x<x?F.y:F.x,p);if(F.z<.999)c+=vec3(.8,.9,1.)*exp(-abs(p.x-x)*28.)*.8;
 if(col.a>0.){float m=smoothstep(1.02,.90,abs(p.x));float y0=.0;float ph=p.x*col.a*6.283-T*4.;float y=y0+.055*sin(ph);float sl=.055*col.a*6.283*cos(ph);float d=abs(p.y-y)/sqrt(1.+sl*sl);float bg=smoothstep(.12,.09,abs(p.y-y0));c=mix(c,c*.18,bg*m*.85);vec3 K=pow(col.rgb,vec3(2.2));c+=(K*exp(-d*55.)*1.1+(K*.5+.5)*smoothstep(.011,.005,d))*m;}return c;}`);
const old=A21.draw,oS=A21.set,oT=A21.tick;
Object.assign(A21,{fx:A0.fx,size:2.6,orig:[0,.5,.64],pitch:1.42,yaw:0,
 set(b){const p=this.b;oS.call(this,b);if(K.P)win(null);if(b!==p){this.fr=this.w<1?this.fr:p;this.w=calm?1:0}},
 tick(dt){oT.call(this,dt);this.w=Math.min(1,(this.w??1)+dt*1.5);if(K.P)KIT.hold(.25,1.25)},
 draw(){if(!K.ready())return old.call(this);const pt=stepNow?.part,s=KIT.side(),AR=mode==='ar';if(!AR){size=s?2.5:2.35;orig=pt===2?[0,.5,s?.82:.98]:[0,.5,s?.60:.72]}
  if(pt===2){const r=this.ry,ok=r&&(r.b===0||r.b===3),z1=ok?.1:.74,z=r?1.5+(z1-1.5)*r.t:1.5;KIT.paint(K,r?[...hex(BD[r.b][1]),WV[r.b]*.9]:[0,0,0,-1],[0,10,1,AR?1:0],'#0a1226',{S:[z,z1],win:[1.15,1.02,.92]});G.star([0,.35,1.62],.13,'#bcd3ff');
   const P=[.75,.2,.27];G.tube(P,V.add(P,[0,0,.12]),.085,'#d9d4c8');G.dome(V.add(P,[0,0,.12]),.092,'#eef1f4');G.box(V.add(P,[-.02,-.085,.17]),[.018,.02,.045],'#1c2733');G.label('gd',V.add(P,[0,0,.30]),'مرصد على الأرض');
   const Q=[-.74,.25,1.28+.012*Math.sin(now)];G.tube(V.add(Q,[-.1,0,0]),V.add(Q,[.1,0,0]),.045,'#d9dee4');G.tube(V.add(Q,[.1,0,0]),V.add(Q,[.14,0,0]),.05,'#c9a24a');for(const e of[-1,1]){G.box(V.add(Q,[0,0,e*.15]),[.07,.004,.09],'#23479c');G.box(V.add(Q,[0,-.003,e*.15]),[.002,.004,.09],'#8fb0e8')}G.label('sp',V.add(Q,[0,0,.30]),'مرصد في الفضاء');G.label('ar',[-.80,.3,.62],'الغلاف الجوي');
   if(r?.t>=1)G.label('rs',[.12,.3,ok?.18:.82],ok?'وصلت إلى الأرض':'أوقفها الغلاف',ok?'ok':'hot');return}
  const on=pt===1,b=on?this.b:3;KIT.paint(K,[...hex(BD[b][1]),on?[.9,1.5,2.4,3.6,5.2,7.2,10][b]:-1],[on?this.fr??3:3,b,on?this.w??1:1,AR?1:0],'#05060f',{win:[1.15,.86,.78]});
  if(!on){G.label('q',[0,.4,1.30],'سحابة داكنة');return}G.label('bn',[0,.4,.17],BD[b][0]+(b===0?': الموجة الأطول':b===6?': الموجة الأقصر':''),b===3?'ok':'');if(b===2&&this.w>=1)G.label('hd',[.12,.4,.97],'نجوم مخفية','hot');if(b===4&&this.w>=1)G.label('hd',[-.62,.4,1.10],'نجوم حارة')}});
A21.steps[1].how='قارني كل صورة بصورة الضوء المرئي. الألوان للتوضيح، فأعيننا لا ترى من الطيف إلا الضوء المرئي.';
/* ===== ما مصير هذا النجم؟ ===== */
const H=KIT.mural(`
/* F: المرحلة من 0 إلى 5 (أقل من صفر: ثلاثة نجوم)، النجم، -، فوق البطاقة؟ */
const float WC=.72;
vec3 ball(vec2 p,float r,vec3 c,float g){float d=length(p)/r;vec3 o=vec3(0.);if(d<1.){float z=sqrt(1.-d*d);vec2 s=p/r*(1.+.45*(1.-z))/max(.35,.6+z*.4);float n=fbm(s*g+T*.05)*.6+fbm(s*g*2.6-T*.08)*.4;float lm=.35+.75*pow(z,.55);vec3 h=mix(c*c*.75,c*1.5+.18,smoothstep(.28,.70,n));o=h*lm+vec3(1.,.9,.7)*smoothstep(.66,.80,n)*.35*z;}
 float e=max(d-1.,0.);float an=atan(p.y,p.x);float ry=.72+.55*fbm(vec2(an*2.6,d*1.2-T*.12));o+=step(1.,d)*c*(exp(-e*7.)*1.15+exp(-e*1.9)*.32)*ry;return o;}
vec3 bg(vec2 p){return vec3(.006,.007,.017)+milky(p*.8-vec2(.4,.9))*.30+stars(p,.95);}
vec3 neb(vec2 p,float R,float a){vec2 q=p/R;vec2 w1=q+(vec2(fbm(q*1.7+T*.02),fbm(q*1.7+5.))-.5)*1.1;float f=fbm(w1*2.1),g=fbm(w1*4.2+3.),d=exp(-dot(q,q)*1.25);float v=smoothstep(.18,.85,d*(f*1.5+.25));vec3 c=mix(vec3(.16,.10,.42),vec3(.85,.20,.34),smoothstep(.3,.62,f));c=mix(c,vec3(.16,.55,.70),smoothstep(.48,.74,g)*.75);c+=vec3(1.,.75,.45)*pow(d,3.)*.55;float dk=smoothstep(.50,.72,fbm(w1*3.3+9.));return c*v*(1.-.72*dk)*a*1.35;}
float ring(vec2 p,float R,float w){float r=length(p);float an=atan(p.y,p.x);float q=(r-R*(1.+.13*(fbm(vec2(an*2.2,3.))-.5)))/w;return exp(-q*q);}
vec3 fil(vec2 p,float R,float a){float r=length(p);float an=atan(p.y,p.x);vec2 q=vec2(an*3.2,r/R*3.);float n=fbm(p/R*4.6+7.),l=pow(1.-abs(fbm(p/R*5.5+fbm(p/R*3.))*2.-1.),7.);float e=smoothstep(1.08,.86,r/R*(1.+.22*(n-.5)));vec3 c=mix(vec3(.10,.35,.75),vec3(.95,.28,.10),smoothstep(.45,1.,r/R+.3*(n-.5)));return (c*(.22+.9*n)*e*smoothstep(.0,.9,r/R+.25)+vec3(1.,.62,.28)*l*e*.95+vec3(.35,.75,1.)*ring(p,R*.96,R*.06)*.45)*a;}
vec3 sc(vec2 P){vec2 p=P-vec2(0.,.72);int s=int(F.y+.5);if(F.x<0.){vec3 c=bg(P);c+=ball(p-vec2(-.82,0.),.19,vec3(1.,.70,.22),5.);c+=ball(p,.27,vec3(.48,.66,1.),5.);return c+ball(p-vec2(.88,0.),.33,vec3(.34,.55,1.),5.);}
 float x=clamp(F.x,0.,4.999);int i=int(x);float f=x-float(i);bool B=s>0;float r1=B?.36:.25;vec3 c1=B?vec3(.36,.56,1.):vec3(1.,.72,.24);
 if(i==0){float R=mix(1.15,.42,f*f*(3.-2.*f));vec3 c=bg(P);float d=exp(-dot(p,p)/(R*R)*1.4);c*=1.-.55*d;c+=neb(p,R,1.);float g=smoothstep(.45,1.,f);return c+ball(p,mix(.03,r1*.8,g),mix(vec3(1.,.35,.12),c1,g),5.)*g;}
 vec3 b0=bg(P);
 if(i==1){float a=1.-smoothstep(0.,.35,f);return b0+neb(p,mix(.42,.9,f),a*.8)*step(r1,length(p))+ball(p,mix(r1*.8,r1,smoothstep(0.,.3,f)),c1,5.);}
 if(i==2){float g=f*f*(3.-2.*f);float r=mix(r1,B?.66:.52,g);return b0+ball(p,r,mix(c1,vec3(1.,.20,.055),smoothstep(0.,.7,f)),mix(5.,3.,g));}
 if(!B){float w=i==3?f:1.;float R=.30+.38*w;float a=i==3?smoothstep(0.,.18,f):1.-.75*smoothstep(0.,.8,f);float r=length(p);vec3 c=b0+(vec3(.95,.22,.10)*ring(p,R,.085)*1.0+vec3(.15,.80,.62)*ring(p,R*.74,.13)*.8+vec3(.20,.35,.95)*exp(-r*r/(R*R*.22))*.35)*(.45+1.*fbm(p*7.))*a;
  if(i==3){float o=1.-smoothstep(0.,.22,f);c+=ball(p,mix(.52,.10,1.-o),vec3(1.,.22,.06),3.)*o;return c+spk(p,.045,vec3(.72,.85,1.))*(1.-o);}
  float k=1.-smoothstep(.05,.75,f);vec3 w3=mix(vec3(1.,.35,.10),vec3(.85,.92,1.),k);float d=length(p)/.085;if(d<1.){float z=sqrt(1.-d*d);c=vec3(.030,.030,.036)*(.4+.9*max(dot(vec3(p/.085,z),normalize(vec3(-.6,.6,.6))),0.))*(.7+.6*fbm(p*50.))+w3*pow(k,1.4)*1.3;}return c+w3*exp(-max(d-1.,0.)*2.)*k*.8;}
 if(i==3){float fl=exp(-pow((f-.10)*16.,2.))*1.9+exp(-max(f-.1,0.)*5.)*step(.1,f)*1.1;float r=length(p);vec3 c=b0;if(f<.1)c+=ball(p,mix(.66,.12,f*10.),vec3(1.,.25,.07),3.);else{float R=.12+1.0*pow(f-.1,.55);c=b0+fil(p,R,1.15-.35*f);c+=vec3(1.,.9,.75)*exp(-r*r/(.012+.02*f))*(1.2-f);}float an=atan(p.y,p.x);return c+vec3(1.,.95,.86)*fl*(exp(-r*2.4)+.5*exp(-r*1.1)*pow(.5+.5*sin(an*9.+fbm(vec2(an*3.,1.))*6.),3.));}
 vec3 rem=fil(p,1.09,.42*(1.-.35*f));
 if(s==1){vec3 c=b0+rem;float a=T*1.7;vec2 d=vec2(cos(a)*.62,.78+.10*sin(a));d=normalize(d);float al=dot(p,d),pe=abs(dot(p,vec2(-d.y,d.x)));float bm=exp(-pe/(.012+.075*abs(al)))*exp(-abs(al)*1.25)*smoothstep(.0,.06,abs(al));c+=vec3(.40,.85,1.)*bm*1.15;float r=length(p);c+=vec3(.55,.8,1.)*(exp(-r*11.)*.9);if(r<.055){float z=sqrt(1.-r*r/.003025);c=vec3(.72,.90,1.)*(.55+.8*z);}return c;}
 float r=length(p);float RS=.19;vec2 q=p*(1.-RS*RS*1.5/max(r*r,.01));vec3 c=(vec3(.006,.007,.017)+milky(q*.8-vec2(.4,.5))*.45+stars(q+vec2(0.,.72),1.1))*smoothstep(RS,RS*1.5,r)+rem*.45*smoothstep(RS,.6,r);
 float dop=.62+.55*clamp(-p.x/.6,-1.,1.);float an=atan(p.y,p.x);
 float ar=smoothstep(RS*1.12,RS*1.25,r)*exp(-max(r-RS*1.25,0.)*13.);float st=.55+.65*fbm(vec2(r*34.,an*1.4+T*.5));c+=vec3(1.,.55,.20)*ar*st*dop*1.6*(.35+.65*smoothstep(-.15,.12,p.y))+vec3(1.,.55,.2)*ar*.35;c+=vec3(1.,.90,.72)*exp(-pow((r-RS*1.13)*110.,2.))*1.1;if(r<RS)c=vec3(0.);
 vec2 e=vec2(p.x,(p.y+.012)*7.);float d=length(e);float dk=smoothstep(.25,.33,d)*(1.-smoothstep(.5,.86,d));float pr=.45+.85*fbm(vec2(d*22.,atan(e.y,e.x)*1.2-T*(1.1-d*.6)));vec3 dc=mix(vec3(1.,.88,.62),vec3(.95,.30,.07),smoothstep(.3,.75,d));float fr=p.y<.0?1.:smoothstep(RS*.98,RS*1.06,r);return mix(c,dc*pr*dop*2.1,dk*fr*.93);}`);
const o9=A9.draw,s9=A9.set,cs=A9.steps[1];
Object.assign(A9,{fx:A0.fx,size:2.7,orig:[0,.5,.66],pitch:1.42,yaw:0,
 set(u){s9.call(this,u);const e=$('pl');if(e)e.textContent=this.go?'أوقفي الزمن':this.u>.99?'أعيدي حياته من البداية':'شغّلي الزمن'},
 tick(dt){if(H.P)KIT.hold(.25,1.25);if(this.go&&stepNow?.k==='explore'){const i=Math.min(4,Math.floor(this.u*5));if(this.u>=1){this.go=0;this.set(1)}else this.set(this.u+dt/(this.s&&i===3?20:14))}},
 draw(){if(!H.ready())return o9.call(this);const s=KIT.side(),AR=mode==='ar';if(!AR){size=s?2.6:2.5;orig=[0,.5,s?.66:.80]}const ex=stepNow?.k==='explore';KIT.paint(H,[1,1,1,1],[ex?this.u*5:-1,this.s,0,AR?1:0],'#05060f',{win:[1.2,.9,.80]});
  if(!ex){[[-.82,.19],[0,.27],[.88,.33]].forEach(([x,r],i)=>G.label('n'+i,[x,.4,.80+r],'النجم '+'أبج'[i]));return}
  const i=Math.min(4,Math.floor(this.u*5));G.label('n',[0,.4,s||AR?1.40:.02],LIFE[this.s][i],i===4?'hot':i===3&&this.s?'ok':'')}});
cs.q='اختاري نجمًا، ثم شغّلي الزمن وشاهدي حياته كلها.';
cs.ui=cs.ui.replace('<p class="s" id="nt"></p>','<button id="pl" style="width:100%;margin:2px 0 8px">شغّلي الزمن</button><p class="box" id="nt" role="status" style="min-height:3.4em;margin:0 0 8px"></p>');
cs.init=()=>{const A=A9,b=n=>{A.s=n;A.go=0;press(['s0','s1','s2'],n);A.set(0)};[0,1,2].forEach(n=>$('s'+n).onclick=()=>b(n));$('ag').oninput=e=>{A.go=0;A.set(+e.target.value)};$('pl').onclick=()=>{if(A.u>.99)A.set(0);A.go=A.go?0:1;A.set(A.u)};b(0)};
cs.how='الأحجام والأزمنة للتوضيح: حياة النجم تستمر ملايين السنين أو مليارات السنين.';
}
