/* البرنامج التكييفي (تجربة على الجلسة 1): تشخيص ست مهارات، وثلاثة مسارات، وتكييف أثناء الحل، ومسار شخصي.
   القواعد ثابتة وواضحة:
   1) التشخيص: إجابة ناقدة = التحدي، إجابة ناقصة = الأساسي، إجابة بلا دليل = خطوة بخطوة.
   2) إجابة مكتملة من أول محاولة ترفع المسار درجة.
   3) محاولتان غير مكتملتين: مثال محلول ثم المسار الأسهل، مرة واحدة في النشاط.
   4) من أخطأت في سؤال التحدي وحده لا تعيد النشاط: ترى الإجابة وتعود إلى المسار الأساسي. */
"use strict";
const SK6=['التفسير','التحليل','الاستنتاج','التقويم','الشرح والتبرير','إصدار الأحكام'],TRK=['خطوة بخطوة','الأساسي','التحدي'],TRC=['#3a7ea6','#c98a12','#1d6b4f'];
/* لكل موقف: السؤال، ثم ثلاثة خيارات بالترتيب: ناقد (2)، ناقص (1)، بلا دليل (0) */
const DIAG=[
 ['قاست هند طول ظل عصا ثابتة: 200 سم في الصباح، و40 سم عند الظهر. ما أفضل تفسير لقصر الظل؟',['الشمس عند الظهر أعلى في السماء','طول الظل يتغير من وقت إلى آخر','العصا تنكمش عندما ترتفع الحرارة']],
 ['أبعدت مها مصباحًا عن الجدار. المسافة 1 م: عرض البقعة 10 سم. المسافة 2 م: 20 سم. المسافة 3 م: 30 سم. اختاري الوصف الأدق للنمط.',['يزيد العرض 10 سم مع كل متر','يزيد العرض كلما ابتعد المصباح','يزيد العرض ثم يعود وينقص']],
 ['كل الكواكب الغازية في مجموعتنا لها حلقات. اكتشف العلماء كوكبًا بعيدًا له حلقات. ماذا نستنتج؟',['قد يكون غازيًا، ونحتاج إلى دليل آخر','لا يمكن أن نعرف عنه أي شيء','هو كوكب غازي بالتأكيد']],
 ['يقول إعلان: «هذا أفضل منظار، لأن ممثلة مشهورة تستخدمه». ما رأيك في هذا الدليل؟',['ضعيف، فالشهرة لا تثبت جودة المنظار','لا يقنعني، لأنني لا أحب الإعلانات','قوي، فالمشاهير يختارون الأفضل']],
 ['تريدين إقناع أختك بأن الأرض كروية. أي تبرير أقوى؟',['ظل الأرض على القمر في الخسوف مستدير','قرأت هذه المعلومة في كتاب العلوم','كل الناس يعرفون هذه المعلومة']],
 ['يبحث النادي عن مكان لرصد النجوم: مظلم، وسماؤه صافية، ويمكن الوصول إليه. أي حكم أفضل؟',['البر: مظلم وصافٍ، ويصل إليه طريق','قمة الجبل: مظلمة وصافية، بلا طريق','سطح المدرسة: قريب، وحوله أضواء كثيرة']]];
