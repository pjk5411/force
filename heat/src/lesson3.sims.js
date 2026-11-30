/* ============================================================
   열 3차시 · 전도
   - 열화상 막대: 1차원 열전도 식 ∂T/∂t = α ∂²T/∂x² − β(T−20) (β: 공기로 빠져나가는 열)
     실제 값 α(m²/s) 구리 1.16e-4, 철 2.26e-5, 유리 4.8e-7 · 막대 지름 6 mm, 길이 30 cm
   - 같은 온도인데 다른 느낌: 맞닿은 면 온도 Tc = (e피부·33 + e물체·T)/(e피부 + e물체)
     e = √(kρc) (열침투율, W·s½/m²·K) 피부 약 1000
   ============================================================ */
/* e = √(열전도율 × 밀도 × 비열) · 값(k W/mK, ρ kg/m³, c J/kgK): 스티로폼(0.033,30,1300) 나무(소나무 0.12,500,1600)
   플라스틱(PVC 0.19,1380,900) 유리(1.0,2500,840) 대리석(2.8,2700,880) 철(80,7870,450) 알루미늄(237,2700,900) 구리(400,8960,385) · 피부 약 1000 */
var EFF={'스티로폼':36,'나무':310,'플라스틱':490,'유리':1450,'대리석':2580,'철':16800,'알루미늄':24000,'구리':37200};
var MATC={'스티로폼':'#e8e8ea','나무':'#b07a45','플라스틱':'#4f8fd6','유리':'#9fd6e0','대리석':'#cfcac2','철':'#8a8f96','알루미늄':'#c4c9cf','구리':'#c87533'};

function fireSVG(x,y,s){s=s||1;var o='';o+='<path d="M'+(x-90*s)+' '+y+' l'+(180*s)+' 0" stroke="#6b4a2b" stroke-width="'+(26*s)+'" stroke-linecap="round"/>';
  o+='<path d="M'+(x-80*s)+' '+(y-14*s)+' l'+(160*s)+' '+(28*s)+'" stroke="#5a3d22" stroke-width="'+(22*s)+'" stroke-linecap="round"/>';
  o+='<path d="M'+x+' '+(y-200*s)+' C'+(x+70*s)+' '+(y-120*s)+' '+(x+80*s)+' '+(y-40*s)+' '+x+' '+(y-14*s)+' C'+(x-80*s)+' '+(y-40*s)+' '+(x-60*s)+' '+(y-120*s)+' '+x+' '+(y-200*s)+'Z" fill="#FF6A3D"/>';
  o+='<path d="M'+x+' '+(y-130*s)+' C'+(x+40*s)+' '+(y-80*s)+' '+(x+40*s)+' '+(y-30*s)+' '+x+' '+(y-16*s)+' C'+(x-40*s)+' '+(y-30*s)+' '+(x-34*s)+' '+(y-80*s)+' '+x+' '+(y-130*s)+'Z" fill="#FFD60A"/>';return o}





