/* الأنشطة الاثنا عشر: مشهد كل نشاط، وتفاعلاته، وأسئلته، وتغذيته الراجعة. */
"use strict";
const pol=(r,a,z=0,c=[0,0])=>[c[0]+r*Math.cos(a),c[1]+r*Math.sin(a),z];
const norm360=a=>((a%TAU)+TAU)%TAU, gap=(a,b)=>Math.abs(norm360(a-b+Math.PI)-Math.PI);
const sunRays=(x=1.42,z=.36)=>{for(const y of[-.6,0,.6])G.arrow([x+.45,y,z],[x,y,z],.022,'#ff9e0d');G.label('sun',[x+.2,-.9,z],'ضوء الشمس')};
const set=(id,t)=>{const e=$(id);if(e)e.textContent=t};
const slide=(id,min,max,step,val,lab)=>`<label class="r" for="${id}"><span>${lab}</span><b id="${id}v"></b></label><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${val}">`;
const press=(list,on)=>list.forEach((id,i)=>{const e=$(id);if(!e)return;e.classList.toggle('on',i===on);e.setAttribute('aria-pressed',i===on)});
/* moon phase as seen from the northern hemisphere */
const PH=['محاق','هلال جديد','تربيع أول','أحدب أول','بدر','أحدب أخير','تربيع أخير','هلال أخير'];
const phName=f=>{const d=a=>Math.abs(((f-a+.5)%1+1)%1-.5);for(const[a,i]of[[0,0],[.25,2],[.5,4],[.75,6]])if(d(a)<.03)return PH[i];return PH[f<.25?1:f<.5?3:f<.75?5:7]};
/* وجه القمر من صورة سطحه، ثم ظل يتبع الطور */
const FACE={c:null};const face=()=>{const i=pic('moonmap');if(FACE.c)return FACE.c;if(!i.complete||!i.naturalWidth)return null;const n=220,m=document.createElement('canvas');m.width=1024;m.height=512;const y=m.getContext('2d',{willReadFrequently:true});y.drawImage(i,0,0,1024,512);const s=y.getImageData(0,0,1024,512).data,o=new Uint8ClampedArray(n*n*4);
 for(let j=0;j<n;j++)for(let k=0;k<n;k++){const u=(k+.5)/n*2-1,v=1-(j+.5)/n*2,q=u*u+v*v;if(q>1)continue;const w=Math.sqrt(1-q),X=((Math.atan2(u,w)/TAU+.5)*1024|0)%1024,Y=Math.min(511,Math.acos(v)/Math.PI*512|0),p=(Y*1024+X)*4,d=(j*n+k)*4;o[d]=s[p];o[d+1]=s[p+1];o[d+2]=s[p+2];o[d+3]=255}return FACE.c={n,d:o}};
function phase(x,S,f,tint){const F=face();if(!F){pic('moonmap').addEventListener('load',()=>phase(x,S,f,tint),{once:true})}
 const r=S*.45,n=Math.max(40,Math.round(r*2)),c=document.createElement('canvas');c.width=c.height=n;const y=c.getContext('2d'),I=y.createImageData(n,n),D=I.data,a=TAU*f,lx=Math.sin(a),lz=-Math.cos(a),T=tint?hex(tint):null,g=F?(u,v)=>{const p=(Math.min(F.n-1,(v+1)/2*F.n|0)*F.n+Math.min(F.n-1,(u+1)/2*F.n|0))*4;return[F.d[p]||200,F.d[p+1]||196,F.d[p+2]||186]}:()=>[226,221,208];
 for(let j=0;j<n;j++)for(let k=0;k<n;k++){const u=(k+.5)/n*2-1,v=(j+.5)/n*2-1,q=Math.sqrt(u*u+v*v),e=Math.min(1,(1-q)*n/2);if(e<=0)continue;const w=Math.sqrt(Math.max(0,1-q*q)),d=u*lx+w*lz,s=.13+1.02*Math.pow(clamp((d+.03)/1.03,0,1),.45),m=g(u,v),p=(j*n+k)*4;for(let i=0;i<3;i++)D[p+i]=m[i]*s*(T?.25+1.05*T[i]:1);D[p+3]=e*255}
 y.putImageData(I,0,0);x.drawImage(c,S/2-r,S/2-r,r*2,r*2)}
const phPic=i=>c=>phase(c.getContext('2d'),c.width,i/8);

/* زران يديران المشهد بلا كاميرا: من الأعلى أو الأمام، ومن الجانب */
const VW={to:null},VWB='<div class="row t" id="vw" style="margin:8px 0"><button id="v0">من الأعلى</button><button id="v1">من الجانب</button></div>',vwb=(a,b)=>{VW.to=null;$('vw').hidden=anchored;[a,b].forEach((q,i)=>$('v'+i).onclick=()=>{VW.to=q;press(['v0','v1'],i)})},vwt=dt=>{if(!VW.to||anchored)return;if(grab){VW.to=null;press(['v0','v1'],-1);return}const k=calm?1:Math.min(1,dt*5);pitch+=(VW.to[0]-pitch)*k;yaw+=(VW.to[1]-yaw)*k};
const HUB={draw(){G.sunball([0,0,.3],.3);[['mercury',.55,.05,1.6],['venus',.78,.09,1.1],['earth',1.06,.1,.8],['mars',1.32,.07,.6],['jupiter',1.68,.19,.35]].forEach(([n,r,s,v],i)=>{G.ring([0,0,.3],r,.008,'#8b9a9c',{a:.6});G.ball(pol(r,now*v*.5+i*1.9,.3),s,n,{B:spinB(.3,now),sun:[0,0,.3]})})}};

const A1={id:1,title:'لماذا الصيف أشد حرارة؟',skill:'التفسير',who:'فردي',min:10,line:'حركي الأرض، وقيسي زاوية الأشعة',size:3.1,
 intro:'قالت زميلتك: «الصيف أشد حرارة لأن الأرض تقترب من الشمس». قيسي بنفسك، ثم فسّري.',
 reset(){this.f=Math.PI/2;this.tilt=1;this.was=[0,0]},
 calc(){const t=this.tilt*23.44*D2R,a=[-Math.sin(t),0,Math.cos(t)],s=[-Math.cos(this.f),-Math.sin(this.f),0],dec=Math.asin(V.dot(a,s)),la=24*D2R;return{a,s,el:90-Math.abs(24-dec/D2R),day:24/Math.PI*Math.acos(clamp(-Math.tan(la)*Math.tan(dec),-1,1))}},
 set(f){const o=this.f;this.f=norm360(f);const c=this.calc();if($('mo'))$('mo').value=this.f/D2R;const M=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
  set('mov',M[(Math.round(this.f/(30*D2R))+5)%12]);
  if(this.tilt){if(gap(this.f,0)<.18)flow.goal(0);if(gap(this.f,Math.PI)<.18)flow.goal(1)}else{this.was[0]+=gap(this.f,o);if(this.was[0]>2)flow.goal(2)}
  win('بقعة ضوء على مدينتك',`${ar(Math.round(c.el))}° والنهار ${ar(c.day.toFixed(1))} س`,(x,S)=>{const y=S*.8,w=26,e=c.el*D2R,L=w/Math.sin(e);x.fillStyle='#ffb52e66';x.beginPath();x.moveTo(S/2-L/2,y);x.lineTo(S/2+L/2,y);const dx=Math.cos(e)*150,dy=Math.sin(e)*150;x.lineTo(S/2+L/2+dx,y-dy);x.lineTo(S/2-L/2+dx,y-dy);x.fill();x.fillStyle='#c98d4e';x.fillRect(0,y,S,S);x.fillStyle='#ffd24d';x.fillRect(S/2-L/2,y-3,L,9)})},
 grabs(){return[{p:pol(1.15,this.f,.36),r:.24,drag:(x,y)=>this.set(Math.atan2(y,x))}]},
 draw(){const z=.36,E=pol(1.15,this.f,z),c=this.calc();G.sunball([0,0,z],.26);G.ring([0,0,z],1.15,.022,'#ff5c29',{dash:40});G.shadow(E[0],E[1],.32);
  G.ball(E,.24,'earth',{B:globe(c.a,c.s,45),sun:[0,0,z]});G.tube(V.sub(E,V.mul(c.a,.37)),V.add(E,V.mul(c.a,.37)),.012,'#ffd24d');
  const u=V.norm(V.sub(c.s,V.mul(c.a,V.dot(c.a,c.s)))),p=V.add(V.mul(u,Math.cos(24*D2R)),V.mul(c.a,Math.sin(24*D2R))),q=V.add(E,V.mul(p,.245));G.ball(q,.026,'white',{col:'#ff3b1f'});G.arrow(V.add([0,0,z],V.mul(c.s,-.3)),V.add(q,V.mul(p,.03)),.012,'#ffc93d');
  G.label('city',V.add(q,[0,0,.12]),'مدينتك ظهرًا');for(const[t,a]of[['يونيو',0],['سبتمبر',90],['ديسمبر',180],['مارس',270]])if(gap(this.f,a*D2R)>.45)G.label(t,pol(1.15,a*D2R,z+.02),t)},
 steps:[{k:'one',id:'p',pre:'c',q:'ما سبب حرارة الصيف في رأيك؟',sub:'توقعي قبل القياس.',opts:['اقتراب الأرض من الشمس','ميل محور الأرض','سرعة دوران الأرض حول نفسها']},
  {k:'explore',q:'اسحبي الأرض حول الشمس وراقبي بقعة الضوء.',goals:['يونيو','ديسمبر','محور بلا ميل'],ui:slide('mo',0,359,1,90,'الشهر')+'<div class="row t"><button id="t1">المحور مائل</button><button id="t0">بلا ميل</button></div>',how:'بلا ميل: دوري بالأرض وقارني القراءات.',
   init(){const A=A1,b=n=>{A.tilt=n;press(['t1','t0'],n?0:1);A.set(A.f)};$('mo').oninput=e=>A.set(e.target.value*D2R);$('t1').onclick=()=>b(1);$('t0').onclick=()=>b(0);b(1)}},
  {k:'one',id:'c',ok:1,q:'بعد القياس: ما سبب حرارة الصيف؟',opts:['اقتراب الأرض من الشمس','ميل محور الأرض','سرعة دوران الأرض حول نفسها']},
  {k:'why',q:'أي ملاحظة تدعم تفسيرك؟',opts:[['في يونيو كانت الأشعة شبه عمودية والنهار أطول، وعندما ألغينا الميل تساوت القراءات.'],['حجم الشمس بدا أكبر في يونيو.','حجم الشمس في المشهد لم يتغير. راجعي زاوية الأشعة وطول النهار.'],['الأرض دارت حول نفسها أسرع في الصيف.','مدة دوران الأرض حول نفسها ثابتة: 24 ساعة تقريبًا.']]},
  {k:'write',q:'اكتبي تفسيرك لزميلتك، وابدئي بـ «لأن».'}],
 fb:['ربطتِ زاوية الأشعة وطول النهار بميل المحور.','ضعي الأرض في ديسمبر: هل تغيّر اتجاه المحور أم موقع الأرض؟'],near:()=>'لو كان القرب أو السرعة هو السبب، فلماذا اختفت الفصول عندما ألغينا الميل؟',
 hint:'سجّلي القراءتين في يونيو وديسمبر، ثم ألغي الميل. ما الذي اختفى؟',
 model:'السبب ميل محور الأرض، وليس القرب من الشمس. في الصيف يميل نصف الكرة نحو الشمس، فتصل الأشعة شبه عمودية ويطول النهار، فترتفع الحرارة.',
 more:'تكون الأرض في أقرب نقطة إلى الشمس في شهر يناير، أي في شتائنا!'};

const A2={id:2,title:'محققة القمر',skill:'الاستنتاج',who:'فردي',min:8,line:'اسحبي القمر واكتشفي الطور',size:3.4,orig:[.22,0,.36],
 intro:'صوّرت سارة القمر بدرًا ليلة الرحلة. كيف سيظهر بعد أسبوع تقريبًا؟',
 reset(){this.d=0},th(){return Math.PI+this.d/29.5*TAU},
 set(d){this.d=clamp(d,0,14.75);const f=norm360(this.th())/TAU,n=Math.round(this.d);if($('dy'))$('dy').value=this.d;set('dyv',this.d<.5?'ليلة البدر':n===1?'يوم واحد':n===2?'يومان':ar(n)+(n<11?' أيام':' يومًا'));win('كما أراه من الأرض',phName(f),(x,S)=>phase(x,S,f));if(this.d>6.6&&this.d<8.2)flow.goal(0);if(this.d>14.2)flow.goal(1)},
 grabs(){return[{p:pol(1.12,this.th(),.36),r:.15,drag:(x,y)=>{let a=norm360(Math.atan2(y,x)-Math.PI);if(a>Math.PI)a=a>1.5*Math.PI?0:Math.PI;this.set(a/TAU*29.5)}}]},
 draw(){const z=.36,m=pol(1.12,this.th(),z);G.shadow(0,0,.5);G.shadow(m[0],m[1],.24);G.ball([0,0,z],.3,'earth',{B:spinB(.41,now*.35),dir:[1,0,0]});G.ball(m,.15,'moon',{B:spinB(0,this.th()),dir:[1,0,0]});G.ring([0,0,z],1.12,.03,'#ff5c29',{dash:28});sunRays();G.label('e',[0,0,z+.45],'الأرض');G.label('m',V.add(m,[0,0,.28]),'القمر')},
 steps:[{k:'one',id:'p',pre:'c',q:'كيف سيظهر القمر بعد أسبوع من البدر؟',sub:'اختاري توقعك قبل تحريك القمر.',opts:[PH[1],PH[2],PH[6],PH[0]],pics:[1,2,6,0].map(phPic)},
  {k:'explore',q:'اسحبي القمر حول الأرض وراقبي نافذة الطور.',goals:['أسبوع بعد البدر','وصول القمر إلى المحاق'],ui:slide('dy',0,14.75,.05,0,'بعد البدر'),init(){A2.set(0);$('dy').oninput=e=>A2.set(+e.target.value)}},
  {k:'one',id:'c',ok:2,q:'ما الطور بعد أسبوع تقريبًا من البدر؟',opts:[PH[1],PH[2],PH[6],PH[0]],pics:[1,2,6,0].map(phPic)},
  {k:'why',q:'ما الدليل؟',opts:[['القمر يصل من البدر إلى المحاق في أسبوعين تقريبًا، فيكون بعد أسبوع في منتصف الطريق.'],['ظل الأرض يغطي نصف القمر بعد أسبوع.','ظل الأرض يسبب خسوف القمر، ولا يسبب الأطوار.'],['القمر يدور حول نفسه فيظهر لنا وجهه الآخر.','نرى دائمًا الوجه نفسه. الذي يتغير هو الجزء المضاء الذي نراه.']]}],
 fb:['استنتاج صحيح ومدعوم بدليل من حركة القمر.','بعد البدر: هل يزيد الجزء المضاء أم ينقص؟'],near:()=>'بعد البدر ينقص الجزء المضاء ليلة بعد ليلة. أي جانب يبقى مضيئًا؟',hint:'حركي القمر ببطء، ولاحظي أي جانب يبقى مضيئًا عند أسبوع.',
 model:'تربيع أخير. ينتقل القمر من البدر إلى المحاق في أسبوعين تقريبًا، فيكون بعد أسبوع في منتصف المسافة، ويتناقص الجزء المضاء الذي نراه.',more:'كيف كان القمر قبل البدر بأسبوع؟ (تربيع أول، والجزء المضاء كان يزداد).'};

const A3={id:3,title:'كسوف أم خسوف؟',skill:'الشرح والتبرير',who:'ثنائي',min:12,line:'رتبي الأجرام واصنعي الظل',size:3.5,orig:[.5,0,.36],
 intro:'اصنعي الظاهرتين بيدك، ثم برّري: لماذا يشاهد خسوف القمر عدد من الناس أكبر ممن يشاهدون الكسوف الكلي؟',warn:'<b>لسلامتك:</b> لا تنظري إلى الشمس مباشرة، لا في الكسوف ولا في غيره، فذلك يضر عينيك.',
 reset(){this.a=2.2;this.up=0;this.lift=0},
 state(){if(this.lift>.08)return 0;return gap(this.a,Math.PI)<.02?1:gap(this.a,0)<.02?2:0},
 set(a){a=norm360(a);if(gap(a,0)<.13)a=0;if(gap(a,Math.PI)<.13)a=Math.PI;this.a=a;this.show()},
 show(){const s=this.state(),al=gap(this.a,0)<.02||gap(this.a,Math.PI)<.02;if($('mo'))$('mo').value=this.a/D2R;if(s)flow.goal(s-1);if(al&&this.lift>.2)flow.goal(2);
  set('mov',s===1?'خسوف القمر':s===2?'كسوف الشمس':'لا توجد ظاهرة');const f=this.a/TAU;
  if(s===2)win('ما يراه الناس','يراه شريط صغير',(x,S)=>{const g=x.createRadialGradient(S/2,S/2,50,S/2,S/2,90);g.addColorStop(0,'#fff');g.addColorStop(1,'#fff0');x.fillStyle=g;x.fillRect(0,0,S,S);x.fillStyle='#05070a';x.beginPath();x.arc(S/2,S/2,54,0,7);x.fill()});
  else win('ما يراه الناس',s===1?'يراه كل من في الليل':phName(f),(x,S)=>phase(x,S,f,s===1?'#b8492e':null))},
 tick(dt){const o=this.lift;this.lift+=clamp((this.up?.34:0)-this.lift,-dt*.8,dt*.8);if(o!==this.lift&&stepNow?.k==='explore')this.show()},
 grabs(){return[{p:pol(.88,this.a,.36+this.lift),r:.12,drag:(x,y)=>this.set(Math.atan2(y,x))}]},
 draw(){const z=.36,m=pol(.88,this.a,z+this.lift),s=this.state();G.sunball([1.8,0,z],.3);G.shadow(0,0,.4);G.shadow(m[0],m[1],.17);G.ball([0,0,z],.26,'earth',{B:spinB(.41,s?1:now*.3),dir:[1,0,0]});G.ball(m,.11,'moon',{B:spinB(0,this.a),dir:[1,0,0],col:s===1?'#d0543a':'#ffffff'});G.ring([0,0,z],.88,.02,'#ff5c29',{dash:28});
  G.cone([-.04,0,z],[-1.5,0,z],.25,'#4358c8',.34);G.cone(V.add(m,[-.02,0,0]),V.add(m,[-.72,0,0]),.1,'#4358c8',.5);
  if(s===1)G.night([0,0,z],.268,'#57d39b',.6,[1,0,0]);if(s===2)G.ball([.247,0,z],.038,'white',{col:'#050505'});
  G.label('s',[1.8,0,z+.45],'الشمس');G.label('e',[0,0,z+.38],'الأرض');G.label('m',V.add(m,[0,0,.2]),s?(s===1?'خسوف':'كسوف'):'القمر',s?'hot':'')},
 steps:[{k:'explore',q:'اسحبي القمر حتى تصنعي خسوفًا ثم كسوفًا.',goals:['خسوف القمر','كسوف الشمس','قمر مرفوع عن الخط'],ui:slide('mo',0,359,1,126,'الظاهرة')+'<div class="row t"><button id="u0">القمر على الخط</button><button id="u1">ارفعي القمر</button></div>',how:'المنطقة الخضراء على الأرض: كل من يشاهد الخسوف. النقطة السوداء: من يشاهد الكسوف الكلي.',
   init(){const A=A3,b=n=>{A.up=n;press(['u0','u1'],n);A.show()};$('mo').oninput=e=>A.set(e.target.value*D2R);$('u0').onclick=()=>b(0);$('u1').onclick=()=>b(1);b(0)}},
  {k:'map',id:'c',ok:[1,2],q:'أي جرم يقع في الوسط؟',items:['عند خسوف القمر','عند كسوف الشمس'],opts:['الشمس','الأرض','القمر']},
  {k:'why',q:'لماذا يشاهد الخسوف عدد أكبر من الناس؟',opts:[['ظل الأرض يقع على القمر، فيراه كل من في منطقة الليل. أما ظل القمر على الأرض فصغير.'],['خسوف القمر يحدث كل ليلة.','لو كان كذلك لرأيناه دائمًا. تذكري ما حدث عندما رفعتِ القمر عن الخط.'],['القمر أكبر من الشمس.','الشمس أكبر بكثير. قارني مساحة المنطقة الخضراء بالنقطة السوداء.']]},
  {k:'write',q:'اشرحي لزميلتك: لماذا لا يحدث خسوف مع كل بدر؟'}],
 fb:['شرحك مترابط: ترتيب صحيح وسبب ودليل من مساحة الظل.','على أي جرم يقع الظل في الخسوف؟ ومن أين جاء هذا الظل؟'],near:()=>'ظل الجرم الأوسط هو الذي يقع على الجرم الأخير. من صاحب الظل في كل حالة؟',hint:'كوّني الخسوف مرة أخرى، واسألي: على أي جرم وقع الظل؟ ومن صاحب الظل؟',
 model:'في الخسوف يكون الترتيب: الشمس، الأرض، القمر. يقع ظل الأرض على القمر، فيراه كل من في منطقة الليل. وفي الكسوف يقع القمر في الوسط، وظله لا يتعدى قطره 269 كم، فيراه عدد أقل. ولا تحدث الظاهرة إلا إذا كانت الأجرام الثلاثة على استقامة واحدة.',more:'من سنن النبي ﷺ عند الكسوف والخسوف الصلاة والدعاء (ص 48).'};

const A4={id:4,title:'سجل الميناء',skill:'التحليل',who:'مجموعات من 3',min:12,line:'سجلي المد مع كل طور للقمر',size:3.5,orig:[.25,0,.36],
 intro:'أنتِ مسؤولة ميناء. سجّلي فرق ارتفاع الماء مع أربعة أطوار للقمر، ثم اكتشفي النمط وسببه.',
 reset(){this.a=.7;this.st=0;this.rec=[0,0,0,0]},
 tide(){const x=Math.cos(2*this.a)+.5,y=Math.sin(2*this.a);return{A:Math.hypot(x,y),ax:Math.atan2(y,x)/2}},
 set(a){a=norm360(a);for(let i=0;i<4;i++)if(gap(a,i*Math.PI/2)<.09)a=i*Math.PI/2;this.a=a;const{A}=this.tide(),r=1.05+1.4*A;if($('mo'))$('mo').value=a/D2R;set('mov',phName(a/TAU));this.r=r;
  for(let i=0;i<4;i++)if(gap(a,i*Math.PI/2)<.01){this.rec[i]=r;flow.goal(i);const e=$('b'+i);if(e){e.style.height=r*20+'px';e.nextElementSibling.textContent=ar(r.toFixed(1))+' م'}}},
 tick(dt){this.st+=calm?0:dt*1.1;if(stepNow?.k!=='explore')return;const{A,ax}=this.tide(),st=this.st;win('ماء الميناء في يوم',`الفرق ${ar(this.r.toFixed(1))} م`,(x,S)=>{x.strokeStyle='#4fb3e8';x.lineWidth=7;x.beginPath();for(let i=0;i<=S;i+=4){const y=S/2-Math.cos(2*(st-(S-i)/S*TAU-ax))*A*46;x[i?'lineTo':'moveTo'](i,y)}x.stroke();x.strokeStyle='#ffffff55';x.lineWidth=2;x.beginPath();x.moveTo(0,S/2);x.lineTo(S,S/2);x.stroke()})},
 grabs(){return[{p:pol(1.1,this.a,.36),r:.14,drag:(x,y)=>this.set(Math.atan2(y,x))}]},
 draw(){const z=.36,m=pol(1.1,this.a,z),{A,ax}=this.tide(),u=[Math.cos(ax),Math.sin(ax),0],w=[-Math.sin(ax),Math.cos(ax),0];G.shadow(0,0,.5);G.shadow(m[0],m[1],.2);G.ball([0,0,z],.3,'earth',{B:spinB(0,this.st),dir:[1,0,0]});G.blob([0,0,z],[.33+.12*A,.34-.02*A,.335],'#4fb3e8',.75,[u,w,[0,0,1]]);
  G.ball(m,.14,'moon',{B:spinB(0,this.a),dir:[1,0,0]});G.ring([0,0,z],1.1,.022,'#ff5c29',{dash:28});sunRays(1.45);const R=.36+.1*A*Math.cos(2*(this.st-ax)),p=pol(R,this.st,z);G.tube(pol(.28,this.st,z),pol(.56,this.st,z),.01,'#ffffff');G.ball(p,.03,'white',{col:'#ff3b1f'});G.label('p',V.add(p,[0,0,.12]),'الميناء');G.label('m',V.add(m,[0,0,.26]),'القمر')},
 steps:[{k:'explore',q:'اسحبي القمر إلى الأطوار الأربعة وسجّلي الفرق.',goals:[PH[0],PH[2],PH[4],PH[6]],ui:slide('mo',0,359,1,40,'طور القمر')+`<div class="tb">${[0,2,4,6].map((p,i)=>`<div><i id="b${i}"></i><b>؟</b><span>${PH[p]}</span></div>`).join('')}</div>`,how:'القراءات تدريبية، وشكل الماء مبالغ فيه للتوضيح.',init(){A4.rec=[0,0,0,0];$('mo').oninput=e=>A4.set(e.target.value*D2R);A4.set(A4.a)}},
  {k:'map',id:'c',ok:[0,1,0,1],q:'صنّفي الأطوار بحسب قراءاتك.',items:[PH[0],PH[2],PH[4],PH[6]],opts:['مد الربيع (فرق كبير)','مد منخفض (فرق صغير)']},
  {k:'why',q:'ما العلاقة التي تفسر النمط؟',opts:[['عندما تصطف الشمس والقمر والأرض يجتمع الجذبان فيكبر الفرق، وعند الزاوية القائمة يصغر.'],['كلما كان الجزء المضاء من القمر أكبر زاد المد.','لو صح ذلك لكان المد صغيرًا في المحاق. راجعي قراءة المحاق.'],['القمر يقترب من الأرض في التربيعين.','بُعد القمر في المشهد لم يتغير. الذي تغيّر هو موقعه من الشمس.']]}],
 fb:['حللتِ البيانات وربطتِ النمط بسببه العلمي.','ما موقع الشمس والقمر في كل مجموعة؟'],near:()=>'رتبي القراءات الأربع من الأكبر إلى الأصغر، ثم اقسميها مجموعتين.',hint:'ابدئي بأعلى قراءتين: ما الطوران؟ وأين القمر من الشمس فيهما؟',
 model:'في المحاق والبدر يكون الفرق كبيرًا لأن الشمس والقمر والأرض على خط واحد (مد الربيع). وفي التربيعين يكون الفرق صغيرًا لأن القمر والشمس يشكلان زاوية قائمة مع الأرض (المد المنخفض).',more:'لماذا تأثير القمر في المد أكبر من تأثير الشمس مع أنها أكبر؟ (لأنه أقرب إلى الأرض).'};

const A5={id:5,title:'قاضية الادعاءات',skill:'التقويم',who:'فردي ثم نقاش',min:10,line:'جوالك ميزان حرارة للكواكب',size:3.8,orig:[-.42,0,.36],yaw:-.12,
 intro:'ادعاء: «عطارد أقرب الكواكب إلى الشمس، إذن هو أشدها حرارة». افحصي الدليل ثم أصدري تقويمك.',
 reset(){this.air=1;this.t={}},B:[['عطارد',-1.02,.1,'mercury','425 درجة نهارًا'],['الزهرة',-.42,.19,'venus','472 درجة'],['الأرض',.32,.2,'earth','15 درجة تقريبًا'],['المريخ',.98,.13,'mars','63 تحت الصفر تقريبًا']],
 targets(){return this.B.map((b,i)=>({id:i,p:[b[1],0,.36],r:b[2]}))},
 scan(i){this.t[i]=1;const b=this.B[i];win('ميزان الحرارة',b[0]+': '+ar(b[4]));if(i<2)flow.goal(i)},
 draw(){const z=.36;G.sunball([-1.85,0,z],.42);this.B.forEach((b,i)=>{const p=[b[1],0,z];G.shadow(b[1],0,b[2]*1.4);G.ball(p,b[2],i===1&&!this.air?'venusrock':b[3],{B:spinB(i>1?.41:0,now*.3),sun:[-1.85,0,z]});if(i===1&&this.air){G.blob(p,[b[2]*1.16,b[2]*1.16,b[2]*1.16],'#ffe2a0',.7);for(let k=0;k<4;k++){const a=k*TAU/4+.5,q=(now*.7+k*.25)%1,h=q<.5?q*2:2-q*2;G.ball(V.add(p,pol(b[2]*(1+.15*h),a,.05)),.02,'white',{col:'#ff5426'})}}
   G.label('b'+i,V.add(p,[0,0,i%2?-b[2]-.34:b[2]+.14+(i===0?.12:0)]),this.t[i]?`${b[0]}: ${ar(b[4])}`:b[0],this.t[i]?'ok':'')})},
 steps:[{k:'one',id:'p',pre:'c',q:'«عطارد هو الأقرب، إذن هو الأشد حرارة». ما رأيك مبدئيًا؟',opts:['ادعاء صحيح','ادعاء غير صحيح']},
  {k:'explore',q:'صوّبي الدائرة نحو كل كوكب وانتظري القراءة.',goals:['حرارة عطارد','حرارة الزهرة','الزهرة بلا غلاف'],ui:'<div class="row t"><button id="a1">غلاف الزهرة موجود</button><button id="a0">أزيلي الغلاف</button></div><p class="s" id="nt">النقاط الحمراء حول الزهرة: حرارة لا تستطيع الخروج.</p>',how:'أو اضغطي على الكوكب نفسه في المشهد.',
   init(){const A=A5,b=n=>{A.air=n;press(['a1','a0'],n?0:1);set('nt',n?'النقاط الحمراء حول الزهرة: حرارة لا تستطيع الخروج.':'سطح صخري. الغيوم الكثيفة هي التي كانت تحبس الحرارة.');if(!n)flow.goal(2)};$('a1').onclick=()=>b(1);$('a0').onclick=()=>b(0);b(1)}},
  {k:'one',id:'c',ok:1,q:'بعد القياس: ما تقويمك للادعاء؟',opts:['ادعاء صحيح','ادعاء غير صحيح']},
  {k:'why',q:'ما المشكلة في دليل الادعاء؟',opts:[['القرب وحده لا يكفي. الزهرة أشد حرارة لأن غيومها الكثيفة تحبس الحرارة.'],['عطارد ليس أقرب كوكب إلى الشمس.','هذه المعلومة في الادعاء صحيحة. الخطأ في النتيجة التي بُنيت عليها.'],['الزهرة أكبر حجمًا، والأكبر دائمًا أشد حرارة.','الأرض أكبر من الزهرة قليلًا، ومع ذلك هي أبرد بكثير.']]},
  {k:'write',q:'أعيدي صياغة الادعاء ليصبح صحيحًا.'}],
 fb:['تقويم دقيق: فصلتِ بين المعلومة الصحيحة والنتيجة الخاطئة.','قارني الرقمين: عطارد والزهرة.'],near:()=>'قارني القراءتين: أيهما أعلى، عطارد أم الزهرة؟',hint:'قيسي عطارد والزهرة مرة أخرى. أيهما أعلى؟ وما المختلف حوله؟',
 model:'الادعاء غير صحيح. عطارد هو الأقرب فعلًا، لكن حرارته نهارًا 425 درجة، والزهرة 472 درجة لأن غيومها الكثيفة تحبس الحرارة. القرب وحده دليل غير كافٍ.',more:'لو فقدت الأرض غلافها الجوي، ماذا تتوقعين أن يحدث لحرارتها ليلًا ونهارًا؟'};