/* تدريب قصير لكل مهارة: كل خيار معه توضيح */
const DRILL=[
 ['تركت ريم كوبي ماء متماثلين، أحدهما في الشمس والآخر في الظل. بعد ساعة: 38 درجة و27 درجة. ما التفسير؟',[['الكوب الأول استقبل طاقة أكثر من الشمس','هذا تفسير: ذكرتِ السبب الذي أدى إلى الفرق.'],['الكوب الأول أصبح أسخن من الثاني','هذا وصف لما حدث. التفسير يجيب عن سؤال: لماذا؟'],['الكوب الأول كان أكبر من الثاني','الكوبان متماثلان. ابحثي عن الشيء الوحيد المختلف بينهما.']]],
 ['سجل رصد: ليلة صافية: 40 نجمًا. غيوم خفيفة: 12 نجمًا. غيوم كثيفة: لا نجوم. اختاري الوصف الأدق للنمط.',[['كلما زادت الغيوم قلّ ما نرصده من نجوم','هذا تحليل: ربطتِ بين عاملين في السجل.'],['عدد النجوم المرصودة تغيّر كل ليلة','صحيح، لكن مع أي عامل تغيّر؟ انظري إلى حال السماء في كل ليلة.'],['الغيوم تطفئ النجوم البعيدة عنا','السجل يخبرنا بما رصدناه فقط. النجوم باقية خلف الغيوم.']]],
 ['في تجربة المغناطيس، انجذبت كل عينة فيها حديد كثير. العينة الجديدة لم تنجذب. ماذا تستنتجين؟',[['الأرجح أنها لا تحوي حديدًا كثيرًا','هذا استنتاج بقدر الدليل: لا أكثر منه ولا أقل.'],['لا نستطيع أن نستنتج أي شيء عنها','لدينا دليل مفيد: كل عينة غنية بالحديد انجذبت، وهذه لم تنجذب.'],['هي مصنوعة من الذهب الخالص','الدليل لا يذكر الذهب. لا تستنتجي أكثر مما تقوله الملاحظة.']]],
 ['قالت زميلتك: «رأيت القمر هلالًا الليلة، إذن هو هلال دائمًا». ما تقويمك لدليلها؟',[['لا يكفي، فقد رصدته ليلة واحدة فقط','هذا تقويم: حددتِ نقطة الضعف في الدليل نفسه.'],['كلامها خطأ، ولا أعرف ما السبب','حكمك صحيح، لكن التقويم يذكر ما ينقص الدليل. كم ليلة رصدت؟'],['يكفي، فقد رأت القمر بعينها','الملاحظة صادقة، لكنها واحدة. هل تمثّل كل ليالي الشهر؟']]],
 ['الشمس أكبر من القمر بكثير، ومع ذلك يبدوان متقاربين في السماء. أي تبرير أقوى؟',[['الشمس أبعد، والبعيد يبدو أصغر','هذا تبرير: ذكرتِ سببًا علميًا يمكن اختباره.'],['قرأت ذلك في موقع على الإنترنت','المصدر يساعد، لكن التبرير يحتاج إلى السبب العلمي نفسه.'],['ضوء الشمس أقوى من ضوء القمر','هذه معلومة صحيحة، لكنها لا تفسر الحجم الذي نراه.']]],
 ['تختارين صورة لبحث عن زحل. الشروط: عن زحل، وواضحة، ومصدرها معروف. أي حكم أفضل؟',[['صورة زحل من مرصد معروف، وواضحة','هذا حكم: طبّقتِ الشروط الثلاثة كلها.'],['صورة زحل الأوضح، ولا نعرف مصدرها','حققت شرطين فقط. راجعي الشرط الثالث.'],['صورة المريخ الأجمل، ومصدرها معروف','الجمال ليس من الشروط، والصورة ليست عن زحل.']]]];
