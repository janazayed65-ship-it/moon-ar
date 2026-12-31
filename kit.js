/* عدّة المشاهد الواقعية: برنامج ألوان لكل مشهد، وأشكال هندسية مشتركة. لا يُجهّز شيء إلا عند فتح النشاط */
"use strict";
const GN=`float h1(vec2 p){p=fract(p*vec2(.1031,.1030)+.137);p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){return ns(p)*.5+ns(p*2.1+3.1)*.27+ns(p*4.3+7.7)*.15+ns(p*8.9+1.3)*.08;}
vec3 tone(vec3 c){c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);return pow(clamp(c,0.,1.),vec3(.4545));}
float star(vec2 p,float s,float th,float r){vec2 g=p*s,i=floor(g),f=fract(g)-.5;vec2 o=(vec2(h1(i+3.),h1(i+11.))-.5)*.6;return step(th,h1(i+7.))*(1.-smoothstep(0.,r,length(f-o)))*(.35+.65*h1(i+23.));}
`;
const KIT={
 make(FS,build){const K={bad:false,P:null,U:{},F:()=>[0,0,0,0]};
  K.ready=()=>{if(K.P)return true;if(K.bad||!gl)return false;const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS)){console.warn(gl.getShaderInfoLog(o));K.bad=true}return o},p=gl.createProgram();
   gl.attachShader(p,sh(gl.VERTEX_SHADER,VS));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,'precision highp float;varying vec3 vn,w,l;uniform sampler2D tx;uniform int k;uniform vec4 col,F;uniform vec2 S;uniform float T;uniform vec3 E;\n'+GN+FS));gl.bindAttribLocation(p,0,'p');gl.bindAttribLocation(p,1,'n');gl.linkProgram(p);if(K.bad||!gl.getProgramParameter(p,gl.LINK_STATUS)){K.bad=true;return false}
   for(const u of['M','O','ps','k','col','T','E','S','F','tx'])K.U[u]=gl.getUniformLocation(p,u);K.P=p;build();return true};
  K.put=(id,k,O,c,S,F,late,tx)=>{const f=F||K.F(),go=()=>{const U=K.U;gl.useProgram(K.P);const{R,t}=pose,W=view.w,H=view.h,sx=2*cam.f*cam.s/W,sy=2*cam.f*cam.s/H,ox=2*(cam.cx*cam.s+cam.ox)/W-1,oy=1-2*(cam.cy*cam.s+cam.oy)/H,A=90.05/89.95,B=-9/89.95,row=v=>[sx*v[0]+ox*v[2],-sy*v[1]+oy*v[2],A*v[2],v[2]],M=[...row(R[0]),...row(R[1]),...row(R[2]),...row(t)];M[14]+=B;
   gl.uniformMatrix4fv(U.M,false,M);gl.uniformMatrix4fv(U.O,false,O);gl.uniform1i(U.k,k);gl.uniform4fv(U.col,c);gl.uniform4fv(U.F,f);gl.uniform2fv(U.S,S||[0,0]);gl.uniform1f(U.T,now%600);gl.uniform1f(U.ps,0);gl.uniform3fv(U.E,eye());if(tx)gl.bindTexture(gl.TEXTURE_2D,tx);
   gl.bindBuffer(gl.ARRAY_BUFFER,bufs[id].b);gl.vertexAttribPointer(0,3,gl.FLOAT,false,24,0);gl.vertexAttribPointer(1,3,gl.FLOAT,false,24,12);gl.drawArrays(gl.TRIANGLES,0,bufs[id].n);gl.useProgram(P)};late?later.push(go):go()};
  K.sky=k=>{gl.depthMask(false);K.put('BALL',k,mat(eye(),[60,60,60]),[1,1,1,1]);gl.depthMask(true)};return K},
 /* pr: [نصف القطر، الارتفاع، ناعم؟] */
 lathe(o,pr,n=40,C=[0,0,0],B){const X=v=>B?V.add(V.add(V.mul(B[0],v[0]),V.mul(B[1],v[1])),V.mul(B[2],v[2])):v;for(let j=0;j<pr.length-1;j++){const[a,z,sm]=pr[j],[b,Z]=pr[j+1],nm=k=>{const A=sm?pr[Math.max(0,k-1)]:pr[j],Q=sm?pr[Math.min(pr.length-1,k+1)]:pr[j+1],d=Q[0]-A[0],e=Q[1]-A[1],q=Math.hypot(d,e)||1;return[e/q,-d/q]};for(let i=0;i<n;i++){const v=(i,k,r,z)=>{const t=i/n*TAU,c=Math.cos(t),s=Math.sin(t),m=nm(k);return[V.add(C,X([r*c,r*s,z])),X([m[0]*c,m[0]*s,m[1]])]};tri(o,v(i,j,a,z),v(i+1,j,a,z),v(i+1,j+1,b,Z),v(i,j,a,z),v(i+1,j+1,b,Z),v(i,j+1,b,Z))}}},
 rod(o,a,b,r,n=8){const B=basis(V.sub(b,a)),q=(i,e)=>{const t=i/n*TAU,m=V.add(V.mul(B[0],Math.cos(t)),V.mul(B[1],Math.sin(t)));return[V.add(e?b:a,V.mul(m,r)),m]};for(let i=0;i<n;i++)tri(o,q(i,0),q(i+1,0),q(i+1,1),q(i,0),q(i+1,1),q(i,1))},
 bar(o,c,s,B=ID){const X=v=>V.add(V.add(V.mul(B[0],v[0]),V.mul(B[1],v[1])),V.mul(B[2],v[2]));for(const g of[-1,1])for(let ax=0;ax<3;ax++){const f=(u,v)=>{const p=[0,0,0],n=[0,0,0];p[ax]=g;p[(ax+1)%3]=u;p[(ax+2)%3]=v;n[ax]=g;return[V.add(c,X([p[0]*s[0],p[1]*s[1],p[2]*s[2]])),X(n)]};tri(o,f(-1,-1),f(1,-1),f(1,1),f(-1,-1),f(1,1),f(-1,1))}},
 dome(r,z=0,m=10,a0=0){return Array.from({length:m+1},(_,i)=>{const a=a0+(Math.PI/2-a0)*i/m;return[r*Math.cos(a),z+r*Math.sin(a),1]})},
 lump(id,sd,am,sq,n=30,m=18){const h=(a,b,c)=>{const s=Math.sin(a*127.1+b*311.7+c*74.7)*43758.5453;return s-Math.floor(s)},n3=(x,y,z)=>{const i=Math.floor(x),j=Math.floor(y),k=Math.floor(z),f=t=>t*t*(3-2*t),u=f(x-i),v=f(y-j),w=f(z-k),L=(a,b,t)=>a+(b-a)*t;return L(L(L(h(i,j,k),h(i+1,j,k),u),L(h(i,j+1,k),h(i+1,j+1,k),u),v),L(L(h(i,j,k+1),h(i+1,j,k+1),u),L(h(i,j+1,k+1),h(i+1,j+1,k+1),u),v),w)},o=[],P=(i,j)=>{const a=i/n*TAU,t=clamp(j,0,m)/m*Math.PI,d=[Math.cos(a)*Math.sin(t),Math.sin(a)*Math.sin(t),Math.cos(t)],r=1+am*(n3(d[0]*1.5+sd,d[1]*1.5+7,d[2]*1.5)-.5)*2+am*.5*(n3(d[0]*3.6+sd,d[1]*3.6,d[2]*3.6+4)-.5)*2;return[d[0]*r*sq[0],d[1]*r*sq[1],d[2]*r*sq[2]]},q=(i,j)=>{const p=P(i,j),J=clamp(j,.4,m-.4);let N=V.norm(V.cross(V.sub(P(i,J+.35),P(i,J-.35)),V.sub(P(i+.4,J),P(i-.4,J))));if(V.dot(N,p)<0)N=V.mul(N,-1);return[p,N]};for(let i=0;i<n;i++)for(let j=0;j<m;j++)tri(o,q(i,j),q(i+1,j),q(i+1,j+1),q(i,j),q(i+1,j+1),q(i,j+1));store(id,o)},
 face(){const R=pose.R,x=[R[0][0],R[1][0],R[2][0]],y=[-R[0][1],-R[1][1],-R[2][1]];return[x,y,V.cross(x,y)]},
 /* لوحة الشاشة: هل اللوحة على الجانب أم أسفل المشهد؟ */
 side:()=>matchMedia('(min-width:1000px) and (min-height:600px) and (orientation:landscape)').matches||view.w>view.h*1.5,
 stage(c,bg){const l=document.body.classList,on=mode!=='ar';l.toggle('pad',on);l.toggle('real',on);if(on)document.body.style.setProperty('--rbg',bg)}};
