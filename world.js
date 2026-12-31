/* عالم صغير تقع فيه المشاهد الأرضية: سماء ورمل ومبانٍ وناس، بضوء شمس يتغير موضعها وظلال تتبعها. */
"use strict";
const WD=KIT.make(GS+`
/* F: اتجاه الشمس xyz، والمشهد w (0 نهار، 1 ليل، 2 كسوف كلي، 3 غرفة، 4 فضاء)  S: النوع والإضافة */
const float HZ=-.078;
vec3 sunC(){float e=clamp(F.z,0.,1.);return mix(vec3(2.6,1.35,.55),vec3(2.5,2.25,1.9),smoothstep(.10,.55,e));}
vec3 skyC(vec3 d){float z=max(d.z,0.);if(F.w>3.5){vec3 a=abs(d);vec2 q=a.x>a.y&&a.x>a.z?d.yz/a.x+3.:a.y>a.z?d.xz/a.y:d.xy/a.z+7.;return vec3(.005,.006,.017)+milky(d.xz*1.7+vec2(.1,.55))*.42+stars(q*1.9,.85)*.8;}
 if(F.w>2.5)return mix(vec3(.10,.075,.06),vec3(.22,.17,.13),fbm(d.xz*3.)*.5+.3);
 float an=atan(d.x,d.y);vec3 c;
 if(F.w<.5){float e=clamp(F.z,0.,1.),lo=1.-smoothstep(.12,.55,e);c=mix(mix(vec3(.50,.62,.74),vec3(.85,.52,.30),lo),mix(vec3(.10,.27,.62),vec3(.16,.24,.50),lo),smoothstep(0.,.55,z));float s=max(dot(d,normalize(F.xyz)),0.);c+=vec3(1.,.82,.5)*(pow(s,10.)*.28+pow(s,160.)*.7+smoothstep(.9985,.9992,s)*4.);float cl=smoothstep(.52,.80,fbm(vec2(an*1.8+T*.006,z*7.)))*smoothstep(.04,.16,z)*(1.-smoothstep(.35,.6,z));c=mix(c,vec3(.92,.90,.88),cl*.55);}
 else if(F.w<1.5){c=mix(vec3(.030,.034,.085),vec3(.006,.009,.030),smoothstep(0.,.45,z));vec2 q=vec2(an,z);c+=milky(q*1.25-vec2(.15,.30))*.42+stars(q*1.35,.95)*smoothstep(.02,.12,z);}
 else{c=mix(vec3(.55,.26,.10),vec3(.035,.045,.11),smoothstep(0.,.20,z));c+=stars(vec2(an,z)*.9,.5)*smoothstep(.12,.3,z);}
 z=0.;float h1a=HZ+.012+.075*fbm(vec2(an*1.5+4.,2.)),h2=HZ+.055*fbm(vec2(an*2.4+9.,6.));vec3 f1=F.w<.5?vec3(.52,.40,.30):F.w<1.5?vec3(.030,.030,.055):vec3(.05,.035,.04),f2=F.w<.5?vec3(.55,.36,.20):F.w<1.5?vec3(.040,.034,.045):vec3(.07,.045,.035);if(d.z<h1a)c=mix(f1,c,.25);if(d.z<h2)c=f2;return c;}
vec3 amb(){return F.w<.5?mix(vec3(.42,.36,.36),vec3(.34,.42,.55),smoothstep(.1,.6,F.z)):F.w<1.5?vec3(.10,.12,.22):F.w<2.5?vec3(.13,.12,.17):F.w<3.5?vec3(.30,.24,.19):vec3(.20,.22,.30);}
vec3 key(){return F.w<.5?sunC():F.w<1.5?vec3(.20,.26,.46):F.w<2.5?vec3(.22,.20,.22):F.w<3.5?vec3(1.1,.85,.60):vec3(1.3,1.25,1.15);}
vec3 lmp(vec3 p){if(F.w<.5||F.w>1.5)return vec3(0.);vec3 q=p-vec3(S.y>.5?S.y-10.:.9,-.1,.4);return vec3(1.1,.62,.26)*.5/(1.+9.*dot(q,q));}
vec3 gnd(vec2 p,float lit){vec3 c;vec3 n=vec3(0.,0.,1.);if(F.w>2.5){float a=p.y*5.;float f=fract(a);c=vec3(.30,.165,.085)*(.6+.55*h1(vec2(floor(a),2.)))*(.72+.5*fbm(vec2(p.x*3.,a*2.)))*mix(.5,1.,smoothstep(0.,.05,f)*smoothstep(1.,.95,f));}
 else{float b=fbm(p*1.6),g=ns(p*85.);float ph=(p.x*.55-p.y)*46.+5.*fbm(p*2.2);float m=smoothstep(.35,.6,fbm(p*1.3+4.));c=mix(vec3(.55,.36,.19),vec3(.70,.50,.29),b)*(.86+.2*g);n=normalize(vec3(-.55*cos(ph)*.16*m,cos(ph)*.16*m,1.));}
 vec3 L=normalize(F.xyz);float df=max(dot(n,L),0.);return c*(key()*df*lit*(F.w<.5?.60:.82)+amb()*(.55+.35*lit)+lmp(vec3(p,0.)));}
void main(){
 if(k==17){vec3 d=normalize(l);gl_FragColor=vec4(tone(skyC(d)*1.12),1.);return;}
 if(k==18||k==19||k==20){float r=length(w.xy);if(k==19&&r>1.24)discard;if(k==20&&S.x>.5&&r>1.23)discard;vec3 c=gnd(w.xy,k==20?0.:1.);if(k!=19&&S.x<.5){if(r>3.6)discard;float f=smoothstep(1.3,3.5,r);vec3 d=normalize(w-E);c=mix(c,skyC(vec3(normalize(d.xy+1e-4),-.3)),f);}gl_FragColor=vec4(tone(c*1.12),1.);return;}
 if(k==22){vec2 q=l.xy*S;vec2 e=abs(q)-S+.12;float r=length(max(e,0.))-.12;if(r>0.)discard;vec3 c=vec3(.006,.008,.020)+milky(q*1.1-vec2(.2,.1))*.35+stars(q*1.6+3.,.9);c=mix(c,vec3(.95,.72,.34),smoothstep(-.014,-.008,r));gl_FragColor=vec4(tone(c*1.15),1.);return;}
 if(k==23){/* ما تراه العين: S.x=1 النجم ظاهر */float r=length(l.xy);if(r>1.)discard;vec3 c=mix(vec3(.030,.038,.085),vec3(.010,.013,.035),r)+stars(l.xy*.55+5.,.55);if(S.x>.5)c+=spk(l.xy,.11*(1.+.08*sin(T*7.)),vec3(1.,.80,.40));c=mix(c,vec3(.95,.72,.34),smoothstep(.92,.95,r));gl_FragColor=vec4(tone(c*1.15),1.);return;}
 if(k==24){/* الشمس أو القمر كما يظهران في السماء */vec2 p=l.xy*2.6;float r=length(p),an=atan(p.y,p.x);int q=int(S.x+.5);vec3 c=vec3(0.);float a=0.;
  if(q==0){a=exp(-max(r-1.,0.)*2.6);c=vec3(1.,.93,.74)*(r<1.?3.:a*1.1);a=clamp(a,0.,1.);}
  else if(q==1){float ry=.35+1.3*pow(fbm(vec2(an*2.4+3.,1.)),1.6)+.5*pow(abs(cos(an*1.)),6.);float co=exp(-max(r-1.,0.)*(4.2-1.9*ry))*step(1.,r)*(.55+.6*fbm(vec2(an*16.,r*1.4)));c=vec3(.92,.95,1.)*co*1.5+vec3(1.,.35,.30)*exp(-pow((r-1.015)*40.,2.))*.8;a=r<1.?1.:clamp(co*1.3,0.,1.);if(r<1.)c=vec3(.006,.006,.010);float dm=length(p-vec2(.74,.70));c+=vec3(1.)*exp(-dm*dm*60.)*.9*S.y;}
  else{if(r<1.){float z=sqrt(1.-r*r);vec2 s=p*(1.+.35*(1.-z));float m=smoothstep(.42,.62,fbm(s*1.7+vec2(2.4,7.)))*.55;float cr=fbm(s*8.);vec3 b=vec3(.88,.86,.80)*(1.-m)*(.8+.35*cr);float ph=S.y*6.28318;float d=p.x*sin(ph)-z*cos(ph);float li=q==3?1.:.035+smoothstep(-.03,.35,d);c=b*li;if(q==3){float u=smoothstep(-1.1,1.1,p.x*.5+p.y*.8);c=b*mix(vec3(.42,.085,.035),vec3(.85,.30,.13),u)*(.65+.45*z);}a=smoothstep(1.,.985,r);}else{float g=exp(-(r-1.)*3.4);c=(q==3?vec3(.55,.15,.07):vec3(.55,.60,.75)*(.5-.5*cos(S.y*6.28318)))*g*.40;a=0.;}}
  c=tone(c*1.1);float al=max(a,0.);gl_FragColor=vec4(q>=2&&r>=1.?c*c:c*al,al)*smoothstep(2.6,1.7,r);return;}
 vec3 N=normalize(vn),V=normalize(E-w);if(dot(N,V)<0.)N=-N;vec3 c=pow(col.rgb,vec3(2.2));float ro=col.a;float me=0.;vec3 em=vec3(0.);float t=S.x;
 if(t>.5&&t<1.5){/* خشب */float a=(abs(N.z)>.7?l.y*7.:w.z*26.);c*=(.7+.45*h1(vec2(floor(a),3.)))*(.75+.45*fbm(vec2((l.x+l.y)*4.,a*.8)));}
 else if(t>1.5&&t<2.5){/* مبنى بنوافذ */if(abs(N.z)<.5){vec2 g=abs(N.y)>.6?vec2(l.x*2.,l.z*2.5):vec2(l.y*2.,l.z*2.5);vec2 i=floor(g+.5),f=fract(g+.5)-.5;float wn=max(step(abs(f.x),.19)*step(abs(f.y+.03),.24),step(length(f-vec2(0.,.20)),.19));float fr=max(step(abs(f.x),.24)*step(abs(f.y+.03),.29),step(length(f-vec2(0.,.20)),.24));c*=.86+.25*fbm(g*4.);c=mix(c,c*1.25,fr);c=mix(c,vec3(.045,.075,.11),wn);if(F.w>.5){float on=step(.35,h1(i+col.rg*17.));em=vec3(1.,.60,.24)*wn*on*1.5;}else{em=skyC(vec3(N.x*.5,N.y,.35))*wn*.22;}}}
 else if(t>2.5&&t<3.5){me=.85;}
 else if(t>3.5&&t<4.5){c*=.6+.8*ns(l.xy*20.);}
 else if(t>4.5&&t<5.5){em=c*2.2;c*=.1;}
 else if(t>5.5&&t<6.5){/* شريط قياس */float a=step(.5,fract(l.x*S.y));c=mix(c,vec3(.03),step(.86,fract(l.x*S.y*2.))*.8);}
 else if(t>6.5&&t<7.5){/* صخر جبل */float f=fbm(w.xz*9.+w.y*5.);c*=.55+.9*f;c=mix(c,vec3(.75,.78,.85),smoothstep(S.y,S.y+.06,w.z+.10*(f-.5))*smoothstep(.2,.6,N.z+.35*f));}
 vec3 L=normalize(F.xyz),H=normalize(L+V);float df=max(dot(N,L),0.),nh=max(dot(N,H),0.);float q=2./(ro*ro*ro*ro+.003);vec3 f0=mix(vec3(.04),c,me);vec3 o=c*(1.-me)*(key()*df*.80+amb()*(.62+.38*N.z)+lmp(w)*1.6)+key()*df*f0*pow(nh,q)*(q+8.)*.035+mix(vec3(0.),skyC(normalize(vec3(reflect(-V,N).xy,abs(reflect(-V,N).z)+.02))),1.)*f0*(me>.5?.9:.0)+em;
 gl_FragColor=vec4(tone(o*1.12),1.);}`,()=>KIT.folk());
