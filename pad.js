/* منصة الإطلاق الواقعية: صاروخ وبرج وأرض وسماء وقت الغروب، ولهب ودخان.
   لها برنامج ألوان مستقل، لا يُجهّز إلا عند فتح المنصة. وإن لم يعمل على الجهاز بقي المشهد البسيط القديم. */
"use strict";
{
const FSP=`precision highp float;varying vec3 vn,w,l;uniform sampler2D tx;uniform int k;uniform vec4 col,F;uniform vec2 S;uniform float T;uniform vec3 E;
/* F: ارتفاع الصاروخ، قوة اللهب، هل نحن فوق البطاقة، عشوائي */
const vec3 SUN=vec3(-.63,-.58,.516);
float h1(vec2 p){p=fract(p*vec2(.1031,.1030)+.137);p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){return ns(p)*.5+ns(p*2.1+3.1)*.27+ns(p*4.3+7.7)*.15+ns(p*8.9+1.3)*.08;}
vec3 sky(vec3 d){float z=max(d.z,0.),s=max(dot(d,normalize(vec3(SUN.xy,.12))),0.);vec3 c=mix(vec3(.98,.6,.4),vec3(.62,.42,.55),smoothstep(0.,.16,z));c=mix(c,vec3(.17,.25,.5),smoothstep(.1,.42,z));c=mix(c,vec3(.035,.07,.2),smoothstep(.35,1.,z));c=pow(c,vec3(2.1))*.92;return c+vec3(1.,.42,.12)*(pow(s,5.)*.35+pow(s,60.)*1.1);}
vec3 env(vec3 d,float r){vec3 g=vec3(.09,.06,.045);return mix(g,sky(vec3(d.xy,max(d.z,.02)+r*.18)),smoothstep(-.12-r*.5,.1+r*.5,d.z));}
/* ظل الصاروخ والبرج على ما حولهما */
float cap(vec3 p,vec2 a,float z0,float z1,float r){vec2 q=a-p.xy,s=SUN.xy;float t=dot(q,s)/dot(s,s);float z=p.z+t*SUN.z;float d=length(q-s*t);return t<0.?0.:(1.-smoothstep(r*.72,r*1.3+t*.05,d))*smoothstep(z0-.03,z0+.02,z)*(1.-smoothstep(z1-.02,z1+.05,z));}
float shade(vec3 p){float h=F.x;return clamp(1.-max(cap(p,vec2(0.),.13+h,1.3+h,.068),max(max(cap(p,vec2(-.106,0.),.14+h,.82+h,.04),cap(p,vec2(.106,0.),.14+h,.82+h,.04)),.55*cap(p,vec2(.27,.2),0.,1.42,.075))),0.,1.);}
vec3 tone(vec3 c){c*=1.05;c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);return pow(clamp(c,0.,1.),vec3(.4545));}
void main(){vec3 N=normalize(vn),V=normalize(E-w);
 if(k==17){vec3 d=normalize(l);float z=max(d.z,.0);vec3 c=sky(d);vec2 q=d.xy/(z+.09);float n=fbm(q*.9+vec2(T*.004,0.)),n2=fbm(q*.9+vec2(T*.004+.09,.07)),a=smoothstep(.5,.78,n)*smoothstep(.015,.14,z)*(1.-smoothstep(.55,.95,z));vec3 cc=mix(vec3(.17,.09,.16),vec3(1.05,.42,.22),clamp(.5+(n-n2)*6.,0.,1.));c=mix(c,cc,a*.72);
  vec2 g=d.xy/(z+.4)*46.;float st=step(.985,h1(floor(g)))*(1.-smoothstep(.1,.42,length(fract(g)-.5)))*smoothstep(.42,.8,z);c+=st*.8*(1.-a);gl_FragColor=vec4(tone(c),1.);return;}
 if(k==18){vec2 p=w.xy;float r=length(p),m=max(abs(p.x),abs(p.y)),dist=length(E-w);float e=smoothstep(.70,.705,m+.012*ns(p*14.));if(F.z>.5&&e>.5)discard;
  float n=fbm(p*5.),f=fbm(p*26.);vec3 c=vec3(.21,.2,.19)*(.62+.6*n+.22*f);
  vec2 j=abs(fract(p/.2+.5)-.5)*.2;float jl=1.-smoothstep(.0012,.004,min(j.x,j.y));c*=1.-.5*jl*smoothstep(7.,2.,dist);
  c=mix(c,vec3(.06,.055,.05),smoothstep(.42,.08,r+.22*(fbm(p*7.+2.)-.5))*.86);
  float rg=(1.-smoothstep(.008,.0105,abs(r-.52)))*(.65+.35*ns(p*40.));c=mix(c,vec3(.62,.36,.03),rg*.85);
  float hz=(1.-smoothstep(.0195,.021,abs(m-.665)));c=mix(c,mix(vec3(.02),vec3(.6,.33,.02),step(.5,fract((p.x+p.y)*9.))),hz*.8);
  if(e>0.){float a=fbm(p*1.3),b=fbm(p*9.),q=fbm(p*.35+4.);vec3 s=mix(vec3(.17,.10,.055),vec3(.27,.17,.09),a)*(.5+.9*b);s=mix(s,vec3(.045,.06,.02)*(.5+1.1*b),smoothstep(.48,.66,q)*.8);
   float rd=1.-smoothstep(.17,.2,abs(p.x+.12*sin(p.y*.5)));rd*=step(p.y,0.);s=mix(s,vec3(.13,.115,.10)*(.7+.5*b),rd);s*=1.-.25*rd*(1.-smoothstep(.02,.05,abs(abs(p.x)-.09)));
   c=mix(c,s,e);}
  float sh=F.z>.5?1.:1.;sh=shade(w);vec3 li=vec3(2.3,1.35,.72)*.7*sh+vec3(.16,.2,.36)*.9;vec3 o=c*li;
  o+=c*vec3(3.4,1.5,.45)*F.y/(1.+r*r*9.+F.x*F.x*6.);
  if(F.z<.5){float sea=smoothstep(8.6,9.4,p.y+1.6*fbm(p*.32));if(sea>0.){vec3 wn=normalize(vec3((ns(p*vec2(2.,7.)+T*.5)-.5)*.16,(ns(p*vec2(3.,9.)-T*.4)-.5)*.3,1.));vec3 R=reflect(-V,wn);float fr=.05+.95*pow(1.-max(dot(wn,V),0.),4.);o=mix(o,mix(vec3(.03,.07,.12),sky(vec3(R.xy,abs(R.z))),clamp(fr,0.,1.)),sea);}
   o=mix(o,sky(vec3(normalize(w.xy-E.xy),.012))*.97,1.-exp(-max(dist-2.5,0.)*.075));}
  gl_FragColor=vec4(tone(o),1.);return;}
 if(k==19){float r=length(l.xy);vec2 q=l.xy*1.5+F.w*17.;float n=fbm(q+vec2(0.,-T*.25)),n2=fbm(q+vec2(-.16,.16)+vec2(0.,-T*.25));float a=smoothstep(1.,.25,r+.75*(.5-n))*col.a;vec3 c=mix(vec3(.16,.13,.19),vec3(.95,.66,.48),clamp(.55+(n-n2)*3.2+l.y*.28-l.x*.2,0.,1.));c+=vec3(2.,.85,.25)*S.x;c=tone(c*col.rgb);gl_FragColor=vec4(c*a,a);return;}
 if(k==20){float u=(l.x+1.)*.5,v=l.y;float n=ns(vec2(u*5.-T*9.,v*3.+F.w*9.)),n2=ns(vec2(u*15.-T*17.,v*7.));float wd=.34+.5*pow(u,.7)+.16*(n-.5);float x=abs(v)/wd,b=smoothstep(1.,.25,x)*smoothstep(1.,.45+.25*n,u)*smoothstep(-.01,.03,u);float core=smoothstep(.62,.0,x)*(1.-smoothstep(.12,.62,u));float dm=(.5+.5*cos(u*46.))*smoothstep(.5,.1,x)*(1.-smoothstep(.05,.42,u));
  vec3 c=vec3(1.,.34,.06)*b*(.9+.5*n2)+vec3(1.,.74,.32)*b*b*1.1+vec3(1.,.95,.82)*(core*1.5+dm*.6);float a=clamp(b*.92,0.,1.)*col.a;gl_FragColor=vec4(clamp(c*col.a,0.,1.),a*.75);return;}
 /* 16: معدن أو طلاء. S.x: 0 لف حول الجسم، 1 مستوٍ، 2 بلا صورة. S.y: لمعان المعدن. col.a: الخشونة */
 vec3 c=col.rgb;if(S.x<.5){float a=atan(l.y,l.x)/6.28318+.5;c*=texture2D(tx,vec2(a,1.-l.z),a<.004||a>.996?-8.:0.).rgb;}else if(S.x<1.5)c*=texture2D(tx,l.xy*.5+.5).rgb;
 c=pow(c,vec3(2.2));float ro=col.a,me=S.y;
 if(S.x>2.5){float n=ns(l.xy*9.+l.z*13.),n2=ns(l.yz*11.+3.);N=normalize(N+vec3(n-.5,n2-.5,ns(l.xz*8.)-.5)*.9);}
 float dif=max(dot(N,SUN),0.),sh=mix(1.,shade(w+N*.02),step(S.x,2.5)*step(.5,abs(w.x-0.)*20.+step(w.z,.12)*2.));vec3 H=normalize(SUN+V),R=reflect(-V,N);float nh=max(dot(N,H),0.),fr=pow(1.-max(dot(N,V),0.),5.),p=2./(ro*ro*ro*ro+.002);
 vec3 f0=mix(vec3(.04),c,me),fs=f0+(max(vec3(1.-ro),f0)-f0)*fr;vec3 key=vec3(2.35,1.5,.9)*sh;
 vec3 o=c*(1.-me)*(key*dif+env(N,1.)*.95)+key*dif*fs*pow(nh,p)*(p+8.)*.05+env(R,ro)*fs*(1.05-ro*.35);
 float up=max(-N.z*.6+.55,0.);vec2 q=w.xy;float dz=w.z-F.x-.05;o+=(c+.08)*vec3(3.4,1.45,.42)*F.y*up/(1.+dot(q,q)*7.+dz*dz*9.);
 gl_FragColor=vec4(tone(o),1.);}`;
let P2=null,U2={},bad=false,inFrame=-1;const M0={v:null};
const ready=()=>{if(P2)return true;if(bad||!gl)return false;const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS)){console.warn(gl.getShaderInfoLog(o));bad=true}return o},p=gl.createProgram();
 gl.attachShader(p,sh(gl.VERTEX_SHADER,VS));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,FSP));gl.bindAttribLocation(p,0,'p');gl.bindAttribLocation(p,1,'n');gl.linkProgram(p);if(bad||!gl.getProgramParameter(p,gl.LINK_STATUS)){bad=true;return false}
 for(const u of['M','O','ps','tx','k','col','T','E','S','F'])U2[u]=gl.getUniformLocation(p,u);P2=p;mesh();return true};
