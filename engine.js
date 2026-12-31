/* محرك الواقع المعزز: التعرف على البطاقة، والرسم، والتفاعل. بلا مكتبات خارجية. */
"use strict";
const $=i=>document.getElementById(i), ar=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]).replace(/([٠-٩])\.([٠-٩])/g,'$1٫$2');
const uiPref=(()=>{try{return JSON.parse(localStorage.getItem('space-ui'))||{}}catch{return{}}})();
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches||!!uiPref.mo;
/* ---------- 1. Scan card pattern ---------- */
const BITS=['1011','0100','0110','0001'];
const code=BITS.join('');
/* ---------- 2. Card detector (runs on a small grey copy of each frame) ---------- */
const solve=(A,b)=>{const n=b.length;for(let i=0;i<n;i++){let p=i;for(let r=i+1;r<n;r++)if(Math.abs(A[r][i])>Math.abs(A[p][i]))p=r;
  [A[i],A[p]]=[A[p],A[i]];[b[i],b[p]]=[b[p],b[i]];if(Math.abs(A[i][i])<1e-9)return null;
  for(let r=0;r<n;r++)if(r!==i){const k=A[r][i]/A[i][i];for(let c=i;c<n;c++)A[r][c]-=k*A[i][c];b[r]-=k*b[i]}}
  return b.map((v,i)=>v/A[i][i])};
const homog=(s,d)=>{const A=[],b=[];s.forEach(([x,y],i)=>{const[u,v]=d[i];A.push([x,y,1,0,0,0,-u*x,-u*y],[0,0,0,x,y,1,-v*x,-v*y]);b.push(u,v)});const h=solve(A,b);return h&&[...h,1]};
const app=(h,x,y)=>{const w=h[6]*x+h[7]*y+1;return[(h[0]*x+h[1]*y+h[2])/w,(h[3]*x+h[4]*y+h[5])/w]};
const UNIT=[[0,0],[1,0],[1,1],[0,1]];
function detect(px,W,H){
  const N=W*H,g=new Uint8Array(N),I=new Uint32Array((W+1)*(H+1));
  for(let i=0;i<N;i++)g[i]=(px[i*4]*77+px[i*4+1]*150+px[i*4+2]*29)>>8;
  for(let y=0;y<H;y++){let s=0;for(let x=0;x<W;x++){s+=g[y*W+x];I[(y+1)*(W+1)+x+1]=I[y*(W+1)+x+1]+s}}
  const R=Math.round(Math.max(W,H)/9),dark=new Uint8Array(N);
  for(let y=0;y<H;y++){const y0=Math.max(0,y-R),y1=Math.min(H,y+R+1);for(let x=0;x<W;x++){const x0=Math.max(0,x-R),x1=Math.min(W,x+R+1);
    const m=(I[y1*(W+1)+x1]-I[y0*(W+1)+x1]-I[y1*(W+1)+x0]+I[y0*(W+1)+x0])/((y1-y0)*(x1-x0)),v=g[y*W+x];dark[y*W+x]=v<m*.82?1:0}}
  const at=(x,y)=>{x=Math.max(0,Math.min(W-1.01,x));y=Math.max(0,Math.min(H-1.01,y));const a=x|0,b=y|0,u=x-a,v=y-b,i=b*W+a;return(g[i]*(1-u)+g[i+1]*u)*(1-v)+(g[i+W]*(1-u)+g[i+W+1]*u)*v};
  const Q=new Int32Array(N);let best=null;
  for(let s=0;s<N;s++){if(dark[s]!==1)continue;
    let a=0,b=0,sx=0,sy=0,x0=W,x1=0,y0=H,y1=0;Q[b++]=s;dark[s]=2;
    while(a<b){const i=Q[a++],x=i%W,y=(i/W)|0;sx+=x;sy+=y;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;
      if(x>0&&dark[i-1]===1){dark[i-1]=2;Q[b++]=i-1}if(x<W-1&&dark[i+1]===1){dark[i+1]=2;Q[b++]=i+1}
      if(y>0&&dark[i-W]===1){dark[i-W]=2;Q[b++]=i-W}if(y<H-1&&dark[i+W]===1){dark[i+W]=2;Q[b++]=i+W}}
    if(b<150||x1-x0<22||y1-y0<22||x0<1||y0<1||x1>W-2||y1>H-2)continue;
    const cx=sx/b,cy=sy/b,far=(f)=>{let m=-1e9,k=0;for(let j=0;j<b;j++){const i=Q[j],v=f(i%W,(i/W)|0);if(v>m){m=v;k=i}}return[[k%W,(k/W)|0],m]};
    const[p0]=far((x,y)=>(x-cx)**2+(y-cy)**2),[p1]=far((x,y)=>(x-p0[0])**2+(y-p0[1])**2);
    const nx=p1[1]-p0[1],ny=p0[0]-p1[0],L=Math.hypot(nx,ny),sd=(x,y)=>((x-p0[0])*nx+(y-p0[1])*ny)/L;
    const[p2,d2]=far(sd),[p3,d3]=far((x,y)=>-sd(x,y));if(d2<L*.12||d3<L*.12)continue;
    let q=[p0,p2,p1,p3];const area=q.reduce((t,p,i)=>{const n=q[(i+1)%4];return t+p[0]*n[1]-n[0]*p[1]},0)/2;if(area<0)q=[p0,p3,p1,p2];
    /* sub-pixel edges */
    const lines=q.map((p,i)=>{const n=q[(i+1)%4],dx=n[0]-p[0],dy=n[1]-p[1],l=Math.hypot(dx,dy),ox=dy/l,oy=-dx/l,pts=[],reach=Math.max(2.5,l*.04);
      for(let k=2;k<=18;k++){const bx=p[0]+dx*k/20,by=p[1]+dy*k/20;let gm=0,gt=0;for(let t=-reach;t<=reach;t+=.5){const e=at(bx+ox*(t+.7),by+oy*(t+.7))-at(bx+ox*(t-.7),by+oy*(t-.7));if(e>gm){gm=e;gt=t}}
        if(gm>14)pts.push([bx+ox*gt,by+oy*gt])}
      if(pts.length<9)return null;let mx=0,my=0;pts.forEach(z=>{mx+=z[0];my+=z[1]});mx/=pts.length;my/=pts.length;let xx=0,xy=0,yy=0;pts.forEach(z=>{const u=z[0]-mx,v=z[1]-my;xx+=u*u;xy+=u*v;yy+=v*v});
      const an=.5*Math.atan2(2*xy,xx-yy);return[mx,my,Math.cos(an),Math.sin(an)]});
    if(lines.some(l=>!l))continue;
    const c=lines.map((l,i)=>{const k=lines[(i+3)%4],D=k[2]*l[3]-k[3]*l[2],t=((l[0]-k[0])*l[3]-(l[1]-k[1])*l[2])/D;return[k[0]+k[2]*t,k[1]+k[3]*t]});
    if(c.some((p,i)=>!isFinite(p[0]+p[1])||Math.hypot(p[0]-q[i][0],p[1]-q[i][1])>L*.15))continue;
    const h=homog(UNIT,c);if(!h)continue;
    const cell=[];let lo=255,hi=0;for(let y=0;y<6;y++)for(let x=0;x<6;x++){let v=0;for(const u of[.35,.65])for(const w of[.35,.65])v+=at(...app(h,(x+u)/6,(y+w)/6));v/=4;cell.push(v);lo=Math.min(lo,v);hi=Math.max(hi,v)}
    if(hi-lo<35)continue;const th=(lo+hi)/2,bit=cell.map(v=>v>th?1:0);
    if(bit.some((v,i)=>v&&(i<6||i>29||i%6===0||i%6===5)))continue;
    for(let r=0;r<4;r++){let e=0;for(let y=0;y<4;y++)for(let x=0;x<4;x++){let u=x,v=y;for(let k=0;k<r;k++)[u,v]=[3-v,u];e+=bit[(v+1)*6+u+1]!=+code[y*4+x]}
      if(e===0&&(!best||L>best.L))best={L,c:[0,1,2,3].map(i=>c[(i+r)%4])}}
  }
  return best&&best.c;
}