try{
/* 3. 전도 입자 모형 */
(function(){var cv=$('#chCv');if(!cv)return;
  var W=1680,H=560,c=hiDPI(cv,W,H),NC=24,NR=4,sp=62,x0=110,y0=150,T=[],on=false,run=false,rf=0,t=0,EX=12,tr=false,trail=[];
  var P=[];for(var r=0;r<NR;r++)for(var j=0;j<NC;j++)P.push([j,r,Math.random()*6.3,Math.random()*6.3,8+Math.random()*5,9+Math.random()*5]);
  function reset(){T=[];for(var j=0;j<NC;j++)T.push(20);on=false;$('#chHeat').textContent='불 켜기';trail=[]}
  function amp(Tc){return 3*(1+EX*(Math.sqrt((Tc+273.15)/293.15)-1))}
  function draw(){c.clearRect(0,0,W,H);
    c.fillStyle='#2c2c2e';c.beginPath();c.roundRect(x0-50,y0-50,NC*sp+40,NR*sp+40,24);c.fill();
    P.forEach(function(p,i){var Tj=T[p[0]],A=amp(Tj),x=x0+p[0]*sp+A*Math.sin(p[4]*t+p[2]),y=y0+p[1]*sp+A*Math.cos(p[5]*t+p[3]);
      var isT=tr&&p[0]===12&&p[1]===1;if(isT){trail.push([x,y]);if(trail.length>90)trail.shift()}
      c.fillStyle=isT?'#FFD60A':'#c4c9cf';c.beginPath();c.arc(x,y,22,0,6.2832);c.fill();c.fillStyle='rgba(255,255,255,.35)';c.beginPath();c.arc(x-7,y-7,7,0,6.2832);c.fill()});
    if(tr&&trail.length>1){c.strokeStyle='#FFD60A';c.lineWidth=2;c.beginPath();trail.forEach(function(q,i){i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])});c.stroke()}
    /* 온도 띠 */
    for(var j=0;j<NC;j++){c.fillStyle=irColor((T[j]-20)/280);c.fillRect(x0-sp/2+j*sp,y0+NR*sp+10,sp,40)}
    c.fillStyle='#a1a1a6';c.font='600 22px Pretendard Variable, system-ui';c.textAlign='left';c.fillText('온도 (열화상 색)',x0-30,y0+NR*sp+80);
    c.textAlign='right';c.fillText('왼쪽 끝 '+Math.round(T[0])+' ℃   ·   오른쪽 끝 '+Math.round(T[NC-1])+' ℃',x0+NC*sp-40,y0+NR*sp+80);
    if(on){c.save();c.translate(x0-90,y0+NR*sp/2+60);c.scale(.55,.55);c.fillStyle='#FF6A3D';c.beginPath();c.moveTo(0,-200);c.bezierCurveTo(70,-120,80,-40,0,-14);c.bezierCurveTo(-80,-40,-60,-120,0,-200);c.fill();c.fillStyle='#FFD60A';c.beginPath();c.moveTo(0,-130);c.bezierCurveTo(40,-80,40,-30,0,-16);c.bezierCurveTo(-40,-30,-34,-80,0,-130);c.fill();c.restore()}}
  function loop(tt){var last=loop.l||tt,dt=Math.min(.05,(tt-last)/1000);loop.l=tt;if(!run)return;t+=dt;
    for(var s=0;s<8;s++){var h=dt/8,N=T.slice();for(var j=0;j<NC;j++){var L=j?T[j-1]:T[j],R=j<NC-1?T[j+1]:T[j];N[j]=T[j]+h*(9*(L-2*T[j]+R)-0.02*(T[j]-20))}
      if(on)N[0]+=h*(300-N[0])*3;T=N}
    draw();rf=requestAnimationFrame(loop)}
  $('#chHeat').addEventListener('click',function(){on=!on;this.textContent=on?'불 끄기':'불 켜기'});
  $('#chRe').addEventListener('click',reset);
  $('#chTrace').addEventListener('click',function(){tr=!tr;this.classList.toggle('on',tr);trail=[]});
  reset();draw();
  reg('sc-chain',{enter:function(){if(!run){run=true;loop.l=0;rf=requestAnimationFrame(loop)}},leave:function(){run=false;cancelAnimationFrame(rf)}});
})();
}catch(e){console.warn(e)}

