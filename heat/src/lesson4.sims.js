/* ============================================================
   열 4차시 · 대류와 복사
   - 대류: heat-common.js 의 Fluid(부력 + 비압축) 로 계산
   - 복사: 직진, 가리개 뒤는 그림자, 받는 열 ∝ 1/거리² (작은 열원 근사)
   ============================================================ */


try{
/* 4. 냄비 속 대류 */
(function(){var cv=$('#cvCv');if(!cv)return;
  var W=1100,H=780,c=hiDPI(cv,W,H),nx=72,ny=45,X0=100,Y0=150,CW=900/nx,CH=560/ny,F,mode='',run=false,rf=0,fl=0;
  function reset(m){F=new Fluid(nx,ny,{T0:20,buoy:.05,kappa:.06,damp:.015});F.seed(260);mode=m||'';
    var a=Math.round(nx*.38),b=Math.round(nx*.62);
    if(mode==='bot')F.heat=[[a,b,ny-2,ny-1,70,.35],[1,nx-2,0,0,20,.03]];
    if(mode==='top'){F.heat=[[Math.round(nx*.2),Math.round(nx*.8),0,2,90,5]];F.b=0;}/* 위가 따뜻하면 안정한 층: 흐름 없이 전도만 */
    $$('#sc-conv [id^=cv]').forEach(function(){});
    $('#cvBot').className='btn'+(mode==='bot'?'':' ghost');$('#cvTop').className='btn'+(mode==='top'?'':' ghost');draw()}
  function draw(){c.clearRect(0,0,W,H);
    for(var j=0;j<ny;j++)for(var i=0;i<nx;i++){c.fillStyle=tColor(F.T[j*nx+i],20,70);c.fillRect(X0+i*CW,Y0+j*CH,CW+.6,CH+.6)}
    c.fillStyle='#8a5a2b';F.tr.forEach(function(q){c.fillRect(X0+q[0]*CW-3,Y0+q[1]*CH-3,6,6)});
    c.strokeStyle='#c7c7cc';c.lineWidth=14;c.beginPath();c.moveTo(X0-7,Y0-60);c.lineTo(X0-7,Y0+560+7);c.lineTo(X0+907,Y0+567);c.lineTo(X0+907,Y0-60);c.stroke();
    c.fillStyle='#c7c7cc';c.fillRect(X0-60,Y0-40,60,18);c.fillRect(X0+907,Y0-40,60,18);
    if(mode==='bot'){fl+=.2;for(var k=0;k<5;k++){var x=X0+330+k*60;c.fillStyle='#4ea3ff';c.beginPath();c.moveTo(x,Y0+620);c.quadraticCurveTo(x+18,Y0+600-6*Math.sin(fl+k),x,Y0+578-8*Math.sin(fl*1.3+k));c.quadraticCurveTo(x-18,Y0+600,x,Y0+620);c.fill()}}
    c.fillStyle='#48484a';c.fillRect(X0+250,Y0+622,400,22);
    if(mode==='top'){c.fillStyle='#FF6A3D';c.fillRect(X0+nx*.2*CW,Y0+4,(nx*.6)*CW,10);c.fillStyle='#a1a1a6';c.font='600 22px Pretendard Variable, system-ui';c.textAlign='center';c.fillText('물 위쪽에 넣은 전열기',X0+450,Y0-14)}
    $('#cvTt').textContent=F.mean(0,Math.floor(ny/4)).toFixed(0);$('#cvTb').textContent=F.mean(Math.floor(ny*3/4),ny-1).toFixed(0)}
  function loop(){if(!run)return;if(mode){F.step(mode==='top'?.3:.45);
      if(mode==='bot')F.tr.forEach(function(q){q[0]=Math.max(.5,Math.min(nx-1.5,q[0]+(Math.random()-.5)*.25));q[1]=Math.max(1.2,Math.min(ny-3,q[1]+(Math.random()-.5)*.25))});
      /* 위에서 가열: 멀리까지 도는 대류는 없지만, 전열기 바로 아래 데워진 물 속 톱밥은 제자리에서 조금씩 흔들림 (깊어질수록 거의 안 움직임) */
      if(mode==='top')F.tr.forEach(function(q){var near=Math.max(0,1-q[1]/8);q[0]=Math.max(.5,Math.min(nx-1.5,q[0]+(Math.random()-.5)*.14*near));q[1]=Math.max(.5,Math.min(ny-1.5,q[1]+(Math.random()-.5)*.1*near))})}
    draw();rf=requestAnimationFrame(loop)}
  $('#cvBot').addEventListener('click',function(){reset('bot')});$('#cvTop').addEventListener('click',function(){reset('top')});$('#cvRe').addEventListener('click',function(){reset('')});
  reset('');
  reg('sc-conv',{enter:function(){if(!run){run=true;rf=requestAnimationFrame(loop)}},leave:function(){run=false;cancelAnimationFrame(rf)}});
})();
}catch(e){console.warn(e)}

