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
  /* 방을 높이별 공기층(NL개)으로 나눈 대류 모형.
     위층보다 아래층이 따뜻하면(불안정) 공기가 올라가고 내려오며 빠르게 섞이고(대류),
     위가 따뜻하고 아래가 차면(안정) 거의 섞이지 않고 천천히 전도만 됨.
     화면의 1초 = 실제 1분으로 계산 */
  var W=1100,H=780,c=hiDPI(cv,W,H),X0=50,Y0=110,RW=1000,RH=640,PXM=RH/2.4,NL=24,mode='',run=false,rf=0,t=0,T=[],tr=[];
  var KD=.25,LOSS=.03,M=2,GAIN=.35;
  function cfg(){var win=mode[0]==='h',top=mode[1]==='t';return {win:win,top:top,T0:win?12:30,Tout:win?8:32,Ts:win?45:10}}
  function hOf(i){return 2.4*(1-(i+.5)/NL)} function iOf(h){return Math.max(0,Math.min(NL-1,Math.round(NL*(1-h/2.4)-.5)))}
  function reset(m){mode=m;var k=cfg();T=[];for(var i=0;i<NL;i++)T.push(k.T0);t=0;tr=[];
    for(var n=0;n<110;n++)tr.push([.03+.94*Math.random(),.03+.94*Math.random(),Math.random()*6.3]);
    $$('#sc-room [data-rm]').forEach(function(b){var on=b.dataset.rm===m;b.className='btn'+(on?'':' ghost')});
    $$('#sc-room .rmgrp').forEach(function(g){g.classList.toggle('on',g.dataset.g===m[0])});
    $('#rmNow').textContent=(k.win?'겨울 · 난방기 · ':'여름 · 냉방기 · ')+(k.top?'천장 쪽':'바닥 쪽')}
  /* 불안정(바닥 난방, 천장 냉방): 기기에서 데워지거나 식은 공기 기둥이 천장(또는 바닥)까지 바로 올라가고(내려가고),
     나머지 공기는 차례로 밀려 내려오며(올라오며) 방 전체가 돎.
     안정(천장 난방, 바닥 냉방): 기기 바로 옆 층만 데워지거나 식고, 아래(위)로는 느린 전도만 일어남 */
  function step(dt){var k=cfg(),sub=Math.ceil(dt*M/.4),h=dt/sub,uns=unstable();
    for(var s=0;s<sub;s++){var N=T.slice(),i;
      if(uns&&k.win){var Tp=T[NL-1]+GAIN*(k.Ts-T[NL-1]);N[0]+=h*M*(Tp-T[0]);for(i=1;i<NL;i++)N[i]+=h*M*(T[i-1]-T[i])}
      else if(uns){var Tc=T[0]+GAIN*(k.Ts-T[0]);N[NL-1]+=h*M*(Tc-T[NL-1]);for(i=0;i<NL-1;i++)N[i]+=h*M*(T[i+1]-T[i])}
      else{var si=k.top?0:NL-1;N[si]+=h*.9*(k.Ts-T[si])}
      var kd=uns?6:KD;for(i=0;i<NL-1;i++){var f=h*kd*(T[i+1]-T[i]);N[i]+=f;N[i+1]-=f}
      for(i=0;i<NL;i++)N[i]+=h*LOSS*(k.Tout-T[i]);T=N}}
  function prof(v){var x=Math.max(0,Math.min(NL-1,v*NL-.5)),i=Math.floor(x),f=x-i;return T[i]*(1-f)+T[Math.min(NL-1,i+1)]*f}
  /* 섞이는 정도: 불안정(대류)이면 방 전체 순환, 안정이면 기기 쪽 얇은 층에서만 옆으로 흐름 */
  function unstable(){var k=cfg();return (k.win&&!k.top)||(!k.win&&k.top)}
  function layerD(){var k=cfg(),mid=T[Math.floor(NL/2)],n=0;if(k.top){for(var i=0;i<NL&&Math.abs(T[i]-mid)>1.2;i++)n++}else{for(var j=NL-1;j>=0&&Math.abs(T[j]-mid)>1.2;j--)n++}return Math.max(.1,Math.min(.6,n/NL+.04))}
  function vel(u,v){var A=.075,PI=Math.PI;
    if(unstable())return [A*PI*Math.sin(PI*u)*Math.cos(PI*v),-A*PI*Math.cos(PI*u)*Math.sin(PI*v)];
    var k=cfg(),d=layerD(),w=k.top?v/d:(v-(1-d))/d;if(w<0||w>1)return [0,0];var B=.05;
    return [B*PI*Math.sin(PI*u)*Math.cos(PI*w)*(k.top?1:-1),-B*PI*d*Math.cos(PI*u)*Math.sin(PI*w)*(k.top?1:-1)]}
  function person(x){var y=Y0+RH,h=1.7*PXM,hd=h/7.5;c.fillStyle='#5e5ce6';c.beginPath();c.roundRect(x-hd*.75,y-h+hd*1.05,hd*1.5,h*.42,hd*.5);c.fill();
    c.fillRect(x-hd*.55,y-h*.5,hd*.45,h*.5);c.fillRect(x+hd*.1,y-h*.5,hd*.45,h*.5);c.fillStyle='#e0a66b';c.beginPath();c.arc(x,y-h+hd/2,hd/2,0,6.2832);c.fill()}
  function draw(){c.clearRect(0,0,W,H);
    if(!mode){c.fillStyle='#2a3442';c.fillRect(X0,Y0,RW,RH);c.fillStyle='#a1a1a6';c.font='600 30px Pretendard Variable, system-ui';c.textAlign='center';c.fillText('오른쪽에서 기기와 위치를 골라 보세요',X0+RW/2,Y0+RH/2);c.strokeStyle='#c7c7cc';c.lineWidth=8;c.strokeRect(X0-4,Y0-4,RW+8,RH+8);return}
    var k=cfg(),NX=50,cw=RW/NX,ch=RH/NL,top=k.top,bandI=top?1:NL-2;
    for(var j=0;j<NL;j++)for(var i=0;i<NX;i++){var u=(i+.5)/NX,Tv=T[j],near=Math.max(0,1-Math.abs(j-bandI)/2.5);
      Tv+= (k.Ts-T[j])*.45*near*Math.exp(-u/.28);c.fillStyle=tColor(Tv,5,40);c.fillRect(X0+i*cw,Y0+j*ch,cw+.6,ch+.6)}
    /* 공기 입자: 순환 경로를 따라 흐르고, 색은 그 높이의 온도 */
    tr.forEach(function(q){var Tq=prof(q[1]);c.fillStyle=tColor(Tq+6*(Tq>20?1:-1),5,40);c.strokeStyle='rgba(255,255,255,.85)';c.lineWidth=1.5;c.beginPath();c.arc(X0+q[0]*RW,Y0+q[1]*RH,5,0,6.2832);c.fill();c.stroke()});
    person(X0+RW*.55);
    /* 머리·발 높이 표시 */
    /* 대류 순환 화살표: 불안정이면 방 전체를 도는 큰 고리(올라가는 쪽 붉게, 내려가는 쪽 파랗게), 안정이면 기기 쪽 얇은 층 안에서만 */
    (function(){var cx,cy,rx,ry;if(unstable()){cx=X0+RW*.5;cy=Y0+RH*.5;rx=RW*.4;ry=RH*.38}else{var d=layerD();rx=RW*.4;ry=Math.max(14,d*RH*.32);cx=X0+RW*.5;cy=top?Y0+d*RH*.5:Y0+RH-d*RH*.5}
      var PI=Math.PI,warm='rgba(255,140,70,.6)',cool='rgba(100,190,255,.6)',sg=unstable()?[[PI+.25,1.5*PI-.2,warm],[1.5*PI+.2,2*PI-.25,k.win?warm:cool],[.25,.5*PI-.2,cool],[.5*PI+.2,PI-.25,cool]]:[[PI+.25,1.5*PI-.2,k.win?warm:cool],[1.5*PI+.2,2*PI-.25,k.win?warm:cool],[.25,.5*PI-.2,k.win?warm:cool],[.5*PI+.2,PI-.25,k.win?warm:cool]];
      sg.forEach(function(g){c.strokeStyle=g[2];c.lineWidth=7;c.lineCap='round';c.beginPath();c.ellipse(cx,cy,rx,ry,0,g[0],g[1]);c.stroke();
        var rev=!unstable()&&!top,a=rev?g[0]:g[1],ex=cx+rx*Math.cos(a),ey=cy+ry*Math.sin(a),an=Math.atan2(ry*Math.cos(a),-rx*Math.sin(a))+(rev?Math.PI:0);c.save();c.translate(ex,ey);c.rotate(an);c.fillStyle=g[2];c.beginPath();c.moveTo(14,0);c.lineTo(-8,-12);c.lineTo(-8,12);c.closePath();c.fill();c.restore()})})();
    [[1.6,'머리 1.6 m'],[.1,'발 0.1 m']].forEach(function(z){var y=Y0+RH-z[0]*PXM;c.strokeStyle='rgba(255,255,255,.45)';c.setLineDash([10,8]);c.lineWidth=2;c.beginPath();c.moveTo(X0+RW*.2,y);c.lineTo(X0+RW*.6,y);c.stroke();c.setLineDash([]);
      c.fillStyle='rgba(20,20,24,.7)';c.beginPath();c.roundRect(X0+RW*.2-6,y-36,212,30,8);c.fill();
      c.fillStyle='#fff';c.font='600 20px Pretendard Variable, system-ui';c.textAlign='left';c.fillText(z[1]+'  '+T[iOf(z[0])].toFixed(1)+' ℃',X0+RW*.2,y-14)});
    /* 기기와 바람 방향: 옆으로 나온 뒤 데워진 공기는 위로(바닥 난방), 식은 공기는 아래로(천장 냉방), 안정한 경우 그 층을 따라 옆으로만 */
    var dy=top?Y0+16:Y0+RH-96;c.fillStyle=k.win?'#FF6A3D':'#64D2FF';c.beginPath();c.roundRect(X0,dy,52,80,8);c.fill();c.fillStyle='#000';c.font='700 20px Pretendard Variable, system-ui';c.textAlign='center';c.fillText(k.win?'난방':'냉방',X0+26,dy+46);
    var bend=unstable()?(k.win?-1:.35):0,col=k.win?'#FF9F0A':'#64D2FF';
    for(var wk=0;wk<4;wk++){var f=((t*.8+wk/4)%1),px=X0+60+f*150,py=dy+40+bend*f*f*120,ang=Math.atan2(bend*2*f*120,150);c.globalAlpha=1-f*.8;c.save();c.translate(px,py);c.rotate(ang);c.strokeStyle=col;c.lineWidth=5;c.lineCap='round';c.beginPath();c.moveTo(-14,-9);c.lineTo(2,0);c.lineTo(-14,9);c.stroke();c.restore()}c.globalAlpha=1;
    c.fillStyle='#9fd6e0';c.fillRect(X0+RW-8,Y0+120,8,300);c.fillStyle='#a1a1a6';c.font='600 20px Pretendard Variable, system-ui';c.textAlign='right';c.fillText('창문',X0+RW-14,Y0+110);
    c.strokeStyle='#c7c7cc';c.lineWidth=8;c.strokeRect(X0-4,Y0-4,RW+8,RH+8);
    c.fillStyle='rgba(20,20,24,.75)';c.beginPath();c.roundRect(X0+RW-300,Y0+RH-56,286,42,10);c.fill();c.fillStyle='#f5f5f7';c.textAlign='center';c.fillText(unstable()?'방 전체 대류 · 공기가 고루 섞임':'대류가 거의 없음 · 층이 나뉨',X0+RW-157,Y0+RH-28)}
  function readout(){if(!mode){$('#rmRead').innerHTML='';return}var th=T[iOf(1.6)],tf=T[iOf(.1)];
    $('#rmRead').innerHTML='경과 시간 <b>'+Math.floor(t)+' 분</b><br>천장 근처(2.3 m) <b>'+T[0].toFixed(1)+' ℃</b><br>머리 높이(1.6 m) <b>'+th.toFixed(1)+' ℃</b><br>발 높이(0.1 m) <b>'+tf.toFixed(1)+' ℃</b><br>차이 <b>'+Math.abs(th-tf).toFixed(1)+' ℃</b>'}
  function loop(ts){var last=loop.l||ts,dt=Math.min(.05,(ts-last)/1000);loop.l=ts;if(!run)return;
    if(mode){t+=dt;step(dt);tr.forEach(function(q){var v=vel(q[0],q[1]);q[2]+=dt*3;q[0]+=dt*v[0]+.0008*Math.sin(q[2]*3.1);q[1]+=dt*v[1]+.0008*Math.cos(q[2]*2.7);q[0]=Math.max(.02,Math.min(.98,q[0]));q[1]=Math.max(.02,Math.min(.98,q[1]))});readout()}
    draw();rf=requestAnimationFrame(loop)}
  $$('#sc-room [data-rm]').forEach(function(b){b.addEventListener('click',function(){reset(b.dataset.rm);readout()})});
  $('#rmRe').addEventListener('click',function(){if(mode){reset(mode);readout()}});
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