try{
/* 3. 열화상 카메라 · 세 막대 */
(function(){var cv=$('#irCv');if(!cv)return;
  var W=1140,H=760,c=hiDPI(cv,W,H),N=60,dx=0.3/N,SPEED=30,TH=250,t=0,run=false,on=false,rf=0;
  var R=[{n:'구리',a:1.16e-4,b:.0029},{n:'철',a:2.26e-5,b:.0028},{n:'유리',a:4.8e-7,b:.0048}];
  function reset(){R.forEach(function(r){r.T=new Float64Array(N);r.T.fill(20)});t=0;on=false;draw()}
  function step(h){R.forEach(function(r){var T=r.T,M=new Float64Array(N),k=r.a*h/(dx*dx);
    for(var i=0;i<N;i++){var L=i?T[i-1]:T[i],Rr=i<N-1?T[i+1]:T[i];M[i]=T[i]+k*(L-2*T[i]+Rr)-h*r.b*(T[i]-20)}
    if(on)M[0]=TH;r.T=M})}
  function at(r,cm){var f=cm/30*(N-1),i=Math.floor(f),u=f-i;return r.T[i]*(1-u)+r.T[Math.min(N-1,i+1)]*u}
  function draw(){c.fillStyle='#000';c.fillRect(0,0,W,H);
    var X0=170,L=900;
    R.forEach(function(r,k){var y=140+k*200;
      for(var i=0;i<N;i++){c.fillStyle=irColor((r.T[i]-15)/(160-15));c.fillRect(X0+i*L/N,y,L/N+1,44)}
      c.fillStyle='#f5f5f7';c.font='700 34px Pretendard Variable, system-ui';c.textAlign='right';c.fillText(r.n,X0-30,y+34)});
    c.fillStyle=on?'#FF453A':'#3a3a3c';c.fillRect(X0-24,110,24,520);
    c.fillStyle='#a1a1a6';c.font='600 22px Pretendard Variable, system-ui';c.textAlign='center';c.fillText(on?'가열 장치 (켜짐)':'가열 장치',X0-12,670);
    for(var cm=0;cm<=30;cm+=10){var x=X0+cm/30*L;c.fillText(cm+' cm',x,720);c.fillRect(x-1,690,2,10)}
    /* 색 막대 */
    for(var j=0;j<200;j++){c.fillStyle=irColor(j/199);c.fillRect(X0+250+j*2,40,2,26)}
    c.textAlign='right';c.fillText('낮음',X0+240,62);c.textAlign='left';c.fillText('높음',X0+660,62);
    var m=Math.floor(t/60),s=Math.floor(t%60);$('#irClock').textContent=m+'분 '+s+'초';
    $('#irRead').innerHTML='끝에서 10 cm 온도<br>'+R.map(function(r){return r.n+' <b>'+at(r,10).toFixed(0)+' ℃</b>'}).join('<br>')}
  function loop(tt){var last=loop.l||tt,dt=Math.min(.05,(tt-last)/1000);loop.l=tt;if(!run)return;
    var sim=dt*SPEED,n=Math.ceil(sim/.08);for(var k=0;k<n;k++)step(sim/n);t+=sim;draw();if(t<600)rf=requestAnimationFrame(loop);else run=false}
  $('#irGo').addEventListener('click',function(){reset();on=true;run=true;loop.l=0;rf=requestAnimationFrame(loop)});
  $('#irRe').addEventListener('click',function(){run=false;cancelAnimationFrame(rf);reset()});
  reset();
  reg('sc-ir',{leave:function(){run=false;cancelAnimationFrame(rf)}});
})();
}catch(e){console.warn(e)}





try{(function(){var sv=$('#qrSvg');if(!sv)return;var s='<defs>';
  [['A',.45],['B',.85],['C',.12]].forEach(function(r){s+='<linearGradient id="gr'+r[0]+'" x1="0" x2="1">';for(var k=0;k<=10;k++){var x=k/10,f=Math.max(0,1-x/r[1]);s+='<stop offset="'+x+'" stop-color="'+irColor(f*f*.95+.03)+'"/>'}s+='</linearGradient>'});s+='</defs>';
  s+='<rect x="0" y="0" width="1000" height="240" rx="16" fill="#000"/>';
  [['A',.45],['B',.85],['C',.12]].forEach(function(r,i){var y=25+i*72;s+='<rect x="150" y="'+y+'" width="800" height="40" fill="url(#gr'+r[0]+')"/>'+TX(110,y+32,r[0],'#f5f5f7',36)});
  s+='<rect x="130" y="15" width="14" height="210" fill="#FF453A"/>';sv.innerHTML=s})()}catch(e){console.warn(e)}