/* ---------- 3. Pose: card plane -> camera (x right, y down, z forward) ---------- */
const FIT=.5;
const SQ=[[-.5,.5],[.5,.5],[.5,-.5],[-.5,-.5]];
function poseOf(c,f,cx,cy){
  const h=homog(SQ,c.map(p=>[(p[0]-cx)/f,(p[1]-cy)/f]));if(!h)return null;
  let a=[h[0],h[3],h[6]],b=[h[1],h[4],h[7]],t=[h[2],h[5],1];const la=Math.hypot(...a),lb=Math.hypot(...b),k=2/(la+lb);
  a=a.map(v=>v/la);b=b.map(v=>v/lb);const m=a.map((v,i)=>v+b[i]),d=a.map((v,i)=>v-b[i]),lm=Math.hypot(...m),ld=Math.hypot(...d),q=Math.SQRT1_2;
  a=m.map((v,i)=>(v/lm+d[i]/ld)*q);b=m.map((v,i)=>(v/lm-d[i]/ld)*q);
  const n=[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
  return{R:[a,b,n],t:t.map(v=>v*k/FIT)}; /* R holds columns; the model is FIT times the card */
}


/* ---------- 4. Small vector kit ---------- */
const V={add:(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],sub:(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],mul:(a,k)=>[a[0]*k,a[1]*k,a[2]*k],dot:(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],
 cross:(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],len:a=>Math.hypot(a[0],a[1],a[2]),norm:a=>{const l=Math.hypot(a[0],a[1],a[2])||1;return[a[0]/l,a[1]/l,a[2]/l]},
 mix:(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t]};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),D2R=Math.PI/180,TAU=Math.PI*2,ID=[[1,0,0],[0,1,0],[0,0,1]];
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);
/* basis (columns) whose z axis is a */
const basis=(a,ref=[0,1,0])=>{const z=V.norm(a);let x=V.cross(ref,z);if(V.len(x)<1e-3)x=V.cross([1,0,0],z);x=V.norm(x);return[x,V.cross(z,x),z]};
/* globe turned so that longitude lon faces direction u, with north along axis a */
const globe=(a,u,lon)=>{const z=V.norm(a),p=V.norm(V.sub(u,V.mul(z,V.dot(u,z)))),q=V.cross(z,p),c=Math.cos(lon*D2R),s=Math.sin(lon*D2R);return[V.sub(V.mul(p,c),V.mul(q,s)),V.add(V.mul(p,s),V.mul(q,c)),z]};
const spinB=(tilt,ang)=>globe([-Math.sin(tilt),0,Math.cos(tilt)],[Math.cos(ang),Math.sin(ang),0],0);

