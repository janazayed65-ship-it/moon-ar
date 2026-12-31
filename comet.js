/* صائدة المذنبات بشكل واقعي: نواة صخرية جليدية، وهالة، وذيل من غاز وغبار، ورياح شمسية متدفقة.
   برنامج ألوان مستقل. وإن لم يعمل على الجهاز رُسم المذنب بالأشكال البسيطة. */
"use strict";
{
const FSC=`precision highp float;varying vec3 vn,w,l;uniform int k;uniform vec4 col,F;uniform vec2 S;uniform float T;uniform vec3 E;
float h1(vec3 p){p=fract(p*vec3(.1031,.1030,.0973)+.137);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z*7.1);}
float ns(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h1(i),h1(i+vec3(1,0,0)),f.x),mix(h1(i+vec3(0,1,0)),h1(i+vec3(1,1,0)),f.x),f.y),mix(mix(h1(i+vec3(0,0,1)),h1(i+vec3(1,0,1)),f.x),mix(h1(i+vec3(0,1,1)),h1(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){return ns(p)*.5+ns(p*2.1+3.1)*.27+ns(p*4.3+7.7)*.15+ns(p*8.9+1.3)*.08;}
void main(){
 /* 1: الذيل. الطول على x، والعرض على y. S.x جهة انحناء الغبار */
 if(k==1){float u=(l.x+1.)*.5,y=l.y,e=1.-smoothstep(.55,1.,u);e*=smoothstep(0.,.012,u);
  float wi=.045+.17*u,vi=y/wi,st=fbm(vec3(u*2.2-T*.55,y*22.,1.)),s2=ns(vec3(u*7.-T*1.7,y*46.,5.));float ion=exp(-vi*vi*1.5)*(.35+1.15*st*(.6+.8*s2))*pow(1.-u,.75);
  float yd=y-S.x*(.05*u+.42*u*u),wd=.06+.33*pow(u,.8),vd=yd/wd,g=fbm(vec3(u*3.-T*.16,yd*7.,9.));float du=exp(-vd*vd*1.9)*(.45+.95*g)*pow(1.-u,1.25);
  float co=exp(-y*y*420.)*pow(1.-u,5.);vec3 c=vec3(.30,.58,1.)*ion*1.25+vec3(1.,.90,.74)*du*.95+vec3(1.)*co*.8;c*=e*col.a;c=c/(1.+c*.35);gl_FragColor=vec4(c,max(c.r,max(c.g,c.b))*.55);return;}
 /* 2: الهالة حول النواة */
 if(k==2){float r=length(l.xy);float a=atan(l.y,l.x);float n=fbm(vec3(cos(a)*2.,sin(a)*2.,r*2.5-T*.35));float c=pow(max(1.-r,0.),2.4)*(.65+.8*n)+exp(-r*r*46.)*.9;vec3 o=mix(vec3(.45,.75,.95),vec3(1.,.97,.9),clamp(c*1.1,0.,1.))*c*col.a;gl_FragColor=vec4(o,max(o.r,o.b)*.5);return;}
 /* 3: الرياح الشمسية: خيوط ضوء تتدفق إلى الخارج */
 if(k==3){float r=length(l.xy);float a=atan(l.y,l.x);vec2 d=vec2(cos(a),sin(a));float s=ns(vec3(d*34.,r*3.2-T*.62)),f=ns(vec3(d*9.,r*2.-T*.5+7.));float q=smoothstep(.62,.95,s)*(.35+f);q*=smoothstep(.10,.2,r)*pow(max(1.-r,0.),1.15);
  float m=dot(d,S);q*=.55+1.7*smoothstep(.86,.99,m);vec3 o=vec3(1.,.76,.36)*q*col.a;gl_FragColor=vec4(o,q*.25*col.a);return;}
 /* 0: صخر. col لون الأساس، S.x: 0 جليد، 1 حديد، 2 حجر، 3 حجر وحديد. F اتجاه الضوء */
 vec3 N=normalize(vn),V=normalize(E-w);float n=fbm(l*4.+col.a*9.),b1=fbm(l*13.+4.),e=.05;vec3 g=vec3(fbm((l+vec3(e,0,0))*9.),fbm((l+vec3(0,e,0))*9.),fbm((l+vec3(0,0,e))*9.))-fbm(l*9.);N=normalize(N-g*(S.x>.5&&S.x<1.5?2.2:3.4));
 vec3 c=col.rgb*(.55+.6*n+.35*b1);float me=0.,ro=.9;if(S.x<.5){float ic=smoothstep(.50,.62,fbm(l*3.1+2.));c=mix(c,vec3(.75,.83,.9),ic*.85);ro=mix(.9,.45,ic);}else if(S.x<1.5){me=.85;ro=.38+.3*n;}else if(S.x>2.5){float m=smoothstep(.56,.6,fbm(l*6.5+8.));c=mix(c,vec3(.78,.78,.76),m);me=m*.9;ro=mix(.85,.3,m);}else{float cr=smoothstep(.52,.6,fbm(l*2.6+5.));c=mix(c,vec3(.09,.07,.06),cr*.8);}
 c=pow(c,vec3(2.));vec3 L=normalize(F.xyz);float dif=max(dot(N,L),0.);vec3 H=normalize(L+V);float sp=pow(max(dot(N,H),0.),mix(90.,6.,ro))*mix(1.6,.08,ro);vec3 o=c*(1.-me*.75)*(dif*2.6*vec3(1.,.95,.86)+F.w*vec3(.5,.62,.85))+mix(vec3(1.),c*2.,me)*sp*(.4+me*1.6)+c*me*(.35+.65*smoothstep(-.3,.8,reflect(-V,N).z))*.9;
 o=(o*(2.51*o+.03))/(o*(2.43*o+.59)+.14);gl_FragColor=vec4(pow(clamp(o,0.,1.),vec3(.4545)),1.);}`;
let P3=null,U3={},bad=false;
const n3=(x,y,z)=>{const h=(a,b,c)=>{const s=Math.sin(a*127.1+b*311.7+c*74.7)*43758.5453;return s-Math.floor(s)},i=Math.floor(x),j=Math.floor(y),k=Math.floor(z),f=t=>t*t*(3-2*t),u=f(x-i),v=f(y-j),w=f(z-k),L=(a,b,t)=>a+(b-a)*t;return L(L(L(h(i,j,k),h(i+1,j,k),u),L(h(i,j+1,k),h(i+1,j+1,k),u),v),L(L(h(i,j,k+1),h(i+1,j,k+1),u),L(h(i,j+1,k+1),h(i+1,j+1,k+1),u),v),w)};
const lump=(id,sd,am,sq)=>{const n=40,m=26,o=[],R=d=>{const a=n3(d[0]*1.5+sd,d[1]*1.5+7,d[2]*1.5),b=n3(d[0]*3.6+sd,d[1]*3.6,d[2]*3.6+4);return 1+am*(a-.5)*2+am*.45*(b-.5)*2},P=(i,j)=>{const a=i/n*TAU,t=clamp(j,0,m)/m*Math.PI,d=[Math.cos(a)*Math.sin(t),Math.sin(a)*Math.sin(t),Math.cos(t)],r=R(d);return[d[0]*r*sq[0],d[1]*r*sq[1],d[2]*r*sq[2]]},q=(i,j)=>{const p=P(i,j),J=clamp(j,.4,m-.4),a=V.sub(P(i+.4,J),P(i-.4,J)),b=V.sub(P(i,J+.35),P(i,J-.35));let N=V.norm(V.cross(b,a));if(V.dot(N,p)<0)N=V.mul(N,-1);return[p,N]};
 for(let i=0;i<n;i++)for(let j=0;j<m;j++)tri(o,q(i,j),q(i+1,j),q(i+1,j+1),q(i,j),q(i+1,j+1),q(i,j+1));store(id,o)};
const ready=()=>{if(P3)return true;if(bad||!gl)return false;const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS)){console.warn(gl.getShaderInfoLog(o));bad=true}return o},p=gl.createProgram();
 gl.attachShader(p,sh(gl.VERTEX_SHADER,VS));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,FSC));gl.bindAttribLocation(p,0,'p');gl.bindAttribLocation(p,1,'n');gl.linkProgram(p);if(bad||!gl.getProgramParameter(p,gl.LINK_STATUS)){bad=true;return false}
 for(const u of['M','O','ps','k','col','T','E','S','F'])U3[u]=gl.getUniformLocation(p,u);P3=p;lump('nuc',3,.2,[1.25,.85,.85]);lump('met0',11,.13,[1.1,.95,.8]);lump('met1',27,.17,[1.05,1,.85]);lump('met2',41,.15,[1,1.1,.8]);return true};
