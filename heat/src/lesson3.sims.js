/* ============================================================
   열 3차시 · 전도
   - 열화상 막대: 1차원 열전도 식 ∂T/∂t = α ∂²T/∂x² − β(T−20) (β: 공기로 빠져나가는 열)
     실제 값 α(m²/s) 구리 1.16e-4, 철 2.26e-5, 유리 4.8e-7 · 막대 지름 6 mm, 길이 30 cm
   - 같은 온도인데 다른 느낌: 맞닿은 면 온도 Tc = (e피부·33 + e물체·T)/(e피부 + e물체)
     e = √(kρc) (열침투율, W·s½/m²·K) 피부 약 1000
   ============================================================ */
var EFF={'스티로폼':40,'나무':400,'플라스틱':600,'유리':1500,'대리석':2300,'철':15000,'알루미늄':24000,'구리':37000};
var MATC={'스티로폼':'#e8e8ea','나무':'#b07a45','플라스틱':'#4f8fd6','유리':'#9fd6e0','대리석':'#cfcac2','철':'#8a8f96','알루미늄':'#c4c9cf','구리':'#c87533'};

function fireSVG(x,y,s){s=s||1;var o='';o+='<path d="M'+(x-90*s)+' '+y+' l'+(180*s)+' 0" stroke="#6b4a2b" stroke-width="'+(26*s)+'" stroke-linecap="round"/>';
  o+='<path d="M'+(x-80*s)+' '+(y-14*s)+' l'+(160*s)+' '+(28*s)+'" stroke="#5a3d22" stroke-width="'+(22*s)+'" stroke-linecap="round"/>';
  o+='<path d="M'+x+' '+(y-200*s)+' C'+(x+70*s)+' '+(y-120*s)+' '+(x+80*s)+' '+(y-40*s)+' '+x+' '+(y-14*s)+' C'+(x-80*s)+' '+(y-40*s)+' '+(x-60*s)+' '+(y-120*s)+' '+x+' '+(y-200*s)+'Z" fill="#FF6A3D"/>';
  o+='<path d="M'+x+' '+(y-130*s)+' C'+(x+40*s)+' '+(y-80*s)+' '+(x+40*s)+' '+(y-30*s)+' '+x+' '+(y-16*s)+' C'+(x-40*s)+' '+(y-30*s)+' '+(x-34*s)+' '+(y-80*s)+' '+x+' '+(y-130*s)+'Z" fill="#FFD60A"/>';return o}

try{(function(){var sv=$('#coverSvg');if(!sv)return;
  var s='<rect x="0" y="470" width="740" height="50" rx="10" fill="#3a3a3c"/>'+fireSVG(250,470,1.1);
  s+='<line x1="260" y1="420" x2="690" y2="150" stroke="#8a8f96" stroke-width="14" stroke-linecap="round"/><rect x="600" y="170" width="110" height="40" rx="18" transform="rotate(-32 655 190)" fill="#e0a66b"/>';
  for(var i=0;i<6;i++){var f=i/5;s+='<circle cx="'+(300+f*330)+'" cy="'+(395-f*207)+'" r="9" fill="'+irColor(1-f*.8)+'"/>'}
  s+=TX(560,90,'손잡이까지 뜨거워!','#FFD60A',32);sv.innerHTML=s})()}catch(e){console.warn(e)}