/* ---------- 5. Renderer ---------- */
const cv=$('gl'),gl=cv.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:true});
const VS=`attribute vec3 p,n;uniform mat4 M,O;uniform float ps;varying vec3 vn,w,l;void main(){vec4 q=O*vec4(p,1.);w=q.xyz;l=p;vn=mat3(O[0].xyz,O[1].xyz,O[2].xyz)*n;if(ps>0.)vn=n;gl_Position=M*q;gl_PointSize=max(1.,ps/gl_Position.w);}`;
const EXD=gl&&gl.getExtension('OES_standard_derivatives');
/* أنواع الرسم k: 0 كرة، 1 مجسم صلب، 2 لون ثابت، 3 وهج، 4 نقط، 5 ليل، 6 غاز شفاف، 7 إكليل الشمس، 8 غلاف جوي، 9 حلقات زحل، 10 أرض خشنة */
const FS=`${EXD?'#extension GL_OES_standard_derivatives:enable\n':''}precision highp float;varying vec3 vn,w,l;uniform sampler2D tx;uniform int k;uniform vec4 col,L;uniform mat3 B;uniform float dash,T;uniform vec3 E;uniform vec2 S;
float h1(vec2 p){p=fract(p*vec2(.1031,.1030)+.137);p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){return ns(p)*.5+ns(p*2.1+3.1)*.27+ns(p*4.3+7.7)*.15+ns(p*8.9+1.3)*.08;}
void main(){
 vec3 N=normalize(vn),V=normalize(E-w),Q=normalize(L.w<.5?L.xyz:L.xyz-w);float d=1.,m=max(dot(N,V),0.);
 if(L.w<1.5)d=dot(N,Q);
 if(k==0){vec3 q=vec3(dot(N,B[0]),dot(N,B[1]),dot(N,B[2]));float u=atan(q.y,q.x)/6.28318+.5;vec2 uv=vec2(u,acos(clamp(q.z,-1.,1.))/3.14159);
  ${EXD?'float u2=fract(u+.5)-.5;if(fwidth(u2)<fwidth(u)-.001)uv.x=u2;':''}
  vec3 c=texture2D(tx,uv).rgb;if(abs(q.z)>.985)c=mix(c,texture2D(tx,vec2(.3,uv.y),3.).rgb,smoothstep(.985,.992,abs(q.z)));
  if(S.x>1.5){gl_FragColor=vec4(col.rgb*(.7+.38*m),1.);}
  else if(S.x>.5){float a=c.r,b=texture2D(tx,uv*vec2(2.,2.)+vec2(T*.006,.31)).r,g=clamp(a*.62+b*.5-.08,0.,1.),e=pow(1.-m,2.2);
   vec3 hot=mix(col.rgb,vec3(1.),.62),low=col.rgb*mix(vec3(.62,.42,.3),vec3(.6,.68,.85),step(col.r,col.b-.01));c=g<.5?mix(low,col.rgb,g*2.):mix(col.rgb,hot,g*2.-1.);
   gl_FragColor=vec4(c*(1.06-.3*e)+col.rgb*e*.34,1.);}
  else{float s=L.w>1.5?.5+.58*m:mix(.15,.27,step(.5,L.w))+.95*pow(clamp((d+.05)/1.05,0.,1.),.6)*mix(1.,.9,step(.5,L.w));vec3 o=c*col.rgb*s;
   if(S.y>.5){float sea=smoothstep(.04,.2,c.b-c.r)*step(c.r,.35),sp=pow(max(dot(reflect(-Q,N),V),0.),26.);float ld=L.w>1.5?1.:smoothstep(-.1,.4,d);o+=vec3(1.,.95,.82)*sp*sea*.42*step(L.w,1.5)+vec3(.32,.6,1.)*pow(1.-m,2.6)*.75*ld;}
   gl_FragColor=vec4(o,1.);}}
 else if(k==1){float s=.4+.6*max(0.,dot(N,normalize(vec3(.5,-.45,.75))))+.16*pow(1.-m,3.);float sp=pow(max(dot(reflect(-normalize(vec3(.5,-.45,.75)),N),V),0.),22.)*.32;if(dash<-.5){sp=0.;}if(dash<-.5)s*=.72+.56*fbm(l.xy*3.+l.z*2.3+N.xy*1.7);gl_FragColor=vec4((col.rgb*s+sp)*col.a,col.a);}
 else if(k==2){float on=dash>0.?step(.42,fract(l.z*dash)):1.;gl_FragColor=vec4(col.rgb*col.a,col.a)*on;}
 else if(k==3){float f=clamp(1.-length(l.xy),0.,1.),a=(f*f*.75+f*f*f*f*.45)*col.a*1.35;a=min(a,1.);gl_FragColor=vec4(col.rgb*a,a*.86);}
 else if(k==4){float r=length(gl_PointCoord-.5);float a=(1.-smoothstep(.06,.5,r))*col.a;a*=a*.6+.6;gl_FragColor=vec4(vn*a,a);}
 else if(k==5){float a=(1.-smoothstep(-.12,.04,d))*col.a;gl_FragColor=vec4(col.rgb*a,a);}
 else if(k==7){float r=length(l.xy),t=atan(l.y,l.x),q=.42,f=clamp((1.-r)/(1.-q),0.,1.),y=.8+.2*sin(t*7.+T*.21)+.14*sin(t*13.-T*.33)+.1*sin(t*23.+T*.5),a=(pow(f,2.3)*.72*y+pow(f,7.)*.4)*col.a;a=clamp(a,0.,1.);gl_FragColor=vec4(mix(col.rgb,vec3(1.,.93,.7),pow(f,5.)*.6)*a,a*.8);}
 else if(k==8){float x=dot(N,V)/.36,a=clamp(x,0.,1.)*clamp(x,0.,1.)*(1.-smoothstep(1.,2.1,x)*1.)*col.a;if(L.w<1.5)a*=smoothstep(-.25,.35,d);if(dot(N,V)<0.)a=0.;gl_FragColor=vec4(col.rgb*a,a*.55);}
 else if(k==9){float r=length(l.xy);float g=(r-.54)/.46,a=smoothstep(0.,.03,g)*(1.-smoothstep(.97,1.,g));a*=mix(.55,1.,smoothstep(.0,.35,g));a*=1.-.93*smoothstep(.655,.665,g)*(1.-smoothstep(.725,.735,g));a*=1.-.5*smoothstep(.905,.91,g)*(1.-smoothstep(.922,.927,g));float n=ns(vec2(g*60.,2.))*.6+ns(vec2(g*150.,9.))*.4;${EXD?'n=mix(n,.5,smoothstep(.004,.022,fwidth(g)));':''}a*=.62+.5*n;
  float sh=1.;if(L.w<1.5){vec3 C=w-B[0];float R=B[1].x;vec3 q=C-Q*dot(C,Q);if(dot(C,Q)<0.)sh=.42+.58*smoothstep(R*.93,R*1.03,length(q));}
  vec3 c=mix(vec3(.72,.6,.42),vec3(.97,.9,.74),n*.6+.4*g)*sh;a=clamp(a,0.,1.)*.95;gl_FragColor=vec4(c*a,a);}
 else if(k==10){vec2 p=l.xy*dash;float n=fbm(p*1.6),n2=fbm(p*1.6+vec2(.05,-.05)),s=.66+.55*n+(n-n2)*3.4,f=1.-smoothstep(.93,1.,length(l.xy))*.35;gl_FragColor=vec4(col.rgb*clamp(s,.3,1.5)*f*col.a,col.a);}
 else if(k==11){float q=length(l.xy);vec2 p=l.xy/max(q,.001);float g=dot(p,normalize(vec2(-.5,.45))),n=ns(l.xy*5.+w.xy*9.),s=q<.74?.62-.42*g*smoothstep(.1,.74,q)-.1*(1.-q):1.05+.38*g,a=1.-smoothstep(.8+.12*n,1.,q);s*=.86+.28*n;a*=col.a;gl_FragColor=vec4(col.rgb*clamp(s,.12,1.6)*a,a);}
 else if(k==14){float a=col.a*(1.-.7*l.z)*smoothstep(0.,.9,abs(dot(N,V)))*1.5;a=min(a,.9);gl_FragColor=vec4(col.rgb*a,a);}
 else if(k==15){float q=length(l.xy),g=(q-.3)/.7,A=atan(l.y,l.x)-T*(1.1-.6*q),n=fbm(vec2(q*13.+A*.55,sin(A)*1.6+q*4.))*.75+ns(vec2(q*46.,A*2.))*.25,a=smoothstep(0.,.05,g)*pow(clamp(1.-g,0.,1.),1.1)*(.45+1.15*n)*1.6;vec3 c=mix(vec3(1.,.95,.8),vec3(1.,.55,.14),smoothstep(0.,.38,g));c=mix(c,vec3(.7,.13,.04),smoothstep(.34,1.,g));a=clamp(a,0.,1.)*col.a;gl_FragColor=vec4(c*a,a*.8);}
 else if(k==12){float n=fbm(l.xy*2.4+l.z*1.7+w.xy*1.3),a=smoothstep(.12,.8,m*(.55+.95*n))*col.a;gl_FragColor=vec4(col.rgb*(.72+.42*max(N.z,0.)+.16*n)*a,a);}
 else if(k==13){float u=(l.x+1.)*.5,v=l.y/(.16+.84*u),f=exp(-v*v*3.6),a=pow(1.-u,1.35)*f*col.a*smoothstep(0.,.05,u+.02);a*=.82+.36*ns(vec2(u*5.-T*.9,l.y*6.));gl_FragColor=vec4(col.rgb*a,a*.6);}
 else {float a=col.a*(.25+.75*pow(1.-abs(dot(N,V)),1.5));gl_FragColor=vec4(col.rgb*a,a);}
}`;
const FS0=`precision mediump float;varying vec3 vn,w,l;uniform sampler2D tx;uniform int k;uniform vec4 col,L;uniform mat3 B;uniform float dash,T;uniform vec3 E;uniform vec2 S;
void main(){vec3 N=normalize(vn);float d=1.;if(L.w<1.5)d=dot(N,normalize(L.w<.5?L.xyz:L.xyz-w));
 if(k==0){vec3 q=vec3(dot(N,B[0]),dot(N,B[1]),dot(N,B[2]));vec3 c=texture2D(tx,vec2(fract(atan(q.y,q.x)/6.28318+.5),acos(clamp(q.z,-1.,1.))/3.14159)).rgb;if(S.x>1.5)c=vec3(1.);else if(S.x>.5)c=vec3(.6+.5*c.r);gl_FragColor=vec4(c*col.rgb*(L.w>1.5?1.:.2+.85*smoothstep(-.08,.5,d)),1.);}
 else if(k==3||k==7){float a=(1.-smoothstep(.15,1.,length(l.xy)))*col.a*.7;gl_FragColor=vec4(col.rgb*a,a);}
 else if(k==4){float a=(1.-smoothstep(.1,.5,length(gl_PointCoord-.5)))*col.a;gl_FragColor=vec4(vn*a,a);}
 else if(k==5){float a=(1.-smoothstep(-.12,.04,d))*col.a;gl_FragColor=vec4(col.rgb*a,a);}
 else if(k==9||k==15){float r=length(l.xy),a=step(k==9?.54:.3,r)*.8;gl_FragColor=vec4((k==9?vec3(.9,.8,.6):vec3(1.,.55,.15))*a,a);}
 else if(k==13){float a=(1.-(l.x+1.)*.5)*(1.-abs(l.y))*col.a*.7;gl_FragColor=vec4(col.rgb*a,a);}
 else if(k==8){discard;}
 else{float s=k==1||k==12?.5+.5*max(0.,dot(N,normalize(vec3(.5,-.45,.75)))):1.;if(k==2&&dash>0.)s=step(.42,fract(l.z*dash));gl_FragColor=k==2?vec4(col.rgb*col.a,col.a)*s:vec4(col.rgb*s*col.a,col.a);}}`;
