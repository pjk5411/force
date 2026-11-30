/* ============================================================
   열 6차시 · 비열 (실제 비열 J/(kg·K): 물 4186, 바닷물 3990, 식용유 1970, 모래 830, 철 450)
   - 모래와 바닷물: C dT/dt = 햇볕 − G(T − 공기 온도), 같은 질량 1 kg
   - 물과 식용유: C = m·c + 비커(45 J/K), 가열 장치가 각 비커에 158 W, 공기로 0.8 W/K
   ============================================================ */
try{(function(){var sv=$('#coverSvg');if(!sv)return;
  var s='<circle cx="620" cy="90" r="56" fill="#FFD60A"/><rect x="0" y="300" width="740" height="220" fill="#E3B04B"/><path d="M380 300 L740 300 L740 520 L300 520 Z" fill="#2f6fae"/>';
  s+=TX(170,420,'모래 뜨거워!','#7a3d00',34)+TX(560,430,'바닷물 시원해!','#e6f3ff',32);
  sv.innerHTML=s})()}catch(e){console.warn(e)}

try{
/* 6. 모래와 바닷물의 하루 */
(function(){var cv=$('#bcCv');if(!cv)return;
  var W=1100,H=780,c=hiDPI(cv,W,H),Cs=830,Cw=3990,G=.1,SM=2.0,run=false,rf=0,t=6,hist=[],Ts=24,Tw=24;
  function air(h){return 22+5*Math.sin((h-9)/24*2*Math.PI)}
  function sun(h){return (h%24)>6&&(h%24)<18?SM*Math.sin(Math.PI*((h%24)-6)/12):0}
  function step(dh){var dt=dh*3600,n=20;for(var k=0;k<n;k++){var h=t+dh*k/n,S=sun(h),A=air(h);Ts+=dt/n*(S-G*(Ts-A))/Cs;Tw+=dt/n*(S-G*(Tw-A))/Cw}t+=dh;hist.push([t,Ts,Tw])}
  function X(h){return 80+(h-6)/24*(W-120)}function Y(T){return H-60-(T-15)/35*300}
  function draw(){c.clearRect(0,0,W,H);var h=t%24,day=h>6&&h<18;
    c.fillStyle=day?'#5aa9e6':'#0b1630';c.fillRect(0,0,W,300);
    if(day){var a=Math.PI*(h-6)/12;c.fillStyle='#FFD60A';c.beginPath();c.arc(550-420*Math.cos(a),260-200*Math.sin(a),34,0,6.2832);c.fill()}
    c.fillStyle='#E3B04B';c.fillRect(0,230,560,70);c.fillStyle='#2f6fae';c.fillRect(560,230,540,70);
    c.font='700 30px Pretendard Variable, system-ui';c.textAlign='center';c.fillStyle='#3a2000';c.fillText('모래 '+Ts.toFixed(1)+' ℃',280,275);c.fillStyle='#fff';c.fillText('바닷물 '+Tw.toFixed(1)+' ℃',830,275);
    c.strokeStyle='#48484a';c.lineWidth=1;c.fillStyle='#a1a1a6';c.font='600 20px Pretendard Variable, system-ui';
    for(var T=15;T<=50;T+=5){c.beginPath();c.moveTo(80,Y(T));c.lineTo(W-40,Y(T));c.stroke();c.textAlign='right';c.fillText(T,70,Y(T)+7)}
    for(var hh=6;hh<=30;hh+=6){c.textAlign='center';c.fillText((hh%24)+'시',X(hh),H-28)}
    [[1,'#E3B04B'],[2,'#64D2FF']].forEach(function(q){c.strokeStyle=q[1];c.lineWidth=5;c.beginPath();hist.forEach(function(p,i){i?c.lineTo(X(p[0]),Y(p[q[0]])):c.moveTo(X(p[0]),Y(p[q[0]]))});c.stroke()});
    $('#bcClock').textContent=Math.floor(h)+'시';$('#bcS').textContent=Ts.toFixed(1)+' ℃';$('#bcW').textContent=Tw.toFixed(1)+' ℃'}
  function reset(){run=false;cancelAnimationFrame(rf);t=6;Ts=Tw=24;hist=[[6,24,24]];draw()}
  function loop(){if(!run)return;for(var k=0;k<3;k++)if(t<30)step(.05);draw();if(t<30)rf=requestAnimationFrame(loop);else run=false}
  $('#bcGo').addEventListener('click',function(){reset();run=true;rf=requestAnimationFrame(loop)});$('#bcRe').addEventListener('click',reset);
  reset();reg('sc-beach',{leave:function(){run=false;cancelAnimationFrame(rf)}});
})();
}catch(e){console.warn(e)}