/* ---- الأشكال ---- */
const lathe=(o,pr,n=56,C=[0,0])=>{const N=pr.map((p,i)=>{const a=pr[Math.max(0,i-1)],b=pr[Math.min(pr.length-1,i+1)],dr=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dr,dz)||1;return[dz/L,-dr/L]});
 for(let j=0;j<pr.length-1;j++){if(pr[j][2])continue;for(let i=0;i<n;i++){const q=(i,j,e)=>{const a=i/n*TAU,c=Math.cos(a),s=Math.sin(a);let m=N[j];if(pr[j][3]||pr[j-1]?.[2]&&!e||pr[j][2]&&e){const A=pr[e?j-1:j],B=pr[e?j:j+1],dr=B[0]-A[0],dz=B[1]-A[1],L=Math.hypot(dr,dz)||1;m=[dz/L,-dr/L]}return[[C[0]+pr[j][0]*c,C[1]+pr[j][0]*s,pr[j][1]],[m[0]*c,m[0]*s,m[1]]]};tri(o,q(i,j,0),q(i+1,j,0),q(i+1,j+1,1),q(i,j,0),q(i+1,j+1,1),q(i,j+1,1))}}};
const rod=(o,a,b,r,n=6)=>{const B=basis(V.sub(b,a)),q=(i,e)=>{const t=i/n*TAU,m=V.add(V.mul(B[0],Math.cos(t)),V.mul(B[1],Math.sin(t)));return[V.add(e?b:a,V.mul(m,r)),m]};for(let i=0;i<n;i++)tri(o,q(i,0),q(i+1,0),q(i+1,1),q(i,0),q(i+1,1),q(i,1))};
const bar=(o,c,s)=>{for(const g of[-1,1])for(let ax=0;ax<3;ax++){const f=(u,v)=>{const p=[0,0,0],n=[0,0,0];p[ax]=g;p[(ax+1)%3]=u;p[(ax+2)%3]=v;n[ax]=g;return[[c[0]+p[0]*s[0],c[1]+p[1]*s[1],c[2]+p[2]*s[2]],n]};tri(o,f(-1,-1),f(1,-1),f(1,1),f(-1,-1),f(1,1),f(-1,1))}};
const sph=(o,c,r)=>{const n=22,m=14,q=(i,j)=>{const a=i/n*TAU,b=j/m*Math.PI,v=[Math.cos(a)*Math.sin(b),Math.sin(a)*Math.sin(b),Math.cos(b)];return[V.add(c,V.mul(v,r)),v]};for(let i=0;i<n;i++)for(let j=0;j<m;j++)tri(o,q(i,j),q(i+1,j),q(i+1,j+1),q(i,j),q(i+1,j+1),q(i,j+1))};
const HR=1.17,HB=.68;
function mesh(){
 /* الجسم: ارتفاعه 1 داخل الملف، ويُمدّ إلى HR. أنصاف الأقطار حقيقية */
 const og=(r,z0,z1,n)=>Array.from({length:n+1},(_,i)=>{const t=i/n;return[r*Math.pow(1-Math.pow(t,1.9),.62),z0+(z1-z0)*t]});
 let o=[];lathe(o,[[.052,0],[.062,.012,0,1],[.062,.56],[.0635,.565,0,1],[.0635,.60],[.062,.605,0,1],[.062,.745],[.072,.775],[.072,.86],...og(.072,.862,1,14)]);store('rkt',o);
 o=[];lathe(o,[[.03,0],[.036,.015,0,1],[.036,.8],...og(.036,.802,1,12)],40);store('bst',o);
 o=[];const bell=(x,y,s)=>lathe(o,[[.012*s,.0],[.013*s,-.012*s],[.02*s,-.03*s],[.027*s,-.055*s],[.029*s,-.068*s],[.026*s,-.066*s],[.017*s,-.03*s],[.0,-.02*s]],22,[x,y]);for(let i=0;i<4;i++)bell(.028*Math.cos(i*TAU/4+.78),.028*Math.sin(i*TAU/4+.78),.85);bell(-.106,0,1.15);bell(.106,0,1.15);store('bell',o);
 o=[];for(const s of[-1,1])for(const z of[.16,.6]){rod(o,[s*.05,.012,z],[s*.085,.012,z+.012],.0045);rod(o,[s*.05,-.012,z],[s*.085,-.012,z+.012],.0045)}
 for(let i=0;i<4;i++){const a=i*TAU/4+.78,c=Math.cos(a),s=Math.sin(a);rod(o,[c*.062,s*.062,.012],[c*.062,s*.062,.63],.0028)}rod(o,[0,.064,.03],[0,.064,.64],.0045);store('fit',o);
 /* البرج */
 o=[];const X=.27,Y=.2,h=.055,cr=[[X-h,Y-h],[X+h,Y-h],[X+h,Y+h],[X-h,Y+h]],lv=11,dz=.118;
 for(const c of cr)rod(o,[...c,0],[...c,lv*dz],.0062);for(let j=0;j<=lv;j++)for(let i=0;i<4;i++){const a=cr[i],b=cr[(i+1)%4];rod(o,[...a,j*dz],[...b,j*dz],.0036,5);if(j<lv){rod(o,[...a,j*dz],[...b,(j+1)*dz],.0026,5);rod(o,[...b,j*dz],[...a,(j+1)*dz],.0026,5)}}
 rod(o,[X,Y,lv*dz],[X,Y,lv*dz+.2],.0035);for(let j=1;j<lv;j+=2){bar(o,[X,Y,j*dz],[h+.014,h+.014,.0022]);for(const s of[-1,1]){rod(o,[X-h-.014,Y+s*(h+.014),j*dz+.026],[X+h+.014,Y+s*(h+.014),j*dz+.026],.0013,4);rod(o,[X+s*(h+.014),Y-h-.014,j*dz+.026],[X+s*(h+.014),Y+h+.014,j*dz+.026],.0013,4)}}
 /* مانعتا الصواعق */
 for(const[x,y]of[[-.58,.56],[.6,.58]]){for(let i=0;i<3;i++){const a=i*TAU/3;rod(o,[x+.035*Math.cos(a),y+.035*Math.sin(a),0],[x,y,1.55],.003,5)}for(let j=1;j<9;j++){const r=.035*(1-j/9.6);for(let i=0;i<3;i++){const a=i*TAU/3,b=a+TAU/3;rod(o,[x+r*Math.cos(a),y+r*Math.sin(a),j*.16],[x+r*Math.cos(b),y+r*Math.sin(b),j*.16],.0018,4)}}rod(o,[x,y,1.5],[x,y,1.72],.0022,4)}store('twr',o);
 /* ذراعا الخدمة */
 o=[];for(const[z,t]of[[.94,.07],[.55,.064]]){const a=[X-h,Y-h,z],b=[t*.8,t*.62,z];for(const q of[-.012,.012])for(const e of[0,.026]){const s=[q*.7,-q*.7,e];rod(o,V.add(a,s),V.add(b,s),.0026,5)}for(let i=0;i<6;i++){const m=V.mix(a,b,i/5),p=V.mix(a,b,Math.min(1,(i+1)/5));rod(o,V.add(m,[.0084,-.0084,0]),V.add(p,[.0084,-.0084,.026]),.0018,4);rod(o,V.add(m,[-.0084,.0084,0]),V.add(m,[.0084,-.0084,0]),.0018,4)}bar(o,V.add(b,[.004,.004,.013]),[.014,.014,.02])}
 for(let i=0;i<10;i++){const q=t=>[X-h+(.05-X+h)*t,Y-h+(.04-Y+h)*t,.52-.09*Math.sin(t*Math.PI)];rod(o,q(i/10),q((i+1)/10),.004,6)}store('arm',o);
 /* قاعدة الصاروخ */
 o=[];for(let i=0;i<4;i++){const a=i*TAU/4+.78,c=Math.cos(a),s=Math.sin(a);rod(o,[c*.19,s*.15,0],[c*.13,s*.09,.12],.011,8);rod(o,[c*.13,s*.09,0],[c*.13,s*.09,.12],.009,8)}for(const s of[-1,1]){bar(o,[0,s*.085,.118],[.165,.014,.012]);bar(o,[s*.158,0,.118],[.012,.085,.012]);bar(o,[s*.052,0,.118],[.01,.085,.01])}store('mnt',o);
 /* خزانات وكشافات */
 o=[];sph(o,[-.5,.4,.16],.085);sph(o,[-.33,.52,.13],.062);store('tnk',o);
 o=[];for(const[x,y,z,r]of[[-.5,.4,.16,.085],[-.33,.52,.13,.062]]){for(let i=0;i<6;i++){const a=i*TAU/6;rod(o,[x+r*.8*Math.cos(a),y+r*.8*Math.sin(a),0],[x+r*.86*Math.cos(a),y+r*.86*Math.sin(a),z-r*.1],.0045,5)}}rod(o,[-.5,.31,.02],[-.05,.09,.02],.007,8);rod(o,[-.33,.45,.035],[-.05,.09,.035],.005,8);
 for(const[x,y]of LMP){rod(o,[x,y,0],[x,y,.24],.004,6);bar(o,[x,y,.25],[.03,.007,.016])}store('stl',o);
 o=[];bar(o,[0,0,0],[1,1,1]);store('cub',o);
}
const LMP=[[-.6,-.5],[.62,-.42],[.6,.3]];
/* ---- الصور المرسومة على الأسطح ---- */
const T3={},paint3=n=>{if(T3[n])return T3[n];const c=document.createElement('canvas'),x=c.getContext('2d'),r=rnd(n.length*97+5);let W=1024,H=2048;
 if(n==='foil'||n==='sol'){W=H=256}if(n==='bst'){W=512;H=1024}c.width=W;c.height=H;
 const grime=(k,a)=>{for(let i=0;i<k;i++){const X=r()*W,Y=r()*H,h=H*(.02+r()*.12),g=x.createLinearGradient(0,Y,0,Y+h);g.addColorStop(0,`rgba(60,55,50,${a*r()})`);g.addColorStop(1,'rgba(60,55,50,0)');x.fillStyle=g;x.fillRect(X,Y,1+r()*7,h)}},
 lines=(st,al)=>{x.strokeStyle=`rgba(40,48,60,${al})`;x.lineWidth=2;for(let y=st;y<H;y+=st){x.beginPath();x.moveTo(0,y);x.lineTo(W,y);x.stroke();x.fillStyle=`rgba(40,48,60,${al*.8})`;for(let i=0;i<W;i+=16)x.fillRect(i,y+5,2.5,2.5)}for(let i=0;i<8;i++){x.beginPath();for(let y=0;y<H;y+=st*2){const X=(i+(y/st/2%2)*.5)*W/8;x.moveTo(X,y);x.lineTo(X,y+st)}x.stroke()}};
 if(n==='rkt'){const Y=z=>H*(1-z);x.fillStyle='#eceeee';x.fillRect(0,0,W,H);for(let i=0;i<60;i++){x.fillStyle=`rgba(${r()<.5?'255,255,255':'190,200,210'},${.05+r()*.08})`;x.fillRect(r()*W,r()*H,40+r()*200,30+r()*120)}lines(56,.2);
  /* صقيع الخزان */ const f=x.createLinearGradient(0,Y(.55),0,Y(.12));f.addColorStop(0,'rgba(255,255,255,.55)');f.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=f;x.fillRect(0,Y(.55),W,H*.43);
  x.fillStyle='#17191d';x.fillRect(0,Y(.605),W,H*.045);x.fillRect(0,Y(.085),W,H*.085);for(let i=0;i<8;i++){x.fillStyle=i%2?'#17191d':'#eceeee';x.fillRect(i*W/8,Y(.125),W/8,H*.04)}
  x.fillStyle='#0f6b4a';x.fillRect(0,Y(.735),W,H*.022);x.fillStyle='#c9a24a';x.fillRect(0,Y(.711),W,H*.004);x.fillStyle='#2a2d33';x.fillRect(0,Y(.777),W,H*.006);x.fillStyle='rgba(30,36,48,.55)';for(let i=0;i<2;i++)x.fillRect(i*W/2+W*.24,0,3,H*.225);
  /* الاسم على الجهات الأربع */ x.save();x.fillStyle='#16406b';x.textAlign='center';x.textBaseline='middle';x.direction='rtl';x.font='700 96px "Readex Pro",Tahoma,sans-serif';for(const u of[.25,.75]){x.save();x.translate(W*u,Y(.36));x.rotate(-Math.PI/2);x.fillText('استكشاف الفضاء',0,0);x.restore()}x.restore();
  x.fillStyle='#14161a';for(let i=0;i<4;i++)x.fillRect((i+.38)*W/4,Y(.695),26,34);grime(240,.16);const s=x.createLinearGradient(0,Y(.2),0,H);s.addColorStop(0,'rgba(30,24,20,0)');s.addColorStop(1,'rgba(30,24,20,.5)');x.fillStyle=s;x.fillRect(0,Y(.2),W,H*.2)}
 else if(n==='bst'){x.fillStyle='#e9ebeb';x.fillRect(0,0,W,H);lines(64,.22);x.fillStyle='#17191d';x.fillRect(0,H*.88,W,H*.12);x.fillRect(0,H*.215,W,H*.02);x.fillStyle='#0f6b4a';x.fillRect(0,H*.25,W,H*.03);grime(140,.2);const s=x.createLinearGradient(0,H*.6,0,H);s.addColorStop(0,'rgba(30,24,20,0)');s.addColorStop(1,'rgba(30,24,20,.45)');x.fillStyle=s;x.fillRect(0,H*.6,W,H*.4)}
 else if(n==='sol'){x.fillStyle='#0d1c46';x.fillRect(0,0,W,H);for(let i=0;i<8;i++)for(let j=0;j<8;j++){x.fillStyle=['#12265e','#16306f','#0f2152'][(i*3+j*5)%3];x.fillRect(i*32+2,j*32+2,28,28);x.fillStyle='#c4cede55';x.fillRect(i*32+2,j*32+15,28,1.5)}}
 else{x.fillStyle='#fff';x.fillRect(0,0,W,H)}
 const t=gl.createTexture();T3[n]=t;texUp(t,c);return t};