const U={},bufs={};let P,dyn;
if(gl){
 const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));return o};
 P=gl.createProgram();gl.attachShader(P,sh(gl.VERTEX_SHADER,VS));let fs=sh(gl.FRAGMENT_SHADER,FS);if(!gl.getShaderParameter(fs,gl.COMPILE_STATUS))fs=sh(gl.FRAGMENT_SHADER,FS0);gl.attachShader(P,fs);gl.bindAttribLocation(P,0,'p');gl.bindAttribLocation(P,1,'n');gl.linkProgram(P);gl.useProgram(P);
 for(const u of['M','O','ps','tx','k','col','L','B','dash','T','E','S'])U[u]=gl.getUniformLocation(P,u);
 gl.enableVertexAttribArray(0);gl.enableVertexAttribArray(1);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
 dyn=gl.createBuffer();
}
const store=(id,v)=>{if(!gl)return;const b=bufs[id]?.b||gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(v),gl.STATIC_DRAW);bufs[id]={b,n:v.length/6}};
const tri=(o,...q)=>{for(const[p,n]of q)o.push(...p,...(n||p))};
{ const big=[];{const n=72,m=44,pt=(i,j)=>{const a=i/n*TAU,b=j/m*Math.PI;return[[Math.cos(a)*Math.sin(b),Math.sin(a)*Math.sin(b),Math.cos(b)]]};for(let i=0;i<n;i++)for(let j=0;j<m;j++)tri(big,pt(i,j),pt(i+1,j),pt(i+1,j+1),pt(i,j),pt(i+1,j+1),pt(i,j+1))}store('BALL',big);
  const o=[],n=40,m=26,pt=(i,j)=>{const a=i/n*TAU,b=j/m*Math.PI;return[[Math.cos(a)*Math.sin(b),Math.sin(a)*Math.sin(b),Math.cos(b)]]};
  for(let i=0;i<n;i++)for(let j=0;j<m;j++)tri(o,pt(i,j),pt(i+1,j),pt(i+1,j+1),pt(i,j),pt(i+1,j+1),pt(i,j+1));store('ball',o);
  const h=[];for(let i=0;i<n;i++)for(let j=0;j<13;j++)tri(h,pt(i,j),pt(i+1,j),pt(i+1,j+1),pt(i,j),pt(i+1,j+1),pt(i,j+1));store('dome',h);
  const z=[0,0,1];store('quad',[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]].flatMap(([x,y])=>[x,y,0,...z]));
  const c=[];for(let i=0;i<48;i++){const a=i/48*TAU,b=(i+1)/48*TAU;tri(c,[[0,0,0],z],[[Math.cos(a),Math.sin(a),0],z],[[Math.cos(b),Math.sin(b),0],z])}store('disc',c);
  const t=[];for(let i=0;i<16;i++){const a=i/16*TAU,b=(i+1)/16*TAU,q=(a,z)=>[[Math.cos(a),Math.sin(a),z],[Math.cos(a),Math.sin(a),0]];tri(t,q(a,0),q(b,0),q(b,1),q(a,0),q(b,1),q(a,1))}store('tube',t);
  const k=[];for(let i=0;i<16;i++){const a=i/16*TAU,b=(i+1)/16*TAU,q=(a,z,r)=>[[r*Math.cos(a),r*Math.sin(a),z],[Math.cos(a),Math.sin(a),.4]];tri(k,q(a,0,1),q(b,0,1),q((a+b)/2,1,0))}store('cone',k);
  const x=[];for(const s of[-1,1])for(let ax=0;ax<3;ax++){const f=(u,v)=>{const p=[0,0,0],n=[0,0,0];p[ax]=s;p[(ax+1)%3]=u;p[(ax+2)%3]=v;n[ax]=s;return[p,n]};tri(x,f(-1,-1),f(1,-1),f(1,1),f(-1,-1),f(1,1),f(-1,1))}store('box',x);
}
/* planet surfaces are painted once, when first needed */
const TX={},rnd=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const LAND=[[[-168,66],[-125,70],[-95,72],[-62,58],[-56,50],[-70,43],[-81,30],[-81,25],[-97,27],[-97,20],[-87,15],[-79,8],[-84,9],[-105,20],[-115,31],[-124,40],[-130,54],[-150,60]],[[-79,8],[-60,9],[-35,-6],[-40,-22],[-55,-35],[-66,-45],[-68,-55],[-75,-50],[-71,-20],[-81,-5]],
 [[-17,15],[-10,30],[-6,36],[10,37],[20,32],[32,31],[37,20],[43,12],[51,12],[40,-5],[40,-17],[33,-28],[20,-35],[12,-18],[9,3],[-8,5]],[[-9,37],[-9,43],[0,49],[8,55],[5,60],[14,68],[30,71],[60,69],[100,77],[140,73],[178,68],[162,60],[142,55],[135,43],[127,37],[121,31],[110,21],[106,10],[100,14],[92,21],[80,14],[77,8],[72,20],[60,25],[57,24],[59,21],[52,16],[43,13],[35,28],[36,36],[27,37],[22,38],[14,41],[4,43]],
 [[114,-22],[130,-12],[137,-16],[142,-11],[153,-27],[147,-38],[135,-33],[116,-35]],[[-50,82],[-20,80],[-22,70],[-42,60],[-54,70]],[[44,-14],[50,-16],[46,-25],[43,-22]],[[96,4],[106,-6],[118,-4],[118,5],[108,2]],[[131,32],[140,36],[143,43],[138,37]]];
const PAINT={
 blobs(c,cols,n,a,b,s){const r=rnd(s);for(let i=0;i<n;i++){c.fillStyle=cols[i%cols.length];c.beginPath();c.ellipse(r()*1024,30+r()*450,a+r()*b,(a+r()*b)*.55,r()*3,0,7);c.fill()}},
 crat(c,l,d,n,s){const r=rnd(s);for(let i=0;i<n;i++){const x=r()*1024,y=20+r()*470,q=3+r()*11;c.fillStyle=l;c.beginPath();c.arc(x,y,q+2,0,7);c.fill();c.fillStyle=d;c.beginPath();c.arc(x+1,y+1,q,0,7);c.fill()}},
 bands(c,cols,s){const r=rnd(s);let y=0,i=0;while(y<512){const h=16+r()*44;c.fillStyle=cols[i++%cols.length];c.beginPath();c.moveTo(0,y);for(let x=0;x<=1024;x+=64)c.lineTo(x,y+Math.sin(x/1024*TAU*(2+i%4))*5);c.lineTo(1024,512);c.lineTo(0,512);c.fill();y+=h}},
 earth(c){c.fillStyle='#1f6fb8';c.fillRect(0,0,1024,512);c.fillStyle='#4e9a57';for(const s of LAND){c.beginPath();s.forEach(([a,b],i)=>c[i?'lineTo':'moveTo']((a+180)/360*1024,(90-b)/180*512));c.fill()}c.fillStyle='#d2b278';for(const[a,b,r,q]of[[12,23,62,19],[46,23,26,16],[134,-25,26,14]]){c.beginPath();c.ellipse((a+180)/360*1024,(90-b)/180*512,r,q,0,0,7);c.fill()}c.fillStyle='#f4f8fa';c.fillRect(0,0,1024,26);c.fillRect(0,460,1024,52)},
 moon(c){c.fillStyle='#cfcac0';c.fillRect(0,0,1024,512);PAINT.blobs(c,['#9a958c'],16,26,30,7);PAINT.crat(c,'#e6e2d9','#a8a399',90,5)},
 sun(c){c.fillStyle='#ffb52e';c.fillRect(0,0,1024,512);PAINT.blobs(c,['#ffd260','#ffa21f','#ffc648'],70,20,50,11)},
 mercury(c){c.fillStyle='#a39789';c.fillRect(0,0,1024,512);PAINT.blobs(c,['#8d8174'],12,20,40,3);PAINT.crat(c,'#c2b7aa','#7d7267',130,9)},
 venus(c){PAINT.bands(c,['#e6bf78','#dcae5f','#efd097','#d8a552'],4);PAINT.blobs(c,['#f3dcaa88'],26,40,60,2)},
 venusrock(c){c.fillStyle='#a5562a';c.fillRect(0,0,1024,512);PAINT.blobs(c,['#c9772f','#7d3b1c','#e09a3c'],50,18,50,8)},
 mars(c){c.fillStyle='#c4552d';c.fillRect(0,0,1024,512);PAINT.blobs(c,['#a03f20','#d9764a','#8f3a22'],36,22,50,6);c.fillStyle='#fff';c.fillRect(0,0,1024,24);c.fillRect(0,494,1024,18)},
 jupiter(c){PAINT.bands(c,['#e3c3a0','#b77a52','#efdcc2','#a8683f','#d9a679'],7);c.fillStyle='#c0452b';c.beginPath();c.ellipse(420,330,60,28,0,0,7);c.fill()},
 saturn(c){PAINT.bands(c,['#ead6a4','#d9bf85','#f2e4bd'],5)},
 neptune(c){PAINT.bands(c,['#3b6fd8','#2f5fc4','#5587e6'],9)},
 uranus(c){PAINT.bands(c,['#a9e3e6','#9adadf','#b9ecec'],12)},
 pluto(c){c.fillStyle='#bfa88c';c.fillRect(0,0,1024,512);PAINT.blobs(c,['#8d6f55','#d9c7ad','#75543d'],24,30,60,13);c.fillStyle='#f1e8da';c.beginPath();c.ellipse(470,270,95,62,.3,0,7);c.ellipse(570,262,80,56,-.3,0,7);c.fill()},
 white(c){c.fillStyle='#fff';c.fillRect(0,0,1024,512);PAINT.blobs(c,['#e9e9e9','#f6f6f6','#dcdcdc'],60,20,50,21)}};
