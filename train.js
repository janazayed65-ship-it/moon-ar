/* درّبي الروبوت: نشاط إثرائي خارج خطط الجلسات. الروبوت يتعلم فعلًا داخل المتصفح من أمثلة الطالبة:
   يقيس من صورة كل مجرة شيئين (اللون، وتوزيع الضوء حول المركز)، ثم يتعلم وزن كل منهما بالانحدار اللوجستي.
   لا مكتبات، ولا شبكة، ولا تُحفظ صور. المجرات مرسومة برمجيًا للتوضيح، وليست صورًا حقيقية. */
"use strict";
const GX={W:40,
 /* s: رقم ثابت لكل مجرة، k: 1 حلزونية و0 إهليلجية، b: 1 مائلة للأزرق و0 مائلة للأصفر */
 make(s,k,b){const r=rnd(s*7919+13),n=()=>(r()+r()+r()-1.5)/1.5,C=(b?['#ffffff','#bcd3ff','#7fa8ff','#5f8dff']:['#fff3d6','#ffd68a','#ffb95a','#ff9e4a']).map(hex),v=[],w=3.4+r()*1.8,t0=r()*TAU,q=.62+r()*.3,N=1300;
  for(let i=0;i<N;i++){let x,y,z,c;if(k){if(i<N*.24){x=n()*.24;y=n()*.24;z=n()*.13;c=C[i%2]}else{const u=Math.sqrt(r()),a=t0+(i%2)*Math.PI+u*w,R=.14+.84*u;x=R*Math.cos(a)+n()*.15;y=R*Math.sin(a)+n()*.15;z=n()*.04;c=C[1+i%3]}}
   else{const d=Math.pow(r(),1.5)*.98,a=r()*TAU,e=r()*2-1,f=Math.sqrt(1-e*e),X=d*f*Math.cos(a),Y=d*q*f*Math.sin(a);x=X*Math.cos(t0)-Y*Math.sin(t0);y=X*Math.sin(t0)+Y*Math.cos(t0);z=d*q*e;c=C[i%4]}
   v.push(x,y,z,...c)}
  const id='tg'+s;store(id,v);const g={s,k,b,id,v};g.f=this.look(g);return g},
 /* ما يقيسه الروبوت من الصورة: [اللون، الشكل] */
 look(g){const W=this.W,P=new Float32Array(W*W),v=g.v;let R=0,B=0;for(let i=0;i<v.length;i+=6){const x=((v[i]+1.15)/2.3*W)|0,y=((v[i+1]+1.15)/2.3*W)|0;R+=v[i+3];B+=v[i+5];if(x>=0&&y>=0&&x<W&&y<W)P[y*W+x]++}
  let s=0,m=0;for(let a=6;a<17;a+=2){const h=new Float32Array(12);for(let y=0;y<W;y++)for(let x=0;x<W;x++){const X=x-W/2+.5,Y=y-W/2+.5,d=Math.hypot(X,Y);if(d>=a&&d<a+2)h[((Math.atan2(Y,X)+Math.PI)/TAU*12|0)%12]+=P[y*W+x]}const t=h.reduce((p,q)=>p+q,0)/12;if(t<1)continue;s+=Math.sqrt(h.reduce((p,q)=>p+(q-t)**2,0)/12)/t;m++}
  return[(B-R)/(B+R),m?s/m:0]},
 train(L){const n=L.length,mu=[0,1].map(j=>L.reduce((s,g)=>s+g.f[j],0)/n),sd=[0,1].map(j=>Math.sqrt(L.reduce((s,g)=>s+(g.f[j]-mu[j])**2,0)/n)||1),w=[0,0,0];
  for(let t=0;t<600;t++){const d=[0,0,0];for(const g of L){const x=[(g.f[0]-mu[0])/sd[0],(g.f[1]-mu[1])/sd[1],1],e=1/(1+Math.exp(-(w[0]*x[0]+w[1]*x[1]+w[2])))-g.k;for(let j=0;j<3;j++)d[j]+=e*x[j]/n}for(let j=0;j<3;j++)w[j]-=.5*(d[j]+(j<2?.03*w[j]:0))}
  const c=Math.abs(w[0]),q=Math.abs(w[1]);return{w,share:Math.round(c/(c+q)*100),say(g){const p=1/(1+Math.exp(-(w[0]*(g.f[0]-mu[0])/sd[0]+w[1]*(g.f[1]-mu[1])/sd[1]+w[2])));return{k:p>=.5?1:0,c:Math.min(99,Math.round(Math.max(p,1-p)*100))}}}},
 pic(c,g){const S=c.width,x=c.getContext('2d'),v=g.v;x.fillStyle='#060818';x.fillRect(0,0,S,S);for(let i=0;i<v.length;i+=6){x.fillStyle=`rgb(${v[i+3]*255|0},${v[i+4]*255|0},${v[i+5]*255|0})`;x.globalAlpha=.75;x.fillRect((v[i]+1.12)/2.24*S,S-(v[i+1]+1.12)/2.24*S,S/62,S/62)}x.globalAlpha=1}};
