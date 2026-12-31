/* ورشة المنظار بشكل واقعي: أنبوب مقطوع من أعلى على طاولة خشب، وعدسات زجاج، ومرايا، وضوء يجري.
   برنامج ألوان مستقل. وإن لم يعمل على الجهاز بقي المشهد البسيط القديم. */
"use strict";
{
const FSS=`precision highp float;varying vec3 vn,w,l;uniform int k;uniform vec4 col,F;uniform vec2 S;uniform float T;uniform vec3 E;
float h1(vec2 p){p=fract(p*vec2(.1031,.1030)+.137);p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){return ns(p)*.5+ns(p*2.1+3.1)*.27+ns(p*4.3+7.7)*.15+ns(p*8.9+1.3)*.08;}
const vec3 L=vec3(-.36,.42,.83);
vec3 tone(vec3 c){c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);return pow(clamp(c,0.,1.),vec3(.4545));}
/* غرفة الورشة كما تنعكس على المعدن والزجاج: مصباح دافئ ونافذة باردة */
vec3 env(vec3 d,float r){vec3 c=mix(vec3(.10,.065,.04),vec3(.05,.07,.11),smoothstep(-.4,.7,d.z));float a=dot(d,normalize(L));c+=vec3(1.,.82,.6)*smoothstep(.93-r*.55,.99,a)*(3.4-r*2.6);float wn=smoothstep(.12+r*.4,.0,abs(d.x-.45))*smoothstep(.05,.3,d.z)*smoothstep(.98,.7,d.z);c+=vec3(.55,.75,1.)*wn*(1.1-r*.7);c+=vec3(.5,.45,.4)*smoothstep(.10+r*.3,.0,abs(d.y+.62))*smoothstep(.2,.5,d.z)*.8;return c;}
void main(){vec3 N=normalize(vn),V=normalize(E-w);
 /* 1: شعاع ضوء. F.x بداية الطول، F.y طوله */
 if(k==1){float y=l.y,s=F.x+(l.x+1.)*.5*F.y;float p=fract(s*2.6-T*.75);float pu=smoothstep(0.,.5,p)*smoothstep(1.,.62,p);float g=exp(-y*y*26.)*1.1+exp(-y*y*4.)*.34;vec3 c=mix(vec3(1.,.72,.26),vec3(1.,.95,.8),exp(-y*y*30.))*g*(.55+.85*pu)*col.a;gl_FragColor=vec4(c,g*.35*col.a);return;}
 /* 2: امتلاء حزمة الضوء بين S.x و S.y */
 if(k==2){float u=(l.x+1.)*.5,h=mix(S.x,S.y,u);float a=1.-smoothstep(h*.86,h*1.02+.002,abs(l.y)*F.z);a*=.075+.02/(h+.05);vec3 c=vec3(1.,.80,.42)*a*col.a;gl_FragColor=vec4(c,a*.3);return;}
 /* 3: وهج نقطة البؤرة */
 if(k==3){float r=length(l.xy);float a=exp(-r*r*40.)*1.3+pow(max(1.-r,0.),3.)*.55;a*=.88+.12*sin(T*4.);vec3 c=mix(vec3(1.,.45,.12),vec3(1.,.96,.85),exp(-r*r*46.))*a;gl_FragColor=vec4(c,a*.4);return;}
 /* 4: طاولة خشب */
 if(k==4){vec2 p=w.xy;if(F.z>.5&&(abs(p.x)>1.5||abs(p.y+.1)>1.05))discard;float pl=floor((p.y+7.)/.46),fy=fract((p.y+7.)/.46);vec2 q=vec2(p.x*.55+h1(vec2(pl,3.))*9.,p.y*5.+pl*7.);float g=fbm(q*vec2(1.6,1.)+fbm(q*vec2(.6,.9))*2.2),f=ns(vec2(p.x*5.+pl*3.,p.y*150.)),f2=fbm(vec2(p.x*2.,p.y*46.+pl));
  vec3 c=mix(vec3(.115,.055,.026),vec3(.30,.165,.08),g);c*=.72+.28*f+.35*(f2-.4);c*=.8+.35*h1(vec2(pl,8.));c*=1.-.8*smoothstep(.022,.004,min(fy,1.-fy));
  vec2 a=p-vec2(clamp(p.x,F.x,F.y),0.);vec2 o=a-vec2(.10,-.12);float sh=1.-.78*smoothstep(.46,.16,length(vec2(a.x,o.y)));sh*=1.-.5*smoothstep(.62,.3,length(a));
  if(col.r<5.){vec2 b=p-col.xy;sh*=1.-.6*smoothstep(col.z*1.5,col.z*.4,length((b-vec2(.05,-.06))*vec2(2.2,1.)));}
  float d=length(p-vec2(-.35,.35));vec3 li=vec3(2.1,1.5,.98)*(.10+.82*exp(-d*d*.5))*sh+vec3(.05,.07,.12);vec3 R=reflect(-V,normalize(vec3((f2-.5)*.12,(f-.5)*.1,1.)));vec3 o2=c*li+env(R,.62)*.035*sh;gl_FragColor=vec4(tone(o2),1.);return;}
 /* 5: زجاج */
 if(k==5){if(dot(N,V)<0.)N=-N;float nv=max(dot(N,V),0.),fr=.05+.95*pow(1.-nv,3.4);vec3 R=reflect(-V,N);vec3 e=env(R,.04);float rim=smoothstep(.80,1.,length(l.xy)/S.x);vec3 c=e*fr*1.25+vec3(.25,.62,.72)*(.07+.32*rim)+vec3(.40,.25,.75)*pow(max(dot(N,normalize(L+V)),0.),24.)*.45;c+=vec3(1.)*pow(max(dot(N,normalize(L+V)),0.),240.)*1.6;float a=clamp(.13+.45*fr+.25*rim,0.,.8);gl_FragColor=vec4(tone(c)*(.35+.65*a)+vec3(.02,.05,.06),a);return;}
 /* 0: معدن وطلاء. col.a الخشونة، S.x المعدنية، S.y: 1 مرآة، 2 حُبيبات ناعمة سوداء، 3 حلقات محززة */
 if(S.y<1.5&&S.y>.5&&dot(N,V)<0.)N=-N;vec3 c=pow(col.rgb,vec3(2.2));float ro=col.a,me=S.x;if(S.y>2.5){float a=atan(l.y,l.x);N=normalize(N+.35*sin(a*90.)*normalize(cross(N,vec3(1,0,0))+1e-4));}
 if(S.y<.5){float n=fbm(l.xy*30.+l.z*21.);ro=clamp(ro+(n-.5)*.12,.05,1.);c*=.93+.14*n;}
 float ax=0.;float occ=1.;if(S.y>1.5&&S.y<2.5){occ=.45+.55*smoothstep(-.34,.1,w.z-.3);}
 vec3 R=reflect(-V,N),H=normalize(L+V);float df=max(dot(N,L),0.),nh=max(dot(N,H),0.),fr=pow(1.-max(dot(N,V),0.),5.),p=2./(ro*ro*ro*ro+.002);vec3 f0=mix(vec3(.04),c,me),fs=f0+(max(vec3(1.-ro),f0)-f0)*fr;vec3 key=vec3(2.6,2.1,1.5);
 vec3 o=c*(1.-me)*(key*df+mix(vec3(.12,.085,.06),vec3(.26,.30,.42),N.z*.5+.5)*1.1)+key*df*fs*pow(nh,p)*(p+8.)*.035+env(R,ro)*fs*(1.15-ro*.4)*(S.y>.5&&S.y<1.5?1.:.9);
 if(S.y>.5&&S.y<1.5)o+=vec3(1.,.78,.42)*.16+vec3(.10,.13,.18);
 gl_FragColor=vec4(tone(o*occ),1.);}`;
let P4=null,U4={},bad=false;
const PH=1.85; /* نصف زاوية الجزء الباقي من الأنبوب بعد القطع */
const trough=(o,r0,r1,z0,z1,t,ph=PH,R0,R1)=>{/* أنبوب مقطوع: يتغير نصف قطره من r0 إلى r1، وسماكته t */const n=46,q=(i,z,r,g)=>{const a=(i/n*2-1)*ph,s=Math.sin(a),c=-Math.cos(a);return[[r*s,r*c,z],[g*s,g*c,0]]};
 for(let i=0;i<n;i++){const f=(z,Z,a,b,g)=>tri(o,q(i,z,a,g),q(i+1,z,a,g),q(i+1,Z,b,g),q(i,z,a,g),q(i+1,Z,b,g),q(i,Z,b,g));f(z0,z1,r0+t,r1+t,1);
  for(const[z,r,s]of[[z0,r0,-1],[z1,r1,1]]){const m=[0,0,s],A=q(i,z,r,1)[0],B=q(i+1,z,r,1)[0],C=q(i+1,z,r+t,1)[0],D=q(i,z,r+t,1)[0];tri(o,[A,m],[B,m],[C,m],[A,m],[C,m],[D,m])}}
 for(const e of[0,n]){const a=(e/n*2-1)*ph,g=e?1:-1,m=[Math.cos(a)*g,Math.sin(a)*g,0],p=(z,r)=>[[r*Math.sin(a),-r*Math.cos(a),z],m];tri(o,p(z0,r0),p(z1,r1),p(z1,r1+t),p(z0,r0),p(z1,r1+t),p(z0,r0+t))}};
const inner=(o,r0,r1,z0,z1,ph=PH)=>{const n=46,q=(i,z,r)=>{const a=(i/n*2-1)*ph,s=Math.sin(a),c=-Math.cos(a);return[[r*s,r*c,z],[-s,-c,0]]};for(let i=0;i<n;i++)tri(o,q(i,z0,r0),q(i+1,z0,r0),q(i+1,z1,r1),q(i,z0,r0),q(i+1,z1,r1),q(i,z1,r1))};
const lathe=(o,pr,n=56)=>{for(let j=0;j<pr.length-1;j++){const[a,z,sm]=pr[j],[b,Z]=pr[j+1],dr=b-a,dz=Z-z,Q=Math.hypot(dr,dz)||1,m0=[dz/Q,-dr/Q],nm=k=>{if(pr[j][2]===0)return m0;const A=pr[Math.max(0,k-1)],B=pr[Math.min(pr.length-1,k+1)],d=B[0]-A[0],e=B[1]-A[1],q=Math.hypot(d,e)||1;return[e/q,-d/q]};for(let i=0;i<n;i++){const v=(i,k,r,z)=>{const t=i/n*TAU,c=Math.cos(t),s=Math.sin(t),m=nm(k);return[[r*c,r*s,z],[m[0]*c,m[0]*s,m[1]]]};tri(o,v(i,j,a,z),v(i+1,j,a,z),v(i+1,j+1,b,Z),v(i,j,a,z),v(i+1,j+1,b,Z),v(i,j+1,b,Z))}}};
const RT=.335,TK=.016,KM=.62;
const ready=()=>{if(P4)return true;if(bad||!gl)return false;const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS)){console.warn(gl.getShaderInfoLog(o));bad=true}return o},p=gl.createProgram();
 gl.attachShader(p,sh(gl.VERTEX_SHADER,VS));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,FSS));gl.bindAttribLocation(p,0,'p');gl.bindAttribLocation(p,1,'n');gl.linkProgram(p);if(bad||!gl.getProgramParameter(p,gl.LINK_STATUS)){bad=true;return false}
 for(const u of['M','O','ps','k','col','T','E','S','F'])U4[u]=gl.getUniformLocation(p,u);P4=p;
 let o=[];
 /* الكاسر: أنبوب أبيض، ومخروط، ثم أنبوب ضيق للعدسة العينية */
 trough(o,RT,RT,-.42,.98,TK);store('ra',o);o=[];trough(o,.15,RT,-.62,-.42,TK);trough(o,RT+TK,RT+TK,.62,1.0,.018);trough(o,RT+TK,RT+TK,-.44,-.38,.012);store('rb',o);o=[];trough(o,.15,.15,-.98,-.62,.014);trough(o,.164,.164,-.98,-.93,.016);store('rc',o);
 o=[];inner(o,RT,RT,-.42,.98);inner(o,.15,RT,-.62,-.42);inner(o,.15,.15,-.98,-.62);store('ri',o);
 /* العاكس: أنبوب مفتوح من جهة الضوء، ومغلق خلف المرآة */
 o=[];trough(o,RT,RT,-1.02,.98,TK);store('ma',o);o=[];for(const[a,b]of[[-1.04,-.93],[.92,1.0]])trough(o,RT+TK,RT+TK,a,b,.016);for(const x of[-.55,.55])trough(o,RT+TK,RT+TK,x-.025,x+.025,.012);store('mb',o);o=[];inner(o,RT,RT,-1.02,.98);store('mi',o);
 /* أنبوب جانبي قصير للعدسة العينية */
 o=[];trough(o,.105,.105,RT-.01,.56,.013);trough(o,.118,.118,RT-.005,RT+.045,.045);store('fo',o);
 o=[];trough(o,.104,.104,-.075,.075,.02,1.75);trough(o,.124,.124,-.065,-.02,.012,1.75);store('ey',o);
 const len=(id,h,t)=>{const o=[],m=12,a=[];for(let i=0;i<=m;i++){const r=h*i/m;a.push([r,-t*(1-(r/h)**2)-t*.12])}for(let i=m;i>=0;i--){const r=h*i/m;a.push([r,t*(1-(r/h)**2)+t*.12])}lathe(o,a);store(id,o)};len('l1',.31,.062);len('l2',.1,.036);
 o=[];lathe(o,[[.31,-.03,0],[.335,-.03,0],[.335,.03,0],[.31,.03,0],[.31,-.03,0]].map(p=>[p[0],p[1],0]));store('cell',o);
 /* المرآة المقعرة: وجه عاكس، وجسم زجاجي */
 o=[];{const a=[];for(let i=0;i<=16;i++){const r=.31*i/16;a.push([r,KM*r*r])}lathe(o,a)}store('mf',o);o=[];lathe(o,[[.31,KM*.31*.31,0],[.322,KM*.31*.31,0],[.322,-.055,0],[0,-.055,0]]);store('mg',o);
 o=[];lathe(o,[[0,.008,0],[.085,.008,0]]);store('ff',o);o=[];lathe(o,[[.085,.008,0],[.09,.004,0],[.09,-.02,0],[0,-.02,0]]);store('fb',o);
 return true};