try{
/* 4. 방 안 공기 · 냉난방기 위치 */
(function(){var cv=$('#rmCv');if(!cv)return;
  /* 입자 기반 방 공기 모형 (옆에서 본 단면, 높이 2.4 m)
     · 입자마다 온도 T와 속도 (vx,vy)를 가짐. 뜨거울수록 열운동(무작위 움직임)이 빠르고 색이 붉어짐
     · 부력: 주변(같은 칸)보다 따뜻하면 위로, 차가우면 아래로 가속
     · 같은 칸 입자끼리 열을 주고받아 온도가 고르게 퍼짐(전도·섞임)
     · 기기 송풍구 상자 안의 입자는 기기 온도 쪽으로 데워지거나 식고, 옆(방 안쪽)으로 밀려 나감
     · 화면 1초 = 실제 1분 */
  var W=1100,H=780,c=hiDPI(cv,W,H),X0=50,Y0=110,RW=1000,RH=640,PXM=RH/2.4,N=360,CS=50,GX=Math.ceil(RW/CS),GY=Math.ceil(RH/CS);
  var mode='',run=false,rf=0,t=0,P=[],hist={};
  var B=14,DRAG=1.4,MIX=.9,PW=5,BLOW=200,LOSS=.015;
  function cfg(){var win=mode[0]==='h',top=mode[1]==='t';return {win:win,top:top,T0:win?12:30,Tout:win?4:35,Ts:win?40:10,lo:win?8:16,hi:win?32:34}}
  function vth(T){return 40+4.6*Math.max(0,T)} /* 열운동 빠르기(px/s): 0 ℃ 26 → 40 ℃ 154 */
  function reset(m){mode=m;var k=cfg();P=[];t=0;BT=[];FLOW=0;for(var i=0;i<N;i++){var a=Math.random()*6.2832,v=vth(k.T0);P.push({x:6+Math.random()*(RW-12),y:6+Math.random()*(RH-12),vx:v*Math.cos(a)*.5,vy:v*Math.sin(a)*.5,T:k.T0+(Math.random()-.5)*.6,ph:Math.random()*6.3})}
    $$('#sc-room [data-rm]').forEach(function(b){b.className='btn'+(b.dataset.rm===m?'':' ghost')});
    $$('#sc-room .rmgrp').forEach(function(g){g.classList.toggle('on',g.dataset.g===m[0])});
    $('#rmNow').textContent=(k.win?'겨울 · 난방기 · ':'여름 · 냉방기 · ')+(k.top?'천장 쪽':'바닥 쪽')}
  function vent(){var k=cfg();return {x0:0,x1:240,y0:k.top?0:RH-150,y1:k.top?150:RH}}
  /* 높이를 12층(0.2 m)으로 나눈 층 평균 온도: 부력은 "같은 높이 공기"와 비교해 정함 → 안정한 층은 그대로 유지됨 */
  var NB=12,BT=[],FLOW=0;
  function bandOf(y){return Math.max(0,Math.min(NB-1,Math.floor((RH-y)/RH*NB)))}
  function unstable(){var k=cfg();return (k.win&&!k.top)||(!k.win&&k.top)}
  function step(dt){var k=cfg(),v=vent(),S=[],C=[],bs=[],bc=[],i;
    for(i=0;i<GX*GY;i++){S.push(0);C.push(0)}for(i=0;i<NB;i++){bs.push(0);bc.push(0)}
    P.forEach(function(q){var gi=Math.min(GX-1,q.x/CS|0)+GX*Math.min(GY-1,q.y/CS|0);q.gi=gi;S[gi]+=q.T;C[gi]++;var b=bandOf(q.y);q.b=b;bs[b]+=q.T;bc[b]++});
    for(i=0;i<NB;i++)BT[i]=bc[i]?bs[i]/bc[i]:(BT[i]||k.T0);
    /* 기기에서 나온 공기 기둥이 위로 뜨는(바닥 난방) 또는 아래로 가라앉는(천장 냉방) 경우에만 방 전체 순환이 생김. 세기는 기기 공기와 주변 온도 차로 정함 */
    var vb=k.top?NB-1:0,dT=Math.abs(k.Ts-BT[vb]),U=unstable()?Math.min(150,24*Math.sqrt(dT)):0;FLOW+=(U-FLOW)*Math.min(1,dt*.8);
    var Sf=FLOW*RH/Math.PI,dir=k.win?1:-1;
    P.forEach(function(q){var Tc=C[q.gi]?S[q.gi]/C[q.gi]:q.T,ay=-B*(q.T-BT[q.b]),sd=vth(q.T)*Math.sqrt(2*DRAG*dt);
      q.vx+=(-DRAG*q.vx)*dt+sd*(Math.random()*2-1)*.9;q.vy+=(-DRAG*q.vy+ay)*dt+sd*(Math.random()*2-1)*.9;
      if(q.x>v.x0&&q.x<v.x1&&q.y>v.y0&&q.y<v.y1){q.T+=(k.Ts-q.T)*(1-Math.exp(-PW*dt));q.vx+=BLOW*dt}
      q.T+=(Tc-q.T)*(1-Math.exp(-MIX*dt))+LOSS*(k.Tout-q.T)*dt;
      if(q.x>RW-12&&q.y>120&&q.y<420)q.T+=(k.Tout-q.T)*(1-Math.exp(-.3*dt)); /* 창문 */
      var fx=dir*Sf*(Math.PI/RH)*Math.sin(Math.PI*q.x/RW)*Math.cos(Math.PI*q.y/RH),fy=-dir*Sf*(Math.PI/RW)*Math.cos(Math.PI*q.x/RW)*Math.sin(Math.PI*q.y/RH);
      q.x+=(q.vx+fx)*dt;q.y+=(q.vy+fy)*dt;
      if(q.x<4){q.x=4;q.vx=Math.abs(q.vx)}if(q.x>RW-4){q.x=RW-4;q.vx=-Math.abs(q.vx)}
      if(q.y<4){q.y=4;q.vy=Math.abs(q.vy)}if(q.y>RH-4){q.y=RH-4;q.vy=-Math.abs(q.vy)}})}
  /* 높이 구역의 입자 평균 온도 */
  function band(h0,h1){var s2=0,n=0;P.forEach(function(q){var h=(RH-q.y)/PXM;if(h>=h0&&h<h1){s2+=q.T;n++}});return n?s2/n:null}
  function bandC(key,h0,h1){var v=band(h0,h1);if(v!=null)hist[key]=hist[key]==null?v:hist[key]+(v-hist[key])*.15;return hist[key]}
  function person(x){var y=Y0+RH,h=1.7*PXM,hd=h/7.5;c.globalAlpha=.9;c.fillStyle='#5e5ce6';c.beginPath();c.roundRect(x-hd*.75,y-h+hd*1.05,hd*1.5,h*.42,hd*.5);c.fill();
    c.fillRect(x-hd*.55,y-h*.5,hd*.45,h*.5);c.fillRect(x+hd*.1,y-h*.5,hd*.45,h*.5);c.fillStyle='#e0a66b';c.beginPath();c.arc(x,y-h+hd/2,hd/2,0,6.2832);c.fill();c.globalAlpha=1}
  function draw(){c.clearRect(0,0,W,H);c.fillStyle='#1f2630';c.fillRect(X0,Y0,RW,RH);
    if(!mode){c.fillStyle='#a1a1a6';c.font='600 30px Pretendard Variable, system-ui';c.textAlign='center';c.fillText('오른쪽에서 기기와 위치를 골라 보세요',X0+RW/2,Y0+RH/2);c.strokeStyle='#c7c7cc';c.lineWidth=8;c.strokeRect(X0-4,Y0-4,RW+8,RH+8);return}
    var k=cfg(),top=k.top;
    person(X0+RW*.55);
    /* 공기 입자: 색 = 온도, 흔들림·속도 = 열운동 */
    P.forEach(function(q){var A=.6+.05*Math.max(0,q.T);dot(c,X0+q.x+A*Math.sin(t*9+q.ph*3),Y0+q.y+A*Math.cos(t*8+q.ph*5),6,tColor(q.T,k.lo,k.hi))});
    /* 오른쪽 끝 높이별 온도 막대(입자 평균) */
    for(var hb=0;hb<12;hb++){var v=band(hb*.2,(hb+1)*.2);if(v==null)continue;c.fillStyle=tColor(v,k.lo,k.hi);c.fillRect(X0+RW+12,Y0+RH-(hb+1)*.2*PXM,22,.2*PXM+.5)}
    c.fillStyle='#8e8e93';c.font='600 16px Pretendard Variable, system-ui';c.textAlign='center';c.fillText('높이별',X0+RW+23,Y0-10);
    /* 색-온도 범례 */
    var LX=X0+RW-330,LY=70;for(var li=0;li<=40;li++){c.fillStyle=tColor(k.lo+(k.hi-k.lo)*li/40,k.lo,k.hi);c.fillRect(LX+li*6,LY,6.5,14)}
    c.fillStyle='#a1a1a6';c.font='600 16px Pretendard Variable, system-ui';c.textAlign='right';c.fillText('입자 색 = 온도  '+k.lo+' ℃',LX-6,LY+13);c.textAlign='left';c.fillText(k.hi+' ℃',LX+250,LY+13);
    /* 머리·발 높이 표시 */
    [['h',1.45,1.75,1.6,'머리 1.6 m'],['f',0,.25,.1,'발 0.1 m']].forEach(function(z){var y=Y0+RH-z[3]*PXM,val=bandC(z[0],z[1],z[2]);c.strokeStyle='rgba(255,255,255,.5)';c.setLineDash([10,8]);c.lineWidth=2;c.beginPath();c.moveTo(X0+RW*.2,y);c.lineTo(X0+RW*.62,y);c.stroke();c.setLineDash([]);
      c.fillStyle='rgba(20,20,24,.8)';c.beginPath();c.roundRect(X0+RW*.2-8,y-38,232,32,8);c.fill();c.fillStyle='#fff';c.font='600 20px Pretendard Variable, system-ui';c.textAlign='left';c.fillText(z[4]+'  '+(val==null?'-':val.toFixed(1))+' ℃',X0+RW*.2,y-15)});
    /* 기기와 송풍 방향 */
    var dy=top?Y0+10:Y0+RH-90;c.fillStyle=k.win?'#FF6A3D':'#64D2FF';c.beginPath();c.roundRect(X0,dy,52,80,8);c.fill();c.fillStyle='#000';c.font='700 20px Pretendard Variable, system-ui';c.textAlign='center';c.fillText(k.win?'난방':'냉방',X0+26,dy+46);
    var col=k.win?'#FF9F0A':'#64D2FF';for(var wk=0;wk<3;wk++){var f=((t*1.1+wk/3)%1),px=X0+62+f*110;c.globalAlpha=1-f;c.strokeStyle=col;c.lineWidth=5;c.lineCap='round';c.beginPath();c.moveTo(px-12,dy+31);c.lineTo(px,dy+40);c.lineTo(px-12,dy+49);c.stroke()}c.globalAlpha=1;
    c.fillStyle='#9fd6e0';c.fillRect(X0+RW-8,Y0+120,8,300);c.fillStyle='#a1a1a6';c.font='600 20px Pretendard Variable, system-ui';c.textAlign='right';c.fillText('창문',X0+RW-14,Y0+110);
    c.strokeStyle='#c7c7cc';c.lineWidth=8;c.strokeRect(X0-4,Y0-4,RW+8,RH+8)}
  function readout(){if(!mode)return;var tc=bandC('c',2.15,2.4),th=hist.h,tf=hist.f;function f(v){return v==null?'-':v.toFixed(1)+' ℃'}
    $('#rmRead').innerHTML='<div class="rmrow"><span>경과 시간</span><b>'+Math.floor(t)+' 분</b></div><div class="rmrow"><span>천장 근처 2.3 m</span><b>'+f(tc)+'</b></div><div class="rmrow"><span>머리 1.6 m</span><b>'+f(th)+'</b></div><div class="rmrow"><span>발 0.1 m</span><b>'+f(tf)+'</b></div><div class="rmrow"><span>머리 − 발 차이</span><b>'+(th==null||tf==null?'-':Math.abs(th-tf).toFixed(1)+' ℃')+'</b></div><div class="mute" style="font-size:17px;margin-top:4px">그 높이에 있는 공기 입자 온도의 평균</div>'}
  function loop(ts){var last=loop.l||ts,dt=Math.min(.05,(ts-last)/1000);loop.l=ts;if(!run)return;
    if(mode){t+=dt;var sub=2;for(var i=0;i<sub;i++)step(dt/sub)}
    draw();if(mode)readout();rf=requestAnimationFrame(loop)}
  $$('#sc-room [data-rm]').forEach(function(b){b.addEventListener('click',function(){hist={};reset(b.dataset.rm);readout()})});
  $('#rmRe').addEventListener('click',function(){if(mode){hist={};reset(mode);readout()}});
  draw();
  reg('sc-room',{enter:function(){if(!run){run=true;loop.l=0;rf=requestAnimationFrame(loop)}},leave:function(){run=false;cancelAnimationFrame(rf)}});
})();
}catch(e){console.warn(e)}

