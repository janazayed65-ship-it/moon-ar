/* مستشارة المرصد بشكل واقعي: مرصد على جبل، وغلاف جوي، وغيوم، والضوء وموجات الراديو تنزل من المجرة إلى كل منظار.
   برنامج ألوان مستقل. وإن لم يعمل على الجهاز بقي المشهد البسيط القديم. */
"use strict";
{
const FSO=`precision highp float;varying vec3 vn,w,l;uniform int k;uniform vec4 col,F;uniform vec2 S;uniform float T;uniform vec3 E;
/* F: النهار، فوق الغلاف الجوي، عشوائي أو طول، هل نحن فوق البطاقة */
float h1(vec2 p){p=fract(p*vec2(.1031,.1030)+.137);p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){return ns(p)*.5+ns(p*2.1+3.1)*.27+ns(p*4.3+7.7)*.15+ns(p*8.9+1.3)*.08;}
vec3 tone(vec3 c){c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);return pow(clamp(c,0.,1.),vec3(.4545));}
float star(vec2 p,float s,float th,float r){vec2 g=p*s,i=floor(g),f=fract(g)-.5;float h=h1(i+7.);vec2 o=(vec2(h1(i+3.),h1(i+11.))-.5)*.6;return step(th,h)*(1.-smoothstep(0.,r,length(f-o)))*(.35+.65*h1(i+23.));}
vec3 haze(float day){return mix(vec3(.030,.052,.105),vec3(.23,.27,.32),day);}
vec3 env(vec3 d,float r,float day,float sp){vec3 up=mix(mix(vec3(.05,.08,.17),vec3(.34,.38,.44),day),vec3(.015,.02,.035),sp),dn=mix(mix(vec3(.05,.042,.036),vec3(.26,.22,.18),day),vec3(.16,.30,.55),sp);vec3 c=mix(dn,up,smoothstep(-.15-r*.4,.2+r*.4,d.z));c+=vec3(.7,.8,1.)*(1.-day)*(1.-sp)*pow(max(dot(d,normalize(vec3(-.45,-.45,.77))),0.),mix(60.,6.,r))*.9;c+=vec3(1.,.96,.88)*sp*pow(max(dot(d,normalize(vec3(-.5,-.7,.5))),0.),mix(80.,6.,r))*2.6;return c;}
void main(){vec3 N=normalize(vn),V=normalize(E-w);float day=F.x;
 /* 17: السماء على أسطوانة حول المرصد: جبال، ثم هواء، ثم حافة الغلاف الجوي، ثم الفضاء */
 if(k==17){vec3 d=normalize(l);vec2 dx=d.xy+1e-5;float a=dot(dx,dx),b=dot(E.xy,dx),cc=dot(E.xy,E.xy)-5.76;float t=(-b+sqrt(max(b*b-a*cc,0.)))/a;vec3 P=E+d*t;vec2 rt=normalize(vec2(-E.y,E.x)+1e-5);float x=dot(P.xy,rt),h=P.z,an=atan(P.y,P.x)*2.4;
  float top=1.10-.05*x*x,e=h-top;vec2 q=vec2(an,h);
  vec3 sp=vec3(.004,.006,.014);float mw=exp(-pow((h-1.75-.28*(x+.3))*2.2,2.));sp+=vec3(.05,.05,.085)*mw*(.4+1.5*fbm(q*4.))*smoothstep(.1,.7,fbm(q*2.3+4.));sp+=vec3(.95,.97,1.)*(star(q,26.,.80,.13)*.8+star(q+3.3,46.,.80,.17)*.5);
  float y=clamp(h/top,0.,1.);vec3 nt=mix(vec3(.085,.115,.20),vec3(.018,.034,.085),smoothstep(.05,.95,y));nt+=vec3(.75,.8,.95)*(star(q,24.,.84,.26)*(.18+.2*sin(T*5.+floor(an*24.)*3.)));
  float n=fbm(vec2(an*1.5-T*.02,h*5.)),n2=fbm(vec2(an*1.5-T*.02+.06,h*5.+.3));vec3 dy=mix(vec3(.30,.34,.38),vec3(.10,.17,.29),smoothstep(.15,.8,y))*(.8+.35*n)+vec3(.10)*(n-n2);
  vec3 c=mix(mix(nt,dy,day),sp,smoothstep(-.03,.05,e));c+=mix(vec3(.10,.26,.55),vec3(.32,.55,.85),day)*(exp(-abs(e)*(e>0.?16.:26.))*.62);
  float m1=.17+.20*fbm(vec2(an*1.9,2.))+.05*ns(vec2(an*11.,1.)),m2=.08+.15*fbm(vec2(an*3.1+7.,5.))+.03*ns(vec2(an*19.,3.));vec3 hz=haze(day);
  if(h<m1){float s=fbm(vec2(an*9.,h*17.));c=mix(mix(vec3(.028,.034,.060),vec3(.30,.31,.33),day)*(.7+.6*s),hz*1.15,.42);}
  if(h<m2){float s=fbm(vec2(an*13.+3.,h*24.));c=mix(vec3(.020,.020,.030),vec3(.235,.20,.165),day)*(.55+.95*s);c=mix(c,hz,.16);}
  gl_FragColor=vec4(tone(c*1.25),1.);return;}
 /* 18: أرض الجبل */
 if(k==18){vec2 p=w.xy;float r=length(p);if(F.w>.5){if(r>1.22+.07*ns(p*7.))discard;}else if(r>2.4&&dot(p,E.xy)<0.)discard;
  float a=fbm(p*2.1),b=fbm(p*11.),f=ns(p*70.);vec3 c=mix(vec3(.15,.105,.07),vec3(.30,.22,.15),a)*(.45+.95*b)*(.8+.3*f);float rk=smoothstep(.60,.68,fbm(p*6.5+4.));c=mix(c,vec3(.19,.17,.155)*(.5+.9*fbm(p*24.)),rk*.8);
  vec2 A=p-vec2(-.62,-.15),B=p-vec2(.55,-.4);float da=length(A),db=length(B);float pd=min(smoothstep(.31,.316,da),smoothstep(.29,.296,db));vec3 cn=vec3(.33,.325,.315)*(.72+.35*b+.12*f);cn*=1.-.35*smoothstep(.012,.004,abs(min(abs(da-.29),abs(db-.27))));c=mix(cn,c,pd);
  float pt=smoothstep(.085,.06,abs(p.y+.34+.10*sin(p.x*2.6)))*step(abs(p.x),.9)*pd;c=mix(c,vec3(.27,.225,.175)*(.7+.5*b),pt*.75);
  float sh=1.-.72*smoothstep(.30,.03,length((A-vec2(.07,.09))*vec2(1.,1.15)))-.0;sh*=1.-.6*smoothstep(.24,.03,length((B-vec2(.04,.05))));
  vec3 li=mix(vec3(.34,.44,.78)*.95*sh+vec3(.05,.07,.14),vec3(1.02,1.05,1.12)*mix(.5,1.,sh),day);li+=(1.-day)*vec3(2.3,1.25,.5)*(exp(-dot(A-vec2(.0,-.34),A-vec2(.0,-.34))*16.)+exp(-dot(B-vec2(.0,-.30),B-vec2(.0,-.30))*18.));vec3 o=c*li*1.25;
  o=mix(o,haze(day)*1.1,smoothstep(1.2,2.5,r)*.72*step(dot(p,E.xy),.6));gl_FragColor=vec4(tone(o),1.);return;}
 /* 19: غيمة */
 if(k==19){float r=length(l.xy*vec2(1.,1.25));vec2 q=l.xy*1.25+F.z*17.+vec2(T*.015,0.);float n=fbm(q*1.5),n2=fbm(q*1.5+vec2(-.13,.2));float a=smoothstep(.92,.62,r+1.25*(.5-n))*col.a;float li=clamp(.5+(n-n2)*3.4+l.y*.42,0.,1.);vec3 c=mix(vec3(.13,.15,.185),vec3(.80,.81,.82),li);c=tone(c*.9);gl_FragColor=vec4(c*a,a);return;}
 /* 1: ضوء مرئي. S.x أين ينقطع، S.y اهتزاز الهواء بعد F.y */
 if(k==1){float u=(l.x+1.)*.5;float wo=S.y*smoothstep(F.y,F.y+.12,u);float y=l.y-wo*(.32*sin(u*34.-T*7.)+.2*sin(u*61.+T*11.));float p=fract(u*F.z*2.2-T*.8);float pu=smoothstep(0.,.5,p)*smoothstep(1.,.65,p);float g=exp(-y*y*40.)*1.15+exp(-y*y*6.)*.28;float e=smoothstep(0.,.10,u)*(S.x<.99?1.-smoothstep(S.x-.06,S.x,u):1.);vec3 c=mix(vec3(1.,.74,.26),vec3(1.,.96,.82),exp(-y*y*46.))*g*(.5+.9*pu)*e*col.a;gl_FragColor=vec4(c,g*e*.45*col.a);return;}
 /* 2: موجة راديو */
 if(k==2){float u=(l.x+1.)*.5;float y=l.y-.52*sin(u*F.z*40.-T*6.);float g=exp(-y*y*30.)*1.2+exp(-y*y*4.5)*.25;float e=smoothstep(0.,.10,u);vec3 c=mix(vec3(.10,.55,1.),vec3(.72,.95,1.),exp(-y*y*36.))*g*e*col.a;gl_FragColor=vec4(c,g*e*.5*col.a);return;}
 /* 0: S.y: 0 طلاء، 1 رقائق فضية، 2 ألواح الطبق، 3 خلايا شمسية */
 vec3 c=pow(col.rgb,vec3(2.2));float ro=col.a,me=S.x,sp=F.y;
 if(S.y>.5&&S.y<1.5){vec2 q=vec2(atan(l.y,l.x)*2.2,l.z*13.);N=normalize(N+vec3(ns(q*3.1)-.5,ns(q*2.7+5.)-.5,ns(q*3.7+9.)-.5)*.75);float pn=smoothstep(.035,.0,abs(fract(l.z*9.)-.5));c*=1.-.45*pn;}
 else if(S.y>1.5&&S.y<2.5){float r=length(l.xy),a=atan(l.y,l.x)/6.2832*24.;float ln=smoothstep(.0035,.001,abs(fract(a)-.5)*r*.262)+smoothstep(.0035,.001,abs(fract(r/.09)-.5)*.09)*step(.05,r);c*=1.-.42*clamp(ln,0.,1.);c*=.92+.12*h1(vec2(floor(a),floor(r/.09+.5)));}
 else if(S.y>2.5){vec2 g=l.xy*vec2(5.,9.)*.5+.5,f=fract(g*vec2(1.,1.));float e=step(.06,f.x)*step(.06,f.y);c=mix(vec3(.62,.50,.28),mix(vec3(.015,.03,.11),vec3(.03,.06,.20),h1(floor(g))),e);me=.2;ro=.25;}
 vec3 L=normalize(mix(vec3(-.45,-.45,.77),vec3(-.5,-.7,.5),sp)),H=normalize(L+V),R=reflect(-V,N);float df=max(dot(N,L),0.),nh=max(dot(N,H),0.),fr=pow(1.-max(dot(N,V),0.),5.),p=2./(ro*ro*ro*ro+.002);
 vec3 key=mix(mix(vec3(.62,.78,1.25),vec3(1.0,1.0,1.0),day),vec3(3.,2.85,2.6),sp),am=mix(mix(vec3(.075,.10,.19),vec3(.27,.31,.38),day)*(.62+.38*N.z)+mix(vec3(.02,.015,.01),vec3(.12,.10,.08),day)*(1.-N.z),vec3(.05,.08,.15)*(1.-N.z*.6),sp);
 vec3 f0=mix(vec3(.04),c,me),fs=f0+(max(vec3(1.-ro),f0)-f0)*fr;vec3 o=c*(1.-me)*(key*df+am*1.5)+key*df*fs*pow(nh,p)*(p+8.)*.035+env(R,ro,day,sp)*fs*1.5;
 if(sp<.5){vec2 a=w.xy-vec2(-.62,-.49),b=w.xy-vec2(.55,-.70);o+=(c+.02)*(1.-day)*vec3(2.6,1.4,.55)*max(.35-N.z*.3-N.y*.5,0.)*(exp(-(dot(a,a)*5.+w.z*w.z*7.))+exp(-(dot(b,b)*5.+w.z*w.z*7.)));}
 gl_FragColor=vec4(tone(o*1.1),1.);}`;
let P5=null,U5={},bad=false;
const lathe=(o,pr,n=48)=>{for(let j=0;j<pr.length-1;j++){const[a,z]=pr[j],[b,Z]=pr[j+1],sm=pr[j][2];const nm=k=>{const A=sm?pr[Math.max(0,k-1)]:pr[j],B=sm?pr[Math.min(pr.length-1,k+1)]:pr[j+1],d=B[0]-A[0],e=B[1]-A[1],q=Math.hypot(d,e)||1;return[e/q,-d/q]};for(let i=0;i<n;i++){const v=(i,k,r,z)=>{const t=i/n*TAU,c=Math.cos(t),s=Math.sin(t),m=nm(k);return[[r*c,r*s,z],[m[0]*c,m[0]*s,m[1]]]};tri(o,v(i,j,a,z),v(i+1,j,a,z),v(i+1,j+1,b,Z),v(i,j,a,z),v(i+1,j+1,b,Z),v(i,j+1,b,Z))}}};
const rod=(o,a,b,r,n=8)=>{const B=basis(V.sub(b,a)),q=(i,e)=>{const t=i/n*TAU,m=V.add(V.mul(B[0],Math.cos(t)),V.mul(B[1],Math.sin(t)));return[V.add(e?b:a,V.mul(m,r)),m]};for(let i=0;i<n;i++)tri(o,q(i,0),q(i+1,0),q(i+1,1),q(i,0),q(i+1,1),q(i,1))};
const bar=(o,c,s)=>{for(const g of[-1,1])for(let ax=0;ax<3;ax++){const f=(u,v)=>{const p=[0,0,0],n=[0,0,0];p[ax]=g;p[(ax+1)%3]=u;p[(ax+2)%3]=v;n[ax]=g;return[[c[0]+p[0]*s[0],c[1]+p[1]*s[1],c[2]+p[2]*s[2]],n]};tri(o,f(-1,-1),f(1,-1),f(1,1),f(-1,-1),f(1,1),f(-1,1))}};
const DR=.36,DD=.1,FZ=.324,SRC=[.02,1.62,1.74],HP=[.66,.3,1.36],P0=[-.62,-.15,.5],P1=[.55,-.4,.45];
const ready=()=>{if(P5)return true;if(bad||!gl)return false;const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS)){console.warn(gl.getShaderInfoLog(o));bad=true}return o},p=gl.createProgram();
 gl.attachShader(p,sh(gl.VERTEX_SHADER,VS));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,FSO));gl.bindAttribLocation(p,0,'p');gl.bindAttribLocation(p,1,'n');gl.linkProgram(p);if(bad||!gl.getProgramParameter(p,gl.LINK_STATUS)){bad=true;return false}
 for(const u of['M','O','ps','k','col','T','E','S','F'])U5[u]=gl.getUniformLocation(p,u);P5=p;let o=[];
 /* الطبق الراديوي */
 const pf=m=>Array.from({length:15},(_,i)=>{const r=DR*i/14;return[r,DD*(r/DR)**2+m,1]});
 {const a=pf(0).map(q=>[q[0],q[1],1]),b=[];lathe(b,a.reverse());store('df',b)}
 o=[];lathe(o,pf(-.012));lathe(o,[[DR,DD-.012],[DR+.008,DD-.012],[DR+.008,DD+.004],[DR,DD+.004]]);store('db',o);
 o=[];for(let i=0;i<16;i++){const a=i/16*TAU,c=Math.cos(a),s=Math.sin(a),z=r=>DD*(r/DR)**2-.014;rod(o,[c*.05,s*.05,-.085],[c*.33,s*.33,z(.33)],.004,5);rod(o,[c*.2,s*.2,z(.2)],[c*.19,s*.19,-.035],.003,4);const b=(i+1)/16*TAU;rod(o,[c*.19,s*.19,-.035],[Math.cos(b)*.19,Math.sin(b)*.19,-.035],.003,4)}lathe(o,[[0,-.12],[.06,-.12],[.06,-.03],[0,-.03]]);store('dt',o);
 o=[];for(let i=0;i<4;i++){const a=i/4*TAU+.78,c=Math.cos(a),s=Math.sin(a);rod(o,[c*.29,s*.29,DD*(.29/DR)**2],[c*.02,s*.02,FZ+.02],.0045,6)}lathe(o,[[0,FZ-.035],[.026,FZ-.035],[.034,FZ+.01],[.034,FZ+.05],[0,FZ+.05]]);store('dq',o);
 o=[];lathe(o,[[.13,0],[.13,.03],[.095,.03],[.065,.24],[.085,.25],[.085,.29],[0,.29]]);for(const s of[-1,1]){bar(o,[s*.085,0,.36],[.014,.045,.1]);lathe(o,[[0,0],[0,0]])}rod(o,[-.11,0,.42],[.11,0,.42],.026,14);store('dm',o);
 o=[];bar(o,[.11,-.02,.06],[.05,.07,.06]);bar(o,[.16,-.02,.05],[.004,.03,.045]);store('bx',o);
 /* المنظار البصري على حامل ثلاثي */
 o=[];lathe(o,[[.05,-.27],[.056,-.265],[.056,.2]]);store('t1',o);o=[];lathe(o,[[.056,.17],[.072,.175],[.072,.325],[.064,.325],[.064,.25],[0,.25]]);store('t2',o);
 o=[];lathe(o,[[0,-.42],[.021,-.42],[.021,-.35],[.03,-.35],[.03,-.28],[.05,-.27]]);for(const z of[-.08,.08])lathe(o,[[.056,z-.012],[.066,z-.012],[.066,z+.012],[.056,z+.012]]);rod(o,[0,0,-.41],[0,.075,-.43],.017,14);rod(o,[0,.075,-.43],[0,.1,-.437],.021,14);rod(o,[.05,.045,-.2],[.062,.058,-.0],.0001);store('t3',o);
 o=[];rod(o,[.058,.05,-.22],[.058,.05,.02],.013,14);rod(o,[.058,.05,.0],[.058,.05,.04],.018,14);store('t4',o);
 o=[];for(let i=0;i<3;i++){const a=i/3*TAU+.5,c=Math.cos(a),s=Math.sin(a);for(const g of[-1,1])rod(o,[c*.03-s*g*.014,s*.03+c*g*.014,.3],[c*.13-s*g*.01,s*.13+c*g*.01,.12],.0075,8);rod(o,[c*.115,s*.115,.145],[c*.2,s*.2,.0],.0085,8);rod(o,[c*.105,s*.105,.16],[0,0,.18],.004,5)}lathe(o,[[0,.17],[.05,.172],[.05,.18],[0,.182]]);store('tl',o);
 o=[];lathe(o,[[.045,.29],[.045,.32],[.03,.325],[.03,.38],[0,.38]]);rod(o,[-.03,.02,.37],[.05,-.02,.4],.02,12);rod(o,[0,0,.37],[.11,-.07,.31],.006,8);rod(o,[.085,-.055,.323],[.125,-.08,.301],.026,16);store('tm',o);
 /* هابل */
 o=[];lathe(o,[[0,-.235],[.1,-.235],[.108,-.225],[.108,-.05],[.086,-.035],[.086,.25],[.078,.25]]);store('h1',o);o=[];lathe(o,[[.078,.25],[.076,.05],[0,.05]]);store('h2',o);
 o=[];for(const z of[-.21,-.06,.04,.14,.235])lathe(o,[[z<-.05?.108:.086,z-.004],[z<-.05?.112:.09,z-.004],[z<-.05?.112:.09,z+.004],[z<-.05?.108:.086,z+.004]]);store('h3',o);
 o=[];for(let i=0;i<8;i++){const a=i/8*TAU,c=Math.cos(a),s=Math.sin(a);rod(o,[c*.113,s*.113,-.2],[c*.113,s*.113,-.08],.0022,5);if(i%2)rod(o,[c*.091,s*.091,-.0],[c*.091,s*.091,.2],.0022,5)}store('h4',o);
 o=[];for(const s of[-1,1]){rod(o,[s*.09,0,.02],[s*.4,0,.02],.006,8);rod(o,[0,s*.09,.08],[0,s*.2,.08],.004,6)}store('h5',o);
 o=[];lathe(o,[[0,-.003],[.086,-.003],[.086,.003],[0,.003]]);store('h6',o);o=[];bar(o,[0,0,0],[1,1,1]);store('ob1',o);return true};