/* النشاط الذي يدرّب كل مهارة بعد هذه الجلسة: رقمه والجلسة */
const LINK=[[23,2],[4,3],[2,2],[5,4],[3,2],[6,5]];
const ADAPT={s:null,
 read(){let v=null;try{v=JSON.parse(localStorage.getItem('space-adapt'))}catch{}this.s=v&&Array.isArray(v.lv)&&v.lv.length===6?v:{d:null,lv:[1,1,1,1,1,1],pr:{},log:[]}},
 save(){try{localStorage.setItem('space-adapt',JSON.stringify(this.s))}catch{}},
 lv(sk){return this.s.lv[SK6.indexOf(sk)]},put(sk,n){this.s.lv[SK6.indexOf(sk)]=clamp(n,0,2);this.save()},
 log(o){this.s.log.push(o);this.s.log=this.s.log.slice(-30);this.save()},
 weak(){const L=this.s.lv,m=Math.min(...L);return m===2?-1:L.indexOf(m)},
 /* صندوق المسار في مقدمة النشاط */
 top(a){const n=a.run.lv;return `<div class="box" id="trk">${this.s.d?`<b>مسارك في ${a.skill}: <span id="tkn">${TRK[n]}</span></b>`:'<b>لم تضبطي بوصلة التفكير بعد.</b> ستبدئين بالمسار الأساسي.<br><button id="tkc" style="margin:6px 0">اضبطي بوصلتك أولًا</button>'}<br><span class="s">يمكنك تغيير المسار بنفسك:</span><div class="row t" style="margin-top:4px">${TRK.map((t,i)=>`<button data-t="${i}" class="${i===n?'on':''}" aria-pressed="${i===n}">${t}</button>`).join('')}</div></div>`},
 wire(a){sheet.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{a.run.lv=+b.dataset.t;a.run.own=true;if($('tkn'))$('tkn').textContent=TRK[a.run.lv];sheet.querySelectorAll('[data-t]').forEach(x=>{const on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)})});if($('tkc'))$('tkc').onclick=()=>flow.open(A25)},
 result(A,{T,full,claim,why,w}){const F=flow,r=A.run,sk=A.skill,mine=`<div class="box"><b>ما كتبتِه</b><br>${esc(F.text)}<br><span class="s">قارنيه بالإجابة المتوقعة: هل ذكرتِ السبب والدليل؟</span></div>`,model=`<div class="box"><b>الإجابة المتوقعة</b><br>${r.lv===2?A.model2:A.model}</div>`,tag=`<span class="tag" style="background:${T[1]}">${T[0]}</span><p>${T[2]}</p>`;
  const fin=(ok,up)=>{if(!done.includes(A.id)){done.push(A.id);keep('space-done',JSON.stringify(done))}r.n+=F.tries;this.log({a:A.id,lv:r.lv,n:r.n,ok:ok?1:0,down:r.down?1:0,ext:!ok&&r.bonus?1:0})};
  sheet.scrollTop=0;
  if(full){const first=F.tries===1&&!r.down,old=r.lv,nw=first?Math.min(2,old+1):old;fin(true);this.put(sk,nw);
   const go=first&&old===1;
   sheet.innerHTML=tag+`<div class="box" style="background:#d6e8dc"><b>${nw>old?`ارتفع مسارك في ${sk} إلى: ${TRK[nw]}`:`مسارك في ${sk}: ${TRK[nw]}`}</b><br><span class="s">${nw>old?'لأن إجابتك اكتملت من أول محاولة.':old===2&&first?'أنجزتِ أعلى مسار من أول محاولة.':'وصلتِ إلى الإجابة بعد المراجعة. الخطوة القادمة: الإجابة من أول محاولة.'}</span></div>`+(F.text?mine:'')+(go?'':model+`<div class="box"><b>فكري أكثر</b><br>${r.lv===2?A.more2:A.more}</div>`)+`<div class="row"><button class="go" id="nx">${go?'خوضي التحدي: ماذا لو؟':'شاهدي مسارك'}</button><button id="ex">${go?'شاهدي مسارك':'عودي إلى المشهد'}</button></div>`;
   if(go){$('nx').onclick=()=>{r.lv=2;r.bonus=true;F.tries=0;F.text='';F.i=A.steps.findIndex(s=>s.wi);F.show()};$('ex').onclick=()=>this.path()}
   else{$('nx').onclick=()=>this.path();$('ex').onclick=()=>{F.tries=0;F.i=A.steps.findIndex(s=>s.k==='explore');F.show()}}
   return}
  const kind=F.ans.c!==A.LV[1].find(s=>s.id==='c').ok?'claim':!why?'why':'what';
  if(F.tries<2){sheet.innerHTML=tag+'<div class="row"><button class="go" id="rt">حاولي مرة ثانية</button></div>';
   $('rt').onclick=()=>{F.hint=A.help[kind];F.i=A.steps.findIndex(s=>kind==='what'?s.wi:s.k==='explore');F.show()};return}
  const ex=`<div class="box"><b>مثال محلول من موقف آخر</b>${A.worked}</div>`;
  if(kind==='what')r.bonus=true;
  if(r.lv>0&&!r.down&&!r.bonus){const n=r.lv-1;r.n+=F.tries;this.put(sk,n);
   sheet.innerHTML=tag+ex+`<p>سننتقل إلى مسار <b>${TRK[n]}</b>. ${n?'فيه إرشادات أكثر.':'نقسم فيه النشاط إلى خطوات صغيرة.'}</p><button class="go" id="rt" style="width:100%">تابعي معنا</button>`;
   $('rt').onclick=()=>{r.lv=n;r.down=true;F.tries=0;F.ans={p:F.ans.p};F.text='';F.hint='';F.i=A.steps.findIndex(s=>s.k==='explore');F.show()};return}
  fin(false);this.put(sk,r.bonus?1:r.down?r.lv:0);
  sheet.innerHTML=tag+(r.bonus?'':ex)+(F.text?mine:'')+model+`<p class="s">${r.bonus?'أنجزتِ النشاط الأساسي، والتحدي يمكنك العودة إليه لاحقًا.':'اقرئي الإجابة المتوقعة، ثم ناقشي معلمتك في الجزء الذي لم يتضح.'}</p><div class="row"><button class="go" id="nx">شاهدي مسارك</button><button id="ex">أعيدي النشاط</button></div>`;
  $('nx').onclick=()=>this.path();$('ex').onclick=()=>F.open(A)},
 path(){flow.open(A25);flow.next()}
};
ADAPT.read();
/* ---- خطوة تحقق قصيرة: تغذية راجعة فورية ---- */
const STEPS={check(s,h){sheet.innerHTML=h+`<h2>${s.q}</h2><div class="opts">${shuffle(s.opts.length).map(i=>`<button data-i="${i}">${s.opts[i][0]}</button>`).join('')}</div><p id="ck" role="status" style="margin:10px 0 0"></p>`;
 sheet.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(i){b.disabled=true;$('ck').textContent=s.opts[i][1];snd.play('again');return}
  sheet.querySelectorAll('[data-i]').forEach(x=>x.disabled=true);b.classList.add('on');b.style.opacity=1;snd.play('goal',1);$('ck').innerHTML=`<b>أحسنتِ.</b> ${s.opts[0][1]}<br><button class="go" id="ok" style="width:100%;margin-top:8px">الخطوة التالية</button>`;$('ok').onclick=()=>this.next();$('ok').scrollIntoView({block:'nearest'})})}};
