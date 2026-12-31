/* لماذا الصيف أشد حرارة، وكسوف أم خسوف: المشهد من الأرض، وفوقه نافذة تبيّن السبب من الفضاء. */
"use strict";
{
/* نافذة فضاء مائلة: X تحوّل نقطة من مستوى المدار إلى المشهد */
const plane=(D,TL)=>{const U=[1,0,0],Vv=[0,Math.cos(TL),Math.sin(TL)],N=V.cross(U,Vv),dir=v=>V.add(V.add(V.mul(U,v[0]),V.mul(Vv,v[1])),V.mul(N,v[2]||0)),X=(v,k=1)=>V.add(D,V.mul(dir(v),k));
 return{D,N,BT:[U,Vv,N],dir,X,ang(x,y,p){const e=eye(),d=V.sub([x,y,p[2]],e),t=V.dot(V.sub(D,e),N)/V.dot(d,N),q=V.sub(V.add(e,V.mul(d,t)),D);return Math.atan2(V.dot(q,Vv),q[0])},
  frame(W,cx,w,h){if(W.AR)return;const c=V.add(D,[cx,0,0]),e=eye(),d=V.sub(c,e),l=V.len(d),k=1+.45/l,B=KIT.face();W.put('quad',22,mat(V.add(e,V.mul(d,k)),[w*k,h*k,1],B),[1,1,1,1],[w,h])}}};
const view_=(s,a,b,c,d,p0=1.18,p1=1.46)=>{if(mode!=='ar'){size=s?a:b;orig=[0,.2,s?c:d];pitch=clamp(pitch,p0,p1);yaw=clamp(yaw,-.3,.3)}};
/* ---- الصيف ---- */
{const P=plane([0,1.1,1.34],.95),R=.50,old=A1.draw,oG=A1.grabs,on=A=>act===A1&&WD.P;
const LB=[['يونيو',0],['سبتمبر',90],['ديسمبر',180],['مارس',270]];
Object.assign(A1,{fx:A0.fx,size:2.75,orig:[0,.2,.6],pitch:1.32,yaw:0,
 grabs(){if(!on())return oG.call(this);const p=P.X([R*Math.cos(this.f),R*Math.sin(this.f),0]);return[{p,r:.17,drag:(x,y)=>this.set(P.ang(x,y,p))}]},
 draw(){if(act!==A1||!WD.ready())return old.call(this);const s=KIT.side(),nw=view.w<=480;view_(s,2.75,2.95,.62,nw?.98:.86);const c=this.calc(),el=c.el*D2R,az=[-.84,-.54],sd=[az[0]*Math.cos(el),az[1]*Math.cos(el),Math.sin(el)],W=KIT.world(sd,0);
  for(const[x,y,a,b,h,k]of[[-1.42,1.0,.24,.2,.34,'#d9c3a0'],[-.86,1.25,.2,.18,.46,'#c9ab84'],[.95,1.25,.24,.2,.40,'#dcc7a6'],[1.5,1.0,.26,.2,.30,'#cbb08a'],[-2.0,1.5,.26,.2,.5,'#cfb48f'],[2.1,1.5,.26,.2,.46,'#d9c3a0']]){W.box([x,y,h],[a,b,h],k,.9,2);W.box([x,y,2*h+.012],[a+.015,b+.015,.014],k,.9)}
  W.palm(-1.15,.35,.95,1);W.palm(1.28,.30,1.05,2.4);W.palm(.42,1.5,1.0,.3);const g=[-.52,-.05,0];W.girl(g,1.05,.2,['#2a6a86','#f0dfc8']);
  /* الحزمة نفسها تسقط على مساحة أصغر أو أوسع */
  {const Q=[.42,-.12,.006],r=.135,sn=Math.sin(el),B=[[az[0],az[1],0],[-az[1],az[0],0],[0,0,1]];emit('disc',2,mat(Q,[r/sn,r,1],B),rgba('#ffd23d',.42+.5*sn));const e=V.add(Q,V.mul(V.norm(sd),nw?.75:.95));G.tube(Q,e,r*.97,'#ffe48f',{a:.30,flat:1});G.arrow(e,V.add(Q,V.mul(V.norm(sd),.10)),.014,'#ff8a1f');G.label('an',[Q[0]+.12,Q[1]-.30,0],'زاوية الأشعة '+Math.round(c.el)+' درجة','hot');G.label('dy',[Q[0]+.12,Q[1]-.62,0],'النهار '+c.day.toFixed(1)+' ساعة')}
  G.label('sh',[g[0],g[1]-.28,0],c.el>75?'الظل قصير':c.el<52?'الظل طويل':'مدينتك ظهرًا',c.el>75?'ok':'');
  /* من الفضاء */
  P.frame(W,0,nw?.98:1.02,.60);G.star(P.D,.125,'#ffa21c',{gc:'#ff8f1f'});G.ring(P.D,R,.010,'#ff8a5c',{B:P.BT,dash:40});const E=P.X([R*Math.cos(this.f),R*Math.sin(this.f),0]),ax=P.dir(c.a),sn=P.dir(c.s),rE=.125;G.ball(E,rE,'earth',{B:globe(ax,sn,45),sun:P.D});G.tube(V.sub(E,V.mul(ax,rE*1.55)),V.add(E,V.mul(ax,rE*1.55)),.008,'#ffd24d',{flat:1});
  const u=V.norm(V.sub(sn,V.mul(ax,V.dot(ax,sn)))),p=V.add(V.mul(u,Math.cos(24*D2R)),V.mul(ax,Math.sin(24*D2R))),q=V.add(E,V.mul(p,rE*1.02));G.ball(q,.017,'white',{col:'#ff3b1f',flat:1});G.arrow(V.add(P.D,V.mul(sn,-.15)),V.add(q,V.mul(p,.012)),.007,'#ffc93d');
  for(const[t,a]of LB)if(gap(this.f,a*D2R)>.5)G.label(t,P.X([(R+(a%180?0:.0))*Math.cos(a*D2R),R*Math.sin(a*D2R),0]),t);G.label('E',V.add(E,[0,0,.17]),'الأرض')}})}
{const o=A1.set;A1.set=function(f){o.call(this,f);if(act===A1&&WD.P&&!$('win').hidden)win(null)}}
/* ---- الكسوف والخسوف ---- */
{const P=plane([-.10,1.1,1.52],.80),k=.46,old=A3.draw,oG=A3.grabs,oS=A3.show;
Object.assign(A3,{fx:A0.fx,size:2.75,orig:[0,.2,.7],pitch:1.53,yaw:0,
 show(){oS.call(this);if(WD.P)win(null)},
 grabs(){if(!WD.P)return oG.call(this);const p=P.X([.88*Math.cos(this.a),.88*Math.sin(this.a),this.lift],k);return[{p,r:.11,drag:(x,y)=>this.set(P.ang(x,y,p))}]},
 draw(){if(!WD.ready())return old.call(this);const sd=KIT.side(),nw=view.w<=480;view_(sd,2.6,2.8,.80,nw?1.06:.98,1.44,1.545);const s=this.state(),f=norm360(this.a)/TAU,day=s!==2&&gap(this.a,0)<.75,W=KIT.world(day?[-.35,.55,.6]:[-.4,-.5,.6],s===2?2:day?0:1);
  const C=[-.02,.7,nw?.74:.80],r=nw?.15:.17;W.sky(C,r,s===2?1:day?0:s===1?3:2,s===2?.9:f);
  W.girl([-.62,-.05,0],.86,2.75,['#2a6a86','#f0dfc8']);W.girl([-.34,.10,0],.66,2.95,['#c2577d','#fbeee0']);W.girl([.62,-.02,0],.92,3.6,['#7a3f6a','#efe2d0']);W.palm(1.25,.7,1.1,1);W.palm(-1.35,.8,1.15,2);W.box([1.75,1.4,.34],[.3,.24,.34],'#d9c3a0',.9,2);W.box([-1.9,1.5,.3],[.3,.24,.3],'#c9ab84',.9,2);
  G.label('v',V.add(C,[0,0,-r-(nw||W.AR?.29:.13)]),s===1?'يراه كل من في الليل':s===2?'يراه شريط صغير من الناس':day?'المنظر من الأرض: نهار عادي':'المنظر من الأرض: '+phName(f),s?'hot':'');
  /* من الفضاء */
  P.frame(W,.06,nw?.98:1.04,.44);const X=v=>P.X(v,k),S=X([1.80,0,0]),m=[.88*Math.cos(this.a),.88*Math.sin(this.a),this.lift],M=X(m),x1=P.dir([1,0,0]);G.star(S,.135,'#ffa21c',{gc:'#ff8f1f'});G.ball(P.D,.125,'earth',{B:spinB(.41,s?1:now*.3),dir:x1});G.ball(M,.054,'moon',{dir:x1,col:s===1?'#d0543a':'#ffffff'});G.ring(P.D,.88*k,.009,'#ff8a5c',{B:P.BT,dash:28});
  G.cone(X([-.04,0,0]),X([-1.55,0,0]),.12,'#5a72e8',.42);G.cone(V.add(M,V.mul(x1,-.01)),V.add(M,V.mul(x1,-.34)),.05,'#5a72e8',.55);
  if(s===1)G.night(P.D,.129,'#57d39b',.65,x1);if(s===2)G.ball(V.add(P.D,V.mul(x1,.119)),.018,'white',{col:'#050505'});
  G.label('s',V.add(S,[0,0,.17]),'الشمس');G.label('e',V.add(P.D,[0,0,.16]),'الأرض');G.label('m',V.add(M,[0,0,s?-.16:.08]),s?(s===1?'خسوف':'كسوف'):'القمر',s?'hot':'')}});
A3.steps[0].how='المنطقة الخضراء على الأرض: كل من يشاهد الخسوف. والنقطة السوداء: من يشاهد الكسوف الكلي. وفي الأسفل ما يراه الناس في سمائهم.'}
}