const put=(id,k,O,c,S,F,late)=>{const f=F||[A7.dm||0,0,0,mode==='ar'?1:0],go=()=>{gl.useProgram(P5);const{R,t}=pose,W=view.w,H=view.h,sx=2*cam.f*cam.s/W,sy=2*cam.f*cam.s/H,ox=2*(cam.cx*cam.s+cam.ox)/W-1,oy=1-2*(cam.cy*cam.s+cam.oy)/H,A=90.05/89.95,B=-9/89.95,row=v=>[sx*v[0]+ox*v[2],-sy*v[1]+oy*v[2],A*v[2],v[2]],M=[...row(R[0]),...row(R[1]),...row(R[2]),...row(t)];M[14]+=B;
  gl.uniformMatrix4fv(U5.M,false,M);gl.uniformMatrix4fv(U5.O,false,O);gl.uniform1i(U5.k,k);gl.uniform4fv(U5.col,c);gl.uniform4fv(U5.F,f);gl.uniform2fv(U5.S,S||[0,0]);gl.uniform1f(U5.T,now%600);gl.uniform1f(U5.ps,0);gl.uniform3fv(U5.E,eye());
  gl.bindBuffer(gl.ARRAY_BUFFER,bufs[id].b);gl.vertexAttribPointer(0,3,gl.FLOAT,false,24,0);gl.vertexAttribPointer(1,3,gl.FLOAT,false,24,12);gl.drawArrays(gl.TRIANGLES,0,bufs[id].n);gl.useProgram(P)};late?later.push(go):go()};