try{
/* 4. 복사 · 난로와 사람 */
(function(){var cv=$('#rdCv');if(!cv)return;
  var W=1100,H=780,c=hiDPI(cv,W,H),PXM=200,HX=120,FY=680,d=2,block=false,vac=false,run=false,rf=0,t=0,air=[],airA=1;
  for(var k=0;k<140;k++)air.push([Math.random()*W,80+Math.random()*(FY-90),Math.random()*6.3]);
  function person(x){var h=1.7*PXM,hd=h/7.5;c.fillStyle='#5e5ce6';c.beginPath();c.roundRect(x-hd*.75,FY-h+hd*1.05,hd*1.5,h*.42,hd*.5);c.fill();
    c.fillRect(x-hd*.55,FY-h*.5,hd*.45,h*.5);c.fillRect(x+hd*.1,FY-h*.5,hd*.45,h*.5);c.fillStyle='#e0a66b';c.beginPath();c.arc(x,FY-h+hd/2,hd/2,0,6.2832);c.fill()}
  function draw(){c.clearRect(0,0,W,H);c.fillStyle=vac?'#050508':'#101822';c.fillRect(0,0,W,FY);c.fillStyle='#3a3a3c';c.fillRect(0,FY,W,H-FY);
    if(airA>.02){c.fillStyle='rgba(180,200,220,'+(.55*airA)+')';air.forEach(function(a){c.beginPath();c.arc(a[0]+3*Math.sin(t*9+a[2]),a[1]+3*Math.cos(t*7+a[2]),3,0,6.2832);c.fill()})}
    var px=HX+d*PXM,bx=HX+d*PXM/2,cy=FY-.35*PXM;
    /* 복사선 */
    c.save();c.beginPath();c.rect(0,0,W,FY);c.clip();
    for(var k=-6;k<=6;k++){var ang=k*.12,dx=Math.cos(ang),dy=Math.sin(ang),len=W;
      if(block){var tb=(bx-HX-20)/dx,yb=cy+dy*tb;if(yb>FY-1.5*PXM&&yb<FY)len=tb}
      c.strokeStyle='rgba(255,214,10,.85)';c.lineWidth=4;c.setLineDash([16,14]);c.lineDashOffset=-t*120;c.beginPath();c.moveTo(HX+20,cy);c.lineTo(HX+20+dx*len,cy+dy*len);c.stroke()}
    c.setLineDash([]);c.restore();
    c.fillStyle='#3a3a3c';c.beginPath();c.roundRect(HX-60,FY-.7*PXM,80,.7*PXM,10);c.fill();for(var i=0;i<4;i++){c.fillStyle='#FF6A3D';c.fillRect(HX-44,FY-.62*PXM+i*30,50,12)}
    person(px);
    if(block){c.fillStyle='#8a6440';c.fillRect(bx-10,FY-1.5*PXM,20,1.5*PXM)}
    c.fillStyle='#a1a1a6';c.font='600 22px Pretendard Variable, system-ui';c.textAlign='center';c.fillText('난로',HX-20,FY+34);c.fillText(d+' m',(HX+px)/2,FY+34);
    if(vac){c.fillStyle='#FFD60A';c.fillText('진공: 공기 입자가 없어요',W/2,60)}
    var q=block?0:100/(d*d);$('#rdQ').textContent=block?'거의 0':q.toFixed(0);$('#rdQb').style.width=Math.min(100,q)+'%'}
  function loop(tt){var last=loop.l||tt,dt=Math.min(.05,(tt-last)/1000);loop.l=tt;if(!run)return;t+=dt;airA+=((vac?0:1)-airA)*Math.min(1,dt*2);draw();rf=requestAnimationFrame(loop)}
  $('#rdD').addEventListener('input',function(){d=+this.value;$('#rdDo').textContent=d+' m';draw()});
  $('#rdBlock').addEventListener('click',function(){block=!block;this.classList.toggle('on',block);draw()});
  $('#rdVac').addEventListener('click',function(){vac=!vac;this.classList.toggle('on',vac);draw()});
  draw();
  reg('sc-rad',{enter:function(){if(!run){run=true;loop.l=0;rf=requestAnimationFrame(loop)}},leave:function(){run=false;cancelAnimationFrame(rf)}});
})();
}catch(e){console.warn(e)}

