/* رسالة من الماضي: فتاة على كثيب تنظر إلى نجم بعيد، والضوء يقطع الطريق سنة بعد سنة. */
"use strict";
{
const old=A11.draw,oSay=A11.say,yrs=n=>n===1?'سنة واحدة':n===2?'سنتان':ar(n)+(n<11?' سنوات':' سنة');
Object.assign(A11,{fx:A0.fx,size:2.7,orig:[0,0,.72],pitch:1.46,yaw:0,
 say(t){oSay.call(this,t);if(WD.P)win(null)},
 draw(){if(!WD.ready())return old.call(this);const s=KIT.side(),AR=mode==='ar';if(!AR){size=s?2.55:2.35;orig=[0,0,s?.66:.80];pitch=clamp(pitch,1.3,1.5);yaw=clamp(yaw,-.35,.35)}
  const W=KIT.world([.4,-.5,.7],1,'#0b0e1c');const gx=.80,gy=.05,g0=[gx,gy,0];W.girl(g0,1.0,-1.15,['#2a6a86','#f0dfc8']);
  /* منظار صغير على حامل */
  {const c=[gx-.30,gy-.10,.34],d=V.norm([-.80,.05,.60]);for(let i=0;i<3;i++){const a=i*TAU/3+.4;G.tube(c,[c[0]+.13*Math.cos(a),c[1]+.13*Math.sin(a),0],.008,'#6d5238')}G.tube(V.add(c,V.mul(d,-.13)),V.add(c,V.mul(d,.17)),.032,'#e8e4da');G.tube(V.add(c,V.mul(d,.17)),V.add(c,V.mul(d,.185)),.037,'#26333b')}
  const E=[gx-.08,gy,.56],dr=V.norm([-1,.10,.40]),L=.52+.112*this.ly,S=V.add(E,V.mul(dr,L)),b=V.add(E,V.mul(dr,.10)),a=V.add(E,V.mul(dr,L-.20)),at=f=>V.mix(a,b,f),off=this.off;
  if(off){G.ball(S,.115,'white',{col:'#33373d',dir:[1,-1,1]});G.ring(S,.17,.006,'#8a5a4a',{B:KIT.face(),a:.6})}else G.star(S,.125,'#ffd84a');const p=V.add(S,[.27*Math.cos(now*.9),.27*Math.sin(now*.9),.05*Math.sin(now*.9)]);G.ball(p,.042,'neptune',{sun:S});
  /* الطريق: أصفر حيث يوجد ضوء من النجم، ورمادي حيث انقطع */
  const run=this.m,f=run?this.y/this.ly:0,cut=off?(this.dark?1:run==='off'?f:1):0;if(cut>0)G.tube(at(0),at(cut),.0045,'#6a6f7c',{flat:1});if(cut<1)G.tube(at(cut),at(1),.0055,'#ffd76a',{flat:1});
  if(cut<1)for(let i=0;i<this.ly*2;i++){const u=((i/(this.ly*2)+now*.18/this.ly*1.4)%1);if(u>cut)G.glow(at(u),.035,'#ffe9a8',.8)}
  for(let i=0;i<=this.ly;i++){const q=at(i/this.ly);G.tube(V.add(q,[0,0,-.03]),V.add(q,[0,0,.03]),.006,'#ff7a4a',{flat:1});}
  if(this.ly>1&&!run)G.label('y1',V.add(at(.5/this.ly),[0,0,-.15]),'سنة','');
  if(run){const u=run==='back'?1-f:f,q=at(u),c=run==='go'?'#ffc93d':run==='back'?'#57d39b':'#ffffff',B=basis(dr),n=Math.max(0,Math.floor(this.y+1e-6));if(run!=='off'){for(let i=0;i<3;i++)G.ring(V.add(q,V.mul(dr,(run==='back'?-1:1)*(i*.045))),.035+.022*(2-i),.009,c,{B,a:.9-.22*i})}G.ball(q,.022,'white',{col:c,flat:1});G.glow(q,.12,c,.8);G.label('y',V.add(q,[0,0,-.17]),n?'مرّت '+yrs(n):run==='off'?'آخر ضوء':'انطلقت','hot')}
  /* ما تراه الآن */
  const C=[gx+.02,gy,1.12],R=.23;W.put('quad',23,mat(C,[R,R,1],KIT.face()),[1,1,1,1],[this.dark?0:1,0]);G.ball([gx-.02,gy,.80],.020,'white',{col:'#f0c878',flat:1});G.ball([gx,gy,.88],.028,'white',{col:'#f0c878',flat:1});
  G.label('v',V.add(C,[-.02,0,s||AR?R+.10:-R-.10]),this.dark?'هي الآن: اختفى':off?'هي الآن: ما زال يلمع!':'ما تراه الآن',this.dark?'':off?'hot':'ok');G.label('s',V.add(S,[0,0,off?.22:.27]),off?'النجم الآن: انطفأ':'النجم الآن',off?'hot':'')}});
const st=A11.steps[1];st.how='كل علامة برتقالية سنة. والضوء يقطع المسافة بين علامتين في سنة واحدة.';
}
