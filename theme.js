/* خلفية هادئة لكل جلسة: لون السماء والمنظر في الأسفل يتبعان موضوع الدرس.
   القيم: [أعلى السماء، وسطها، الأفق، المنظر]. الجلسة 0 للرئيسية والصفحات العامة. */
"use strict";
const HILL=(a,b)=>`<path d="M0 150q110-70 230-30t230-20 340 40v100H0z" fill="${a}"/><path d="M0 195q160-60 330-15t470-25v85H0z" fill="${b}"/>`;
const THM=[
 ['#1f2a52','#3d4b86','#8a7db3',HILL('#4a4680','#332f63')],
 /* 1 فجر على الأرض */ ['#234a5e','#5f8f92','#f3cf9c','<circle cx="560" cy="150" r="42" fill="#fff0c2"/>'+HILL('#4d8573','#2f5f57')],
 /* 2 ليل وسطح قمري */ ['#232a56','#4b5191','#a79cc9','<path d="M0 165q200-55 400-35t400-5v115H0z" fill="#8480a8"/><path d="M0 200q220-45 430-20t370-15v75H0z" fill="#625f8a"/><g fill="#514e78"><ellipse cx="150" cy="208" rx="46" ry="10"/><ellipse cx="420" cy="215" rx="30" ry="7"/><ellipse cx="640" cy="200" rx="52" ry="11"/></g>'],
 /* 3 غروب على البحر */ ['#2c3f74','#7a76ab','#f2b89c','<path d="M0 140h800v100H0z" fill="#3f8fa8"/><path d="M0 165q50-14 100 0t100 0 100 0 100 0 100 0 100 0 100 0 100 0v75H0z" fill="#2a7690"/><path d="M0 200q50-14 100 0t100 0 100 0 100 0 100 0 100 0 100 0 100 0v40H0z" fill="#1d5d77"/><path d="M590 128h84l-18 24h-48zM628 70v52h-34zM634 78v44h28z" fill="#fdf3e0"/>'],
 /* 4 مدارات */ ['#33285a','#6d4d8c','#e3a07c','<g fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="3"><ellipse cx="400" cy="250" rx="200" ry="70"/><ellipse cx="400" cy="250" rx="330" ry="125"/><ellipse cx="400" cy="250" rx="470" ry="185"/></g>'+HILL('#6b4274','#4b2f5b')],
 /* 5 ضوء خفي */ ['#3a2a5e','#785693','#d6a4b8',HILL('#7a4f7c','#573861')],
 /* 6 مرصد على جبل */ ['#1f3a5f','#4c6f95','#e6b98f','<path d="M0 190 150 90l90 70 130-100 150 120 110-70 170 100v40H0z" fill="#4b5f80"/><path d="M0 215 200 150l180 50 200-60 220 70v30H0z" fill="#33445f"/><path d="M548 140a34 34 0 0 1 68 0z" fill="#f4ead6"/><path d="M552 140h60v24h-60z" fill="#d9cbb2"/><path d="m586 104 22-22 9 9-22 22z" fill="#c9502c"/>'],
 /* 7 سماء النجوم */ ['#162450','#2f4785','#7f8fc4',HILL('#3b4a80','#26325d')],
 /* 8 مجرة */ ['#2b1d56','#5a3e92','#b88ac8','<ellipse cx="400" cy="150" rx="420" ry="46" fill="#e8c6f0" opacity=".22" transform="rotate(-6 400 150)"/>'+HILL('#5b3a83','#3e2662')],
 /* 9 رسالة من الماضي */ ['#2c2463','#5a4a9c','#dba793',HILL('#6d528c','#4a3a6d')],
 /* 10 المريخ */ ['#6b3226','#b0624a','#efbd92','<path d="M0 160q140-60 300-20t290-20 210 40v80H0z" fill="#a14f33"/><path d="M0 200q180-50 360-10t440-20v70H0z" fill="#7d3823"/><path d="M560 176a46 46 0 0 1 92 0z" fill="#dff1f5"/><path d="M470 184a26 26 0 0 1 52 0z" fill="#dff1f5"/>']];
/* نشاط يحتاج إلى سماء أغمق من سماء جلسته */
const TOF={19:7,20:9,14:9};
const themeNow=()=>{const h=location.hash,s=/^#[st](\d+)/.exec(h),a=/^#a(\d+)/.exec(h);if(s)return +s[1];if(!a)return 0;const n=+a[1];return TOF[n]??SES.findIndex(x=>x.a.includes(n))+1};
const ST='radial-gradient(2px 2px at 12% 14%,#fff,#0000),radial-gradient(1.5px 1.5px at 72% 7%,#fff,#0000),radial-gradient(2px 2px at 88% 31%,#fff4cf,#0000),radial-gradient(1.5px 1.5px at 36% 26%,#fff,#0000),radial-gradient(1.5px 1.5px at 56% 17%,#fff,#0000)';
const theme=()=>{document.body.classList.remove('pad','dusk','bench','obs','real');const n=themeNow(),[a,b,c,s]=THM[n]||THM[0],u=`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 240" preserveAspectRatio="xMidYMax slice">${s}</svg>`)}")`,r=document.documentElement.style;
 r.setProperty('--t1',a);r.setProperty('--t3',c);r.setProperty('--sky',`linear-gradient(${a}66,${b}4d 55%,${c}40),url("tex/bg${[1,1,2,1,3,3,2,2,3,3,1][n]||1}.jpg?t=1") center/cover no-repeat,#070b1e`);r.setProperty('--space',`url("tex/bg${[1,1,2,1,3,3,2,2,3,3,1][n]||1}.jpg?t=1") center/cover no-repeat,#070b1e`);document.querySelector('meta[name=theme-color]').content=a};