const TI=17*D2R,PB=[[Math.cos(TI),0,Math.sin(TI)],[0,1,0],[-Math.sin(TI),0,Math.cos(TI)]];
const onRing=(a,r=1.75)=>V.add([-1.35,0,.4],V.add(V.mul(PB[0],r*Math.cos(a)),V.mul(PB[1],r*Math.sin(a))));
const A6={id:6,title:'محكمة بلوتو',skill:'إصدار الأحكام',who:'مجموعات من 4',min:15,line:'اجمعي الأدلة ثم أصدري الحكم',size:3.6,orig:[-.35,0,.45],yaw:-.15,
 intro:'القضية: هل بلوتو كوكب أم كوكب قزم؟ أنتن هيئة المحكمة. اجمعن الأدلة الثلاثة من مسرح القضية ثم أصدرن الحكم.',
 reset(){this.got={}},EV:['الدليل 1: لبلوتو مدار حول الشمس.','الدليل 2: كتلته كافية لتجعل شكله قريبًا من الكرة.','الدليل 3: حول مداره أجرام جليدية كثيرة لا تخضع لجاذبيته.'],
 targets(){return[{id:0,p:onRing(-.75),r:.12},{id:1,p:onRing(0),r:.24},{id:2,p:onRing(.62),r:.2}]},
 scan(i){this.got[i]=1;set('ev',ar(this.EV[i]));flow.goal(i)},
 draw(){G.sunball([-1.35,0,.4],.2);G.ring([-1.35,0,.4],1.75,.022,'#ff5c29',{B:PB,dash:60});G.ring([-1.35,0,.4],1.25,.012,'#5587e6');G.ball(pol(1.25,now*.15-.5,.4,[-1.35,0]),.12,'neptune',{B:spinB(.5,now),sun:[-1.35,0,.4]});G.shadow(.32,0,.3);G.ball(onRing(0),.24,'pluto',{B:spinB(.4,now*.25),sun:[-1.35,0,.4]});
  const r=rnd(17);for(let i=0;i<46;i++){const a=(r()-.5)*2.7,q=onRing(a,1.62+r()*.34);q[2]+=(r()-.5)*.22;if(Math.abs(a)<.17)continue;const s=.012+r()*.026;G.ball(q,s,'white',{col:'#b9d6e6',sun:[-1.35,0,.4]})}
  G.ball(onRing(-.75),.035,'white',{col:'#ff5c29'});G.label('o',V.add(onRing(-.75),[0,0,.1]),'مدار بلوتو',this.got[0]?'ok':'');G.label('p',V.add(onRing(0),[0,0,.34]),'بلوتو',this.got[1]?'ok':'');G.label('n',V.add(onRing(.62),[0,0,.2]),'جيران المدار',this.got[2]?'ok':'')},
 steps:[{k:'explore',q:'صوّبي الدائرة نحو كل دليل حتى تلتقطيه.',goals:['المدار','الشكل','الجيران'],ui:'<div class="box" id="ev">ملف الأدلة فارغ.</div>',how:'أو اضغطي على الدليل نفسه في المشهد.'},
  {k:'map',id:'m',ok:[0,0,1],q:'طبّقي معايير الاتحاد الفلكي العالمي (ص 68).',items:['له مدار حول الشمس','كتلته تجعل شكله قريبًا من الكرة','يُخضع أجرام نطاقه لجاذبيته'],opts:['تحقق','لم يتحقق']},
  {k:'one',id:'c',ok:1,q:'ما حكم المحكمة؟',opts:['بلوتو كوكب','بلوتو كوكب قزم']},
  {k:'why',q:'ما الذي حسم القضية؟',opts:[['لم يتحقق المعيار الثالث، والكوكب يجب أن يحقق المعايير الثلاثة كلها.'],['بلوتو صغير، وكل جرم صغير كوكب قزم.','الحجم وحده ليس من المعايير الثلاثة.'],['بلوتو بعيد جدًا عن الشمس.','البعد ليس معيارًا، فنبتون بعيد أيضًا وهو كوكب.']]},
  {k:'write',q:'اكتبي نص الحكم في سطرين: القرار وسببه.'}],
 fb:['حكم عادل: طبقتِ المعايير الثلاثة ثم قررتِ.','أي معيار حسم القضية؟'],near:a=>a.c===0?'هل يسيطر بلوتو على منطقة مداره؟ انظري إلى جيرانه.':'راجعي المعايير الثلاثة واحدًا واحدًا، وقارنيها بملف الأدلة.',hint:'راجعي دليل الجيران: هل يسيطر بلوتو على منطقة مداره؟',
 model:'بلوتو كوكب قزم. حقق المعيارين الأول والثاني، ولم يحقق الثالث لأنه لا يُخضع أجرام نطاقه لجاذبيته.',more:'لو تغيّرت المعايير غدًا، هل يتغير بلوتو نفسه أم يتغير تصنيفنا له؟'};

const GAL={};
const paintGal=(x,S,b,j)=>{const T=b?Math.round(S/b):S,c=document.createElement('canvas');c.width=c.height=T;const q=c.getContext('2d'),r=rnd(5);q.fillStyle='#060818';q.fillRect(0,0,T,T);for(let i=0;i<420;i++){const t=i/420*5.4,a=(i%2)*Math.PI+t,R=(.05+.4*i/420)*T;q.fillStyle=['#fff','#bcd3ff','#8fb6ff'][i%3];q.globalAlpha=.8;const s=T/90*(1+r());q.fillRect(T/2+R*Math.cos(a)+(r()-.5)*T*.05,T/2+R*Math.sin(a)*.7+(r()-.5)*T*.05,s,s)}q.globalAlpha=1;q.fillStyle='#ffeec2';q.beginPath();q.arc(T/2,T/2,T*.06,0,7);q.fill();x.imageSmoothingEnabled=true;x.drawImage(c,j||0,0,S,S)};
const A7={id:7,title:'مستشارة المرصد',skill:'التقويم',who:'مجموعات من 3',min:12,line:'جربي ثلاثة مناظير في طقس متغير',size:3.1,orig:[0,0,.5],pitch:1.1,
 intro:'وصلت إلى مرصدك ثلاثة طلبات. جرّبي المناظير في ظروف مختلفة، ثم اختاري الأنسب لكل طلب.',
 reset(){this.c=0;this.on=-1},P:[[-.62,-.15,.36],[.55,-.4,.36],[.1,.3,1.3]],
 targets(){return this.P.map((p,i)=>({id:i,p,r:.26}))},
 scan(i){this.on=i;const c=this.c;press(['tv0','tv1','tv2'],i);this.eye();if(i===0&&c)flow.goal(0);if(i===1&&c)flow.goal(1);if(i===1&&!c)flow.goal(2);if(i===2)flow.goal(3)},
 eye(){const i=this.on,c=this.c;if(i<0)return;const N=['المنظار الراديوي','المنظار البصري','منظار هابل'][i];
  if(i===0)win(N,'خريطة راديو، تعمل دائمًا',(x,S)=>{x.fillStyle='#071025';x.fillRect(0,0,S,S);['#2743a8','#2a8fc4','#4fd08a','#ffd24d','#ff5a3c'].forEach((k,j)=>{x.fillStyle=k;x.beginPath();x.ellipse(S/2,S/2,86-j*17,56-j*11,.5,0,7);x.fill()})});
  if(i===1)win(N,c?'الغيوم تحجب الضوء':'صورة يشوشها الهواء',(x,S)=>{if(c){x.fillStyle='#aab4b8';x.fillRect(0,0,S,S);x.fillStyle='#c6ced1';for(const[a,b,r]of[[50,70,42],[110,60,50],[80,120,54],[150,130,40]]){x.beginPath();x.arc(a,b,r,0,7);x.fill()}}else paintGal(x,S,6)});
  if(i===2)win(N,'صورة واضحة جدًا',(x,S)=>paintGal(x,S,0))},
 draw(){const c=this.c,H=this.P[2];G.disc([0,0,.004],1.15,'#3f5a45');G.disc([0,0,.95],1.15,c?'#c9d6dc':'#7fa8d8',c?.25:.14);G.ring([0,0,.95],1.15,.014,'#bcd3e6');
  if(c)for(const[x,y,r]of[[-.6,-.1,.24],[-.35,.1,.2],[.1,-.35,.26],[.45,-.3,.28],[.65,.1,.2],[-.1,.35,.2],[-.75,-.45,.17]])G.cloud([x+.04*Math.sin(now+r*20),y,.8],[r*1.25,r,r*.45],'#eef2f6');
  /* radio dish */G.tube([-.62,-.15,0],[-.62,-.15,.28],.04,'#8c959c');G.dome([-.62,-.15,.5],.28,'#e6e9ec',1,-.75);G.tube([-.62,-.15,.32],[-.62,-.15,.6],.012,'#c0452b');G.ball([-.62,-.15,.61],.03,'white',{col:'#c0452b'});
  /* optical telescope */const o=[.55,-.4,.36],d=V.norm([.35,.35,.8]);for(const a of[0,2.1,4.2])G.tube([.55,-.4,.3],pol(.18,a,0,[.55,-.4]),.012,'#5c646b');G.tube(V.sub(o,V.mul(d,.24)),V.add(o,V.mul(d,.24)),.065,'#1f5fa8');G.tube(V.add(o,V.mul(d,.22)),V.add(o,V.mul(d,.27)),.075,'#f4f0e6');
  /* hubble */G.tube(V.add(H,[-.24,0,0]),V.add(H,[.18,0,0]),.085,'#d5dade');G.tube(V.add(H,[.18,0,0]),V.add(H,[.24,0,0]),.09,'#2b3234');for(const s of[-1,1])G.box(V.add(H,[-.02,s*.27,0]),[.09,.15,.006],'#2f5fc4');
  ['الراديوي','البصري','هابل'].forEach((n,i)=>G.label('t'+i,V.add(this.P[i],[0,0,i===2?.2:.38]),n,this.on===i?'ok':''));G.label('air',[-.95,.55,.95],'الغلاف الجوي')},
 steps:[{k:'explore',q:'اختاري الطقس، ثم اختاري منظارًا لتري صورته.',goals:['الراديوي مع الغيوم','البصري مع الغيوم','البصري في ليلة صافية','هابل'],ui:'<div class="row t"><button id="w0">ليلة صافية</button><button id="w1">نهار غائم</button></div><div class="row t" style="margin-top:8px"><button id="tv0">الراديوي</button><button id="tv1">البصري</button><button id="tv2">هابل</button></div>',how:'أو اضغطي على المنظار نفسه في المشهد. ومع الكاميرا، صوّبي الدائرة نحوه.',
   init(){const A=A7,b=n=>{A.c=n;press(['w0','w1'],n);scanId=null;A.eye();if(A.on>=0)A.scan(A.on)};A.on=-1;$('w0').onclick=()=>b(0);$('w1').onclick=()=>b(1);[0,1,2].forEach(i=>$('tv'+i).onclick=()=>A.scan(i));b(0)}},
  {k:'map',id:'c',ok:[0,1,2],q:'اختاري الأنسب لكل طلب.',items:['رصد في نهار غائم','أوضح صورة لمجرة خافتة','ليلة صافية لنادي المدرسة'],opts:['راديوي','هابل','بصري']},
  {k:'why',q:'لماذا يصلح الراديوي في النهار الغائم ولا يصلح البصري؟',opts:[['الراديوي يجمع موجات راديو تمر عبر الغيوم، والبصري يجمع الضوء المرئي الذي تحجبه.'],['الراديوي أكبر حجمًا.','الحجم ليس السبب هنا. فكري في نوع الموجات التي يجمعها كل منظار.'],['الراديوي موجود خارج الغلاف الجوي.','الموجود خارج الغلاف الجوي هو هابل. الراديوي على الأرض.']]},
  {k:'write',q:'اذكري نقطة ضعف واحدة لكل منظار اخترتِه.'}],
 fb:['تقويم متوازن: راعيتِ الطقس والوضوح والسهولة.','هل يتأثر هذا المنظار بالغيوم أو بضوء النهار؟'],near:()=>'اسألي عن كل طلب: هل المهم الطقس، أم الوضوح، أم السهولة؟',hint:'جرّبي المنظار البصري مع الغيوم ثم بدونها. ما الذي تغيّر؟',
 model:'النهار الغائم: الراديوي، لأنه يعمل ليلًا ونهارًا. أوضح صورة: هابل، لأنه خارج الغلاف الجوي، لكن إصلاحه صعب. ليلة المدرسة: منظار بصري كاسر أو عاكس، سهل لكنه يحتاج إلى سماء صافية.',more:'لو كانت ميزانية المدرسة قليلة وتريد الرصد في النهار، فهل يتغير اختيارك؟'};

const STAR=T=>{const s=[[3000,'#ff5a3c'],[6000,'#ffd84a'],[9000,'#f6f7ff'],[15000,'#6fa8ff']];let i=0;while(i<2&&T>s[i+1][0])i++;return V.mix(hex(s[i][1]),hex(s[i+1][1]),clamp((T-s[i][0])/(s[i+1][0]-s[i][0]),0,1))};
const star=(p,r,c)=>G.star(p,r,c);
const A8={id:8,title:'مقياس حرارة النجوم',skill:'التفسير',who:'فردي',min:8,line:'لفّي البطاقة فيسخن النجم',size:3,orig:[0,0,.45],
 intro:'في السماء نجوم حمراء وصفراء وزرقاء. أيها أشد حرارة؟ سخّني نجمك بنفسك واكتشفي.',
 reset(){this.T=6000},set(T){this.T=clamp(T,3000,15000);T=this.T;if($('tt'))$('tt').value=T;const n=T<4200?'أحمر':T<7200?'أصفر':T<11000?'أبيض':'أزرق';set('ttv',n);if(T<3700)flow.goal(0);if(T>5400&&T<6800)flow.goal(1);if(T>13000)flow.goal(2);win('حرارة السطح',`${ar(Math.round(T/500)*500)} درجة تقريبًا`)},
 turn(d){this.set(this.T+d*4200)},
 draw(){if(stepNow?.k==='explore'){star([0,0,.5],.42,STAR(this.T));G.shadow(0,0,.5);G.ring([0,0,.02],.95,.05,STAR(this.T),{dash:24});G.label('k',[0,-.95,.05],'لفّي البطاقة')}
  else[['نجم أحمر',-1,3000],['نجم أصفر',0,6000],['نجم أزرق',1,15000]].forEach(([n,x,T])=>{star([x,0,.42],.27,STAR(T));G.shadow(x,0,.3);G.label('s'+x,[x,0,.86],n)})},
 steps:[{k:'one',id:'p',q:'توقعي: أي نجم أشد حرارة؟',opts:['الأحمر','الأصفر','الأزرق']},
  {k:'explore',q:'لفّي البطاقة ببطء مثل المفتاح، أو حركي الشريط.',goals:['نجم أحمر','نجم أصفر','نجم أزرق'],ui:slide('tt',3000,15000,50,6000,'لون النجم'),init(){$('tt').oninput=e=>A8.set(+e.target.value);A8.set(6000)}},
  {k:'map',id:'c',ok:[0,1,2],q:'رتّبي النجوم بحسب حرارتها.',items:['النجم الأحمر','النجم الأصفر','النجم الأزرق'],opts:['الأقل','المتوسط','الأعلى']},
  {k:'why',q:'لماذا لا يدل الأحمر على النجم الأشد حرارة؟',opts:[['لون النجم يعكس حرارة سطحه، والأزرق أعلاها، كما في الجزء الأزرق من شعلة الغاز.'],['النجوم الحمراء أقرب إلينا.','القرب لا يحدد اللون. راقبي ما حدث للون عندما رفعتِ الحرارة.'],['النجوم الحمراء ليست ساخنة أصلًا.','هي ساخنة جدًا، لكنها أقل حرارة من غيرها.']]},
  {k:'write',q:'في الصنبور يدل الأحمر على الماء الساخن. فسّري لماذا لا ينطبق ذلك على النجوم.'}],
 fb:['فسّرتِ العلاقة بين اللون والحرارة بمثال مناسب.','ارفعي الحرارة ببطء: ما آخر لون يظهر؟'],near:()=>'ارفعي الحرارة ببطء ولاحظي ترتيب الألوان.',hint:'ابدئي من أقل حرارة، ثم ارفعيها ببطء. ما أول لون؟ وما آخر لون؟',
 model:'الترتيب من الأقل إلى الأعلى: أحمر، أصفر، أزرق. لون النجم يدل على حرارة سطحه. أما ربط الأحمر بالسخونة فعادة يومية، وليس قاعدة للنجوم.',more:'الشمس نجم أصفر. أين تقع بين النجوم من حيث الحرارة؟'};

{const r=rnd(77),g=()=>r()+r()+r()-1.5,cols=n=>n.map(hex),o=[],b=[],C=cols(['#c58cff','#ff8ac2','#8fb6ff','#ffd9a0']),K=cols(['#ff7a3c','#ffd24d','#ffffff','#7fb4ff']);
 for(let i=0;i<900;i++)o.push(g()*.85,g()*.85,g()*.5,...V.mul(C[i%4],.75));for(let i=0;i<900;i++){const v=V.norm([g(),g(),g()]),q=.75+r()*.25;b.push(...V.mul(v,q),...K[i%4])}store('neb',o);store('boom',b)}
const LIFE=[['سديم','نجم','عملاق أحمر','قزم أبيض','قزم أسود'],['سديم','نجم كبير','فوق عملاق','فوق مستعر','نجم نيوتروني'],['سديم','نجم كبير','فوق عملاق','فوق مستعر','ثقب أسود']];
const TOLD=[['سحابة غازات وغبار تنكمش بالجاذبية.','ينتج النجم الطاقة ويبقى مستقرًا زمنًا طويلًا.','ينفد وقود المركز فيتمدد النجم ويبرد سطحه.','ينكمش اللب ويبقى صغيرًا ساخنًا.','يبرد القزم ويتوقف عن الإضاءة.'],['سحابة غازات وغبار تنكمش بالجاذبية.','نجم كبير يستهلك وقوده بسرعة.','يتمدد ويصبح فوق عملاق.','انفجار هائل يقذف مادة النجم.','']];
const A9={id:9,title:'ما مصير هذا النجم؟',skill:'الاستنتاج',who:'ثنائي',min:12,line:'لفّي البطاقة فيمر عمر النجم',size:2.7,orig:[0,0,.5],
 intro:'ثلاثة نجوم بكتل مختلفة. استنتجي نهاية كل نجم من بياناته، ثم قدّمي الزمن وشاهدي.',
 reset(){this.s=0;this.u=0},N:['أ: كتلته مثل الشمس','ب: انفجر، وكتلة لبّه ضعف الشمس','ج: انفجر، وكتلة لبّه 5 أضعاف الشمس'],
 set(u){this.u=clamp(u,0,1);const i=Math.min(4,Math.floor(this.u*5)),s=this.s;if($('ag'))$('ag').value=this.u;set('agv',LIFE[s][i]);set('nt',i===4&&s===1?'لبّ أقل من 3 أضعاف كتلة الشمس: ينكمش إلى نجم صغير كثيف جدًا.':i===4&&s===2?'لبّ أكبر من 3 أضعاف كتلة الشمس: لا يفلت منه حتى الضوء.':TOLD[s?1:0][i]);if(this.u>.95)flow.goal(s)},
 turn(d){this.set(this.u+Math.abs(d)*Math.sign(d)*.2)},
 draw(){const p=[0,0,.5];if(stepNow?.k!=='explore'){[[-.85,.2,'#ffd84a'],[0,.27,'#bcd3ff'],[.9,.34,'#7fb4ff']].forEach(([x,r,c],i)=>{star([x,0,.5],r,c);G.shadow(x,0,r);G.label('n'+i,[x,0,.62+r],'النجم '+'أبج'[i])});return}
  const x=this.u*5,i=Math.min(4,Math.floor(x)),f=clamp(x-i,0,1),s=this.s;G.shadow(0,0,.55);
  if(i===0){const k=1.1-.75*f;G.points('neb',p,k,spinB(.2,now*.3),.05,.9);if(f>.5)G.glow(p,.5*f,'#ffd84a',f-.4)}
  if(i===1)star(p,s?.4:.27,s?'#7fb4ff':'#ffd84a');if(i===2)star(p,(s?.4:.27)+(s?.35:.3)*f,V.mix(hex(s?'#7fb4ff':'#ffd84a'),hex('#ff4a2c'),clamp(f*1.6,0,1)));
  if(i===3){if(s){G.points('boom',p,.15+1.05*f,spinB(0,now*.1),.055,1-f*.4);G.glow(p,.9*(1-f)+.12,'#ffffff',1-f*.6)}else{G.points('boom',p,.55+.3*f,ID,.035,.7*(1-f));star(p,.1,'#eef5ff')}}
  if(i===4){if(s===0){G.ball(p,.1,'white',{col:V.mix(hex('#eef5ff'),hex('#3a3f46'),clamp(f*1.5,0,1)),dir:[1,-1,1]})}
   else{G.points('boom',p,1.2,ID,.04,.35);if(s===1){star(p,.06,'#a8f0f0');const d=V.norm([Math.cos(now*4)*.5,Math.sin(now*4)*.5,.8]);for(const k of[-1,1])G.cone(V.add(p,V.mul(d,k*.8)),p,.09,'#a8f0f0',.45)}
    else{G.ball(p,.2,'white',{col:'#000000'});G.glow(p,.36,'#ff9a3c',.55);const T=[[1,0,0],[0,.94,.34],[0,-.34,.94]];G.disk(p,.74,T)}}}
  G.label('n',[0,0,1.3],LIFE[s][i],i===4?'hot':'')},
 steps:[{k:'map',id:'p',pre:'c',q:'توقعي نهاية كل نجم من بياناته.',items:['أ: كتلته مثل الشمس','ب: انفجر، وكتلة لبّه ضعف كتلة الشمس','ج: انفجر، وكتلة لبّه 5 أضعاف كتلة الشمس'],opts:['قزم أبيض ثم أسود','نجم نيوتروني','ثقب أسود']},
  {k:'explore',q:'اختاري نجمًا، ثم لفّي البطاقة أو حركي الشريط ليمر عمره.',goals:['نهاية أ','نهاية ب','نهاية ج'],ui:'<div class="row t"><button id="s0">النجم أ</button><button id="s1">النجم ب</button><button id="s2">النجم ج</button></div>'+slide('ag',0,1,.005,0,'المرحلة')+'<p class="s" id="nt"></p>',init(){const A=A9,b=n=>{A.s=n;press(['s0','s1','s2'],n);A.set(0)};[0,1,2].forEach(n=>$('s'+n).onclick=()=>b(n));$('ag').oninput=e=>A.set(+e.target.value);b(0)}},
  {k:'map',id:'c',ok:[0,1,2],q:'بعد المشاهدة: ما نهاية كل نجم؟',items:['أ: كتلته مثل الشمس','ب: كتلة لبّه ضعف كتلة الشمس','ج: كتلة لبّه 5 أضعاف كتلة الشمس'],opts:['قزم أبيض ثم أسود','نجم نيوتروني','ثقب أسود']},
  {k:'why',q:'ما القاعدة التي تستنتجينها؟',opts:[['الكتلة تحدد النهاية: الحد الفاصل بين النيوتروني والثقب الأسود لبّ كتلته 3 أضعاف الشمس.'],['لون النجم في البداية يحدد نهايته.','النجمان ب وج بدآ باللون نفسه وانتهيا نهايتين مختلفتين.'],['كل نجم ينتهي ثقبًا أسود بعد وقت كافٍ.','النجم أ انتهى قزمًا أسود، وهو نجم بارد وليس ثقبًا أسود.']]}],
 fb:['استنتجتِ النهايات وصغتِ قاعدة عامة.','قارني كتلة اللب بالحد: 3 أضعاف كتلة الشمس.'],near:()=>'قارني كتلة اللب بالحد: 3 أضعاف كتلة الشمس.',hint:'ابدئي بالنجم الشبيه بالشمس، ثم قارني لبّ ب ولبّ ج بالعدد 3.',
 model:'أ: عملاق أحمر، ثم قزم أبيض، ثم قزم أسود. ب: نجم نيوتروني، لأن كتلة لبّه أقل من 3 أضعاف الشمس. ج: ثقب أسود، لأنها أكبر من 3 أضعاف. وكلما زادت الكتلة قصرت حياة النجم.',more:'ما نهاية نجم انفجر وبقي منه لبّ كتلته 4 أضعاف كتلة الشمس؟ (ثقب أسود).'};

{const r=rnd(31),g=()=>(r()+r()+r()+r()-2),blue=['#ffffff','#bcd3ff','#8fb6ff'].map(hex),gold=['#fff3d0','#ffe0a0','#ffc978'].map(hex),mk=(id,fn,n)=>{const o=[];for(let i=0;i<n;i++)o.push(...fn(i));store(id,o)};
 const arm=(bar)=>i=>{if(i%4===0){if(bar)return[(r()-.5)*2*bar,g()*.05,g()*.05,...gold[i%3]];return[g()*.13,g()*.13,g()*.09,...gold[i%3]]}const t=r(),a=(i%2)*Math.PI+t*(bar?3.4:5),R=(bar||.12)+t*(1-(bar||.12));return[R*Math.cos(a)+g()*.06,R*Math.sin(a)+g()*.06,g()*.03,...V.mul(blue[i%3],.9)]};
 mk('g0',arm(0),2600);mk('g1',i=>{const v=V.norm([g(),g(),g()]),R=Math.pow(r(),1.7);return[v[0]*R*.85,v[1]*R*.6,v[2]*R*.55,...gold[i%3]]},2400);
 mk('g2',i=>{const k=[[.3,.1,0,.3],[-.35,.25,.1,.22],[.05,-.4,-.05,.26],[-.1,.05,.12,.4]][i%4];return[k[0]+g()*k[3],k[1]+g()*k[3]*.8,k[2]+g()*k[3]*.6,...(i%7===0?hex('#ff9ec4'):blue[i%3])]},1900);mk('g3',arm(.42),2600)}
const A10={id:10,title:'مصنّفة المجرات',skill:'التحليل',who:'ثنائي',min:10,line:'دوري حول المجرة وانظري من كل جهة',size:2.7,orig:[0,0,.45],
 intro:'وصلت أربع مجرات مجهولة. افحصي كل واحدة من الأعلى ومن الجانب، ثم صنفيها بحسب شكلها.',
 reset(){this.n=0;this.see=[[0,0],[0,0],[0,0],[0,0]]},
 leave(){VW.to=null;pitch=.3;yaw=0},
 tick(dt){vwt(dt);if(stepNow?.k!=='explore'||!pose)return;const a=viewAngle(),s=this.see[this.n];if(a>56)s[0]=1;if(a<41)s[1]=1;if(s[0]&&s[1])flow.goal(this.n);const k=`${s}|${Math.round(a)}`;if(k!==this.key){this.key=k;win('زاوية نظرك',`${ar(Math.round(a))}°`);set('nt',`من الأعلى ${s[0]?'✓':'…'}   من الجانب ${s[1]?'✓':'…'}`)}},
 draw(){if(stepNow?.k==='map'||stepNow?.k==='result'||!stepNow){[[-.65,.6],[.65,.6],[-.65,-.6],[.65,-.6]].forEach(([x,y],i)=>{G.points('g'+i,[x,y,.4],.5,spinB(0,now*.15),.022);G.label('g'+i,[x,y,.75],'المجرة '+ar(i+1))});return}G.shadow(0,0,1);G.points('g'+this.n,[0,0,.45],1.05,spinB(0,now*.15),.034)},
 steps:[{k:'explore',q:'انظري إلى كل مجرة من الأعلى، ثم من الجانب.',goals:['المجرة 1','المجرة 2','المجرة 3','المجرة 4'].map(ar),ui:`<div class="row t">${[0,1,2,3].map(i=>`<button id="g${i}">${ar(i+1)}</button>`).join('')}</div>${VWB}<p class="s" id="nt"></p>`,how:'اسألي: هل لها أذرع؟ هل مركزها متطاول؟ هل شكلها منتظم؟ ومع الكاميرا، ارفعي الجوال فوق البطاقة، ثم أنزليه إلى جانبها.',init(){vwb([.3,0],[1.25,0]);const A=A10,b=n=>{A.n=n;A.key='';press(['g0','g1','g2','g3'],n)};[0,1,2,3].forEach(n=>$('g'+n).onclick=()=>b(n));b(0)}},
  {k:'map',id:'c',ok:[1,0,3,2],q:'صنّفي المجرات الأربع.',items:['المجرة 1','المجرة 2','المجرة 3','المجرة 4'].map(ar),opts:['إهليلجية','حلزونية','حلزونية أسطوانية','غير منتظمة']},
  {k:'why',q:'ما الخاصية التي تفرّق بين الحلزونية والحلزونية أسطوانية المركز؟',opts:[['شكل المركز: في الأسطوانية تخرج الأذرع من طرفي مركز متطاول.'],['وجود الأذرع.','للنوعين أذرع. انظري إلى المركز.'],['لون النجوم.','التصنيف هنا بحسب الشكل، وليس اللون.']]}],
 fb:['حللتِ الخصائص أولًا ثم صنفتِ.','ما الخاصية التي اعتمدتِ عليها؟'],near:()=>'ابدئي بسؤال واحد لكل مجرة: هل ترين أذرعًا تخرج من المركز؟',hint:'افحصي كل مجرة من الأعلى: هل ترين أذرعًا؟ ومن أين تخرج؟',
 model:'المجرة 1 حلزونية: أذرع وقرص منبسط. المجرة 2 إهليلجية: بيضية بلا أذرع. المجرة 3 غير منتظمة: بلا شكل محدد. المجرة 4 حلزونية أسطوانية المركز: الأذرع تخرج من طرفي مركز متطاول.',more:'مجرتنا درب التبانة حلزونية. لماذا نراها من الأرض شريطًا وليس قرصًا؟ (لأننا بداخلها وننظر إليها من الجانب).'};