/* صور الأسطح في مجلد tex. حتى تصل الصورة يظهر السطح المرسوم */
const PIC=['earth','moon','moonmap','mercury','venus','venusrock','mars','jupiter','saturn','uranus','neptune','pluto','star'],TV=1;
const texUp=(t,src)=>{gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,src);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,EXD?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);const x=gl.getExtension('EXT_texture_filter_anisotropic');if(x)gl.texParameterf(gl.TEXTURE_2D,x.TEXTURE_MAX_ANISOTROPY_EXT,4)};
const IMG={},pic=n=>{if(!IMG[n]){const i=IMG[n]=new Image();i.decoding='async';i.src=`tex/${n}.jpg?t=${TV}`}return IMG[n]};
const tex=n=>{if(TX[n])return TX[n];const c=document.createElement('canvas');c.width=1024;c.height=512;(PAINT[n]||PAINT.white)(c.getContext('2d'));const t=TX[n]=gl.createTexture();texUp(t,c);
 if(PIC.includes(n)){const i=pic(n),go=()=>{try{texUp(t,i)}catch(e){console.warn(e)}};i.complete&&i.naturalWidth?go():i.addEventListener('load',go,{once:true})}return t};
const mat=(p,s=[1,1,1],b=ID)=>[...V.mul(b[0],s[0]),0,...V.mul(b[1],s[1]),0,...V.mul(b[2],s[2]),0,...p,1];
let later=[],labs={},labUse;
const emit=(id,k,O,col=[1,1,1,1],o={})=>{if(!bufs[id])return;const go=()=>{gl.uniform1i(U.k,k);gl.uniformMatrix4fv(U.O,false,O);gl.uniform4fv(U.col,col);gl.uniform4fv(U.L,o.L||[0,0,0,2]);gl.uniform1f(U.dash,o.dash||0);gl.uniform1f(U.ps,o.ps||0);gl.uniform2f(U.S,o.s||0,o.at||0);
  if(k===9)gl.uniformMatrix3fv(U.B,false,[...o.C,o.R,0,0,0,0,0]);if(k===0){gl.bindTexture(gl.TEXTURE_2D,tex(o.tex));gl.uniformMatrix3fv(U.B,false,[...o.B[0],...o.B[1],...o.B[2]])}
  gl.bindBuffer(gl.ARRAY_BUFFER,bufs[id].b);gl.vertexAttribPointer(0,3,gl.FLOAT,false,24,0);gl.vertexAttribPointer(1,3,gl.FLOAT,false,24,12);gl.drawArrays(o.ps?gl.POINTS:gl.TRIANGLES,0,bufs[id].n)};
 if(o.under){go();return}
 if(k===3||k>=4||col[3]<1||o.late)later.push(go);else go()};