try{
/* 3. 모닥불에서 열이 가는 길 셋 · 확대 모션 */
(function(){var cv=$('#fireCv');if(!cv)return;
  var W=1100,H=790,c=hiDPI(cv,W,H),mode='',t=0,run=false,rf=0,FX=470,GY=720;
  var rodT=[],NR=14;function rodReset(){rodT=[];for(var i=0;i<NR;i++)rodT.push(20)}rodReset();
  var Fl=new Fluid(36,30,{T0:20,buoy:.05,kappa:.05});Fl.heat=[[13,22,28,29,95,1.2],[1,34,0,0,40,.04]];Fl.seed(150);
  function person(x){var h=1.7*300/1.7,hd=h/7.5;c.fillStyle='#5e5ce6';rr(c,x-hd*.75,GY-h*.62,hd*1.5,h*.36,hd*.5,'#5e5ce6');rr(c,x-hd*.2,GY-h*.3,hd*2.4,hd*.7,hd*.3,'#3a3aa0');rr(c,x+hd*1.8,GY-h*.3,hd*.6,h*.3,hd*.3,'#3a3aa0');dot(c,x,GY-h*.62-hd*.55,hd*.55,'#e0a66b');rr(c,x-hd*1.6,GY-h*.26,hd*1.4,h*.26,6,'#6b4a2b')}
  function scene(){c.clearRect(0,0,W,H);var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0b0f1a');g.addColorStop(1,'#1c1c22');c.fillStyle=g;c.fillRect(0,0,W,H);
    c.fillStyle='#2c2c2e';c.fillRect(0,GY,W,H-GY);
    /* 삼발이와 주전자 */
    c.strokeStyle='#6e6e73';c.lineWidth=8;c.beginPath();c.moveTo(380,GY);c.lineTo(420,470);c.moveTo(560,GY);c.lineTo(520,470);c.stroke();
    c.fillStyle='#8a8f96';c.beginPath();c.moveTo(395,470);c.lineTo(545,470);c.quadraticCurveTo(565,370,470,350);c.quadraticCurveTo(375,370,395,470);c.fill();
    c.strokeStyle='#8a8f96';c.lineWidth=14;c.beginPath();c.moveTo(540,405);c.lineTo(600,365);c.stroke();c.lineWidth=8;c.beginPath();c.arc(470,345,45,Math.PI*1.1,Math.PI*1.9);c.stroke();
    steam(c,600,350,t,2,'rgba(255,255,255,.3)');
    /* 장작 · 불 */
    rr(c,FX-110,GY-30,220,30,15,'#5a3d22');flame(c,FX-30,GY-20,.55,t,1);flame(c,FX+30,GY-20,.5,t,2);flame(c,FX,GY-25,.7,t,0);
    /* 쇠막대 · 손 */
    c.strokeStyle='#9aa0a6';c.lineWidth=14;c.lineCap='round';c.beginPath();c.moveTo(FX+40,GY-40);c.lineTo(900,560);c.stroke();
    rr(c,880,535,70,46,20,'#e0a66b');rr(c,940,520,120,70,20,'#5e5ce6');
    person(150);
    if(mode==='ray'){for(var k=-2;k<=2;k++)emWave(c,FX-60,GY-90+k*22,230,GY-190+k*30,t,'#FFD60A',8,36,.9);label(c,'복사',330,GY-250,'#FFD60A',34)}
    if(mode==='rod'||mode==='pot'){var ox=mode==='rod'?760:470,oy=mode==='rod'?620:420,zx=820,zy=230,R=200;
      c.strokeStyle='rgba(255,255,255,.3)';c.lineWidth=3;c.beginPath();c.moveTo(ox,oy);c.lineTo(zx-R*.7,zy+R*.7);c.moveTo(ox,oy);c.lineTo(zx+R*.3,zy+R*.95);c.stroke();
      c.save();c.beginPath();c.arc(zx,zy,R,0,6.2832);c.clip();c.fillStyle='#101014';c.fillRect(zx-R,zy-R,2*R,2*R);
      if(mode==='rod'){for(var r=0;r<4;r++)for(var i=0;i<NR;i++){var T=rodT[i],A=2+10*(T-20)/280,x=zx-R+20+i*27+A*Math.sin(t*14+i*1.7+r),y=zy-60+r*40+A*Math.cos(t*12+i+r*2);dot(c,x,y,11,tCol2(T,20,300))}
        label(c,'불 쪽',zx-R+60,zy+110,'#FF9F0A',22);label(c,'손잡이 쪽',zx+R-80,zy+110,'#a1a1a6',22)}
      else{var CW=2*R/36,CH=2*R/30;for(var j=0;j<30;j++)for(var i2=0;i2<36;i2++){c.fillStyle=tColor(Fl.T[j*36+i2],20,95);c.globalAlpha=.35;c.fillRect(zx-R+i2*CW,zy-R+j*CH,CW+.5,CH+.5)}c.globalAlpha=1;
        Fl.tr.forEach(function(q){dot(c,zx-R+q[0]*CW,zy-R+q[1]*CH,5,tCol2(Fl.samp(Fl.T,q[0],q[1]),20,70))})}
      c.restore();c.strokeStyle='#d2d2d7';c.lineWidth=6;c.beginPath();c.arc(zx,zy,R,0,6.2832);c.stroke();label(c,mode==='rod'?'쇠막대 속 (확대)':'주전자 속 물 (확대)',zx,zy+R+36,'#f5f5f7',26)}}
  function loop(ts){var last=loop.l||ts,dt=Math.min(.05,(ts-last)/1000);loop.l=ts;if(!run)return;t+=dt;
    if(mode==='rod')for(var k=0;k<6;k++){var h=dt/6,N=rodT.slice();for(var i=0;i<NR;i++){var L=i?rodT[i-1]:300,R2=i<NR-1?rodT[i+1]:rodT[i];N[i]=rodT[i]+h*(3*(L-2*rodT[i]+R2)-.03*(rodT[i]-20))}rodT=N}
    if(mode==='pot')Fl.step(.35);
    scene();rf=requestAnimationFrame(loop)}
  $$('#sc-fire [data-f3]').forEach(function(b){b.addEventListener('click',function(){mode=b.dataset.f3;$$('#sc-fire [data-f3]').forEach(function(x){x.classList.toggle('sel',x===b)});if(mode==='rod')rodReset()})});
  reg('sc-fire',{enter:function(){run=true;loop.l=0;rf=requestAnimationFrame(loop)},leave:function(){run=false;cancelAnimationFrame(rf)}});
  scene();
})();
}catch(e){console.warn(e)}

