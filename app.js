/* سير النشاط: توقع، ثم استكشاف، ثم إجابة، ثم دليل، ثم تغذية راجعة، مع محاولتين. */
"use strict";
{ let r='';BITS.forEach((b,y)=>[...b].forEach((c,x)=>{if(c==='1')r+=`<rect x="${30+x*10}" y="${30+y*10}" width="10.1" height="10.1" fill="#fff"/>`}));
  $('mk').innerHTML=`<svg viewBox="12 12 76 76" role="img" aria-label="بطاقة المسح"><rect width="100" height="100" fill="#fff"/><rect x="20" y="20" width="60" height="60" fill="#000"/>${r}</svg>`; }
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const shuffle=n=>{const a=[...Array(n).keys()];for(let i=n-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const digits=n=>{if(n.nodeType===3){if(/\d/.test(n.data)&&n.parentNode?.nodeName!=='TEXTAREA')n.data=ar(n.data)}else n.childNodes.forEach(digits)};
new MutationObserver(m=>m.forEach(r=>r.type==='characterData'?digits(r.target):r.addedNodes.forEach(digits))).observe(document.body,{childList:true,subtree:true,characterData:true});
let done=[];try{done=JSON.parse(localStorage.getItem('space-done')||'[]')}catch{}
var stepNow=null;
const keep=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k)||'';localStorage.setItem(k,v)}catch{return''}};
const win=(t,x,paint)=>{$('win').hidden=t===null;if(t===null)return;$('wt').textContent=t;$('wx').textContent=x||'';$('wc').hidden=!paint;if(paint){const c=$('wc').getContext('2d');c.clearRect(0,0,184,184);paint(c,184)}};
const flow={
 A:null,i:-1,tries:0,ans:{},text:'',hint:'',
 open(a){if(LES.divert(a))return;LES.scene();NAR.halt();snd.play('open');room=!!a.room;look=[0,0];recenter=true;scanId=null;this.A=a;act=a;a.reset();this.i=-1;this.tries=0;this.ans={};this.text='';this.hint='';stepNow=null;orig=a.orig||[0,0,0];size=a.size||3.3;yaw=a.yaw??-.3;pitch=a.pitch??.85;zoom=1;turn0=null;win(null);
  $('ttl').textContent=(a.id&&a.id<13?ar(a.id)+'. ':'')+a.title;$('exit').hidden=false;$('exit').textContent=LES.ctx?'إلى الجلسة':'كل الأنشطة';if(location.hash!=='#a'+a.id)history.replaceState(null,'','#a'+a.id);theme();
  sheet.innerHTML=(NAR.can('a'+a.id)?NAR.btn('استمعي إلى المهمة'):'')+`<h1>${a.title}</h1><p class="s">${a.meta||`المهارة: ${a.skill}. ${a.who}، ${ar(a.min)} ${a.min<11?'دقائق':'دقيقة'}.`}</p><p>${a.intro}</p>${a.adapt?ADAPT.top(a):''}${a.warn?`<div class="box">${a.warn}</div>`:''}<p id="note" class="s" role="status" hidden></p><div class="row"><button class="go" id="bCam">ابدئي بالكاميرا</button><button id="b3d">ابدئي بلا كاميرا${room?' (لن تري غرفتك)':''}</button></div>`;
  if(NAR.can('a'+a.id))NAR.mount('a'+a.id,()=>NAR.collect(sheet));
  if(a.adapt)ADAPT.wire(a);
  $('bCam').onclick=async e=>{const b=e.currentTarget;if(room)await askMotion();if(await openCam(b,t=>{$('note').textContent=t;$('note').hidden=false})){if(anchored||room){recenter=true;$('toast').hidden=true;this.next();return}looking=true;lookT=performance.now();$('aim').hidden=false;
   sheet.innerHTML='<h2>وجّهي الكاميرا إلى المربع الأسود في البطاقة.</h2><p class="s">اجعليه كاملًا داخل الإطار، في مكان مضيء.</p><div class="row"><button id="skip" hidden>تابعي بلا بطاقة</button></div>';
   $('skip').onclick=()=>{looking=false;$('aim').hidden=true;this.next()}}};
  $('b3d').onclick=async()=>{stopCam();if(room){await askMotion();recenter=true}mode='3d';this.next()};sheet.scrollTop=0},
 next(){NAR.halt();this.i++;this.show()},
 show(){const s=stepNow=this.A.steps[this.i];sheet.scrollTop=0;if(!s)return this.result();const h=this.hint?`<div class="box">${this.hint}</div>`:'';if(s.k!=='explore')this.hint='';this[s.k](s,h)},
 one(s,h){const pic=s.pics;sheet.innerHTML=h+`<h2>${s.q}</h2>${s.sub?`<p class="s">${s.sub}</p>`:''}<div class="${pic?'pics':'opts'}">${s.opts.map((o,i)=>`<button data-i="${i}">${pic?'<canvas width="88" height="88"></canvas>':''}${o}</button>`).join('')}</div>`;
  sheet.querySelectorAll('[data-i]').forEach(b=>{if(pic)pic[b.dataset.i](b.firstChild);b.onclick=()=>{this.ans[s.id]=+b.dataset.i;this.next()}})},
 map(s,h){const pick=s.items.map(()=>-1);sheet.innerHTML=h+`<h2>${s.q}</h2>${s.sub?`<p class="s">${s.sub}</p>`:''}<div class="map">${s.items.map((t,i)=>`<div><span>${t}</span><div class="c">${s.opts.map((o,j)=>`<button data-r="${i}" data-c="${j}" aria-pressed="false">${o}</button>`).join('')}</div></div>`).join('')}</div><button class="go" id="ok" style="width:100%" disabled>تابعي</button>`;
  sheet.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{const r=+b.dataset.r;pick[r]=+b.dataset.c;sheet.querySelectorAll(`[data-r="${r}"]`).forEach(x=>{const on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)});$('ok').disabled=pick.includes(-1)});
  $('ok').onclick=()=>{this.ans[s.id]=pick;this.next()}},
 explore(s,h){sheet.innerHTML=h+`<h2>${s.q}</h2><ul class="goals">${s.goals.map(g=>`<li>${g}</li>`).join('')}</ul>${s.ui||''}${s.how?`<p class="s">${s.how}</p>`:''}<button class="go" id="ok" style="width:100%" disabled>انتهيت من الاستكشاف</button>`;this.hint='';
  this.got=s.goals.map(()=>false);$('ok').onclick=()=>{win(null);this.A.leave?.();this.next()};s.init?.()},
 goal(i){const o=stepNow?.only;if(o!==undefined){if(i!==o)return;i=0}if(stepNow?.k!=='explore'||this.got[i])return;this.got[i]=true;sheet.querySelectorAll('.goals li')[i].classList.add('d');snd.play('goal',this.got.filter(Boolean).length-1);if(this.got.every(Boolean)){$('ok').disabled=false;snd.play('all')}},
 why(s,h){sheet.innerHTML=h+`<h2>${s.q}</h2><div class="opts">${shuffle(s.opts.length).map(i=>`<button data-i="${i}">${s.opts[i][0]}</button>`).join('')}</div>`;sheet.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{this.ans.why=+b.dataset.i;this.next()})},
 write(s,h){sheet.innerHTML=h+`<h2>${s.q}</h2><textarea id="tx" aria-label="إجابتك" placeholder="${s.ph||'اكتبي جملة أو جملتين'}"></textarea><div class="row"><button class="go" id="ok">تابعي</button></div>`;$('tx').value=s.key?keep(s.key):this.text;$('ok').onclick=()=>{const v=$('tx').value.trim();if(s.key)keep(s.key,v);else this.text=v;this.next()}},
 end(){const q=keep('space-q');if(!done.includes(0)){done.push(0);keep('space-done',JSON.stringify(done))}
  sheet.innerHTML=`<h2>أنتِ الآن في الفضاء، يا قائدة المهمة.</h2><p>من هنا تبدأ رحلتك: من الأرض إلى القمر والكواكب والنجوم والمجرات.</p>${q?`<div class="box"><b>سؤالك العلمي</b><br>${esc(q)}<br><span class="s">سيعود إليك في نهاية الرحلة.</span></div>`:''}<div class="row"><button class="go" id="nx">${LES.ctx?'أكملي الجلسة':load('space-pre')?'إلى النشاط الأول':'إلى بوابتي الرأي'}</button><button id="ag">إقلاع مرة أخرى</button></div>`;$('nx').onclick=()=>this.open(load('space-pre')?ACTS[0]:PRE);$('ag').onclick=()=>{this.i=2;this.show()}},
 result(){stepNow={k:'result'};this.tries++;const A=this.A,st=A.steps,fin=st.filter(s=>s.ok!==undefined),w=st.find(s=>s.k==='why');
  const claim=fin.every(s=>JSON.stringify(this.ans[s.id])===JSON.stringify(s.ok)),why=!w||this.ans.why===0,full=claim&&why,last=full||this.tries>1;
  const pre=st.find(s=>s.pre),post=pre&&st.find(s=>s.id===pre.pre),moved=pre&&full&&JSON.stringify(this.ans[pre.id])!==JSON.stringify(this.ans[post.id]);
  const T=full?['إجابة مكتملة','#1d6b4f',A.fb[0]+(moved?' وغيّرتِ رأيك عندما ظهر الدليل، وهذا تفكير علمي.':'')]:claim?['إجابة جزئية','#8a5a00','الإجابة صحيحة، والدليل يحتاج مراجعة. '+(w.opts[this.ans.why][1]||'')]:why&&w?['إجابة جزئية','#8a5a00','الدليل الذي اخترته صحيح، لكن إجابتك لا تتفق معه. '+(A.near?.(this.ans)||A.fb[1])]:['تحتاجين إلى محاولة أخرى','#a8330f',(A.near?.(this.ans)||'')+' '+(w?w.opts[this.ans.why][1]||'':'')];
  if(A===A6)snd.play('gavel');snd.later(()=>snd.play(full?'win':claim||why&&w?'part':'again'),A===A6?550:0);
  if(A.adapt){if(claim===false&&why&&this.ans.c===1&&this.ans.d!==undefined){T[0]='إجابة جزئية';T[1]='#8a5a00';T[2]='فسّرتِ سبب الفصول جيدًا. '+A.near(this.ans)}return ADAPT.result(A,{T,full,claim,why,w})}
  const mine=this.text&&last?`<div class="box"><b>ما كتبتِه</b><br>${esc(this.text)}<br><span class="s">قارنيه بالإجابة المتوقعة: هل ذكرتِ السبب والدليل؟</span></div>`:'';
  const nx=SEQ[SEQ.indexOf(A)+1],q=!nx&&keep('space-q');
  sheet.innerHTML=`<span class="tag" style="background:${T[1]}">${T[0]}</span><p>${T[2]}</p>`+(last?`${mine}<div class="box"><b>الإجابة المتوقعة</b><br>${A.model}</div>${full&&A.more?`<div class="box"><b>فكري أكثر</b><br>${A.more}</div>`:''}${q?`<div class="box"><b>سؤالك يوم الإقلاع</b><br>${esc(q)}<br><span class="s">ما الذي تعرفينه عنه الآن بعد هذه الرحلة؟</span></div>`:''}<div class="row"><button class="go" id="nx">${LES.ctx?'أكملي الجلسة':nx?'النشاط التالي':'إلى كوكبة المعرفة'}</button><button id="ex">عودي إلى المشهد</button></div>`:`<div class="row"><button class="go" id="rt">حاولي مرة ثانية</button></div>`);
  sheet.scrollTop=0;
  if(last){if(!done.includes(A.id)){done.push(A.id);try{localStorage.setItem('space-done',JSON.stringify(done))}catch{}}
   $('nx').onclick=()=>this.open(nx||POST);$('ex').onclick=()=>{this.i=st.findIndex(s=>s.k==='explore');this.show()}}
  else $('rt').onclick=()=>{this.hint=A.hint;this.i=st.findIndex(s=>s.k==='explore');this.show()}}
};
Object.assign(flow,STEPS);
function hub(){if(LES.ctx)return LES.back();LES.scene();hush();window.tutorHide?.();room=false;$('toast').hidden=true;stopCam();mode='hub';act=HUB;stepNow=null;orig=[0,0,0];size=3.7;yaw=-.3;pitch=.75;zoom=1;win(null);$('exit').hidden=false;$('exit').textContent='الرئيسية';$('ttl').textContent='كل الأنشطة';flow.A=null;if(location.hash!=='#list')history.replaceState(null,'','#list');theme();
 const li=a=>`<button data-a="${a.id}" class="${done.includes(a.id)?'done':''}"><i>${a.extra?'+':ar(a.id)}</i><span>${a.title}<small>${a.line}</small></span><em>${a.skill}</em></button>`;
 const test=(q,n,t)=>`<button data-a="${q.id}" class="${load(q.key)?'done':''}"><i style="font-size:13px">${n}</i><span>${q.title}<small>${t}</small></span><em>${n==='قبل'?'اختبار قبلي':'اختبار بعدي'}</em></button>`;
 sheet.innerHTML=`<h1>كل الأنشطة</h1><p>بطاقة واحدة تشغّل الأنشطة. ${done.filter(Boolean).length?`أنجزتِ ${ar(done.filter(Boolean).length)} من ${ar(SEQ.length)}.`:''}</p><div class="row"><button class="go" id="b0">${done.includes(0)?'منصة الإطلاق':'ابدئي من منصة الإطلاق'}</button><button id="bCard">اعرضي بطاقة المسح</button></div><div class="row" style="margin-top:8px"><button id="bRoom">الفضاء في غرفتي</button><button id="bBot">اكشفي خطأ الروبوت</button></div><div class="list" style="margin-top:10px">${test(PRE,'قبل','عشر عبارات وبوابتان')}<button data-a="25" class="${ADAPT.s.d?'done':''}"><i style="font-size:13px">مسار</i><span>${A25.title}<small>${ADAPT.s.d?'شاهدي مسارك في ست مهارات':A25.line}</small></span><em>تكييفي</em></button></div><h3>الدرس الأول: الأرض والنظام الشمسي</h3><div class="list">${SEQ.slice(0,10).map(li).join('')}</div><h3>الدرس الثاني: الفضاء والنجوم والمجرات</h3><div class="list">${SEQ.slice(10,18).map(li).join('')}</div><h3>الختام والإثراء</h3><div class="list">${SEQ.slice(18).map(li).join('')}${test(POST,'بعد','قارني كوكبتك قبل الرحلة وبعدها')}</div><p class="s" style="margin:14px 0 0">الأصوات هنا للتوضيح. الفضاء الحقيقي بلا صوت، لأن الصوت يحتاج إلى مادة ينتقل فيها. للكتم اضغطي رمز السماعة في الأعلى.</p><button id="wipe" style="width:100%;margin-top:14px">طالبة جديدة على هذا الجهاز</button>`;sheet.scrollTop=0;
 let sure=0;$('wipe').onclick=e=>{if(!sure){sure=1;e.currentTarget.textContent='اضغطي مرة ثانية لمسح إجابات الطالبة السابقة';return}wipeAll();hub()};
 $('b0').onclick=()=>flow.open(A0);$('bRoom').onclick=()=>flow.open(A19);$('bBot').onclick=()=>flow.open(A20);$('bCard').onclick=()=>{$('card').hidden=false;$('cClose').focus()};sheet.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>flow.open(byId(+b.dataset.a)))}