/* ---- الرسم بالبرنامج الجديد ---- */
const FX=[0,0,0,0],put=(id,k,O,c,tx,S,late,sd)=>{const q=[...FX];q[3]=sd||0;const go=()=>{gl.useProgram(P2);const{R,t}=pose,W=view.w,H=view.h,sx=2*cam.f*cam.s/W,sy=2*cam.f*cam.s/H,ox=2*(cam.cx*cam.s+cam.ox)/W-1,oy=1-2*(cam.cy*cam.s+cam.oy)/H,A=90.05/89.95,B=-9/89.95,row=v=>[sx*v[0]+ox*v[2],-sy*v[1]+oy*v[2],A*v[2],v[2]],M=[...row(R[0]),...row(R[1]),...row(R[2]),...row(t)];M[14]+=B;
   gl.uniformMatrix4fv(U2.M,false,M);gl.uniformMatrix4fv(U2.O,false,O);gl.uniform1i(U2.k,k);gl.uniform4fv(U2.col,c);gl.uniform4fv(U2.F,q);gl.uniform2fv(U2.S,S||[2,0]);gl.uniform1f(U2.T,now%600);gl.uniform1f(U2.ps,0);gl.uniform3fv(U2.E,eye());gl.bindTexture(gl.TEXTURE_2D,paint3(tx||'w'));
   gl.bindBuffer(gl.ARRAY_BUFFER,bufs[id].b);gl.vertexAttribPointer(0,3,gl.FLOAT,false,24,0);gl.vertexAttribPointer(1,3,gl.FLOAT,false,24,12);gl.drawArrays(gl.TRIANGLES,0,bufs[id].n);gl.useProgram(P)};late?later.push(go):go()};