try{
/* 3. 같은 온도인데 다른 느낌 · 한 개씩 골라 표에 쌓기 */
(function(){var cv=$('#feelCv');if(!cv)return;
  var W=860,H=700,c=hiDPI(cv,W,H),sel='',TS=33,TO=15,ES=1000,t=0,run=false,rf=0,done={},shown=33;
  var pk=$('#feelPick');Object.keys(EFF).forEach(function(m){var b=document.createElement('button');b.className='btn ghost';b.textContent=m;b.dataset.m=m;pk.appendChild(b);
    b.addEventListener('click',function(){sel=m;t=0;shown=33;$$('#feelPick .btn').forEach(function(x){x.classList.toggle('sel',x===b)});
      if(!done[m]){done[m]=1;var e=EFF[m],Tc=(ES*TS+e*TO)/(ES+e),q=ES*e/(ES+e),row=document.createElement('tr');row.innerHTML='<td>'+m+'</td><td><b style="color:'+(Tc<22?'#64D2FF':'#FFB36B')+'">'+Tc.toFixed(1)+' ℃</b></td><td><div class="vbar" style="margin:0"><b style="background:#FFD60A;width:'+Math.max(3,Math.min(100,q/1000*100))+'%"></b></div></td>';row.dataset.tc=Tc;
        var tb=$('#feelTb tbody');tb.appendChild(row);[].slice.call(tb.children).sort(function(a,b){return b.dataset.tc-a.dataset.tc}).forEach(function(r){tb.appendChild(r)})}})});
  function draw(){c.clearRect(0,0,W,H);if(!sel){label(c,'위에서 물체를 하나 눌러 보세요',W/2,H/2,'#a1a1a6',30);return}
    var e=EFF[sel],Tc=(ES*TS+e*TO)/(ES+e),q=ES*e/(ES+e);shown+=(Tc-shown)*.06;
    /* 물체 */rr(c,80,420,560,170,20,MATC[sel]);label(c,sel,360,525,'rgba(0,0,0,.55)',46);
    /* 손 (손바닥을 아래로 대고 있는 모습) */
    c.fillStyle='#e0a66b';rr(c,190,300,300,120,46,'#e0a66b');for(var i=0;i<4;i++)rr(c,450+i*0,0,0,0,0);rr(c,470,330,110,60,30,'#e0a66b');rr(c,60,250,170,110,30,'#5e5ce6');
    /* 빠져나가는 열 (노란 점) */
    var n=Math.round(4+40*Math.min(1,q/1000));for(var k=0;k<n;k++){var ph=((t*1.2+k/n)%1),x=210+(k*53)%260;c.globalAlpha=1-ph;dot(c,x,410+ph*80,5,'#FFD60A')}c.globalAlpha=1;
    /* 온도계 */thermoC(c,740,140,380,(shown-10)/25,'#FF453A');for(var T=10;T<=35;T+=5){var y=140+380-(380-8)*(T-10)/25;c.fillStyle='#8e8e93';c.fillRect(752,y,14,2);label(c,T+'',790,y+8,'#a1a1a6',20,'left')}
    label(c,'손이 느끼는 온도',740,100,'#a1a1a6',24);label(c,shown.toFixed(1)+' ℃',740,70,Tc<22?'#64D2FF':'#FFB36B',40);
    label(c,'손 33 ℃',200,240,'#e0a66b',24);label(c,'물체 15 ℃',360,640,'#a1a1a6',24)}
  function loop(ts){var last=loop.l||ts,dt=Math.min(.05,(ts-last)/1000);loop.l=ts;if(!run)return;t+=dt;draw();rf=requestAnimationFrame(loop)}
  reg('sc-feel',{enter:function(){run=true;loop.l=0;rf=requestAnimationFrame(loop)},leave:function(){run=false;cancelAnimationFrame(rf)}});draw();
})();
}catch(e){console.warn(e)}