try{
/* 6. 탐구 · 물과 식용유 */
(function(){var G=$('#e6G');if(!G)return;
  var W=960,H=480,c=hiDPI(G,W,H),P=158,GL=.8,CB=45,t=0,Tw=20,To=20,hist=[],run=false,heat=true,rf=0,TEND=100;
  function C(){return [(+$('#e6Mw').value)/1000*4186+CB,(+$('#e6Mo').value)/1000*1970+CB]}
  function X(s){return 70+s/300*(W-100)}function Y(T){return H-50-(T-20)/60*(H-80)}
  function draw(){c.clearRect(0,0,W,H);c.strokeStyle='#48484a';c.lineWidth=1;c.fillStyle='#a1a1a6';c.font='600 20px Pretendard Variable, system-ui';
    for(var T=20;T<=80;T+=10){c.beginPath();c.moveTo(70,Y(T));c.lineTo(W-30,Y(T));c.stroke();c.textAlign='right';c.fillText(T,60,Y(T)+7)}
    for(var s=0;s<=300;s+=50){c.textAlign='center';c.fillText(s,X(s),H-22)}c.fillText('시간(초)',W-70,H-2);c.textAlign='left';c.fillText('온도(℃)',8,22);
    c.fillStyle='rgba(255,69,58,.12)';c.fillRect(X(0),20,X(100)-X(0),H-70);c.fillStyle='#FF453A';c.textAlign='center';c.fillText('가열',X(50),40);
    [[1,'#64D2FF','물'],[2,'#E3B04B','식용유']].forEach(function(q){c.strokeStyle=q[1];c.lineWidth=5;c.beginPath();hist.forEach(function(p,i){i?c.lineTo(X(p[0]),Y(p[q[0]])):c.moveTo(X(p[0]),Y(p[q[0]]))});c.stroke();
      if(hist.length>1){var l=hist[hist.length-1];c.fillStyle=q[1];c.textAlign='left';c.font='700 24px Pretendard Variable, system-ui';c.fillText(q[2],X(l[0])+10,Y(l[q[0]])+8);c.font='600 20px Pretendard Variable, system-ui'}});
    $('#e6Tw').textContent=Tw.toFixed(1)+' ℃';$('#e6To').textContent=To.toFixed(1)+' ℃'}
  function loop(tt){var last=loop.l||tt,dt=Math.min(.05,(tt-last)/1000);loop.l=tt;if(!run)return;var sim=dt*12,cc=C(),n=10;
    for(var k=0;k<n;k++){var h=sim/n,p=(heat&&t<100)?P:0;Tw+=h*(p-GL*(Tw-20))/cc[0];To+=h*(p-GL*(To-20))/cc[1];t+=h}
    hist.push([t,Tw,To]);draw();if(t<TEND)rf=requestAnimationFrame(loop);else run=false}
  function reset(){run=false;cancelAnimationFrame(rf);t=0;Tw=To=20;hist=[[0,20,20]];TEND=100;draw()}
  $('#e6Go').addEventListener('click',function(){reset();heat=true;run=true;loop.l=0;rf=requestAnimationFrame(loop)});
  $('#e6Cool').addEventListener('click',function(){if(t<1)return;TEND=300;if(!run){run=true;loop.l=0;rf=requestAnimationFrame(loop)}});
  $('#e6Re').addEventListener('click',reset);
  ['e6Mw','e6Mo'].forEach(function(id){$('#'+id).addEventListener('input',function(){$('#'+id+'o').textContent=this.value+' g';reset()})});
  reset();
  var s='<rect x="160" y="200" width="680" height="30" rx="8" fill="#48484a"/><rect x="200" y="186" width="600" height="14" fill="#FF453A" opacity=".7"/>';
  [[300,'#7cc4ff','물'],[700,'#E3B04B','식용유']].forEach(function(b){s+='<rect x="'+(b[0]-80)+'" y="40" width="160" height="146" rx="10" fill="#8a8f96"/><rect x="'+(b[0]-70)+'" y="80" width="140" height="100" fill="'+b[1]+'" opacity=".85"/>'+
    '<rect x="'+(b[0]+20)+'" y="0" width="10" height="130" fill="#d1d1d6"/>'+TX(b[0],30,b[2],'#f5f5f7',28)});
  s+=TX(500,225,'가열 장치','#fff',22)+TX(30,110,'온도 센서','#a1a1a6',20,'start');$('#e6Svg').innerHTML=s;
  reg('sc-exp6',{leave:function(){run=false;cancelAnimationFrame(rf)}});
})();
}catch(e){console.warn(e)}

