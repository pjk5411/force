/* ============================================================
   열 2차시 · 열평형
   두 물체 모형: C1 dT1/dt = -G(T1-T2), C2 dT2/dt = +G(T1-T2) (밖으로 새는 열 없음)
   → 열평형 온도 = (C1T1+C2T2)/(C1+C2), 같은 물이면 질량으로 가중 평균
   ============================================================ */
var C_W=4186;
function twoBody(T1,T2,C1,C2,G,t){var Te=(C1*T1+C2*T2)/(C1+C2),k=G*(1/C1+1/C2),e=Math.exp(-k*t);return [Te+(T1-Te)*e,Te+(T2-Te)*e,Te]}

try{(function(){var sv=$('#coverSvg');if(!sv)return;
  var s='<rect x="0" y="470" width="740" height="50" rx="10" fill="#6b4a2b"/>';
  s+='<path d="M120 250 Q130 470 370 470 Q610 470 620 250 Z" fill="#3a6ea5" opacity=".55"/><path d="M110 240 Q120 480 370 480 Q620 480 630 240" fill="none" stroke="#d2d2d7" stroke-width="6"/>';
  s+='<ellipse cx="370" cy="252" rx="252" ry="22" fill="#9cd0ff" opacity=".5"/>';
  s+='<ellipse cx="370" cy="350" rx="70" ry="90" fill="#f4e6cf" stroke="#c9b28c" stroke-width="3"/>';
  [0,1,2].forEach(function(i){s+='<path d="M'+(340+i*30)+' 150 q-14 -24 0 -48 q14 -24 0 -48" fill="none" stroke="#FF6A3D" stroke-width="6" stroke-linecap="round" opacity=".8"/>'});
  s+='<text x="370" y="40" text-anchor="middle" font-size="34" fill="#FF6A3D" font-weight="700">갓 삶은 달걀</text><text x="600" y="420" text-anchor="middle" font-size="30" fill="#64D2FF" font-weight="700">찬물</text>';
  sv.innerHTML=s})()}catch(e){console.warn(e)}