try{
/* 3. 생활 속 전도 · 물체 속 입자를 확대해 열이 전도되는 모습 */
(function(){var p=$('#useCPick');if(!p)return;
  /* segs: [이름, 칸 수, 전달 빠르기(금속 1), 색] · 왼쪽 끝이 뜨거운 쪽 */
  var D=[{k:'pan',btn:'프라이팬',hot:'불',segs:[['팬 바닥(금속)',14,1,'#8a8f96'],['손잡이(플라스틱)',8,.03,'#3a3a3c']],txt:'금속 바닥은 열이 빨리 퍼지고, 플라스틱 손잡이는 거의 데워지지 않아요.'},
    {k:'ladle',btn:'국에 담근 금속 국자',hot:'뜨거운 국',segs:[['국자 몸통(금속)',12,1,'#8a8f96'],['손잡이(금속)',10,1,'#8a8f96']],txt:'모두 금속이라 손잡이 끝까지 열이 전도돼요.'},
    {k:'potato',btn:'감자와 쇠젓가락',hot:'끓는 물',segs:[['쇠젓가락',22,1,'#8a8f96']],seg2:[['감자 속',22,.04,'#c9a45c']],txt:'위: 쇠젓가락을 따라 열이 빨리 들어가요. 아래: 감자만 있으면 아주 느려요.'},
    {k:'trivet',btn:'냄비 받침',hot:'뜨거운 냄비',segs:[['나무 받침',10,.04,'#8a6440'],['식탁',12,.04,'#555']],txt:'나무는 열을 잘 전도하지 않아 식탁까지 열이 거의 가지 않아요.'},
    {k:'mat',btn:'전기장판',hot:'전기장판',segs:[['몸에 닿은 피부',10,.12,'#e0a66b'],['몸 속',12,.12,'#c98d5a']],txt:'장판에 닿은 피부부터 차례로 따뜻해져요.'},
    {k:'ice',btn:'아이스크림 숟가락',hot:'손',segs:[['알루미늄 숟가락',18,1,'#c4c9cf'],['아이스크림',6,.05,'#d98fb0']],txt:'손의 열이 숟가락 끝까지 빨리 가서 아이스크림이 살짝 녹아요.'}];
  var P=$('#useCPanels'),W=1080,H=760,cv=document.createElement('canvas');cv.className='pbx';cv.style.position='absolute';cv.style.left='0';cv.style.top='0';P.appendChild(cv);
  var c=hiDPI(cv,W,H),cur=null,T=[],T2=[],t=0,run=false,rf=0;
  function cols(segs){var a=[];segs.forEach(function(sg){for(var i=0;i<sg[1];i++)a.push(sg)});return a}
  D.forEach(function(d){var b=document.createElement('button');b.className='pick';b.textContent=d.btn;p.appendChild(b);
    b.addEventListener('click',function(){$$('#useCPick .pick').forEach(function(x){x.classList.toggle('sel',x===b)});var h=P.querySelector('.pickhint');if(h)h.style.display='none';cur=d;t=0;T=cols(d.segs).map(function(){return 0});T2=d.seg2?cols(d.seg2).map(function(){return 0}):[]})});
  function stepT(A,cs,dt){for(var k=0;k<8;k++){var h=dt/8,N=A.slice();for(var i=0;i<A.length;i++){var L=i?A[i-1]:100,R=i<A.length-1?A[i+1]:A[i],gl=i?Math.min(cs[i][2],cs[i-1][2]):cs[i][2],gr=i<A.length-1?Math.min(cs[i][2],cs[i+1][2]):0;N[i]=A[i]+h*6*(gl*(L-A[i])+gr*(R-A[i]))}for(var j=0;j<A.length;j++)A[j]=N[j]}}
  function band(A,cs,y,lab){var x0=150,sp=(W-220)/A.length;label(c,lab,x0-20,y+60,'#FF9F0A',24,'right');rr(c,40,y-6,100,150,14,'#c0392b');label(c,'뜨거움',90,y+76,'#fff',20);
    var x=x0;cs.forEach(function(sg,i){if(i===0||cs[i-1]!==sg){var n=sg[1];rr(c,x-sp/2+2,y-10,n*sp-4,160,14,sg[3]);c.globalAlpha=1;label(c,sg[0],x+n*sp/2-sp/2,y+182,'#d1d1d6',22);x+=n*sp}});
    for(var r=0;r<3;r++)for(var i=0;i<A.length;i++){var Tn=A[i],a=1.5+7*Tn/100,px=x0+i*sp+a*Math.sin(t*14+i*1.3+r*2),py=y+25+r*45+a*Math.cos(t*12+i+r);dot(c,px,py,Math.min(13,sp*.38),tCol2(Tn,0,100))}}
  function draw(){c.clearRect(0,0,W,H);if(!cur)return;label(c,cur.btn,60,70,'#f5f5f7',40,'left');label(c,'물체 속 입자 (확대) · 색: 온도, 흔들림: 입자 운동',60,115,'#a1a1a6',24,'left');
    band(T,cols(cur.segs),200,cur.hot);if(cur.seg2)band(T2,cols(cur.seg2),460,cur.hot);
    label(c,cur.txt,W/2,H-40,'#f5f5f7',27)}
  function loop(ts){var last=loop.l||ts,dt=Math.min(.05,(ts-last)/1000);loop.l=ts;if(!run)return;t+=dt;if(cur){stepT(T,cols(cur.segs),dt);if(cur.seg2)stepT(T2,cols(cur.seg2),dt)}draw();rf=requestAnimationFrame(loop)}
  reg('sc-use',{enter:function(){run=true;loop.l=0;rf=requestAnimationFrame(loop)},leave:function(){run=false;cancelAnimationFrame(rf)}});
})();
}catch(e){console.warn(e)}