try{
/* 4. 몸으로 표현하기 · 학생 = 입자, 공 흔들기 = 입자 운동, 머리 위 막대 = 흔드는 세기(온도) */
(function(){var cv=$('#bdCv');if(!cv)return;
  var W=1100,H=640,c=hiDPI(cv,W,H),mode='c',run=false,rf=0,t=0,E=[];
  var TXT={c:'<div class="mid" style="color:#FF9F0A;font-weight:700">전도</div><div class="mid" style="margin-top:10px;line-height:1.6">한 줄로 서서 <b>자리는 그대로</b>. 난로 옆 친구부터 공을 세게 흔들고, 옆 친구 팔을 쳐서 흔들림을 차례로 전해요.</div>',
           v:'<div class="mid" style="color:#30D158;font-weight:700">대류</div><div class="mid" style="margin-top:10px;line-height:1.6">난로 옆에서 공을 세게 흔들게 된 친구가 <b>직접 걸어가</b> 그 흔들림을 날라요. 멀리서 약하게 흔들던 친구는 난로 쪽으로 와요.</div>',
           r:'<div class="mid" style="color:#FFD60A;font-weight:700">복사</div><div class="mid" style="margin-top:10px;line-height:1.6">난로가 <b>빛 공(전자기파)</b>을 곧게 던져요. 공을 받은 친구만 흔들림이 커져요. 사이의 공기 친구들은 공을 거의 받지 않고 통과시켜요(공기는 복사를 거의 흡수하지 않아요).</div>'};
  var throws=[];
  function reset(){E=[];for(var i=0;i<7;i++)E.push(i===0&&mode!=='r'?1:.1);t=0;throws=[]}
  function kid(x,y,e,col){var a=4+26*e,dx=a*Math.sin(t*14+x);
    dot(c,x,y-80,24,'#e0a66b');rr(c,x-28,y-52,56,90,22,col||'#5e5ce6');dot(c,x+40+dx,y-8,15,'#FF9F0A');
    rr(c,x-30,y-150,60,14,7,'#3a3a3c');c.fillStyle=tCol2(e,0,1);c.fillRect(x-30,y-150,60*e,14);
    arrow(c,x+40,y+22,x+40+a,y+22,'#FFD60A',3);arrow(c,x+40,y+22,x+40-a,y+22,'#FFD60A',3)}
  function heater(){rr(c,20,330,70,200,10,'#3a3a3c');for(var i=0;i<4;i++)rr(c,32,350+i*44,46,14,7,'#FF6A3D')}
  function draw(dt){c.clearRect(0,0,W,H);c.fillStyle='#2c2c2e';c.fillRect(0,560,W,80);heater();
    if(mode==='c'){for(var i=1;i<7;i++)E[i]+=dt*1.2*(E[i-1]-E[i])-dt*.05*E[i];for(var j=0;j<7;j++)kid(170+j*140,470,E[j])}
    if(mode==='v'){for(var k=0;k<5;k++){var ph=(t*.07+k/5)%1,x=ph<.5?170+ph*2*820:990-(ph-.5)*2*820,y=ph<.5?360:520,e=ph<.5?1-ph*1.2:.3+(ph-.5)*1.2;kid(x,y,Math.max(.1,Math.min(1,e)))}
      c.setLineDash([12,10]);c.strokeStyle='#30D158';c.lineWidth=4;c.beginPath();c.moveTo(160,250);c.lineTo(1000,250);c.stroke();c.beginPath();c.moveTo(1000,600);c.lineTo(160,600);c.stroke();c.setLineDash([])}
    if(mode==='r'){if(!throws.length||Math.random()<dt*1.5)throws.push({x:90,y:420,u:0});
      throws.forEach(function(q){q.u+=dt*.9;var x=90+q.u*880;emWave(c,Math.max(90,x-90),420,x,420,t,'#FFD60A',8,30,1)});
      throws=throws.filter(function(q){if(q.u>=1){E[6]=Math.min(1,E[6]+.12);return false}return true});E[6]=Math.max(.1,E[6]-dt*.04);
      for(var m=0;m<6;m++)kid(170+m*120,470,.12,'#7a7a90');kid(1010,470,E[6],'#bf5af2');label(c,'공기 친구들 (거의 통과)',470,290,'#a1a1a6',24);label(c,'받는 친구',1010,290,'#bf5af2',24)}
    label(c,'머리 위 막대: 흔드는 세기(온도)',W-20,40,'#a1a1a6',22,'right')}
  function loop(ts){var last=loop.l||ts,dt=Math.min(.05,(ts-last)/1000);loop.l=ts;if(!run)return;t+=dt;draw(dt);rf=requestAnimationFrame(loop)}
  function set(m){mode=m;reset();$$('#sc-body [data-bd]').forEach(function(b){b.className='btn'+(b.dataset.bd===m?'':' ghost')});$('#bdTxt').innerHTML=TXT[m]}
  $$('#sc-body [data-bd]').forEach(function(b){b.addEventListener('click',function(){set(b.dataset.bd)})});
  set('c');
  reg('sc-body',{enter:function(){run=true;loop.l=0;rf=requestAnimationFrame(loop)},leave:function(){run=false;cancelAnimationFrame(rf)}});
})();
}catch(e){console.warn(e)}