const GK=['إهليلجية','حلزونية'],GC=['صفراء','زرقاء'];
/* الدرس الأول مقصود: كل حلزونية زرقاء وكل إهليلجية صفراء */
const TSET={a:[[1,1,1],[2,0,0],[3,1,1],[4,1,1],[5,0,0],[6,0,0]],t1:[[11,1,1],[12,1,0],[13,0,1],[14,0,0],[15,1,0],[16,0,1]],
 pick:[[21,1,1],[22,1,0],[23,0,0],[24,0,1],[25,1,0],[26,0,0],[27,0,1],[28,1,1]],t2:[[31,1,0],[32,0,0],[33,0,1],[34,1,1],[35,0,1],[36,1,0]]};
const A26={id:26,extra:1,bonus:1,title:'درّبي الروبوت',skill:'التقويم',who:'ثنائي',min:12,line:'أنتِ المعلمة: علّمي روبوتًا يتعلم من أمثلتك',size:3,orig:[0,0,.55],pitch:.8,yaw:0,
 intro:'هذا الروبوت لا يعرف أنواع المجرات. ستعطينه أمثلة، ثم تختبرينه، ثم تكتشفين لماذا يخطئ، وتصلحين تعليمه.',warn:'الروبوت يتعلم فعلًا من أمثلتك، داخل جوالك. لا تُرسل أي صورة. والمجرات هنا مرسومة للتوضيح.',
 reset(){if(!this.S){this.S={};for(const k in TSET)this.S[k]=TSET[k].map(a=>GX.make(...a))}this.g=this.S.a[0];this.mood=0;this.mt=0;this.L=[];this.n=0;this.m1=null;this.s1=0;this.sel=[];this.msg='';this.turn1=0},
 leave(){this.mood=0;this.msg=''},
 tick(dt){if(this.mt>0&&(this.mt-=dt)<=0){this.mood=0;this.msg=''}},feel(m,t,x=''){this.mood=m;this.mt=t;this.msg=x},
 draw(){const e=stepNow?.k,G1=this.g;G.shadow(.3,0,.8);G.points(G1.id,[.32,0,.72],.72,spinB(.25,now*.18),.03);A20.bot.call({mood:this.mood},[-.98,.25,.42],.27);
  if(this.msg)G.label('m',[-.98,.25,.95],this.msg,this.mood===2?'hot':this.mood===3?'ok':'');
  this.L.forEach((g,i)=>{const a=(i-(this.L.length-1)/2)*.25;G.points(g.id,[a,-1,.12],.12,ID,.02)});if(this.L.length&&e==='explore')G.label('l',[0,-1.05,-.42],`أمثلة الروبوت: ${this.L.length}`)},
 bars(m){return`<div class="box"><b>على ماذا يعتمد الروبوت؟</b>${[['اللون',m.share],['الشكل',100-m.share]].map(([t,v])=>`<div style="display:flex;gap:8px;align-items:center;margin-top:4px"><span style="width:52px">${t}</span><span style="flex:1;height:12px;border-radius:8px;background:#cfc6b2;overflow:hidden"><i style="display:block;height:100%;width:${v}%;background:${t==='اللون'?'#d8431f':'#1d6b4f'}"></i></span><b style="width:44px">${v}%</b></div>`).join('')}</div>`},
 put(h){const e=$('tr');if(e)e.innerHTML=h},
 /* 1: التعليم */
 teach(){const S=this.S.a;if(this.n>=S.length){this.m1=GX.train(this.L);this.feel(3,3,'تعلمت!');flow.goal(0);this.put('<div class="box"><b>تعلّم الروبوت من أمثلتك الستة.</b> سألناه عنها مرة ثانية، فأصاب فيها كلها.</div>');return}
  this.g=S[this.n];this.put(`<p style="margin:0 0 6px"><b>المجرة ${this.n+1} من ${S.length}:</b> ما نوعها؟</p><div class="row"><button id="k1">حلزونية</button><button id="k0">إهليلجية</button></div><p class="s" id="nt" role="status">الحلزونية لها أذرع. والإهليلجية مثل البيضة، بلا أذرع.</p>`);
  for(const k of[0,1])$('k'+k).onclick=()=>{if(k!==this.g.k){set('nt','انظري إليها من الأعلى مرة ثانية: هل تخرج أذرع من مركزها؟');snd.play('no');return}this.L.push(this.g);this.n++;this.feel(1,1.4,`هذه ${GK[k]}`);snd.play('place',this.n);this.teach()}},
 /* 2: الاختبار */
 test(){const S=this.S.t1;if(this.n>=S.length){flow.goal(0);this.feel(this.s1<5?2:3,3,'أحتاج إلى مساعدتك');this.put(`<div class="box"><b>أصاب الروبوت في ${this.s1} من ${S.length}.</b><div class="gx g3">${S.map(g=>this.cell(g,this.m1)).join('')}</div>قارني المجرات التي أخطأ فيها. ما المشترك بينها؟</div>${this.bars(this.m1)}`);this.paint(S);return}
  const g=this.g=S[this.n],r=this.m1.say(g);this.feel(1,2,`${GK[r.k]}!`);this.put(`<p class="say">«هذه مجرة ${GK[r.k]}. أنا واثق ${r.c}%.»</p><div class="row"><button id="y" class="ga">أصاب</button><button id="x" class="gb">أخطأ</button></div><p class="s" id="nt" role="status">المجرة ${this.n+1} من ${S.length}. انظري إلى شكلها قبل أن تحكمي.</p>`);
  const j=v=>{const ok=r.k===g.k;if(v!==ok){set('nt',g.k?'راجعي حكمك: انظري من الأعلى. هل ترين أذرعًا؟':'راجعي حكمك: هل ترين أذرعًا حقًا، أم شكلًا يشبه البيضة؟');snd.play('again');return}if(ok)this.s1++;snd.play(ok?'robotOk':'robotSad');this.n++;this.test()};$('y').onclick=()=>j(true);$('x').onclick=()=>j(false)},
 cell(g,m){const r=m.say(g),ok=r.k===g.k;return`<button type="button" data-g="${g.s}" class="${ok?'':'bad'}" aria-label="مجرة ${GC[g.b]} ${GK[g.k]}. قال الروبوت: ${GK[r.k]}. ${ok?'أصاب':'أخطأ'}"><canvas width="72" height="72"></canvas><small>${ok?'✓ أصاب':'✗ أخطأ'}<br>قال: ${GK[r.k]}</small></button>`},
 paint(S){sheet.querySelectorAll('[data-g]').forEach(b=>{const g=S.find(q=>q.s===+b.dataset.g);GX.pic(b.querySelector('canvas'),g);if(!b.dataset.p)b.onclick=()=>{this.g=g}})},
 /* 3: إصلاح التعليم */
 fix(){const P=this.S.pick;this.sel=[];this.L=[...this.S.a];this.put(`<p style="margin:0 0 6px" id="cn" role="status">اختاري 4 أمثلة جديدة.</p><div class="gx">${P.map(g=>`<button type="button" data-g="${g.s}" data-p="1" aria-pressed="false" aria-label="مجرة ${GC[g.b]} ${GK[g.k]}"><canvas width="72" height="72"></canvas><small>${GK[g.k]}<br>${GC[g.b]}</small></button>`).join('')}</div><button id="go2" style="width:100%" disabled>درّبي الروبوت من جديد</button><div id="rs" role="status"></div>`);this.paint(P);
  sheet.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{const g=P.find(q=>q.s===+b.dataset.g),i=this.sel.indexOf(g);this.g=g;if(i>=0)this.sel.splice(i,1);else if(this.sel.length<4)this.sel.push(g);else{set('cn','اخترتِ 4 أمثلة. ألغي واحدًا لتختاري غيره.');return}const on=this.sel.includes(g);b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);set('cn',`اخترتِ ${this.sel.length} من 4.`);$('go2').disabled=this.sel.length!==4;snd.play('place',this.sel.length)});
  $('go2').onclick=()=>{this.L=[...this.S.a,...this.sel];const m=GX.train(this.L),T=this.S.t2,n=T.filter(g=>m.say(g).k===g.k).length,ok=n===6;this.feel(ok?3:2,4,ok?'فهمت الآن!':'ما زلت أخطئ');if(ok)flow.goal(0);else snd.play('robotSad');
   $('rs').innerHTML=`<div class="box" style="margin-top:8px"><b>اختبار جديد، بمجرات لم يرها: أصاب في ${n} من ${T.length}.</b><div class="gx g3">${T.map(g=>this.cell(g,m)).join('')}</div>${ok?'تحسّن الروبوت لأن أمثلتك تنوعت.':n>3?'تحسّن قليلًا، وما زال يخطئ في نوع واحد. أي مثال ينقصه؟ غيّري اختيارك، وجرّبي مرة ثانية.':'لم يتحسن. انظري إلى ألوان الأمثلة التي اخترتِها، وقارنيها بأمثلته الأولى.'}</div>${this.bars(m)}`;$('rs').querySelectorAll('[data-g]').forEach(b=>{const g=T.find(q=>q.s===+b.dataset.g);GX.pic(b.querySelector('canvas'),g);b.onclick=()=>{this.g=g}});$('rs').scrollIntoView({block:'start',behavior:calm?'auto':'smooth'})}},
 fb:['قوّمتِ الروبوت بدليل من أخطائه، ثم أصلحتِ أمثلته.','ارجعي إلى الاختبار، وقارني ألوان المجرات التي أخطأ فيها.'],near:()=>'ما لون كل حلزونية في أمثلة الروبوت الأولى؟ وما لون المجرات التي أخطأ فيها؟',hint:'قارني بين أمثلة الروبوت الأولى والمجرات التي أخطأ فيها: ما الذي اختلف، الشكل أم اللون؟',
 model:'في الأمثلة الأولى كانت كل حلزونية زرقاء، وكل إهليلجية صفراء، فاعتمد الروبوت على اللون أكثر مما يجب. لذلك أخطأ في الحلزونية الصفراء والإهليلجية الزرقاء. وعندما أضفنا أمثلة متنوعة الألوان، اعتمد على الشكل. تصنيف المجرات يكون بحسب شكلها.',more:'كثير من المجرات الحلزونية الحقيقية تميل إلى الزرقة، وكثير من الإهليلجية تميل إلى الصفرة والحمرة، لكن هذا ليس دائمًا. لو درّبنا برنامجًا على صور من بلد واحد فقط، فماذا قد يحدث عندما نستخدمه في بلد آخر؟'};