const U1=[1,1,1],c4=(h,a)=>[...hex(h),a],face=()=>{const R=pose.R,x=[R[0][0],R[1][0],R[2][0]],y=[-R[0][1],-R[1][1],-R[2][1]];return[x,y,V.cross(x,y)]};
const ray=(k,a,b,hw,cut,wob,u0,al=1)=>{const d=V.sub(b,a),D=V.len(d),u=V.mul(d,1/D),n=V.norm(V.cross(u,V.sub(eye(),V.mix(a,b,.5))));put('quad',k,mat(V.mix(a,b,.5),[D/2,hw,1],[u,n,V.cross(u,n)]),[1,1,1,al],[cut,wob],[A7.dm||0,u0,D,0],1)};
/* ---- ما تراه العين: المجرة نفسها بثلاث طرق ---- */
const IMG={},N0=184,gal=()=>{const c=document.createElement('canvas');c.width=c.height=N0;const x=c.getContext('2d'),I=x.createImageData(N0,N0),D=I.data,r=rnd(41),g=(a,b)=>{const s=Math.sin(a*127.1+b*311.7)*43758.5453;return s-Math.floor(s)},nz=(a,b)=>{const i=Math.floor(a),j=Math.floor(b),f=a-i,h=b-j,u=f*f*(3-2*f),v=h*h*(3-2*h);return(g(i,j)*(1-u)+g(i+1,j)*u)*(1-v)+(g(i,j+1)*(1-u)+g(i+1,j+1)*u)*v},F=new Float32Array(N0*N0);
 for(let j=0;j<N0;j++)for(let i=0;i<N0;i++){const X=(i/N0-.5)*2.25,Y=(j/N0-.5)*2.25,ca=.88,sa=.47,u=X*ca+Y*sa,v=(-X*sa+Y*ca)*1.55,R=Math.hypot(u,v),t=Math.atan2(v,u),q=Math.cos(2*(t-Math.log(R+.04)*2.35)),arm=Math.pow(Math.max(0,.5+.5*q),2.2),di=Math.exp(-R*2.5),n=nz(i/7,j/7)*.6+nz(i/3,j/3)*.4,du=Math.pow(Math.max(0,.5+.5*Math.cos(2*(t-Math.log(R+.04)*2.35)-1.25)),5)*.65*(R>.1?1:0),b=Math.exp(-R*R*34),A=di*(.32+1.9*arm*(.45+.9*n))*(1-du*.7);const k=(j*N0+i)*4,hII=arm>.6&&nz(i/4+9,j/4)>.74?di*1.1:0;D[k]=Math.min(255,255*Math.pow(A*.78+b*1.25+hII*.9+.02,.8));D[k+1]=Math.min(255,255*Math.pow(A*.88+b*1.1+hII*.25+.02,.8));D[k+2]=Math.min(255,255*Math.pow(A*1.2+b*.78+hII*.5+.045,.8));D[k+3]=255;F[j*N0+i]=di*(.25+1.5*arm)+b*.5}
 x.putImageData(I,0,0);for(let i=0;i<46;i++){const a=r()*N0,b=r()*N0,s=.5+r()*r()*1.5;x.fillStyle=['#fff','#cfe0ff','#ffe6c0'][i%3];x.globalAlpha=.55+.45*r();x.beginPath();x.arc(a,b,s,0,7);x.fill();if(s>1.6){x.globalAlpha=.5;x.fillRect(a-6,b-.4,12,.8);x.fillRect(a-.4,b-6,.8,12)}}x.globalAlpha=1;IMG.h=c;
 const m=document.createElement('canvas');m.width=m.height=N0;const y=m.getContext('2d'),J=y.createImageData(N0,N0),PL=['#050a2c','#1b2f9c','#1f86d6','#35c98a','#f2d64a','#ff7a35','#ffffff'].map(hex),B=new Float32Array(N0*N0),h=4;for(let j=0;j<N0;j++)for(let i=0;i<N0;i++){let s=0,n=0;for(let a=-h;a<=h;a+=2)for(let b=-h;b<=h;b+=2){const p=clamp(i+a,0,N0-1),q=clamp(j+b,0,N0-1);s+=F[q*N0+p];n++}B[j*N0+i]=s/n}
 for(let i=0;i<N0*N0;i++){const v=clamp(B[i]*1.05,0,.999)*6,a=Math.floor(v),f=v-a,ct=f<.07?.72:1,c1=V.mix(PL[a],PL[Math.min(6,a+1)],f*.6);for(let q=0;q<3;q++)J.data[i*4+q]=255*c1[q]*ct;J.data[i*4+3]=255}y.putImageData(J,0,0);IMG.r=m;
 const s=document.createElement('canvas');s.width=s.height=30;s.getContext('2d').drawImage(c,0,0,30,30);IMG.s=s;
 const g2=document.createElement('canvas');g2.width=g2.height=N0;const z=g2.getContext('2d'),K=z.createImageData(N0,N0);for(let j=0;j<N0;j++)for(let i=0;i<N0;i++){const n=nz(i/38,j/26)*.5+nz(i/17+4,j/12)*.3+nz(i/7,j/6)*.2,v=120+110*n,k=(j*N0+i)*4;K.data[k]=v*.95;K.data[k+1]=v*.98;K.data[k+2]=v*1.02;K.data[k+3]=255}z.putImageData(K,0,0);IMG.c=g2};