const A11={id:11,title:'رسالة من الماضي',skill:'الشرح والتبرير',who:'فردي ثم نقاش',min:12,line:'أرسلي ضوءًا وأطفئي نجمًا',size:3.4,orig:[0,0,.42],yaw:-.12,
 intro:'التقطنا موجة راديو من كوكب يدور حول نجم بعيد. كم سنة سافرت؟ ولماذا قد نرى نجمًا لم يعد موجودًا؟',
 reset(){this.ly=2;this.m=null;this.y=0;this.tot=0;this.off=0;this.dark=0},sx(){return 1.15-(.95+this.ly*.145)},
 len(v){this.ly=v;this.m=null;this.tot=0;this.off=this.dark=0;set('lyv',v===1?'سنة ضوئية':v===2?'سنتان ضوئيتان':ar(v)+(v<11?' سنوات ضوئية':' سنة ضوئية'));if(v===4)flow.goal(0);this.say('')},
 say(t){set('nt',t||'اضبطي البعد، ثم أرسلي الرسالة.');const lit=!this.dark;win('ما نراه من الأرض',lit?(this.off?'ما زال يلمع':'نجم يلمع'):'اختفى الآن',(x,S)=>{x.fillStyle='#05070f';x.fillRect(0,0,S,S);if(lit){const g=x.createRadialGradient(S/2,S/2,2,S/2,S/2,60);g.addColorStop(0,'#fff');g.addColorStop(.2,'#ffe28a');g.addColorStop(1,'#ffe28a00');x.fillStyle=g;x.fillRect(0,0,S,S)}})},
 send(k){if(this.m)return;if(k==='off'){if(this.off){this.off=this.dark=0;this.say('عاد النجم. جرّبي مرة أخرى.');return}this.off=1}if(k==='go'){this.tot=0}if(k==='back'&&!this.tot){set('nt','استقبلي الرسالة أولًا، ثم أرسلي الرد.');return}this.m=k;this.y=0;this.say(k==='off'?'انطفأ النجم. راقبي نافذة الأرض.':'الموجة في الطريق بسرعة الضوء.')},
 tick(dt){if(!this.m)return;this.y=Math.min(this.ly,this.y+dt*1.25);if(this.y>=this.ly){const k=this.m,n=v=>v===1?'سنة واحدة':v===2?'سنتين':ar(v)+(v<11?' سنوات':' سنة');this.m=null;if(k==='go'){this.tot=this.ly;this.say(`وصلت الرسالة بعد ${n(this.ly)}.`);if(this.ly===4)flow.goal(1)}else if(k==='back'){this.tot=0;this.say(`وصل الرد. مجموع الذهاب والعودة: ${n(this.ly*2)}.`);if(this.ly===4)flow.goal(2)}else{this.dark=1;this.say(`وصل آخر ضوء بعد ${n(this.ly)} من انطفاء النجم.`);flow.goal(3)}}},
 draw(){const z=.42,x=this.sx(),S=[x,0,z],E=[1.15,0,z],L=1.15-x;G.shadow(x,0,.26);G.shadow(1.15,0,.3);if(this.off)G.ball(S,.17,'white',{col:'#3a3f46',dir:[1,-1,1]});else star(S,.17,'#ffd84a');const p=V.add(S,pol(.32,now*1.2,0));G.ball(p,.05,'neptune',{B:ID,sun:S});G.ball(E,.24,'earth',{B:spinB(.41,now*.3),dir:[-1,-.3,.4]});
  const a=x+.2,b=1.15-.26;G.tube([a,0,z],[b,0,z],.006,'#ffffff',{a:.6,flat:1});for(let i=1;i<this.ly;i++){const q=a+(b-a)*i/this.ly;G.tube([q,0,z-.05],[q,0,z+.05],.008,'#ff5c29')}
  if(this.m){const f=this.y/this.ly,q=this.m==='back'?b-(b-a)*f:a+(b-a)*f,c=this.m==='go'?'#ffc93d':this.m==='back'?'#57d39b':'#ffffff';G.ball([q,0,z],.04,'white',{col:c});G.glow([q,0,z],.16,c,.8);G.label('y',[q,0,z+.16],`${ar(this.y.toFixed(1))} سنة`,'hot')}
  G.label('s',V.add(S,[0,0,.4]),this.off?'نجم انطفأ':'النجم');G.label('e',V.add(E,[0,0,.36]),'الأرض')},
 steps:[{k:'one',id:'p',q:'هل يمكن أن نرى نجمًا لم يعد موجودًا؟',opts:['نعم، ممكن','لا، غير ممكن']},
  {k:'explore',q:'اضبطي البعد على 4 سنوات ضوئية، ثم جرّبي.'.replace('4',ar(4)),goals:['البعد '+ar(4),'وصلت الرسالة','وصل الرد','أطفئي النجم'],ui:slide('ly',1,10,1,2,'بُعد النجم')+'<div class="row t"><button id="m1">أرسلي الرسالة</button><button id="m2">أرسلي الرد</button><button id="m3">أطفئي النجم</button></div><p class="s" id="nt" role="status"></p>',init(){const A=A11;A.reset();$('ly').oninput=e=>A.len(+e.target.value);$('m1').onclick=()=>A.send('go');$('m2').onclick=()=>A.send('back');$('m3').onclick=()=>A.send('off');A.len(2)}},
  {k:'map',id:'c',ok:[1,2],q:'النجم يبعد 4 سنوات ضوئية. كم سنة تحتاج الرسالة؟'.replace('4',ar(4)),items:['حتى تصل إلينا','حتى يصلهم ردنا أيضًا'],opts:[2,4,8,16].map(n=>ar(n))},
  {k:'why',q:'لماذا قد نرى نجمًا لم يعد موجودًا؟',opts:[['لأن ضوءه انطلق قبل أن ينطفئ، وما زال في الطريق إلينا.'],['لأن النجم يترك مكانه صورة دائمة في السماء.','النجم اختفى من نافذة الأرض عندما وصل آخر ضوء.'],['لأن المناظير تحفظ صور النجوم القديمة.','رأينا النجم مباشرة في النافذة بلا صور محفوظة. فكري في زمن السفر.']]},
  {k:'write',q:'اشرحي الفكرة لأختك الصغيرة بمثال من عندك.'}],
 fb:['الحساب صحيح والتبرير مبني على سرعة الضوء.','كم سنة يحتاج الضوء ليقطع سنة ضوئية واحدة؟'],near:()=>'كم سنة يحتاج الضوء ليقطع سنة ضوئية واحدة؟ ابدئي من هنا.',hint:'أرسلي الرسالة ثم الرد، وعدّي العلامات البرتقالية على الطريق.',
 model:'تصل الرسالة بعد 4 سنوات، ويصلهم الرد بعد 4 سنوات أخرى، فالمجموع 8 سنوات، لأن موجات الراديو تسير بسرعة الضوء. وقد نرى نجمًا اختفى لأن ضوءه انطلق قبل اختفائه وما زال في الطريق.',more:'إذا نظر أحد من نجم يبعد 12 سنة ضوئية إلى الأرض الآن، فكم كان عمرك في الصورة التي يراها؟'};

{const r=rnd(9),o=[],c=['#e0a070','#c98050','#f0c090'].map(hex);for(let i=0;i<700;i++)o.push((r()-.5)*2.4,(r()-.5)*2.4,r()*.7,...c[i%3]);store('dust',o)}
const PL=[['المريخ','#b8522c','#8f3c1e','صلب، بارد جدًا، غلافه رقيق، وعند قطبيه جليد.'],['الزهرة','#d39a4a','#a5692a','صلب، حرارته 472 درجة، وغلافه كثيف خانق.'],['عطارد','#94897c','#6f655a','صلب، بلا غلاف يحمي، شديد الحرارة نهارًا والبرودة ليلًا.'],['المشتري','#d9a679','#a8683f','عملاق غازي، ليس له سطح صلب.']];
const MO=[['هواء','لا يوجد هواء صالح للتنفس.'],['ماء','لا يوجد مصدر ماء سائل.'],['غذاء','لا يوجد طعام يكفي الفريق.'],['طاقة','توقفت الأجهزة: لا توجد طاقة.'],['سكن','لا يوجد مكان دافئ للنوم.'],['حماية','وصلت الأشعة والعواصف إلى الفريق.']];
const A12={id:12,title:'المستعمرة الفضائية',skill:'إصدار الأحكام',who:'مشروع جماعي',min:40,line:'ابني مستعمرتك ثم اختبريها بعاصفة',size:2.7,orig:[0,0,.2],pitch:.95,ground:.02,
 intro:'أنتن فريق المهمة. افحصن أربعة كواكب، وابنين مستعمرة بخمس وحدات فقط، ثم دافعن عن قراركن.',
 reset(){this.p=0;this.u={};this.sel=-1;this.storm=0;this.vis={};this.sink=0},
 pick(n){this.p=n;this.sink=0;this.vis[n]=1;press(['p0','p1','p2','p3'],n);set('nt',ar(PL[n][3]));if(Object.keys(this.vis).length===4)flow.goal(0)},
 paint(){MO.forEach((m,i)=>{const b=$('u'+i);if(!b)return;b.classList.toggle('on',!!this.u[i]||this.sel===i);b.textContent=m[0]+(this.u[i]?' ✓':'')});set('left','الوحدات: '+ar(Object.keys(this.u).length)+' من '+ar(5));if(Object.keys(this.u).length===5)flow.goal(1)},
 choose(i){if(this.u[i]){delete this.u[i];this.sel=-1}else if(Object.keys(this.u).length>=5){set('msg','وصلتِ إلى خمس وحدات. احذفي وحدة أولًا.');return}else{this.sel=i;set('msg','المسي المكان على السطح، أو صوّبي منتصف الشاشة واضغطي «ضعيها هنا».')}this.paint()},
 tap(x,y){if(this.sel<0)return;const r=Math.hypot(x,y);if(r>.95){x*=.95/r;y*=.95/r}for(let k=0;k<20;k++)for(const q of Object.values(this.u)){const d=Math.hypot(x-q[0],y-q[1]);if(d<.3){const a=d?Math.atan2(y-q[1],x-q[0]):k;x=q[0]+.31*Math.cos(a+.15);y=q[1]+.31*Math.sin(a+.15)}}this.u[this.sel]=[x,y,0];this.sel=-1;set('msg','تم التركيب.');this.paint()},
 test(){const n=Object.keys(this.u).length;if(n<5){set('msg','ركّبي خمس وحدات قبل الاختبار.');return}this.storm=3.2;const i=MO.findIndex((_,k)=>!this.u[k]);set('msg',this.p===3?'غاصت المستعمرة في الغاز: لا يوجد سطح صلب!':'العاصفة كشفت الخطر: '+MO[i][1]+' كيف ستعالجينه؟');flow.goal(2)},
 tick(dt){if(this.storm>0)this.storm-=dt;this.sink=this.p===3?Math.min(1,this.sink+dt*.25):0;for(const q of Object.values(this.u))q[2]=Math.min(1,q[2]+dt*2.5)},
 draw(){const P=PL[this.p],J=this.p===3;G.disc([0,0,.006],1.15,P[1],J?.75:1);G.ring([0,0,.01],1.15,.03,P[2]);if(J)for(let i=0;i<5;i++)G.ring([0,0,.02+.04*i],.25+.2*i,.12,i%2?'#efdcc2':'#b77a52',{a:.55});else{const r=rnd(40+this.p);for(let i=0;i<13;i++){const a=r()*7,q=.5+r()*.6;G.rock([q*Math.cos(a),q*Math.sin(a),0],[.06+r()*.09,.06+r()*.08,.03+r()*.07],P[2])}if(this.p===0)G.blob([-.75,.65,0],[.24,.16,.05],'#ffffff',1)}
  for(const[k,q]of Object.entries(this.u)){const s=q[2],[x,y]=q,z=J?-.45*this.sink*s:0,i=+k,g=.02+z;
   if(i===0){G.tube([x,y,g],[x,y,g+.26*s],.08,'#e8edf0');G.dome([x,y,g+.26*s],.08,'#57b7d3',1);G.tube([x,y,g+.1],[x,y,g+.16],.083,'#1f6fb8')}
   if(i===1){G.tube([x,y,g],[x,y,g+.1*s],.13,'#5c7f95');G.blob([x,y,g+.1*s],[.12,.12,.05],'#4fb3e8',1)}
   if(i===2){G.disc([x,y,g+.005],.17,'#5a3b22');for(const[a,b]of[[-.07,0],[.07,.03],[0,-.08],[0,.09]]){G.tube([x+a,y+b,g],[x+a,y+b,g+.1*s],.008,'#2e7d43');G.blob([x+a,y+b,g+.11*s],[.035,.035,.03],'#4fae5c',1)}G.dome([x,y,g],.18*s+.001,'#cdeee0',.45)}
   if(i===3){const c=Math.cos(.6),t=Math.sin(.6);G.tube([x,y,g],[x,y,g+.14*s],.014,'#8c959c');G.box([x,y,g+.17*s],[.15,.1,.006],'#2a4fae',{B:[[1,0,0],[0,c,t],[0,-t,c]]})}
   if(i===4){G.dome([x,y,g],.17*s+.001,'#f4f0e6');G.box([x,y-.15*s,g+.04],[.035,.04,.045*s],'#d8431f')}
   if(i===5){G.dome([0,0,g],1.05*s+.001,'#9fd6ff',.3,.75)}
   if(i!==5)G.label('m'+i,[x,y,g+.34],MO[i][0])}
  if(this.storm>0){const a=Math.min(1,this.storm);G.points('dust',[Math.sin(now*3)*.1,0,.02],1,spinB(0,now*2.2),.07,a*.85)}
  if(this.sel>=0&&mode==='ar'&&anchored){const c=center();if(c&&Math.hypot(...c)<1.2)G.ring([c[0],c[1],.03],.13,.03,'#ff5c29')}},
 steps:[{k:'explore',q:'افحصن الكواكب، ثم ابنين المستعمرة واختبرنها.',goals:['فحص الكواكب الأربعة','تركيب خمس وحدات','اختبار العاصفة'],ui:`<div class="row t">${PL.map((p,i)=>`<button id="p${i}">${p[0]}</button>`).join('')}</div><p class="s" id="nt"></p><div class="row t">${MO.map((m,i)=>`<button id="u${i}">${m[0]}</button>`).join('')}</div><p class="s" style="margin-top:6px"><b id="left"></b> <span id="msg" role="status"></span></p><div class="row t" style="margin-bottom:8px"><button id="put">ضعيها هنا</button><button id="tst">أطلقي العاصفة</button></div>`,
   init(){const A=A12;PL.forEach((_,i)=>$('p'+i).onclick=()=>A.pick(i));MO.forEach((_,i)=>$('u'+i).onclick=()=>A.choose(i));$('put').onclick=()=>{if(A.sel<0){set('msg','اختاري وحدة أولًا.');return}const c=pose&&center();A.tap(...(c||[0,0]))};$('tst').onclick=()=>A.test();A.pick(A.p);A.paint()}},
  {k:'one',id:'c',ok:0,q:'ما قرار الفريق؟ أين ستُبنى المستعمرة؟',opts:PL.map(p=>p[0])},
  {k:'why',q:'أي سبب يصلح دليلًا قويًا لاختيار الكوكب؟',opts:[['سطحه صلب يسمح بالبناء، وفيه مورد نحتاج إليه مثل جليد الماء.'],['هو الأقرب إلى الشمس، فالطاقة كثيرة.','القرب الشديد يرفع الحرارة إلى أكثر من 400 درجة نهارًا.'],['هو الأكبر، فالمساحة واسعة.','أكبر الكواكب غازي، ولا يوجد سطح نبني عليه.']]},
  {k:'write',q:'اكتبن دفاعكن: سببان لاختيار الكوكب، وخطر واحد وكيف ستعالجنه.',ph:'اخترنا ... لأن ... والخطر هو ... وسنعالجه بـ ...'}],
 fb:['قرار مدعوم بأدلة، وعرفتِ خطرًا حقيقيًا يجب علاجه.','أي كوكب ليس له سطح صلب؟ ابدئي بالاستبعاد.'],
 near:a=>a.c===3?'المشتري غازي، وغاصت فيه الوحدات. ابدئي باستبعاده.':a.c===1?'حرارة الزهرة 472 درجة وغلافها خانق. قد يقبل اختيارها فقط إذا قدمتِ حلًا مقنعًا لهذين الخطرين. قارنيها بالمريخ.':'عطارد بلا غلاف يحميه وحرارته شديدة التغير. قد يقبل اختياره فقط إذا قدمتِ حلًا مقنعًا. قارنيه بالمريخ.',hint:'ابدأن بالاستبعاد: أي كوكب ليس له سطح صلب؟ ثم أيها فيه مورد ماء؟',
 model:'المريخ هو الأنسب غالبًا: سطحه صلب، وعند قطبيه جليد، وله فصول. ويلزم توفير الهواء والدفء والحماية. يقبل اختيار الزهرة أو عطارد إذا عالج الفريق المخاطر بأدلة، ولا يصلح المشتري لأنه بلا سطح صلب. والمعلمة هي من تقيّم الدفاع.',more:'سُمح لكن بخمس وحدات فقط. ما الوحدة التي استغنيتن عنها؟ وهل تدافعن عن هذا القرار الآن؟'};

const ACTS=[A1,A2,A3,A4,A5,A6,A7,A8,A9,A10,A11,A12];

/* ---------- مشهد الافتتاح: منصة الإطلاق ---------- */
{const r=rnd(63),g=()=>r()+r()+r()-1.5,o=[],q=[];for(let i=0;i<420;i++){const a=r()*TAU,d=Math.sqrt(r());o.push(d*Math.cos(a),d*Math.sin(a),r()*.35,...hex(['#ffffff','#e4e2dc','#cfcac0'][i%3]))}store('smoke',o);
 for(let i=0;i<260;i++){const v=V.norm([g(),g(),g()]);q.push(...V.mul(v,.9+r()*.4),...hex(['#ffffff','#cfe2ff','#ffeec2'][i%3]))}store('sky',q)}
let audio=null;
const rumble=()=>{if(!snd.on)return;try{audio=audio||new (window.AudioContext||window.webkitAudioContext)();audio.resume?.();const n=audio.sampleRate*6,b=audio.createBuffer(1,n,audio.sampleRate),d=b.getChannelData(0);let l=0;for(let i=0;i<n;i++){l=l*.985+(Math.random()*2-1)*.06;d[i]=l}const s=audio.createBufferSource(),g=audio.createGain(),t=audio.currentTime;s.buffer=b;g.gain.setValueAtTime(.01,t);g.gain.linearRampToValueAtTime(.3,t+.5);g.gain.linearRampToValueAtTime(.9,t+2.4);g.gain.linearRampToValueAtTime(.001,t+5.6);s.connect(g).connect(audio.destination);s.start();navigator.vibrate?.([120,60,300])}catch{}};
let utt=null,uttT=0;
const hush=()=>{clearTimeout(uttT);try{if(speechSynthesis.speaking||speechSynthesis.pending)speechSynthesis.cancel()}catch{}};
/* نفضّل صوتًا نسائيًا سعوديًا إن وُجد في الجهاز */
const arVoice=()=>{try{const r=v=>(/zariyah|laila|layla|salma|hoda|mariam|amina|fatima|(^|\W)female/i.test(v.name)?4:/majed|maged|tarik|naayf|hamed|shakir|(^|\W)male/i.test(v.name)?0:2)+(/^ar[-_]SA/i.test(v.lang)?1:0);return speechSynthesis.getVoices().filter(v=>/^ar/i.test(v.lang)).sort((a,b)=>r(b)-r(a))[0]}catch{}};
const speak=(t,pitch=1,rate=.92)=>{/* بعض المتصفحات تُسقط الكلام إذا جاء فور الإلغاء، لذلك ننتظر لحظة */
 let busy=false;try{busy=speechSynthesis.speaking||speechSynthesis.pending}catch{}hush();const u=utt=new SpeechSynthesisUtterance(t);u.lang='ar-SA';u.voice=arVoice()||null;u.rate=rate;u.pitch=pitch;const go=()=>{try{speechSynthesis.resume();speechSynthesis.speak(u)}catch{}};if(busy)uttT=setTimeout(go,90);else go();return u};
const HERO=[['الأمير سلطان بن سلمان','17 يونيو 1985','أول رائد فضاء عربي ومسلم. انطلق على متن المكوك ديسكفري ضمن طاقم من 7 رواد، وشارك في مهمة إطلاق القمر الصناعي عربسات. استمرت رحلته 7 أيام تقريبًا.','قمر عربسات'],
 ['ريانة برناوي','21 مايو 2023','أول رائدة فضاء سعودية، وباحثة في السرطان والخلايا الجذعية. سافرت إلى محطة الفضاء الدولية، وشاركت هناك في تجارب علمية في الجاذبية الصغرى.','خلية المختبر'],
 ['علي القرني','21 مايو 2023','طيار مقاتل في القوات الجوية السعودية. سافر مع ريانة في المهمة نفسها، وتحدث من المحطة مع طلاب في المملكة، وشارك في تجربة الطائرات الورقية في الفضاء.','طائرة ورقية']];
const A0={id:0,title:'منصة الإطلاق',meta:`تمهيد الفصل، ${ar(8)} دقائق.`,size:2.7,orig:[0,0,.42],pitch:1.02,yaw:-.25,line:'قصص رواد الفضاء السعوديين، ثم الإقلاع',
 intro:'سبقكِ رواد سعوديون إلى الفضاء، واليوم أنتِ قائدة المهمة. التقطي قصصهم، واكتبي سؤالك العلمي، ثم أطلقي الصاروخ.',
 reset(){this.seen={};this.on=-1;this.fuel=0;this.hold=0;this.cd=0;this.t=-1;this.sp=0;hush()},
 P:[[-.86,.1,.6],[.86,.1,.58],[-.3,-.86,.42]],
 targets(){return stepNow?.lift?[]:this.P.map((p,i)=>({id:i,p,r:.17}))},
 scan(i){this.seen[i]=1;this.on=i;hush();const h=HERO[i],e=$('st');if(e){e.innerHTML=`<figure><img src="${i?'photo-2023':'photo-1985'}.jpg" width="128" height="134" alt="${i?'علي القرني وريانة برناوي':'الأمير سلطان بن سلمان'}"><figcaption>${i?'علي القرني وريانة برناوي':'الأمير سلطان بن سلمان'}</figcaption></figure><b>${h[0]}</b><br><span class="s">${h[1]}</span><br>${h[2]}`;const b=$('say');b.hidden=!arVoice();b.onclick=()=>speak(h[0]+'. '+h[2])}flow.goal(i)},
 leave(){hush()},
 launch(){if(this.cd||this.t>=0)return;this.cd=3.6;$('fu').disabled=true},
 tick(dt){if(!stepNow?.lift&&stepNow?.k!=='end')return;
  if(this.hold&&!this.cd&&this.t<0){this.fuel=Math.min(1,this.fuel+dt/2);if(this.fuel>=1){this.hold=0;flow.goal(0);this.launch()}}
  if(this.cd>0){this.cd-=dt;const n=Math.ceil(this.cd-.6);set('fu',n>0?ar(n):'انطلاق!');if(this.cd<=0){this.cd=0;this.t=0;rumble();set('msg','ارفعي الجوال وتابعي الصاروخ!')}}
  else if(this.t<0&&$('fu')){$('fu').style.setProperty('--f',this.fuel*100+'%');set('msg',this.fuel>0?`الوقود ${ar(Math.round(this.fuel*100))}٪`:'اضغطي على الزر واستمري حتى يمتلئ الوقود.')}
  if(this.t>=0&&this.t<5){this.t+=dt;if(this.t>=5){flow.goal(1);flow.next()}}
  if(this.t>=5)this.sp=Math.min(1,this.sp+dt*.9)},
 rocket(p,d,s,fire){const b=basis(d),at=(x,y,z)=>V.add(p,V.add(V.add(V.mul(b[0],x*s),V.mul(b[1],y*s)),V.mul(b[2],z*s)));
  G.tube(at(0,0,0),at(0,0,.52),.115*s,'#f4f0e6');G.tube(at(0,0,.09),at(0,0,.15),.118*s,'#1d6b4f');G.cone(at(0,0,.52),at(0,0,.76),.115*s,'#d8431f');G.ball(at(0,-.108,.4),.04*s,'white',{col:'#2b8fd6'});G.ball(at(.108,0,.4),.034*s,'white',{col:'#2b8fd6'});
  for(let i=0;i<4;i++){const a=i*TAU/4+.78,u=[Math.cos(a),Math.sin(a),0],w=V.add(V.mul(b[0],u[0]),V.mul(b[1],u[1])),v=V.cross(b[2],w);G.box(at(u[0]*.15,u[1]*.15,.07),[.055*s,.01*s,.085*s],'#d8431f',{B:[w,v,b[2]]})}
  G.tube(at(0,0,-.05),at(0,0,0),.07*s,'#5c646b');if(fire){const f=.85+.15*Math.sin(now*50);G.cone(at(0,0,-.04),at(0,0,-.04-.62*f*fire),.1*s,'#ff8a1f',.75);G.cone(at(0,0,-.04),at(0,0,-.04-.36*f*fire),.06*s,'#fff2b0',.9);G.glow(at(0,0,-.16),.34*s,'#ffb52e',.8*fire)}},
 draw(){if(this.sp>0){const k=this.sp,z=.62,a=now*.7+(calm?1:0),c=[0,0,z];G.shadow(0,0,.6);G.points('sky',c,1.15,spinB(0,now*.05),.03,k);G.ball(c,.46*k+.001,'earth',{B:spinB(.41,now*.25),dir:[.7,-.6,.35]});const q=t=>V.add(c,[.86*Math.cos(t),.86*Math.sin(t),.24*Math.cos(t)]),v=V.sub(q(a+.02),q(a));for(let i=1;i<14;i++)G.ball(q(a-.16-i*.09),.014*(1-i/15),'white',{col:'#ffc93d'});this.rocket(q(a),v,.34,.5);return}
  const t=Math.max(0,this.t),h=this.t<0?0:.115*t*t,sh=this.t>=0&&t<1.2?.008*Math.sin(now*70):0;G.shadow(0,0,.8);
  G.tube([0,0,0],[0,0,.05],.52,'#8b918c');G.disc([0,0,.051],.52,'#aab0ab');G.ring([0,0,.055],.4,.03,'#d8431f',{dash:26});G.tube([0,0,.05],[0,0,.1],.15,'#5c646b');
  for(const[x,y]of[[.2,.2],[.34,.2],[.2,.34],[.34,.34]])G.tube([x,y,.05],[x,y,.98],.012,'#c0452b');for(let i=0;i<7;i++){const z=.12+i*.14;G.tube([.2,.2,z],[.34,.34,z],.008,'#c0452b');G.tube([.34,.2,z],[.2,.34,z],.008,'#c0452b');G.tube([.2,.2,z],[.34,.2,z+.13],.007,'#c0452b')}
  if(t<.4){G.tube([.2,.2,.62],[.09,.07,.62],.014,'#e8edf0');G.tube([.2,.2,.36],[.09,.07,.36],.014,'#e8edf0')}
  const fire=this.t>=0?1:this.cd>0&&this.cd<1?1-this.cd:0;this.rocket([sh,0,.13+h],[0,0,1],1,fire);
  if(fire){const s=this.t<0?.3:Math.min(1.25,.35+t*.4);G.points('smoke',[0,0,.04],s,spinB(0,now*.4),.2,clamp(1-(t-2.4)/2.2,0,.7))}
  if(stepNow?.lift||stepNow?.k==='end')return;
  this.P.forEach((p,i)=>{const c=V.add(p,[0,0,.03*Math.sin(now*1.6+i*2)]),on=this.seen[i];G.shadow(p[0],p[1],.16);G.tube([p[0],p[1],0],V.add(c,[0,0,-.17]),.004,'#8b9a9c',{a:.7,flat:1});
   if(i===0){const b=globe([0,0,1],[Math.cos(now*.5),Math.sin(now*.5),0],0);G.box(c,[.06,.06,.08],'#d9b24a',{B:b});for(const s of[-1,1])G.box(V.add(c,V.mul(b[1],s*.17)),[.004,.09,.055],'#2f5fc4',{B:b});G.dome(V.add(c,[0,0,.08]),.045,'#e8edf0',1,.6)}
   if(i===1){G.ball(V.add(c,[.02,-.01,0]),.055,'white',{col:'#7a3f8f'});for(let k=0;k<6;k++)G.ball(V.add(c,pol(.095,k*1.05+now*.3,.05*Math.sin(k*2.3))),.018,'white',{col:k%2?'#57d39b':'#ff8ac2'});G.blob(c,[.15,.15,.14],'#ffc4dc',.6)}
   if(i===2){const w=.35*Math.sin(now*1.2),B=[V.norm([.707,w*.4,.707]),V.norm(V.cross([-.707,0,.707],[.707,w*.4,.707])),[-.707,0,.707]];G.box(c,[.105,.004,.105],'#1d6b4f',{B:[[.707,0,.707],[0,1,0],[-.707,0,.707]]});G.tube(V.add(c,[0,-.008,.145]),V.add(c,[0,-.008,-.145]),.005,'#ffffff');G.tube(V.add(c,[-.145,-.008,0]),V.add(c,[.145,-.008,0]),.005,'#ffffff');for(let k=1;k<6;k++)G.ball(V.add(c,[.035*Math.sin(now*3+k),0,-.15-.045*k]),.013,'white',{col:'#d8431f'})}
   G.label('h'+i,V.add(c,[0,0,.24]),on?HERO[i][0]:HERO[i][3],on?'ok':'')})},
 steps:[{k:'explore',q:'صوّبي الدائرة نحو كل رمز، أو المسيه، لتعرفي قصته.',goals:['قمر عربسات','خلية المختبر','طائرة ورقية'],ui:'<div class="box" id="st" role="status">ثلاثة رموز حول الصاروخ، ولكل رمز بطل أو بطلة.</div><button id="say" hidden style="margin-bottom:8px">استمعي إلى القصة</button>',how:'الصور من كتاب العلوم، وزارة التعليم، ص 40. وتفاصيل القصص إثراء من خارج الكتاب.'},
  {k:'write',key:'space-q',q:'لو كنتِ رائدة الفضاء السعودية القادمة، ما السؤال العلمي الذي ستأخذينه معك؟',ph:'مثال: كيف تنمو النباتات بلا جاذبية؟'},
  {k:'explore',lift:1,q:'أنتِ قائدة المهمة. املئي الوقود وأطلقي الصاروخ.',goals:['الوقود','الإقلاع'],ui:'<button id="fu" class="go fuel">اضغطي مطولًا للوقود</button><p class="s" id="msg" role="status"></p>',init(){const A=A0,b=$('fu');A.reset();$('ok').hidden=true;b.onpointerdown=e=>{e.preventDefault();A.hold=1};for(const n of['onpointerup','onpointercancel','onpointerleave'])b[n]=()=>{A.hold=0};b.oncontextmenu=e=>e.preventDefault();b.onclick=e=>{if(e.detail===0&&!A.cd&&A.t<0){A.fuel=1;flow.goal(0);A.launch()}}}},
  {k:'end'}]};