/* ---- النشاط 1 بثلاثة مسارات ---- */
{const L1=A1.steps,[P,EX,C,W]=L1,T10=10/23.44,mo=slide('mo',0,359,1,90,'الشهر'),
  st=(t,f=Math.PI/2)=>{A1.tilt=t;A1.was=[0,0];$('mo').oninput=e=>A1.set(e.target.value*D2R);A1.set(f)},
  L0=[P,
  {k:'explore',only:0,q:'الخطوة 1: اسحبي الأرض إلى يونيو.',goals:['يونيو'],ui:mo,how:'انظري إلى نافذة «بقعة ضوء على مدينتك»: كم الزاوية؟ وكم ساعة النهار؟',init(){st(1)}},
  {k:'check',q:'كيف كانت القراءة في يونيو؟',opts:[['الأشعة شبه عمودية والنهار طويل','الزاوية قريبة من 90 درجة، والنهار أكثر من 13 ساعة.'],['الأشعة مائلة كثيرًا والنهار قصير','كانت الزاوية قريبة من 90 درجة. هل هذه أشعة مائلة؟']]},
  {k:'explore',only:1,q:'الخطوة 2: اسحبي الأرض إلى ديسمبر.',goals:['ديسمبر'],ui:mo,how:'قارني بقراءة يونيو: 89 درجة، ونهار 13.5 ساعة.',init(){st(1,.5)}},
  {k:'check',q:'ماذا تغيّر في ديسمبر؟',opts:[['زاد ميل الأشعة وقصر النهار','الزاوية 43 درجة تقريبًا، والنهار أقل من 11 ساعة.'],['بقيت القراءتان كما هما','الزاوية نزلت من 89 إلى 43 درجة. هل هذا ثبات؟'],['زاد طول النهار','في يونيو 13.5 ساعة، وفي ديسمبر 10.5. أيهما أطول؟']]},
  {k:'explore',only:2,q:'الخطوة 3: اضغطي «بلا ميل»، ثم لفّي الأرض حول الشمس.',goals:['محور بلا ميل'],ui:mo+'<div class="row t"><button id="t1">المحور مائل</button><button id="t0">بلا ميل</button></div>',how:'راقبي: هل تتغير القراءة من شهر إلى شهر؟',init(){const b=n=>{A1.tilt=n;press(['t1','t0'],n?0:1);A1.set(A1.f)};st(1);$('t1').onclick=()=>b(1);$('t0').onclick=()=>b(0);b(1)}},
  {k:'check',q:'ماذا حدث للقراءات بلا ميل؟',opts:[['تساوت طوال السنة، فاختفت الفصول','إذن الميل هو الذي يصنع الفرق بين الصيف والشتاء.'],['زاد الفرق بين الصيف والشتاء','كانت القراءة ثابتة في كل الشهور. هل يبقى فرق؟']]},
  C,{...W,opts:[W.opts[0],W.opts[1]]},
  {k:'write',q:'أكملي الجملة: ترتفع الحرارة في الصيف لأن … والدليل أن …',ph:'لأن …، والدليل أن …'}],
  L2=[P,{...EX,q:'صمّمي مقارنتك: ما سبب حرارة الصيف؟',how:''},C,W,
  {k:'explore',wi:1,q:'ماذا لو كان ميل المحور 10 درجات فقط؟',goals:['يونيو بميل 10','ديسمبر بميل 10'],ui:mo,how:'للمقارنة، بالميل الحقيقي: يونيو 89° ونهار 13.5 س، وديسمبر 43° ونهار 10.5 س.',init(){st(T10)}},
  {k:'one',id:'d',ok:1,q:'كيف تكون الفصول لو كان الميل 10 درجات؟',opts:['تختفي الفصول تمامًا','تبقى، ويقل الفرق بين الصيف والشتاء','تبقى، ويزيد الفرق بين الصيف والشتاء']},
  {k:'write',q:'اكتبي قاعدة عامة تربط ميل المحور بالفصول، واستشهدي بقراءتين.'}];
 const near=A1.near,reset=A1.reset;
 Object.defineProperty(A1,'steps',{get:()=>A1.LV[A1.run?.lv??1]});
 Object.assign(A1,{adapt:1,LV:[L0,L1,L2],reset(){reset.call(this);this.run={lv:ADAPT.lv('التفسير'),down:false,bonus:false,n:0}},
  near:a=>a.c===1&&a.d!==undefined&&a.d!==1?a.d===0?'الفصول تختفي عندما يكون الميل صفرًا. هل كانت قراءتا يونيو وديسمبر متساويتين بميل 10؟':'قارني الفرق بين يونيو وديسمبر بميل 10 بالفرق في الميل الحقيقي: أيهما أكبر؟':near(a),
  help:{claim:'<b>راجعي السبب.</b> سجّلي القراءتين في يونيو وديسمبر، ثم ألغي الميل. ما الذي اختفى؟',why:'<b>راجعي الدليل.</b> إجابتك عن السبب صحيحة. ابحثي عن شيء تغيّر بين يونيو وديسمبر، واختفى بلا ميل.',what:'<b>راجعي التحدي.</b> احسبي الفرق بين زاويتي يونيو وديسمبر، ثم قارنيه بالفرق في الميل الحقيقي.'},
  worked:'<br>وجّهت نورة مصباحًا إلى ورقة عموديًا، ثم مائلًا، من المسافة نفسها.<br><b>1. لاحظت:</b> البقعة العمودية صغيرة وساطعة، والمائلة واسعة وخافتة.<br><b>2. سألت:</b> ما الذي تغيّر؟ الزاوية. وما الذي ثبت؟ المسافة.<br><b>3. فسّرت:</b> الضوء نفسه توزّع على مساحة أكبر عندما مال، فقلّت شدته.<br><b>4. الدليل:</b> المسافة لم تتغير، فلا يمكن أن تكون هي السبب.',
  model2:A1.model+' ولو كان الميل 10 درجات لبقيت الفصول، لكن الفرق بين الصيف والشتاء يصبح أقل. القاعدة: كلما زاد ميل المحور زاد الفرق بين الفصول.',more2:'كيف تكون الفصول لو كان محور كوكب أفقيًا تقريبًا مثل أورانوس؟ (فصول شديدة الاختلاف).'})}