/* ---------- 표지: 밤의 모닥불 (불꽃·불티·연기) · 열의 이동 방식은 보여 주지 않음 ---------- */
COVER=function(c,W,H,t){var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#04050a');g.addColorStop(1,'#1a0f0a');c.fillStyle=g;c.fillRect(0,0,W,H);
  var gl=c.createRadialGradient(1440,620,20,1440,620,520);gl.addColorStop(0,'rgba(255,140,40,'+(.35+.08*Math.sin(t*7))+')');gl.addColorStop(1,'rgba(255,140,40,0)');c.fillStyle=gl;c.fillRect(800,100,1120,900);
  c.fillStyle='#1a120c';c.fillRect(800,740,1120,40);
  for(var k=0;k<7;k++){var a=k/7*6.2832;c.save();c.translate(1440+Math.cos(a)*170,735);rr(c,-40,-26,80,30,12,'#5f6064');c.restore()}
  rr(c,1290,700,300,34,16,'#5a3d22');c.save();c.translate(1440,712);c.rotate(.25);rr(c,-150,-14,300,30,15,'#6b4a2b');c.restore();
  flame(c,1380,705,1.1,t,1);flame(c,1500,705,1,t,2);flame(c,1440,700,1.45,t,0);
  for(var i=0;i<40;i++){var ph=(t*.35+i/40)%1,x=1440+(Math.sin(i*7.1)*120)*ph+20*Math.sin(t*2+i),y=640-ph*560;c.globalAlpha=1-ph;dot(c,x,y,2+3*(1-ph),i%3?'#FFB347':'#FFD60A')}c.globalAlpha=1;
  sparkles(c,W,H*.6,t,40,'#c8d8ff',9)};