const c3=(h,a)=>[...hex(h),a],face=()=>{const R=pose.R,x=[R[0][0],R[1][0],R[2][0]],y=[-R[0][1],-R[1][1],-R[2][1]];return[x,y,V.cross(x,y)]};
const puff=(p,r,a,hot,sd,c='#ffffff')=>put('quad',19,mat(p,[r,r,1],face()),c3(c,a),'w',[hot,0],1,sd);
const flame=(p,d,L,w,a,sd)=>{const e=V.add(p,V.mul(d,L)),n=V.norm(V.cross(d,V.sub(eye(),p)));put('quad',20,mat(V.mix(p,e,.5),[L/2,w,1],[d,n,V.cross(d,n)]),[1,1,1,a],'w',[0,0],1,sd)};
/* الصاروخ في الموضع p، ويتجه نحو d، بمقياس s */
const ship=(p,d,s,fire,low)=>{const b=basis(d,[0,1,0]),B=d[2]>.999?ID:b,at=v=>V.add(p,V.add(V.add(V.mul(B[0],v[0]*s),V.mul(B[1],v[1]*s)),V.mul(B[2],v[2]*s)));
 put('rkt',16,mat(p,[s,s,HR*s],B),[1,1,1,.34],'rkt',[0,0]);for(const x of[-.106,.106])put('bst',16,mat(at([x,0,.02]),[s,s,HB*s],B),[1,1,1,.36],'bst',[0,0]);
 put('bell',16,mat(p,[s,s,s],B),c3('#5c544d',.4),'w',[2,.8]);put('fit',16,mat(p,[s,s,s],B),c3('#c9ccd0',.42),'w',[2,.35]);
 if(fire>0){const D=V.mul(B[2],-1),g=low||1;for(const[x,l,w]of[[-.106,.62,.075],[.106,.62,.075],[0,.74,.1]])flame(at([x,0,-.045]),D,l*fire*g*s*(1+.06*Math.sin(now*43+x*9)),w*s,Math.min(1,fire*1.3),x+.5);G.glow(at([0,0,-.12]),.55*s*fire,'#ffb060',.55*fire)}};
