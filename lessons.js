/* التطبيق: خريطة الرحلة، والجلسة خطوة بخطوة، وملف الطالبة، وركن المعلمة.
   الجلسة 1 كاملة هنا، والجلسات من 2 إلى 8 في lesson2.js إلى lesson8.js. الجلستان 9 و10 تفتحان أنشطتها إلى أن يضاف شرحها. */
"use strict";
const SES=[
 {t:'الأرض تتحرك',g:'لماذا يتعاقب الليل والنهار؟ ولماذا تتغير الفصول؟',p:'40–45',a:[0,13,25,1],c:['#5fb7ea','#1c5c9c'],full:1},
 {t:'القمر وظواهره',g:'كيف يتغير شكل القمر؟ ومتى يحدث الكسوف والخسوف؟',p:'46–48',a:[2,23,3,19],c:['#e9e6dc','#8d9096'],full:1},
 {t:'المد والجزر وعائلة الشمس',g:'من يحرّك ماء البحر؟ ومن يدور معنا حول الشمس؟',p:'49–54',a:[4,17],c:['#5ed3c0','#14666d'],full:1},
 {t:'المدارات والمذنبات والحرارة',g:'لماذا لا تسقط الكواكب في الشمس؟',p:'50–54',a:[15,24,5],c:['#ffcf6b','#c2701c'],full:1},
 {t:'محكمة بلوتو والضوء الخفي',g:'هل بلوتو كوكب؟ وهل ما لا نراه غير موجود؟',p:'68، ثم 56–57',a:[6,21],c:['#e3c3a6','#8a5f48'],full:1},
 {t:'كيف نرصد الكون؟',g:'أي منظار نختار؟ ولماذا؟',p:'57–58',a:[22,7],c:['#a9c3e8','#3c5488'],full:1},
 {t:'السماء والنجوم',g:'ما الذي يخبرنا به لون النجم؟',p:'59–60',a:[16,8,18],c:['#ffe58a','#d99a12'],full:1},
 {t:'حياة النجوم والمجرات',g:'هل تعيش النجوم إلى الأبد؟',p:'60–63',a:[9,10],c:['#ff9d7a','#b23a2c'],full:1},
 {t:'رسالة من الماضي',g:'هل يمكن أن نرى نجمًا لم يعد موجودًا؟',p:'56 و64–65',a:[11,14,20],c:['#cfa9f0','#643f9e']},
 {t:'مستعمرتنا الفضائية',g:'أين نعيش إذا غادرنا الأرض؟',p:'66–67',a:[12],c:['#ef8a5c','#96391c']}];
const STEP1=['الأهداف','التهيئة','الانطلاق','الشرح','النشاط','الفصول','الخلاصة','التقويم','الختام'];
const STP={1:STEP1};
const FN={1:['goals','warm','launch','lec','act1','sea','sum','quiz','end']};
const QZ={1:[
 ['ما الذي ينتج عن دوران الأرض حول محورها؟',[['تعاقب الليل والنهار','تدور الأرض حول محورها مرة كل 24 ساعة، فيتعاقب الليل والنهار.'],['تعاقب الفصول الأربعة','الفصول تحتاج إلى سنة كاملة. ما الذي يتغير كل 24 ساعة؟'],['تغيّر شكل القمر','شكل القمر يتغير خلال شهر تقريبًا، ولا علاقة له بمحور الأرض.']]],
 ['لماذا تبدو الشمس متحركة في السماء؟',[['لأن الأرض تدور حول محورها','حركة الشمس في السماء حركة ظاهرية، والذي يدور هو الأرض.'],['لأن الشمس تدور حول الأرض كل يوم','تذكّري مدينتك في مجسم الأرض: من الذي كان يدور؟'],['لأن الرياح تدفعها','الرياح داخل غلاف الأرض، والشمس بعيدة جدًا عنه.']]],
 ['ما المدار؟',[['المسار الذي تسلكه الأرض حول الشمس','وهو مسار إهليلجي منتظم، تكمله الأرض في سنة.'],['الخط الوهمي الذي تدور الأرض حوله','هذا هو المحور. المدار مسار حول الشمس.'],['الوقت بين الشروق والغروب','هذا هو النهار. المدار مسار وليس وقتًا.']]],
 ['في أي شهر تصل أشعة الشمس شبه عمودية إلى مدينتك؟',[['يونيو','يميل نصفنا من الأرض نحو الشمس، فتكون الأشعة شبه عمودية والنهار أطول.'],['ديسمبر','في ديسمبر كانت الزاوية 43 درجة تقريبًا، والنهار أقصر.'],['سبتمبر','في سبتمبر لا يميل المحور نحو الشمس ولا بعيدًا عنها. ابحثي عن شهر أشد حرارة.']]]]};