try{(function(){var sv=$('#qmatchSvg');if(!sv)return;var s='';
  ['(가) 난로 가까이 있으면 따뜻하다.','(나) 뜨거운 국에 담근 숟가락의 손잡이가 따뜻해진다.','(다) 냄비의 아래쪽만 가열해도 물 전체가 뜨거워진다.'].forEach(function(l,i){s+='<rect x="0" y="'+(i*72)+'" width="1400" height="60" rx="12" fill="rgba(255,255,255,.07)"/>'+TX(30,i*72+42,l,'#f5f5f7',32,'start')});
  sv.innerHTML=s})()}catch(e){console.warn(e)}

/* ---------- 표지: 가스레인지 위 냄비(김)와 빨갛게 달아오른 전기난로 · 흐름 화살표 없음 ---------- */
COVER=function(c,W,H,t){var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0a0c12');g.addColorStop(1,'#16181e');c.fillStyle=g;c.fillRect(0,0,W,H);sparkles(c,W,H*.5,t,30,'#9fb4c8',4);
  /* 가스레인지 */rr(c,1000,640,560,90,16,'#2c2c2e');rr(c,1000,640,560,14,7,'#48484a');
  for(var i=0;i<10;i++){var a=i/10*6.2832,x=1280+Math.cos(a)*70,y=640;c.save();c.translate(x,y);c.scale(1,1+.15*Math.sin(t*20+i));c.fillStyle='rgba(80,160,255,.9)';c.beginPath();c.moveTo(-8,0);c.quadraticCurveTo(0,-36,8,0);c.fill();c.restore()}
  /* 냄비 */var pg=c.createLinearGradient(1110,0,1450,0);pg.addColorStop(0,'#7d838a');pg.addColorStop(.45,'#d4d8dd');pg.addColorStop(1,'#6b7077');
  c.fillStyle=pg;c.beginPath();c.moveTo(1110,430);c.lineTo(1450,430);c.lineTo(1440,612);c.quadraticCurveTo(1280,630,1120,612);c.closePath();c.fill();
  c.fillStyle='#5c6168';c.beginPath();c.ellipse(1280,430,170,26,0,0,6.2832);c.fill();c.fillStyle='#2f6fae';c.beginPath();c.ellipse(1280,436,156,20,0,0,6.2832);c.fill();
  rr(c,1060,450,60,18,9,'#2c2c2e');rr(c,1440,450,60,18,9,'#2c2c2e');steam(c,1280,410,t,4,'rgba(255,255,255,.35)');
  /* 전기난로 */rr(c,1610,330,200,400,22,'#3a3a3c');var gl=.6+.4*Math.sin(t*3);for(var j=0;j<5;j++){rr(c,1640,370+j*66,140,18,9,'rgba(255,'+Math.round(90+60*gl)+',40,'+(.7+.3*gl)+')')}
  var hg=c.createRadialGradient(1710,520,20,1710,520,320);hg.addColorStop(0,'rgba(255,110,40,'+(.25*gl)+')');hg.addColorStop(1,'rgba(255,110,40,0)');c.fillStyle=hg;c.fillRect(1380,200,540,640)};