try{
/* 6. 여러 가지 물질의 비열 (물을 1로 한 상대값) */
(function(){var sv=$('#tbSvg');if(!sv)return;
  var M=[['철',.11,'#8a8f96'],['모래',.19,'#E3B04B'],['알루미늄',.21,'#c4c9cf'],['콩기름',.47,'#d9b23a'],['얼음',.50,'#bfe3ff'],['에탄올',.57,'#d1d1f0'],['물',1,'#64D2FF']],f=0,rf=0;
  function draw(){var s='<rect x="0" y="0" width="1240" height="780" rx="20" fill="#fff"/>';
    M.forEach(function(m,i){var x=90+i*165,dT=5/m[1]*f,h=dT/46*440;
      s+='<rect x="'+(x-18)+'" y="160" width="36" height="460" rx="18" fill="#e5e5ea"/><circle cx="'+x+'" cy="640" r="34" fill="#FF453A"/><rect x="'+(x-10)+'" y="'+(620-h)+'" width="20" height="'+(h+20)+'" fill="#FF453A"/>';
      s+=TX(x,120,'+'+dT.toFixed(1)+' ℃','#C4391B',28)+TX(x,710,m[0],'#1d1d1f',30)+TX(x,750,'비열 '+m[1],'#6e6e73',22)});
    s+=TX(620,50,'1 kg씩, 같은 열을 줄 때 오르는 온도','#1d1d1f',30);sv.innerHTML=s}
  function anim(){cancelAnimationFrame(rf);var t0=performance.now();(function g(t){f=Math.min(1,(t-t0)/2200);draw();if(f<1)rf=requestAnimationFrame(g)})(t0)}
  $('#tbGo').addEventListener('click',anim);$('#tbRe').addEventListener('click',function(){cancelAnimationFrame(rf);f=0;draw()});draw();
})();
}catch(e){console.warn(e)}