const rgba=(c,a=1)=>[...(typeof c==='string'?hex(c):c),a];
const G={
 ball(p,r,t='white',o={}){const li=o.sun?[...o.sun,1]:o.dir?[...o.dir,0]:null,st=t==='sun'||o.star,s=st?1:t==='white'&&!li?2:0;emit(r>.075?'BALL':'ball',0,mat(p,[r,r,r]),rgba(o.col||(t==='sun'?'#ffa21c':'#ffffff')),{tex:st?'star':t,B:o.B||ID,L:li,s,at:t==='earth'?1:0});if(t==='earth'&&r>.05)emit('BALL',8,mat(p,[r*1.07,r*1.07,r*1.07]),[.36,.66,1,.9],{L:li})},
 /* نجم متوهج بلون c */
 star(p,r,c,o={}){G.ball(p,r,'star',{star:1,col:c,B:o.B||spinB(.2,now*.08)});if(o.glow!==0){const R=pose.R,x=[R[0][0],R[1][0],R[2][0]],y=[R[0][1],R[1][1],R[2][1]],q=r*2.38;emit('quad',7,mat(p,[q,q,1],[x,y,V.cross(x,y)]),rgba(o.gc||c,o.glow||.95))}},
 /* حلقات زحل: R نصف قطر الكوكب */
 rings(p,R,b,o={}){emit('disc',9,mat(p,[R*2.27,R*2.27,1],b),[1,1,1,1],{L:o.sun?[...o.sun,1]:o.dir?[...o.dir,0]:null,C:p,R,late:1})},
 /* أرض خشنة: k كثافة التفاصيل */
 land:(p,r,c,k=3,a=1,b)=>emit('disc',10,mat(p,[r,r,1],b||ID),rgba(c,a),{dash:k}),
 glow:(p,r,c,a=.6)=>{const R=pose.R,x=[R[0][0],R[1][0],R[2][0]],y=[R[0][1],R[1][1],R[2][1]];emit('quad',3,mat(p,[r,r,1],[x,y,V.cross(x,y)]),rgba(c,a))},
 sunball(p,r){G.star(p,r,'#ffa21c',{B:spinB(0,now*.08),gc:'#ff8f1f'})},
 tube:(a,b,r,c,o={})=>{const d=V.sub(b,a);emit('tube',o.flat?2:1,mat(a,[r,r,V.len(d)],basis(d)),rgba(c,o.a??1),{dash:o.dash,late:o.dash})},
 cone:(a,b,r,c,al=1)=>{const d=V.sub(b,a);emit('cone',al<1?14:1,mat(a,[r,r,V.len(d)],basis(d)),rgba(c,al))},
 arrow:(a,b,r,c)=>{const d=V.norm(V.sub(b,a)),m=V.sub(b,V.mul(d,r*5));G.tube(a,m,r,c,{flat:1});emit('cone',2,mat(m,[r*2.6,r*2.6,r*5],basis(d)),rgba(c))},
 box:(p,s,c,o={})=>emit('box',1,mat(p,s,o.B||ID),rgba(c,o.a??1)),
 dome:(p,r,c,a=1,sq=1)=>emit('dome',a<1?6:1,mat(p,[r,r,r*sq]),rgba(c,a)),
 /* قرص المادة حول الثقب الأسود */
 disk:(p,r,b)=>emit('disc',15,mat(p,[r,r,1],b),[1,1,1,1],{late:1}),
 hole:(p,r,c)=>emit('disc',11,mat(p,[r,r,1]),rgba(c),{late:1}),
 cloud:(p,s,c,a=1)=>emit('BALL',12,mat(p,s),rgba(c,a)),
 /* ذيل المذنب من p إلى e بعرض w */
 tail(p,e,w,c,a=1){const d=V.sub(e,p),n=V.norm(V.cross(d,V.sub(eye(),p)));emit('quad',13,mat(V.mix(p,e,.5),[V.len(d)/2,w,1],[V.norm(d),n,V.cross(V.norm(d),n)]),rgba(c,a))},
 rock:(p,s,c,b)=>emit('BALL',1,mat(p,s,b||ID),rgba(c,1),{dash:-1}),
 blob:(p,s,c,a,b)=>emit(Math.max(...s)>.12?'BALL':'ball',a<1?6:1,mat(p,s,b||ID),rgba(c,a)),
 disc:(p,r,c,a=1,b)=>r>=1&&!b&&a>.7?G.land(p,r,c,3.2,a):emit('disc',2,mat(p,[r,r,1],b||ID),rgba(c,a)),
 night:(p,r,c,a,dir)=>emit('ball',5,mat(p,[r,r,r]),rgba(c,a),{L:[...dir,0]}),
 shadow:(x,y,r)=>{if(anchored)emit('quad',3,mat([x,y,.003],[r,r,1]),[0,0,0,.5],{late:1})},
 points:(id,p,s,b,size,a=1)=>{if(/^(g|neb|mw)/.test(id))emit(id,4,mat(p,[s,s,s],b||ID),[1,1,1,a*(id==='neb'?.13:.085)],{ps:size*view.k*(id==='neb'?7:6)});emit(id,4,mat(p,[s,s,s],b||ID),[1,1,1,a],{ps:size*view.k})},
 ring:(p,r,w,c,o={})=>{const id='r'+(w/r).toFixed(3)+(o.dash||'');if(!bufs[id]){const v=[],K=120,h=w/r/2;for(let i=0;i<K;i++){if(o.dash&&(i*o.dash/K)%1<.42)continue;const a=i/K*TAU,b=(i+1)/K*TAU,q=(r,t)=>[[r*Math.cos(t),r*Math.sin(t),0],[0,0,1]];tri(v,q(1-h,a),q(1+h,a),q(1+h,b),q(1-h,a),q(1+h,b),q(1-h,b))}store(id,v)}emit(id,2,mat(p,[r,r,r],o.B||ID),rgba(c,o.a??1))},
 label(key,p,text,cls=''){text=ar(text);const[x,y,z]=proj(p),W=view.w,H=view.h;let e=labs[key];if(!e){e=labs[key]=document.createElement('span');$('labels').append(e)}if(e.textContent!==text)e.textContent=text;e.className='lab '+cls;labUse.add(key);const w=e.offsetWidth;e.style.visibility=z>0&&x>-10&&x<W+10&&y>20&&y<H-20?'visible':'hidden';e.style.transform=`translate(${clamp(x-w/2,4,W-w-4)}px,${y-26}px)`}
};

/* ---------- 6. Camera, pose, frame loop ---------- */
let mode='off',pose=null,cam={f:1,cx:0,cy:0,s:1,ox:0,oy:0},view={w:1,h:1,k:1},now=0,anchored=false,corners=null,seen=-1e9,looking=false,lookT=0,yaw=-.3,pitch=.85,zoom=1,stream=null,act=null,orig=[0,0,0],size=3.3;
const vid=$('cam'),small=document.createElement('canvas'),sctx=small.getContext('2d',{willReadFrequently:true}),sheet=$('sheet');
const proj=p=>{const{R,t}=pose,q=[0,1,2].map(i=>R[0][i]*p[0]+R[1][i]*p[1]+R[2][i]*p[2]+t[i]);return[(q[0]/q[2]*cam.f+cam.cx)*cam.s+cam.ox,(q[1]/q[2]*cam.f+cam.cy)*cam.s+cam.oy,q[2]]};
const pxR=(p,r)=>r*cam.f*cam.s/proj(p)[2];
const eye=()=>{const{R,t}=pose;return[0,1,2].map(i=>-V.dot(R[i],t))};
const viewAngle=()=>{const e=V.sub(eye(),orig);return Math.atan2(e[2],Math.hypot(e[0],e[1]))/D2R};
/* point where a screen pixel meets the plane z=h */
const onPlane=(x,y,h)=>{const{R,t}=pose,d=[((x-cam.ox)/cam.s-cam.cx)/cam.f,((y-cam.oy)/cam.s-cam.cy)/cam.f,1],n=R[2],o=V.add(t,V.mul(n,h)),k=V.dot(o,n)/V.dot(d,n);if(!(k>0))return null;const q=V.sub(V.mul(d,k),t);return[V.dot(q,R[0]),V.dot(q,R[1])]};
const shift=p=>({R:p.R,t:V.sub(p.t,V.add(V.mul(p.R[0],orig[0]),V.mul(p.R[1],orig[1])))});
const WIDE=matchMedia('(min-width:700px) and (orientation:landscape)');
function floatPose(){const W=view.w,H=view.h,fx=act?.fx?.()||.5,f=1.1*Math.max(W*2*fx,H);cam={f,cx:W*fx,cy:H/2,s:1,ox:0,oy:0};
 const z=f*size*1.06/Math.min(W*2*fx*.98,H*1.2)/zoom,cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch);
 const R=[[cy,-sy*cp,sy*sp],[-sy,-cy*cp,cy*sp],[0,-sp,-cp]],c=[0,1,2].map(i=>orig[0]*R[0][i]+orig[1]*R[1][i]+orig[2]*R[2][i]),py=(H*(WIDE.matches?.5:.42)-H/2)/f*z;return{R,t:[-c[0],py-c[1],z-c[2]]}}
let turn0=null;
function track(){const vw=vid.videoWidth,vh=vid.videoHeight;if(!vw)return;const W=view.w,H=view.h,k=480/Math.max(vw,vh),t=performance.now();
 small.width=Math.round(vw*k);small.height=Math.round(vh*k);sctx.drawImage(vid,0,0,small.width,small.height);
 const ip=sctx.getImageData(0,0,small.width,small.height).data,c=detect(ip,small.width,small.height);if(looking&&!c&&performance.now()-lookT>3500&&performance.now()-(track.t||0)>1500){track.t=performance.now();const e=$('lkh');if(e)e.textContent=lightTip(lightOf(ip,small.width,small.height))}
 if(c){const p=c.map(q=>[q[0]/k,q[1]/k]),mv=corners&&t-seen<400?Math.max(...p.map((q,i)=>Math.hypot(q[0]-corners[i][0],q[1]-corners[i][1]))):1e9,a=Math.min(1,.22+mv/(vw*.02));
  corners=corners&&mv<1e8?p.map((q,i)=>q.map((v,j)=>corners[i][j]+(v-corners[i][j])*a)):p;seen=t}
 if(corners&&t-seen<1200){const s=Math.max(W/vw,H/vh);cam={f:.88*Math.max(vw,vh),cx:vw/2,cy:vh/2,s,ox:(W-vw*s)/2,oy:(H-vh*s)/2};let q=poseOf(corners,cam.f,cam.cx,cam.cy);
  if(q){const g=3.3/size;q={R:q.R,t:V.mul(q.t,1/g)};pose=shift(q);anchored=true;
   const a=Math.atan2(q.R[0][1],q.R[0][0]);if(turn0!==null&&act?.turn&&stepNow?.k==='explore'){let d=a-turn0;d-=Math.round(d/TAU)*TAU;if(Math.abs(d)>.004&&Math.abs(d)<.6)act.turn(d)}turn0=a}}
 else{corners=null;anchored=false;turn0=null}}
