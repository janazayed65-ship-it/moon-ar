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
const ART=Array.from({length:10},(_,i)=>`<image href="tex/h/${i+1}.webp" width="80" height="80"/>`);
const art=i=>`<img class="art" src="tex/h/${i+1}.webp" width="180" height="180" alt="" draggable="false">`;
