/* ============================================================
   열 4차시 · 대류와 복사
   - 대류: heat-common.js 의 Fluid(부력 + 비압축) 로 계산
   - 복사: 직진, 가리개 뒤는 그림자, 받는 열 ∝ 1/거리² (작은 열원 근사)
   ============================================================ */
try{(function(){var sv=$('#coverSvg');if(!sv)return;
  var s='<rect x="0" y="470" width="740" height="50" rx="10" fill="#3a3a3c"/>';
  s+='<rect x="80" y="430" width="300" height="40" rx="8" fill="#555"/><path d="M230 425 q-25 -30 0 -60 q25 30 0 60" fill="#4ea3ff"/>';
  s+='<rect x="90" y="190" width="280" height="230" rx="14" fill="#6e6e73"/><rect x="104" y="210" width="252" height="196" fill="#2f6fae" opacity=".8"/>';
  s+='<path d="M230 390 C 330 330 330 250 230 230 C 130 250 130 330 230 390" fill="none" stroke="#FFD60A" stroke-width="7" stroke-dasharray="14 10"/>';
  s+='<rect x="520" y="200" width="120" height="270" rx="16" fill="#3a3a3c"/>';for(var i=0;i<4;i++)s+='<rect x="540" y="'+(230+i*55)+'" width="80" height="16" rx="8" fill="#FF6A3D"/>';
  for(var k=-2;k<=2;k++)s+='<line x1="510" y1="'+(330+k*40)+'" x2="420" y2="'+(330+k*70)+'" stroke="#FFD60A" stroke-width="5" stroke-dasharray="12 10"/>';
  sv.innerHTML=s})()}catch(e){console.warn(e)}

try{
/* 4. 냄비 속 대류 */
(function(){var cv=$('#cvCv');if(!cv)return;
  var W=1100,H=780,c=hiDPI(cv,W,H),nx=72,ny=45,X0=100,Y0=150,CW=900/nx,CH=560/ny,F,mode='',run=false,rf=0,fl=0;
  function reset(m){F=new Fluid(nx,ny,{T0:20,buoy:.05,kappa:.06});F.seed(260);mode=m||'';
    var a=Math.round(nx*.38),b=Math.round(nx*.62);
    if(mode==='bot')F.heat=[[a,b,ny-2,ny-1,90,1.5],[1,nx-2,0,0,20,.03]];
    if(mode==='top')F.heat=[[a,b,0,1,90,1.5]];
    $$('#sc-conv [id^=cv]').forEach(function(){});
    $('#cvBot').className='btn'+(mode==='bot'?'':' ghost');$('#cvTop').className='btn'+(mode==='top'?'':' ghost');draw()}
  function draw(){c.clearRect(0,0,W,H);
    for(var j=0;j<ny;j++)for(var i=0;i<nx;i++){c.fillStyle=tColor(F.T[j*nx+i],20,70);c.fillRect(X0+i*CW,Y0+j*CH,CW+.6,CH+.6)}
    c.fillStyle='#8a5a2b';F.tr.forEach(function(q){c.fillRect(X0+q[0]*CW-3,Y0+q[1]*CH-3,6,6)});
    c.strokeStyle='#c7c7cc';c.lineWidth=14;c.beginPath();c.moveTo(X0-7,Y0-60);c.lineTo(X0-7,Y0+560+7);c.lineTo(X0+907,Y0+567);c.lineTo(X0+907,Y0-60);c.stroke();
    c.fillStyle='#c7c7cc';c.fillRect(X0-60,Y0-40,60,18);c.fillRect(X0+907,Y0-40,60,18);
    if(mode==='bot'){fl+=.2;for(var k=0;k<5;k++){var x=X0+330+k*60;c.fillStyle='#4ea3ff';c.beginPath();c.moveTo(x,Y0+620);c.quadraticCurveTo(x+18,Y0+600-6*Math.sin(fl+k),x,Y0+578-8*Math.sin(fl*1.3+k));c.quadraticCurveTo(x-18,Y0+600,x,Y0+620);c.fill()}}
    c.fillStyle='#48484a';c.fillRect(X0+250,Y0+622,400,22);
    if(mode==='top'){c.fillStyle='#FF6A3D';c.fillRect(X0+nx*.38*CW,Y0+4,(nx*.24)*CW,10);c.fillStyle='#a1a1a6';c.font='600 22px Pretendard Variable, system-ui';c.textAlign='center';c.fillText('물 위쪽에 넣은 전열기',X0+450,Y0-14)}
    $('#cvTt').textContent=F.mean(0,Math.floor(ny/4)).toFixed(0);$('#cvTb').textContent=F.mean(Math.floor(ny*3/4),ny-1).toFixed(0)}
  function loop(){if(!run)return;if(mode)for(var s=0;s<2;s++)F.step(.45);draw();rf=requestAnimationFrame(loop)}
  $('#cvBot').addEventListener('click',function(){reset('bot')});$('#cvTop').addEventListener('click',function(){reset('top')});$('#cvRe').addEventListener('click',function(){reset('')});
  reset('');
  reg('sc-conv',{enter:function(){if(!run){run=true;rf=requestAnimationFrame(loop)}},leave:function(){run=false;cancelAnimationFrame(rf)}});
})();
}catch(e){console.warn(e)}