try{
/* 2. 탐구 · 열량계 속 두 물 */
(function(){var G=$('#eqG');if(!G)return;
  var GW=960,GH=460,c=hiDPI(G,GW,GH),TMAX=600,SPEED=40,run=false,t=0,rf=0,ex=false,hist=[];
  var s={T1:$('#eqT1'),M1:$('#eqM1'),T2:$('#eqT2'),M2:$('#eqM2')},o={T1:$('#eqT1o'),M1:$('#eqM1o'),T2:$('#eqT2o'),M2:$('#eqM2o')};
  var bA=new PBox($('#eqA'),{w:480,h:200,n:66,r:12,T:70,ex:1,base:105,tau:.15,bg:'#2a1612',col:'#ff9e80'});
  var bB=new PBox($('#eqB'),{w:480,h:200,n:66,r:12,T:10,ex:1,base:105,tau:.15,bg:'#0d2236',col:'#7cc4ff'});
  var HA=5.2; /* 두 물 사이 열이 지나가는 정도 (W/K): 200 g씩이면 약 4~5분에 열평형 */
  function P(){return {T1:+s.T1.value,T2:+s.T2.value,C1:+s.M1.value/1000*C_W,C2:+s.M2.value/1000*C_W}}
  function X(tt){return 70+tt/TMAX*(GW-100)} function Y(T){return GH-50-T/100*(GH-80)}
  function axes(){c.clearRect(0,0,GW,GH);c.strokeStyle='#48484a';c.lineWidth=1;c.fillStyle='#a1a1a6';c.font='600 20px Pretendard Variable, system-ui';
    for(var T=0;T<=100;T+=20){c.beginPath();c.moveTo(70,Y(T));c.lineTo(GW-30,Y(T));c.stroke();c.textAlign='right';c.fillText(T,60,Y(T)+7)}
    for(var m=0;m<=10;m+=2){c.textAlign='center';c.fillText(m,X(m*60),GH-22)}
    c.fillText('시간(분)',GW-80,GH-2);c.save();c.translate(18,GH/2);c.rotate(-Math.PI/2);c.fillText('온도(℃)',0,0);c.restore();
    c.strokeStyle='#d2d2d7';c.lineWidth=2;c.beginPath();c.moveTo(70,24);c.lineTo(70,GH-50);c.lineTo(GW-30,GH-50);c.stroke()}
  function draw(){axes();var p=P();
    if(hist.length>1){[['#FF6A3D',1],['#64D2FF',2]].forEach(function(q){c.strokeStyle=q[0];c.lineWidth=5;c.beginPath();hist.forEach(function(h,i){var x=X(h[0]),y=Y(h[q[1]]);i?c.lineTo(x,y):c.moveTo(x,y)});c.stroke()});
      var h=hist[hist.length-1];if(Math.abs(h[1]-h[2])<.5){var Te=twoBody(p.T1,p.T2,p.C1,p.C2,HA,0)[2];c.setLineDash([10,8]);c.strokeStyle='#FFD60A';c.lineWidth=2;c.beginPath();c.moveTo(70,Y(Te));c.lineTo(GW-30,Y(Te));c.stroke();c.setLineDash([]);
        c.fillStyle='#FFD60A';c.textAlign='left';c.font='700 28px Pretendard Variable, system-ui';c.fillText('열평형 '+Te.toFixed(1)+' ℃',X(h[0])+16>GW-260?GW-260:X(h[0])+16,Y(Te)-14)}}
    else{c.fillStyle='#a1a1a6';c.textAlign='center';c.font='600 26px Pretendard Variable, system-ui';c.fillText('「넣기」를 누르면 두 물의 온도가 그려져요',GW/2,GH/2)}}
  function cur(){var p=P(),r=twoBody(p.T1,p.T2,p.C1,p.C2,HA,t);return r}
  function upd(){var r=cur();bA.Tset=r[0];bB.Tset=r[1];$('#eqAt').textContent=r[0].toFixed(1)+' ℃';$('#eqBt').textContent=r[1].toFixed(1)+' ℃'}
  function loop(tt){var last=loop.l||tt,dt=Math.min(.05,(tt-last)/1000);loop.l=tt;if(!run)return;t=Math.min(TMAX,t+dt*SPEED);var r=cur();hist.push([t,r[0],r[1]]);upd();draw();if(t<TMAX)rf=requestAnimationFrame(loop);else run=false}
  function reset(){run=false;cancelAnimationFrame(rf);t=0;hist=[];var p=P();bA.Tset=bA.Tcur=p.T1;bB.Tset=bB.Tcur=p.T2;$('#eqAt').textContent=p.T1+' ℃';$('#eqBt').textContent=p.T2+' ℃';draw()}
  Object.keys(s).forEach(function(k){s[k].addEventListener('input',function(){o[k].textContent=this.value+(k[0]==='T'?' ℃':' g');reset()})});
  $('#eqGo').addEventListener('click',function(){reset();run=true;loop.l=0;rf=requestAnimationFrame(loop)});
  $('#eqRe').addEventListener('click',reset);
  $('#eqEx').addEventListener('click',function(){ex=!ex;this.classList.toggle('on',ex);$$('#sc-exp .exS').forEach(function(e){e.classList.toggle('on',ex)});[bA,bB].forEach(function(b){b.ex=ex?5:1})});
  reset();
  reg('sc-exp',{enter:function(){bA.start();bB.start();draw()},leave:function(){run=false;cancelAnimationFrame(rf);bA.stop();bB.stop()}});
})();
}catch(e){console.warn(e)}