/* room mode: the viewer stands at the origin (x right, y forward, z up) and the phone's motion sensors turn the view */
let room=false,ori=null,oriT=null,look=[0,0],oriOff=0,recenter=true;
function onOri(e){if(e.alpha===null||e.beta===null||e.gamma===null)return;const a=e.alpha*D2R,b=e.beta*D2R,g=e.gamma*D2R,cA=Math.cos(a),sA=Math.sin(a),cB=Math.cos(b),sB=Math.sin(b),cG=Math.cos(g),sG=Math.sin(g);
 const X=[cA*cG-sA*sB*sG,cG*sA+cA*sB*sG,-cB*sG],Y=[-cB*sA,cA*cB,sB],Z=[cG*sA*sB+cA*sG,sA*sG-cA*cG*sB,cB*cG],q=(screen.orientation?.angle??window.orientation??0)*D2R,c=Math.cos(q),s=Math.sin(q);
 oriT=[V.sub(V.mul(X,c),V.mul(Y,s)),V.add(V.mul(X,s),V.mul(Y,c)),V.mul(Z,-1)]}
async function askMotion(){try{if(typeof DeviceOrientationEvent!=='undefined')await DeviceOrientationEvent.requestPermission?.()}catch{}addEventListener('deviceorientation',onOri)}
function roomPose(){let r,u,f;const a=look[0],e=look[1];
 if(oriT){if(!ori)ori=oriT.map(v=>[...v]);let F=V.norm(V.add(ori[2],V.mul(V.sub(oriT[2],ori[2]),.35))),U=V.add(ori[1],V.mul(V.sub(oriT[1],ori[1]),.35)),X=V.norm(V.cross(F,U));U=V.cross(X,F);ori=[X,U,F];
  if(recenter){const h=Math.abs(F[2])<.85?F:U;oriOff=Math.atan2(h[0],h[1]);look=[0,0];recenter=false}
  const t=oriOff-look[0],c=Math.cos(t),s=Math.sin(t),z=v=>[v[0]*c-v[1]*s,v[0]*s+v[1]*c,v[2]];r=z(X);u=z(U);f=z(F)}
 else{r=[Math.cos(a),-Math.sin(a),0];f=[Math.sin(a)*Math.cos(e),Math.cos(a)*Math.cos(e),Math.sin(e)];u=V.cross(r,f)}
 const W=view.w,H=view.h,vw=vid.videoWidth,vh=vid.videoHeight;if(mode==='ar'&&vw){const s=Math.max(W/vw,H/vh);cam={f:.88*Math.max(vw,vh),cx:vw/2,cy:vh/2,s,ox:(W-vw*s)/2,oy:(H-vh*s)/2}}else cam={f:1.55*Math.min(W,H*1.2),cx:W/2,cy:H/2,s:1,ox:0,oy:0};
 const R=[0,1,2].map(j=>[r[j],-u[j],f[j]]);return{R,t:V.mul(R[1],act?.back||0)}}
/* arrow at the edge of the screen that points to something outside the view */
function guide(){const el=$('dir'),k=room&&stepNow?.k==='explore'&&act.seek?.();if(!k||!pose){el.hidden=true;return}
 const q=proj(k.p),W=view.w,H=view.h;if(q[2]>0&&q[0]>40&&q[0]<W-40&&q[1]>70&&q[1]<H-40){el.hidden=true;return}
 const R=pose.R,c=[0,1,2].map(i=>R[0][i]*k.p[0]+R[1][i]*k.p[1]+R[2][i]*k.p[2]),h=Math.atan2(c[0],c[2]),v=Math.atan2(-c[1],Math.hypot(c[0],c[2])),d=Math.abs(h)>.3||Math.abs(h)>Math.abs(v)?(h>0?'r':'l'):v>0?'u':'d';
 el.hidden=false;el.className=d;const t={r:'→',l:'←',u:'↑',d:'↓'}[d];if(el.firstChild.textContent!==t)el.firstChild.textContent=t;const m={r:'لفّي يمينًا',l:'لفّي يسارًا',u:'ارفعي الجوال',d:'أنزلي الجوال'}[d]+' إلى '+k.n;if(el.lastChild.textContent!==m)el.lastChild.textContent=m}
const heading=()=>Math.atan2(pose.R[0][2],pose.R[1][2]);
const inView=p=>{if(!pose)return false;const q=proj(p);return q[2]>0&&q[0]>view.w*.1&&q[0]<view.w*.9&&q[1]>50&&q[1]<view.h-20};
/* turn the view to the thing we are looking for, for someone who cannot turn around */
function bring(){const k=act.seek?.();if(!k||!pose)return;let d=Math.atan2(k.p[0],k.p[1])-heading();d-=Math.round(d/TAU)*TAU;look[0]+=d;if(!oriT)look[1]=Math.atan2(k.p[2],Math.hypot(k.p[0],k.p[1]))}
/* small map from above: the student in the middle, with the direction the phone faces */
function radar(){const c=$('rad'),m=room&&stepNow?.k==='explore'&&act.radar?.();c.hidden=!m;if(!m||!pose)return;const x=c.getContext('2d'),S=c.width,k=S/2/m.r,X=p=>S/2+p[0]*k,Y=p=>S/2-(p[1]-m.y)*k,h=heading();x.clearRect(0,0,S,S);
 x.strokeStyle='#ffffff55';x.lineWidth=2;for(const o of m.orbits){x.beginPath();x.arc(X(o),Y(o),o[2]*k,0,7);x.stroke()}
 x.fillStyle='#57d39b66';x.beginPath();x.moveTo(X([0,0]),Y([0,0]));x.arc(X([0,0]),Y([0,0]),S*.3,h-Math.PI/2-.35,h-Math.PI/2+.35);x.fill();
 for(const[p,col,r,half]of m.items){x.fillStyle=col;x.beginPath();x.arc(X(p),Y(p),r,0,7);x.fill();if(half){x.fillStyle='#4a5254';x.beginPath();x.arc(X(p),Y(p),r,0,Math.PI);x.fill()}}
 x.fillStyle='#57d39b';x.beginPath();x.arc(X([0,0]),Y([0,0]),7,0,7);x.fill();x.fillStyle='#fff';x.font='600 19px "Readex Pro",sans-serif';x.textAlign='center';x.fillText('أنتِ',X([0,0]),Y([0,0])+27)}