const put=(id,k,O,c,S,F,late)=>{const go=()=>{gl.useProgram(P3);const{R,t}=pose,W=view.w,H=view.h,sx=2*cam.f*cam.s/W,sy=2*cam.f*cam.s/H,ox=2*(cam.cx*cam.s+cam.ox)/W-1,oy=1-2*(cam.cy*cam.s+cam.oy)/H,A=90.05/89.95,B=-9/89.95,row=v=>[sx*v[0]+ox*v[2],-sy*v[1]+oy*v[2],A*v[2],v[2]],M=[...row(R[0]),...row(R[1]),...row(R[2]),...row(t)];M[14]+=B;
  gl.uniformMatrix4fv(U3.M,false,M);gl.uniformMatrix4fv(U3.O,false,O);gl.uniform1i(U3.k,k);gl.uniform4fv(U3.col,c);gl.uniform4fv(U3.F,F||[0,0,1,.1]);gl.uniform2fv(U3.S,S||[0,0]);gl.uniform1f(U3.T,now%600);gl.uniform1f(U3.ps,0);gl.uniform3fv(U3.E,eye());
  gl.bindBuffer(gl.ARRAY_BUFFER,bufs[id].b);gl.vertexAttribPointer(0,3,gl.FLOAT,false,24,0);gl.vertexAttribPointer(1,3,gl.FLOAT,false,24,12);gl.drawArrays(gl.TRIANGLES,0,bufs[id].n);gl.useProgram(P)};late?later.push(go):go()};