const put=(id,k,O,c,S,F,late)=>{const go=()=>{gl.useProgram(P4);const{R,t}=pose,W=view.w,H=view.h,sx=2*cam.f*cam.s/W,sy=2*cam.f*cam.s/H,ox=2*(cam.cx*cam.s+cam.ox)/W-1,oy=1-2*(cam.cy*cam.s+cam.oy)/H,A=90.05/89.95,B=-9/89.95,row=v=>[sx*v[0]+ox*v[2],-sy*v[1]+oy*v[2],A*v[2],v[2]],M=[...row(R[0]),...row(R[1]),...row(R[2]),...row(t)];M[14]+=B;
  gl.uniformMatrix4fv(U4.M,false,M);gl.uniformMatrix4fv(U4.O,false,O);gl.uniform1i(U4.k,k);gl.uniform4fv(U4.col,c);gl.uniform4fv(U4.F,F||[0,0,0,0]);gl.uniform2fv(U4.S,S||[0,0]);gl.uniform1f(U4.T,now%600);gl.uniform1f(U4.ps,0);gl.uniform3fv(U4.E,eye());
  gl.bindBuffer(gl.ARRAY_BUFFER,bufs[id].b);gl.vertexAttribPointer(0,3,gl.FLOAT,false,24,0);gl.vertexAttribPointer(1,3,gl.FLOAT,false,24,12);gl.drawArrays(gl.TRIANGLES,0,bufs[id].n);gl.useProgram(P)};late?later.push(go):go()};