/* ---- النشاط ---- */
const RES=[[['ok','✓ تعمل'],['ok','✓ تعمل']],[['mid','✓ مشوشة قليلًا'],['no','✗ محجوبة']],[['ok','✓ أوضح صورة'],['ok','✓ أوضح صورة']]];
const TXT=[['موجات الراديو تصل إلى الطبق المقعر، فيجمعها ويحوّلها إلى خريطة ملونة.','موجات الراديو <b>تمر عبر الغيوم</b>، لذلك يعمل المنظار الراديوي ليلًا ونهارًا.'],['الضوء المرئي يصل إلى المنظار، لكن الهواء <b>يهزّه</b> في الطريق، فتتشوش الصورة قليلًا.','الغيوم <b>تحجب الضوء المرئي</b>، فلا يصل إلى المنظار. يحتاج البصري إلى سماء صافية.'],['هابل <b>فوق الغلاف الجوي</b>، فلا هواء يهزّ الضوء. صورته أوضح، لكن إصلاحه صعب.','الغيوم <b>تحت</b> هابل، فلا تؤثر فيه. صورته واضحة، لكن إصلاحه صعب.']];
const old=A7.draw,oS=A7.scan,oR=A7.reset,NM=['الراديوي','البصري','هابل'];
const PF=Array.from({length:30},(_,i)=>{const r=rnd(i*37+3);r();return{x:-1.85+3.7*((i*7%30)/30+r()*.03),y:.05+1.5*r(),z:.90+.07*r(),r:.24+.16*r(),s:r()}});
Object.assign(A7,{fx:A0.fx,size:3.05,orig:[.02,0,.72],pitch:1.24,yaw:0,P:[P0,P1,HP],
 reset(){oR.call(this);this.log={};this.dm=this.dm||0},leave(){},
 eye(){const i=this.on,c=this.c,e=$('ec');win(null);if(i<0||!e)return;if(!IMG.h)gal();const x=e.getContext('2d'),S=e.width;x.imageSmoothingEnabled=true;x.clearRect(0,0,S,S);x.drawImage(i===0?IMG.r:i===2?IMG.h:c?IMG.c:IMG.s,0,0,S,S);e.hidden=false;const t=['خريطة راديوية',c?'لا نرى إلا الغيوم':'صورة يشوشها الهواء','صورة واضحة جدًا'][i];e.setAttribute('aria-label','ما يظهر في المنظار: '+t)},
 mark(){[0,1,2].forEach(i=>[0,1].forEach(c=>{const b=$(`q${i}${c}`);if(!b)return;const g=this.log[i+''+c],[k,t]=RES[i][c];b.className=(g?k:'')+(this.on===i&&this.c===c?' cur':'');b.textContent=g?t:'جرّبي';b.setAttribute('aria-label',`${NM[i]}، ${c?'نهار غائم':'ليلة صافية'}: ${g?t:'لم يُجرّب'}`)}));press(['w0','w1'],this.c)},
 scan(i){this.log[i+''+this.c]=1;oS.call(this,i);const e=$('nt');if(e)e.innerHTML=TXT[i][this.c];this.mark()},
 draw(){if(!ready())return old.call(this);const ex=stepNow?.k==='explore',AR_=mode==='ar',tg=ex?this.c:(now/7|0)%2,L=this._t===undefined?0:clamp(now-this._t,0,.1);this._t=now;this.dm=(this.dm||0)+clamp(tg-(this.dm||0),-L*1.5,L*1.5);const side=matchMedia('(min-width:1000px) and (min-height:600px) and (orientation:landscape)').matches||view.w>view.h*1.5,q=view.h/view.w,nr=!side&&q<1;if(!anchored){size=side?3.05:nr?3.25+clamp(1-q,0,.5)*2.1:3.2;orig=[.02,0,side?.72:nr?1.04:.92]}
  const dm=this.dm,cl=document.body.classList;cl.toggle('pad',!AR_);cl.toggle('obs',!AR_);
  if(!AR_){gl.depthMask(false);put('BALL',17,mat(eye(),[60,60,60]),[1,1,1,1]);gl.depthMask(true)}else{G.shadow(0,0,1.25);G.ring([0,0,1.08],1.15,.008,'#9fd0ff');G.disc([0,0,1.08],1.15,'#7fb4e8',.12)}
  put('quad',18,mat([0,0,0],AR_?[1.3,1.3,1]:[9,9,1]),[1,1,1,1]);
  const sp=[dm,1,0,0],m=(id,p,B,c,ro,me,k=0,F)=>put(id,0,mat(p,U1,B||ID),c4(c,ro),[me,k],F);
  /* الراديوي */
  const d0=V.norm(V.sub(SRC,P0)),B0=basis(d0,[1,0,0]);const dz=[P0[0],P0[1],0],DP=V.add([P0[0],P0[1],.42],V.mul(d0,.1));m('dm',dz,ID,'#dfe2e4',.5,0);m('bx',dz,ID,'#8f979d',.6,.2);m('df',DP,B0,'#f1f3f4',.42,0,2);m('db',DP,B0,'#d9dde0',.5,0);m('dt',DP,B0,'#a9b0b6',.45,.6);m('dq',DP,B0,'#c2c7cb',.4,.5);
  /* البصري */
  const d1=V.norm(V.sub(SRC,P1)),B1=basis(d1,[1,0,0]),tz=[P1[0],P1[1],0];m('tl',tz,ID,'#6b4426',.55,0);m('tm',tz,ID,'#2b2f35',.4,.5);m('t1',P1,B1,'#f3f2ee',.24,0);m('t2',P1,B1,'#1f4f8f',.3,.1);m('t3',P1,B1,'#2a2d31',.36,.6);m('t4',P1,B1,'#22252a',.35,.2);
  /* هابل */
  const H=V.add(HP,[0,0,calm?0:.012*Math.sin(now*.7)]),d2=V.norm(V.sub(SRC,H)),B2=basis(d2,[0,0,1]),at=v=>V.add(H,V.add(V.add(V.mul(B2[0],v[0]),V.mul(B2[1],v[1])),V.mul(B2[2],v[2])));m('h1',H,B2,'#dfe3e8',.3,.85,1,sp);m('h2',H,B2,'#0c0d10',.8,0,0,sp);m('h3',H,B2,'#8e959c',.4,.7,0,sp);m('h4',H,B2,'#e0a92e',.45,.2,0,sp);m('h5',H,B2,'#b9bfc5',.4,.7,0,sp);
  for(const s of[-1,1])put('ob1',0,mat(at([s*.29,0,.02]),[.1,.003,.15],B2),[1,1,1,.3],[.2,0],sp),put('quad',0,mat(at([s*.29,.0045,.02]),[.1,.15,1],[B2[0],B2[2],V.mul(B2[1],1)]),[1,1,1,.3],[.2,3],sp),put('quad',0,mat(at([s*.29,-.0045,.02]),[.1,.15,1],[B2[0],B2[2],V.mul(B2[1],-1)]),[1,1,1,.3],[.2,3],sp);
  {const a=1.85,c=Math.cos(a),s=Math.sin(a),dz=V.add(V.mul(B2[1],c),V.mul(B2[2],s)),n=V.cross(B2[0],dz);put('h6',0,mat(V.add(at([0,.088,.25]),V.mul(dz,.088)),U1,[B2[0],dz,n]),c4('#d5dade',.35),[.8,1],sp)}
  /* الغيوم */
  if(dm>.02){const E=eye(),f=face();PF.map(q=>{const p=[((q.x+now*.012+1.9)%3.8)-1.9,q.y,q.z];return[V.len(V.sub(p,E)),p,q]}).filter(q=>!AR_||Math.hypot(q[1][0],q[1][1])<1).sort((a,b)=>b[0]-a[0]).forEach(([,p,q])=>{const e=clamp((1.9-Math.abs(p[0]))*3,0,1);put('quad',19,mat(p,[q.r*1.5,q.r*.62,1],f),[1,1,1,dm*.95*e],[0,0],[dm,0,q.s,0],1)})}
  /* المجرة ومنها الضوء والموجات */
  G.glow(SRC,.34,'#9fc0ff',.5);G.points('g0',SRC,.24,basis([.35,-.75,.55]),.016,1);G.glow(SRC,.1,'#fff0cc',.8);
  const show=i=>ex?this.on===i:true,al=ex?1:.75,cz=.93;
  if(show(0)){const F0=V.add(DP,V.mul(d0,FZ));for(const[a,b]of[[-.2,.1],[.2,.1],[0,-.22]]){const r2=a*a+b*b,q=V.add(DP,V.add(V.add(V.mul(B0[0],a),V.mul(B0[1],b)),V.mul(d0,DD*r2/(DR*DR))));ray(2,V.add(SRC,V.mul(V.sub(q,DP),.25)),q,.03,1,0,0,al);ray(2,q,F0,.02,1,0,0,al)}G.glow(F0,.09,'#7fd4ff',.7+.3*Math.sin(now*6))}
  if(show(1)){const top=V.add(P1,V.mul(d1,.32)),ct=tg?clamp((SRC[2]-cz)/(SRC[2]-top[2]),0,1):1,u0=(SRC[2]-1.08)/(SRC[2]-top[2]);for(const a of[-.045,0,.045]){const o=V.mul(B1[0],a);ray(1,V.add(SRC,V.mul(o,.6)),V.add(top,o),.03,ct,tg?0:1,u0,al)}if(tg&&dm>.5){const x=V.mix(SRC,top,ct-.02);G.glow(x,.2,'#ffd98a',.55);G.label('cut',V.add(x,[.12,-.05,-.1]),'توقّف الضوء هنا','hot')}else if(!tg)G.glow(top,.1,'#ffe6a0',.5)}
  if(show(2)){const top=V.add(H,V.mul(d2,.22));for(const a of[-.045,0,.045]){const o=V.mul(B2[0],a);ray(1,V.add(SRC,V.mul(o,.6)),V.add(top,o),.026,1,0,1,al)}}
  if(!nr)G.label('src',V.add(SRC,[0,0,.2]),'مجرة بعيدة');NM.forEach((n,i)=>G.label('t'+i,i===0?[P0[0]-.06,P0[1]-.42,.1]:i===1?[P1[0]+.02,P1[1]-.3,.03]:V.add(H,[nr?.1:.02,0,nr?-.3:-.2]),n,this.on===i&&ex?'ok':''));G.label('air',AR_?[-.95,.55,1.08]:[-.98,1.2,1.1],'الغلاف الجوي')}});