const face=()=>{const R=pose.R,x=[R[0][0],R[1][0],R[2][0]],y=[-R[0][1],-R[1][1],-R[2][1]];return[x,y,V.cross(x,y)]};
/* مدار طويل مثل مدارات المذنبات: يأتي من بعيد، ويدور حول الشمس، ثم يبتعد */
const TM=2.15,C=[.42,0,.4],at=t=>{const r=.666/(1+.85*Math.cos(t));return{r,p:[C[0]+r*Math.cos(t),C[1]+r*Math.sin(t),C[2]]}},STOP=[-1.85,0,1.85];
Object.assign(A24,{size:3.4,orig:[.06,.22,.4],pitch:.68,yaw:0,
 reset(){this.t=-TM;this.to=null;this.mg=[0,-.75];this.near1=-1},
 leave(){this.to=null},
 tail(t=this.t){return clamp(.86*Math.pow(.36/at(t).r,.5),0,.86)},
 go(t){t=this.t=clamp(t,-TM,TM);if($('ct'))$('ct').value=t;const g=Math.abs(t)<.4?1:t<-1.1&&t>-2.1?0:t>1.1&&t<2.1?2:-1;if(g>=0)flow.goal(g);press(['c0','c1','c2'],g);[0,1,2].forEach(i=>$('c'+i)?.classList.toggle('ok',!!flow.got[i]));
  const all=[0,1,2].every(i=>flow.got[i]),e=$('cs'),m=Math.abs(t)<.4?'المذنب يدور حول الشمس، وذيله ممدود إلى الجهة البعيدة عنها.':t>-1.1&&t<0?'المذنب يقترب أكثر، وبدأ ذيله يميل إلى جانبه.':t<0?'المذنب يقترب من الشمس، وذيله <b>خلفه</b> تقريبًا. يبدو كلام زميلتك صحيحًا!':t<1.1?'المذنب يبدأ في الابتعاد. راقبي الذيل: هل يبقى خلفه؟':'المذنب يبتعد عن الشمس، وذيله <b>أمامه</b> لا خلفه!';const h=m+(all?'<br><b>الخلاصة:</b> الرياح الشمسية تدفع الذيل بعيدًا عنها دائمًا، مثل مروحة تدفع شعرك أينما مشيتِ.':'');if(e&&e.innerHTML!==h)e.innerHTML=h},
 tick(dt){if(stepNow?.part!==1||this.to===null||this.to===undefined)return;const r=at(this.t).r,v=Math.max(.42,.36/(r*r))*(calm?3:1)*dt,d=this.to-this.t;if(Math.abs(d)<=v){const x=this.to;this.to=null;this.go(x)}else this.go(this.t+Math.sign(d)*v)},
 grabs(){return stepNow?.part===2?[{p:[...this.mg,.2],r:.16,drag:(x,y)=>this.mag(x,y)}]:stepNow?.part===1?[{p:at(this.t).p,r:.15,drag:(x,y)=>{const a=Math.atan2(y-C[1],x-C[0]);if(Math.abs(a-this.t)<2){this.to=null;this.go(a)}}}]:[]},
 comet(t,tail){const{p}=at(t),d=V.norm(V.sub(p,C)),n=V.norm(V.sub(at(t+.01).p,p)),L=this.tail(t),near=Math.pow(.36/at(t).r,.8),ok=ready();
  if(!ok){if(tail){G.tail(p,V.add(p,V.mul(d,L*1.3)),.17+L*.3,'#5aa8ff',1);G.tail(p,V.add(p,V.mul(d,L)),.06+L*.13,'#fff3da',1)}G.rock(p,[.05,.04,.04],'#8d8478');G.glow(p,.2,'#bfe6ff',.8);return{p,d,n,L}}
  if(tail){const q=V.norm(V.cross(d,V.sub(eye(),p))),side=V.dot(q,n)>0?-1:1,len=L*1.35;put('quad',1,mat(V.add(p,V.mul(d,len/2-.012)),[len/2,len*.62,1],[d,q,V.cross(d,q)]),[1,1,1,.75+.75*near],[side*.62,0],0,1)}
  put('nuc',0,mat(p,[.042,.042,.042],basis([Math.sin(.6)*Math.cos(now*.3),Math.sin(.6)*Math.sin(now*.3),.8])),[.36,.32,.28,.2],[0,0],[...V.mul(d,-1),.16]);
  const s=.13+.13*near;put('quad',2,mat(p,[s,s,1],face()),[1,1,1,.55+.5*near],[0,0],0,1);return{p,d,n,L}},
 draw(){const s=stepNow?.part;if(s===2)return this.lab();const x=(now*.075)%1,t=s===1?this.t:(x*2-1)*TM,on=s===1;
  if(anchored)G.disc([.12,0,.004],1.5,'#070b16',.86);
  for(let i=0;i<=64;i++){const q=(i/64*2-1)*TM;G.ball(at(q).p,.0055,'white',{col:'#7f93a8',flat:1})}
  const now_=at(t),d0=V.norm(V.sub(now_.p,C));if(ready())put('quad',3,mat(C,[1.75,1.75,1]),[1,1,1,on?.95:.6],[d0[0],d0[1]],0,1);G.sunball(C,.17);if(mode==='ar')G.shadow(C[0],0,.3);
  const{p,d,n,L}=this.comet(t,stepNow?.id!=='p');if(!on)return;
  /* كلام الزميلة: خط متقطع خلف المذنب دائمًا */
  const len=Math.max(.42,L*.8);for(let i=0;i<7;i++){const a=.1+i*len/7;G.tube(V.add(p,V.mul(n,-a)),V.add(p,V.mul(n,-a-len/12)),.009,'#ff8a73',{flat:1})}
  G.label('fr',V.add(p,V.mul(n,-len-.16)),'كلام زميلتك','hot');G.label('tl',V.add(p,V.mul(d,L*1.02+.16)),'الذيل');
  G.arrow(V.add(p,V.mul(n,.1)),V.add(p,V.mul(n,.4)),.013,'#57d39b');G.label('mv',V.add(p,V.mul(n,.56)),'الحركة','ok');if(Math.abs(t)>1.2)G.label('sn',V.add(C,[.3,-.22,0]),'الشمس')}});