try{
/* 2. 열평형에서도 열은 오간다 (모형) */
(function(){var cv=$('#balCv');if(!cv)return;
  var W=1100,H=760,c=hiDPI(cv,W,H),TA0=80,TB0=20,TA=80,TB=20,t=0,run=false,rf=0,pk=[],acc=[0,0],cnt=[[],[]],touch=false,EX=30;
  var sites=[];for(var a=0;a<8;a++)for(var b=0;b<14;b++){var x=110+b*64+(b>=7?20:0),y=170+a*64;sites.push([x,y,b<7?0:1,Math.random()*6.3,Math.random()*6.3,8+Math.random()*5,9+Math.random()*5])}
  function rate(T){return 6+0.25*(T-20)} /* 1초에 경계를 넘는 꾸러미 수(모형): 온도가 높을수록 많이 내보냄 */
  function amp(T){return 3*(1+EX*(Math.sqrt((T+273.15)/293.15)-1))}
  function draw(){c.clearRect(0,0,W,H);var gap=touch?0:60;
    [[0,TA,'#3a1d16','#ff9e80','A'],[1,TB,'#0f2a44','#7cc4ff','B']].forEach(function(q){var x0=q[0]?560+gap/2:80-gap/2;c.fillStyle=q[2];c.beginPath();c.roundRect(x0,130,460,540,18);c.fill();
      c.fillStyle='#f5f5f7';c.font='700 34px Pretendard Variable, system-ui';c.textAlign='center';c.fillText(q[4]+'  '+q[1].toFixed(1)+' ℃',x0+230,110)});
    sites.forEach(function(p){var T=p[2]?TB:TA,A=amp(T),sx=p[2]?gap/2:-gap/2;c.fillStyle=p[2]?'#7cc4ff':'#ff9e80';c.beginPath();c.arc(p[0]+sx+A*Math.sin(p[5]*t+p[3]),p[1]+A*Math.cos(p[6]*t+p[4]),20,0,6.2832);c.fill()});
    pk.forEach(function(k){var f=k.a/0.7,x=k.d>0?540+f*180:580-f*180;c.fillStyle='#FFD60A';c.globalAlpha=1-f*.6;c.beginPath();c.arc(x,k.y,9,0,6.2832);c.fill();c.globalAlpha=1});
    if(touch){c.strokeStyle='rgba(255,214,10,.5)';c.setLineDash([8,8]);c.lineWidth=3;c.beginPath();c.moveTo(560,130);c.lineTo(560,670);c.stroke();c.setLineDash([])}}
  function loop(tt){var last=loop.l||tt,dt=Math.min(.05,(tt-last)/1000);loop.l=tt;if(!run)return;t+=dt;
    if(touch){var r=twoBody(TA0,TB0,1,1,0.12,t-loop.t0);TA=r[0];TB=r[1];
      [rate(TA),rate(TB)].forEach(function(R,i){acc[i]+=R*dt;while(acc[i]>=1){acc[i]-=1;pk.push({d:i?-1:1,a:0,y:160+Math.random()*480});cnt[i].push(t)}});
      cnt.forEach(function(q){while(q.length&&t-q[0]>1)q.shift()});$('#balF').textContent=cnt[0].length;$('#balR').textContent=cnt[1].length}
    pk.forEach(function(k){k.a+=dt});pk=pk.filter(function(k){return k.a<.7});draw();rf=requestAnimationFrame(loop)}
  function reset(){touch=false;TA=TA0;TB=TB0;pk=[];acc=[0,0];cnt=[[],[]];$('#balF').textContent='0';$('#balR').textContent='0';draw()}
  $('#balGo').addEventListener('click',function(){reset();touch=true;loop.t0=t});
  $('#balRe').addEventListener('click',reset);
  reg('sc-bal',{enter:function(){if(!run){run=true;loop.l=0;rf=requestAnimationFrame(loop)}},leave:function(){run=false;cancelAnimationFrame(rf)}});
  draw();
})();
}catch(e){console.warn(e)}

try{
/* 2. 생활 속 열평형 (고르기) */
(function(){var pk=$('#lifePick');if(!pk)return;
  var D=[['stone','뜨거운 돌판 위 고기','돌판',180,'고기',4,'고기가 익는 동안 돌판은 조금씩 식어요.'],
         ['melon','찬물에 넣은 수박','수박',28,'찬물',8,'수박은 시원해지고 물은 조금 미지근해져요.'],
         ['fish','얼음 위에 올린 생선','생선',15,'얼음',-2,'생선은 차가워지고, 열을 얻은 얼음은 조금씩 녹아요.'],
         ['fridge','냉장고에 넣은 음식','음식',60,'냉장고 안 공기',3,'음식은 냉장고 안 온도와 같아질 때까지 식어요.'],
         ['meal','뜨거운 물에 넣은 즉석식품','뜨거운 물',95,'즉석식품',5,'즉석식품이 데워지고 물은 조금 식어요.'],
         ['thermo','물에 꽂은 온도계','따뜻한 물',40,'온도계 속 액체',20,'둘이 열평형이 되면 눈금이 멈춰요. 그때 눈금을 읽어요.']];
  var P=$('#lifePanels'),h='';
  D.forEach(function(d){var b=document.createElement('button');b.className='pick';b.dataset.pick=d[0];b.textContent=d[1];pk.appendChild(b);
    var s='<svg viewBox="0 0 1080 760" width="1080" height="760">';
    s+='<rect x="70" y="120" width="360" height="260" rx="30" fill="#5a2a20"/><rect x="650" y="120" width="360" height="260" rx="30" fill="#163a5c"/>';
    s+=TX(250,90,d[2]+' '+d[3]+' ℃','#FF8A65',36)+TX(830,90,d[4]+' '+d[5]+' ℃','#7cc4ff',36);
    for(var i=0;i<12;i++){var x=110+(i%4)*90,y=165+Math.floor(i/4)*80;s+='<circle cx="'+x+'" cy="'+y+'" r="18" fill="#ff9e80"/>'+AR(x,y,x+(i%2?36:-30),y+(i%3-1)*26,'#FFD60A',4);
      var x2=690+(i%4)*90;s+='<circle cx="'+x2+'" cy="'+y+'" r="18" fill="#7cc4ff"/>'+AR(x2,y,x2+(i%2?14:-12),y+(i%3-1)*10,'#FFD60A',3)}
    s+=AR(450,250,630,250,'#FFD60A',12)+TX(540,225,'열','#FFD60A',36);
    s+=TX(250,430,'입자 운동이 둔해져요','#FF8A65',32)+TX(830,430,'입자 운동이 활발해져요','#7cc4ff',32);
    var x0=170,y0=500,w=740,hh=170;s+='<line x1="'+x0+'" y1="'+(y0+hh)+'" x2="'+(x0+w)+'" y2="'+(y0+hh)+'" stroke="#8e8e93" stroke-width="2"/><line x1="'+x0+'" y1="'+y0+'" x2="'+x0+'" y2="'+(y0+hh)+'" stroke="#8e8e93" stroke-width="2"/>';
    var pa='',pb='';for(var k=0;k<=40;k++){var f=Math.exp(-k/9),xx=x0+k/40*w;pa+=(k?'L':'M')+xx+' '+(y0+15+(hh*.5-15)*(1-f));pb+=(k?'L':'M')+xx+' '+(y0+hh-10-(hh*.5-10)*(1-f))}
    s+='<path d="'+pa+'" stroke="#FF6A3D" stroke-width="5" fill="none"/><path d="'+pb+'" stroke="#64D2FF" stroke-width="5" fill="none"/>'+TX(x0-14,y0+hh/2,'온도','#a1a1a6',22,'end')+TX(x0+w,y0+hh+30,'시간','#a1a1a6',22,'end');
    s+=TX(540,740,d[6],'#f5f5f7',30)+'</svg>';
    h+='<div class="panel" data-panel="'+d[0]+'">'+s+'</div>'});
  P.insertAdjacentHTML('beforeend',h);
})();
}catch(e){console.warn(e)}