$('cClose').onclick=()=>{$('card').hidden=true};$('exit').onclick=()=>act===HUB||act===LEC?LES.go(''):hub();
const route=()=>{const h=location.hash,m=/^#a(\d+)$/.exec(h),a=m&&byId(+m[1]),s=/^#s(\d+)(?:-(\d+))?$/.exec(h),n=LES.next;LES.next=null;LES.ctx=n&&a&&a.id===n.a?n:null;
 if(a){if(flow.A!==a||act!==a)flow.open(a)}else if(s)LES.show(+s[1],+s[2]||0);else if(h==='#list')hub();else if(h==='#me')LES.me();else if(/^#t\d$/.test(h))LES.teacher(+h[2]);else LES.home()};
addEventListener('hashchange',route);
const so=new ResizeObserver(()=>$('stage').style.setProperty('--sh',Math.max(0,sheet.offsetHeight-22)+'px'));so.observe(sheet);
route();if(!gl){const p=document.createElement('p');p.textContent='هذا المتصفح لا يدعم الرسم ثلاثي الأبعاد.';sheet.prepend(p)}
window.__ar={flow,detect,proj,state:()=>({mode,anchored,step:stepNow?.k,pose:!!pose,angle:pose&&viewAngle()}),get act(){return act}};
requestAnimationFrame(frame);