try{(function(){var p=$('#u6Pick');if(!p)return;
  function cool(){var s='<g transform="translate(560,190)"><rect width="440" height="230" rx="16" fill="rgba(255,255,255,.05)"/>';
    var a='',b='';for(var k=0;k<=40;k++){var x=30+k*9.5;a+=(k?'L':'M')+x+' '+(30+150*(1-Math.exp(-k/7)));b+=(k?'L':'M')+x+' '+(30+150*(1-Math.exp(-k/28)))}
    return s+'<path d="'+a+'" stroke="#8a8f96" stroke-width="5" fill="none"/><path d="'+b+'" stroke="#c9844b" stroke-width="5" fill="none"/>'+TX(330,175,'금속 냄비','#c4c9cf',22)+TX(330,80,'뚝배기','#c9844b',22)+TX(220,215,'시간 → (불을 끈 뒤 온도)','#a1a1a6',18)+'</g>'}
  function wind(){var s='<g transform="translate(60,200)">';
    [['낮 · 해풍',0,1],['밤 · 육풍',480,-1]].forEach(function(q){var x=q[1];s+='<rect x="'+x+'" y="160" width="200" height="40" fill="#E3B04B"/><rect x="'+(x+200)+'" y="160" width="220" height="40" fill="#2f6fae"/>'+TX(x+210,30,q[0],'#FFD60A',28);
      s+=q[2]>0?AR(x+320,150,x+120,150,'#fff',6)+AR(x+100,130,x+100,60,'#FF6A3D',6)+AR(x+330,60,x+330,130,'#64D2FF',6):AR(x+100,150,x+300,150,'#fff',6)+AR(x+320,130,x+320,60,'#FF6A3D',6)+AR(x+100,60,x+100,130,'#64D2FF',6)});
    return s+'</g>'}
  makePicks(p,$('#u6Panels'),[
    {k:'pot',btn:'뚝배기와 금속 냄비',how:['비열'],extra:cool(),lines:['뚝배기(흙)는 비열이 커서','천천히 데워지고 천천히 식어요.','금속 냄비는 비열이 작아','빨리 끓고 빨리 식어요.'],ly:220},
    {k:'pack',btn:'찜질팩',how:['비열'],path:[['뜨거운 물','#c0392b'],['몸','#e0a66b']],lines:['물은 비열이 커서 온도가 천천히 내려가요.','오랫동안 따뜻함을 유지해요.']},
    {k:'pan',btn:'프라이팬',how:['비열'],path:[['불','#c0392b'],['금속 팬','#6e7378'],['음식','#a0522d']],lines:['금속은 비열이 작아 빨리 뜨거워져요.','음식을 빨리 조리할 수 있어요.']},
    {k:'wind',btn:'해풍과 육풍',how:['비열','대류'],extra:wind(),lines:['낮에는 비열이 작은 육지가 빨리 데워져','육지의 공기가 오르고 바다에서 바람이 불어요.','밤에는 육지가 빨리 식어 반대로 불어요.'],ly:500},
    {k:'body',btn:'우리 몸의 체온',how:['비열'],lines:['몸의 약 70 %는 비열이 큰 물이에요.','바깥 온도가 바뀌어도','체온이 쉽게 변하지 않아요.'],ly:240},
    {k:'car',btn:'자동차 냉각수',how:['비열'],path:[['뜨거운 엔진','#c0392b'],['냉각수(물)','#2f6fae'],['라디에이터','#555']],lines:['물은 많은 열을 받아도 온도가 덜 올라요.','엔진의 열을 많이 실어 날라 식혀 줘요.']}]);
})()}catch(e){console.warn(e)}

try{(function(){var sv=$('#qg6Svg');if(!sv)return;var x0=80,y0=225,s='';
  s+='<line x1="'+x0+'" y1="'+y0+'" x2="860" y2="'+y0+'" stroke="#8e8e93" stroke-width="2"/><line x1="'+x0+'" y1="10" x2="'+x0+'" y2="'+y0+'" stroke="#8e8e93" stroke-width="2"/>';
  s+=TX(860,y0+30,'시간','#a1a1a6',22,'end')+TX(x0-10,24,'온도','#a1a1a6',22,'end');
  [['(가)',190,'#FF6A3D'],['(나)',110,'#FFD60A'],['(다)',50,'#64D2FF']].forEach(function(q){s+='<line x1="'+x0+'" y1="'+(y0-10)+'" x2="760" y2="'+(y0-10-q[1])+'" stroke="'+q[2]+'" stroke-width="5"/>'+TX(800,y0-q[1],q[0],q[2],26)});
  sv.innerHTML=s})()}catch(e){console.warn(e)}