try{
/* 확인 문제 그래프 · 열 이동 방향 */
(function(){var sv=$('#qgSvg');if(sv){var x0=90,y0=260,W=820,s='';
  function X(t){return x0+t/8*W}function Y(T){return y0-T/80*230}
  s+='<line x1="'+x0+'" y1="'+y0+'" x2="'+(x0+W)+'" y2="'+y0+'" stroke="#8e8e93" stroke-width="2"/><line x1="'+x0+'" y1="20" x2="'+x0+'" y2="'+y0+'" stroke="#8e8e93" stroke-width="2"/>';
  for(var T=0;T<=80;T+=20){s+=TX(x0-14,Y(T)+8,T,'#a1a1a6',22,'end');if(T)s+='<line x1="'+x0+'" y1="'+Y(T)+'" x2="'+(x0+W)+'" y2="'+Y(T)+'" stroke="#3a3a3c"/>'}
  for(var t=0;t<=8;t++)s+=TX(X(t),y0+28,t,'#a1a1a6',22);
  s+=TX(x0+W+20,y0+28,'(분)','#a1a1a6',22,'start')+TX(x0-14,14,'(℃)','#a1a1a6',22,'end');
  var a='',b='';for(var k=0;k<=80;k++){var tt=k/10,f=tt<5?Math.pow(1-tt/5,2):0;a+=(k?'L':'M')+X(tt)+' '+Y(40+30*f);b+=(k?'L':'M')+X(tt)+' '+Y(40-30*f)}
  s+='<path d="'+a+'" stroke="#FF6A3D" stroke-width="5" fill="none"/><path d="'+b+'" stroke="#64D2FF" stroke-width="5" fill="none"/>'+TX(X(.4),Y(74),'(가)','#FF6A3D',26)+TX(X(.4),Y(2)-6,'(나)','#64D2FF',26);
  sv.innerHTML=s}
  var sa=$('#qaSvg');if(sa){var s2='';[['D','A',0],['A','B',1],['B','C',2]].forEach(function(p){var x=40+p[2]*330;
    s2+='<rect x="'+x+'" y="70" width="120" height="120" rx="16" fill="#3a3a3c" stroke="#8e8e93" stroke-width="2"/><rect x="'+(x+120)+'" y="70" width="120" height="120" rx="16" fill="#3a3a3c" stroke="#8e8e93" stroke-width="2"/>';
    s2+=TX(x+60,145,p[0],'#f5f5f7',48)+TX(x+180,145,p[1],'#f5f5f7',48)+AR(x+40,240,x+200,240,'#FFD60A',8)+TX(x+120,50,'열','#FFD60A',28)});sa.innerHTML=s2}
})();
}catch(e){console.warn(e)}