/* حقول التهيئة الخاصة بكل جلسة: تظهر في «ملفي» وفي نص النتيجة */
const XF=[['dk','توقعي للبقع الداكنة'],['wf','أين ذهب الماء؟']];
const NQ=['','','سؤالان','ثلاثة أسئلة','أربعة أسئلة','خمسة أسئلة'];
/* ---- مجسمات الشرح ---- */
const LEC={size:3.4,H:9,f:0,play:0,sc:'day',city:24*D2R,
 day:{h:'الأرض تدور حول محورها',tx:'تكمل الأرض دورة حول <b>محورها</b> كل 24 ساعة. الجهة المقابلة للشمس نهار، والجهة الأخرى ليل.',more:'الأرض هي التي تدور، لذلك نسمي حركة الشمس في السماء <b>حركة ظاهرية</b>.',ask:'أين مدينتك ظهرًا؟ وعند منتصف الليل؟',size:3.7,orig:[.5,0,.78],pitch:.36,yaw:-.12},
 year:{h:'الأرض تدور حول الشمس',tx:'وهي تدور حول نفسها، تدور الأرض أيضًا حول الشمس في مسار منتظم اسمه <b>المدار</b>.',more:'شكل المدار إهليلجي، أي بيضي قليلًا. والمدة التي تكمل فيها الأرض دورة كاملة هي <b>السنة</b>. (رسمنا المدار أكثر استطالة ليظهر شكله.)',ask:'أكملي دورة كاملة: كم مرة دارت الأرض حول نفسها؟',size:3.2,orig:[0,0,.36],pitch:.85,yaw:-.2},
 sea:{h:'لماذا تتغير الفصول؟',tx:'محور الأرض <b>مائل 23.5 درجة</b>، ويبقى مائلًا في الاتجاه نفسه طوال السنة.',more:'',ask:'المسي كل فصل، وقارني القراءتين.',size:3.4,orig:[0,0,0],pitch:.85,yaw:-.3},
 SEA:[['الصيف',0,'يونيو: يميل نصفنا من الأرض نحو الشمس. الأشعة شبه عمودية، والنهار أطول.'],['الخريف',90,'سبتمبر: لا يميل المحور نحو الشمس ولا بعيدًا عنها. الحرارة معتدلة.'],['الشتاء',180,'ديسمبر: يميل نصفنا بعيدًا عن الشمس. الأشعة أكثر ميلًا، والنهار أقصر.'],['الربيع',270,'مارس: مثل الخريف، لا يميل المحور نحو الشمس ولا بعيدًا عنها.']],
 hour(H){this.H=((H%24)+24)%24;if($('hr'))$('hr').value=this.H;const n=Math.round(this.H*2)/2,h=Math.floor(n)%24,m=n%1?':30':'',t=`${h%12||12}${m} ${h<12?'صباحًا':'مساءً'}`;set('hrv',h===12&&!m?'الظهر':h===0&&!m?'منتصف الليل':t);
  const e=Math.sin((this.H-6)/12*Math.PI),up=e>0,c=$('sky');if(!c)return;const x=c.getContext('2d'),W=c.width,S=c.height;x.fillStyle=up?(e<.3?'#f0a265':'#7cc4ee'):'#0a1230';x.fillRect(0,0,W,S);if(up){x.fillStyle='#ffd84a';x.beginPath();x.arc(W*(.08+.84*(this.H-6)/12),S*.68-e*S*.42,13,0,7);x.fill()}else{x.fillStyle='#fff';for(let k=0;k<22;k++){x.beginPath();x.arc((k*97+31)%W,(k*41+9)%(S*.5)+6,2+k%3*.7,0,7);x.fill()}}x.fillStyle='#8a6a42';x.fillRect(0,S*.68,W,S);x.fillStyle='#fff';x.font='600 22px "Readex Pro",sans-serif';x.textAlign='left';x.fillText('الشرق',14,S*.94);x.textAlign='right';x.fillText('الغرب',W-14,S*.94)},
 orbit(f){this.f=clamp(f,0,1);if($('hr'))$('hr').value=this.f;const d=Math.round(this.f*365);set('hrv',d>=365?'سنة كاملة':`اليوم ${d}`)},
 season(i){this.i=i;this.to=this.SEA[i][1]*D2R;press(['z0','z1','z2','z3'],i);set('zt',this.SEA[i][2]);this.see[i]=1},
 turnTo(f){A1.set(f);win(null);const c=A1.calc();set('ra',Math.round(c.el)+' درجة');set('rb',c.day.toFixed(1)+' ساعة')},
 tick(dt){const D=this[this.sc];if(D.tick)return D.tick(this,dt);if(this.sc==='sea'){let d=this.to-A1.f;d-=Math.round(d/TAU)*TAU;if(Math.abs(d)>.002)this.turnTo(A1.f+(calm?d:clamp(d,-dt*2.2,dt*2.2)))}else if(this.play){if(this.sc==='day'){const o=this.H;this.hour(this.H+dt*3);if(o>this.H&&++this.turns>=1)this.stop()}else{this.orbit(this.f+dt*.11);if(this.f>=1)this.stop()}}},
 stop(){this.play=0;if($('pl'))$('pl').textContent=this[this.sc].pl||(this.sc==='day'?'شغّلي يومًا كاملًا':'شغّلي سنة كاملة')},
 draw(){const D=this[this.sc];if(D.draw)return D.draw(this);if(this.sc==='sea')return A1.draw();const z=.45;
  if(this.sc==='day'){const E=[-.1,0,z],s=[1,0,0],a=[0,Math.sin(.41),Math.cos(.41)],e2=V.cross(a,s),h=(this.H-12)/24*TAU,u=V.add(V.mul(s,Math.cos(h)),V.mul(e2,Math.sin(h))),p=V.add(V.mul(u,Math.cos(this.city)),V.mul(a,Math.sin(this.city))),q=V.add(E,V.mul(p,.57));
   G.shadow(-.1,0,.8);G.ball(E,.56,'earth',{B:globe(a,u,45),sun:[3,0,z]});G.tube(V.sub(E,V.mul(a,.8)),V.add(E,V.mul(a,.8)),.013,'#ffd24d');G.ball(q,.035,'white',{col:'#ff3b1f'});for(const y of[-.4,0,.4])G.arrow([1.35,y,z],[.75,y,z],.016,'#ff9e0d');G.sunball([1.75,0,z],.24);
   G.label('ax',V.add(E,V.mul(a,.92)),'المحور');G.label('ct',V.add(q,V.mul(p,.13)),'مدينتك','hot');G.label('sn',[1.75,0,z+.38],'الشمس');return}
  const A=1.2,B=1.02,C=.12,pt=t=>[C+A*Math.cos(t),B*Math.sin(t),.36],t=this.f*TAU,E=pt(t);G.sunball([0,0,.36],.2);for(let i=0;i<64;i++){const k=i/64;G.tube(pt(k*TAU),pt((k+1/64)*TAU),k<this.f?.018:.007,k<this.f?'#ff5c29':'#8b9a9c',{flat:1})}
  G.shadow(E[0],E[1],.2);const n=[-Math.sin(.41),0,Math.cos(.41)];G.ball(E,.15,'earth',{B:spinB(.41,now*2+this.f*60),sun:[0,0,.36]});G.tube(V.sub(E,V.mul(n,.24)),V.add(E,V.mul(n,.24)),.008,'#ffd24d');G.label('er',V.add(E,[0,0,.34]),'الأرض');G.label('sn',[0,0,.68],'الشمس');G.label('mr',pt(-Math.PI/2),'المدار')}};