/* ---------- بوابتا الرأي وكوكبة المعرفة: الاختبار القبلي والبعدي (عبارات الكتاب، ص 43) ---------- */
/* النص، هل العبارة صحيحة، السبب، نشاط المراجعة أو صفحة الكتاب، [الخطأ، البدائل وأولها الصحيح] */
const SAY=[
 ['ينتج تعاقب الليل والنهار عن دوران الأرض حول الشمس.',0,'دوران الأرض حول محورها كل 24 ساعة هو سبب الليل والنهار. أما دورانها حول الشمس فيستغرق سنة.',1,44,['حول الشمس',['حول محورها','حول القمر']]],
 ['وجه القمر الذي يواجه الأرض هو نفسه دائمًا.',1,'يدور القمر حول نفسه وحول الأرض في المدة نفسها، فنرى وجهًا واحدًا.',2,46],
 ['يحدث خسوف القمر عندما يقع القمر بين الأرض والشمس.',0,'في الخسوف تقع الأرض في الوسط فيسقط ظلها على القمر. أما القمر في الوسط فيسبب كسوف الشمس.',3,48,['يقع القمر بين الأرض والشمس',['تقع الأرض بين القمر والشمس','تقع الشمس بين الأرض والقمر']]],
 ['تتعرض أماكن مختلفة من الأرض لحدوث المد والجزر في أثناء دوران الأرض حول نفسها.',1,'مع دوران الأرض تمر الأماكن المختلفة بمناطق ارتفاع الماء ثم انخفاضه.',4,49],
 ['تتخذ مدارات الكواكب حول الشمس شكلًا إهليلجيًا.',1,'تدور الكواكب حول الشمس في مدارات إهليلجية، أي بيضية قليلًا، وتبقيها جاذبية الشمس في مداراتها.',15,50],
 ['تعد وحدة الكيلومتر أنسب الوحدات لقياس المسافات في المجموعة الشمسية.',0,'المسافات كبيرة جدًا على الكيلومتر، لذلك نستخدم الوحدة الفلكية، وهي 150 مليون كم.',15,50,['وحدة الكيلومتر',['الوحدة الفلكية','وحدة المتر']]],
 ['المريخ هو الكوكب الثالث من المجموعة الشمسية ويطلق عليه اسم الكوكب الأزرق.',0,'الأرض هي الكوكب الثالث، وهي الكوكب الأزرق. المريخ هو الرابع، ويسمى الكوكب الأحمر.',17,52,['المريخ هو',['الأرض هي','الزهرة هي']]],
 ['المجموعات النجمية هي تجمعات من النجوم تتخذ أشكالًا محددة في السماء.',1,'مثل الدب الأكبر والدب الأصغر وذات الكرسي.',16,59],
 ['يعكس لون النجم درجة حرارته.',1,'النجوم الزرقاء أعلى حرارة، والصفراء متوسطة، والحمراء أقل حرارة.',8,60],
 ['يستخدم العلماء الوحدات الفلكية لقياس المسافات بين المجرات.',0,'المسافات بين المجرات هائلة، فنستخدم السنة الضوئية: ما يقطعه الضوء في سنة كاملة.',11,64,['الوحدات الفلكية',['السنوات الضوئية','الكيلومترات']]]];
/* مجسم صغير لكل عبارة */
const MINI=[
 (p,s)=>{G.sunball(V.add(p,[-.2*s,0,0]),.09*s);G.ball(V.add(p,[.13*s,0,0]),.12*s,'earth',{B:spinB(.41,now*1.4),sun:V.add(p,[-.2*s,0,0])})},
 (p,s)=>G.ball(p,.19*s,'moon',{B:spinB(0,now*.4),dir:[.4,-.7,.5]}),
 (p,s)=>{G.ball(p,.13*s,'earth',{B:spinB(.41,now*.4),dir:[1,-.2,.2]});G.ball(V.add(p,[-.24*s,0,0]),.055*s,'moon',{B:ID,dir:[1,0,0],col:'#d0543a'});G.arrow(V.add(p,[.36*s,0,0]),V.add(p,[.17*s,0,0]),.012*s,'#ff9e0d')},
 (p,s)=>{const a=now*.5;G.ball(p,.13*s,'earth',{B:spinB(0,now),dir:[.4,-.7,.5]});G.blob(p,[.21*s,.145*s,.145*s],'#4fb3e8',.75,[[Math.cos(a),Math.sin(a),0],[-Math.sin(a),Math.cos(a),0],[0,0,1]]);G.ball(V.add(p,pol(.29*s,a)),.035*s,'moon',{B:ID,dir:[.4,-.7,.5]})},
 (p,s)=>{const q=t=>V.add(p,[.27*s*Math.cos(t),.15*s*Math.sin(t),0]);G.sunball(V.add(p,[.1*s,0,0]),.055*s);for(let i=0;i<30;i++)G.ball(q(i/30*TAU),.007*s,'white',{col:'#ff5c29'});G.ball(q(now),.045*s,'neptune',{B:ID,sun:V.add(p,[.1*s,0,0])})},
 (p,s)=>{G.tube(V.add(p,[-.27*s,0,-.05*s]),V.add(p,[.27*s,0,-.05*s]),.012*s,'#ffd24d');for(let i=0;i<7;i++){const x=(-.27+.09*i)*s;G.tube(V.add(p,[x,0,-.05*s]),V.add(p,[x,0,(i%3?.0:.03)*s]),.008*s,'#ffffff')}G.sunball(V.add(p,[-.25*s,0,.09*s]),.05*s);G.ball(V.add(p,[.25*s,0,.09*s]),.04*s,'jupiter',{B:spinB(0,now),dir:[-1,-.3,.2]})},
 (p,s)=>G.ball(p,.19*s,'mars',{B:spinB(.4,now*.5),dir:[.4,-.7,.5]}),
 (p,s)=>{const K=[[-.26,.1],[-.15,.07],[-.07,.09],[.02,.05],[.06,-.07],[.22,-.06],[.22,.08]].map(([x,z])=>V.add(p,[x*s,0,z*s]));for(let i=0;i<7;i++){G.ball(K[i],.02*s,'white');G.glow(K[i],.05*s,'#bcd3ff',.7);G.tube(K[i],K[i===6?3:i+1],.004*s,'#8fb6ff',{flat:1})}},
 (p,s)=>[['#ff5a3c',-.2],['#ffd84a',0],['#6fa8ff',.2]].forEach(([c,x])=>star(V.add(p,[x*s,0,0]),.085*s,c)),
 (p,s)=>{G.points('g0',V.add(p,[-.17*s,0,.03*s]),.17*s,basis([.3,-.7,.6]),.014*s);G.points('g1',V.add(p,[.2*s,0,-.03*s]),.13*s,ID,.013*s);G.tube(V.add(p,[-.05*s,0,.01*s]),V.add(p,[.11*s,0,-.02*s]),.005*s,'#ff5c29',{dash:5})}];
{const r=rnd(29),o=[];for(let i=0;i<240;i++){const a=r()*TAU,q=Math.sqrt(r())*.93;o.push(q*Math.cos(a),q*Math.sin(a),(r()-.5)*.1,1,1,1)}store('swirl',o)}
const GB=basis([0,-.62,.78],[1,0,0]);
const GT=[{x:.8,t:'موافقة',c:'#3aa0d8'},{x:-.8,t:'غير موافقة',c:'#e08a2e'}];
/* أماكن النجوم العشرة: كوكبة على شكل صاروخ */
const SK=[[0,.95],[-.36,.5],[.36,.5],[-.4,0],[.4,0],[-.4,-.45],[.4,-.45],[-.68,-.82],[.68,-.82],[0,-.62]],SL=[[0,1],[0,2],[1,3],[2,4],[3,5],[4,6],[5,7],[6,8],[7,9],[8,9]];
const load=k=>{try{const v=JSON.parse(keep(k)||'null');return Array.isArray(v)&&v.length===10?v:null}catch{return null}};
const right=(v,i)=>v[i].a===SAY[i][1],SURE=['أخمّن','أظن ذلك','متأكدة'];
const days=n=>n===0?'لا شيء':n===1?'عبارة واحدة':n===2?'عبارتين':`${n} ${n<11?'عبارات':'عبارة'}`;
const quiz=(id,post)=>({id,post,key:post?'space-post':'space-pre',title:post?'كوكبة المعرفة':'بوابتا الرأي',size:3,orig:[0,.05,.45],pitch:.98,yaw:0,
 meta:post?`بعد الرحلة، ${ar(12)} دقيقة.`:`قبل الرحلة، ${ar(6)} دقائق.`,
 intro:post?'عادت العبارات العشر. مرّري كل عبارة من بوابتها، وصلّحي العبارات الخاطئة، ثم شاهدي كوكبتك قبل الرحلة وبعدها.':'أمامك بوابتان وعشر عبارات. مرّري كل عبارة من بوابة رأيك، وكل إجابة تصبح نجمًا في كوكبتك. ليست درجة، بل صورة لما تعرفينه الآن.',
 reset(){this.v=Array(10).fill(null);this.n=0;this.st='ask';this.f=0;this.p=[0,0,.46];this.g=-1;this.rt=0;this.sel=-1;this.done=null;this.ord=post?shuffle(10):[...Array(10).keys()];hush()},
 get i(){return this.ord[this.n]},leave(){hush()},
 targets(){return this.st==='ask'?GT.map((g,i)=>({id:i,p:[g.x,.1,.5],r:.3})):this.st==='sky'?SK.map((_,i)=>({id:i,p:this.at(i,1),r:.09})):[]},
 grabs(){return this.st==='ask'?[{p:this.p,r:.24,drag:(x,y)=>{this.p=[clamp(x,-1.1,1.1),clamp(y,-.7,.7),.46]},drop:()=>{const k=GT.findIndex(g=>Math.abs(this.p[0]-g.x)<.38);if(k>=0)this.choose(k);else this.p=[0,0,.46]}}]:[]},
 scan(i){if(this.st==='ask')this.choose(i);else this.star(i)},
 choose(k){if(this.st!=='ask')return;hush();this.g=k;this.st='fly';this.f=0;this.from=[...this.p];sheet.querySelectorAll('[data-g]').forEach(b=>b.disabled=true);navigator.vibrate?.(30)},
 tick(dt){if(this.st==='fly'){this.f+=dt*1.7;if(this.f>=1){this.st='sure';this.sure()}}if(this.st==='sky')this.rt+=dt},
 head(){const L=Array.from({length:10},(_,j)=>`<i class="${j<this.n?'d':j===this.n?'n':''}"></i>`).join('');return `<div class="dots" role="img" aria-label="العبارة ${this.n+1} من 10">${L}</div>`},
 ask(){this.st='ask';this.p=[0,0,.46];this.g=-1;const s=SAY[this.i][0];sheet.innerHTML=this.head()+`<h2 class="say">${s}</h2><div class="row"><button data-g="0" class="ga">موافقة</button><button data-g="1" class="gb">غير موافقة</button></div><p class="s" style="margin:8px 0 0">اسحبي المجسم إلى بوابة، أو صوّبي الدائرة نحوها، أو اضغطي الزر.</p>${arVoice()?'<button id="say">استمعي إلى العبارة</button>':''}`;sheet.scrollTop=0;sheet.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>this.choose(+b.dataset.g));if($('say'))$('say').onclick=()=>speak(s)},
 sure(){sheet.innerHTML=this.head()+`<h2>اخترتِ: ${GT[this.g].t}. ما مدى تأكدك؟</h2><p class="s">${SAY[this.i][0]}</p><div class="row t">${SURE.map((t,j)=>`<button data-c="${j}">${t}</button>`).join('')}</div><p class="s" style="margin:8px 0 0">كلما زاد تأكدك زاد لمعان نجمك.</p><button id="un" style="width:100%;margin-top:8px">غيّري اختياري</button>`;$('un').onclick=()=>this.ask();sheet.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{this.v[this.i]={a:this.g?0:1,c:+b.dataset.c};if(post)this.fix();else this.go()})},
 fix(){this.st='learn';const i=this.i,[t,ok,why,,,f]=SAY[i],r=right(this.v,i);
  if(f&&r){const o=shuffle(2),h=t.split(f[0]);sheet.innerHTML=this.head()+`<h2>أحسنتِ، في العبارة خطأ. صلّحيها:</h2><p class="say">${h[0]}<mark>${f[0]}</mark>${h[1]}</p><div class="opts">${o.map(j=>`<button data-f="${j}">${f[1][j]}</button>`).join('')}</div>`;
   sheet.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{const g=b.dataset.f==='0';this.v[i].f=g?1:0;this.told(`${h[0]}<b class="fixed">${f[1][0]}</b>${h[1]}`,g?'تم التصليح':'التصليح الصحيح',why)})}
  else this.told(r||ok?t:`${t.split(f[0])[0]}<b class="fixed">${f[1][0]}</b>${t.split(f[0])[1]}`,r?'نجم ذهبي جديد':ok?'العبارة صحيحة':'العبارة غير صحيحة، وهذا تصحيحها',why)},
 told(t,h,why){const r=right(this.v,this.i);sheet.innerHTML=this.head()+`<span class="tag" style="background:${r?'#1d6b4f':'#8a5a00'}">${h}</span><p class="say">${t}</p><p>${why}</p><button class="go" id="gn" style="width:100%">${this.n===9?'شاهدي كوكبتك':'العبارة التالية'}</button>`;$('gn').onclick=()=>this.go()},
 go(){this.n++;if(this.n<10)return this.ask();if(post||!load(this.key))keep(this.key,JSON.stringify(this.v));this.sky()},
 at(i,up){const z=this.st==='sky'?(up?(post&&this.B?.84:.6):.14):1.12,k=this.st==='sky'?.88:.34;return this.st==='sky'?[SK[i][0]*k,SK[i][1]*k,z]:[SK[i][0]*k,SK[i][1]*.22+.75,z+SK[i][1]*.2]},
 sky(){this.st='sky';this.rt=0;this.sel=-1;win(null);if(this.done)this.v=this.done;this.B=post?load('space-pre'):null;const v=this.v,B=this.B,n=x=>x.filter((_,i)=>right(x,i)).length;
  if(!post){const s=v.filter(x=>x.c===2).length;sheet.innerHTML=`<h2>هذه كوكبتك قبل الرحلة.</h2><p>النجوم اللامعة إجابات تأكدتِ منها (${s})، والخافتة إجابات خمّنتِها. أي نجومك سيبقى مكانه؟ سنعرف في نهاية الرحلة.</p><div class="box" id="st" role="status">صوّبي الدائرة نحو نجم، أو المسيه، لتري عبارته.</div><div class="row"><button class="go" id="nx">${LES.ctx?'أكملي الجلسة':ADAPT.s.d?'إلى النشاط الأول':'اضبطي بوصلة التفكير'}</button><button id="hb">كل الأنشطة</button></div>`;$('nx').onclick=()=>flow.open(ADAPT.s.d?ACTS[0]:A25);$('hb').onclick=hub;return}
  const b=B?n(B):0,a=n(v),up=B?SAY.map((_,i)=>i).filter(i=>!right(B,i)&&right(v,i)):[],myth=up.filter(i=>B[i].c===2),left=SAY.map((_,i)=>i).filter(i=>!right(v,i)),fx=v.filter(x=>x.f).length,acts=[...new Set(left.map(i=>SAY[i][3]).filter(Boolean))],pages=[...new Set(left.filter(i=>!SAY[i][3]).map(i=>SAY[i][4]))];
  const bar=(t,x,c)=>`<div class="bar"><span>${t}</span><i><u style="width:${x*10}%;background:${c}"></u></i><b>${x} من 10</b></div>`;
  sheet.innerHTML=`<h2>${B?a>b?`ارتفعت كوكبتك من ${b} إلى ${a}.`:a===b?'كوكبتك ثابتة. المسي نجومها لتعرفي أين تتقدمين.':'بعض النجوم خفتت. المسيها لتعرفي السبب.':'هذه كوكبتك بعد الرحلة.'}</h2>${B?bar('قبل',b,'#7d8b95'):''}${bar('بعد',a,'#e0a21a')}
   <div class="box" id="st" role="status">الذهبي إجابة صحيحة، والرمادي يحتاج إلى مراجعة. صوّبي الدائرة نحو نجم، أو المسيه.</div>
   ${B?up.length?`<p>غيّرتِ رأيك إلى الصواب في ${days(up.length)}.${myth.length?` وكنتِ متأكدة من ${days(myth.length)} منها قبل الرحلة، وتغيير رأي كنتِ واثقة منه من أصعب أنواع التعلم.`:''}</p>`:'':'<p class="s">لا توجد نتيجة «قبل الرحلة» على هذا الجهاز، لذلك تظهر نتيجة واحدة.</p>'}${fx?`<p>صلّحتِ ${days(fx)} من 5 عبارات خاطئة.</p>`:''}
   ${acts.length?`<p><b>راجعي هذه الأنشطة:</b></p><div class="row t" style="margin-bottom:10px">${acts.map(n=>`<button data-v="${n}">${byId(n).title}</button>`).join('')}</div>`:''}${pages.length?`<p><b>راجعي في الكتاب:</b> ص ${pages.join('، ص ')}</p>`:''}
   <label class="s" for="cd">رمز الطالبة (اختياري، بلا اسم)</label><input id="cd" maxlength="12" autocomplete="off"><div class="row"><button class="go" id="cp">انسخي النتيجة للمعلمة</button><button id="hb">كل الأنشطة</button></div><p class="s" id="cs" role="status"></p>`;
  sheet.scrollTop=0;sheet.querySelectorAll('[data-v]').forEach(x=>x.onclick=()=>flow.open(byId(+x.dataset.v)));$('hb').onclick=hub;
  $('cp').onclick=async()=>{const L=x=>x.map((q,i)=>`${i+1}${right(x,i)?'✓':'✗'}${q.c+1}`).join(' '),t=`رحلة استكشاف الفضاء\nالرمز: ${$('cd').value.trim()||'-'}\nقبل: ${B?b:'-'} من 10\nبعد: ${a} من 10\nتفاصيل قبل: ${B?L(B):'-'}\nتفاصيل بعد: ${L(v)}\n(رقم العبارة، ثم صح أو خطأ، ثم التأكد من 1 إلى 3)`;
   try{await navigator.clipboard.writeText(t);set('cs','تم النسخ. الصقيها في رسالة إلى معلمتك.')}catch{const x=document.createElement('textarea');x.value=t;x.readOnly=true;x.setAttribute('aria-label','النتيجة');$('cs').replaceChildren('حددي النص وانسخيه:',x);x.select()}}},
 star(i){this.sel=i;const e=$('st');if(!e)return;const s=SAY[i],l=x=>`${x[i].a?'موافقة':'غير موافقة'} (${SURE[x[i].c]})`;e.innerHTML=`<b>العبارة ${i+1}:</b> ${s[0]}<br><span class="s">${post?(this.B?`قبل: ${l(this.B)}${right(this.B,i)?' ✓':' ✗'}<br>`:'')+`بعد: ${l(this.v)}${right(this.v,i)?' ✓':' ✗'}<br>${s[2]}`:`رأيك الآن: ${l(this.v)}`}</span>`},
 draw(){const sky=this.st==='sky',v=this.v,B=this.B;
  const dot=(p,c,k,lit)=>{G.ball(p,.022+.012*k,'white',{col:c});if(lit)G.glow(p,.07+.045*k,c,.55+.15*k)};
  if(!sky){GT.forEach((g,k)=>{const p=[g.x,.1,.5],on=this.g===k?1.12:1;G.shadow(g.x,.05,.34);G.ring(p,.31*on,.055,g.c,{B:GB});G.ring(p,.35*on,.012,'#ffffff',{B:GB,dash:16});const a=now*(k?-1:1)*1.3,c=Math.cos(a),s=Math.sin(a);G.points('swirl',p,.28*on,[V.add(V.mul(GB[0],c),V.mul(GB[1],s)),V.sub(V.mul(GB[1],c),V.mul(GB[0],s)),GB[2]],.03,.5);G.disc(p,.28*on,g.c,.35,GB);G.label('g'+k,V.add(p,[0,-.05,-.34]),g.t)});
   if(this.st==='ask'||this.st==='fly'){let p=this.p,s=1;if(this.st==='fly'){const f=clamp(this.f,0,1);p=V.mix(this.from,[GT[this.g].x,.1,.5],f*f*(3-2*f));p[2]+=.25*Math.sin(f*Math.PI);s=1-f*.9}else p=V.add(p,[0,0,.03*Math.sin(now*2)]);G.shadow(p[0],p[1],.26*s);if(this.i!==undefined)MINI[this.i](p,s*1.15)}}
  const L=(q,c,al)=>SL.forEach(([a,b])=>{if(q[a]&&q[b])G.tube(q[a],q[b],.0045,c,{a:al,flat:1})});
  if(!sky){const q=SK.map((_,i)=>v[i]?this.at(i,1):null);L(q,'#9fc4e6',.6);q.forEach((p,i)=>p&&dot(p,post?(right(v,i)?'#ffc93d':'#8b969e'):'#9fd0ff',v[i].c,1));return}
  G.shadow(0,0,1);const show=i=>calm||this.rt>.25+i*.16,U=SK.map((_,i)=>show(i)?this.at(i,1):null);L(U,post?'#ffc93d':'#9fc4e6',.65);
  U.forEach((p,i)=>{if(!p)return;const r=right(v,i),z=V.add(p,[0,0,.015*Math.sin(now*2+i)]);dot(z,post?(r?'#ffc93d':'#8b969e'):'#9fd0ff',v[i].c,!post||r);if(this.sel===i)G.ring(z,.1,.016,'#ff5c29',{B:GB});G.label('n'+i,V.add(z,[0,0,.05]),String(i+1),this.sel===i?'hot':'')});
  if(B){const D=SK.map((_,i)=>this.at(i,0));L(D,'#7fa6c4',.5);D.forEach((p,i)=>{const r=right(B,i);dot(p,r?'#ffc93d':'#8b969e',B[i].c,r);if(U[i]&&!r&&right(v,i))G.arrow(V.add(p,[0,0,.05]),V.add(U[i],[0,0,-.09]),.007,'#57d39b')});G.label('bf',[-.95,-.5,.14],'قبل');G.label('af',[-.95,-.5,.84],'بعد')}},
 steps:[{k:'explore',q:'',goals:[],init(){const Q=byId(id),old=load(Q.key);if(old){Q.st='old';Q.done=old;sheet.innerHTML=`<h2>${post?'أكملتِ هذه المرحلة على هذا الجهاز.':'سجّلتِ كوكبتك قبل الرحلة على هذا الجهاز.'}</h2><p class="s">${post?'يمكنك مشاهدة كوكبتك، أو إعادة العبارات.':'نحتفظ بإجاباتك الأولى حتى تكون المقارنة صادقة. طالبة أخرى؟ ابدئي من «طالبة جديدة» في صفحة الأنشطة.'}</p><div class="row"><button class="go" id="se">شاهدي الكوكبة</button>${post?'<button id="re">أعيدي العبارات</button>':'<button id="re">كل الأنشطة</button>'}</div>`;$('se').onclick=()=>Q.sky();$('re').onclick=()=>{if(post){Q.reset();Q.ask()}else hub()}}else Q.ask()}}]});
const PRE=quiz(13,false),POST=quiz(14,true);

