/* المعلمة نورة: ترافق الطالبة في منصة الإطلاق بالصوت والكلام المكتوب.
   لاستخدام صوت مسجّل: ضعي الملف في مجلد voice واكتبي اسمه هنا، مثل go:'voice/go.mp3'. وإلا فالقراءة بصوت الجهاز. */
"use strict";
const CLIPS=Object.fromEntries(['hi','hero','ask','fuel','more','n3','n2','n1','go','end'].map((k,i)=>[k,`voice/s0-${11+i}.mp3`]));
const LINES={hi:'يا هلا بقائدة المهمة! أنا المعلمة نورة، وبكون معك في الرحلة. اختاري رمزًا، واسمعي قصته.',
 hero:'ما شاء الله عليك! عرفتِ قصص أبطالنا. والحين جاء دورك.',
 ask:'فكّري زين: وش السؤال اللي ودّك تاخذينه معك للفضاء؟',
 fuel:'جاهزة يا قائدة؟ اضغطي مطوّل، وعبّي الوقود.',more:'كمّلي، كمّلي! باقي شوي.',
 n3:'ثلاثة',n2:'اثنان',n1:'واحد',go:'هيا بنا لننطلق!',
 end:'الله أكبر! وصلنا الفضاء. شوفي أرضنا من هنا، ما أجملها!'};
const tutor={k:'',a:null,tm:0,
 hide(){clearTimeout(this.tm);$('tut').hidden=true;this.k='';this.a?.pause();this.a=null},
 say(k,hold=0){this.hide();this.k=k;const el=$('tut'),t=LINES[k];$('tuts').textContent=t;$('tutn').textContent='المعلمة نورة';el.classList.toggle('big',/^(n\d|go)$/.test(k));el.hidden=false;
  const end=ms=>{clearTimeout(this.tm);this.tm=setTimeout(()=>{if(this.k===k)this.hide()},ms)};end(hold||2600+t.length*85);
  if(!snd.on)return;hush();
  if(CLIPS[k]){const a=this.a=new Audio(CLIPS[k]);a.onplaying=()=>el.classList.add('talk');a.onended=()=>el.classList.remove('talk');a.play().catch(()=>{});return}
  let list=[];try{list=speechSynthesis.getVoices()}catch{}const v=arVoice(),mute=()=>{if(this.k===k)$('tutn').textContent='المعلمة نورة (لا يوجد صوت عربي في هذا الجهاز)'};if(!window.speechSynthesis||list.length&&!v){mute();return}
  const man=!!v&&/majed|maged|tarik|naayf|hamed|male/i.test(v.name)&&!/female/i.test(v.name);
  const u=speak(t,man?1.35:1.12,/^n\d$/.test(k)?1.15:1);let ok=false;setTimeout(()=>{if(!ok)mute()},2500);u.onstart=()=>{ok=true;if(this.k===k)el.classList.add('talk')};u.onend=u.onerror=()=>el.classList.remove('talk')}};
{const wrap=(o,m,f)=>{const g=o[m];o[m]=function(...x){const b=f.pre?.(this),r=g.apply(this,x);f.post(this,b,...x);return r}};
 wrap(flow,'open',{post:()=>tutor.hide()});
 wrap(flow,'show',{post:F=>{tutor.hide();if(F.A!==A0||!stepNow)return;const s=stepNow;tutor.say(s.k==='write'?'ask':s.k==='end'?'end':s.lift?'fuel':'hi')}});
 wrap(A0,'scan',{pre:s=>Object.keys(s.seen).length,post:(s,n)=>{tutor.hide();if(n<3&&Object.keys(s.seen).length===3)tutor.say('hero')}});
 wrap(A0,'tick',{pre:s=>[s.cd>0?Math.ceil(s.cd-.6):9,s.fuel],post:(s,[c,f])=>{if(s.cd>0){const n=Math.max(0,Math.ceil(s.cd-.6));if(n<c&&n<4)tutor.say(n?'n'+n:'go',n?1100:3200)}else if(f<.5&&s.fuel>=.5)tutor.say('more')}});
}
window.tutorHide=()=>tutor.hide();