var E4={};END=[
 function(c,w,h,t){potCut(c,130,40,220,190,t,E4,{fire:2})},
 function(c,w,h,t){rr(c,20,80,80,160,10,'#3a3a3c');for(var i=0;i<3;i++)rr(c,32,100+i*44,56,12,6,'#FF6A3D');for(var k=-1;k<=1;k++)emWave(c,110,160+k*40,400,160+k*40,t,'#FFD60A',8,30,.9);dot(c,430,130,20,'#e0a66b');rr(c,410,152,40,90,14,'#5e5ce6')},
 function(c,w,h,t){var ph=Math.floor(t/3)%3;label(c,['전도','대류','복사'][ph],w/2,40,['#FF9F0A','#30D158','#FFD60A'][ph],30);
   for(var i=0;i<5;i++){var x=60+i*90,y=200,e=ph===0?Math.max(.1,1-i*.2):ph===1?.3:(i===4?.9:.1);if(ph===1&&i===0){x=60+((t%3)/3)*360}dot(c,x,y-50,16,'#e0a66b');rr(c,x-18,y-32,36,60,12,'#5e5ce6');var a=3+14*e;dot(c,x+26+a*Math.sin(t*14+i),y,9,'#FF9F0A')}
   if(ph===2)emWave(c,60,150,420,150,t,'#FFD60A',6,26,.9)}];