/* o.sun اتجاه الشمس، o.t المشهد */
KIT.world=(sun,t,bg)=>{const AR=mode==='ar',F=[...V.norm(sun),t],K=WD;K.F=()=>F;KIT.stage(0,bg||(t<.5?'#7f6a50':'#141826'));
 if(!AR){K.sky(17);if(t<3.5)K.put('quad',18,mat([0,0,0],[60,60,1]),[1,1,1,1],[0,0],F)}else{if(t>3.5)G.shadow(0,0,1.1);else K.put('quad',19,mat([0,0,.002],[1.25,1.25,1]),[1,1,1,1],[0,0],F)}
 const kx=F[0]/Math.max(F[2],.12),ky=F[1]/Math.max(F[2],.12),flat=M=>{const o=M.slice();for(let c=0;c<4;c++){const i=c*4;o[i]=M[i]-kx*M[i+2];o[i+1]=M[i+1]-ky*M[i+2];o[i+2]=.004*M[i+3]}return o};
 const w={F,AR,put:(id,k,O,c,S,late)=>K.put(id,k,O,c,S||[0,0],F,late),
  ob(id,O,c,ro=.8,kd=0,x=0,sh=1){if(AR&&Math.hypot(O[12],O[13])>1.12)return;K.put(id,0,O,[...hex(c),ro],[kd,x],F);if(sh&&t<2.5)K.put(id,20,flat(O),[1,1,1,1],[AR?1:0,0],F)},
  box:(p,s,c,ro,kd,x,B,sh)=>w.ob('fBx',mat(p,s,B||ID),c,ro,kd,x,sh),
  palm(x,y,s,a=0){const c=Math.cos(a)*s,n=Math.sin(a)*s,O=[c,n,0,0,-n,c,0,0,0,0,s,0,x,y,0,1];w.ob('fTk',O,'#6b4c30',.95);w.ob('fFr',O,'#4d7d3c',.8,4)},
  girl(p,s,a=0,c=['#1f5c74','#e8d8c4']){const n=Math.cos(a),m=Math.sin(a),O=mat(p,[s,s,s],[[n,m,0],[-m,n,0],[0,0,1]]);w.ob('fRb',O,c[0],.85);w.ob('fSc',O,c[1],.85);w.ob('fSk',O,'#c98f6a',.6);w.ob('fEy',O,'#1b120d',.3,0,0,0)},
  sky:(p,r,q,x=0)=>{const B=KIT.face();K.put('quad',24,mat(p,[r*2.6,r*2.6,1],B),[1,1,1,1],[q,x],F,1)}};return w};
