/* أدوات مشتركة للمشاهد المرسومة: لوحة خلفية تملأ الشاشة، أو نافذة فوق البطاقة في وضع الكاميرا */
"use strict";
/* نجوم بألوانها، ونجم لامع بشعاعاته، وشريط مجرة درب التبانة */
const GS=`vec3 stars(vec2 p,float k){vec3 c=vec3(0.);for(int i=0;i<3;i++){float s=i==0?9.:i==1?19.:37.;float a=star(p+float(i)*7.3,s,i==0?.80:.70,i==0?.075:i==1?.10:.14);float h=h1(floor((p+float(i)*7.3)*s)+31.);c+=a*(i==0?1.5:i==1?.8:.45)*mix(vec3(1.,.72,.48),vec3(.62,.78,1.),h);}return c*k;}
vec3 spk(vec2 d,float r,vec3 c){float l=length(d);float g=exp(-l*l/(r*r))*1.6+.30*exp(-l/(r*2.2));float s=exp(-abs(d.x)/(r*4.5))*exp(-abs(d.y)/(r*.16))+exp(-abs(d.y)/(r*4.5))*exp(-abs(d.x)/(r*.16));return c*(g+s*.55)+vec3(1.)*exp(-l*l/(r*r*.35));}
vec3 milky(vec2 p){float d=p.y-.55*p.x;float b=exp(-d*d*3.2);float f=fbm(p*2.2+3.),g=fbm(p*5.+9.);float dk=smoothstep(.45,.75,fbm(p*3.1+20.))*exp(-d*d*16.);return (mix(vec3(.10,.11,.22),vec3(.34,.25,.24),exp(-d*d*9.))*b*(.35+1.1*f*g*2.))*(1.-.8*dk);}
`;
/* FS يعرّف vec3 sc(vec2 p): لون النقطة p في المستوى الرأسي y=YP. النوع 17 يملأ الشاشة، والنوع 22 نافذة مستديرة الحواف */
KIT.mural=(FS,build,extra='')=>KIT.make(GS+`const float YP=.5;
`+FS+`
void main(){if(k==17){vec3 d=normalize(l);float t=d.y>.04?(YP-E.y)/d.y:60.;vec2 p=(E+d*min(t,60.)).xz;gl_FragColor=vec4(tone(sc(p)*1.15),1.);return;}
 if(k==22){vec2 q=l.xy*S;vec2 e=abs(q)-S+.14;float r=length(max(e,0.))-.14;if(r>0.)discard;vec3 c=tone(sc(q+vec2(0.,WC))*1.15);c=mix(c,vec3(.95,.72,.34),smoothstep(-.016,-.010,r));gl_FragColor=vec4(c,1.);return;}
 ${extra}}`,build||(()=>{}));
KIT.paint=(K,c,F,bg,o={})=>{const AR=mode==='ar';KIT.stage(0,bg);K.F=()=>F;if(AR){const[w,h,z]=o.win||[1.15,.85,.92];G.shadow(0,.3,.9);K.put('quad',22,mat([0,.5,z],[w,h,1],[[1,0,0],[0,0,1],[0,-1,0]]),c,[w,h],F)}else{K.sky.c=c;gl.depthMask(false);K.put('BALL',17,mat(eye(),[60,60,60]),c,o.S||[0,0],F);gl.depthMask(true)}return AR};
/* المشهد لوحة أمامية: نمنع الدوران الواسع حتى لا يظهر طرفها */
KIT.hold=(y=.3,a=1.2)=>{if(mode!=='ar'&&!anchored){yaw=clamp(yaw,-y,y);pitch=clamp(pitch,a,1.5)}};
/* فتاة بعباءة وحجاب، ونخلة، وصندوق: أشكال تتكرر في المشاهد */
KIT.folk=()=>{const{lathe,rod,bar,dome}=KIT;let o=[];lathe(o,[[.105,0,1],[.10,.02,1],[.082,.16,1],[.062,.30,1],[.060,.36,1],[.066,.42,1],[.052,.455,1],[.022,.47,1]],28);rod(o,[.055,0,.42],[.10,-.035,.27],.02,10);rod(o,[-.055,0,.42],[-.10,-.035,.27],.02,10);store('fRb',o);
 o=[];lathe(o,[[.0,.605,1],[.03,.60,1],[.05,.575,1],[.055,.535,1],[.052,.50,1],[.060,.465,1],[.070,.42,1],[.062,.385,1],[0,.38,1]],26,[0,.008,0]);store('fSc',o);
 o=[];lathe(o,[[0,.475,1],[.022,.482,1],[.038,.51,1],[.040,.535,1],[.030,.565,1],[0,.575,1]],22,[0,-.020,0]);for(const s of[-1,1])lathe(o,dome(.017,0,5).concat(dome(.017,0,5).map(([r,z,q])=>[r,-z,q])),10,[s*.104,-.04,.262]);store('fSk',o);
 o=[];for(const s of[-1,1]){lathe(o,dome(.0055,0,4),8,[s*.014,-.0565,.531]);}store('fEy',o);
 o=[];bar(o,[0,0,0],[1,1,1]);store('fBx',o);
 o=[];let p0=[0,0,0];for(let i=1;i<=7;i++){const p=[.05*Math.pow(i/7,2),0,.6*i/7];rod(o,p0,p,.024-.0014*i,8);p0=p}store('fTk',o);
 o=[];for(let i=0;i<13;i++){const a=i*TAU/13+.2,c=Math.cos(a),s=Math.sin(a),L=.30+.04*(i%3),f=t=>[.05+c*L*t,s*L*t,.6+.15*Math.sin(t*2.6)-.24*t*t];for(let j=0;j<8;j++){const t=j/8,u=(j+1)/8,wd=t=>.042*Math.sin(Math.PI*(.12+.86*t)),A=f(t),B=f(u),q=(p,t,g)=>[[p[0]-s*wd(t)*g,p[1]+c*wd(t)*g,p[2]-.012],[g*-s*.4,g*c*.4,.9]];for(const g of[-1,1]){tri(o,q(A,t,g),q(B,u,g),[B,[0,0,1]],q(A,t,g),[B,[0,0,1]],[A,[0,0,1]])}}}store('fFr',o)};
/* ترسم الفتاة: P الموضع، s الحجم، a الاتجاه */
KIT.girl=(K,P,s,a=0,c=['#1f5c74','#e8d8c4'],k=0,F)=>{const n=Math.cos(a),m=Math.sin(a),O=mat(P,[s,s,s],[[n,m,0],[-m,n,0],[0,0,1]]);for(const[id,h,r]of[['fRb',c[0],.85],['fSc',c[1],.8],['fSk','#c98f6a',.6],['fEy','#1b120d',.3]])K.put(id,k,O,[...hex(h),r],[0,0],F)};
