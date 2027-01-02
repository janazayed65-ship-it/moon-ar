/* المستعمرة الفضائية بشكل واقعي: سطح كل كوكب وسماؤه، ووحدات المستعمرة، والعاصفة وما تكشفه. */
"use strict";
{
const K=KIT.make(`
/* F: الكوكب (0 المريخ، 1 الزهرة، 2 عطارد، 3 المشتري)، شدة العاصفة، الإضاءة الداخلية أو عشوائي، هل نحن فوق البطاقة */
const vec3 SD=vec3(-.52,.62,.42);
vec3 crat(vec2 p,float s,float th){vec2 g=p*s,i=floor(g);vec3 o=vec3(0.);for(int a=-1;a<=1;a++)for(int b=-1;b<=1;b++){vec2 c=i+vec2(float(a),float(b));float h=h1(c+5.);if(h<th)continue;vec2 q=c+.5+(vec2(h1(c+1.),h1(c+9.))-.5)*.7;float R=.16+.34*h1(c+17.);vec2 d=g-q;float r=length(d)/R;if(r<1.5){float e=r<1.?(r*r-1.)*.9+.35*smoothstep(.7,1.,r):.35*(1.-smoothstep(1.,1.5,r));float sl=r<1.?1.8*r-smoothstep(.95,.75,r)*.0:-.9*(1.5-r);o.x+=e*R;o.yz+=normalize(d+1e-4)*sl*.55;}}return o;}
vec3 key(int P){return P==0?vec3(1.75,1.28,.95):P==1?vec3(.72,.44,.20):P==2?vec3(2.0,1.9,1.76):vec3(.95,.84,.72);}
vec3 amb(int P){return P==0?vec3(.25,.185,.165):P==1?vec3(.46,.27,.12):P==2?vec3(.05,.05,.06):vec3(.24,.20,.18);}
vec3 haz(int P,float st){vec3 a=P==0?vec3(.34,.18,.105):P==1?vec3(.40,.19,.06):P==2?vec3(.012):vec3(.27,.18,.125);return mix(a,P==0?vec3(.20,.08,.035):P==1?vec3(.27,.12,.03):P==2?vec3(.14,.11,.05):vec3(.20,.12,.075),st);}
float ridge(float a,float s){return fbm(vec2(a*s,s))*.75+.25*abs(ns(vec2(a*s*3.,s+4.))-.5)*2.;}
void main(){vec3 N=normalize(vn),V=normalize(E-w);int P=int(F.x+.5);float st=F.y;
 if(k==17){vec3 d=normalize(l);vec2 dx=d.xy+1e-5;float a=dot(dx,dx),b=dot(E.xy,dx),cc=dot(E.xy,E.xy)-7.3;float t=(-b+sqrt(max(b*b-a*cc,0.)))/a;float h=E.z+d.z*t,an=atan(E.y+d.y*t,E.x+d.x*t)*2.7;float s=max(dot(d,normalize(SD+vec3(0.,.25,-.12))),0.);vec3 c;
  if(P==0){float y=clamp(h/1.9,0.,1.);c=mix(vec3(.44,.25,.155),vec3(.17,.10,.075),y);float n=fbm(vec2(an*.7-T*.006,h*2.6));c+=vec3(.07,.045,.03)*smoothstep(.45,.75,n);c+=vec3(.42,.52,.66)*pow(s,26.)*.55+vec3(1.3,1.2,1.1)*smoothstep(.99925,.9996,s);}
  else if(P==1){float n=fbm(vec2(an*1.1-T*.02,h*3.2+fbm(vec2(an*1.7,h*2.)))),n2=fbm(vec2(an*2.6+T*.03,h*7.));c=mix(vec3(.44,.21,.065),vec3(.27,.125,.04),clamp(h*.55,0.,1.))*(.62+.55*n+.25*n2);c+=vec3(.45,.24,.08)*pow(s,5.)*.5;}
  else if(P==2){vec2 q=vec2(an,h);c=vec3(.003,.003,.005)+vec3(.95,.97,1.)*(star(q,22.,.80,.12)*.8+star(q+3.,41.,.82,.16)*.45);c+=vec3(1.,.93,.75)*(smoothstep(.9925,.9940,s)*5.+pow(s,90.)*.9+pow(s,14.)*.10);}
  else{float y=h*1.6;float fl=fbm(vec2(an*.9-T*.02,y*2.+fbm(vec2(an*1.6+T*.015,y*3.))*1.2));c=mix(vec3(.40,.26,.165),vec3(.20,.105,.06),smoothstep(.3,.7,fl));c=mix(c,vec3(.52,.43,.34),smoothstep(.58,.8,fbm(vec2(an*1.2-T*.03,y*5.))));c=mix(c,vec3(.11,.13,.22),smoothstep(.55,2.1,h));c+=vec3(.6,.5,.35)*pow(s,40.)*.5;float m=length(vec2(an-3.2,h-1.55));c=mix(c,vec3(.78,.66,.36)*(.5+.5*ns(vec2(an*22.,h*22.))),smoothstep(.115,.108,m));}
  vec3 hz=haz(P,0.);if(P!=3){float m1=(P==2?.16:.10)+(P==0?.34:.30)*ridge(an,P==1?.8:1.25),m2=.05+.20*ridge(an+9.,2.1);if(P==0){float ms=smoothstep(.50,.56,ns(vec2(an*1.1+2.,3.)))*.17;m1+=ms;}
   if(h<m1){float q=fbm(vec2(an*7.,h*(P==0?26.:12.)));vec3 r=P==0?vec3(.36,.165,.085):P==1?vec3(.34,.18,.07):vec3(.16,.15,.14);c=mix(r*(.55+.75*q)*(P==2?1.2:1.),hz,P==2?0.:.55);}
   if(h<m2){float q=fbm(vec2(an*12.+3.,h*24.));vec3 r=P==0?vec3(.30,.125,.06):P==1?vec3(.27,.14,.05):vec3(.12,.112,.105);c=mix(r*(.5+.9*q),hz,P==2?0.:.25);}}
  c=mix(c,haz(P,1.)*(.7+.6*fbm(vec2(an*1.5+T*1.6,h*4.))),st*(P==2?.35:.86));gl_FragColor=vec4(tone(c*1.15),1.);return;}
 if(k==18){vec2 p=w.xy;float r=length(p);if(F.w>.5){if(r>1.22+.06*ns(p*7.))discard;}else if(r>2.7&&dot(p,E.xy)<0.)discard;vec3 c,n=vec3(0.,0.,1.);float sh=1.;
  if(P==3){vec2 q=p*1.1;vec2 v=vec2(fbm(q*1.3+vec2(T*.05,0.)),fbm(q*1.3+vec2(3.,-T*.04)));float f=fbm(vec2(q.x*.9+v.x*1.6-T*.05,q.y*2.6+v.y*1.4));float g=fbm(vec2(q.x*.9+v.x*1.6-T*.05+.05,q.y*2.6+v.y*1.4-.09));c=mix(vec3(.30,.145,.07),vec3(.58,.42,.28),smoothstep(.25,.7,f));c=mix(c,vec3(.74,.66,.56),smoothstep(.58,.8,v.y));vec2 e=(p-vec2(.62,.95))*vec2(1.,1.7);float ey=length(e);c=mix(c,vec3(.56,.20,.10)*(.8+.4*sin(ey*46.-T*1.2+atan(e.y,e.x)*2.)),smoothstep(.36,.25,ey));n=normalize(vec3((f-g)*5.,(f-g)*7.,1.));}
  else{float a=fbm(p*1.7),b=fbm(p*9.),f=ns(p*85.);vec3 cr=crat(p+3.,P==2?1.9:1.1,P==2?.30:P==0?.62:.86),c2=crat(p+8.,P==2?5.5:3.6,P==2?.35:.60);float rp=P==0?sin((p.y*1.+p.x*.35+.22*fbm(p*3.))*74.):0.;float rpm=smoothstep(.42,.62,fbm(p*2.3+5.));
   n=normalize(vec3(-(cr.yz*.55+c2.yz*.38)-vec2(ns(p*21.)-.5,ns(p*21.+7.)-.5)*.55+vec2(.12,.34)*rp*rpm*.5,1.));
   if(P==0){c=mix(vec3(.36,.125,.055),vec3(.52,.225,.11),a)*(.62+.6*b)*(.88+.2*f);c=mix(c,vec3(.22,.10,.065),smoothstep(.58,.72,fbm(p*4.+9.))*.6);float ic=smoothstep(.30,.18,length((p-vec2(-.95,1.08))*vec2(.75,1.25))+.16*(fbm(p*6.)-.5));c=mix(c,vec3(.82,.90,.97)*(.8+.3*b),ic);}
   else if(P==1){vec2 g=p*2.6+fbm(p*2.)*.8,i=floor(g);float m1=9.,m2=9.;for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){vec2 o=i+vec2(float(x),float(y));float e=length(g-o-.5-(vec2(h1(o),h1(o+4.))-.5)*.8);if(e<m1){m2=m1;m1=e;}else if(e<m2)m2=e;}float ck=smoothstep(.02,.09,m2-m1);c=mix(vec3(.36,.20,.085),vec3(.50,.31,.145),a)*(.6+.65*b)*mix(.32,1.,ck);n=normalize(n+vec3(0.,0.,.8));}
   else{c=mix(vec3(.17,.16,.152),vec3(.30,.285,.265),a)*(.62+.6*b)*(.88+.2*f);}
   sh=1.-clamp(-cr.x*.35-c2.x*.5,0.,.35);}
  float ao=1.;vec2 dd=p-S;if(col.a>1.)ao=1.-.55*smoothstep(col.a-1.,(col.a-1.)*.3,length(dd));vec3 L=normalize(SD);float df=max(dot(n,L),0.)*1.35;vec3 o=c*(key(P)*df*sh*mix(1.,.35,st)+amb(P));o=mix(o,haz(P,st),(1.-exp(-max(length(E-w)-2.2,0.)*(P==2?.0:.32+st*.8)))*1.);gl_FragColor=vec4(tone(o),1.);return;}
 /* 19: نفثة غبار، 21: ظل ناعم، 22: قبة الحماية */
 if(k==19){float r=length(l.xy);vec2 q=l.xy*vec2(1.,1.6)+F.z*17.;float n=fbm(q*1.4-vec2(T*S.x,0.)),n2=fbm(q*1.4-vec2(T*S.x,0.)+vec2(-.15,.18));float a=smoothstep(1.,.3,r+.8*(.5-n))*col.a;vec3 c=tone(col.rgb*(.55+1.1*clamp(.5+(n-n2)*2.6+l.y*.3,0.,1.)));gl_FragColor=vec4(c*a,a);return;}
 if(k==21){float a=pow(max(1.-length(l.xy),0.),1.4)*col.a;gl_FragColor=vec4(0.,0.,0.,a);return;}
 if(k==22){if(dot(N,V)<0.)N=-N;float fr=pow(1.-max(dot(N,V),0.),2.6);vec2 q=vec2(atan(l.y,l.x)*5.1,l.z*8.);float rw=floor(q.y);vec2 g=vec2(fract(q.x+.5*mod(rw,2.))-.5,fract(q.y)-.5);float hx=max(abs(g.x)*1.15,abs(g.x)*.58+abs(g.y));float e=smoothstep(.46,.52,hx);float im=st*pow(max(fbm(l.xy*4.+vec2(-T*2.,T)),0.),4.)*2.2;vec3 L=normalize(SD);float sp=pow(max(dot(N,normalize(L+V)),0.),70.);vec3 c=vec3(.38,.72,1.)*(fr*.34+e*.075+im*.45)+vec3(1.)*sp*.45;float a=clamp(fr*.20+e*.03+im*.16+sp*.3,0.,.7)*col.a;gl_FragColor=vec4(c*col.a,a);return;}
 if(k==23){/* زجاج البيت الزراعي */if(dot(N,V)<0.)N=-N;float fr=pow(1.-max(dot(N,V),0.),2.4);vec3 L=normalize(SD);float sp=pow(max(dot(N,normalize(L+V)),0.),60.);vec3 c=vec3(.75,.9,1.)*(fr*.5+.03)+vec3(1.)*sp*.8+col.rgb*.10;float a=clamp(.10+fr*.4+sp*.5,0.,.85);gl_FragColor=vec4(c,a);return;}
 if(k==24){/* نافذة أو مصباح مضيء */vec3 c=col.rgb*col.a*(.85+.15*sin(l.x*40.));gl_FragColor=vec4(tone(c),1.);return;}
 /* 0: مواد. S.x معدنية، S.y: 0 طلاء مغبر، 1 صخر، 2 خلايا شمسية، 3 نبات */
 vec3 c=pow(col.rgb,vec3(2.2));float ro=col.a,me=S.x;vec3 L=normalize(SD);
 if(S.y>.5&&S.y<1.5){vec3 g=vec3(ns(l.yz*7.),ns(l.zx*7.+4.),ns(l.xy*7.+8.))-.5;N=normalize(N+g*.9);c*=.6+.8*fbm(l.xy*4.+l.z*3.);}
 else if(S.y>1.5&&S.y<2.5){vec2 g=l.xy*vec2(6.,4.)*.5,f=fract(g);float e=step(.06,f.x)*step(.06,f.y);c=mix(vec3(.45,.47,.5),mix(vec3(.012,.028,.10),vec3(.03,.065,.20),h1(floor(g))),e);me=.25;ro=.22;}
 else if(S.y>2.5){c*=.55+.9*ns(l.xy*31.+l.z*17.);}
 else{float du=smoothstep(.35,.75,fbm(l.xy*13.+l.z*9.))*smoothstep(-.4,.9,N.z)*.42;vec3 dc=P==0?vec3(.42,.19,.09):P==1?vec3(.42,.27,.12):P==2?vec3(.22,.21,.20):vec3(.5,.4,.3);c=mix(c,dc,du);me*=1.-du;ro=mix(ro,.95,du);}
 vec3 H=normalize(L+V),R=reflect(-V,N);float df=max(dot(N,L),0.),nh=max(dot(N,H),0.),fr=pow(1.-max(dot(N,V),0.),5.),q=2./(ro*ro*ro*ro+.002);vec3 f0=mix(vec3(.04),c,me),fs=f0+(max(vec3(1.-ro),f0)-f0)*fr;vec3 ky=key(P)*mix(1.,.35,st);vec3 en=mix(amb(P)*.35,haz(P,st)*1.5+(P==2?vec3(.02):vec3(.05)),smoothstep(-.2,.3,R.z));
 vec3 o=c*(1.-me)*(ky*df+amb(P)*(.75+.45*N.z)+vec3(.10,.05,.03)*(1.-N.z))+ky*df*fs*pow(nh,q)*(q+8.)*.035+en*fs*1.2;
 o=mix(o,haz(P,st),1.-exp(-max(length(E-w)-2.4,0.)*(P==2?0.:.22+st*.75)));gl_FragColor=vec4(tone(o),1.);}`,build);
const{lathe,rod,bar,dome,lump}=KIT,tank=(o,r,h,C)=>lathe(o,[[0,0],[r,0],[r,h],...dome(r,h,6).map(p=>[p[0],h+(p[1]-h)*.55,1])],28,C);
function build(){let o=[];bar(o,[0,0,0],[1,1,1]);store('cbx',o);
 for(let i=0;i<4;i++)lump('ck'+i,i*13+5,.24,[1,.85+.1*i,.62],26,14);
 /* هواء: خزانان وأنابيب ومولّد أكسجين */
 o=[];tank(o,.058,.2,[-.055,.03,.03]);tank(o,.058,.2,[.075,.03,.03]);lathe(o,[[0,0],[.035,0],[.035,.1],[.02,.12],[.02,.17],[.028,.18]],20,[.01,-.085,.03]);store('c0a',o);
 o=[];for(const x of[-.055,.075]){lathe(o,[[.0585,.1],[.0615,.1],[.0615,.135],[.0585,.135]],28,[x,.03,.03]);for(let k=0;k<3;k++){const a=k*TAU/3+.4;rod(o,[x+.055*Math.cos(a),.03+.055*Math.sin(a),0],[x+.055*Math.cos(a),.03+.055*Math.sin(a),.05],.006)}}store('c0b',o);
 o=[];rod(o,[-.055,.03,.26],[.075,.03,.26],.007);rod(o,[.01,.03,.26],[.01,-.03,.26],.007);rod(o,[.01,-.03,.26],[.01,-.085,.16],.007);bar(o,[.01,-.085,.02],[.055,.04,.02]);bar(o,[.09,-.08,.035],[.028,.028,.035]);store('c0c',o);
 /* ماء: حفّارة وخزان */
 o=[];lathe(o,[[0,-.11],[.066,-.11],[.066,.11],[0,.11]],28,[-.045,.02,.085],[[0,1,0],[0,0,1],[1,0,0]]);store('c1a',o);
 o=[];for(let i=0;i<4;i++){const a=i*TAU/4+.78,c=Math.cos(a),s=Math.sin(a);rod(o,[.1+c*.05,-.04+s*.05,0],[.1+c*.012,-.04+s*.012,.29],.0045);for(let j=0;j<3;j++){const b=a+TAU/4,r=z=>.05-.038*z/.29,z=.05+j*.08;rod(o,[.1+c*r(z),-.04+s*r(z),z],[.1+Math.cos(b)*r(z+.07),-.04+Math.sin(b)*r(z+.07),z+.07],.0028,5)}}rod(o,[.1,-.04,0],[.1,-.04,.31],.008);lathe(o,[[0,0],[.018,0],[.018,.03],[0,.03]],14,[.1,-.04,.29]);bar(o,[-.045,.02,.015],[.09,.05,.015]);rod(o,[.06,.02,.06],[.1,-.03,.03],.007);store('c1b',o);
 o=[];for(const x of[-.1,.0])lathe(o,[[.0665,-.012],[.069,-.012],[.069,.012],[.0665,.012]],28,[x,.02,.085],[[0,1,0],[0,0,1],[1,0,0]]);store('c1c',o);
 /* غذاء: بيت زراعي زجاجي */
 const hc=(o,r,x0,x1)=>{const n=22,q=(i,x)=>{const a=i/n*Math.PI,c=Math.cos(a),s=Math.sin(a);return[[x,r*c,r*s],[0,c,s]]};for(let i=0;i<n;i++)tri(o,q(i,x0),q(i+1,x0),q(i+1,x1),q(i,x0),q(i+1,x1),q(i,x1));for(const x of[x0,x1])for(let i=0;i<n;i++){const m=[x<0?-1:1,0,0];tri(o,[[x,0,0],m],[q(i,x)[0],m],[q(i+1,x)[0],m])}};
 o=[];hc(o,.115,-.16,.16);store('c2g',o);o=[];for(let j=0;j<=4;j++){const x=-.16+j*.08;for(let i=0;i<12;i++){const f=i=>{const a=i/12*Math.PI;return[x,.117*Math.cos(a),.117*Math.sin(a)]};rod(o,f(i),f(i+1),.0045,6)}}for(const a of[.5,1.05,2.1,2.64])rod(o,[-.16,.117*Math.cos(a),.117*Math.sin(a)],[.16,.117*Math.cos(a),.117*Math.sin(a)],.003,5);bar(o,[0,0,.008],[.17,.122,.008]);bar(o,[.175,0,.045],[.02,.035,.045]);store('c2f',o);
 o=[];for(const y of[-.06,0,.06])bar(o,[0,y,.022],[.14,.02,.01]);store('c2s',o);o=[];{const r=rnd(8);for(const y of[-.06,0,.06])for(let i=0;i<9;i++){const x=-.125+i*.031,h=.022+r()*.03;for(let k=0;k<3;k++){const a=r()*7;rod(o,[x,y,.03],[x+Math.cos(a)*.014,y+Math.sin(a)*.012,.03+h],.0055,4)}}}store('c2p',o);
 /* طاقة: ألواح شمسية وبطاريات */
 o=[];for(const[x,y]of[[-.085,.055],[.085,.055],[0,-.075]]){rod(o,[x,y,0],[x,y,.12],.007);bar(o,[x,y,.004],[.03,.03,.004]);rod(o,[x-.06,y,.12],[x+.06,y,.12],.005)}bar(o,[.12,-.085,.03],[.03,.025,.03]);store('c3b',o);
 /* سكن: قبة ووحدتان أسطوانيتان وغرفة معادلة الضغط */
 o=[];lathe(o,[[.1,0],[.104,.0],[.104,.05,1],...dome(.104,.05,9)],40);lathe(o,[[0,-.0],[.045,0],[.045,.12],[0,.12]],24,[.085,.03,.052],[[0,1,0],[0,0,1],[1,0,0]]);lathe(o,[[0,-.0],[.038,0],[.038,.075],[0,.075]],24,[-.02,-.09,.045],[[1,0,0],[0,0,1],[0,-1,0]]);store('c4a',o);
 o=[];lathe(o,[[.1045,.045],[.108,.045],[.108,.056],[.1045,.056]],40);lathe(o,[[.045,.115],[.049,.115],[.049,.125],[0,.125]],24,[.085,.03,.052],[[0,1,0],[0,0,1],[1,0,0]]);lathe(o,[[.038,.07],[.042,.07],[.042,.08],[0,.08]],24,[-.02,-.09,.045],[[1,0,0],[0,0,1],[0,-1,0]]);rod(o,[-.05,.05,.12],[-.05,.05,.22],.003);lathe(o,[[0,0],[.03,.014,1],[.034,.02,1]],18,[-.05,.05,.2],basis([-.4,-.3,.8]));for(let i=0;i<6;i++){const a=i*TAU/6;rod(o,[.103*Math.cos(a),.103*Math.sin(a),0],[.115*Math.cos(a),.115*Math.sin(a),-.01],.006)}store('c4b',o);
 o=[];for(let i=0;i<14;i++){const a=i*TAU/14+.12;if(Math.abs(a-.3)<.35||Math.abs(a-4.5)<.33)continue;const e=.42,c=Math.cos(a),s=Math.sin(a),n=[c*Math.cos(e),s*Math.cos(e),Math.sin(e)],p=[.1055*n[0],.1055*n[1],.05+.1055*n[2]];lathe(o,[[0,.0],[.0095,0]],4,p,basis(n,[0,0,1]))}lathe(o,[[0,0],[.016,0]],16,[.2115,.03,.052],[[0,1,0],[0,0,1],[1,0,0]]);store('c4w',o);
 o=[];lathe(o,dome(1,0,18),64);store('cdm',o);
 /* مركبة متجولة، ورائدة فضاء */
 o=[];bar(o,[0,0,.05],[.06,.035,.012]);bar(o,[-.02,0,.075],[.03,.028,.016]);rod(o,[.04,0,.06],[.04,0,.12],.004);bar(o,[.043,0,.125],[.01,.014,.007]);store('rva',o);o=[];for(const x of[-.05,0,.05])for(const y of[-.045,.045])lathe(o,[[0,-.01],[.02,-.01],[.02,.01],[0,.01]],16,[x,y,.02],[[1,0,0],[0,0,1],[0,1,0]]);store('rvw',o);
 o=[];lathe(o,[[0,.028],[.012,.03,1],[.0135,.05,1],[.011,.062,1],[0,.064]],14);for(const s of[-1,1]){rod(o,[s*.006,0,.032],[s*.007,0,.0],.0055,8);rod(o,[s*.012,0,.057],[s*.019,-.004,.036],.004,7)}bar(o,[0,.012,.048],[.009,.006,.013]);lathe(o,[[0,0],[.0085,.003,1],[.0098,.009,1],[.0085,.016,1],[0,.019]],14,[0,0,.062]);store('asa',o);o=[];lathe(o,[[0,.0],[.007,.0,1],[.005,.003,1],[0,.0045]],12,[0,-.0075,.0715],basis([0,-1,.05]));store('asv',o)}
const MS=1.5,D=[['صلب','63 تحت الصفر','رقيق'],['صلب','472 درجة','كثيف خانق'],['صلب','425 درجة نهارًا','لا يوجد'],['لا سطح صلب','بارد جدًا','غاز فقط']],SL=[[-.6,.02],[-.36,.56],[.32,-.46],[.6,.3],[.05,.12],[0,0]],BG=['#6b3a20','#7a4a18','#1a1918','#7c5a3e'];
/* لكل كوكب ولكل نقص: [الحل المناسب، سببه، الحل غير المناسب، سببه، وصف الخطر إن اختلف] */
const FIX=[
 [/* المريخ */
  ['نستخلص الأكسجين من غلاف المريخ','معظم غلافه ثاني أكسيد الكربون، وقد استخلصت منه مركبة بيرسيفيرنس الأكسجين فعلًا.','نتنفس هواء المريخ مباشرة','غلافه رقيق جدًا، ومعظمه ثاني أكسيد الكربون.'],
  ['نذيب الجليد عند القطبين','عند قطبيه جليد ماء، فعندكن مورد قريب.','ننتظر المطر','لا ينزل على المريخ مطر.'],
  ['نزرع داخل السكن في تربة مغسولة','في تربة المريخ أملاح ضارة، فتُغسل بالماء قبل الزراعة.','نزرع خارج السكن','البرد الشديد والغلاف الرقيق يقتلان النبات.'],
  ['نشغّل مولّدًا نوويًا صغيرًا','يعمل ليلًا وفي عواصف الغبار، ومركبة كيوريوسيتي تعمل بمثله.','نكتفي بمرايا تجمع ضوء الشمس','عواصف الغبار على المريخ قد تحجب الضوء أيامًا طويلة.'],
  ['نسكن في كهف تحت السطح','الصخور تعزل برد المريخ وتخفف الأشعة.','نسكن في خيمة عادية','الحرارة 63 تحت الصفر، والخيمة لا تحفظ الدفء ولا الهواء.','لا يوجد مكان يقي من البرد الشديد.'],
  ['نغطي السكن بطبقة سميكة من التربة','التربة تحجب جزءًا كبيرًا من الأشعة، وهي متوافرة حولكن.','نعتمد على غلاف المريخ','غلافه رقيق، فلا يوقف الأشعة.','وصلت الأشعة والغبار إلى الفريق.']],
 [/* الزهرة */
  ['نفصل الأكسجين عن غلاف الزهرة','غلافها كثيف جدًا ومعظمه ثاني أكسيد الكربون، والأكسجين جزء منه.','نفتح السكن ليدخل الهواء','الغلاف خانق وضاغط، فلا يصلح للتنفس.'],
  ['نحمل الماء من الأرض ونعيد تدويره','لا مورد ماء على سطح الزهرة، فيجب تدوير كل قطرة.','نبحث عن جليد عند القطبين','حرارة الزهرة 472 درجة، فلا يبقى على سطحها جليد.'],
  ['نحمل طعامًا مجففًا في مخزن مبرّد','الطعام المجفف خفيف ويبقى طويلًا، والتبريد يحفظه من الحر.','نزرع خارج السكن لأن الجو دافئ','حرارة 472 درجة تحرق أي نبات.'],
  ['نستعمل بطاريات تتحمل الحرارة العالية','يطوّر العلماء بطاريات تعمل في حرارة الزهرة، وعمرها محدود.','نضيف ألواحًا شمسية على السطح','غيوم الزهرة الكثيفة تحجب معظم ضوء الشمس.'],
  ['نسكن في منطاد فوق السطح الحار','على ارتفاع نحو 55 كيلومترًا تقترب الحرارة من حرارة الأرض. لكن الغيوم هناك حمضية.','نسكن في كهف تحت السطح','الصخور هناك حارة أيضًا، فالكهف لا يبرّد.','لا يوجد مكان يقي من الحر الشديد.'],
  ['نبني جدارًا سميكًا يعزل الحر ويتحمل الضغط','أكبر خطرين على الزهرة هما الحرارة والضغط، والجدار يعالجهما.','نغطي السكن بتربة الزهرة','التربة هناك حارة، ولا تمنع ضغط الغلاف.','ضغط الغلاف الكثيف والحرارة أتلفا المستعمرة.']],
 [/* عطارد */
  ['نستخلص الأكسجين من الصخور','الأكسجين موجود داخل معادن الصخور، ويمكن فصله بالتسخين والكهرباء.','نستخلص الأكسجين من غلاف عطارد','ليس لعطارد غلاف يكفي لذلك.'],
  ['نجمع الجليد من الفوهات المظللة عند القطب','توجد أدلة على جليد في فوهات لا تصلها الشمس أبدًا.','نجمع الجليد من السطح المشمس','حرارة النهار أكثر من 400 درجة، فلا يبقى جليد.'],
  ['نزرع داخل السكن بضوء المصابيح','ليل عطارد يستمر نحو 88 يومًا أرضيًا، والمصابيح تعوّض الضوء.','نزرع خارج السكن تحت الشمس','لا هواء هناك، والحرارة نهارًا أكثر من 400 درجة.'],
  ['نضع مرايا تجمع ضوء الشمس عند القطب','ضوء الشمس عند عطارد أقوى منه عند الأرض بنحو 7 مرات.','نستعمل مراوح تدور بالرياح','لا رياح بلا غلاف جوي.'],
  ['نسكن تحت السطح قرب القطب','تحت السطح لا يصل حر النهار ولا برد الليل.','نسكن على السطح المشمس','الحرارة أكثر من 400 درجة نهارًا، ثم تهبط ليلًا إلى نحو 180 تحت الصفر.','لا يوجد مكان يقي من حر النهار وبرد الليل.'],
  ['نبني داخل فوهة مظللة قرب القطب','حافة الفوهة تحجب ضوء الشمس وأشعتها المباشرة.','نحيط السكن بجدار من الجليد في الشمس','حر النهار يحوّل الجليد إلى بخار.','وصلت أشعة الشمس القوية إلى الفريق، فلا غلاف يحمي.']]],
ON=['على المريخ','على الزهرة','على عطارد','على المشتري'],
RULE='معكن خمس وحدات من ست، فسينقصكن شيء <b>دائمًا</b>. فكّرن: أي نقص يمكنكن علاجه؟';
/* القرار الأنسب لكل كوكب: الوحدة التي نستغني عنها، والسبب */
const BEST=[[5,'تربة المريخ قريبة وكثيرة، وتغطية السكن بها تحجب جزءًا كبيرًا من الأشعة. أما الوحدات الخمس فتعويضها أصعب.'],
 [3,'الحماية هنا ضرورية جدًا: حرارة 472 درجة وضغط شديد. أما الطاقة فتعوّضها مؤقتًا بطاريات تتحمل الحر.'],
 [3,'عطارد قريب جدًا من الشمس، فتكفي مرايا تجمع ضوءها القوي. أما الحماية فضرورية: لا غلاف يقي من الإشعاع ولا من تقلب الحرارة.'],null];
const best=A=>{const e=$('bst');if(!e)return;const b=BEST[A.p];e.hidden=false;
 if(!b){e.innerHTML='<b>القرار الأنسب على المشتري: لا نبني هنا.</b><br>هو كوكب غازي بلا سطح صلب، فتغوص المستعمرة مهما كانت وحداتها.';return}
 const set_=MO.map(m=>m[0]).filter((_,i)=>i!==b[0]).join(' + '),ok=A.miss()===b[0];
 e.innerHTML=ar(`<b>${ok?'أحسنتن! هذا هو القرار الأنسب '+ON[A.p]:'القرار الأنسب '+ON[A.p]}:</b><br>${set_}<br><b>نستغني عن وحدة ال${MO[b[0]][0]}. لماذا؟</b> ${b[1]}`)+(ok?'':'<button id="bb" style="width:100%;margin-top:8px">جرّبن هذا القرار</button>');
 if(!ok)$('bb').onclick=()=>{const m=A.miss();A.u[m]=A.u[b[0]].slice?[...A.u[b[0]]]:{...A.u[b[0]]};delete A.u[b[0]];if(!A.u[m][2]&&A.u[m][2]!==0)A.u[m][2]=0;A.fail=-1;A.paint();A.tell()}};
const msg=t=>{const e=$('msg');if(e)e.innerHTML=ar(t)};
const old=A12.draw,oT=A12.test,oC=A12.choose,oP=A12.pick,oTk=A12.tick,U1=[1,1,1],c4=(h,a)=>[...hex(h),a];
const RK=p=>{const r=rnd(70+p*9),L=[];for(let i=0;i<34;i++){const a=r()*TAU,q=i<9?.98+r()*.2:1.2+r()*1.3,s=(i<9?.018:.03)+r()*r()*.11;L.push([q*Math.cos(a),q*Math.sin(a),s,i%4,r()*TAU])}return L},RKS=[RK(0),RK(1),RK(2)];
Object.assign(A12,{fx:A0.fx,size:2.7,orig:[0,.1,.18],pitch:1.13,yaw:-.18,
 grabs(){return stepNow?.k==='explore'&&K.P?Object.entries(this.u).filter(([k])=>+k!==5).map(([k,q])=>({p:[q[0],q[1],.1],r:.15,drag:(x,y)=>{const r=Math.hypot(x,y),m=r>.92?.92/r:1,X=x*m,Y=y*m;for(const[j,b]of Object.entries(this.u))if(j!==k&&+j!==5&&Math.hypot(X-b[0],Y-b[1])<.36)return;q[0]=X;q[1]=Y}})):[]},
 choose(i){if(mode==='ar'||!K.P)return oC.call(this,i);if(this.u[i]){delete this.u[i];this.sel=-1;this.fail=-1;this.paint();this.tell();return}if(Object.keys(this.u).length>=5){msg('معكن خمس وحدات. لتبديل وحدة، اضغطن أولًا على التي تردن إزالتها.');return}
  let[x,y]=SL[i];if(i!==5)for(let k=0;k<30;k++)for(const[j,b]of Object.entries(this.u)){if(+j===5)continue;const d=Math.hypot(x-b[0],y-b[1]);if(d<.4){const a=d?Math.atan2(y-b[1],x-b[0]):k;x=b[0]+.41*Math.cos(a+.15);y=b[1]+.41*Math.sin(a+.15)}}
  const r=Math.hypot(x,y);if(r>.92){x*=.92/r;y*=.92/r}this.u[i]=[x,y,0];this.fail=-1;this.paint();this.tell()},
 pick(n){oP.call(this,n);this.fail=-1;[0,1,2].forEach(j=>set('d'+j,ar(D[n][j])));set('nt',['وعند قطبيه جليد.','وغلافه يحبس الحرارة.','وليله شديد البرودة.','لا شيء صلب نبني عليه.'][n]);this.tell();PL.forEach((p,i)=>{const b=$('p'+i);if(b)b.textContent=p[0]+(this.vis[i]?' ✓':'')})},
 miss(){return MO.findIndex((_,k)=>!this.u[k])},
 tell(){this.win=0;if($('bst'))$('bst').hidden=true;this.ask(0);const n=Object.keys(this.u).length;msg(n<5?RULE:`اكتملت الوحدات ${ON[this.p]}، وينقصكن: <b>${MO[this.miss()][0]}</b>. أطلقن العاصفة لترين أثر ذلك.`)},
 ask(on){const e=$('fx');if(!e)return;e.innerHTML='';$('tst').hidden=!!on;if(!on)return;const i=this.fail,F=FIX[this.p][i],L=[[F[0],F[1]],[F[2],F[3]+' جرّبن الحل الآخر.']],o=(i+this.p)%2?[1,0]:[0,1];o.forEach(k=>{const b=document.createElement('button');b.textContent=L[k][0];b.onclick=()=>{if(k){b.disabled=true;msg(L[1][1]);snd.play('again')}else{this.win=1;this.fail=-1;this.ask(0);$('tst').hidden=false;msg('<b>نجت المستعمرة!</b> '+L[0][1]+`<br>هل يصلح هذا العلاج على كوكب آخر؟`);best(this);snd.play('all')}};e.append(b)})},
 test(){this.win=0;if($('bst'))$('bst').hidden=true;this.ask(0);oT.call(this);if(this.storm>0){this.storm=4.2;this.fail=this.miss();msg(this.p===3?'العاصفة بدأت، والمستعمرة تغوص...':'العاصفة بدأت! راقبن المستعمرة.')}},
 tick(dt){const was=this.storm>0;oTk.call(this,dt);if(this.storm<0)this.storm=0;if(was&&this.storm<=0&&this.fail>=0&&stepNow?.k==='explore'){if(this.p===3)msg('<b>غاصت المستعمرة في الغاز.</b> لا وحدة تعوّض غياب السطح الصلب. اخترن كوكبًا آخر.'),best(this);else{msg(`<b>${ON[this.p]} بلا ${MO[this.fail][0]}:</b> ${FIX[this.p][this.fail][4]||MO[this.fail][1]} ما العلاج الذي يناسب هذا الكوكب؟`);this.ask(1)}}},
 draw(){if(!K.ready())return old.call(this);const p=this.p,J=p===3,AR_=mode==='ar',t0=this._t===undefined?now:this._t,dt=clamp(now-t0,0,.1);this._t=now;const tg=this.storm>.8?1:this.storm>0?this.storm/.8:0;this.sm=(this.sm||0)+clamp(tg-(this.sm||0),-dt*1.6,dt*1.6);const sm=this.sm;KIT.stage(0,BG[p]);
  if(!anchored){const s=KIT.side(),q=view.h/view.w;size=s?2.6:2.75+clamp(.95-q,0,.4)*1.6;orig=[0,.1,s?.2:.3]}
  const F0=[p,sm,0,AR_?1:0];K.F=()=>F0;const put=K.put,m=(id,O,c,ro,me,kd=0)=>put(id,0,O,c4(c,ro),[me,kd]);
  if(!AR_)K.sky(17);else G.shadow(0,0,1.2);put('quad',18,mat([0,0,0],AR_?[1.3,1.3,1]:[9,9,1]),[1,1,1,1]);
  const sh=(x,y,r,a=.6,z=.004)=>{if(!J)put('quad',21,mat([x+r*.16,y-r*.2,z],[r,r,1]),[0,0,0,a],[0,0],F0,1)};
  if(!J){for(const[x,y,s,i,a]of RKS[p]){if(AR_&&Math.hypot(x,y)>1.1)continue;const c=Math.cos(a),n=Math.sin(a);m('ck'+i,mat([x,y,s*.18],[s,s,s],[[c,n,0],[-n,c,0],[0,0,1]]),['#7a4028','#74492a','#7c7770'][p],.9,0,1)}
   {const a=now*.07,x=1.08*Math.cos(a),y=1.08*Math.sin(a),B=[[-Math.sin(a),Math.cos(a),0],[-Math.cos(a),-Math.sin(a),0],[0,0,1]];sh(x,y,.1,.5);m('rva',mat([x,y,0],[1.15,1.15,1.15],B),'#e9e6df',.45,.1);m('rvw',mat([x,y,0],[1.15,1.15,1.15],B),'#2a2826',.8,0)}
   for(const[x,y,a]of[[-.12,-.34,.5],[-.3,-.42,-.6]]){if(Object.entries(this.u).some(([k,q])=>+k!==5&&Math.hypot(q[0]-x,q[1]-y)<.17))continue;const c=Math.cos(a),n=Math.sin(a),O=mat([x,y,.0],[1.35,1.35,1.35],[[c,n,0],[-n,c,0],[0,0,1]]);sh(x,y,.035,.6);m('asa',O,'#f3f2ee',.5,0);m('asv',O,'#c98a22',.12,.95)}}
  const nw=!KIT.side()&&view.w<600;const dark=!this.u[3]&&this.fail===3,lit=dark?.12:1;
  for(const[k,q]of Object.entries(this.u)){const s=q[2],i=+k,e=1-Math.pow(1-s,3),wb=sm*.006*Math.sin(now*31+i*2),z=J?-.52*this.sink*s:(1-e)*.7,[x,y]=q,O=mat([x+wb,y,z],[MS,MS,MS]);
   if(i===5){put('cdm',22,mat([0,0,J?z:0],[1.04*e+.001,1.04*e+.001,.68*e+.001]),[1,1,1,1],[0,0],F0,1);continue}
   sh(x,y,.31,.62*e);
   if(i===0){m('c0a',O,'#eef1f2',.35,0);m('c0b',O,'#1f6fb8',.4,.1);m('c0c',O,'#9aa2a8',.4,.7);if(s>=1&&!J)for(let j=0;j<3;j++){const u=(now*.35+j/3)%1;put('quad',19,mat([x+.016+u*.03,y-.127,z+.31+u*.18],[.03+u*.06,.03+u*.06,1],KIT.face()),[.8,.85,.9,.4*(1-u)],[.2,0],[p,sm,j*.3,0],1)}}
   if(i===1){m('c1a',O,'#c4d6e2',.25,.6);m('c1c',O,'#2d86c8',.4,.1);m('c1b',O,'#c9cdd0',.4,.6)}
   if(i===2){m('c2s',O,'#4a2e1c',.95,0);m('c2p',O,'#58b04a',.7,0,3);m('c2f',O,'#e8ecee',.35,.3);G.glow([x,y,z+.07],.2,'#ff6fd0',.3*lit);put('c2g',23,O,[1,.55,.9,1],[0,0],F0,1)}
   if(i===3){m('c3b',O,'#a7aeb4',.4,.7);for(const[a,b]of[[-.085,.055],[.085,.055],[0,-.075]]){const c=Math.cos(.62),n=Math.sin(.62),B=[[1,0,0],[0,c,-n],[0,n,c]];put('quad',0,mat([x+wb+a*MS,y+b*MS,z+.127*MS],[.083*MS/1.12,.055*MS/1.12,1],B),[1,1,1,.22],[.25,2]);m('cbx',mat([x+wb+a*MS,y+b*MS,z+.124*MS],[.086*MS/1.12,.058*MS/1.12,.0025],B),'#d2d6d9',.4,.7)}}
   if(i===4){m('c4a',O,'#f1f0eb',.42,0);m('c4b',O,'#59636b',.4,.5);put('c4w',24,O,dark?[.05,.06,.08,1]:[1,.74,.36,2.4]);if(!dark)G.glow([x+.1,y-.1,z+.1],.16,'#ffc978',.25)}
   if(i!==5&&s>.9&&!(this.storm>1)&&!(J&&this.sink>.5)&&!(nw&&(this.fail>=0||this.win)))G.label('m'+i,[x,y,z+(i===1?.54:i===4?.38:.44)],MO[i][0],this.fail>=0?'':'ok');
   if(s<1&&!J)for(let j=0;j<6;j++){const a=j*1.05,u=s;put('quad',19,mat([x+Math.cos(a)*.22*u,y+Math.sin(a)*.22*u,.03],[.1*u+.02,.07*u+.02,1],KIT.face()),[...V.mul(hex(BG[p]),1.3),.5*(1-u)],[.3,0],[p,sm,j*.2,0],1)}}
  /* العاصفة، وما كشفته */
  if(sm>.02){const C=[[.62,.30,.13],[.70,.42,.13],[.75,.62,.30],[.62,.44,.28]][p],f=KIT.face();for(let i=0;i<20;i++){const r=(i*.618)%1,r2=(i*.377)%1,x=((now*(1.1+r*.7)+i*.29)%4.4)-2.2;if(AR_&&Math.abs(x)>1.1)continue;const y=-1+2.1*r2,z=.1+.75*r;put('quad',19,mat([x,y,z],[.62,.27,1],f),[...C,sm*(p===2?.16:.42)*(1-Math.abs(x)/2.3)],[1.4,0],[p,sm,r,0],1)}G.points('dust',[Math.sin(now*3)*.1,0,.05],1.15,spinB(0,now*2.4),.03,sm*.7)}
  if(this.fail>=0&&this.storm<=1.4&&stepNow?.k==='explore'){const i=this.fail,b=.5+.5*Math.sin(now*7),h=this.u[4]||[0,0];G.glow([h[0],h[1],.3],.3,'#ff3a1a',.25+.45*b);G.label('fl',[h[0],h[1],J?.55:.52],J?'غاصت المستعمرة!':'ينقصكن: '+MO[i][0],'hot')}
  if(this.win&&stepNow?.k==='explore'){const h=this.u[4]||[0,0];G.glow([h[0],h[1],.25],.5,'#57d39b',.3+.12*Math.sin(now*3));G.label('fl',[h[0],h[1],.62],'نجت المستعمرة!','ok')}
  if(this.sel>=0&&AR_&&anchored){const c=center();if(c&&Math.hypot(...c)<1.2)G.ring([c[0],c[1],.03],.13,.03,'#ff5c29')}}});
const s=A12.steps[0];s.q='اخترن كوكبًا، وابنين بخمس وحدات من ست.';
s.ui=`<div class="row t c4">${PL.map((p,i)=>`<button id="p${i}">${p[0]}</button>`).join('')}</div><div class="dt">${['السطح','الحرارة','الغلاف'].map((t,i)=>`<span><small>${t}</small><b id="d${i}"></b></span>`).join('')}</div><p class="s" id="nt" style="margin:4px 0 8px"></p><div class="mods">${MO.map((m,i)=>`<button id="u${i}">${m[0]}</button>`).join('')}</div><p class="box" style="margin:8px 0;min-height:3.9em"><b id="left"></b><br><span id="msg" role="status"></span></p><div id="fx"></div><p class="box" id="bst" role="status" hidden style="margin:0 0 8px;border-inline-start:4px solid #1d6b4f"></p><div class="row t" style="margin-bottom:8px"><button id="put">ضعيها هنا</button><button id="tst">أطلقي العاصفة</button></div>`;
const oi=s.init;s.init=()=>{oi();A12.fail=-1;$('put').hidden=mode!=='ar'&&K.ready();A12.win=0;A12.tell()};
}