const BX=[[0,1,0],[0,0,1],[1,0,0]],BY=[[-1,0,0],[0,0,1],[0,1,0]],Z=.3,c4=(h,a)=>[...hex(h),a],U1=[1,1,1];
const met=(id,p,B,c,ro,me,k=0)=>put(id,0,mat(p,U1,B),c4(c,ro),[me,k]);
/* الأشعة: سلسلة نقاط، والضوء يجري عليها من أولها */
const path=(L,a=1)=>{let s=0;for(let i=0;i<L.length-1;i++){const p=[...L[i],Z],q=[...L[i+1],Z],d=V.sub(q,p),D=V.len(d);if(D<.004)continue;const u=V.mul(d,1/D),n=V.norm(V.cross(u,V.sub(eye(),V.mix(p,q,.5))));put('quad',1,mat(V.mix(p,q,.5),[D/2,.024,1],[u,n,V.cross(u,n)]),[1,1,1,a],[0,0],[s,D,0,0],1);s+=D}};
const fill=(x0,h0,x1,h1,B,o,a=1)=>{const m=Math.max(h0,h1)*1.05;put('quad',2,mat(B?[o,(x0+x1)/2,Z-.004]:[(x0+x1)/2,o,Z-.004],[Math.abs(x1-x0)/2,m,1],B?[[0,Math.sign(x1-x0),0],[1,0,0],[0,0,1]]:[[Math.sign(x1-x0),0,0],[0,1,0],[0,0,1]]),[1,1,1,a],[h0,h1],[0,0,m,0],1)};
const face=()=>{const R=pose.R,x=[R[0][0],R[1][0],R[2][0]],y=[-R[0][1],-R[1][1],-R[2][1]];return[x,y,V.cross(x,y)]};
const spot=(x,y)=>put('quad',3,mat([x,y,Z],[.11,.11,1],face()),[1,1,1,1],[0,0],[0,0,0,0],1);
const glass=(id,p,B,h)=>put(id,5,mat(p,U1,B),[1,1,1,1],[h,0],[0,0,0,0],1);
const Y=[-.26,-.17,-.09,.09,.17,.26],X0=1.75;
Object.assign(A22,{fx:A0.fx,size:2.75,orig:[-.06,-.06,.25],pitch:.62,yaw:.16});
const old=A22.draw;
A22.draw=function(){
 if(!ready())return old.call(this);const ex=stepNow?.k==='explore',m=ex||stepNow?.id==='p'?this.kind():(now/5|0)%2,demo=!ex,fit=demo&&stepNow?.id!=='p'||this.fit,e=demo?(m?.47:-.82):this.e,sharp=demo||this.err()<.022,AR_=mode==='ar';document.body.classList.toggle('pad',!AR_);document.body.classList.toggle('bench',!AR_);
 const pc=!fit&&!demo?this.pc:null;put('quad',4,mat([0,0,-.055],AR_?[1.6,1.3,1]:[14,14,1]),pc?[pc[0],pc[1],.3,1]:[9,9,1,1],[0,0],[-.8,.85,AR_?1:0,0]);
 if(!m){met('ra',[0,0,Z],BX,'#eceae4',.32,0);met('rb',[0,0,Z],BX,'#1d3f63',.36,.25);met('rc',[0,0,Z],BX,'#c9ccd0',.26,.95);met('ri',[0,0,Z],BX,'#24262a',.8,0,2)}
 else{met('ma',[0,0,Z],BX,'#1c4d8c',.28,.1);met('mb',[0,0,Z],BX,'#c4c8cc',.28,.95);met('mi',[0,0,Z],BX,'#24262a',.8,0,2);met('fo',[.2,0,Z],BY,'#c9ccd0',.26,.95)}
 G.label('st',[1.18,.46,Z],'ضوء المجرة');
 const mir=p=>{put('mf',0,mat(p,U1,BX),[.93,.95,.97,.05],[1,1]);met('mg',p,BX,'#5f8791',.25,.1)},big=p=>{met('cell',p,BX,'#c79a4b',.3,.95);glass('l1',p,BX,.31)};
 const flat=()=>{const B=[[.7071,.7071,0],[0,0,1],[.7071,-.7071,0]],D=[[-.7071,-.7071,0],[0,0,1],[-.7071,.7071,0]];put('ff',0,mat([.2,0,Z],U1,D),[.95,.96,.97,.05],[1,1]);met('fb',[.2,0,Z],D,'#8b9096',.35,.9);for(const a of[2.2,-2.2,0]){const s=Math.sin(a),c=-Math.cos(a);G.tube([.215,s*.06,Z+c*.05-.02],[.215,s*RT*.98,Z+c*RT*.98],.005,'#9aa0a6')}};
 if(m)flat();
 const eyep=()=>{const p=m?[.2,e,Z]:[e,0,Z];met('ey',p,m?BY:BX,'#17181b',.42,.2,3);glass('l2',p,m?BY:BX,.1)};
 if(!fit){eyep();for(const y of Y)path([[X0,y],[m?MX+.02:-.38,y]],.75);fill(X0,.27,m?MX:-.38,.27,0,0,.6);if(demo)return;const c=[...this.pc,Z-.02];m?mir(c):big(c);G.label('pc',[c[0]+.3,c[1]-.16,Z],m?'المرآة المقعرة':'العدسة المحدبة','hot');for(const x of[LX,MX]){G.ring([x,0,Z],.35,.012,'#ff7a4a',{B:BX,dash:26})}return}
 if(!m){const f=-.6;big([LX,0,Z]);
  for(const y of Y){const h=x=>y*(x-f)/(LX-f),v=h(e),L=[[X0,y],[LX,y]];if(e<f)L.push([f,0]);L.push([e,v],[e-.42,v+(sharp?0:v*(e<-.82?-1.5:1.5))]);path(L)}
  fill(X0,.27,LX,.27,0,0);fill(LX,.27,f,.004,0,0);if(e<f)fill(f,.004,e,.27*(f-e)/(LX-f),0,0);spot(f,0);eyep();
  G.label('fo',[f+.02,.24,Z+.1],'البؤرة','hot');G.label('ob',[LX,-.5,Z],'عدسة محدبة');G.label('ey',[e,-.3,Z],'عدسة عينية',demo?'':'ok');if(demo)G.label('n',[.05,.56,Z],'منظار كاسر')}
 else{const Fy=.27,X=.2;mir([MX,0,Z]);
  for(const y of Y){const x=MX+KM*y*y,d=y*.2,h=[X+d*.9,d*.9],v=t=>X+d*.9*(1-(t-d*.9)/(Fy-d*.9)),q=v(e);path([[X0,y],[x,y],h,...(e>Fy?[[X,Fy]]:[]),[q,e],[q+(sharp?0:(q-X)*(e>.47?1.5:-1.5)),e+.4]])}
  fill(X0,.27,MX,.27,0,0,.7);fill(MX,.27,X,.055,0,0,.8);fill(0,.055,Fy,.004,1,X);if(e>Fy)fill(Fy,.004,e,.055*(e-Fy)/Fy,1,X);spot(X,Fy);eyep();
  G.label('fo',[X+.27,Fy-.02,Z+.05],'البؤرة','hot');G.label('ob',[MX+.02,-.5,Z],'مرآة مقعرة');G.label('fl',[X+.02,-.5,Z],'مرآة مستوية');G.label('ey',[X-.36,e+.02,Z+.1],'عدسة عينية',demo?'':'ok');if(demo)G.label('n',[-.7,.52,Z],'منظار عاكس')}};