const s=A7.steps[0];s.q='جرّبي كل منظار، واملئي السجل.';s.how='';
s.ui=`<div class="obt"><i></i><button id="w0">ليلة صافية</button><button id="w1">نهار غائم</button>${[0,1,2].map(i=>`<b>${NM[i]}</b><button id="q${i}0"></button><button id="q${i}1"></button>`).join('')}</div><div class="box obx"><p id="nt" role="status"></p><canvas id="ec" width="184" height="184" role="img" hidden></canvas></div>`;
s.init=()=>{const A=A7;A.on=-1;A.log=A.log||{};const wx=n=>{A.c=n;scanId=null;if(A.on>=0){A.scan(A.on)}else A.mark()};$('w0').onclick=()=>wx(0);$('w1').onclick=()=>wx(1);[0,1,2].forEach(i=>[0,1].forEach(c=>$(`q${i}${c}`).onclick=()=>{A.c=c;scanId=null;A.scan(i)}));A.c=0;A.mark();const g=A.log;if(g['01'])flow.goal(0);if(g['11'])flow.goal(1);if(g['10'])flow.goal(2);if(g['20']||g['21'])flow.goal(3);$('nt').innerHTML='المجرة ترسل ضوءًا مرئيًا وموجات راديو. اضغطي «جرّبي»، وتتبّعي ما يصل إلى كل منظار وما يتوقف في الطريق.'};
}