let scanId=null,scanT=0,lastT=0,lastD=0;
/* الجودة تنزل وحدها إذا بطؤ الرسم نحو ثانيتين، ولا تعود في الجلسة نفسها */
const QL={q:2,s:0,n:0,dp(dt){if(uiPref.lite||window.UIlite?.())return 1;this.s+=dt;if(++this.n>=45){const m=this.s/this.n;if(m>.045&&this.q>1&&!document.hidden)this.q=Math.max(1,this.q-.5);this.s=this.n=0}return this.q}};
/* سبب تعذر رؤية البطاقة: ظلام، أو لمعة، أو بُعد */
const lightOf=(px,W,H)=>{let s=0,h=0,n=0;for(let y=H*.2|0;y<H*.8;y+=3)for(let x=W*.2|0;x<W*.8;x+=3){const i=(y*W+x)*4,v=(px[i]*77+px[i+1]*150+px[i+2]*29)>>8;s+=v;n++;if(v>250)h++}return{m:s/n,g:h/n}};
const lightTip=l=>l.m<45?'المكان مظلم. أضيئي الغرفة، أو اقتربي من النافذة.':l.g>.06&&l.g<.6?'يوجد ضوء قوي على البطاقة. ميّليها قليلًا، أو ابتعدي عن المصباح.':'قرّبي الجوال حتى يملأ المربع نصف الإطار، وثبّتي يدك.';
function frame(ms){requestAnimationFrame(frame);const dt=Math.min(.06,(ms-lastT)/1000);lastT=ms;now+=calm?0:dt;
 const W=cv.clientWidth,H=cv.clientHeight,dp=Math.min(QL.dp(dt),devicePixelRatio||1);view={w:W,h:H,k:1};if(!W||!H)return;
 if(room){anchored=false;corners=null;pose=roomPose();const t=$('toast');t.hidden=!!oriT||stepNow?.k!=='explore';t.textContent='اسحبي الشاشة لتلفّي حولك.'}
 else if(mode==='ar'){$('toast').textContent='وجّهي الكاميرا إلى البطاقة ليثبت النموذج عليها.';if(ms-lastD>45){lastD=ms;track()}
  if(anchored&&looking){looking=false;$('aim').hidden=true;flow.next()}
  if(!anchored)pose=looking?null:floatPose();
  $('toast').hidden=looking||anchored||!!act?.quiet?.();
  if(looking&&ms-lookT>9000&&$('skip'))$('skip').hidden=false}
 else pose=floatPose();
 vid.style.opacity=room&&act?.dim?.()||1;act?.tick?.(dt);draw(W,H,dp);scan(dt);guide();radar()}
function draw(W,H,dp){if(!gl)return;if(cv.width!==(W*dp|0)||cv.height!==(H*dp|0)){cv.width=W*dp|0;cv.height=H*dp|0}
 gl.viewport(0,0,cv.width,cv.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);labUse=new Set();later=[];
 if(pose&&act){const{R,t}=pose,sx=2*cam.f*cam.s/W,sy=2*cam.f*cam.s/H,ox=2*(cam.cx*cam.s+cam.ox)/W-1,oy=1-2*(cam.cy*cam.s+cam.oy)/H,n=.05,fr=90,A=(fr+n)/(fr-n),B=-2*fr*n/(fr-n);
  const row=v=>[sx*v[0]+ox*v[2],-sy*v[1]+oy*v[2],A*v[2],v[2]],M=[...row(R[0]),...row(R[1]),...row(R[2]),...row(t)];M[14]+=B;
  gl.uniformMatrix4fv(U.M,false,M);gl.uniform1f(U.T,now%1000);gl.uniform3fv(U.E,eye());view.k=cam.f*cam.s*dp;gl.enable(gl.DEPTH_TEST);gl.depthMask(true);act.draw();gl.depthMask(false);for(const g of later)g();gl.depthMask(true)}
 for(const k in labs)if(!labUse.has(k)){labs[k].remove();delete labs[k]}}
/* aiming: hold the ring over a target for a moment; a tap does the same */
const targets=()=>act?.targets&&stepNow?.k==='explore'&&pose?act.targets():[];
function scan(dt){const T=targets(),el=$('ret');el.hidden=!(T.length&&!act.tapOnly&&(room||mode==='ar'&&anchored));if(el.hidden){scanT=0;return}
 const x=view.w/2,y=view.h*.45;let best=null,bd=1e9;for(const t of T){const q=proj(t.p),d=Math.hypot(q[0]-x,q[1]-y);if(d<Math.max(34,pxR(t.p,t.r)*1.15)&&d<bd){bd=d;best=t}}
 if(best?.id!==scanId){scanId=best?.id??null;scanT=0;el.classList.remove('hit')}
 if(best&&scanT>=0){scanT+=dt;if(scanT>.8){scanT=-1;el.classList.add('hit');act.scan(best.id)}}el.style.setProperty('--p',scanT<0?1:scanT/.8)}
let grab=null;const fingers=new Map();
cv.onpointerdown=e=>{if(!pose||!act)return;const r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;fingers.set(e.pointerId,[x,y]);cv.setPointerCapture(e.pointerId);
 if(fingers.size===2){const[a,b]=[...fingers.values()];grab={z:Math.hypot(a[0]-b[0],a[1]-b[1]),zoom};return}
 let g=null,gd=1e9;if(stepNow?.k==='explore')for(const h of act.grabs?.()||[]){const q=proj(h.p),d=Math.hypot(q[0]-x,q[1]-y);if(d<Math.max(44,pxR(h.p,h.r)*1.6)&&d<gd){g=h;gd=d}}
 grab=g?{h:g}:{x,y,x0:x,y0:y,view:!anchored}};
cv.onpointermove=e=>{if(!fingers.has(e.pointerId))return;const r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;fingers.set(e.pointerId,[x,y]);if(!grab||!pose)return;
 if(grab.z){const[a,b]=[...fingers.values()];if(b&&!anchored)zoom=clamp(grab.zoom*Math.hypot(a[0]-b[0],a[1]-b[1])/grab.z,.6,3);return}
 if(grab.h){const q=onPlane(x,y,grab.h.p[2]);if(q)grab.h.drag(q[0]+0,q[1]);return}
 if(grab.view&&room){look[0]-=(x-grab.x)*.005;look[1]=clamp(look[1]+(y-grab.y)*.005,-1.3,1.45)}else if(grab.view){yaw+=(x-grab.x)*.008;pitch=clamp(pitch-(y-grab.y)*.006,.12,1.42)}grab.x=x;grab.y=y};
cv.onpointerup=cv.onpointercancel=e=>{const g=grab;fingers.delete(e.pointerId);grab=null;if(g?.h){g.h.drop?.();return}if(!g||g.h||g.z||!pose||e.type!=='pointerup')return;if(Math.hypot(g.x-g.x0,g.y-g.y0)>8)return;
 let b=null,bd=1e9;for(const t of targets()){const q=proj(t.p),d=Math.hypot(q[0]-g.x,q[1]-g.y);if(d<Math.max(40,pxR(t.p,t.r)*1.3)&&d<bd){bd=d;b=t}}
 if(b)act.scan(b.id);else if(stepNow?.k==='explore'&&act.tap){const q=onPlane(g.x,g.y,act.ground||0);if(q)act.tap(q[0],q[1])}};
const center=()=>onPlane(view.w/2,view.h*.45,act.ground||0);
function stopCam(){stream&&stream.getTracks().forEach(t=>t.stop());stream=null;vid.srcObject=null;vid.hidden=true;anchored=false;corners=null;looking=false;$('aim').hidden=$('toast').hidden=true}
async function openCam(btn,say){
 if(!navigator.mediaDevices?.getUserMedia){say('الكاميرا غير متاحة هنا. افتحي الرابط في Safari أو Chrome على الجوال، أو جرّبي بلا كاميرا.');return false}
 if(stream){mode='ar';return true}
 btn.disabled=true;
 try{stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'},width:{ideal:1280},height:{ideal:720}},audio:false});vid.srcObject=stream;vid.hidden=false;await vid.play();mode='ar';return true}
 catch(e){stopCam();btn.disabled=false;say(e.name==='NotFoundError'?'لا توجد كاميرا في هذا الجهاز. جرّبي بلا كاميرا.':'لم تُفتح الكاميرا. إذا وافقتِ على الإذن الآن، فاضغطي الزر مرة ثانية. وإذا فتحتِ الرابط من داخل تطبيق آخر، فافتحيه في Safari أو Chrome.');return false}}
addEventListener('pagehide',stopCam);