/* الشرح على الشاشة: ماذا يحدث للضوء الآن */
const say=t=>{const e=$('nt');if(e&&e.innerHTML!==t)e.innerHTML=t},oEye=A22.eye,oPut=A22.put,oStage=A22.stage;
A22.eye=function(v){oEye.call(this,v);if(!this.fit)return;const m=this.kind(),c=this.err()<.022;$('ntn')&&press(['n0','n1','n2'],c?2:1);say(c?(m?'<b>ممتاز!</b> المرآة المقعرة جمعت الضوء، والمستوية وجّهته إلى الجانب، والعدسة العينية كبّرت الصورة.':'<b>ممتاز!</b> العدسة الكبيرة جمعت الضوء في البؤرة، والعدسة العينية كبّرت الصورة.'):(m?'الضوء <b>انعكس</b> عن المرآة المقعرة وتجمّع في البؤرة. الآن حرّكي العدسة العينية حتى تتضح الصورة.':'الضوء <b>انكسر</b> في العدسة وتجمّع في نقطة واحدة: البؤرة. الآن حرّكي العدسة العينية حتى تتضح الصورة.'))};
const f=A22.stage;A22.stage=function(m){const s=f.call(this,m),i=s.init;s.q=m?'المنظار العاكس: كيف تجمع المرآة الضوء؟':'المنظار الكاسر: كيف تجمع العدسة الضوء؟';
 s.ui=`<div class="box" id="nt" role="status" style="min-height:5.8em;margin-bottom:8px"></div><div class="row t"><button id="pt" class="go">${m?'١. ركّبي المرآة الكبيرة':'١. ركّبي العدسة الكبيرة'}</button></div>`+slide('ey',m?.3:-1.25,m?.8:-.62,.005,0,'٢. حرّكي العدسة العينية');
 s.init=()=>{i();say(m?'الضوء يدخل الأنبوب ويمر دون أن يتجمع، فلا ترين صورة. ركّبي المرآة الكبيرة في آخر الأنبوب.':'الضوء يدخل الأنبوب ويمر دون أن يتجمع، فلا ترين صورة. ركّبي العدسة الكبيرة في الجهة التي يدخل منها الضوء.')};return s};
A22.steps[1]=A22.stage(0);A22.steps[2]=A22.stage(1);
}