try{
/* 4. 방 안 공기 · 냉난방기 위치 */
(function(){var cv=$('#rmCv');if(!cv)return;
  var W=1100,H=780,c=hiDPI(cv,W,H),nx=64,ny=40,X0=50,Y0=110,RW=1000,RH=640,CW=RW/nx,CH=RH/ny,PXM=RH/2.4,F,mode='',run=false,rf=0,t=0;
  function rowAt(h){return Math.max(0,Math.min(ny-1,Math.round(ny-1-h/2.4*ny)))}
  function reset(m){mode=m;var win=m[0]==='h',T0=win?12:30;F=new Fluid(nx,ny,{T0:T0,buoy:.05,kappa:.05});F.seed(220);t=0;
    var hot=win?45:10,top=m[1]==='t';F.heat=[[1,3,top?1:ny-6,top?5:ny-2,hot,1.2],[nx-2,nx-1,4,ny-5,win?5:33,.02]];
    $$('#sc-room [data-rm]').forEach(function(b){b.className='btn'+(b.dataset.rm===m?'':' ghost')})}
  function person(x){var y=Y0+RH,h=1.7*PXM,hd=h/7.5;c.fillStyle='#5e5ce6';c.beginPath();c.roundRect(x-hd*.75,y-h+hd*1.05,hd*1.5,h*.42,hd*.5);c.fill();
    c.fillRect(x-hd*.55,y-h*.5,hd*.45,h*.5);c.fillRect(x+hd*.1,y-h*.5,hd*.45,h*.5);c.fillStyle='#e0a66b';c.beginPath();c.arc(x,y-h+hd/2,hd/2,0,6.2832);c.fill()}
  function draw(){c.clearRect(0,0,W,H);if(!F){c.fillStyle='#a1a1a6';c.font='600 30px Pretendard Variable, system-ui';c.textAlign='center';c.fillText('오른쪽에서 하나 골라 보세요',W/2,H/2);return}
    var win=mode[0]==='h';
    for(var j=0;j<ny;j++)for(var i=0;i<nx;i++){c.fillStyle=tColor(F.T[j*nx+i],5,40);c.fillRect(X0+i*CW,Y0+j*CH,CW+.6,CH+.6)}
    c.fillStyle='rgba(255,255,255,.75)';F.tr.forEach(function(q){c.fillRect(X0+q[0]*CW-2,Y0+q[1]*CH-2,4,4)});
    person(X0+RW*.55);
    var top=mode[1]==='t',dy=top?Y0+16:Y0+RH-96;c.fillStyle=win?'#FF6A3D':'#64D2FF';c.fillRect(X0,dy,52,80);c.fillStyle='#000';c.font='700 20px Pretendard Variable, system-ui';c.textAlign='center';c.fillText(win?'난방':'냉방',X0+26,dy+46);
    c.fillStyle='#9fd6e0';c.fillRect(X0+RW-8,Y0+120,8,300);
    c.strokeStyle='#c7c7cc';c.lineWidth=8;c.strokeRect(X0-4,Y0-4,RW+8,RH+8);
    var th=F.mean(rowAt(1.6),rowAt(1.6)),tf=F.mean(rowAt(.1),rowAt(.1));
    $('#rmRead').innerHTML='머리 높이(1.6 m) <b>'+th.toFixed(1)+' ℃</b><br>발 높이(0.1 m) <b>'+tf.toFixed(1)+' ℃</b><br>차이 <b>'+Math.abs(th-tf).toFixed(1)+' ℃</b>';
    c.fillStyle='#a1a1a6';c.font='600 20px Pretendard Variable, system-ui';c.textAlign='right';c.fillText('창문',X0+RW-14,Y0+110)}
  function loop(){if(!run)return;if(F){for(var s=0;s<2;s++)F.step(.45)}draw();rf=requestAnimationFrame(loop)}
  $$('#sc-room [data-rm]').forEach(function(b){b.addEventListener('click',function(){reset(b.dataset.rm)})});
  draw();
  reg('sc-room',{enter:function(){if(!run){run=true;rf=requestAnimationFrame(loop)}},leave:function(){run=false;cancelAnimationFrame(rf)}});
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
/* 4. 몸으로 표현하기 */
(function(){var sv=$('#bdSvg');if(!sv)return;
  var mode='c',run=false,rf=0,t0=0;
  var TXT={c:'<div class="mid" style="color:#FF9F0A;font-weight:700">전도</div><div class="mid" style="margin-top:10px;line-height:1.6">한 줄로 서서 <b>자리는 그대로</b>.<br>난로 옆 친구부터 공을 빠르게 흔들고, 옆 친구 팔을 쳐서 흔들림을 차례로 전해요.</div>',
           v:'<div class="mid" style="color:#30D158;font-weight:700">대류</div><div class="mid" style="margin-top:10px;line-height:1.6">난로 옆에서 공을 빠르게 흔들던 친구가 <b>직접 걸어가요</b>. 멀리서 천천히 흔들던 친구는 난로 쪽으로 와요.</div>',
           r:'<div class="mid" style="color:#FFD60A;font-weight:700">복사</div><div class="mid" style="margin-top:10px;line-height:1.6">멀리 있는 친구가 공을 빠르게 흔드는 친구를 <b>보기만 하고</b> 바로 따라 흔들어요. 사이에 있는 친구는 그대로예요.</div>'};
  function kid(x,y,a,t,col){var dx=a*Math.sin(t*14);return '<circle cx="'+x+'" cy="'+(y-60)+'" r="26" fill="#e0a66b"/><rect x="'+(x-30)+'" y="'+(y-30)+'" width="60" height="90" rx="22" fill="'+(col||'#5e5ce6')+'"/><circle cx="'+(x+38+dx)+'" cy="'+(y)+'" r="16" fill="#FF9F0A"/>'}
  function draw(t){var s='<rect x="0" y="560" width="1100" height="60" fill="#3a3a3c"/><rect x="20" y="380" width="70" height="180" rx="10" fill="#3a3a3c"/>';
    for(var i=0;i<3;i++)s+='<rect x="32" y="'+(400+i*44)+'" width="46" height="14" rx="7" fill="#FF6A3D"/>';
    var y=470;
    if(mode==='c'){for(var i=0;i<8;i++){var x=170+i*115,front=t*1.6-i,a=front>0?Math.max(2,16*Math.exp(-i*.18)):2;s+=kid(x,y,a,t+i*.3)}}
    if(mode==='v'){for(var i=0;i<4;i++){var ph=(t*.12+i/4)%1,x=ph<.5?170+ph*2*800:970-(ph-.5)*2*800,yy=ph<.5?y-120:y+20,a=ph<.5?16-ph*20:3+(ph-.5)*26;s+=kid(x,yy,Math.max(2,a),t+i)}
      s+='<path d="M160 330 L980 330" stroke="#30D158" stroke-width="4" stroke-dasharray="12 10"/><path d="M980 490 L160 490" stroke="#30D158" stroke-width="4" stroke-dasharray="12 10"/>'}
    if(mode==='r'){s+=kid(170,y,16,t);for(var i=1;i<6;i++)s+=kid(170+i*130,y,2,t);s+=kid(980,y,t%4>.6?15:2,t,'#bf5af2');
      s+='<path d="M200 380 L950 380" stroke="#FFD60A" stroke-width="4" stroke-dasharray="12 10"/>'+TX(580,360,'보고 따라 해요','#FFD60A',26)}
    sv.innerHTML=s}
  function loop(tt){if(!run)return;draw((tt-t0)/1000);rf=requestAnimationFrame(loop)}
  function set(m){mode=m;t0=performance.now();$$('#sc-body [data-bd]').forEach(function(b){b.className='btn'+(b.dataset.bd===m?'':' ghost')});$('#bdTxt').innerHTML=TXT[m]}
  $$('#sc-body [data-bd]').forEach(function(b){b.addEventListener('click',function(){set(b.dataset.bd)})});
  set('c');draw(0);
  reg('sc-body',{enter:function(){if(!run){run=true;t0=performance.now();rf=requestAnimationFrame(loop)}},leave:function(){run=false;cancelAnimationFrame(rf)}});
})();
}catch(e){console.warn(e)}

try{(function(){var sv=$('#qmatchSvg');if(!sv)return;var s='';
  ['(가) 난로 가까이 있으면 따뜻하다.','(나) 뜨거운 국에 담근 숟가락의 손잡이가 따뜻해진다.','(다) 냄비의 아래쪽만 가열해도 물 전체가 뜨거워진다.'].forEach(function(l,i){s+='<rect x="0" y="'+(i*72)+'" width="1400" height="60" rx="12" fill="rgba(255,255,255,.07)"/>'+TX(30,i*72+42,l,'#f5f5f7',32,'start')});
  sv.innerHTML=s})()}catch(e){console.warn(e)}