try{(function(){var sv=$('#fireSvg');if(!sv)return;
  var s='<rect x="0" y="700" width="1100" height="80" fill="#2c2c2e"/>'+fireSVG(470,700,1.3);
  /* ① 쇠막대 */s+='<line x1="500" y1="650" x2="860" y2="420" stroke="#8a8f96" stroke-width="14" stroke-linecap="round"/><circle cx="880" cy="410" r="26" fill="#e0a66b"/>'+TX(930,380,'①','#FF9F0A',44);
  /* ② 주전자 */s+='<line x1="380" y1="520" x2="380" y2="420" stroke="#555" stroke-width="8"/><line x1="560" y1="520" x2="560" y2="420" stroke="#555" stroke-width="8"/><line x1="360" y1="420" x2="580" y2="420" stroke="#555" stroke-width="8"/>';
  s+='<path d="M400 420 L540 420 L560 300 Q470 250 380 300 Z" fill="#6e6e73"/><path d="M555 330 L620 290" stroke="#6e6e73" stroke-width="18" stroke-linecap="round"/><path d="M420 300 Q470 200 520 300" fill="none" stroke="#8e8e93" stroke-width="10"/>'+TX(470,230,'②','#30D158',44);
  /* ③ 사람 (앉은 자세, 약 7.5등신 비율로 단순하게) */
  s+='<g fill="#5e5ce6"><circle cx="150" cy="430" r="34" fill="#e0a66b"/><rect x="118" y="470" width="64" height="120" rx="24"/><rect x="150" y="580" width="110" height="34" rx="16"/><rect x="230" y="580" width="32" height="110" rx="14"/><rect x="170" y="490" width="90" height="26" rx="12" fill="#e0a66b"/></g>';
  s+='<rect x="100" y="590" width="80" height="110" rx="8" fill="#6b4a2b"/>'+TX(150,370,'③','#FFD60A',44);
  [0,1,2].forEach(function(i){s+='<path d="M'+(370-i*10)+' '+(520+i*40)+' q-30 -12 -60 0" stroke="#FFD60A" stroke-width="4" fill="none" stroke-dasharray="6 6"/>'});
  sv.innerHTML=s})()}catch(e){console.warn(e)}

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

try{
/* 3. 같은 온도인데 다른 느낌 · 맞닿은 면 온도 */
(function(){var cv=$('#feelCv');if(!cv)return;
  var W=1080,H=660,c=hiDPI(cv,W,H),sel=['나무','철'],slot=0,TS=33,TO=15,ES=1000;
  var pk=$('#feelPick');Object.keys(EFF).forEach(function(m){var b=document.createElement('button');b.className='btn ghost';b.textContent=m;b.dataset.m=m;pk.appendChild(b);
    b.addEventListener('click',function(){sel[slot]=m;slot=1-slot;paint()})});
  function paint(){$$('#feelPick .btn').forEach(function(b){b.classList.toggle('sel',sel.indexOf(b.dataset.m)>=0)});draw()}
  function hand(x,y){c.fillStyle='#e0a66b';c.beginPath();c.roundRect(x-70,y-170,140,150,40);c.fill();
    for(var i=0;i<4;i++){c.beginPath();c.roundRect(x-66+i*34,y-40,28,60,14);c.fill()}c.fillStyle='#5e5ce6';c.fillRect(x-60,y-230,120,70)}
  function draw(){c.clearRect(0,0,W,H);
    sel.forEach(function(m,k){var x=270+k*540,e=EFF[m],Tc=(ES*TS+e*TO)/(ES+e),q=ES*e/(ES+e);
      hand(x,320);
      c.fillStyle=MATC[m];c.beginPath();c.roundRect(x-180,350,360,160,18);c.fill();
      c.fillStyle='#000';c.globalAlpha=.55;c.font='700 40px Pretendard Variable, system-ui';c.textAlign='center';c.fillText(m,x,445);c.globalAlpha=1;
      var w=Math.max(4,Math.min(60,q/1000*40));c.strokeStyle='#FFD60A';c.lineWidth=w;c.beginPath();c.moveTo(x+110,230);c.lineTo(x+110,330);c.stroke();
      c.fillStyle='#FFD60A';c.beginPath();c.moveTo(x+110-w/2-14,326);c.lineTo(x+110+w/2+14,326);c.lineTo(x+110,356);c.fill();
      c.fillStyle='#a1a1a6';c.font='600 24px Pretendard Variable, system-ui';c.fillText('물체 온도 '+TO+' ℃',x,550);
      c.fillStyle=Tc<22?'#64D2FF':'#FFB36B';c.font='700 34px Pretendard Variable, system-ui';c.fillText('손이 느끼는 온도 '+Tc.toFixed(1)+' ℃',x,600);
      c.fillStyle='#a1a1a6';c.font='600 22px Pretendard Variable, system-ui';c.fillText('열',x+150,280)});
    c.fillStyle='#a1a1a6';c.font='600 22px Pretendard Variable, system-ui';c.textAlign='center';c.fillText('손 온도 33 ℃ · 노란 화살표 굵기 = 손에서 빠져나가는 열의 빠르기',W/2,40)}
  paint();
})();
}catch(e){console.warn(e)}