/* ---- إدارة الشاشات ---- */
const pg=()=>$('app');
const LES={ctx:null,st:{},sub:0,s:1,
 read(){let v=null;try{v=JSON.parse(localStorage.getItem('space-les'))}catch{}this.st=v&&typeof v==='object'?v:{}},
 ss(n){return this.st['s'+n]||(this.st['s'+n]={see:[],q:{}})},
 cs(){return this.ss(this.s)},
 save(){try{localStorage.setItem('space-les',JSON.stringify(this.st))}catch{}},
 did(n){return n===13?!!load('space-pre'):n===14?!!load('space-post'):n===25?!!ADAPT.s.d:done.includes(n)},
 pct(i){const S=SES[i];if(S.full){const s=this.st['s'+(i+1)];return !s?0:s.end?1:Math.min(.95,(s.see.filter(Boolean).length)/STP[i+1].length)}return S.a.filter(n=>this.did(n)).length/S.a.length},
 go(h){if(location.hash===h||h===''&&!location.hash)route();else if(h==='')location.hash='#home';else location.hash=h},
 /* صفحة كاملة فوق المشهد */
 page(html,cls=''){this.ctx=null;theme();NAR.halt();window.tutorHide?.();stopCam();room=false;mode='off';win(null);act=HUB;flow.A=null;stepNow=null;LEC.play=0;$('stage').hidden=true;sheet.hidden=true;sheet.innerHTML='';const a=pg();a.hidden=false;a.className=cls;a.innerHTML=`<div class="w">${html}</div>`;a.scrollTop=0;document.title='رحلة استكشاف الفضاء';a.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>this.go(b.dataset.go));a.querySelectorAll('[data-run]').forEach(b=>b.onclick=()=>this.run(+b.dataset.run));},
 scene(){theme();if(!pg().hidden){pg().hidden=true;pg().innerHTML=''}$('stage').hidden=false;sheet.hidden=false;$('read').hidden=!arVoice()},
 run(n){const m=/^#s(\d+)(?:-(\d+))?/.exec(location.hash);this.next={s:m?+m[1]:1,step:m&&m[2]?+m[2]:0,a:n};this.go('#a'+n)},
 back(){this.ctx=null;history.back()},
 /* نشاط فُتح من جلسة: كل طريق للخروج يعيد إلى الجلسة */
 divert(a){const c=this.ctx;if(!c||a.id===c.a||c.a===1&&a.id===25)return false;this.back();return true},
 bar(t,back,bt){return `<nav class="bar1"><button data-go="${back}">${bt}</button><b>${t}</b></nav>`},
 /* ---- الرئيسية ---- */
 home(){const P=SES.map((_,i)=>this.pct(i)),cur=P.findIndex(x=>x<1),n=P.filter(x=>x===1).length,H=112,X=i=>i%2?22:78;
  let d='';SES.forEach((_,i)=>{const x=X(i),y=i*H+56;d+=i?` C${X(i-1)} ${y-H*.45} ${x} ${y-H*.55} ${x} ${y}`:`M${x} ${y}`});
  const row=(S,i)=>`<button class="stn ${i%2?'ev':''} ${P[i]===1?'dn':''}" style="top:${i*H}px" data-go="#s${i+1}"><i style="--a:${S.c[0]};--b:${S.c[1]};--p:${Math.round(P[i]*100)}">${art(i)}<em>${P[i]===1?'✓':i+1}</em>${i===cur?'<svg class="rk" viewBox="0 0 40 60" aria-hidden="true"><path d="M20 2c9 9 11 20 11 30v10H9V32C9 22 11 11 20 2z" fill="#f4f0e6"/><circle cx="20" cy="24" r="5" fill="#2a84bd"/><path d="M9 32 2 46l7-3zM31 32l7 14-7-3z" fill="#d8431f"/><path d="M14 43h12l-6 15z" fill="#ffb52e"/></svg>':''}</i><span><b>${S.t}</b><small>${S.g}</small></span></button>`;
  this.page(`<header class="hd"><h1>رحلة استكشاف الفضاء</h1><p>عشر محطات، من الأرض إلى أبعد المجرات. ${n?`أكملتِ ${n===1?'واحدة':n===2?'اثنتين':n} منها.`:'محطتك الأولى تنتظرك.'}</p><button class="go" data-go="#s${(cur<0?0:cur)+1}">${P[cur<0?0:cur]>0?'أكملي':'ابدئي'}: ${SES[cur<0?0:cur].t}</button></header>
  <div class="map1" style="height:${SES.length*H}px"><svg viewBox="0 0 100 ${SES.length*H}" preserveAspectRatio="none" aria-hidden="true"><path d="${d}" fill="none" stroke="#f4f0e6" stroke-opacity=".45" stroke-width="3" stroke-dasharray="2 11" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>${SES.map(row).join('')}</div>
  <div class="tiles"><button data-go="#me"><b>ملفي</b><small>مساري وإجاباتي وسؤالي العلمي</small></button><button data-go="#list"><b>كل الأنشطة</b><small>22 نشاطًا بالواقع المعزز</small></button><button id="bk"><b>بطاقة المسح</b><small>المربع الأسود الذي تظهر فوقه المجسمات</small></button><button data-go="#t1"><b>ركن المعلمة</b><small>الاستراتيجيات وخطوات التنفيذ</small></button></div>
  <div id="inst" class="note" hidden><b>أضيفي الرحلة إلى شاشة جوالك</b><p id="instt"></p><button id="insb" hidden>أضيفي التطبيق</button></div>`,'home');
  $('bk').onclick=()=>{$('card').hidden=false;$('cClose').focus()};PWA.paint()},
 /* ---- الجلسة ---- */
 show(s,k){if(!SES[s-1])return this.home();if(!SES[s-1].full)return this.soon(s);const N=STP[s].length,st=this.ss(s);this.s=s;if(!k)k=Math.min(N,(st.see.lastIndexOf(1)+1)||1);if(k<1||k>N)k=1;history.replaceState(null,'',`#s${s}-${k}`);for(let i=0;i<k;i++)st.see[i]=st.see[i]||(i===k-1?1:0);this.save();this.k=k;this[FN[s][k-1]]()},
 at(k){return `#s${this.s}-${k}`},
 ttl(){return `الجلسة ${this.s}: ${SES[this.s-1].t}`},
 steps(){const st=this.cs(),T=STP[this.s];return `<ol class="stp" aria-label="خطوات الجلسة">${T.map((t,i)=>`<li><button data-go="${this.at(i+1)}" class="${i+1===this.k?'n':st.see[i]?'d':''}" aria-label="${t}" ${i+1===this.k?'aria-current="step"':''}></button></li>`).join('')}</ol><p class="stn1">${T[this.k-1]} · ${this.k} من ${T.length}</p>`},
 foot(nx='التالي'){return `<div class="ft">${this.k>1?`<button data-go="${this.at(this.k-1)}">السابق</button>`:''}${this.k<STP[this.s].length?`<button class="go" id="fn" data-go="${this.at(this.k+1)}">${nx}</button>`:''}</div>`},
 one(html,nx,key){this.page(this.bar(this.ttl(),'','الرحلة')+this.steps()+NAR.btn()+html+this.foot(nx),'les');NAR.mount(key||`s${this.s}-${this.k}`,()=>NAR.collect(pg()))},
 goals(){this.one(`<section class="cd hero">${art(0)}<h1>الأرض تتحرك</h1><p>كل يوم تشرق الشمس وتغرب، وكل سنة يعود الصيف ثم الشتاء. ما الذي يحدث لكوكبنا؟</p><p class="s">الدرس الأول: الأرض والنظام الشمسي. كتاب العلوم، ص 40–45.</p></section>
  ${this.gl(1)}`,'ابدئي الجلسة')},
 gl(n){const G=GOALS[n-1];return `<section class="cd"><h2>الهدف العام</h2><p>${G[0]}</p></section><section class="cd"><h2>الأهداف الإجرائية</h2><p>في نهاية الجلسة يُتوقع من الطالبة أن:</p><ol class="ob">${G.slice(1).map(x=>`<li>${x}</li>`).join('')}</ol></section>`},
 field(id,l,ph){return `<label for="${id}">${l}</label><textarea id="${id}" placeholder="${ph}"></textarea>`},
 bind(ids){for(const id of ids){const e=$(id);e.value=this.cs()[id]||'';e.oninput=()=>{this.cs()[id]=e.value;this.save()}}},
 warm(){const o=['نعم','لا','لست متأكدة'],st=this.cs();this.one(`<section class="cd"><h1>هل نكون أقرب إلى الشمس في الصيف؟</h1><p>اختاري رأيك الآن. لن نصحّحه، وسنعود إليه في نهاية الجلسة.</p><div class="ch">${o.map((t,i)=>`<button data-o="${i}" aria-pressed="${st.op===i}" class="${st.op===i?'on':''}">${t}</button>`).join('')}</div></section>
  <section class="cd"><h2>قبل أن نبدأ</h2><p class="s">هذه مثل المطوية في كتابك، ص 41.</p>${this.field('know','ماذا أعرف عن حركة الأرض؟','اكتبي ما يخطر ببالك')}${this.field('want','ماذا أريد أن أعرف؟','سؤال أو سؤالان')}</section>`);
  this.pick('o','op',()=>snd.play('goal',1));this.bind(['know','want'])},
 pick(d,k,f){const st=this.cs(),L=pg().querySelectorAll(`[data-${d}]`);L.forEach(b=>b.onclick=()=>{st[k]=+b.dataset[d];this.save();L.forEach(x=>{const on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)});f?.()})},
 mis(n,t,x,m){const d=this.did(n);return `<button class="ms ${d?'dn':''}" data-run="${n}"><i>${d?'✓':'◀'}</i><span><b>${t}</b><small>${x}</small></span><em>${d?'تم':m}</em></button>`},
 launch(){this.one(`<section class="cd"><h1>جاهزة للإقلاع؟</h1><p>ثلاث مهمات قصيرة قبل أن تبدأ الرحلة. بعد كل مهمة تعودين إلى هنا.</p>${this.mis(13,'بوابتا الرأي','عشر عبارات قبل الرحلة. ليست درجة.','6 دقائق')}${this.mis(0,'منصة الإطلاق','رواد الفضاء السعوديون، وسؤالك العلمي، ثم الإقلاع.','8 دقائق')}${this.mis(25,'بوصلة التفكير','ستة مواقف تختار لك مسارك. يمكنك إنجازها في البيت.','5 دقائق')}</section><section class="cd"><h2>جهّزي البطاقة</h2><p>تظهر المجسمات فوق بطاقة المسح. بلا بطاقة؟ اختاري «بلا كاميرا» داخل المهمة.</p><button id="bk">اعرضي بطاقة المسح</button></section>`);$('bk').onclick=()=>{$('card').hidden=false;$('cClose').focus()}},
 /* شرح بمجسم: المشهد فوق، والكلام في اللوحة */
 lecture(sc,prev,next,nt){const L=LEC,D=L[sc];this.ctx=null;this.scene();$('read').hidden=true;NAR.halt();stopCam();room=false;mode='3d';L.sc=sc;L.play=0;L.turns=0;act=L;flow.A=null;stepNow={k:'lec'};orig=D.orig;size=D.size;yaw=D.yaw;pitch=D.pitch;zoom=1;win(null);$('ttl').textContent=`الجلسة ${this.s}: ${STP[this.s][this.k-1]}`;$('exit').hidden=false;$('exit').textContent='الرحلة';
  const ui=D.ui?D.ui(L):sc==='sea'?`<div class="row t">${L.SEA.map((x,i)=>`<button id="z${i}">${x[0]}</button>`).join('')}</div><p id="zt" role="status" style="margin:8px 0;min-height:3.2em"></p><div class="two" style="grid-template-columns:1fr 1fr"><div><small>زاوية الأشعة ظهرًا</small><b id="ra"></b></div><div><small>طول النهار</small><b id="rb"></b></div></div>`:slide('hr',0,sc==='day'?23.99:1,sc==='day'?.01:.001,0,sc==='day'?'الوقت في مدينتك':'رحلة الأرض')+(sc==='day'?'<canvas id="sky" width="640" height="104" role="img" aria-label="السماء فوق مدينتك" style="display:block;width:100%;border-radius:12px;margin-bottom:8px"></canvas>':'')+`<button id="pl" style="width:100%;margin-bottom:8px"></button>`;
  sheet.innerHTML=this.steps()+NAR.btn()+`<h2>${D.h}</h2><p>${D.tx}</p>${MI.html(sc)}${ui}<div class="box"><b>لاحظي:</b> ${D.ask}</div>${D.more?`<p>${D.more}</p>`:''}<div class="row"><button id="lp">السابق</button><button class="go" id="ln">${nt||'التالي'}</button></div>`;sheet.scrollTop=0;sheet.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>this.go(b.dataset.go));$('lp').onclick=prev;$('ln').onclick=next;
  if(D.init)D.init(L);else if(sc==='sea'){A1.tilt=1;A1.f=Math.PI/2;L.see=[];L.season(0);L.turnTo(A1.f);[0,1,2,3].forEach(i=>$('z'+i).onclick=()=>L.season(i))}
  else{L.stop();const f=v=>sc==='day'?L.hour(v):L.orbit(v);f(sc==='day'?9:0);$('hr').oninput=e=>{L.stop();f(+e.target.value)};$('pl').onclick=()=>{if(L.play)return L.stop();L.turns=sc==='day'?-1:0;if(sc==='year'&&L.f>=1)L.orbit(0);if(sc==='day')L.turns=0;L.play=1;$('pl').textContent='أوقفي الحركة'}}
  MI.start(sc);NAR.mount({day:'s1-4a',year:'s1-4b',sea:'s1-6'}[sc]||`s${this.s}-${this.k}`,()=>{const l=NAR.collect(sheet).filter(x=>x.el.id!=='zt');if(sc==='sea'){const b=l.pop();L.SEA.forEach((x,i)=>l.push({el:$('zt'),t:x[2],f:()=>L.season(i)}));if(b)l.push(b)}else if(l[0])l[0].f=()=>{if(!L.play)$('pl')?.click()};return l})},
 lec(){this.lecture('day',()=>this.go('#s1-3'),()=>this.lecture('year',()=>this.lec(),()=>this.go('#s1-5'),'إلى النشاط'))},
 sea(){this.lecture('sea',()=>this.go('#s1-5'),()=>this.go('#s1-7'))},
 act1(){const d=this.did(1),t=ADAPT.lv('التفسير');this.one(`<section class="cd"><h1>لماذا الصيف أشد حرارة؟</h1><p>قالت زميلتك: «الصيف أشد حرارة لأن الأرض تقترب من الشمس». قيسي بنفسك، ثم احكمي.</p><ul class="ob"><li>توقّعي السبب.</li><li>اسحبي الأرض، وقيسي زاوية الأشعة وطول النهار.</li><li>ألغي ميل المحور، ولاحظي ما يتغير.</li><li>فسّري، واذكري دليلك.</li></ul>${this.mis(1,d?'أعيدي النشاط':'افتحي النشاط',ADAPT.s.d?`مسارك في التفسير: ${TRK[t]}`:'المسار الأساسي. تختار لك بوصلة التفكير مسارك.','10 دقائق')}</section>${d?'<section class="cd ok"><b>أنجزتِ النشاط.</b><p>الخطوة التالية تجمع ما لاحظتِه في فكرة واحدة.</p></section>':''}`)},
 sum(){this.one(`<section class="cd"><h1>ماذا تعلمنا؟</h1><div class="cmp"><div><h3>حول المحور</h3><p>المدة: 24 ساعة</p><p>ينتج: الليل والنهار</p></div><div><h3>حول الشمس</h3><p>المدة: سنة</p><p>ينتج، مع ميل المحور: الفصول</p></div></div></section>
  <section class="cd"><h2>صحيح أم خطأ شائع؟</h2><p>«الصيف حار لأن الأرض تقترب من الشمس».</p><div class="ch" id="my"><button data-m="0">صحيح</button><button data-m="1">خطأ شائع</button></div><p id="myt" role="status"></p></section>
  <section class="cd"><h2>مفردات الجلسة</h2><p class="s">فكّري في المعنى أولًا، ثم المسي الكلمة.</p>${[['المحور','خط وهمي تدور الأرض حوله، وهو مائل 23.5 درجة.'],['المدار','مسار إهليلجي منتظم تسلكه الأرض حول الشمس.'],['السنة','الزمن الذي تكمل فيه الأرض دورة واحدة حول الشمس.']].map(x=>`<details><summary>${x[0]}</summary><p>${x[1]}</p></details>`).join('')}</section>
  <section class="cd aya"><p>قال الله تعالى: ﴿وَهُوَ الَّذِي خَلَقَ اللَّيْلَ وَالنَّهَارَ وَالشَّمْسَ وَالْقَمَرَ كُلٌّ فِي فَلَكٍ يَسْبَحُونَ﴾</p><p class="s">سورة الأنبياء، الآية 33. في كتابك ص 44.</p></section>`,'إلى التقويم');
  pg().querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{const g=b.dataset.m==='1';pg().querySelectorAll('[data-m]').forEach(x=>x.classList.toggle('on',x===b));$('myt').innerHTML=g?'<b>أحسنتِ.</b> عندما ألغينا ميل المحور تساوت القراءات، مع أن بُعد الأرض لم يتغير.':'تذكّري النشاط: ماذا حدث للفصول عندما ألغينا ميل المحور، والبُعد كما هو؟';snd.play(g?'goal':'again',2)})},
 quiz(){const st=this.cs(),Q=QZ[this.s],NN=Q.length;this.one(`<section class="cd"><h1>اختبري فهمك</h1><p>${NQ[NN]}. إذا أخطأتِ فاقرئي التلميح، ثم حاولي مرة ثانية.</p></section>${Q.map(([q,o],i)=>`<section class="cd qz" data-q="${i}"><h2>${i+1}. ${q}</h2><div class="op">${shuffle(3).map(j=>`<button data-j="${j}">${o[j][0]}</button>`).join('')}</div><p class="fb" role="status"></p></section>`).join('')}`);
  const fin=()=>{const v=Object.values(st.q);if(v.length===NN&&!$('qr')){const e=document.createElement('section');e.id='qr';e.className='cd ok';const n=v.filter(x=>x===0).length;e.innerHTML=`<b>أجبتِ عن ${n} من ${NN} من أول محاولة.</b><p>${n===NN?'فهمك واضح. انتقلي إلى الختام.':'راجعي ما احتاج إلى محاولة أخرى، ثم انتقلي إلى الختام.'}</p>`;pg().querySelector('.ft').before(e)}};
  pg().querySelectorAll('.qz').forEach(b=>{const i=+b.dataset.q,o=Q[i][1],fb=b.querySelector('.fb'),B=b.querySelectorAll('button');let miss=0;const win1=()=>{B.forEach(x=>{x.disabled=true;x.classList.toggle('on',x.dataset.j==='0')});fb.innerHTML=`<b>صحيح.</b> ${o[0][1]}`};if(st.q[i]!==undefined)win1();
   B.forEach(x=>x.onclick=()=>{if(x.dataset.j!=='0'){miss++;x.disabled=true;fb.textContent=o[x.dataset.j][1];snd.play('again');return}win1();st.q[i]=miss;this.save();snd.play('goal',i);fin()})});fin()},
 END:{1:{q:'هل نكون أقرب إلى الشمس في الصيف؟',ex:'ماذا حدث عندما ألغينا ميل المحور؟ ولماذا؟',a:'تساوت القراءات طوال السنة، فاختفت الفصول، لأن ميل المحور هو الذي يغيّر زاوية الأشعة وطول النهار.',
   hw:L=>`<p class="s">سؤال «التفكير الناقد»، ص 55. ناقشي إجابتك مع معلمتك في الجلسة القادمة.</p>${L.field('hw','كيف تكون الفصول لو زاد ميل محور الأرض على 23.5 درجة؟','أتوقع أن … لأن …')}`,
   fin:['المحطة الأولى','عرفتِ كيف تتحرك الأرض، وفسّرتِ الفصول بدليل.'],left:[['النشاط',1],['الاختبار القبلي',13],['منصة الإطلاق',0]],
   pic:'<circle cx="60" cy="60" r="25" fill="#5fb7ea"/><path d="M42 52q12-10 20-2t18-4q4 8 4 14-10 2-16 10t-14 4q2-10-6-12t-6-10z" fill="#3f9a5c"/><path d="M50 20 70 100" stroke="#ffc93d" stroke-width="3" stroke-linecap="round"/>'}},
 end(){const st=this.cs(),E=this.END[this.s],O=['نعم','لا','لست متأكدة'],C=['غيّرتُ رأيي','ثبتُّ على رأيي','ما زلت محتارة'];this.one(`<section class="cd"><h1>عودي إلى رأيك الأول</h1><p>سألناك: ${E.q} ${st.op===undefined?'لم تسجّلي رأيًا في البداية.':`وكان رأيك: <b>${O[st.op]}</b>.`} والآن؟</p><div class="ch">${C.map((t,i)=>`<button data-c="${i}" class="${st.ch===i?'on':''}" aria-pressed="${st.ch===i}">${t}</button>`).join('')}</div>${this.field('ev','ما الدليل الذي اعتمدتِ عليه؟','الدليل أن …')}</section>
  <section class="cd"><h2>بطاقة الخروج</h2>${this.field('ex',E.ex,'جملة أو جملتان')}<button id="cm">قارني إجابتك</button><div id="cmt" class="note" hidden><b>الإجابة المتوقعة</b><p>${E.a}</p></div></section>
  <section class="cd"><h2>الواجب</h2>${E.hw(this)}</section>
  <button class="go big" id="fi">${st.end?'أكملتِ الجلسة. عودي إلى الرحلة':'أنهي الجلسة'}</button>`);
  this.bind(['ev','ex','hw']);this.pick('c','ch');
  $('cm').onclick=()=>{if(!$('ex').value.trim()){$('ex').placeholder='اكتبي إجابتك أولًا، ثم قارنيها.';$('ex').focus();return}$('cmt').hidden=false;$('cm').hidden=true};
  $('fi').onclick=()=>{if(st.end)return this.go('');st.end=1;this.save();this.fin()}},
 fin(){const st=this.cs(),E=this.END[this.s],Q=QZ[this.s].length,n=Object.values(st.q).filter(x=>x===0).length,m=[...E.left.map(x=>[x[0],this.did(x[1])]),['التقويم',Object.keys(st.q).length===Q]].filter(x=>!x[1]);snd.play('win');this.page(this.bar(`الجلسة ${this.s}`,'','الرحلة')+`<section class="cd hero ctr"><svg viewBox="0 0 120 120" width="120" height="120" aria-hidden="true"><circle cx="60" cy="60" r="56" fill="#ffc93d"/><circle cx="60" cy="60" r="46" fill="#17322b"/>${E.pic}</svg><h1>أكملتِ ${E.fin[0]}</h1><p>${E.fin[1]}</p>${Object.keys(st.q).length?`<p>التقويم: ${n} من ${Q} من أول محاولة.</p>`:''}</section>${m.length?`<section class="cd"><h2>بقي عليك</h2><p>${m.map(x=>x[0]).join('، ')}. يمكنك العودة إليها متى شئتِ.</p></section>`:''}<button class="go big" data-go="">إلى خريطة الرحلة</button><button class="big" data-go="#me">أرسلي نتيجتك للمعلمة</button>`,'les')},
 soon(s){const S=SES[s-1];this.page(this.bar(`الجلسة ${s}`,'','الرحلة')+(NAR.can('s'+s)?NAR.btn('استمعي إلى أهداف الجلسة'):'')+`<section class="cd hero">${art(s-1)}<h1>${S.t}</h1><p>${S.g}</p><p class="s">كتاب العلوم، ص ${S.p}.</p></section>${this.gl(s)}<section class="cd"><h2>أنشطة الجلسة</h2>${S.a.map(n=>{const a=byId(n);return this.mis(n,a.title,a.line||'قارني كوكبتك قبل الرحلة وبعدها',a.skill||'اختبار بعدي')}).join('')}</section><p class="s ctr">شرح هذه الجلسة وتقويمها قيد الإعداد.</p>`,'les');if(NAR.can('s'+s))NAR.mount('s'+s,()=>NAR.collect(pg()))},
 /* ---- ملفي ---- */
 me(){const q=keep('space-q'),pre=load('space-pre'),post=load('space-post'),n=v=>v.filter((_,i)=>right(v,i)).length,O=['نعم','لا','لست متأكدة'],line=(t,x)=>x?`<div class="ln"><b>${t}</b><p>${esc(x)}</p></div>`:'',SS=Object.keys(STP).map(Number).filter(i=>this.st['s'+i]),mine=SS.map(i=>{const st=this.ss(i),x=line('ماذا أعرف؟',st.know)+line('ماذا أريد أن أعرف؟',st.want)+XF.map(x=>line(x[1],st[x[0]])).join('')+line('مقارنتي بين كوكبين',st.df&&st.pa!==undefined?`${SOL[st.pa][0]} و${SOL[st.pb][0]}: ${st.df}`:st.df)+line('دليلي',st.ev)+line('بطاقة الخروج',st.ex)+line('الواجب',st.hw);return x&&`<h3>الجلسة ${i}: ${SES[i-1].t}</h3>${x}`}).join('');
  this.page(this.bar('ملفي','','الرحلة')+`<section class="cd"><h2>سؤالي العلمي</h2><p>${q?esc(q):'ستكتبينه في منصة الإطلاق.'}</p></section>
  <section class="cd"><h2>مهاراتي في التفكير الناقد</h2>${ADAPT.s.d?SK6.map((k,i)=>`<div class="trk"><span>${k}</span><i>${[0,1,2].map(j=>`<u style="background:${j<=ADAPT.s.lv[i]?TRC[ADAPT.s.lv[i]]:'#d3ccbb'}"></u>`).join('')}</i><b>${TRK[ADAPT.s.lv[i]]}</b></div>`).join(''):`<p>اضبطي بوصلة التفكير لتعرفي مسارك.</p><button data-run="25">بوصلة التفكير</button>`}</section>
  <section class="cd"><h2>الاختبار</h2><p>${post?`قبل الرحلة: ${pre?n(pre)+' من 10':'لا يوجد'}. بعدها: ${n(post)} من 10.`:pre?'أكملتِ الاختبار القبلي. تظهر المقارنة بعد الاختبار البعدي.':'لم تبدئي بعد.'}</p></section>
  <section class="cd"><h2>إجاباتي في الجلسات</h2>${mine||'<p>ستظهر هنا إجاباتك المكتوبة.</p>'}</section>
  <section class="cd"><h2>أرسلي نتيجتك</h2><label for="cd">رمزك (اختياري، بلا اسم)</label><input id="cd" maxlength="12" autocomplete="off"><button class="go" id="cp" style="width:100%">انسخي النتيجة للمعلمة</button><p id="cs" role="status"></p></section>
  <button class="big" id="wipe">طالبة جديدة على هذا الجهاز</button>`,'les');
  $('cp').onclick=async()=>{const t=['رحلة استكشاف الفضاء',`الرمز: ${$('cd').value.trim()||'-'}`,`الاختبار القبلي: ${pre?n(pre)+' من 10':'-'}`,q?`السؤال العلمي: ${q}`:'',ADAPT.s.d?`المسارات: ${SK6.map((k,i)=>k+' '+TRK[ADAPT.s.lv[i]]).join('، ')}`:'',
   ...SS.flatMap(i=>{const st=this.ss(i),v=Object.values(st.q);return[`— الجلسة ${i}: ${SES[i-1].t} —`,`الخطوات: ${st.see.filter(Boolean).length} من ${STP[i].length}${st.end?'، اكتملت':''}`,`التقويم: ${v.length?v.filter(x=>x===0).length+` من ${QZ[i].length} من أول محاولة`:'-'}`,`الرأي الأول: ${st.op===undefined?'-':O[st.op]}، ثم: ${st.ch===undefined?'-':['غيّرت رأيها','ثبتت على رأيها','ما زالت محتارة'][st.ch]}`,st.gp?`توقع بُعد القمر في النموذج: ${st.gp} سم`:'',...[['تعرف',st.know],['تريد أن تعرف',st.want],...XF.map(x=>[x[1].replace('توقعي','توقعها'),st[x[0]]]),['مقارنة كوكبين',st.df&&`${SOL[st.pa][0]} و${SOL[st.pb][0]}: ${st.df}`],['الدليل',st.ev],['بطاقة الخروج',st.ex],['الواجب',st.hw]].filter(x=>x[1]).map(x=>`${x[0]}: ${x[1]}`)]})].filter(Boolean).join('\n');
   try{await navigator.clipboard.writeText(t);set('cs','تم النسخ. الصقيها في رسالة إلى معلمتك.')}catch{const x=document.createElement('textarea');x.value=t;x.readOnly=true;x.setAttribute('aria-label','النتيجة');$('cs').replaceChildren('حددي النص وانسخيه:',x);x.select()}};
  let sure=0;$('wipe').onclick=e=>{if(!sure){sure=1;e.currentTarget.textContent='اضغطي مرة ثانية لمسح إجابات الطالبة السابقة';return}wipeAll();this.go('')}},
 /* ---- ركن المعلمة ---- */
 TCH:{1:{R:[['5','التهيئة','اطرحي السؤال، وسجّلي عدد الآراء دون تصحيح.'],['6','الاختبار القبلي','اشرحي طريقة الدخول، ولا تناقشي الإجابات.'],['8','منصة الإطلاق','اربطي قصص الرواد بطموح الطالبات.'],['10','النشاط 1','تجوّلي واسألي: ماذا تغيّر في بقعة الضوء؟'],['8','تثبيت المحتوى','اعرضي شاشتي «الشرح» و«الفصول»، وناقشي الشكل 2 ص 45.'],['4','النقاش','عودي إلى الآراء: من غيّرت رأيها؟ ولماذا؟'],['4','الختام','اطلبي بطاقة الخروج، ثم إرسال النتيجة.']],
   st:'<p><b>توقع ولاحظ وفسّر:</b> تسجّل الطالبة رأيها في سبب الصيف، ثم تقيس، ثم تفسّر.</p><p><b>جدول التعلم (المطوية ص 41):</b> تكتب ما تعرفه وما تريد معرفته، وتكمل ما تعلمته في الجلسة 9.</p>',
   b:['اطبعي بطاقة مسح لكل طالبتين.','اطلبي إنجاز «بوصلة التفكير» في البيت، على الجوال والمتصفح نفسيهما.','جوالات قليلة؟ اعرضي نشاطًا واحدًا على الشاشة، واجعلي طالبة تحرّكه.']}},
 teacher(n){const T=this.TCH[n]||this.TCH[n=1];
  this.page(this.bar('ركن المعلمة','','الرحلة')+`<section class="cd hero"><h1>الجلسة ${n}: ${SES[n-1].t}</h1><p><b>الهدف العام:</b> ${GOALS[n-1][0]}</p><div class="ch">${Object.keys(this.TCH).map(i=>`<button data-go="#t${i}" class="${+i===n?'on':''}" ${+i===n?'aria-current="page"':''}>الجلسة ${i}</button>`).join('')}</div></section>
  <section class="cd"><h2>الاستراتيجيات التدريسية</h2>${T.st}</section>
  <section class="cd"><h2>خطوات التنفيذ، 45 دقيقة</h2>${T.R.map(x=>`<div class="tl"><b>${x[0]} د</b><div><b>${x[1]}</b><p>${x[2]}</p></div></div>`).join('')}</section>
  <section class="cd"><h2>قبل الحصة</h2><ul class="ob">${T.b.map(x=>`<li>${x}</li>`).join('')}</ul></section>
  <section class="cd"><h2>الإجابات المتوقعة</h2><p>في دليل المعلمة فقط، لأن هذا التطبيق مفتوح للطالبات.</p></section>`,'les')}
};
const wipeAll=()=>{for(const k of['space-done','space-q','space-pre','space-post','space-adapt','space-les'])try{localStorage.removeItem(k)}catch{}done=[];ADAPT.read();LES.read();flow.text=''};
/* ---- التثبيت على الجوال ---- */
const PWA={ev:null,on:/github\.io$|^127\.|^localhost/.test(location.hostname),
 paint(){const b=$('inst');if(!b||!this.on||matchMedia('(display-mode: standalone)').matches||navigator.standalone)return;const ios=/iphone|ipad|ipod/i.test(navigator.userAgent);if(!ios&&!this.ev)return;b.hidden=false;
  set('instt',ios?'في Safari: اضغطي زر المشاركة، ثم «إضافة إلى الشاشة الرئيسية». أضيفيه قبل أن تبدئي، لأن إجاباتك تُحفظ في المكان الذي تبدئين منه.':'يفتح مثل أي تطبيق، وتجدينه بجانب تطبيقاتك.');
  if(this.ev){$('insb').hidden=false;$('insb').onclick=async()=>{this.ev.prompt();await this.ev.userChoice;this.ev=null;$('inst').hidden=true}}}};
if(PWA.on){for(const[r,h]of[['manifest','manifest.webmanifest'],['apple-touch-icon','icon-180.png']]){const l=document.createElement('link');l.rel=r;l.href=h;document.head.append(l)}
 addEventListener('beforeinstallprompt',e=>{e.preventDefault();PWA.ev=e;PWA.paint()});navigator.serviceWorker?.register('sw.js').catch(()=>{})}
LES.read();