/* ---- المشهد ---- */
const old=A0.draw,oRocket=A0.rocket,oReset=A0.reset,oLeave=A0.leave,oTick=A0.tick,o0=[0,0,.56];
const PF=Array.from({length:26},(_,i)=>{const r=rnd(i*31+7);r();return{a:i/26*TAU+r()*.4,v:.5+r()*.6,t:r()*1.6,z:r(),s:r()}});
A0.pitch=1.33;A0.yaw=-.32;A0.size=2.25;A0.orig=o0;A0.P=[[-.62,-.3,.86],[.6,-.34,.62],[-.42,-.74,.36]];
A0.fx=()=>{const b=sheet.getBoundingClientRect();return document.body.classList.contains('pad')&&b.top<view.h*.4&&b.left>view.w*.35?b.left/2/view.w:.5};
A0.reset=function(){oReset.call(this);this.sm=0;A0.orig=[...o0];orig=A0.orig;document.body.classList.toggle('pad',ready())};
A0.leave=function(){oLeave.call(this);document.body.classList.remove('pad','dusk')};
A0.tick=function(dt){oTick.call(this,dt);if(this.t>=0&&this.t<5&&this.sp<=0&&!anchored)orig=[0,0,o0[2]+Math.max(0,.115*this.t*this.t-.12)*.95];else if(this.sp>0)orig=[0,0,.6]};
A0.draw=function(){
 if(!ready())return old.call(this);const t=Math.max(0,this.t),AR_=mode==='ar',sp=this.sp>0;document.body.classList.add('pad');document.body.classList.toggle('dusk',!AR_&&!sp);
 if(sp){FX[0]=0;FX[1]=0;FX[2]=1;const k=this.sp,a=now*.5+(calm?1:0),c=[0,0,.62];G.shadow(0,0,.6);G.points('sky',c,1.25,spinB(0,now*.03),.022,k);G.ball(c,.5*k+.001,'earth',{B:spinB(.41,now*.12),dir:[-.63,-.58,.516]});
  const q=t=>V.add(c,[.88*Math.cos(t),.88*Math.sin(t),.24*Math.cos(t)]),v=V.norm(V.sub(q(a+.02),q(a)));ship(V.sub(q(a),V.mul(v,.14)),v,.26,.45);return}
 const h=this.t<0?0:.115*t*t,fire=this.t>=0?1:this.cd>0&&this.cd<1?1-this.cd:0,sh=this.t>=0&&t<1.4?.004*Math.sin(now*70):0;
 FX[0]=h;FX[1]=fire*(.85+.15*Math.sin(now*37));FX[2]=AR_?1:0;
 if(!AR_){gl.depthMask(false);put('BALL',17,mat(eye(),[60,60,60]),[1,1,1,1],'w',[0,0]);gl.depthMask(true)}
 if(AR_)G.shadow(0,0,1.15);put('quad',18,mat([0,0,AR_?.004:0],AR_?[.72,.72,1]:[70,70,1]),[1,1,1,1],'w',[0,0]);
 put('twr',16,mat([0,0,0]),c3('#a4a6a8',.62),'w',[2,.25]);put('stl',16,mat([0,0,0]),c3('#a8adb3',.5),'w',[2,.4]);put('tnk',16,mat([0,0,0]),c3('#f1f3f4',.32),'w',[2,0]);put('mnt',16,mat([0,0,0]),c3('#6d7278',.55),'w',[2,.5]);
 /* الذراعان تبتعدان عند الإقلاع */
 {const g=this.t>=0?Math.min(1,t*1.1):this.cd>0&&this.cd<1.6?(1.6-this.cd)*.25:0,a=-g*.95,C=Math.cos(a),S=Math.sin(a),X=.215,Y=.145;put('arm',16,mat([X-X*C+Y*S,Y-X*S-Y*C,0],[1,1,1],[[C,S,0],[-S,C,0],[0,0,1]]),c3('#c4c9ce',.48),'w',[2,.4])}
 ship([sh,0,.135+h],[0,0,1],1,fire,this.t<0?.35:h<.3?.45+h*1.8:1);
 for(const[x,y]of LMP){G.glow([x,y-.01,.25],.075,'#ffe9c0',.75);}
 {const b=.5+.5*Math.sin(now*3.2);G.glow([.27,.2,1.5],.05,'#ff3a2a',.25+.7*b);G.glow([-.58,.56,1.72],.035,'#ff3a2a',.25+.7*b);G.glow([.6,.58,1.72],.035,'#ff3a2a',.25+.7*(1-b))}
 /* بخار التبريد قبل الإقلاع */
 const L=[];if(this.t<0||t<1)for(let i=0;i<9;i++){const u=(now*.22+i/9)%1,s=i%2?1:-1,k=this.t<0?1:1-t;L.push([[s*(.05+.17*u)+.02*Math.sin(i*4),-.03-.05*u*(i%3),(i%3?.86:.36)-.16*u+.03*Math.sin(i*2.7)],.03+.085*u,.34*(1-u)*Math.min(1,u*6)*(.55+.45*(this.fuel||0))*k,0,i*.13])}
 /* دخان الإقلاع */
 if(fire){const g=this.t<0?fire*.3:1;PF.forEach((q,i)=>{const T0=(this.t<0?0:t)+fire*.3,u=(T0*.62+q.t)%1.7/1.7,e=this.t<0?.35:Math.min(1,.4+t*.35),r=(.12+1.05*Math.pow(u,.7)*q.v)*e,f=this.t<0?1:1-clamp((t-3)/2,0,1)*.6;L.push([[r*Math.cos(q.a),r*Math.sin(q.a)*.9,.05+(.05+.42*u*q.z)*e],(.13+.36*u)*e,.92*(1-u*u)*Math.min(1,u*9+.2)*g*f,Math.max(0,.75-u*1.7)*fire/(1+h*2.2),q.s])});
  if(h>.12)for(let i=0;i<9;i++){const z=.1+h*i/9;L.push([[.03*Math.sin(i*5+now),.03*Math.cos(i*3),z],.08+.1*(1-i/9),.5*Math.min(1,h)*(1-clamp((t-3.6)/1.4,0,1)),.35*i/9,i*.21])}}
 const E=eye();L.map(p=>[V.len(V.sub(p[0],E)),p]).sort((a,b)=>b[0]-a[0]).forEach(([,p])=>puff(...p));
 if(stepNow?.lift||stepNow?.k==='end')return;
 this.P.forEach((p,i)=>{const c=V.add(p,[0,0,.018*Math.sin(now*1.3+i*2)]),on=this.seen[i];G.glow(c,.27,'#fff1d0',.2);
  if(i===0){const a=now*.35,b=[[Math.cos(a),Math.sin(a),0],[-Math.sin(a),Math.cos(a),0],[0,0,1]],at=v=>V.add(c,V.add(V.add(V.mul(b[0],v[0]),V.mul(b[1],v[1])),[0,0,v[2]]));put('cub',16,mat(c,[.042,.042,.056],b),c3('#e0ae4e',.3),'w',[3,.9]);
   const pb=s=>[b[0],[0,0,1],V.mul(b[1],1)];for(const s of[-1,1]){for(const k of[0,1])put('cub',16,mat(at([s*(.095+k*.082),0,0]),[.039,.046,.0022],pb(s)),[1,1,1,.22],'sol',[1,.25]);put('cub',16,mat(at([s*.05,0,0]),[.01,.004,.004],b),c3('#c8ccd2',.4),'w',[2,.7])}
   emit('dome',1,mat(at([0,-.046,.02]),[.036,.036,.016],[b[0],[0,0,1],V.mul(b[1],-1)]),rgba('#eef1f4'));put('cub',16,mat(at([0,0,.068]),[.002,.002,.014],b),c3('#dfe3e8',.4),'w',[2,.7])}
  if(i===1){for(let k=0;k<9;k++){const q=V.norm([Math.sin(k*2.4),Math.cos(k*2.4),Math.sin(k*1.1)]);G.rock(V.add(c,V.mul(q,.068+.012*Math.sin(now*.8+k))),[.013+.005*(k%3),.012+.004*(k%2),.012],k%3?k%3===1?'#6fc7b0':'#f0a0c4':'#ffd08a')}G.rock(V.add(c,[.012,-.008,0]),[.043,.04,.041],'#8a4fa0');G.rock(V.add(c,[.02,-.036,.012]),[.013,.011,.012],'#c78ad6');G.cloud(c,[.108,.104,.104],'#ffc9de',.34);G.blob(c,[.115,.111,.111],'#ffe3ee',.75)}
  if(i===2){const w=.3*Math.sin(now*1.1),n=V.norm([w*.5,-1,.35]),u=V.norm(V.cross([0,0,1],n)),v=V.cross(n,u),r=(x,y)=>V.add(c,V.add(V.mul(u,x),V.mul(v,y)));const T4=[[0,.15],[.105,.03],[0,-.15],[-.105,.03]],id='kite';if(!bufs[id]){const o=[],z=[0,0,1];for(const s of[1,-1])for(let a=0;a<8;a++)for(let b=0;b<8;b++){const f=(a,b)=>{const y=b/8*2-1,W=y>.2?(1-y)/.8:(y+1)/1.2,x=a/8*W;return[[s*x,y,-.16*Math.pow(x,1.5)-.05*y*y],V.norm([s*.3*Math.sqrt(x+.01),0,1])]};tri(o,f(a,b),f(a+1,b),f(a+1,b+1),f(a,b),f(a+1,b+1),f(a,b+1))}store(id,o);}
   const B=[u,v,n];put('kite',16,mat(c,[.115,.155,.115],B),c3('#138a5c',.7),'w',[2,0]);const st=(a,b)=>put('cub',16,mat(V.add(V.mix(a,b,.5),V.mul(n,.003)),[.0022,V.len(V.sub(b,a))/2,.0022],(()=>{const d=V.norm(V.sub(b,a));return[V.norm(V.cross(d,n)),d,n]})()),c3('#f3ead6',.6),'w',[2,0]);st(r(0,-.155),r(0,.155));st(r(-.108,.031),r(.108,.031));
   let a=r(0,-.155);for(let k=1;k<9;k++){const b=V.add(c,[.028*Math.sin(now*2.4-k*.8)*k*.4,.01*k,-.155-.027*k]);G.tube(a,b,.0016,'#f3ead6');if(k%2===0){G.rock(V.add(b,[.012,0,0]),[.012,.004,.007],'#e2533a');G.rock(V.add(b,[-.012,0,0]),[.012,.004,.007],'#e2533a')}a=b}}
  G.label('h'+i,V.add(c,[0,0,i===2?.2:.17]),on?HERO[i][0]:HERO[i][3],on?'ok':'')})};
}