/* ---------- نشاطان إضافيان للعبارات 5 و6 و8 ---------- */
const GM=.54,SUNP=[0,0,.36],R0=.55;
const TAPE=[['الأرض',1,'earth',.075],['المشتري',5.2,'jupiter',.15],['زحل',9.5,'saturn',.12],['أورانوس',19.2,'uranus',.09],['نبتون',30.07,'neptune',.09]];
const tx=u=>-1.4+2.85*Math.pow(u/30.07,.42),tu=x=>30.07*Math.pow(clamp((x+1.4)/2.85,0,1),1/.42);
const A15={id:15,extra:1,title:'صانعة المدارات',skill:'الاستنتاج',who:'فردي',min:10,line:'اقذفي كوكبًا، ثم مدّي شريط القياس',size:3.3,orig:[0,0,.36],pitch:.72,yaw:0,
 intro:'لماذا لا تسقط الكواكب في الشمس ولا تهرب منها؟ وما شكل مدارها؟ وبأي وحدة نقيس بُعدها؟ جرّبي بنفسك.',
 reset(){this.v=[0,.8*Math.sqrt(GM/R0)];this.b=null;this.tr=[];this.end='';this.u=1;this.hit={}},
 vc:Math.sqrt(GM/R0),tip(){return[R0+this.v[0]*.42,this.v[1]*.42,SUNP[2]]},
 aim(){const k=Math.hypot(...this.v)/this.vc;if($('sp'))$('sp').value=k;set('spv',k<.65?'بطيئة':k<1.38?'متوسطة':'سريعة جدًا')},
 go(){this.b={p:[R0,0],v:[...this.v],a:0,th:0};this.tr=[];this.end='';set('nt','راقبي المسار.')},
 stop(t,g){this.end=t;set('nt',t);if(g!==undefined)flow.goal(g)},
 tick(dt){const b=this.b;if(!b||this.end==='x'||stepNow?.part!==1)return;if(b.off)return;let n=8,h=Math.min(dt,.05)/n;const acc=p=>{const d=Math.hypot(...p),k=-GM/(d*d*d);return[p[0]*k,p[1]*k]};
  while(n--){let a=acc(b.p);b.v[0]+=a[0]*h/2;b.v[1]+=a[1]*h/2;b.p[0]+=b.v[0]*h;b.p[1]+=b.v[1]*h;a=acc(b.p);b.v[0]+=a[0]*h/2;b.v[1]+=a[1]*h/2;const t=Math.atan2(b.p[1],b.p[0]);let d=t-b.th;d-=Math.round(d/TAU)*TAU;b.a+=d;b.th=t;const q=Math.hypot(...b.p);if(q<.15){b.off=1;this.stop('سقط الكوكب: سرعته قليلة فغلبته جاذبية الشمس.',1);return}if(q>2.6){const E=(b.v[0]**2+b.v[1]**2)/2-GM/q;if(E>=0){b.off=1;this.stop('هرب الكوكب: سرعته كبيرة جدًا على جاذبية الشمس.',2);return}}}
  const L=this.tr[this.tr.length-1];if(!L||Math.hypot(b.p[0]-L[0],b.p[1]-L[1])>.045){this.tr.push([...b.p]);if(this.tr.length>230)this.tr.shift()}
  if(!b.ok&&Math.abs(b.a)>=TAU){b.ok=1;const q=[R0,0],v2=this.v[0]**2+this.v[1]**2,ax=1/(2/R0-v2/GM),hh=R0*this.v[1],e=Math.sqrt(Math.max(0,1-hh*hh/(GM*ax)));this.stop(e<.08?'مدار مغلق يكاد يكون دائرة. غيّري السرعة قليلًا ولاحظي شكله.':'مدار إهليلجي، والشمس ليست في وسطه تمامًا.',e<.08?undefined:0)}},
 mv(x){let u=tu(clamp(x,-1.3,1.45));for(const t of TAPE)if(Math.abs(tx(t[1])-x)<.07)u=t[1];this.u=u;const t=TAPE.find(t=>t[1]===u);if($('ta'))$('ta').value=tx(u);set('tav',t?t[0]:'...');
  const km=u===1?150:Math.round(u*149.6),K=(km*1e6).toLocaleString('en-US').replace(/,/g,'\u066c');set('km',K+' كم');set('au',(u<10?u.toFixed(1).replace('.0',''):String(Math.round(u)))+' وحدة فلكية');if(t)flow.goal({'الأرض':0,'المشتري':1,'نبتون':2}[t[0]]??-1)},
 grabs(){return stepNow?.part===2?[{p:[tx(this.u),-.32,.3],r:.1,drag:x=>this.mv(x)}]:[{p:this.tip(),r:.1,drag:(x,y)=>{let a=(x-R0)/.42,b=y/.42;const m=Math.hypot(a,b),M=1.62*this.vc;if(m>M){a*=M/m;b*=M/m}this.v=[a,b];this.aim()}}]},
 draw(){const z=SUNP[2];
  if(stepNow?.part===2){G.sunball([-1.55,0,.34],.2);TAPE.forEach(([n,u,t,q],i)=>{const p=[tx(u),0,.34],on=this.u===u;G.ball(p,q,t,{B:spinB(.4,now*.4),sun:[-1.55,0,.34]});if(n==='زحل')G.rings(p,q,basis([.1,-.45,.9]),{sun:[-1.55,0,.34]});G.shadow(p[0],0,q*1.3);G.label('p'+i,V.add(p,[0,0,q+.1+(i%2?.16:0)]),n,on?'ok':'')});
   const e=[tx(this.u),-.32,.3];G.tube([-1.55,-.32,.3],e,.016,'#ffc93d');G.box([-1.55,-.32,.3],[.05,.05,.07],'#d8431f');G.ball(e,.055,'white',{col:'#d8431f'});G.tube(e,[e[0],0,.3],.006,'#ffffff',{flat:1});for(const k of[1,5,10,20,30])G.tube([tx(k),-.36,.3],[tx(k),-.28,.3],.006,'#17211f');G.label('e',V.add(e,[0,-.1,-.12]),`${this.u<10?this.u.toFixed(1).replace('.0',''):Math.round(this.u)} و.ف`,'hot');return}
  G.shadow(0,0,.4);G.sunball(SUNP,.14);if(stepNow?.part!==1){const c=.32;for(let i=0;i<60;i++){const t=i/60*TAU;G.ball([-c+1.1*Math.cos(t),.86*Math.sin(t),z],.012,'white',{col:'#ff5c29'})}const t=now*.8;G.ball([-c+1.1*Math.cos(t),.86*Math.sin(t),z],.09,'earth',{B:spinB(.41,now),sun:SUNP});return}
  const b=this.b,p=b?[b.p[0],b.p[1],z]:[R0,0,z];this.tr.forEach((q,i)=>{if(i%2===0)G.ball([q[0],q[1],z],.013,'white',{col:'#ff5c29'})});if(!(b?.off&&Math.hypot(...b.p)<.2)){G.ball(p,.085,'earth',{B:spinB(.41,now),sun:SUNP});G.shadow(p[0],p[1],.11)}
  const t=this.tip();if(Math.hypot(...this.v)>.15)G.arrow([R0,0,z],t,.013,'#57d39b');G.ball(t,.05,'white',{col:'#1d6b4f'});G.label('t',V.add(t,[0,0,.08]),'اسحبي السهم')},
 steps:[{k:'one',id:'p',pre:'c',q:'ما شكل مدارات الكواكب حول الشمس في رأيك؟',opts:['دائرة تامة','شكل إهليلجي، أي بيضي قليلًا','خط مستقيم']},
  {k:'explore',part:1,q:'اسحبي السهم لتحددي سرعة الكوكب واتجاهه، ثم أطلقيه.',goals:['مدار مغلق','سقوط في الشمس','هروب بعيد'],ui:slide('sp',.35,1.6,.01,.8,'السرعة')+'<button id="lg" class="go" style="width:100%;margin-bottom:6px">أطلقي الكوكب</button><p class="s" id="nt" role="status"></p>',init(){const A=A15;A.reset();$('sp').oninput=e=>{A.v=[0,+e.target.value*A.vc];A.aim()};$('lg').onclick=()=>A.go();A.aim()}},
  {k:'explore',part:2,q:'مدّي الشريط من الشمس إلى الكواكب، وقارني بين الوحدتين.',goals:['الأرض','المشتري','نبتون'],ui:slide('ta',-1.3,1.45,.005,-.7,'نهاية الشريط')+'<div class="two"><div><small>بالكيلومتر</small><b id="km"></b></div><div><small>بالوحدة الفلكية</small><b id="au"></b></div></div>',how:'المسافات مضغوطة هنا لتظهر الكواكب كلها، وليست وفق مقياس الرسم.',init(){const A=A15;$('ta').oninput=e=>A.mv(+e.target.value);A.mv(-1)}},
  {k:'one',id:'c',ok:1,q:'بعد التجربة: ما شكل مدارات الكواكب؟',opts:['دائرة تامة','شكل إهليلجي، أي بيضي قليلًا','خط مستقيم']},
  {k:'map',id:'m',ok:[0,1,1],q:'اختاري الوحدة الأنسب لكل مسافة.',items:['من بيتك إلى المدرسة','من الشمس إلى زحل','من الأرض إلى المشتري'],opts:['كيلومتر','وحدة فلكية']},
  {k:'why',q:'لماذا نستخدم الوحدة الفلكية داخل النظام الشمسي؟',opts:[['لأن المسافات كبيرة جدًا، فتصبح أرقامها بالكيلومتر طويلة وصعبة المقارنة.'],['لأن الكيلومتر لا يعمل في الفضاء.','الكيلومتر صحيح في كل مكان، ورأيتِ القياس به. المشكلة في طول الرقم.'],['لأن الوحدة الفلكية أصغر من الكيلومتر.','العكس: الوحدة الفلكية تساوي 150 مليون كم تقريبًا.']]}],
 fb:['استنتجتِ شكل المدار من التجربة، واخترتِ الوحدة المناسبة للمسافة.','أطلقي الكوكب بسرعة متوسطة وانظري إلى أثره.'],near:a=>a.c!==1?'أطلقي الكوكب بسرعة متوسطة، وانظري إلى الأثر البرتقالي: هل بُعده عن الشمس ثابت؟':'قارني طول الرقمين في شريط القياس: أيهما أسهل للمقارنة؟',hint:'أطلقي الكوكب بسرعة متوسطة: هل بُعده عن الشمس ثابت طوال الدورة؟',
 model:'مدارات الكواكب إهليلجية، أي بيضية قليلًا وقريبة من الدائرة. جاذبية الشمس تمنع الكوكب من الهروب، وسرعته تمنعه من السقوط. ونقيس المسافات في النظام الشمسي بالوحدة الفلكية، وهي متوسط بُعد الأرض عن الشمس: 150 مليون كم تقريبًا.',more:'نبتون يبعد 30 وحدة فلكية تقريبًا. كم مرة يساوي ذلك بُعد الأرض عن الشمس؟'};

const SN=V.norm([0,-.77,.64]),SX=[1,0,0],SZ=V.cross(SX,V.mul(SN,-1)).map(v=>v);
const CON=[{n:'الدب الأكبر',t:'هذه المغرفة الكبرى، وهي جزء من الدب الأكبر، وسمّاها العرب بنات النعش الكبرى.',s:[[-.72,.2],[-.44,.26],[-.22,.16],[.02,.08],[.08,-.16],[.5,-.18],[.52,.1]],c:3},
 {n:'ذات الكرسي',t:'خمسة نجوم لامعة تشبه الحرف W.',s:[[-.5,.16],[-.24,-.2],[.02,.08],[.28,-.22],[.52,.2]]},
 {n:'الدب الأصغر',t:'في طرف ذيله النجم القطبي، ونعرف به اتجاه الشمال.',s:[[-.56,.36],[-.34,.24],[-.14,.14],[.08,.1],[.14,-.16],[.44,-.12],[.38,.14]],c:3}];
const LYR=[104,83,83,81,83,80,123];
const A16={id:16,extra:1,title:'راسمة السماء',skill:'التحليل',who:'ثنائي',min:10,line:'صلي النجوم، ثم انظري إليها من الجانب',size:2.75,orig:[0,.1,.45],pitch:.88,yaw:0,
 intro:'رأى القدماء في النجوم دببة وملوكًا. صلي النجوم لتكتشفي ثلاث مجموعات، ثم اكتشفي سرًا لا يظهر من الأرض.',
 reset(){this.c=0;this.k=0;this.got=[0,0,0];this.w=0},
 at(c,i,d=0){const q=CON[c].s[i];return V.add(V.add(V.add([0,-.1,.42],V.mul(SX,q[0]*1.25)),V.mul(SZ,q[1]*1.25)),V.mul(SN,-d))},
 dep(i){return(LYR[i]-80)/43*1.1-.2},
 targets(){return stepNow?.part===1&&this.k<CON[this.c].s.length?[{id:this.k,p:this.at(this.c,this.k),r:.07}]:[]},
 scan(i){if(i!==this.k)return;this.k++;navigator.vibrate?.(15);const C=CON[this.c];if(this.k===C.s.length){this.got[this.c]=1;flow.goal(this.c);set('nt',C.t);for(let j=0;j<3;j++)$('c'+j).textContent=this.got[j]?CON[j].n:'السماء '+(j+1)}else set('nt',`النجم ${this.k} من ${C.s.length}. اتبعي النجم النابض.`)},
 leave(){VW.to=null;pitch=.88;yaw=0},
 tick(dt){vwt(dt);if(stepNow?.part!==2||!pose)return;const e=V.norm(V.sub(eye(),[0,-.1,.42])),a=Math.acos(clamp(V.dot(e,SN),-1,1))/D2R;this.w=a;if(a<24)flow.goal(0);if(a>44)flow.goal(1);const t=a<24?'المغرفة واضحة':a>44?'تفرّق الشكل!':'الشكل يتغير';if(t!==this.lt){this.lt=t;win('ما ترينه',t)}},
 draw(){const p2=stepNow?.part===2,c=p2||stepNow?.part!==1?0:this.c,C=CON[c],n=p2||stepNow?.part!==1?C.s.length:this.k,P=C.s.map((_,i)=>this.at(c,i,p2?this.dep(i):0));
  if(!p2){const r=rnd(50+c);for(let i=0;i<34;i++){const x=(r()-.5)*2,y=(r()-.5)*1.1;G.ball(V.add(V.add([0,-.07,.42],V.mul(SX,x)),V.mul(SZ,y)),.007+.005*r(),'white',{col:'#9fb4d0'})}}
  P.forEach((p,i)=>{const nx=stepNow?.part===1&&i===this.k,k=nx?1+.35*Math.sin(now*6):1;G.ball(p,.026*k,'white',{col:nx?'#ffc93d':'#ffffff'});G.glow(p,(nx?.13:.075)*k,nx?'#ffc93d':'#bcd3ff',.75);if(nx)G.label('nx',V.add(p,[0,0,.07]),this.k?'التالي':'ابدئي من هنا','hot')});
  for(let i=1;i<n;i++)G.tube(P[i-1],P[i],.006,'#8fc0ff',{flat:1});if(C.c!==undefined&&n===C.s.length)G.tube(P[n-1],P[C.c],.006,'#8fc0ff',{flat:1});
  if(stepNow?.part===1&&this.got[c]&&this.k===C.s.length)G.label('nm',V.add([0,-.1,.42],V.mul(SZ,-.5)),C.n,'ok');
  if(p2){P.forEach((p,i)=>{const f=this.at(0,i,-.35);if(this.w>38){G.tube(f,p,.003,'#ff9e0d',{flat:1,a:.7});if(i===0||i===5||i===6)G.label('d'+i,V.add(p,[0,0,.05]),`${i===5?'نحو 80':LYR[i]} سنة ضوئية`)}})}},
 steps:[{k:'one',id:'p',pre:'c',q:'هل النجوم في المجموعة الواحدة متجاورة فعلًا في الفضاء؟',opts:['نعم، كلها متجاورة','ليس بالضرورة، فالصورة من الأرض قد تخدعنا']},
  {k:'explore',part:1,q:'صوّبي الدائرة نحو النجم النابض، أو المسيه، لتصلي المجموعة.',goals:['السماء 1','السماء 2','السماء 3'],ui:'<div class="row t"><button id="c0">السماء 1</button><button id="c1">السماء 2</button><button id="c2">السماء 3</button></div><p class="s" id="nt" role="status">اتبعي النجم النابض.</p>',init(){const A=A16,b=n=>{A.c=n;A.k=A.got[n]?CON[n].s.length:0;scanId=null;press(['c0','c1','c2'],n);set('nt',A.got[n]?CON[n].t:'اتبعي النجم النابض.')};A.got=[0,0,0];[0,1,2].forEach(n=>$('c'+n).onclick=()=>b(n));b(0)}},
  {k:'explore',part:2,q:'انظري إلى المغرفة من الأمام، ثم تحركي إلى جانب البطاقة.',goals:['من الأمام','من الجانب'],ui:VWB.replace('من الأعلى','من الأمام'),how:'اضغطي الزرين، أو اسحبي المشهد يمينًا ويسارًا. الأبعاد الحقيقية تقريبية.',init(){vwb([.88,0],[.95,1.25]);A16.lt=''}},
  {k:'map',id:'m',ok:[0,1,2],q:'سمّي كل مجموعة من وصفها.',items:['سبعة نجوم منها على شكل مغرفة كبيرة','خمسة نجوم تشبه الحرف W','في طرف ذيله النجم القطبي'],opts:['الدب الأكبر','ذات الكرسي','الدب الأصغر']},
  {k:'one',id:'c',ok:1,q:'هل نجوم المجموعة الواحدة متجاورة في الفضاء؟',opts:['نعم، كلها متجاورة','ليس بالضرورة، فالصورة من الأرض قد تخدعنا']},
  {k:'why',q:'ما الدليل الذي رأيته؟',opts:[['عندما نظرنا من الجانب تفرّق الشكل، لأن بُعد كل نجم عن الأرض مختلف.'],['النجوم موصولة بخطوط في السماء.','الخطوط رسمناها نحن لنتذكر الشكل، ولا توجد في السماء.'],['النجوم كلها بالحجم نفسه.','الحجم لا يخبرنا عن المسافة بينها. راجعي ما ظهر من الجانب.']]}],
 fb:['ميّزتِ المجموعات من أشكالها، وفرّقتِ بين ما يبدو وما هو حقيقي.','انظري إلى المغرفة من الجانب مرة أخرى.'],near:a=>a.c!==1?'انظري من الجانب: هل بقيت النجوم متجاورة؟':'عدّي النجوم في كل شكل: أيها سبعة؟ وأيها خمسة؟',hint:'انظري من الأمام ثم من الجانب: ما الذي حدث لشكل المغرفة؟',
 model:'المجموعات النجمية تجمعات من النجوم تظهر لنا بأشكال محددة في السماء، مثل الدب الأكبر والدب الأصغر وذات الكرسي. تبدو متجاورة من الأرض، لكن أبعادها عنا مختلفة.',more:'تبدو المجموعات متحركة في أثناء الليل. ما الذي يتحرك فعلًا؟ (الأرض تدور حول نفسها).'};

/* ---------- المجموعة الشمسية كاملة ---------- */
const SOL=[['عطارد','mercury',.06,'أقرب الكواكب إلى الشمس، وأصغرها.',1,'سطح صخري كثير الفوهات، بلا غلاف جوي يحميه.'],
 ['الزهرة','venus',.09,'يأتي بعد عطارد مباشرة، وهو أشد الكواكب حرارة.',1,'سطح صلب تحت غيوم كثيفة، والحرارة 472 درجة.'],
 ['الأرض','earth',.095,'كوكبنا! ترتيبه الثالث، وفيه ماء سائل وحياة.',1,'سطح صخري يغطي الماء معظمه، وغلاف جوي مناسب للحياة.'],
 ['المريخ','mars',.075,'الكوكب الأحمر، وهو آخر الكواكب الصخرية.',1,'سطح صخري لونه أحمر، وعند قطبيه جليد.'],
 ['المشتري','jupiter',.17,'أكبر الكواكب، وأولها بعد حزام الكويكبات.',0,'لا سطح صلب! غاز وعواصف ضخمة، ويومه 10 ساعات فقط.'],
 ['زحل','saturn',.14,'صاحب أشهر الحلقات، وهو جار المشتري الأبعد.',0,'لا سطح صلب! وحلقاته قطع من الثلج والصخور.'],
 ['أورانوس','uranus',.115,'يقع بين زحل ونبتون، ومحور دورانه أفقي.',0,'لا سطح صلب! ويدور كأنه يتدحرج على جانبه.'],
 ['نبتون','neptune',.11,'أبعد الكواكب عن الشمس، ولونه أزرق.',0,'لا سطح صلب! غاز بارد جدًا في أبعد مدار.']];
{const r=rnd(91),o=[];for(let i=0;i<420;i++){const a=r()*TAU,q=1+(r()-.5)*.11;o.push(q*Math.cos(a),q*Math.sin(a),(r()-.5)*.03,...hex(['#b5a48f','#8f8171','#d0c2ad'][i%3]))}store('belt',o)}
const A17={id:17,extra:1,title:'بانية المجموعة الشمسية',skill:'التحليل',who:'ثنائي',min:15,line:'رتّبي الكواكب الثمانية، ثم أرسلي مسبارًا',size:3.35,orig:[0,-.1,.32],pitch:.8,yaw:0,
 intro:'تبعثرت الكواكب! أعيدي بناء المجموعة الشمسية كوكبًا بعد كوكب، ثم أرسلي مسبارك ليهبط على كل واحد منها.',
 reset(){this.ord=shuffle(8);this.n=0;this.on=Array(8).fill(false);this.p=[0,-.82,.34];this.bad=-1;this.badT=0;this.m=0;this.t=0;this.see={};this.f=-1;this.ft=0},
 slot:i=>[-1.13+.365*i,.1,.32],rad:i=>.36+.145*i+(i>3?.08:0),
 pos(i){const m=this.m*this.m*(3-2*this.m),a=this.slot(i),b=pol(this.rad(i),this.t*1.1/Math.pow(this.rad(i),1.5)*.35+i*2.4,.32);return V.mix(a,b,m)},
 cur(){return this.ord[this.n]},
 clue(x){const c=this.cur();for(let i=0;i<8;i++)if($('o'+i))$('o'+i).disabled=this.on[i];if(c===undefined){set('nt','اكتملت المجموعة الشمسية! شاهديها وهي تتحرك.');return}const e=$('nt');if(e)e.innerHTML=`${x?x+' ':''}<b>${SOL[c][0]}:</b> ${SOL[c][3]}`},
 put(i){const c=this.cur();if(c===undefined||this.on[i])return;if(i===c){this.on[c]=true;this.n++;this.p=[0,-.82,.34];navigator.vibrate?.(20);this.clue('أحسنتِ!');if(this.n===8)flow.goal(0)}else{this.bad=i;this.badT=.7;this.p=[0,-.82,.34];this.clue('ليس هذا مداره. اقرئي الوصف مرة أخرى.')}},
 nr(x){let k=-1,d=.19;for(let i=0;i<8;i++){if(this.on[i])continue;const q=Math.abs(this.slot(i)[0]-x);if(q<d){d=q;k=i}}return k},
 grabs(){return stepNow?.part===1&&this.n<8?[{p:this.p,r:.2,drag:(x,y)=>{this.p=[clamp(x,-1.35,1.55),clamp(y,-1.1,.5),.34]},drop:()=>{const k=this.p[1]>-.42?this.nr(this.p[0]):-1;if(k>=0)this.put(k);else this.p=[0,-.82,.34]}}]:[]},
 targets(){return stepNow?.part===2&&this.f<0?SOL.map((q,i)=>({id:i,p:this.pos(i),r:q[2]})):[]},
 scan(i){this.f=i;this.ft=0;this.see[i]=1;press([...Array(8).keys()].map(k=>'o'+k),i);set('nt',`المسبار يقترب من كوكب ${SOL[i][0]}...`);for(let k=0;k<8;k++)if(this.see[k])$('o'+k).textContent=SOL[k][0]+' ✓'},
 tick(dt){this.t+=calm?0:dt;if(this.badT>0)this.badT-=dt;if(this.n===8||stepNow?.part!==1)this.m=Math.min(1,this.m+dt*.55);
  if(this.f>=0){const o=this.ft;this.ft+=dt;if(o<1.7&&this.ft>=1.7){const q=SOL[this.f],e=$('nt');if(e)e.innerHTML=`<b>${q[4]?'هبط المسبار بسلام':'غاص المسبار في الغاز'}.</b> ${q[5]}`;const c=k=>Object.keys(this.see).filter(i=>SOL[i][4]===k).length;if(c(1)===4)flow.goal(0);if(c(0)===4)flow.goal(1)}if(this.ft>5.2){this.f=-1;press([...Array(8).keys()].map(k=>'o'+k),-1)}}},
 planet(i,p,k,sun){const q=SOL[i],R=q[2]*k,til=i===6?1.5:.4;G.ball(p,R,q[1],{B:spinB(til,this.t*(i>3?1.2:.6)),...(sun?{sun}:{dir:[.6,-.6,.5]})});if(i===5)G.rings(p,R,basis([.25,-.35,.9]),sun?{sun}:{dir:[.6,-.6,.5]});if(i===6)G.ring(p,R*1.6,R*.05,'#d5f4f4',{B:basis([1,.15,.1])});},
 draw(){if(this.f>=0&&stepNow?.part===2){const c=[0,0,.62],R=.46,k=R/SOL[this.f][2],s=SOL[this.f][4],t=Math.min(1,this.ft/1.7),e=1-(1-t)*(1-t);G.shadow(0,0,.6);this.planet(this.f,c,k);const d=V.norm([-.25,-.62,.74]),h=R+.06+(1-e)*.75,g=s?0:clamp((this.ft-1.4)/1.8,0,1)*.42,q=V.add(c,V.mul(d,h-g)),b=basis(d),at=(x,y,z)=>V.add(q,V.add(V.add(V.mul(b[0],x),V.mul(b[1],y)),V.mul(d,z)));
   if(g<.2){G.tube(at(0,0,0),at(0,0,.07),.05,'#e8edf0');G.cone(at(0,0,.07),at(0,0,.13),.05,'#d8431f');for(let j=0;j<3;j++){const a=j*TAU/3;G.tube(at(.04*Math.cos(a),.04*Math.sin(a),.01),at(.085*Math.cos(a),.085*Math.sin(a),-.055),.007,'#8c959c')}if(t<1)G.cone(at(0,0,0),at(0,0,-.16),.03,'#ffb52e',.8)}
   if(g>0&&g<.4)G.ring(V.add(c,V.mul(d,R+.004)),.05+g*.5,.018,'#ffffff',{B:b,a:1-g*2.3});G.label('f',V.add(c,[0,0,R+.2]),SOL[this.f][0],s?'ok':'hot');return}
  const S=V.mix([-1.6,.1,.32],[0,0,.32],this.m*this.m*(3-2*this.m)),line=this.m<.02;G.sunball(S,.22-.06*this.m);G.shadow(S[0],S[1],.3);
  if(line)for(let i=0;i<8;i++){const q=this.slot(i),h=!this.on[i]&&this.p[1]>-.42&&this.nr(this.p[0])===i&&this.n<8,b=this.bad===i&&this.badT>0;for(let j=-5;j<=5;j++){const a=j*.05/(1+i*.12)*1.4,x=q[0]+1.6;G.ball([-1.6+x*Math.cos(a),.1+x*Math.sin(a),.32],.007,'white',{col:'#8b9a9c'})}
    if(!this.on[i])G.ring(q,h?.135:.1,.02,b?'#ff3b1f':h?'#ffc93d':'#9fb4b8',{dash:h||b?0:12});G.label('s'+i,V.add(q,[0,0,this.on[i]?SOL[i][2]+.07+[0,.17,.34][i%3]:-.2]),this.on[i]?SOL[i][0]:String(i+1),this.on[i]?'ok':h?'hot':'')}
  else for(let i=0;i<8;i++)G.ring([0,0,.32],this.rad(i),.007,'#ff5c29',{a:.75*this.m});
  if(this.m>.5)G.points('belt',[0,0,.32],(this.rad(3)+this.rad(4))/2,spinB(0,this.t*.12),.02,(this.m-.5)*2);
  for(let i=0;i<8;i++)if(this.on[i]||stepNow?.part!==1){const p=this.pos(i),k=1-.32*this.m;this.planet(i,p,k,S);if(this.m>.9&&stepNow?.part===2)G.label('n'+i,V.add(p,[0,0,SOL[i][2]*.7+.07]),SOL[i][0],this.see[i]?'ok':'')}
  if(stepNow?.part===1&&this.n<8){const p=V.add(this.p,[0,0,.02*Math.sin(this.t*3)]);G.shadow(p[0],p[1],.2);this.planet(this.cur(),p,1.25+.1/SOL[this.cur()][2]*.5);G.label('cur',V.add(p,[0,0,SOL[this.cur()][2]*1.3+.2]),SOL[this.cur()][0],'hot')}},
 steps:[{k:'explore',part:1,q:'اسحبي الكوكب إلى مداره الصحيح، من الأقرب إلى الأبعد.',goals:['الكواكب الثمانية في أماكنها'],ui:`<div class="box" id="nt" role="status"></div><div class="eight">${[1,2,3,4,5,6,7,8].map((n,i)=>`<button id="o${i}" aria-label="المدار ${n}">${n}</button>`).join('')}</div>`,how:'أو اضغطي رقم المدار. الأحجام والمسافات ليست وفق مقياس الرسم.',init(){const A=A17;A.reset();for(let i=0;i<8;i++)$('o'+i).onclick=()=>A.put(i);A.clue()}},
  {k:'explore',part:2,q:'صوّبي الدائرة نحو كل كوكب ليهبط عليه المسبار.',goals:['أربعة كواكب قريبة','أربعة كواكب بعيدة'],ui:`<div class="box" id="nt" role="status">أي كوكب يستطيع المسبار أن يقف على سطحه؟</div><div class="eight">${SOL.map((q,i)=>`<button id="o${i}">${q[0]}</button>`).join('')}</div>`,how:'أو اضغطي اسم الكوكب.',init(){const A=A17;A.on.fill(true);A.n=8;A.see={};A.f=-1;for(let i=0;i<8;i++)$('o'+i).onclick=()=>A.scan(i)}},
  {k:'map',id:'m',ok:[1,3,2,0],q:'من هذا الكوكب؟ استنتجي من الأدلة.',items:['سطحه صلب ولونه أحمر','أكبر الكواكب، ويومه 10 ساعات','محور دورانه أفقي','صاحب أشهر الحلقات'],opts:['زحل','المريخ','أورانوس','المشتري']},
  {k:'one',id:'c',ok:1,q:'ما أهم فرق بين الكواكب الأربعة الأولى والأربعة الأخيرة؟',opts:['الأولى لها أقمار، والأخيرة بلا أقمار','الأولى صخرية صلبة، والأخيرة غازية عملاقة','الأولى تدور حول الشمس، والأخيرة ثابتة']},
  {k:'why',q:'ما دليلك من رحلة المسبار؟',opts:[['المسبار هبط على الأربعة القريبة، وغاص في الأربعة البعيدة.'],['الكواكب البعيدة أجمل لونًا.','اللون لا يخبرنا هل السطح صلب أم لا. ماذا حدث للمسبار؟'],['الكواكب القريبة تتحرك أسرع.','هذا صحيح في المشهد، لكنه لا يثبت نوع السطح. ماذا حدث للمسبار؟']]}],
 fb:['بنيتِ المجموعة الشمسية كاملة، وصنّفتِ كواكبها بدليل.','أرسلي المسبار إلى المريخ ثم إلى المشتري وقارني.'],near:a=>a.c!==1?'أرسلي المسبار إلى كوكب قريب ثم إلى كوكب بعيد: ما الفرق عند الهبوط؟':'راجعي الأدلة: اللون الأحمر، والحجم، والمحور، والحلقات.',hint:'أرسلي المسبار إلى المريخ ثم إلى المشتري. على أيهما استطاع الوقوف؟',
 model:'ترتيب الكواكب من الأقرب إلى الشمس: عطارد، الزهرة، الأرض، المريخ، المشتري، زحل، أورانوس، نبتون. الأربعة الأولى داخلية صخرية صلبة، والأربعة الأخيرة خارجية غازية عملاقة بلا سطح صلب، وبينهما حزام الكويكبات.',more:'اصنعي جملة تساعدك على حفظ الترتيب، تبدأ كلماتها بحروف الكواكب: ع، ز، أ، م، م، ز، أ، ن.'};