const oLab=A24.lab,SM=[['met0',[.17,.17,.17],[.46,.45,.44],1],['met1',[.18,.18,.17],[.42,.31,.23],2],['met2',[.17,.17,.17],[.44,.37,.27],3]];
A24.lab=function(){if(!ready())return oLab.call(this);if(mode==='ar')G.shadow(0,0,1.2);G.disc([0,.1,.004],1.25,'#59616b');const m=this.mg;
 ROCK.forEach((r,i)=>{const on=this.near1===i,k=[.42,.03,.24][i],b=[r[1],.15,.15],p=on?V.add(b,V.mul(V.sub([m[0],m[1],.15],b),k)):b,[id,s,c,t]=SM[i];G.shadow(p[0],p[1],.25);put(id,0,mat(p,s,basis([.2+i*.3,-.3,1])),[...c,i*.31],[t,0],[-.55,.45,.75,.42]);G.label('rk'+i,[r[1],.15,.52],on?r[0]:`عينة ${ar(i+1)}`,on?'ok':'')});
 /* مغناطيس حدوة حصان */
 const z=.13,W=.11,q=a=>[m[0]+W*Math.cos(a),m[1]-.1+W*Math.sin(a),z];G.shadow(m[0],m[1]-.04,.2);for(let i=0;i<14;i++){const a=Math.PI+i/14*Math.PI,b=Math.PI+(i+1)/14*Math.PI+.04;G.tube(q(a),q(b),.047,i<7?'#c62f22':'#c62f22')}
 for(const s of[-1,1]){G.tube([m[0]+s*W,m[1]-.105,z],[m[0]+s*W,m[1]+.05,z],.047,'#c62f22');G.tube([m[0]+s*W,m[1]+.05,z],[m[0]+s*W,m[1]+.13,z],.048,'#cfd4d8')}G.label('mg',[m[0],m[1]-.42,z],'اسحبي المغناطيس')};
const st=A24.steps[1];st.q='شاهدي رحلة المذنب: أين يتجه ذيله؟';st.how='الخط المتقطع: مكان الذيل لو كان كلام زميلتك صحيحًا.';
st.ui='<div class="row t cbs"><button id="c0">١. يقترب</button><button id="c1">٢. يدور</button><button id="c2">٣. يبتعد</button></div><div class="box" id="cs" role="status" style="min-height:7.2em;margin:8px 0 6px"></div>'+slide('ct',-TM,TM,.01,-TM,'أو حرّكيه بنفسك');
st.init=()=>{const A=A24;$('ct').oninput=e=>{A.to=null;A.go(+e.target.value)};STOP.forEach((v,i)=>$('c'+i).onclick=()=>{A.to=v;if(A.t===v)A.go(v)});win(null);A.go(-TM);$('cs').innerHTML='زميلتك تقول: «الذيل خلف المذنب دائمًا، مثل دخان السيارة». اضغطي الأزرار الثلاثة بالترتيب، وقارني.'};
}
