/* إرسال النتيجة إلى شيت المعلمة. لا يعمل إلا إذا وُضع الرابط هنا، وضغطت الطالبة «اربطي نتيجتي بمعلمتي». */
"use strict";
const SYNC_URL=(/^(localhost|127\.)/.test(location.hostname)?'':'https://script.google.com/macros/s/AKfycbz6XJBdDdfa01S1wq5JuIFBUsGbLKk44klYOZpVQZuRfilzIzu8vDzz43V50PS6kww/exec')||(/^(localhost|127\.)/.test(location.hostname)&&new URLSearchParams(location.search).get('sync'))||'';
const SY={busy:0,last:'',d:Object.assign({on:0,at:0,h:''},load0('space-sync')||{}),
 save(){keep('space-sync',JSON.stringify(this.d))},
 hash(t){let h=5381;for(let i=0;i<t.length;i++)h=(h*33^t.charCodeAt(i))>>>0;return h.toString(36)},
 async body(){const T=k=>{const v=load(k);return v?v.map((_,i)=>right(v,i)?1:0):null},S=LES.st,q=i=>{const v=Object.values(S['s'+i]?.q||{});return v.length?Math.round(v.filter(x=>x===0).length/v.length*100):null},R=Array.from({length:10},(_,i)=>i+1),W=[],Q=(k)=>{const m=/^s(\d+)-(\w+)/.exec(k);if(m)return `الجلسة ${m[1]}، ${{ex:'بطاقة الخروج: '+LES.END[m[1]].ex,ev:'دليل الرأي',hw:'الواجب'}[m[2]]||m[2]}`;const a=byId(+k.slice(1));return a?`${k[0]==='x'?'تحدي نشاط':'نشاط'} ${a.title}`:k};
  for(const i of R)for(const f of['ev','ex','hw']){const t=(S['s'+i]?.[f]||'').trim(),k=`s${i}-${f}`;if(t&&SM.d.w[k]?.x!==t.slice(0,600))WR.put(k,t,WR.look(t,f==='hw'?'':LES.END[i].a))}
  for(const k in SM.d.w)if(SM.d.w[k].x)W.push({k,q:Q(k),x:SM.d.w[k].x,s:SM.d.w[k].s});
  return{app:'space-ar',v:1,c:SM.d.c,pre:T('space-pre'),post:T('space-post'),done:R.filter(i=>S['s'+i]?.end).length,min:Object.values(SM.d.tm).reduce((a,b)=>a+b,0)/60,s:R.map(q),p:SM.d.p.map(x=>x===null?null:x*100),w:W,q:SM.d.qs||[]}},
 async post(o){const r=await fetch(SYNC_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(o)});return r.json()},
 async push(){if(!SYNC_URL||!this.d.on||this.busy||!SM.d.c||!navigator.onLine)return;this.busy=1;try{const o=await this.body(),h=this.hash(SM.d.c+JSON.stringify({...o,min:0}));if(h!==this.d.h){o.k=await DATA.code();const r=await this.post(o);if(r.ok){this.d.h=h;this.d.at=Date.now();this.save()}else if(r.why==='code'){this.d.on=0;this.save()}}}catch{}this.busy=0;this.paint()},
 async join(say){const c=SM.d.c=SM.d.c.trim().toUpperCase();SM.save();if(!navigator.onLine)return say('لا يوجد اتصال الآن. جرّبي عندما يعود الإنترنت.');say('لحظة…');try{const r=await this.post({app:'space-ar',c,ping:1});if(r.ok){this.d.on=1;this.d.h='';this.save();await this.push();say('تم الربط. تصل نتيجتك إلى معلمتك وحدها من الآن.')}else say(r.why==='code'?'هذا الرمز غير موجود في قائمة معلمتك. راجعي الحروف والأرقام.':'لم يتم الربط الآن. جرّبي بعد قليل.')}catch{say('لم أصل إلى شيت المعلمة. تأكدي من الاتصال، ثم حاولي مرة ثانية.')}},
 text(){return !this.d.on?'':this.d.at?`آخر نتيجة وصلت إلى معلمتك: ${new Date(this.d.at).toLocaleString('ar-u-nu-latn',{day:'numeric',month:'long',hour:'numeric',minute:'2-digit'})}`:'لم تُرسل نتيجة بعد. سنحاول عندما يعود الاتصال.'},
 paint(){const e=$('sys');if(!e)return;e.textContent=this.text();$('syb').textContent=this.d.on?'أوقفي الإرسال':'اربطي نتيجتي بمعلمتي'},
 box(){return `<div class="box" id="syx"><b>الإرسال إلى المعلمة</b><p class="s" style="margin:4px 0 8px">عند الربط تصل إلى معلمتك درجاتك، وإجاباتك المكتوبة، وأسئلتك، ومسارك، وزمن عملك. يظهر رمزك فقط، فلا تكتبي اسمك في إجاباتك.</p><button id="syb" style="width:100%"></button><p id="sys" class="s" role="status" style="margin:8px 0 0"></p></div>`},
 wire(){const b=$('syb');b.onclick=async()=>{if(this.d.on){this.d.on=0;this.save();this.paint();return}SM.d.c=($('dc')||$('sc')).value;if(!SM.d.c.trim()){set('sys','اكتبي رمزك أولًا.');($('dc')||$('sc')).focus();return}b.disabled=true;await this.join(t=>set('sys',t));b.disabled=false;const t=$('sys')?.textContent;if($('dc'))$('dc').value=SM.d.c;this.paint();if(t)set('sys',t)};this.paint()}
};
if(SYNC_URL){
 {const g=LES.me;LES.me=function(){g.call(this);$('ds').insertAdjacentHTML('beforebegin',SY.box());SY.wire()}}
 {const g=LES.goals;LES.goals=function(){g.call(this);if(SY.d.on)return;pg().querySelector('.ft').insertAdjacentHTML('beforebegin',`<section class="cd"><h2>رمزك من معلمتك</h2><label for="sc" hidden>الرمز</label><input id="sc" class="inp" maxlength="12" autocomplete="off" aria-label="رمزك من معلمتك" placeholder="مثل: T07-K4PM" value="${esc(SM.d.c)}">${SY.box()}</section>`);SY.wire()}}
 {const g=LES.fin;LES.fin=function(){g.call(this);SY.push()}}
 {addEventListener('online',()=>SY.push());addEventListener('visibilitychange',()=>{if(document.hidden)SY.push()});setInterval(()=>SY.push(),60000);setTimeout(()=>SY.push(),3000)}
}
window.SYON=!!SYNC_URL;window.SYreset=()=>{SY.d={on:0,at:0,h:''}};
route();