/* ---------- إثراء: إنقاذ كوكب، ومسافات النجوم الحقيقية ---------- */
const DIP=[['القائد',13.792,49.313],['المئزر',13.399,54.925],['الألية',12.9,55.96],['المغرز',12.257,57.033],['الفخذة',11.897,53.695],['المراق',11.031,56.382],['الدبة',11.062,61.751]];
const DP=(()=>{const u=DIP.map(q=>{const a=q[1]*Math.PI/12,d=q[2]*D2R;return[Math.cos(d)*Math.cos(a),Math.cos(d)*Math.sin(a),Math.sin(d)]}),c=V.norm(u.reduce((a,b)=>V.add(a,b))),e=V.norm(V.cross([0,0,1],c)),n=V.cross(c,e);return u.map((v,i)=>[c,e,n].map(b=>V.dot(v,b)*LYR[i]))})();
const DL=[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,3]],lyd=(a,b)=>Math.round(V.len(V.sub(DP[a],DP[b]))),lyn=n=>n+(n>10?' سنة ضوئية':' سنوات ضوئية');
const A18={id:18,extra:1,title:'فريق الإنقاذ الكوني',skill:'إصدار الأحكام',who:'ثنائي',min:15,line:'إثراء: أنقذي كوكبًا، ثم اكشفي خدعة النجوم',size:2.9,orig:[0,0,.36],pitch:.85,yaw:0,
 intro:'نشاط إثرائي من خارج الكتاب. كوكب يسقط، وآخر يهرب، ونجوم تخدع أعيننا. مهمتك أن تنقذي وتقيسي ثم تحكمي.',
 reset(){this.b=null;this.path=[];this.safe=false;this.w=0;this.y=0;this.run=0;this.sel=[];this.z=0;this.end=0},
 calc(){const b=this.b,E=(b.v[0]**2+b.v[1]**2)/2-GM/Math.hypot(...b.p),h=b.p[0]*b.v[1]-b.p[1]*b.v[0];let ok=false;if(E<0){const a=-GM/2/E,e=Math.sqrt(Math.max(0,1-h*h/GM/a));ok=a*(1-e)>.3&&a*(1+e)<1}if(ok&&!this.safe)b.a=0;this.safe=ok;
  let p=[...b.p],v=[...b.v];this.path=[];for(let i=0;i<190;i++){for(let j=0;j<4;j++){const d=Math.hypot(...p),k=-GM/d**3*.0075;v[0]+=p[0]*k;v[1]+=p[1]*k;p[0]+=v[0]*.0075;p[1]+=v[1]*.0075}const d=Math.hypot(...p);if(d<.14||d>1.6)break;if(i%3===0)this.path.push([...p])}},
 begin(w){this.w=w;this.end=0;this.safe=false;press(['g0','g1'],w);const k=[.42,1.52][w]*Math.sqrt(GM/R0);this.b={p:[R0,0],v:[0,k],a:0,th:0};this.calc();$('up').disabled=$('br').disabled=false;set('nt',w?'الكوكب أسرع مما يجب، وهو يهرب! تصرّفي بسرعة.':'الكوكب أبطأ مما يجب، وهو يسقط! تصرّفي بسرعة.')},
 push(k){const b=this.b;if(!b||this.end)return;if(k>0){const d=Math.hypot(...b.p),s=.12*Math.sqrt(GM/R0);b.v[0]-=b.p[1]/d*s;b.v[1]+=b.p[0]/d*s}else{b.v[0]*=.9;b.v[1]*=.9}const o=this.safe;this.calc();navigator.vibrate?.(15);if(this.safe!==o||!this.safe)set('nt',this.safe?'المسار صار آمنًا! اتركيه يكمل نصف دورة.':k>0?'زادت السرعة. راقبي المسار المتوقع.':'قلّت السرعة. راقبي المسار المتوقع.')},
 tick(dt){const P=stepNow?.part;if(P===3)this.z=Math.min(1,this.z+dt*1.2);if(P===2&&this.run){this.year(Math.min(130,this.y+dt*15));if(this.y>=130)this.run=0}
  const b=this.b;if(P!==1||!b)return;if(this.end){this.end-=dt;if(this.end<=0)this.begin(this.w);return}let n=10,h=Math.min(dt,.05)*(this.safe?.8:.1)/n;
  while(n--){const d=Math.hypot(...b.p),k=-GM/d**3*h;b.v[0]+=b.p[0]*k;b.v[1]+=b.p[1]*k;b.p[0]+=b.v[0]*h;b.p[1]+=b.v[1]*h}
  const t=Math.atan2(b.p[1],b.p[0]);let q=t-b.th;q-=Math.round(q/TAU)*TAU;b.th=t;b.a+=q;const d=Math.hypot(...b.p);
  if(d<.16||d>1.6){this.end=2.6;set('nt',d<1?'سقط الكوكب في الشمس. سنعيد المحاولة: هل يحتاج إلى سرعة أكبر أم أقل؟':'هرب الكوكب بعيدًا. سنعيد المحاولة: هل يحتاج إلى سرعة أكبر أم أقل؟')}
  else if(this.safe&&b.a>Math.PI&&!flow.got[this.w]){flow.goal(this.w);set('nt',this.w?'أنقذتِه! أبطأتِه حتى أمسكته جاذبية الشمس.':'أنقذتِه! أسرعتِ به حتى لم يعد يسقط.')}},
 year(y){const o=this.y;this.y=y;if($('yr'))$('yr').value=y;set('yrv',Math.round(y)+' سنة');for(const i of[5,3,1,0,6])if(o<LYR[i]&&y>=LYR[i])set('nt',{5:'وصلت الومضة إلى المراق، أول نجم، بعد 80 سنة تقريبًا.',3:'وصلت إلى المغرز بعد 81 سنة تقريبًا.',1:'بين 80 و83 سنة وصلت إلى خمسة نجوم متتابعة!',0:'وصلت إلى القائد، طرف الذيل، بعد 104 سنوات تقريبًا.',6:'وصلت إلى الدبة، آخر نجم، بعد 123 سنة تقريبًا. وكذلك ضوؤها الذي نراه الليلة خرج منها قبل 123 سنة!'}[i]);if(y>=80)flow.goal(0);if(y>=123)flow.goal(1)},
 at(i){const p=DP[i],m=this.z*this.z*(3-2*this.z);return V.mix([-1.22+p[0]*.0195,p[1]*.0195,.5+p[2]*.0195],[(p[0]-97)*.036,p[1]*.04,.45+p[2]*.036],stepNow?.part===2?0:m)},
 targets(){return stepNow?.part===3?DP.map((_,i)=>({id:i,p:this.at(i),r:.07})):[]},
 scan(i){if(this.sel.length===2)this.sel=[];if(this.sel[0]===i)return;this.sel.push(i);navigator.vibrate?.(15);for(let k=0;k<7;k++)$('q'+k).classList.toggle('on',this.sel.includes(k));if(this.sel.length<2){set('nt',`${DIP[i][0]}، ثم اختاري نجمًا آخر.`);return}
  const[a,b]=this.sel,d=lyd(a,b),near=DL.some(l=>l.includes(a)&&l.includes(b)),x=`بين ${DIP[a][0]} و${DIP[b][0]} نحو ${lyn(d)}. `;if(d<15){flow.goal(0);set('nt',x+'هذان متقاربان فعلًا.')}else if(near&&d>35){flow.goal(1);set('nt',x+'يبدوان جارين في الصورة، لكن أحدهما أبعد عنا بكثير!')}else set('nt',x+(near?'مسافة متوسطة. جرّبي زوجًا آخر.':'هذان متباعدان في الصورة أصلًا. جرّبي نجمين يصل بينهما خط.'))},
 draw(){const P=stepNow?.part;if(!P||P===1){const z=.36,g=this.safe;G.shadow(0,0,.4);G.sunball([0,0,z],.13);G.ring([0,0,z],.3,.012,'#57d39b',{a:.8});G.ring([0,0,z],1,.012,'#57d39b',{a:.8});const b=this.b,p=b?[...b.p,z]:[R0,0,z];
   if(!this.end)this.path.forEach(q=>G.ball([q[0],q[1],z],.012,'white',{col:g?'#57d39b':'#ff7a4d'}));if(!(this.end&&Math.hypot(p[0],p[1])<1)){G.ball(p,.085,this.w?'neptune':'earth',{B:spinB(.41,now),sun:[0,0,z]});G.shadow(p[0],p[1],.11)}if(b&&!this.end){G.arrow(p,V.add(p,[b.v[0]*.3,b.v[1]*.3,0]),.013,g?'#57d39b':'#ffc93d');G.label('b',V.add(p,[0,0,.13]),g?'آمن':this.w?'يهرب!':'يسقط!',g?'ok':'hot')}G.label('zn',[0,-1,z],'المنطقة الآمنة بين الحلقتين');return}
  const S=DP.map((_,i)=>this.at(i));for(const[a,b]of DL)G.tube(S[a],S[b],.005,'#8fc0ff',{flat:1,a:P===3?.75:.5});
  S.forEach((p,i)=>{const on=P===2?this.y>=LYR[i]:this.sel.includes(i);G.ball(p,on?.035:.026,'white',{col:on?'#ffc93d':'#ffffff'});G.glow(p,on?.15:.08,on?'#ffc93d':'#bcd3ff',.75);if(P!==2||(on&&(i===0||i===5||i===6)))G.label('s'+i,V.add(p,[0,0,P===3&&i===5?-.17:.07]),P===2?`${DIP[i][0]} ${LYR[i]}`:DIP[i][0],on?'ok':'')});
  if(P===2){const e=[-1.22,0,.5];G.ball(e,.1,'earth',{B:spinB(.4,now*.3),dir:[.5,-.6,.6]});G.label('e',V.add(e,[0,0,.14]),'الأرض');const r=this.y*.0195;if(r>.1&&this.y<130)for(let i=-6;i<=6;i++)for(let j=-3;j<=3;j++){const a=i*.045,b=j*.06;G.ball([e[0]+r*Math.cos(a)*Math.cos(b),r*Math.sin(a),e[2]+r*Math.cos(a)*Math.sin(b)],.009,'white',{col:'#ffc93d'})}}
  if(P===3&&this.sel.length===2){const[a,b]=this.sel;G.tube(S[a],S[b],.012,'#ff7a4d',{flat:1});G.label('d',V.add(V.mix(S[a],S[b],.5),[0,0,-.1]),lyn(lyd(a,b)),'hot')}},
 steps:[{k:'one',id:'p',pre:'c',q:'كوكب أبطأ مما يجب، وبدأ يسقط نحو الشمس. كيف ننقذه؟',opts:['نبطئه أكثر','نزيد سرعته في اتجاه دورانه','لا يمكن إنقاذه']},
  {k:'explore',part:1,q:'اختاري المهمة، ثم غيّري السرعة حتى يبقى المسار بين الحلقتين.',goals:['إنقاذ من السقوط','إنقاذ من الهروب'],ui:'<div class="row t"><button id="g0">كوكب يسقط</button><button id="g1">كوكب يهرب</button></div><div class="row"><button id="up" class="ga" disabled>أسرعي به</button><button id="br" class="gb" disabled>أبطئيه</button></div><p class="s" id="nt" role="status">النقاط ترسم المسار المتوقع. التصرف المبكر أسهل.</p>',init(){const A=A18;A.reset();$('g0').onclick=()=>A.begin(0);$('g1').onclick=()=>A.begin(1);$('up').onclick=()=>A.push(1);$('br').onclick=()=>A.push(-1)}},
  {k:'explore',part:2,q:'أرسلي ومضة ضوء إلى نجوم المغرفة. أي نجم تصل إليه أولًا؟',goals:['أول نجم','آخر نجم'],ui:slide('yr',0,130,1,0,'مضى على الومضة')+'<button id="lg" class="go" style="width:100%;margin-bottom:6px">أطلقي الومضة</button><p class="s" id="nt" role="status">السنة الضوئية هي المسافة التي يقطعها الضوء في سنة.</p>',init(){const A=A18;A.y=0;A.run=0;$('yr').oninput=e=>{A.run=0;A.year(+e.target.value)};$('lg').onclick=()=>{A.y=0;A.run=1};A.year(0)}},
  {k:'explore',part:3,q:'اختاري نجمين لقياس المسافة الحقيقية بينهما.',goals:['متقاربان فعلًا','جاران في الصورة فقط'],ui:`<div class="eight">${DIP.map((q,i)=>`<button id="q${i}">${q[0]}</button>`).join('')}</div><p class="s" id="nt" role="status">المسي نجمًا أو صوّبي نحوه، ثم اختاري الثاني.</p>`,init(){const A=A18;A.sel=[];A.z=0;for(let i=0;i<7;i++)$('q'+i).onclick=()=>A.scan(i)}},
  {k:'one',id:'c',ok:1,q:'بعد التجربة: كيف ننقذ كوكبًا يسقط لأنه أبطأ مما يجب؟',opts:['نبطئه أكثر','نزيد سرعته في اتجاه دورانه','لا يمكن إنقاذه']},
  {k:'map',id:'m',ok:[1,0,0],q:'احكمي على كل عبارة بحسب ما قستِه.',items:['كل نجمين متجاورين في الصورة جاران في الفضاء','بعض نجوم المغرفة متقاربة فعلًا','ضوء الدبة الذي نراه الليلة خرج منها قبل أكثر من 100 سنة'],opts:['صحيحة','خاطئة']},
  {k:'why',q:'ما الدليل على أن صورة النجوم قد تخدعنا؟',opts:[['الدبة والمراق متجاوران في الصورة، لكن بينهما نحو 44 سنة ضوئية.'],['الدبة نجم لامع جدًا.','اللمعان لا يخبرنا بالمسافة بين نجمين. ماذا أظهر القياس؟'],['المغرفة فيها سبعة نجوم.','عدد النجوم لا يخبرنا ببُعدها. ماذا أظهر القياس؟']]}],
 fb:['أنقذتِ كوكبين، وحكمتِ على الصورة بالقياس لا بالمظهر.','قيسي المسافة بين الدبة والمراق مرة أخرى.'],near:a=>a.c!==1?'أعيدي مهمة الكوكب الذي يسقط: أي زر أنقذه؟':'قيسي المسافة بين الدبة والمراق، ثم بين المراق والفخذة، وقارني.',hint:'قيسي زوجين: الدبة والمراق، ثم المراق والفخذة. ماذا تلاحظين؟',
 model:'يبقى الكوكب في مداره عندما تتناسب سرعته مع جاذبية الشمس: إذا أبطأ كثيرًا سقط، وإذا أسرع كثيرًا هرب. وأبعاد نجوم المغرفة عنا بين 80 و123 سنة ضوئية تقريبًا. خمسة منها متقاربة فعلًا، أما الدبة والقائد فأبعد منها، ولذلك لا تكفي الصورة للحكم على المسافة.',more:'احسبي: في أي سنة تقريبًا خرج ضوء الدبة الذي نراه الليلة؟ وماذا كان يحدث في بلادنا وقتها؟'};

/* ---------- وضع الغرفة: الطالبة في المركز ---------- */
const eq=(ra,de,lst,r=6)=>{const h=(lst-ra)*Math.PI/12,d=de*D2R,f=24.7*D2R;return[-r*Math.cos(d)*Math.sin(h),r*(Math.sin(d)*Math.cos(f)-Math.cos(d)*Math.cos(h)*Math.sin(f)),r*(Math.sin(d)*Math.sin(f)+Math.cos(d)*Math.cos(h)*Math.cos(f))]};
const eqB=l=>[eq(0,0,l,1),eq(6,0,l,1),eq(0,90,l,1)],ORB=[.62,.85,1.1,1.38,1.95,3.15,3.75,4.35];
const NS=[{n:'الدب الأكبر',s:DIP.map(q=>[q[1],q[2]]),c:3},{n:'ذات الكرسي',s:[[.153,59.15],[.675,56.54],[.945,60.72],[1.43,60.24],[1.907,63.67]]},{n:'الدب الأصغر',s:[[2.53,89.26],[17.537,86.59],[16.766,82.04],[15.734,77.79],[14.845,74.16],[15.345,71.83],[16.292,75.76]],c:3}];
{const r=rnd(77),o=[];for(let i=0;i<1500;i++){const z=r()*2-1,a=r()*TAU,q=Math.sqrt(1-z*z),b=.5+.5*r();o.push(q*Math.cos(a),q*Math.sin(a),z,b,b,Math.min(1,b*1.08))}store('room',o)}
const MOONS=[['محاق',0,'القمر في جهة الشمس، فوجهه المضيء بعيد عنك. هذا محاق.'],['تربيع أول',.25,'الشمس على جانبك، فترين نصف الوجه المضيء. هذا تربيع أول.'],['بدر',.5,'الشمس خلف ظهرك، والوجه المضيء كله نحوك. هذا بدر!'],['تربيع أخير',.75,'الشمس على جانبك الآخر، فترين النصف الثاني مضيئًا. هذا تربيع أخير.']];
const A19={id:19,extra:1,room:1,title:'الفضاء في غرفتي',skill:'التفسير',who:'فردي',min:15,line:'بلا بطاقة: الشمس والقمر والنجوم حولك في الغرفة',
 intro:'لا تحتاجين إلى بطاقة. قفي في وسط الغرفة أو الفصل، وارفعي الجوال، كأنك تصوّرين فيديو. أنتِ الأرض، والشمس أمامك، والقمر سيدور حولك ببطء. لفّي جسمك معه، وإذا خرج من الشاشة فسيقف وينتظرك.',warn:'أفسحي المكان حولك، ولفّي ببطء وأنتِ واقفة في مكانك. إذا طلب الجوال إذن الحركة فوافقي.',
 reset(){this.k=0;this.say='';this.a=0;this.wait=0;this.t=0;this.got=[0,0,0];this.lst=6.7;this.see={}},
 dim(){return stepNow?.part===2?.28:.85},
 moon(){const a=this.a*TAU;return[-1.7*Math.sin(a),1.7*Math.cos(a),.3]},
 con(i){const s=NS[i].s;return V.mul(s.map(q=>eq(...q,this.lst)).reduce((a,b)=>V.add(a,b)),1/s.length)},
 pl(i){const r=ORB[i],a=this.t*.22/Math.pow(r,1.2)+[2,4.4,.3,5.6,3.6,4.9,.8,2.6][i];return[r*Math.cos(a),2.7+r*Math.sin(a),-.22]},
 seek(){const p=stepNow.part;if(p===1)return this.k<4?{p:this.moon(),n:'القمر'}:null;if(p===2){const i=this.got.indexOf(0);if(i<0)return null;const q=this.con(i);return q[2]>-1?{p:q,n:NS[i].n}:null}for(let i=0;i<8;i++)if(!this.see[i])return{p:this.pl(i),n:SOL[i][0]};return null},
 targets(){const p=stepNow?.part;if(p===1)return this.k<4&&!this.wait&&Math.abs(this.a-MOONS[this.k][1])<.004?[{id:'m'+this.k,p:this.moon(),r:.26}]:[];if(p===2)return[0,1,2].filter(i=>!this.got[i]).map(i=>({id:'c'+i,p:this.con(i),r:.8}));if(p===3)return SOL.map((q,i)=>({id:'p'+i,p:this.pl(i),r:q[2]*1.3})).filter(q=>!this.see[q.id[1]]);return[]},
 scan(id){const i=+id[1];navigator.vibrate?.(20);if(id[0]==='m'){flow.goal(i);set('nt',MOONS[i][2]+(i<3?' استعدي: سيتحرك القمر ببطء.':' أكملتِ دورة كاملة!'));this.wait=3.5}
  else if(id[0]==='c'){this.got[i]=1;flow.goal(i);set('nt',CON[i].t)}
  else{this.see[i]=1;const q=SOL[i],n=k=>k.every(j=>this.see[j]),e=$('nt');if(e)e.innerHTML=`<b>${q[0]}، الكوكب ${i+1}:</b> ${q[5]}`;if(n([0,1,2,3]))flow.goal(0);if(n([4,5,6,7]))flow.goal(1)}},
 tick(dt){this.t+=dt;if(stepNow?.part!==1)return;if(this.wait>0){this.wait-=dt;if(this.wait<=0){this.wait=0;this.k++;this.say=''}return}if(this.k>3)return;const go=this.a<MOONS[this.k][1]-.0001,see=inView(this.moon());if(go&&see)this.a=Math.min(MOONS[this.k][1],this.a+dt*.04);const m=!see?'القمر توقف وينتظرك. لفّي جسمك في اتجاه السهم.':go?'القمر يتحرك ببطء. لفّي معه كأنك تصوّرينه.':'وصل القمر! ثبّتي الدائرة عليه.';if(m!==this.say){this.say=m;set('nt',m)}},
 radar(){const p=stepNow.part;if(p===1){const m=this.moon();return{r:2.9,y:.75,orbits:[[0,0,1.7]],items:[[[0,3.05],'#ffb52e',15],[m,'#f3eee0',10,1]]}}if(p===3)return{r:4.9,y:2.7,orbits:ORB.map(o=>[0,2.7,o]),items:[[[0,2.7],'#ffb52e',9],...SOL.map((q,i)=>[this.pl(i),this.see[i]?'#57d39b':'#ff8a5c',i>3?8:5])]};return null},
 draw(){const P=stepNow?.part;
  if(mode!=='ar'||P===2)G.points('room',[0,0,0],8,eqB(this.lst),P===2?.035:.025,P===2?1:.6);
  if(P===2){NS.forEach((C,c)=>{const S=C.s.map(q=>eq(...q,this.lst)),on=this.got[c];S.forEach(p=>{G.ball(p,.045,'white',{col:'#ffffff'});G.glow(p,on?.24:.18,on?'#ffc93d':'#bcd3ff',.8)});if(on){for(let i=1;i<S.length;i++)G.tube(S[i-1],S[i],.014,'#8fc0ff',{flat:1});if(C.c!==undefined)G.tube(S[S.length-1],S[C.c],.014,'#8fc0ff',{flat:1});G.label('c'+c,V.add(this.con(c),[0,0,-.75]),C.n,'ok')}});G.label('pl',V.add(eq(2.53,89.26,this.lst),[0,0,.22]),'النجم القطبي','hot');return}
  const S=P===3?[0,2.7,-.22]:[0,3.1,.02];G.sunball(S,.34);G.glow(S,.85,'#ffb52e',.3);G.label('su',V.add(S,[0,0,P===3?.42:-.46]),'الشمس');
  if(P===3){for(let i=0;i<8;i++){const p=this.pl(i),R=SOL[i][2]*1.25;G.ring(S,ORB[i],.008,'#ff8a5c',{a:.55});G.ball(p,R,SOL[i][1],{B:spinB(i===6?1.5:.4,this.t*.6),sun:S});if(i===5)G.rings(p,R,basis([.25,-.35,.9]),{sun:S});G.label('p'+i,V.add(p,[0,0,R+.07]),SOL[i][0],this.see[i]?'ok':'')}return}
  const m=this.moon();G.ball(m,.17,'moon',{B:basis([.12,0,1]),dir:[0,1,0]});if(P===1&&(this.wait||this.k>3))G.label('m',V.add(m,[0,0,.21]),MOONS[Math.min(3,this.k)][0],'ok')},
 steps:[{k:'one',id:'p',pre:'c',q:'أنتِ الأرض، والقمر بدر. أين تكون الشمس؟',opts:['خلف القمر','خلف ظهرك، في الجهة المقابلة للقمر','بجانبك']},
  {k:'explore',part:1,q:'اتبعي القمر وهو يدور حولك.',goals:['محاق','تربيع أول','بدر','تربيع أخير'],ui:'<div class="box" id="nt" role="status">الشمس أمامك. ثبّتي الدائرة على القمر.</div><div class="row" style="margin-bottom:8px"><button id="bg">أحضري القمر أمامي</button><button id="rc">الشمس أمامي</button></div>',init(){const A=A19;A.reset();recenter=true;look=[0,0];$('bg').onclick=bring;$('rc').onclick=()=>{recenter=true;look=[0,0]}}},
  {k:'explore',part:2,q:'أطفأنا نور الغرفة! ابحثي عن المجموعات الثلاث.',goals:['الدب الأكبر','ذات الكرسي','الدب الأصغر'],ui:'<div class="box" id="nt" role="status">أمامك جهة الشمال كما تُرى من الرياض.</div>'+'<button id="bg" style="width:100%;margin-bottom:6px">أحضري المجموعة أمامي</button>'+slide('hr',0,6,.05,0,'ساعات الليل'),how:'حرّكي الليل: أي نجم يبقى في مكانه؟',init(){const A=A19;A.got=[0,0,0];$('bg').onclick=bring;const s=v=>{A.lst=6.7+v;set('hrv',String(Math.round(v)))};$('hr').oninput=e=>s(+e.target.value);s(0)}},
  {k:'explore',part:3,q:'الشمس في غرفتك، والكواكب تدور حولها وحولك! اعثري عليها كلها.',goals:['الأربعة الصخرية','الأربعة الغازية'],ui:'<div class="box" id="nt" role="status">بعض الكواكب يمر من خلفك. اتبعي السهم.</div><button id="bg" style="width:100%;margin-bottom:6px">أحضري الكوكب أمامي</button>',how:'الأحجام والمسافات ليست وفق مقياس الرسم.',init(){A19.see={};$('bg').onclick=bring}},
  {k:'one',id:'c',ok:1,q:'بعد التجربة: القمر بدر أمامك. أين الشمس؟',opts:['خلف القمر','خلف ظهرك، في الجهة المقابلة للقمر','بجانبك']},
  {k:'map',id:'m',ok:[0,1,2],q:'أين كان القمر في كل مرة؟',items:['محاق','تربيع أول','بدر'],opts:['في جهة الشمس','على جانبك','في عكس جهة الشمس']},
  {k:'why',q:'لماذا تغيّر شكل القمر وأنتِ تلفّين؟',opts:[['لأن الجزء المضيء الذي أراه من القمر يتغير كلما تغيّر موقعه بالنسبة إلى الشمس.'],['لأن القمر يغيّر حجمه.','حجم القمر لم يتغير، بل تغيّر الجزء المضيء الذي ترينه.'],['لأن ظل الأرض وقع على القمر.','وقوع ظل الأرض على القمر خسوف، ولا يحدث كل شهر. أين كانت الشمس كل مرة؟']]}],
 fb:['فسّرتِ أطوار القمر لأنك وقفتِ مكان الأرض ورأيتِها بنفسك.','اتبعي القمر مرة أخرى، وانتبهي إلى مكان الشمس.'],near:a=>a.c!==1?'اتبعي القمر حتى يصبح بدرًا، ثم اسألي نفسك: أين الشمس الآن؟':'راجعي مكان القمر في كل طور: جهة الشمس، أم على جانبك، أم في عكسها؟',hint:'عندما يصبح القمر بدرًا، أين تكون الشمس؟',
 model:'الشمس تضيء نصف القمر دائمًا. عندما يكون القمر في جهة الشمس لا نرى وجهه المضيء فهو محاق، وعندما يكون على الجانب نرى نصفه فهو تربيع، وعندما يكون في عكس جهة الشمس نرى وجهه المضيء كله فهو بدر.',more:'عندما حرّكتِ ساعات الليل، لماذا بقي النجم القطبي في مكانه؟'};