try{
/* 3. 생활 속 전도 (고르기) */
(function(){var p=$('#useCPick');if(!p)return;
  makePicks(p,$('#useCPanels'),[
    {k:'pan',btn:'프라이팬',how:'전도',path:[['불','#c0392b'],['팬 바닥|(금속)','#6e7378'],['음식','#a0522d']],lines:['금속 바닥은 열을 잘 전도해 음식을 빨리 익혀요.','손잡이는 플라스틱이나 나무로 만들어','손으로 열이 잘 오지 않게 해요.']},
    {k:'ladle',btn:'국에 담근 금속 국자',how:'전도',path:[['뜨거운 국','#c0392b'],['국자 몸통','#6e7378'],['손잡이','#6e7378']],lines:['국에 닿은 부분의 입자 운동이','이웃 입자에 차례로 전달되어','손잡이까지 뜨거워져요.']},
    {k:'potato',btn:'감자와 쇠젓가락',how:'전도',path:[['끓는 물','#c0392b'],['쇠젓가락','#6e7378'],['감자 속','#c9a45c']],lines:['감자는 열을 잘 전도하지 않아 속이 늦게 익어요.','쇠젓가락이 열을 감자 속까지 빠르게 날라요.']},
    {k:'trivet',btn:'냄비 받침',how:'전도',path:[['뜨거운 냄비','#c0392b'],['나무 받침','#8a6440'],['식탁','#555']],arrows:['','조금만'],lines:['나무는 열을 잘 전도하지 않아서','식탁으로 가는 열을 줄여 줘요.']},
    {k:'mat',btn:'전기장판',how:'전도',path:[['전기장판','#c0392b'],['몸','#e0a66b']],lines:['장판에 닿은 몸으로 열이 전도돼요.','닿아 있지 않은 공기는 잘 데워지지 않아요.']},
    {k:'ice',btn:'아이스크림 숟가락',how:'전도',path:[['손','#e0a66b'],['알루미늄|숟가락','#6e7378'],['아이스크림','#d98fb0']],lines:['알루미늄은 열을 잘 전도해서','손의 열이 숟가락 끝으로 빨리 가요.','딱딱한 아이스크림이 살짝 녹아 잘 떠져요.']}]);
})();
}catch(e){console.warn(e)}

try{(function(){var sv=$('#qrSvg');if(!sv)return;var s='<defs>';
  [['A',.45],['B',.85],['C',.12]].forEach(function(r){s+='<linearGradient id="gr'+r[0]+'" x1="0" x2="1">';for(var k=0;k<=10;k++){var x=k/10,f=Math.max(0,1-x/r[1]);s+='<stop offset="'+x+'" stop-color="'+irColor(f*f*.95+.03)+'"/>'}s+='</linearGradient>'});s+='</defs>';
  s+='<rect x="0" y="0" width="1000" height="240" rx="16" fill="#000"/>';
  [['A',.45],['B',.85],['C',.12]].forEach(function(r,i){var y=25+i*72;s+='<rect x="150" y="'+y+'" width="800" height="40" fill="url(#gr'+r[0]+')"/>'+TX(110,y+32,r[0],'#f5f5f7',36)});
  s+='<rect x="130" y="15" width="14" height="210" fill="#FF453A"/>';sv.innerHTML=s})()}catch(e){console.warn(e)}
