/* قارئ الشرح: يقرأ خطوات الجلسة جملة جملة، ويظلل ما يقرؤه.
   الملفات المسجلة في مجلد voice. كل خطوة لها ملف أو أكثر بالترتيب.
   في خطوة الفصول ينتقل المجسم إلى الفصل المكتوب مع الملف (0 الصيف، 1 الخريف، 2 الشتاء، 3 الربيع).
   إن تعذر تشغيل الملف قرأ الجهاز النص بصوته. */
"use strict";
const NCLIP={'s1-1':['s1-1'],'s1-2':['s1-2'],'s1-3':['s1-3'],'s1-4a':['s1-4a'],'s1-4b':['s1-4b'],'s1-5':['s1-5'],'s1-6':['s1-6a',['s1-6b',0],['s1-6c',1],['s1-6d',2],['s1-6e',3],'s1-6f'],'s1-7':['s1-7'],'s1-8':['s1-8'],'s1-9':['s1-9']};
/* الجلسات من 2 إلى 10 والأنشطة وأهداف الجلسات: ملف واحد لكل صفحة، واسمه هو رمزها */
const NDONE=['s2','s2-2','s2-3','s2-4','s2-5','s2-6','s2-7','s2-8','s2-9','s2-10','s2-11','s3','s3-2','s3-3','s3-4','s3-5','s3-6','s3-7','s3-8','s3-9','s3-10','s4','s4-2','s4-3','s4-4','s4-5','s4-6','s4-7','s4-8','s4-9','s4-10','s5','s5-2','s5-3','s5-4','s5-5','s5-6','s5-7','s5-8','s5-9','s5-10','s6','s6-2','s6-3','s6-4','s6-5','s6-6','s6-7','s6-8','s6-9','s6-10','s7','s7-2','s7-3','s7-4','s7-5','s7-6','s7-7','s7-8','s7-9','s8','s8-2','s8-3','s8-4','s8-5','s8-6','s8-7','s8-8','s8-9','s8-10','s9','s9-2','s9-3','s9-4','s9-5','s9-6','s9-7','s9-8','s9-9','s9-10','s9-11','s10','s10-2','s10-3','s10-4','s10-5','s10-6','s10-7','s10-8','s10-9','s10-10','s10-11','a0','a1','a2','a3','a4','a5','a6','a7','a8','a9','a10','a11','a12','a13','a14','a15','a16','a17','a18','a19','a20','a21','a22','a23','a24','a25'];for(const k of NDONE)NCLIP[k]=[k];
const NAR={on:false,run:0,key:'',list:[],a:null,el:null,
 /* الجلسات 2 إلى 10 والأنشطة يظهر زرها عندما يصل ملفها فقط */
 can(k){return !!NCLIP[k]},
 btn(t='استمعي إلى هذه الخطوة'){this.lab=t;return `<div class="nar"><button id="nr" aria-pressed="false"></button><p id="nm" role="status" hidden></p></div>`},
 face(p){const b=$('nr');if(!b)return;b.setAttribute('aria-pressed',p);b.classList.toggle('on',p);b.innerHTML=`<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">${p?'<path d="M6 5h4v14H6zM14 5h4v14h-4z"/>':'<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.500 8.500a5 5 0 0 1 0 7M19 6a9 9 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'}</svg><span>${p?'أوقفي القراءة':this.lab}</span>`},
 mark(e){this.el?.classList.remove('rdg');this.el=e||null;if(e){e.classList.add('rdg');e.scrollIntoView({block:'nearest',behavior:calm?'auto':'smooth'})}},
 halt(){this.run++;clearTimeout(this.w);this.a?.pause();this.a=null;hush();this.mark(null);this.face(false)},
 say(t){return t.replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/(\d)[.٫](?=\d)/g,'$1 فاصلة ').replace(/(^|\s)ص (?=\d)/g,'$1صفحة ').replace(/(\d)\s*[–-]\s*(\d)/g,'$1 إلى $2').replace(/[«»()▾◀✓]/g,' ').replace(/…/g,'').replace(/\s+/g,' ').trim()},
 /* ما يُقرأ في الصفحة. الآية لا تُقرأ بصوت آلي. */
 collect(root){return[...root.querySelectorAll('h1,h2,h3,p,li,summary,label,.ms b,.ms small,.op button,.ch button,.box')].filter(e=>!e.closest('nav,.stp,.ft,.aya,.nar,[hidden],label.r')&&!e.classList.contains('stn1')&&!(e.closest('details:not([open])')&&e.tagName!=='SUMMARY')&&!(e.tagName==='P'&&e.closest('.box'))&&e.textContent.trim()).map(el=>({el,t:el.textContent}))},
 mount(key,list){this.halt();this.key=key;this.list=list;this.face(false);const b=$('nr');if(!b)return;b.onclick=()=>{if(b.classList.contains('on')){this.on=false;this.halt()}else{this.on=true;this.start()}};if(this.on)this.w=setTimeout(()=>this.start(),450)},
 msg(t){const m=$('nm');if(m){m.textContent=t;m.hidden=!t}},
 none(){this.halt();this.on=false;const u=navigator.userAgent;this.msg('لا يوجد صوت عربي في هذا الجهاز. '+(/android/i.test(u)?'أضيفي اللغة العربية من إعدادات الجوال، في قسم «تحويل النص إلى كلام».':/iphone|ipad/i.test(u)?'أضيفي صوتًا عربيًا من الإعدادات، في قسم «المحتوى المنطوق» ضمن تسهيلات الاستخدام.':'افتحي الرابط في متصفح Edge، أو على جوالك.'))},
 late(){this.halt();this.on=false;this.msg('لم يبدأ الصوت. تأكدي من الإنترنت ومن رفع صوت الجوال، ثم اضغطي الزر مرة ثانية.')},
 start(){this.halt();const me=this.run;this.msg('');this.face(true);if(DK.key&&this.key==='d'+DK.key)return DK.speak(me);
  const C=NCLIP[this.key];if(C){if(act===LEC&&LEC.sc!=='sea'&&!LEC.play)$('pl')?.click();const a=this.a=new Audio();a.preload='auto';let i=0;const go=()=>{if(me!==this.run)return;if(i>=C.length)return this.halt();const[f,k]=[].concat(C[i++]);if(k!==undefined&&act===LEC)LEC.season(k);a.src='voice/'+f+'.mp3';a.play().catch(()=>{if(me===this.run&&this.a){this.a=null;this.talk(me)}})};a.onended=go;go();return}
  this.talk(me)},
 talk(me){let vs=[];try{vs=speechSynthesis.getVoices()}catch{}if(!window.speechSynthesis||vs.length&&!arVoice())return this.none();
  const L=typeof this.list==='function'?this.list():this.list,Q=[];for(const x of L)(this.say(x.t).match(/[^.؟!:]+[.؟!:]*/g)||[]).forEach((t,i)=>t.trim()&&Q.push({t:t.trim(),el:x.el,f:i?null:x.f}));
  let i=0,began=false;const next=()=>{if(me!==this.run)return;if(i>=Q.length){this.halt();return}const q=Q[i++];q.f?.();if(q.el!==this.el)this.mark(q.el);let ok=false;const u=speak(q.t,1,.9),go=()=>{if(ok||me!==this.run)return;ok=true;clearTimeout(this.w);this.w=setTimeout(next,140)};u.onstart=()=>{began=true};u.onend=go;
   u.onerror=()=>{if(me===this.run&&!began)this.late();else go()};clearTimeout(this.w);this.w=setTimeout(()=>{if(me!==this.run||ok)return;if(!began)this.late();else go()},began?4000+q.t.length*160:8000)};next()}
};
addEventListener('focusin',e=>{if(e.target.tagName==='TEXTAREA')NAR.halt()});
addEventListener('visibilitychange',()=>{if(document.hidden)NAR.halt()});
/* ---- رسمة كل محطة ---- */
const st5=(x,y,r,c='#fff')=>`<path d="M${x} ${y-r}l${r*.28} ${r*.72} ${r*.72} ${r*.28}-${r*.72} ${r*.28}-${r*.28} ${r*.72}-${r*.28}-${r*.72}-${r*.72}-${r*.28} ${r*.72}-${r*.28}z" fill="${c}"/>`;
const ART=[
 /* 1 الأرض ومحورها المائل */
 `<rect width="80" height="80" fill="#12233f"/><circle cx="13" cy="40" r="13" fill="#ffc93d"/><path d="M59 11 37 69" stroke="#ffc93d" stroke-width="3" stroke-linecap="round"/><circle cx="48" cy="40" r="21" fill="#2f8fd6"/><path d="M36 28q8-9 14-4t11 0q3 6 1 9-8-1-10 6t-9 4q2-8-4-8t-3-7zM47 50q8-5 13 0-3 7-10 9-5-3-3-9z" fill="#55b36b"/><path d="M52 19.400a21 21 0 0 1 0 41.200q14-20 0-41.200z" fill="#0b1a33" opacity=".5"/>`,
 /* 2 القمر */
 `<rect width="80" height="80" fill="#1a2340"/>${st5(16,20,5)}${st5(20,60,4)}<circle cx="44" cy="40" r="25" fill="#5a606e"/><path d="M44 15a25 25 0 0 1 0 50q-15-25 0-50z" fill="#f2ecd9"/><circle cx="55" cy="32" r="5" fill="#d3cbb2"/><circle cx="58" cy="47" r="3.500" fill="#d3cbb2"/><circle cx="47" cy="54" r="3" fill="#d3cbb2"/><circle cx="29" cy="38" r="4" fill="#4b505d"/>`,
 /* 3 المد والقمر */
 `<rect width="80" height="80" fill="#1b2e55"/><circle cx="56" cy="20" r="10" fill="#f2ecd9"/><circle cx="59" cy="18" r="2" fill="#d3cbb2"/><path d="M0 47q10-13 20 0t20 0 20 0 20 0v33H0z" fill="#3fb6d8"/><path d="M0 58q10-9 20 0t20 0 20 0 20 0v22H0z" fill="#1f86b8"/><path d="M0 69q10-7 20 0t20 0 20 0 20 0v11H0z" fill="#125f8c"/><path d="M22 41h22l-5 9H27zM32 22v17h-9zM35 27v12h8z" fill="#fff"/>`,
 /* 4 مذنب ومدار */
 `<rect width="80" height="80" fill="#171f3d"/><ellipse cx="40" cy="42" rx="35" ry="21" transform="rotate(-18 40 42)" fill="none" stroke="#8fa3c9" stroke-width="2" stroke-dasharray="4 4"/><circle cx="26" cy="49" r="10" fill="#ffc93d"/><path d="M54 33 75 6 62 35z" fill="#7fd3f0" opacity=".55"/><path d="M55 34 72 13 60 36z" fill="#d8f4ff"/><circle cx="55" cy="36" r="6.500" fill="#fff"/><circle cx="17" cy="21" r="4" fill="#e2704a"/>`,
 /* 5 مطرقة المحكمة وبلوتو */
 `<rect width="80" height="80" fill="#2a2140"/><circle cx="53" cy="29" r="17" fill="#d9b797"/><path d="M42 24q6-8 13-3t9 2q2 8-5 9t-9 8-8-16z" fill="#f4e3cd"/><g transform="rotate(-38 30 50)"><rect x="17" y="38" width="26" height="15" rx="3" fill="#a65a2a"/><rect x="14" y="36" width="5" height="19" rx="2" fill="#ffc93d"/><rect x="41" y="36" width="5" height="19" rx="2" fill="#ffc93d"/><rect x="27" y="53" width="6" height="25" rx="3" fill="#c97b42"/></g><rect x="8" y="66" width="26" height="6" rx="3" fill="#7a3f1c"/>`,
 /* 6 منظار */
 `<rect width="80" height="80" fill="#152742"/>${st5(62,16,7,'#ffe58a')}${st5(20,18,4)}${st5(69,38,4)}<path d="M39 48 27 74M39 48l12 26M39 48v26" stroke="#c9d2d4" stroke-width="3.500" stroke-linecap="round"/><g transform="rotate(-36 38 42)"><rect x="17" y="35" width="28" height="14" rx="2" fill="#f4f0e6"/><rect x="43" y="32" width="20" height="20" rx="3" fill="#d8431f"/><rect x="10" y="38" width="9" height="8" rx="2" fill="#8b9a9c"/></g>`,
 /* 7 الدب الأكبر وألوان النجوم */
 `<rect width="80" height="80" fill="#10204a"/><path d="M9 26 23 22 33 31 44 38 47 55 67 57 70 40 44 38" fill="none" stroke="#8fb6ff" stroke-width="1.800"/>${st5(9,26,6)}${st5(23,22,6,'#ff7a5c')}${st5(33,31,6)}${st5(44,38,7,'#ffd84a')}${st5(47,55,6)}${st5(67,57,7,'#6fc0ff')}${st5(70,40,6)}`,
 /* 8 مجرة حلزونية */
 `<rect width="80" height="80" fill="#1c1238"/><g transform="rotate(-24 40 40)" fill="none" stroke-linecap="round"><path d="M40 40c6-10 22-6 21 5S40 62 25 55" stroke="#c8a5ff" stroke-width="6"/><path d="M40 40c-6 10-22 6-21-5S40 18 55 25" stroke="#8fb6ff" stroke-width="6"/><path d="M40 40c6-10 22-6 21 5S40 62 25 55M40 40c-6 10-22 6-21-5S40 18 55 25" stroke="#fff" stroke-width="1.500" stroke-dasharray=".5 5"/></g><circle cx="40" cy="40" r="8" fill="#ffe9b0"/>${st5(14,16,4)}${st5(66,64,4)}`,
 /* 9 رسالة ضوئية من نجم */
 `<rect width="80" height="80" fill="#231a4d"/>${st5(18,20,13,'#ffe58a')}<path d="M27 27 42 40" stroke="#ffe58a" stroke-width="3" stroke-dasharray="4 5" stroke-linecap="round"/><g transform="rotate(8 50 53)"><rect x="30" y="39" width="40" height="27" rx="3" fill="#f4f0e6"/><path d="m31 41 19 15 19-15" fill="none" stroke="#d8431f" stroke-width="3" stroke-linejoin="round"/></g>${st5(63,16,4)}`,
 /* 10 مستعمرة على المريخ */
 `<rect width="80" height="80" fill="#e59a6a"/><circle cx="60" cy="18" r="6" fill="#fff3d6"/><path d="M0 50q20-14 40-4t40-6v40H0z" fill="#a8431f"/><path d="M0 62q24-9 46-2t34-4v24H0z" fill="#7d2d14"/><path d="M15 58a19 19 0 0 1 38 0z" fill="#cfeef7"/><path d="M15 58a19 19 0 0 1 38 0M34 39v19M21 45q13 6 26 0" fill="none" stroke="#fff" stroke-width="2"/><path d="M31 58v-8h7v8z" fill="#d8431f"/><path d="M58 60V47m-7-3h14l-3 7H54z" stroke="#24406e" stroke-width="2" fill="#2f63b5"/>`];
const art=i=>`<svg class="art" viewBox="0 0 80 80" aria-hidden="true">${ART[i]}</svg>`;