/* ---------- اكشفي خطأ الروبوت (وضع الغرفة) ---------- */
/* t: الكلام، w: الجزء الخاطئ، f: التصحيحات والأول هو الصحيح، o: الأدلة [الاسم، الموضع، نصف القطر، صحيح؟، التعليق] */
const LIES=[
 {t:'القمر يضيء بنفسه، ولهذا نراه في الليل.',w:'يضيء بنفسه',f:['يعكس ضوء الشمس','يأخذ ضوءه من الأرض','يخزّن الضوء في النهار'],h:'انظري إلى القمر: هل هو مضيء من كل جهاته؟',
  o:[['نصف القمر المظلم',[-.1,2,-.08],.2,1,'النصف البعيد عن الشمس مظلم. لو كان القمر يضيء بنفسه لأضاء كله.'],['لون الشمس',[.8,2.4,-.08],.2,0,'لون الشمس لا يخبرنا من أين يأتي ضوء القمر.'],['حجم الأرض',[-.72,2.2,-.08],.16,0,'حجم الأرض لا علاقة له بضوء القمر.']],
  d(s){G.sunball(s.o[1][1],.2);G.ball(s.o[0][1],.2,'moon',{B:basis([.12,-.3,1]),sun:s.o[1][1]});G.ball(s.o[2][1],.15,'earth',{B:spinB(.4,now*.3),sun:s.o[1][1]})}},
 {t:'المشتري أكبر كواكب المجموعة الشمسية.',h:'قارني بين الكواكب التي أمامك.',
  o:[['حجم المشتري',[-.12,2.3,-.08],.33,1,'المشتري أكبر من كل كوكب آخر أمامك، والأرض صغيرة جدًا بجانبه.'],['حلقات زحل',[.78,2.5,-.08],.24,0,'الحلقات تجعل زحل يبدو أعرض، لكن جسم الكوكب نفسه أصغر من المشتري.'],['لون الأرض',[-.7,2.1,-.08],.08,0,'اللون لا يخبرنا بالحجم.']],
  d(s){const l={dir:[.5,-.7,.5]};G.ball(s.o[0][1],.33,'jupiter',{B:spinB(.1,now*.4),...l});G.ball(s.o[1][1],.27,'saturn',{B:spinB(.4,now*.4),...l});G.rings(s.o[1][1],.27,basis([.25,-.35,.9]),l);G.ball(s.o[2][1],.035,'earth',{B:spinB(.4,now*.4),...l})}},
 {t:'يأتي فصل الصيف عندما تقترب الأرض من الشمس.',w:'تقترب الأرض من الشمس',f:['يميل نصفنا من الأرض نحو الشمس','تدور الأرض بسرعة أكبر','يقترب القمر من الأرض'],h:'انظري إلى محور الأرض: هل هو مستقيم أم مائل؟',
  o:[['محور الأرض المائل',[.38,2.1,-.06],.26,1,'محور الأرض مائل، فيستقبل النصف المائل نحو الشمس أشعة أكثر مباشرة، ويكون فيه الصيف.'],['بُعد الأرض عن الشمس',[-.17,2.2,-.3],.1,0,'لو كان البُعد هو السبب لجاء الصيف في نصفي الأرض معًا. والأرض أقرب إلى الشمس في يناير، وهو شتاء عندنا!'],['حجم الشمس',[-.78,2.4,-.06],.2,0,'حجم الشمس لا يتغير بين الصيف والشتاء.']],
  d(s){const S=s.o[2][1],E=s.o[0][1],n=V.norm([-.4,-.08,.91]);G.sunball(S,.2);G.ball(E,.23,'earth',{B:globe(n,[Math.cos(now*.4),Math.sin(now*.4),0],0),sun:S});G.tube(V.sub(E,V.mul(n,.36)),V.add(E,V.mul(n,.36)),.011,'#ff7a4d',{flat:1});for(const z of[-.1,0,.1])G.arrow([-.48,2.25,-.06+z],[.06,2.12,-.06+z],.011,'#ffb52e');G.tube([-.78,2.4,-.36],[.38,2.1,-.36],.006,'#ffffff',{flat:1,a:.8})}},
 {t:'يحدث كسوف الشمس عندما تقع الأرض بين الشمس والقمر.',w:'تقع الأرض بين الشمس والقمر',f:['يقع القمر بين الشمس والأرض','تقع الشمس بين الأرض والقمر','يبتعد القمر عن الأرض'],h:'من الذي يقف في الوسط أمامك؟',
  o:[['ظل القمر على الأرض',[-.32,2.12,-.08],.16,1,'القمر في الوسط، وظله يسقط على الأرض. من يقف داخل الظل يرى الشمس محجوبة.'],['وهج الشمس',[.82,2.4,-.08],.2,0,'وهج الشمس لا يتغير. انظري إلى ترتيب الأجسام الثلاثة.'],['نصف الأرض المظلم',[-.9,2.2,-.08],.14,0,'هذا هو الليل، وهو موجود كل يوم حتى بلا كسوف.']],
  d(s){const S=s.o[1][1],M=[.02,2.12,-.08],E=[-.7,2.1,-.08];G.sunball(S,.2);G.ball(M,.085,'moon',{B:basis([.1,-.3,1]),sun:S});G.ball(E,.2,'earth',{B:spinB(.4,.6),sun:[2,1.6,0]});G.cone(M,V.add(E,[.17,-.05,0]),.085,'#1b2145',.6);G.ball(V.add(E,[.165,-.105,0]),.032,'white',{col:'#0b0e14'})}},
 {t:'الشمس نجم يصدر ضوءه بنفسه.',h:'أي جسم أمامك ليس له جانب مظلم؟',
  o:[['سطح الشمس المضيء كله',[.05,2.4,-.08],.3,1,'الشمس مضيئة من كل جهة، أما الأرض والقمر فلهما جانب مظلم.'],['نصف الأرض المضيء',[-.72,2.1,-.08],.16,0,'هذا الضوء وصل إلى الأرض من الشمس، والأرض لم تصدره.'],['فوهات القمر',[.72,2,-.08],.1,0,'الفوهات تخبرنا بما اصطدم بالقمر، ولا تخبرنا بمصدر الضوء.']],
  d(s){const S=s.o[0][1];G.sunball(S,.3);G.ball(s.o[1][1],.15,'earth',{B:spinB(.4,now*.3),sun:S});G.ball(s.o[2][1],.09,'moon',{B:basis([.1,-.3,1]),sun:S})}},
 {t:'المريخ أحمر لأنه شديد الحرارة.',w:'لأنه شديد الحرارة',f:['بسبب الصدأ في تربته','لأن براكينه مشتعلة الآن','لأنه أقرب الكواكب إلى الشمس'],h:'انظري إلى قطب المريخ. ما هذا اللون؟',
  o:[['الجليد الأبيض عند القطب',[.02,2.1,.2],.14,1,'في المريخ جليد عند قطبيه، والجليد لا يبقى في مكان شديد الحرارة.'],['لون السطح الأحمر',[0,2.1,-.16],.22,0,'اللون هو ما نريد تفسيره، وليس دليلًا على الحرارة.'],['قمر المريخ',[.68,2.1,-.02],.08,0,'وجود قمر لا يخبرنا بحرارة السطح.']],
  d(){const p=[0,2.1,-.08],n=V.norm([.08,-.42,.9]),b=basis(n),l={dir:[.4,-.75,.5]};G.ball(p,.32,'mars',{B:b,...l});G.blob(V.add(p,V.mul(n,.285)),[.13,.13,.045],'#ffffff',1,b);G.ball([.68,2.1,-.02],.05,'mercury',{B:spinB(.2,now*.3),...l})}}];
const A20={id:20,extra:1,room:1,back:.95,tapOnly:1,title:'اكشفي خطأ الروبوت',skill:'التقويم',who:'ثنائي',min:15,line:'بلا بطاقة: روبوت واثق يخطئ أحيانًا، والدليل في غرفتك',
 intro:'في غرفتك روبوت اسمه «واثق». يتكلم بثقة كبيرة، لكن بعض كلامه خاطئ! احكمي على كل معلومة، ثم أثبتي حكمك بدليل من المشهد.',warn:'ارفعي الجوال أمامك وحرّكيه يمينًا ويسارًا لتري الروبوت والأدلة. ليست كل معلوماته خاطئة، فانتبهي.',
 reset(){this.ord=shuffle(LIES.length);this.n=0;this.st='';this.ok1=0;this.miss=0;this.mood=0;this.mt=0;this.won=[0,0];this.pick=-1;hush()},leave(){hush()},dim(){return .8},
 get c(){return LIES[this.ord[this.n]]},
 seek(){return{p:[0,2.1,.1],n:'الروبوت'}},
 head(){return`<div class="dots">${this.ord.map((_,i)=>`<i class="${i<this.n?'d':i===this.n?'n':''}"></i>`).join('')}</div>`},
 put(h){const e=$('rb');if(e){e.innerHTML=h;sheet.scrollTop=0}},feel(m,t=2){this.mood=m;this.mt=t},
 say2(k){const c=this.c;if(!c.w||!k)return`<p class="say">«${c.t}»</p>`;const[a,b]=c.t.split(c.w);return`<p class="say">«${a}${k===1?`<mark>${c.w}</mark>`:`<span class="fixed">${c.f[0]}</span>`}${b}»</p>`},
 ask(){this.st='ask';this.miss=0;this.pick=-1;this.feel(1,2.5);this.put(this.head()+`<p class="s" style="margin:0">يقول واثق:</p>${this.say2()}<div class="row"><button id="y" class="ga">كلامه صحيح</button><button id="x" class="gb">فيه خطأ</button></div><p class="s" id="nt" role="status">انظري إلى المشهد قبل أن تحكمي.</p>${arVoice()?'<button id="say" style="width:100%">استمعي إلى الروبوت</button>':''}`);$('y').onclick=()=>this.judge(0);$('x').onclick=()=>this.judge(1);if($('say'))$('say').onclick=()=>{this.feel(1,4);speak(this.c.t)}},
 judge(x){hush();if(x!==(this.c.w?1:0)){this.miss=1;navigator.vibrate?.([20,40,20]);set('nt','راجعي حكمك. '+this.c.h);return}this.proof()},
 proof(){this.st='proof';scanId=null;const o=shuffle(3);this.put(this.head()+this.say2()+`<h2>${this.c.w?'أحسنتِ، في كلامه خطأ. ما الدليل؟':'أحسنتِ، كلامه صحيح. ما الدليل؟'}</h2><div class="opts">${o.map(i=>`<button data-e="${i}">${this.c.o[i][0]}</button>`).join('')}</div><p class="s" id="nt" role="status">المسي الدليل في المشهد، أو اختاريه من هنا.</p>`);sheet.querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>this.scan(+b.dataset.e))},
 targets(){return this.st==='proof'?this.c.o.map((q,i)=>({id:i,p:q[1],r:q[2]})):[]},
 scan(i){if(this.st!=='proof')return;const q=this.c.o[i];if(!q[3]){this.miss=1;set('nt',q[4]);return}this.pick=i;navigator.vibrate?.(25);if(this.c.w){this.feel(2,3);this.fix()}else{this.feel(3,3);this.end()}},
 fix(){this.st='fix';const o=shuffle(3),c=this.c;this.put(this.head()+`<div class="box">${c.o[this.pick][4]}</div>${this.say2(1)}<h2>صحّحي كلام الروبوت:</h2><div class="opts">${o.map(i=>`<button data-f="${i}">${c.f[i]}</button>`).join('')}</div><p class="s" id="nt" role="status"></p>`);sheet.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{if(+b.dataset.f){this.miss=1;b.disabled=true;set('nt','هذا لا يتفق مع الدليل. اقرئيه مرة أخرى.')}else{this.feel(3,3);this.end()}})},
 end(){this.st='end';const c=this.c;if(!this.miss)this.ok1++;this.won[c.w?0:1]++;if(this.won[0]===LIES.filter(q=>q.w).length)flow.goal(0);if(this.won[1]===LIES.filter(q=>!q.w).length)flow.goal(1);const l=this.n===LIES.length-1;
  this.put(this.head()+`<span class="tag" style="background:#1d6b4f">${c.w?'صحّحتِ الروبوت':'أيّدتِه بدليل'}</span>${this.say2(2)}${c.w?'':`<p>${c.o[this.pick][4]}</p>`}${l?`<div class="box">حكمتِ على ${this.ok1} من ${LIES.length} من أول محاولة. يقول واثق: «تعلمت منكِ أن أطلب الدليل قبل أن أتكلم.»</div>`:'<button class="go" id="gn" style="width:100%;margin-bottom:8px">المعلومة التالية</button>'}`);if(!l)$('gn').onclick=()=>{this.n++;this.ask()}},
 tick(dt){if(this.mt>0){this.mt-=dt;if(this.mt<=0)this.mood=this.st==='end'?3:0}},
 bot(p,s){const m=this.mood,z=p[2]+.02*Math.sin(now*2.2),sh=m===2?.012*Math.sin(now*45):0,at=(x,y,h)=>[p[0]+sh+x*s,p[1]+y*s,z+h*s],col=['#4fd6e8','#4fd6e8','#ff5436','#57d39b'][m],l={dir:[.4,-.75,.5]},hop=m===3?.12*Math.abs(Math.sin(now*6)):0,A=(x,y,h)=>at(x,y,h+hop);
  G.glow(A(0,0,-1.25),.55*s,'#4fd6e8',.6);G.blob(A(0,0,-.55),[.42*s,.36*s,.5*s],'#e9ecef',1);G.ball(A(0,-.36,-.5),.1*s,'white',{col});
  G.box(A(0,0,.35),[.56*s,.36*s,.4*s],'#f6f3ea');G.box(A(0,-.36,.35),[.46*s,.02*s,.29*s],'#18242a');for(const x of[-1,1]){G.tube(A(.56*x,0,.35),A(.68*x,0,.35),.16*s,'#d8431f');const up=m===3?.55:m===1?.12*Math.sin(now*8+x):-.45;G.tube(A(.4*x,0,-.35),A(.85*x,-.1,-.35+up),.075*s,'#b8c0c5');G.ball(A(.85*x,-.1,-.35+up),.12*s,'white',{col:'#d8431f'})}
  const bl=!calm&&(now%3.4)<.12&&m<2?.15:1;for(const x of[-.2,.2])G.blob(A(x,-.4,.42),[.085*s,.02*s,.1*s*bl],col,1);const mo=m===1?.03+.05*Math.abs(Math.sin(now*13)):m===3?.05:.02;G.box(A(0,-.4,.2),[(m===2?.1:.17)*s,.012*s,mo*s],col);
  G.tube(A(0,0,.75),A(0,0,1),.025*s,'#8c959c');G.ball(A(0,0,1.05),.075*s,'white',{col:m===2?'#ff5436':'#ffc93d'})},
 draw(){if(mode!=='ar')G.points('room',[0,0,0],8,eqB(6.7),.025,.6);const P=stepNow?.part;if(!P||!this.st){this.bot([0,2.1,.05],.3);return}this.bot([-.42,2.3,.3],.17);const c=this.c;c.d(c);
  if(this.st==='proof'||this.pick>=0)c.o.forEach((q,i)=>{if(this.st==='proof'||i===this.pick)G.label('o'+i,V.add(q[1],[0,0,-q[2]-.13-[0,.09,.19][i]]),q[0],i===this.pick?'ok':'')});if(this.mood===1)G.label('w',[-.08,2.3,.36],'...');if(this.mood===2)G.label('w',[-.08,2.3,.36],'أوه! أخطأت','hot');if(this.mood===3)G.label('w',[-.08,2.3,.36],'شكرًا لكِ','ok')},
 steps:[{k:'explore',part:1,q:'هل تصدقين واثق؟',goals:['أربعة أخطاء كشفتِها','معلومتان أيّدتِهما بدليل'],ui:'<div id="rb"></div>',init(){const A=A20;A.reset();recenter=true;look=[0,0];A.ask()}},
  {k:'write',q:'دورك: اخدعي زميلتك!',ph:'معلومة خاطئة عن الفضاء، ثم الدليل الذي يكشفها'},
  {k:'one',id:'c',ok:1,q:'سألتِ برنامج ذكاء اصطناعي، فأجابك بثقة كبيرة. ماذا تفعلين؟',opts:['أصدقه لأنه واثق','أبحث عن دليل أو مصدر موثوق وأقارن','أسأله: هل أنت متأكد؟ ثم أصدقه']},
  {k:'why',q:'لماذا؟',opts:[['لأن الروبوت كان واثقًا حتى وهو مخطئ، والدليل هو الذي كشف الخطأ.'],['لأن الروبوت يخطئ دائمًا.','بعض معلوماته كانت صحيحة وأيّدتِها أنتِ. الحكم يكون بالدليل في كل مرة.'],['لأن الروبوت لا يعرف الفضاء.','عرف بعض الحقائق وأخطأ في غيرها. ما الذي ساعدك على التمييز؟']]}],
 fb:['حكمتِ على الكلام بالدليل، لا بثقة من يقوله.','ارجعي إلى الروبوت وانتبهي: ما الذي كشف خطأه كل مرة؟'],near:()=>'هل كانت ثقة الروبوت تعني أن كلامه صحيح؟',hint:'انتبهي هذه المرة: ما الذي يكشف الخطأ، ثقة الروبوت أم المشهد؟',
 model:'الثقة في الكلام ليست دليلًا على صحته. أقارن المعلومة بما ألاحظه وبمصدر موثوق مثل الكتاب، ثم أحكم. وبرامج الذكاء الاصطناعي مفيدة، لكنها قد تخطئ وهي واثقة.',more:'اسألي برنامج ذكاء اصطناعي، مع معلمتك، سؤالًا من هذا الفصل، ثم راجعي إجابته بالكتاب.'};
/* ---------- أربعة أنشطة تكمل موضوعات الكتاب: الطيف، والمنظاران، وسطح القمر، والمذنبات والنيازك ---------- */
const SEA=[[-16,33,19,15],[17,28,11,9],[31,8,14,10],[59,17,8,6],[51,-8,9,12],[35,-15,6,6],[-17,-21,12,10],[-39,-24,7,6],[-57,18,15,27],[0,56,30,3.5],[-23,-9,8,6],[147,27,6,5],[-93,-19,5,5]];
const inSea=(a,b)=>SEA.some(([x,y,p,q])=>((a-x)/p)**2+((b-y)/q)**2<1.05);
PAINT.moonmap=c=>{const X=a=>(a+180)/360*1024,Y=b=>(90-b)/180*512,r=rnd(31);c.fillStyle='#d6d1c6';c.fillRect(0,0,1024,512);PAINT.blobs(c,['#cbc5b9','#dfdbd1'],60,14,30,17);
 for(const[a,b,p,q]of SEA){c.fillStyle='#6f6d6e';c.beginPath();c.ellipse(X(a),Y(b),p/360*1024,q/180*512,0,0,7);c.fill()}
 for(let i=0;i<520;i++){const a=r()*360-180,b=r()*160-80,s=2+r()*r()*10;if(inSea(a,b)&&i%14)continue;c.fillStyle='#efebe2';c.beginPath();c.arc(X(a),Y(b),s+1.6,0,7);c.fill();c.fillStyle=inSea(a,b)?'#5f5d5e':'#a9a498';c.beginPath();c.arc(X(a)+1,Y(b)+1,s,0,7);c.fill()}
 for(const[a,b,s]of[[-11,-43,8],[-20,10,7]]){c.strokeStyle='#f4f1ea';c.lineWidth=2;for(let i=0;i<11;i++){const t=i*.571;c.beginPath();c.moveTo(X(a),Y(b));c.lineTo(X(a)+Math.cos(t)*s*6,Y(b)+Math.sin(t)*s*5);c.stroke()}c.fillStyle='#f7f4ee';c.beginPath();c.arc(X(a),Y(b),s+2,0,7);c.fill();c.fillStyle='#98938a';c.beginPath();c.arc(X(a),Y(b),s,0,7);c.fill()}};
const GEO=[['مرتفعات القمر',12,-12,'فوهات كثيرة ومتزاحمة'],['بحار القمر',-16,36,'منبسطة وفوهاتها قليلة'],['فوهة تيخو',-11,-43,'حفرة صنعها نيزك']];
const A23={id:23,extra:1,title:'جيولوجية القمر',skill:'التفسير',who:'ثنائي',min:10,line:'افحصي سطح القمر، ثم اصنعي بحرًا بيديك',size:2.9,orig:[0,0,.4],pitch:.7,yaw:0,
 intro:'انظري إلى البدر: ترين مناطق فاتحة وبقعًا داكنة. كان الناس يظنون سطح القمر أملس. افحصيه بنفسك، ثم فسّري ما ترين.',
 reset(){this.lon=0;this.on=-1;this.cr=[];this.rock=null;this.lava=0;this.flow=0},
 B(){return globe([0,.68,.733],[0,-.733,.68],-this.lon)},
 at(a,b,r=.72){const B=this.B(),x=Math.cos(b*D2R)*Math.cos(a*D2R),y=Math.cos(b*D2R)*Math.sin(a*D2R),z=Math.sin(b*D2R);return V.add([0,0,.78],V.mul(V.add(V.add(V.mul(B[0],x),V.mul(B[1],y)),V.mul(B[2],z)),r))},
 spin(v){this.lon=clamp(v,-180,180);if($('ln'))$('ln').value=this.lon;set('lnv',Math.abs(this.lon)<70?'الجانب القريب':'الجانب البعيد')},
 targets(){return stepNow?.part===1&&Math.abs(this.lon)<65?GEO.map((g,i)=>({id:i,p:this.at(g[1],g[2]),r:i===2?.07:.13})):[]},
 scan(i){this.on=i;flow.goal(i);const g=GEO[i];win(g[0],g[3],(x,S)=>{const r=rnd(9+i),sea=i===1;x.fillStyle=sea?'#6f6d6e':'#d6d1c6';x.fillRect(0,0,S,S);const hole=(a,b,s)=>{x.fillStyle='#f1ede4';x.beginPath();x.arc(a,b,s+3,0,7);x.fill();x.fillStyle=sea?'#4f4d4f':'#9a958a';x.beginPath();x.arc(a+2,b+2,s,0,7);x.fill()};
   if(i===2){x.strokeStyle='#fff';x.lineWidth=5;for(let k=0;k<12;k++){x.beginPath();x.moveTo(92,92);x.lineTo(92+Math.cos(k*.52)*130,92+Math.sin(k*.52)*130);x.stroke()}hole(92,92,44);x.fillStyle='#cfcabf';x.beginPath();x.arc(92,92,9,0,7);x.fill()}else for(let k=0;k<(sea?3:26);k++)hole(r()*S,r()*S,sea?5+r()*5:6+r()*15)})},
 hit(x,y){if(this.rock||Math.hypot(x,y)>1.05||this.lava>0&&this.lava<1)return;if(this.cr.length>26)this.cr.splice(3,1);this.rock={x,y,z:1.7,s:this.lava?.045:.07+Math.random()*.07}},
 tap(x,y){if(stepNow?.part===2)this.hit(x,y)},
 tick(dt){const k=this.rock;if(k){k.z-=dt*2.4;if(k.z<=.03){this.cr.push([k.x,k.y,k.s,this.lava>=1]);this.rock=null;const old=this.cr.filter(c=>!c[3]).length,nw=this.cr.filter(c=>c[3]&&Math.hypot(c[0],c[1])<.62).length;if(!this.lava){set('nt',old<4?`سقط نيزك فصنع فوهة. الفوهات: ${old}`:'امتلأ السطح بالفوهات. الآن أطلقي اللابة.');if(old>=4){flow.goal(0);$('lv').disabled=false}}else if(nw>=2){flow.goal(2);set('nt','ظهرت فوهات قليلة جديدة فوق البحر. قارني: أين الفوهات أكثر؟')}}}
  if(this.flow&&this.lava<1){this.lava=Math.min(1,this.lava+dt/4);if(this.lava>=1){flow.goal(1);set('nt','بردت اللابة فصارت سهلًا داكنًا منبسطًا. أسقطي نيزكين جديدين فوقه.')}}},
 draw(){if(stepNow?.part===2)return this.patch();const c=[0,0,.78];G.shadow(0,0,.8);G.ball(c,.72,'moonmap',{B:this.B(),dir:[-.3,-1,.9],col:'#e4e0d8'});if(stepNow?.k==='explore')for(const t of this.targets()){const n=V.norm(V.sub(t.p,c)),on=this.on===t.id;G.ring(V.add(t.p,V.mul(n,.012)),t.r,.018,on?'#57d39b':'#ff5c29',{B:basis(n)});G.label('g'+t.id,V.add(t.p,V.mul(n,.05)),on?GEO[t.id][0]:String(t.id+1),on?'ok':'hot')}},
 patch(){const L=this.lava;G.disc([0,0,.002],1.14,'#8d887d');G.disc([0,0,.012],1.1,'#d6d1c6');G.land([0,0,.016],.66,'#f1ede4',2);G.land([0,0,.02],.61,'#a9a498',2.6);
  const hole=(q,z)=>G.hole([q[0],q[1],z],q[2]*1.42,q[3]&&Math.hypot(q[0],q[1])<.62?'#8d8a8c':'#d9d4c9');
  this.cr.filter(q=>!q[3]).forEach((q,i)=>hole(q,.026+i*.0008));
  if(L>0){const heat=clamp((1-L)*2.2,0,1),c=V.mix(hex('#5d5b5e'),hex('#ff6a1f'),heat);G.land([0,0,.056],.62*Math.min(1,L*1.8),c,3);if(heat>.1)G.glow([0,0,.1],.6*heat,'#ff7a2a',.4)}
  this.cr.filter(q=>q[3]).forEach((q,i)=>hole(q,.062+i*.0008));
  const k=this.rock;if(k){const p=[k.x+k.z*.25,k.y+k.z*.1,k.z];G.ball(p,k.s*.75,'mercury',{B:spinB(.3,now*4),dir:[-.4,-.5,1]});G.cone(p,V.add(p,[.12,.05,.5]),k.s*.7,'#ffb04a',.45)}
  G.label('lo',[0,.42,.08],L>=1?'بحر قمري':'منطقة منخفضة',L>=1?'ok':'');G.label('hi',[.2,-.92,.05],'منطقة مرتفعة')},
 steps:[{k:'one',id:'p',pre:'c',q:'ما البقع الداكنة التي نراها على وجه القمر؟',sub:'توقعي قبل الفحص.',opts:['بحار فيها ماء','لابة بركانية بردت في مناطق منخفضة','ظل الأرض على القمر']},
  {k:'explore',part:1,q:'صوّبي نحو كل دائرة أو المسيها، وقارني عدد الفوهات.',goals:['المنطقة الفاتحة','المنطقة الداكنة','فوهة كبيرة'],ui:slide('ln',-180,180,1,0,'دوّري القمر'),init(){const A=A23;A.on=-1;$('ln').oninput=e=>A.spin(+e.target.value);A.spin(0)}},
  {k:'explore',part:2,q:'اصنعي بحرًا قمريًا: نيازك، ثم لابة، ثم نيازك جديدة.',goals:['أربع فوهات','لابة تبرد','نيزكان فوق البحر'],ui:'<div class="row t"><button id="mt">أسقطي نيزكًا</button><button id="lv" class="go" disabled>أطلقي اللابة</button></div><p class="s" id="nt" role="status">المسي السطح لتختاري مكان السقوط.</p>',
   init(){const A=A23;A.cr=[];A.rock=null;A.lava=A.flow=0;let n=0;const P=[[-.25,.12],[.75,-.4],[.28,-.2],[-.78,.35],[.1,.3],[-.7,-.5]];$('mt').onclick=()=>{if(A.rock)return;const p=A.lava>=1?[[.2,.12],[-.24,-.18],[.05,-.36]][n%3]:P[n%6];n++;A.hit(p[0]+(Math.random()-.5)*.12,p[1]+(Math.random()-.5)*.12)};$('lv').onclick=e=>{e.currentTarget.disabled=true;A.flow=1;set('nt','تندفع اللابة من باطن القمر وتملأ المنطقة المنخفضة.')}}},
  {k:'one',id:'c',ok:1,q:'بعد التجربة: ما البقع الداكنة؟',opts:['بحار فيها ماء','لابة بركانية بردت في مناطق منخفضة','ظل الأرض على القمر']},
  {k:'map',id:'m',ok:[0,1,2],q:'سمّي كل معلم من وصفه.',items:['منطقة جبلية فاتحة عمرها 4.5 بلايين سنة تقريبًا','منطقة منبسطة قاتمة','حفرة نتجت عن سقوط نيزك'],opts:['مرتفعات','بحر','فوهة']},
  {k:'why',q:'ما الدليل على أن اللابة غطّت المناطق الداكنة؟',opts:[['المناطق الداكنة منبسطة وفوهاتها قليلة، لأن اللابة غطّت الفوهات القديمة تحتها.'],['لونها يشبه لون الماء العميق.','اللون وحده لا يكفي، ولا يوجد ماء سائل على سطح القمر. قارني عدد الفوهات.'],['النيازك لا تسقط على المناطق الداكنة.','أسقطتِ نيزكين على البحر فظهرت فوهات. لماذا كانت أقل من فوهات المرتفعات؟']]}],
 fb:['فسّرتِ شكل السطح بعدد الفوهات، وهذه طريقة العلماء نفسها.','عودي إلى تجربتك: ماذا حدث للفوهات القديمة عندما وصلت اللابة؟'],near:a=>a.c!==1?'سمّيت «بحارًا» لأنها بدت كذلك من بعيد. ما الذي ملأ المنطقة المنخفضة في تجربتك؟':'راجعي الوصف: أيها جبلي فاتح؟ وأيها منبسط قاتم؟',hint:'قارني نافذة المنطقة الفاتحة بنافذة المنطقة الداكنة: أين الفوهات أكثر؟',
 model:'البقع الداكنة هي بحار القمر، وليس فيها ماء. اندفعت لابة من باطن القمر وبردت في المناطق المنخفضة، فغطّت الفوهات القديمة وصار السطح منبسطًا قاتمًا. أما المناطق الفاتحة فهي مرتفعات القمر، وهي أقدم وفوهاتها أكثر.',more:'دوّري القمر إلى جانبه البعيد. ماذا تلاحظين على عدد البحار هناك؟'};