END=[
 function(c,w,h,t){var n=12,f=(t%5)/5;for(var r=0;r<3;r++)for(var i=0;i<n;i++){var T=Math.max(0,1-(i/n)/Math.max(.05,f*1.4)),a=1+7*T;dot(c,40+i*36+a*Math.sin(t*14+i+r),90+r*55+a*Math.cos(t*12+i*2+r),12,tCol2(T,0,1))}flame(c,20,280,.3,t)},
 function(c,w,h,t){var f=(t%7)/7;[['구리',1],['철',.45],['유리',.05]].forEach(function(r,i){var y=60+i*80;for(var x=0;x<320;x+=8){var T=Math.max(0,1-x/320/Math.max(.02,f*r[1]*1.6));c.fillStyle=irColor(.05+.9*T);c.fillRect(110+x,y,8,34)}label(c,r[0],95,y+27,'#f5f5f7',24,'right')});c.fillStyle='#FF453A';c.fillRect(104,50,6,210)},
 function(c,w,h,t){rr(c,40,120,240,70,30,'#6e6e73');rr(c,280,135,160,40,20,'#2c2c2e');flame(c,150,250,.35,t);var n=8;for(var i=0;i<n;i++){var ph=(t*.8+i/n)%1;c.globalAlpha=1-ph;dot(c,120+ph*160,155,6,'#FFD60A')}c.globalAlpha=1;label(c,'플라스틱 손잡이: 열이 잘 안 와요',w/2,60,'#d1d1d6',22)}];