A26.steps=[{k:'explore',part:1,q:'علّمي الروبوت: صنّفي له ست مجرات.',goals:['ستة أمثلة للروبوت'],ui:'<div id="tr"></div>',init(){const A=A26;A.L=[];A.n=0;A.teach()}},
 {k:'one',id:'p',q:'أصاب الروبوت في الأمثلة الستة كلها. هل سيصيب في كل مجرة جديدة؟',opts:['نعم، لأنه أصاب في كل ما تعلّمه','ليس بالضرورة، ويجب أن نختبره بمجرات لم يرها','لا، فالروبوت لا يتعلم أبدًا']},
 {k:'explore',part:2,q:'اختبري الروبوت بمجرات لم يرها. هل أصاب أم أخطأ؟',goals:['ستة اختبارات حكمتِ عليها'],ui:'<div id="tr"></div>',init(){const A=A26;A.L=[...A.S.a];A.m1=GX.train(A.L);A.n=A.s1=0;A.test()}},
 {k:'one',id:'c',ok:1,q:'ما سبب أخطاء الروبوت؟',opts:['المجرات الجديدة أبعد من المجرات الأولى','رأى حلزونيات زرقاء فقط، وإهليلجيات صفراء فقط، فاعتمد على اللون أكثر مما يجب','لا يستطيع الروبوت أن يرى الأذرع أبدًا']},
 {k:'explore',part:3,q:'أصلحي تعليمه: أي أربعة أمثلة ستساعده أكثر؟',goals:['ست إجابات صحيحة من ست'],ui:'<div id="tr"></div>',init(){A26.fix()}},
 {k:'why',q:'ما الدليل على أن المشكلة كانت في الأمثلة؟',opts:[['بقي الروبوت نفسه، وتحسّن عندما أضفتُ أمثلة متنوعة الألوان.'],['كان الروبوت واثقًا من إجاباته.','كان واثقًا أيضًا وهو مخطئ. ما الذي تغيّر قبل أن يتحسن؟'],['المجرات الصفراء أصعب من الزرقاء.','أصاب في إهليلجيات صفراء من البداية. ما الذي لم يكن في أمثلته؟']]},
 {k:'write',q:'بم تنصحين من يستخدم برنامج ذكاء اصطناعي؟ اذكري دليلًا من تجربتك.',ph:'أنصح بـ … لأن …'}];