const CS=[.38,0,.4],CP=t=>{const r=.58/(1+.62*Math.cos(t));return{r,p:[CS[0]+r*Math.cos(t),CS[1]+r*Math.sin(t),CS[2]]}};
const ROCK=[['نيزك حديدي',-.75,'#6f7378','ينجذب بقوة'],['نيزك صخري',0,'#7a5a45','انجذابه ضعيف جدًا'],['صخري حديدي',.75,'#98805c','ينجذب، وهو نادر جدًا']];
const A24={id:24,extra:1,title:'صائدة المذنبات',skill:'التقويم',who:'ثنائي',min:10,line:'لاحقي ذيل المذنب، ثم افحصي النيازك',size:3.45,orig:[.08,.2,.4],pitch:.5,yaw:0,
 intro:'قالت زميلتك: «ذيل المذنب مثل دخان السيارة، يكون خلفه دائمًا». هل كلامها صحيح؟ لاحقي مذنبًا واحكمي.',
 reset(){this.t=-Math.PI;this.mg=[0,-.75];this.near1=-1},
 go(t){this.t=clamp(t,-Math.PI,Math.PI);t=this.t;if($('ct'))$('ct').value=t;set('ctv',Math.abs(t)<.35?'أقرب نقطة':Math.abs(t)>2.6?'بعيد عن الشمس':t<0?'يقترب':'يبتعد');if(t>-1.9&&t<-.5)flow.goal(0);if(Math.abs(t)<.2)flow.goal(1);if(t>.5&&t<1.9)flow.goal(2);
  const T=this.tail();win(null);if(T>=.1)set('ctv',$('ctv').textContent+(T<.5?'، ذيل قصير':'، ذيل طويل'));this.say(t,T)},
 say(t,T){const e=$('cs');if(!e)return;const all=[0,1,2].every(i=>flow.got[i]);e.innerHTML=(T<.1?'المذنب بعيد عن الشمس، فلا ذيل له تقريبًا.'+(t<0?' اسحبيه نحوها.':''):Math.abs(t)<.35?'المذنب في أقرب نقطة: ذيله أطول ما يكون، ويمتد إلى جانبه.':t<0?'المذنب يقترب من الشمس: ذيله يميل إلى <b>الخلف</b>.':'المذنب يبتعد عن الشمس: ذيله يميل إلى <b>الأمام</b>.')+(all?'<br><b>الخلاصة:</b> الرياح الشمسية تدفع الذيل، فيتجه دائمًا بعيدًا عن الشمس.':'')},
 tail(){const q=clamp((Math.abs(this.t)-2.55)/.5,0,1);return .74*Math.pow(.358/CP(this.t).r,.75)*(1-q*q*(3-2*q)*.93)},
 mag(x,y){this.mg=[clamp(x,-1.2,1.2),clamp(y,-.95,.6)];let b=-1;ROCK.forEach((r,i)=>{if(Math.hypot(this.mg[0]-r[1],this.mg[1]-.15)<.42)b=i});if(b!==this.near1){this.near1=b;if(b>=0){flow.goal(b);win(ROCK[b][0],ROCK[b][3])}}},
 grabs(){return stepNow?.part===2?[{p:[...this.mg,.2],r:.16,drag:(x,y)=>this.mag(x,y)}]:[{p:CP(this.t).p,r:.12,drag:(x,y)=>{const a=Math.atan2(y-CS[1],x-CS[0]);if(Math.abs(a-this.t)<2.5)this.go(a)}}]},
 draw(){if(stepNow?.part===2)return this.lab();const t=stepNow?.part===1?this.t:((now*.45)%TAU)-Math.PI,{p}=CP(t),o=this.t;this.t=t;const L=this.tail();this.t=o;
  if(anchored)G.disc([.12,0,.004],1.42,'#0c1526',.7);for(let i=0;i<80;i++)G.ball(CP(i/80*TAU).p,.01,'white',{col:'#8fb0c4'});G.sunball(CS,.17);G.shadow(CS[0],0,.3);G.shadow(p[0],p[1],.12);
  if(stepNow?.part===1)for(let i=0;i<8;i++){const a=i/8*TAU+.2,q=.24+((now*.25+i*.13)%1)*.14;G.arrow(V.add(CS,pol(q,a)),V.add(CS,pol(q+.13,a)),.007,'#ffc93d')}
  const d=V.norm(V.sub(p,CS));if(L>.05&&stepNow?.id!=='p'){const e=V.add(p,V.mul(d,L));const e2=V.add(p,V.mul(d,L*1.5));G.tail(p,e2,.17+L*.3,'#5aa8ff',1);G.tail(p,e2,.1+L*.2,'#8cc8ff',1);G.tail(p,V.add(p,V.mul(d,L*1.3)),.06+L*.13,'#fff3da',1);G.label('tl',V.add(e,V.mul(d,.1)),'الذيل')}
  G.rock(p,[.062,.052,.05],'#cfe2f0',basis([.3,.5+now%1*0,1]));G.glow(p,.1+L*.2,'#bfe6ff',.75);
  if(stepNow?.part===1){const n=CP(t+.03).p,m=V.norm(V.sub(n,p)),D=V.len(V.sub(p,CS));G.arrow(V.add(p,V.mul(m,.1)),V.add(p,V.mul(m,.42)),.014,'#57d39b');G.label('mv',V.add(p,V.mul(m,.6)),'اتجاه الحركة','ok');
   /* الرياح الشمسية بين الشمس والمذنب */ for(let i=0,k=Math.max(1,Math.round((D-.3)/.24));i<k;i++){const q=.22+((now*.3+i/k)%1)*Math.max(.02,D-.44);if(D>.5)G.arrow(V.add(CS,V.mul(d,q)),V.add(CS,V.mul(d,q+.13)),.012,'#ffd75e')}if(Math.abs(t)>1.2)G.label('sn',V.add(CS,[0,0,.24]),'الشمس')}},
 lab(){G.disc([0,.1,.004],1.25,'#c9a878');const m=this.mg;ROCK.forEach((r,i)=>{const on=this.near1===i,k=[.42,.03,.24][i],b=[r[1],.15,.13],p=on?V.add(b,V.mul(V.sub([m[0],m[1],.13],b),k)):b,w=[[.21,.17,.16],[.24,.19,.17],[.2,.21,.17]][i];
   G.shadow(p[0],p[1],.2);G.rock(p,w,r[2],basis([.3+i*.4,.5,1]));G.rock(V.add(p,[.09,-.07,.04]),[.13,.11,.11],r[2]);G.rock(V.add(p,[-.1,.04,.05]),[.11,.12,.1],r[2]);if(i===2)for(const[x,y]of[[.02,-.15],[-.08,-.1],[.13,-.13]])G.ball(V.add(p,[x,y,.1]),.036,'white',{col:'#dfe3e6'});if(i===0)G.glow(V.add(p,[-.03,-.05,.1]),.08,'#ffffff',.35);G.label('rk'+i,[r[1],.15,.5],on?r[0]:`عينة ${i+1}`,on?'ok':'')});
  const z=.12;for(const s of[-1,1]){G.box([m[0]+s*.11,m[1]-.07,z],[.05,.13,.055],s<0?'#d8431f':'#2f5fc4');G.box([m[0]+s*.11,m[1]+.09,z],[.052,.04,.058],'#e9edf0')}G.box([m[0]-.08,m[1]-.22,z],[.08,.05,.055],'#d8431f');G.box([m[0]+.08,m[1]-.22,z],[.08,.05,.055],'#2f5fc4');G.label('mg',[m[0],m[1]-.46,z],'اسحبي المغناطيس')},
 steps:[{k:'one',id:'p',pre:'c',q:'إلى أي جهة يتجه ذيل المذنب في رأيك؟',opts:['خلفه دائمًا، عكس اتجاه حركته','بعيدًا عن الشمس دائمًا','نحو الشمس دائمًا']},
  {k:'explore',part:1,q:'اسحبي المذنب حول الشمس، وقارني اتجاه الذيل باتجاه الحركة.',goals:['وهو يقترب','أقرب نقطة','وهو يبتعد'],ui:slide('ct',-3.14,3.14,.01,-3.14,'رحلة المذنب')+'<div class="box" id="cs" role="status" style="min-height:5.7em;margin-bottom:6px"></div>',how:'الأصفر: الرياح الشمسية. الأخضر: اتجاه الحركة.',init(){const A=A24;$('ct').oninput=e=>A.go(+e.target.value);A.go(-Math.PI)}},
  {k:'explore',part:2,q:'وصلت إلى مختبرك ثلاث عينات سقطت من الفضاء. قرّبي المغناطيس من كل عينة.',goals:['العينة 1','العينة 2','العينة 3'],ui:slide('mx',-1.1,1.1,.01,0,'موضع المغناطيس'),init(){const A=A24;A.mg=[0,-.75];A.near1=-1;$('mx').oninput=e=>A.mag(+e.target.value,-.18)}},
  {k:'one',id:'c',ok:1,q:'بعد المتابعة: إلى أي جهة يتجه الذيل؟',opts:['خلفه دائمًا، عكس اتجاه حركته','بعيدًا عن الشمس دائمًا','نحو الشمس دائمًا']},
  {k:'map',id:'m',ok:[0,1,0],q:'مذنب أم نيزك؟',items:['جليد وصخور يدور حول الشمس','قطعة من صخور وفلزات سقطت على الأرض','يتحول بعض ثلجه إلى بخار قرب الشمس'],opts:['مذنب','نيزك']},
  {k:'why',q:'أي ملاحظة تبيّن أن كلام زميلتك غير دقيق؟',opts:[['عندما ابتعد المذنب عن الشمس كان ذيله أمامه، لأن الرياح الشمسية تدفعه بعيدًا عنها.'],['اختفى الذيل عندما ابتعد المذنب.','هذه ملاحظة صحيحة عن طول الذيل، لا عن اتجاهه. قارني السهم الأخضر بالذيل.'],['كان الذيل أطول قرب الشمس.','هذا يفسر الطول لا الاتجاه. ماذا كان اتجاه الذيل والمذنب يبتعد؟']]}],
 fb:['قوّمتِ الادعاء بملاحظة واحدة تنقضه.','أعيدي المذنب إلى مرحلة الابتعاد: أين الذيل من السهم الأخضر؟'],near:a=>a.c!==1?'ضعي المذنب في مرحلة الابتعاد: هل الذيل خلفه أم أمامه؟ وأين الشمس؟':'اسألي: هل يدور حول الشمس أم سقط على الأرض؟',hint:'راقبي المذنب وهو يبتعد عن الشمس: أين الذيل من اتجاه الحركة؟',
 model:'كلام زميلتي غير دقيق. ذيل المذنب يتجه بعيدًا عن الشمس لأن الرياح الشمسية تدفعه، فيكون خلف المذنب عند اقترابه وأمامه عند ابتعاده. والمذنب جليد وصخور تدور حول الشمس، أما النيزك فقطعة من صخور أو فلزات سقطت على الأرض.',more:'لماذا يجد العلماء نيازك كثيرة فوق ثلوج القطب الجنوبي؟ ابحثي عن الجواب في صفحة 54.'};

const BD=[['موجات الراديو','#ff8a5c',1.5,'المذياع','غاز بارد منتشر'],['موجات الميكروويف','#ffb04a',2.3,'فرن الميكروويف','غبار بارد'],['الأشعة تحت الحمراء','#ff5a4a',3.4,'حرارة الأجسام الدافئة','نجوم مخفية داخل السحابة'],['الضوء المرئي','#7fe08a',5,'ما تراه عينك','سحابة داكنة فقط'],['الأشعة فوق البنفسجية','#a98bff',7.5,'سبب حروق الشمس','نجوم شديدة الحرارة'],['الأشعة السينية','#6fb6ff',11,'تصوير العظام','غاز ساخن جدًا'],['أشعة جاما','#ffffff',17,'أعلى الأشعة طاقة','بقايا نجم انفجر']];
const WV=[.45,.75,1.1,1.7,2.5,3.4,4.6];
const HID=[[-.22,.02,.62],[.12,.08,.8],[.02,-.04,.5],[.28,.02,.6],[-.08,.1,.92]];
const A21={id:21,extra:1,title:'نظارة الأشعة',skill:'الاستنتاج',who:'فردي',min:10,line:'بدّلي عدسة نظارتك، واكشفي ما لا تراه عينك',size:2.95,orig:[0,0,.42],pitch:.95,yaw:0,
 intro:'نظرت زميلتك إلى سحابة داكنة في السماء وقالت: «لا يوجد شيء هناك». البسي نظارة الأشعة، وانظري بنفسك.',
 reset(){this.b=3;this.ry=null},
 set(b){this.b=b;const q=BD[b];if($('bd'))$('bd').value=b;set('bdv',q[0]);set('us',q[3]);set('se',q[4]);if(b===2)flow.goal(0);if(b===0)flow.goal(1);if(b===6)flow.goal(2);
  win('الطول الموجي',b===0?'الأطول':b===6?'الأقصر':b<3?'طويل':b===3?'متوسط':'قصير',(x,S)=>{x.fillStyle='#0b1420';x.fillRect(0,0,S,S);x.strokeStyle=q[1];x.lineWidth=5;x.beginPath();for(let i=0;i<=S;i++)x[i?'lineTo':'moveTo'](i,S/2+Math.sin(i/S*TAU*q[2])*48);x.stroke()})},
 shoot(b,g){this.ry={b,g,t:0};press(['r0','r1','r2','r3'],g);set('nt','الأشعة في طريقها إلى الأرض.')},
 tick(dt){const r=this.ry;if(!r||r.t>=1)return;r.t=Math.min(1,r.t+dt/1.4);if(r.t>=1){flow.goal(r.g);set('nt',BD[r.b][0]+(r.b===0||r.b===3?': وصلت إلى سطح الأرض.':': أوقفها الغلاف الجوي.'))}},
 draw(){if(stepNow?.part===2)return this.air();const b=stepNow?.part===1?this.b:3,c=[0,0,.7];G.shadow(0,0,.8);if(anchored)G.disc([0,.42,.004],1.15,'#101a2c',.7);
  for(const[x,z,s]of[[-.95,1.1,.022],[.9,1.2,.026],[-.8,.4,.02],[1,.55,.018],[.62,1.35,.02],[-.45,1.4,.017]]){const v=b===3||b===4||b===2;if(v){G.ball([x,.2,z],s,'white',{col:'#fff6dc'});G.glow([x,.2,z],s*3,'#fff0c0',.5)}}
  const N=[[-.3,0,.6,.36,.26],[.22,.05,.75,.4,.3],[0,0,.48,.42,.2],[-.05,.08,.95,.28,.24],[.45,.02,.55,.22,.18]];
  if(b===3)N.forEach(q=>G.cloud([q[0],q[1],q[2]],[q[3]*1.15,.24,q[4]*1.15],'#4a342c'));
  else if(b===4){N.forEach(q=>G.cloud([q[0],q[1],q[2]],[q[3]*1.15,.24,q[4]*1.15],'#3a2d5c',.7));for(const p of[[-.62,-.05,.95],[.68,-.05,.9],[.05,-.2,1.25]]){G.ball(p,.045,'white',{col:'#cdb8ff'});G.glow(p,.22,'#a98bff',.8)}}
  else if(b<3){const k=['#7a4be0','#d8842a','#c0362a'][b];N.forEach((q,i)=>{const s=b===0?1.35:b===1?1.1:1;G.blob([q[0],q[1],q[2]],[q[3]*s,.24*s,q[4]*s],k,b===2?.38:.75);if(b<2)G.glow([q[0],q[1]-.1,q[2]],q[3]*1.1,b?'#ffc46a':'#a98bff',.45)});if(b===2)HID.forEach((p,i)=>{G.ball([p[0],-.26,p[2]],.04,'white',{col:'#fff1c4'});G.glow([p[0],-.28,p[2]],.15+.02*Math.sin(now*3+i),'#ffd24d',.9)})}
  else if(b===5){N.forEach(q=>G.blob([q[0]*1.2,q[1],q[2]],[q[3]*.8,.2,q[4]*.9],'#2f7fe0',.32));for(let i=0;i<26;i++){const a=i*2.4,h=.1+.42*Math.sqrt(i/26),p=[h*1.25*Math.cos(a),-.1+.1*Math.sin(i),.72+h*.8*Math.sin(a)];G.glow(p,.09+.03*Math.sin(now*2+i),i%3?'#6fb6ff':'#e6f3ff',.75)}}
  else{const f=.55+.45*Math.sin(now*6);G.glow([.12,-.05,.8],.16+.16*f,'#ffffff',.9);G.ball([.12,-.05,.8],.035,'white')}
  const q=BD[b];if(stepNow?.part===1){for(let i=0;i<130;i++){const x=-1.1+i/129*2.2;G.ball([x,-.62,.12+.085*Math.sin(x*WV[b]*TAU-now*4)],.015,'white',{col:q[1]})}G.label('bn',[0,-.62,.3],q[0],b===3?'ok':'')}
  else G.label('q',[0,0,1.35],'سحابة داكنة')},
 air(){G.disc([0,0,.004],1.2,'#4e8a57');G.box([0,.5,.62],[1.15,.004,.09],'#7fb8e6',{a:.55});G.box([0,-.02,.62],[1.15,.5,.085],'#7fb8e6',{a:.22});G.label('ar',[-.8,-.5,.62],'الغلاف الجوي');G.sunball([0,.1,1.72],.16);
  const D=[-.12,-.1];G.tube([.75,-.2,0],[.75,-.2,.16],.03,'#8c959c');G.dome([.75,-.2,.3],.18,'#e6e9ec',1,-.75);G.label('gd',[.75,-.2,.42],'مرصد على الأرض');G.box([-.8,-.1,1.25],[.13,.06,.06],'#d5dade');for(const s of[-1,1])G.box([-.8+s*.27,-.1,1.25],[.11,.004,.07],'#2f5fc4');G.label('sp',[-.8,-.1,1.42],'مرصد في الفضاء');
  const r=this.ry;if(r){const ok=r.b===0||r.b===3,z0=1.5,z1=ok?.03:.71,z=z0+(z1-z0)*r.t,q=BD[r.b];for(let i=0;i<100;i++){const h=z0-(z0-z1)*i/99;if(h<z)break;G.ball([D[0]+.055*Math.sin(h*WV[r.b]*1.4*TAU+now*3),D[1],h],.016,'white',{col:q[1]})}if(r.t>=1){if(ok){G.glow([D[0],D[1],.05],.2,q[1],.8);G.label('rs',[D[0],D[1]-.1,.1],'وصلت','ok')}else{G.ring([D[0],D[1],.72],.13,.03,'#d8431f');G.label('rs',[D[0],D[1]-.1,.78],'توقفت','hot')}}}},
 steps:[{k:'one',id:'p',pre:'c',q:'ماذا تستنتجين من سحابة داكنة لا نرى فيها شيئًا؟',opts:['لا يوجد فيها شيء، فما لا نراه غير موجود','قد يكون فيها أجسام تبعث أشعة لا تراها أعيننا','إنها ثقب فارغ في السماء']},
  {k:'explore',part:1,q:'بدّلي العدسة من موجات الراديو إلى أشعة جاما، وراقبي السحابة نفسها.',goals:['النجوم المخفية','أطول موجة','أقصر موجة'],ui:slide('bd',0,6,1,3,'العدسة')+'<div class="two"><div><small>ماذا يظهر؟</small><b id="se" style="white-space:normal"></b></div><div><small>أين نعرفها؟</small><b id="us" style="white-space:normal"></b></div></div>',how:'الألوان هنا للتوضيح، فأعيننا لا ترى من الطيف إلا الضوء المرئي.',init(){$('bd').oninput=e=>A21.set(+e.target.value);A21.set(3)}},
  {k:'explore',part:2,q:'أرسلي كل نوع من النجم. أيها يصل إلى سطح الأرض؟',goals:['راديو','ضوء مرئي','سينية','جاما'],ui:'<div class="row t"><button id="r0">راديو</button><button id="r1">مرئي</button><button id="r2">سينية</button><button id="r3">جاما</button></div><p class="s" id="nt" role="status"></p>',init(){const A=A21;A.ry=null;win(null);[0,3,5,6].forEach((b,g)=>$('r'+g).onclick=()=>A.shoot(b,g))}},
  {k:'one',id:'c',ok:1,q:'بعد النظارة: ماذا تستنتجين عن السحابة الداكنة؟',opts:['لا يوجد فيها شيء، فما لا نراه غير موجود','قد يكون فيها أجسام تبعث أشعة لا تراها أعيننا','إنها ثقب فارغ في السماء']},
  {k:'map',id:'m',ok:[0,1,2],q:'رتّبي بحسب الطول الموجي.',items:['موجات الراديو','الضوء المرئي','أشعة جاما'],opts:['الأطول','بينهما','الأقصر']},
  {k:'map',id:'w',ok:[0,1,1],q:'أين تضعين المرصد الذي يلتقطها؟',items:['موجات الراديو','الأشعة السينية','أشعة جاما'],opts:['على الأرض','في الفضاء']},
  {k:'why',q:'ما الدليل على استنتاجك عن السحابة؟',opts:[['في الضوء المرئي بدت السحابة داكنة، وفي الأشعة تحت الحمراء ظهرت نجوم داخلها.'],['تغيّر لون السحابة عندما حركتُ الشريط.','الألوان للتوضيح فقط. ما الذي ظهر ولم يكن ظاهرًا من قبل؟'],['السحابة تتحرك فتظهر النجوم خلفها.','السحابة لم تتحرك. الذي تغيّر هو نوع الأشعة التي تلتقطها النظارة.']]}],
 fb:['استنتجتِ وجود ما لا تراه العين من دليل التقطته أشعة أخرى.','قارني السحابة في الضوء المرئي وفي الأشعة تحت الحمراء.'],near:a=>a.c!==1?'ماذا ظهر داخل السحابة عندما استخدمتِ الأشعة تحت الحمراء؟':JSON.stringify(a.m)!=='[0,1,2]'?'انظري إلى نافذة الطول الموجي: أي موجة أوسع؟ وأيها أكثر ازدحامًا؟':'أي الأشعة أوقفها الغلاف الجوي؟ أين يجب أن يكون المرصد ليلتقطها؟',hint:'اختاري الضوء المرئي ثم الأشعة تحت الحمراء. ما الفرق داخل السحابة؟',
 model:'لا يعني عدم رؤية الشيء أنه غير موجود. تبعث النجوم أشعة كثيرة، وأعيننا ترى الضوء المرئي فقط. وترتيب الأشعة بحسب طولها الموجي هو الطيف الكهرومغناطيسي، من موجات الراديو الأطول إلى أشعة جاما الأقصر. ويوقف الغلاف الجوي بعضها، لذلك توضع بعض المراصد في الفضاء.',more:'كل هذه الأشعة تنتقل في الفراغ بالسرعة نفسها: 300000 كم/ث. فما الذي يختلف بينها؟'};

const LX=.75,MX=-.85;
const A22={id:22,extra:1,title:'ورشة المنظار',skill:'التحليل',who:'ثنائي',min:12,line:'ركّبي العدسة والمرآة، واضبطي الصورة',size:2.75,orig:[.02,-.05,.3],pitch:.38,yaw:0,
 intro:'في ورشتك أنبوبان فارغان. ركّبي في الأول عدسة وفي الثاني مرآة، وتتبّعي الضوء حتى ترى عينك المجرة بوضوح.',
 reset(){this.pc=[0,-.82];this.fit=0;this.e=0;this.ok=0},
 kind(){return stepNow?.part===2?1:0},
 err(){return Math.abs(this.e-(this.kind()?.47:-.82))},
 eye(v){const m=this.kind();this.e=m?clamp(v,.3,.8):clamp(v,-1.25,-.62);if($('ey'))$('ey').value=this.e;const q=this.err(),b=q<.022?0:Math.round(3+q*34);set('eyv',b?'ضبابية':'واضحة');win('ما تراه عينك',b?'الصورة ضبابية':'صورة واضحة',(x,S)=>paintGal(x,S,b));if(!b)flow.goal(1)},
 put(x){const m=this.kind(),front=Math.abs(x-LX)<.35,back=Math.abs(x-MX)<.35;if(m?back:front){this.fit=1;flow.goal(0);set('nt',m?'انعكس الضوء عن المرآة المقعرة نحو البؤرة. حركي العدسة العينية.':'انكسر الضوء في العدسة المحدبة نحو البؤرة. حركي العدسة العينية.');$('ey').disabled=false;$('pt').disabled=true;this.eye(m?.72:-1.15);return}
  this.pc=[0,-.82];set('nt',front||back?(m?'المرآة هنا تحجب الضوء قبل أن يدخل الأنبوب. جرّبي الطرف الآخر.':'العدسة هنا تجمع الضوء خارج الأنبوب. جرّبي الطرف الذي يدخل منه الضوء.'):'ضعيها عند أحد طرفي الأنبوب.')},
 grabs(){if(stepNow?.k!=='explore')return[];const m=this.kind();if(!this.fit)return[{p:[...this.pc,.3],r:.2,drag:(x,y)=>{this.pc=[clamp(x,-1.3,1.3),clamp(y,-1,.4)]},drop:()=>{if(Math.abs(this.pc[1])<.38)this.put(this.pc[0])}}];return[{p:m?[.2,this.e,.3]:[this.e,0,.3],r:.13,drag:(x,y)=>this.eye(m?y:x)}]},
 lens(p,h,ax){const s=ax?[h,.045,h]:[.055,h,h];G.blob(p,s,'#7fd0ff',.8);G.ring(p,h,.022,'#dff4ff',{B:basis(ax?[0,1,0]:[1,0,0])})},
 mir(p,h){for(let i=-4;i<=4;i++){const y=i/4*h;G.box([p[0]-.05+y*y*1.1,p[1]+y,p[2]],[.02,h/7.5,.2],'#d9e4ea')}},
 ray(a,b){G.tube(a,b,.0075,'#ffd24d',{flat:1})},
 draw(){const z=.3,m=stepNow?.k==='explore'||stepNow?.id==='p'?this.kind():(now/4|0)%2,demo=stepNow?.k!=='explore',fit=demo&&stepNow?.id!=='p'||this.fit,e=demo?(m?.47:-.82):this.e,Y=[-.24,-.12,.12,.24];
  for(const s of[-1,1])G.box([-.05,s*.33,z-.1],[.92,.014,.11],m?'#5b6fa8':'#2f7f77',{a:.75});G.box([-.05,0,.08],[.92,.33,.01],m?'#2b3558':'#1c4743',{a:.8});G.shadow(-.05,0,1);
  G.label('st',[1.12,.42,z],'ضوء المجرة');
  if(!fit){for(const y of Y)G.arrow([1.32,y,z],[m?-.8:-.9,y,z],.008,'#ffd24d');const c=[...this.pc,z];if(m)this.mir(c,.3);else this.lens(c,.3);if(demo)return;G.label('pc',[c[0]+.32,c[1]-.12,z],m?'مرآة مقعرة':'عدسة محدبة','hot');for(const x of[LX,MX])G.ring([x,0,z],.12,.02,'#ff5c29',{dash:10});return}
  if(!m){const f=-.6;this.lens([LX,0,z],.31);for(const y of Y){this.ray([1.32,y,z],[LX,y,z]);const k=(e-f)/(f-LX)*y*-1,q=-y*(f-e)/(LX-f);this.ray([LX,y,z],[Math.max(e,f),e>f?y*(e-f)/(LX-f):0,z]);if(e<f)this.ray([f,0,z],[e,q,z]);const v=e<f?q:y*(e-f)/(LX-f);this.ray([e,v,z],[e-.32,v+(demo||this.err()<.022?0:v*(e<-.82?-1.1:1.1)),z])}
   G.ball([f,0,z],.03,'white',{col:'#ff5c29'});G.label('fo',[f,.1,z+.12],'البؤرة');this.lens([e,0,z],.13);G.label('ob',[LX,-.56,z],'عدسة محدبة');G.label('ey',[e,-.5,z],'عدسة عينية',demo?'':'ok');if(demo)G.label('n',[0,.62,z],'منظار كاسر')}
  else{const F=.27,X=.2;this.mir([MX,0,z],.31);for(const y of Y){this.ray([1.32,y,z],[MX+y*y,y,z]);const d=y*.2,h=[X+d,d,z];this.ray([MX+y*y,y,z],h);const v=(t)=>X+d*(1-(t-d)/(F-d));this.ray(h,[v(e),e,z]);const o=v(e);this.ray([o,e,z],[o+(demo||this.err()<.022?0:(o-X)*(e>.47?1.1:-1.1)),e+.32,z])}
   G.box([X,0,z],[.085,.012,.08],'#eef5f8',{B:[[.707,.707,0],[-.707,.707,0],[0,0,1]]});G.ball([X,F,z],.03,'white',{col:'#ff5c29'});G.label('fo',[X+.27,F-.06,z],'البؤرة');this.lens([X,e,z],.12,1);G.label('ob',[MX,-.56,z],'مرآة مقعرة');G.label('fl',[X,-.45,z],'مرآة مستوية');G.label('ey',[X,e+.22,z+.1],'عدسة عينية',demo?'':'ok');if(demo)G.label('n',[-.6,.6,z],'منظار عاكس')}},
 stage(m){return{k:'explore',part:m+1,q:m?'المنظار العاكس: ضعي المرآة المقعرة في مكانها، ثم اسحبي العدسة العينية حتى تتضح الصورة.':'المنظار الكاسر: ضعي العدسة المحدبة في مكانها، ثم اسحبي العدسة العينية حتى تتضح الصورة.',goals:[m?'تركيب المرآة':'تركيب العدسة','صورة واضحة'],
   ui:`<div class="row t"><button id="pt">${m?'ركّبيها في الطرف البعيد':'ركّبيها في جهة الضوء'}</button></div>`+slide('ey',m?.3:-1.25,m?.8:-.62,.005,0,'الصورة')+`<p class="s" id="nt" role="status">اسحبي ${m?'المرآة':'العدسة'} إلى أحد طرفي الأنبوب.</p>`,
   init(){const A=A22;A.pc=[0,-.82];A.fit=0;A.e=m?.72:-1.15;win(null);$('ey').value=A.e;$('ey').disabled=true;$('ey').oninput=e=>A.eye(+e.target.value);$('pt').onclick=()=>A.put(m?MX:LX)}}},
 fb:['حللتِ المنظارين إلى أجزائهما، وتتبّعتِ الضوء في كل منهما.','تتبّعي الأشعة الصفراء: أين تلتقي في كل منظار؟'],near:a=>a.c!==1?'ماذا فعلت القطعة الكبيرة بالأشعة الصفراء؟ أين التقت؟':'أي منظار استخدمتِ فيه المرآة؟ وكم مرآة كانت في طريق الضوء؟',hint:'تتبّعي شعاعًا واحدًا من دخوله الأنبوب حتى عينك في كل منظار.',
 model:'القطعة الكبيرة تجمع الضوء في البؤرة. في المنظار الكاسر عدسة محدبة ينكسر فيها الضوء، وفي المنظار العاكس مرآة مقعرة ينعكس عنها، ثم توجهه مرآة مستوية إلى العدسة العينية. والعدسة العينية تكبّر الصورة في الحالتين.',more:'أكبر المناظير البصرية في العالم عاكسة. لماذا قد يكون حمل مرآة ضخمة أسهل من حمل عدسة ضخمة؟'};
A22.steps=[{k:'one',id:'p',pre:'c',q:'ما وظيفة العدسة أو المرآة الكبيرة في المنظار؟',opts:['تجعل النجم أقرب إلينا','تجمع الضوء في البؤرة','ترسل ضوءًا إلى النجم']},A22.stage(0),A22.stage(1),
 {k:'one',id:'c',ok:1,q:'بعد التركيب: ما وظيفة القطعة الكبيرة؟',opts:['تجعل النجم أقرب إلينا','تجمع الضوء في البؤرة','ترسل ضوءًا إلى النجم']},
 {k:'map',id:'m',ok:[0,1,1],q:'كاسر أم عاكس؟',items:['يجمع الضوء بعدسة محدبة','يجمع الضوء بمرآة مقعرة','فيه مرآة مستوية توجه الضوء إلى العين'],opts:['كاسر','عاكس']},
 {k:'why',q:'ما الفرق الأساسي بين المنظارين؟',opts:[['ينكسر الضوء خلال العدسة في الكاسر، وينعكس عن المرآة في العاكس، ثم يتجمع في البؤرة.'],['الكاسر يعمل نهارًا والعاكس يعمل ليلًا.','كلاهما منظار بصري. راقبي ما يحدث للضوء عند القطعة الكبيرة.'],['العاكس أكبر حجمًا فقط.','الحجم ليس الفرق الأساسي. قارني طريق الضوء في الأنبوبين.']]}];
const byId=n=>({27:A27,26:A26,25:A25,24:A24,23:A23,22:A22,21:A21,20:A20,18:A18,19:A19,17:A17,0:A0,13:PRE,14:POST,15:A15,16:A16})[n]||ACTS[n-1];
const SEQ=[A1,A2,A23,A3,A4,A17,A15,A24,A5,A6,A21,A22,A7,A16,A8,A9,A10,A11,A12,A19,A20,A18];