/* ---- بوصلة التفكير: التشخيص والمسار ---- */
const A25={id:25,extra:1,title:'بوصلة التفكير',skill:'تشخيص',line:'ستة مواقف تحدد مسارك',meta:'ستة مواقف قصيرة، 5 دقائق.',size:3,orig:[0,0,.4],pitch:.9,yaw:0,
 intro:'لكل مستكشفة طريقتها في التفكير. أجيبي عن ستة مواقف، فتضبط البوصلة مسارك في كل مهارة. ليست درجة، ومسارك يتغير كلما تقدمتِ.',
 reset(){this.st='ask';this.n=0;this.v=[];this.a=0;this.rt=0;hush()},
 tick(dt){this.rt+=dt;const t=this.st==='path'?(this.sel??-1)>=0?this.sel:null:this.n;if(t===null)return;const g=t*TAU/6+Math.PI/2;this.a+=clamp(Math.atan2(Math.sin(g-this.a),Math.cos(g-this.a)),-dt*4,dt*4)},
 at(i){const a=i*TAU/6+Math.PI/2;return pol(.92,a,this.st==='path'?.22+.3*ADAPT.s.lv[i]:.3)},
 draw(){G.shadow(0,0,.6);G.disc([0,0,.03],.6,'#16303a',.95);G.ring([0,0,.05],.6,.045,'#ffc93d');G.ring([0,0,.05],.92,.01,'#8fb6c9',{dash:36});const d=pol(.5,this.a,.12);G.arrow(V.mul(d,-.7),d,.028,'#ff5c29');G.ball([0,0,.12],.05,'white',{col:'#f4f0e6'});
  for(let i=0;i<6;i++){const p=this.at(i),path=this.st==='path',c=path?['#58b4e6','#ffc93d','#57d39b'][ADAPT.s.lv[i]]:i<this.n?'#ffc93d':i===this.n?'#ff5c29':'#6d7b80',z=calm?0:.012*Math.sin(now*2+i);G.tube([p[0],p[1],.03],p,.007,'#8fb6c9',{flat:1,a:.7});G.ball(V.add(p,[0,0,z]),path?.07:i===this.n?.075:.05,'white',{col:c});if(path||i<=this.n)G.glow(V.add(p,[0,0,z]),.15,c,.5);if(path||i===this.n)G.label('k'+i,V.add(p,[0,0,.13]),SK6[i],path&&i===this.sel?'hot':'')}},
 steps:[{k:'explore',q:'',goals:[],init(){ADAPT.s.d?A25.path():A25.ask()}}],
 dots(){return `<div class="dots" role="img" aria-label="الموقف ${this.n+1} من 6">${SK6.map((_,j)=>`<i class="${j<this.n?'d':j===this.n?'n':''}"></i>`).join('')}</div>`},
 ask(){this.st='ask';const [q,o]=DIAG[this.n];sheet.innerHTML=this.dots()+`<h2>${q}</h2><div class="opts">${shuffle(3).map(i=>`<button data-i="${i}">${o[i]}</button>`).join('')}</div>`;sheet.scrollTop=0;
  sheet.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{this.v.push(2-b.dataset.i);snd.play('star',this.n);this.n++;if(this.n<6)return this.ask();ADAPT.s.d=[...this.v];ADAPT.s.lv=[...this.v];ADAPT.save();this.path()})},
 path(){this.st='path';const s=ADAPT.s,w=this.sel=ADAPT.weak(),a1=done.includes(1);
  const row=(k,i)=>`<div class="trk"><span>${k}</span><i>${[0,1,2].map(j=>`<u style="background:${j<=s.lv[i]?TRC[s.lv[i]]:'#d3ccbb'}"></u>`).join('')}</i><b>${TRK[s.lv[i]]}</b></div>`;
  const next=w<0?`<b>إثراء لك:</b> كل مهاراتك في مسار التحدي. جرّبي <button data-v="20" class="lk">${A20.title}</button>`:s.pr[w]===undefined?`<b>خطوتك القادمة: ${SK6[w]}.</b> تدريب قصير من سؤال واحد.<br><button id="dr" style="margin-top:6px">ابدئي التدريب</button>`:`<b>واصلي التدرّب على ${SK6[w]}</b> في الجلسة ${LINK[w][1]}، في نشاط «${byId(LINK[w][0]).title}».`;
  sheet.innerHTML=`<h2>${a1?'مسارك بعد الجلسة الأولى':'ضُبطت البوصلة. هذا مسارك الآن.'}</h2><div style="margin-bottom:10px">${SK6.map(row).join('')}</div>${a1?`<div class="box">${next}</div>`:'<p class="s">كل مهارة لها مسار، ويتغير المسار بحسب إجاباتك في الأنشطة.</p>'}<div class="row"><button class="go" id="nx">${LES.ctx&&!(LES.ctx.a===1&&!a1)?'أكملي الجلسة':a1?'النشاط التالي':'إلى النشاط الأول'}</button><button id="hb">${LES.ctx?'إلى الجلسة':'كل الأنشطة'}</button></div>${a1?'<label class="s" for="cd" style="display:block;margin-top:12px">رمز الطالبة (اختياري، بلا اسم)</label><input id="cd" maxlength="12" autocomplete="off"><button id="cp" style="width:100%">انسخي مسارك للمعلمة</button><p class="s" id="cs" role="status"></p>':''}`;sheet.scrollTop=0;
  $('nx').onclick=()=>flow.open(a1?A2:A1);$('hb').onclick=hub;if($('dr'))$('dr').onclick=()=>this.drill(w);sheet.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>flow.open(byId(+b.dataset.v)));if($('cp'))$('cp').onclick=()=>this.copy()},
 drill(w){const [q,o]=DRILL[w];sheet.innerHTML=`<p class="s" style="margin:0">تدريب: ${SK6[w]}</p><h2>${q}</h2><div class="opts">${shuffle(3).map(i=>`<button data-i="${i}">${o[i][0]}</button>`).join('')}</div><p id="ck" role="status" style="margin:10px 0 0"></p>`;sheet.scrollTop=0;let miss=0;
  sheet.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(i){miss++;b.disabled=true;$('ck').textContent=o[i][1];snd.play('again');return}
   sheet.querySelectorAll('[data-i]').forEach(x=>x.disabled=true);b.classList.add('on');b.style.opacity=1;snd.play('win');ADAPT.s.pr[w]=miss;if(!miss)ADAPT.put(SK6[w],ADAPT.s.lv[w]+1);else ADAPT.save();
   $('ck').innerHTML=`${o[0][1]}<br>${miss?'':`<b>ارتفع مسارك في ${SK6[w]} إلى: ${TRK[ADAPT.s.lv[w]]}.</b><br>`}<button class="go" id="ok" style="width:100%;margin-top:8px">عودي إلى مسارك</button>`;$('ok').onclick=()=>this.path();$('ok').scrollIntoView({block:'nearest'})})},
 async copy(){const s=ADAPT.s,g=s.log.filter(x=>x.a===1).slice(-1)[0],t=`رحلة استكشاف الفضاء: المسار الشخصي\nالرمز: ${$('cd').value.trim()||'-'}\n${SK6.map((k,i)=>`${k}: ${s.d?TRK[s.d[i]]:'بلا تشخيص'} ← ${TRK[s.lv[i]]}`).join('\n')}\n${g?`النشاط 1: مسار ${TRK[g.lv]}، ${g.ok?'إجابة مكتملة':g.ext?'اكتمل النشاط ولم يكتمل سؤال التحدي':'يحتاج إلى متابعة'}، المحاولات ${g.n}${g.down?'، بعد الانتقال إلى مسار أسهل':''}`:''}\n(قبل السهم: التشخيص. بعده: المسار الآن.)`;
  try{await navigator.clipboard.writeText(t);set('cs','تم النسخ. الصقيه في رسالة إلى معلمتك.')}catch{const x=document.createElement('textarea');x.value=t;x.readOnly=true;x.setAttribute('aria-label','المسار');$('cs').replaceChildren('حددي النص وانسخيه:',x);x.select()}}};
