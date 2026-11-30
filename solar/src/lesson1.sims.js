/* ============================================================
   태양계 1차시 · 태양계 구성 천체
   - 공전: 실제 공전 주기(년)로 각속도 계산. 화면 거리는 로그로 줄임(화면에 「실제 비율과 달라요」 표시)
   - 혜성: 엥케 혜성과 비슷한 궤도(a=2.22 AU, e=0.847, 3.3년)를 케플러 방정식으로 계산, 꼬리는 늘 태양 반대쪽
   - 축소 모형: 실제 지름과 평균 거리를 같은 비율로 줄임
   ============================================================ */
try{(function(){var sv=$('#coverSvg');if(!sv)return;
  var s=starsSVG(740,520,90,3)+sunSVG(-40,260,150);
  [230,330,450,600].forEach(function(r){s+='<path d="M'+(-40+r*Math.cos(-.75))+' '+(260+r*Math.sin(-.75))+' A'+r+' '+r+' 0 0 1 '+(-40+r*Math.cos(.75))+' '+(260+r*Math.sin(.75))+'" stroke="#fff" stroke-opacity=".18" stroke-width="2" fill="none"/>'});
  s+=planetSVG('ea',-40+230*Math.cos(-.3),260+230*Math.sin(-.3),16)+moonSVG(-40+230*Math.cos(-.3)+30,260+230*Math.sin(-.3)-14,5);
  s+=planetSVG('ma',-40+330*Math.cos(.35),260+330*Math.sin(.35),11);
  for(var i=0;i<40;i++){var a=-.7+i*.035,rr=385+((i*37)%23)-11;s+=rockSVG(-40+rr*Math.cos(a),260+rr*Math.sin(a),2.2+(i%3),i,'#9a8f84')}
  s+=planetSVG('ju',-40+450*Math.cos(-.15),260+450*Math.sin(-.15),40)+planetSVG('sa',-40+600*Math.cos(.28),260+600*Math.sin(.28),30);
  var cx=560,cy=90,ang=Math.atan2(cy-260,cx+40);s+=cometSVG(cx,cy,ang,140,22);
  sv.innerHTML=s})()}catch(e){console.warn(e)}

try{
/* 1. 태양계를 내려다보면 */
(function(){var cv=$('#sysCv');if(!cv)return;
  var W=1100,H=780,c=hiDPI(cv,W,H),CX=550,CY=395,yr=0,run=true,rf=0,last=0,names=true;
  var SP=[[0.05,'1초에 약 18일'],[0.25,'1초에 3개월'],[1,'1초에 1년'],[4,'1초에 4년'],[16,'1초에 16년']],sp=2;
  function F(r){return 30+340*Math.log(1+r/0.25)/Math.log(1+31/0.25)}
  var ph=[.4,2.1,4.0,5.2,1.0,3.3,5.8,2.7],AST=[];
  for(var i=0;i<320;i++){var a=2.1+Math.random()*1.2;AST.push([a,Math.random()*6.2832,Math.random()<.8?2:3])}
  var CA=2.22,CE=0.847,CP=3.3,CW=3.6;   /* 혜성 궤도: 긴반지름, 이심률, 주기(년), 근일점 방향 */
  function cometPos(t){var M=2*Math.PI*(((t/CP)+.62)%1),E=keplerE(M,CE),xo=CA*(Math.cos(E)-CE),yo=CA*Math.sqrt(1-CE*CE)*Math.sin(E),
    x=xo*Math.cos(CW)-yo*Math.sin(CW),y=xo*Math.sin(CW)+yo*Math.cos(CW),r=Math.hypot(x,y);return {r:r,ang:Math.atan2(y,x)}}
  function scr(r,ang){var R=F(r);return [CX+R*Math.cos(ang),CY-R*Math.sin(ang)]}
  var PR=[6,9,9.5,7.5,19,16,13,13];
  function draw(){c.clearRect(0,0,W,H);c.fillStyle='#000';c.fillRect(0,0,W,H);
    c.fillStyle='rgba(255,255,255,.5)';for(var i=0;i<140;i++){var v=Math.sin(i*91.7)*43758.5;v-=Math.floor(v);var u=Math.sin(i*17.3)*24634.6;u-=Math.floor(u);c.fillRect(v*W,u*H,1.3,1.3)}
    c.lineWidth=1.5;c.strokeStyle='rgba(255,255,255,.16)';PL.forEach(function(p){c.beginPath();c.arc(CX,CY,F(p.a),0,6.2832);c.stroke()});
    /* 혜성 궤도 */
    c.strokeStyle='rgba(124,196,255,.25)';c.setLineDash([6,8]);c.beginPath();for(var k=0;k<=200;k++){var q=cometPos(k/200*CP),s=scr(q.r,q.ang);k?c.lineTo(s[0],s[1]):c.moveTo(s[0],s[1])}c.stroke();c.setLineDash([]);
    /* 소행성대 */
    c.fillStyle='#b3a89b';AST.forEach(function(a){var ang=a[1]+2*Math.PI*yr/Math.pow(a[0],1.5),s=scr(a[0],ang);c.fillRect(s[0]-a[2]/2,s[1]-a[2]/2,a[2],a[2])});
    /* 태양 */
    var g=c.createRadialGradient(CX,CY,4,CX,CY,44);g.addColorStop(0,'#fff6c8');g.addColorStop(.45,'#FFD60A');g.addColorStop(.6,'#FF9F0A');g.addColorStop(1,'rgba(255,140,0,0)');c.fillStyle=g;c.beginPath();c.arc(CX,CY,44,0,6.2832);c.fill();
    /* 행성 */
    var ep=null;
    PL.forEach(function(p,i){var ang=ph[i]+2*Math.PI*yr/p.T,s=scr(p.a,ang),r=PR[i];if(p.k==='ea')ep=s;
      if(p.k==='sa'){c.strokeStyle='#d8c49a';c.lineWidth=2.5;c.beginPath();c.ellipse(s[0],s[1],r*2.1,r*.6,-.2,0,6.2832);c.stroke()}
      var gg=c.createRadialGradient(s[0]-r*.3,s[1]-r*.3,1,s[0],s[1],r);gg.addColorStop(0,'#fff');gg.addColorStop(.25,p.c);gg.addColorStop(1,p.c);c.fillStyle=gg;c.beginPath();c.arc(s[0],s[1],r,0,6.2832);c.fill();
      /* 밤쪽(태양 반대쪽) 그늘 */
      var da=Math.atan2(s[1]-CY,s[0]-CX);c.fillStyle='rgba(0,0,0,.5)';c.beginPath();c.arc(s[0],s[1],r,da-Math.PI/2,da+Math.PI/2);c.fill();
      if(names){c.font='600 19px Pretendard Variable, system-ui';c.fillStyle='#e5e5ea';c.textAlign='center';c.fillText(p.n,s[0],s[1]-r-8)}});
    /* 달: 화면이 너무 빠르면 감춤 */
    if(ep&&SP[sp][0]<=0.25){var ma=2*Math.PI*yr*365.25/27.32,mx=ep[0]+15*Math.cos(ma),my=ep[1]-15*Math.sin(ma);c.fillStyle='#c9c6bf';c.beginPath();c.arc(mx,my,2.6,0,6.2832);c.fill();if(names){c.font='500 15px Pretendard Variable, system-ui';c.fillStyle='#a1a1a6';c.fillText('달',mx+12,my+16)}}
    /* 혜성: 꼬리는 태양 반대쪽, 태양에 가까울수록 길게 */
    var q=cometPos(yr),s2=scr(q.r,q.ang),dx=Math.cos(q.ang),dy=-Math.sin(q.ang);
    if(q.r<3){var L=Math.min(150,46/Math.pow(q.r,1.3)),tg=c.createLinearGradient(s2[0],s2[1],s2[0]+dx*L,s2[1]+dy*L);tg.addColorStop(0,'rgba(220,240,255,.9)');tg.addColorStop(1,'rgba(124,196,255,0)');
      var w=Math.min(10,3+L*.06);c.fillStyle=tg;c.beginPath();c.moveTo(s2[0]-dy*2,s2[1]+dx*2);c.lineTo(s2[0]+dx*L-dy*w,s2[1]+dy*L+dx*w);c.lineTo(s2[0]+dx*L+dy*w,s2[1]+dy*L-dx*w);c.lineTo(s2[0]+dy*2,s2[1]-dx*2);c.fill()}
    c.fillStyle='#fff';c.beginPath();c.arc(s2[0],s2[1],3.2,0,6.2832);c.fill();
    if(names){c.font='600 19px Pretendard Variable, system-ui';c.fillStyle='#9fd4ff';c.textAlign='center';c.fillText('혜성',s2[0]-dx*24,s2[1]-dy*24+6);
      c.fillStyle='#c7bcae';c.fillText('소행성대',CX+F(3.9)*Math.cos(-.78),CY-F(3.9)*Math.sin(-.78)+6);c.fillStyle='#FFD60A';c.fillText('태양',CX,CY+58)}
    $('#sysT').textContent=yr.toFixed(1)+'년'}
  function loop(t){if(!run)return;var dt=last?Math.min(.05,(t-last)/1000):0;last=t;yr+=dt*SP[sp][0];draw();rf=requestAnimationFrame(loop)}
  function go(){if(run)return;run=true;last=0;$('#sysGo').textContent='멈추기';rf=requestAnimationFrame(loop)}
  function stop(){run=false;cancelAnimationFrame(rf);$('#sysGo').textContent='움직이기'}
  $('#sysGo').addEventListener('click',function(){run?stop():go()});
  $('#sysRe').addEventListener('click',function(){yr=0;draw()});
  $('#sysSp').addEventListener('input',function(){sp=+this.value;$('#sysSpo').textContent=SP[sp][1];draw()});
  $('#sysName').addEventListener('click',function(e){e.preventDefault();names=!names;this.classList.toggle('on',names);draw()});
  run=false;draw();
  reg('sc-system',{enter:function(){go()},leave:stop});
})();
}catch(e){console.warn(e)}

try{
/* 1. 태양계 가족: 고르면 위쪽에서 움직이는 그림 (SA) · 공전 주기 비율은 실제 값 */
(function(){var pick=$('#mbPick'),cv=$('#mbCv');if(!pick||!cv)return;
  var W=1080,H=440,c=hiDPI(cv,W,H),mode=null,rf=0,run=false,t0=0,S=window.SA;
  var D=[
   {k:'sun',btn:'태양',lines:['태양계에서 유일하게 스스로 빛을 내요.','태양계의 중심에 있고, 주로 수소와 헬륨으로 되어 있어요.','태양계 전체 질량의 대부분(약 99.8 %)을 차지해요.']},
   {k:'pl',btn:'행성',lines:['태양 주위를 공전해요.','모양이 둥글고, 크기와 질량이 커요.','수성부터 해왕성까지 모두 8개예요.']},
   {k:'dw',btn:'왜소 행성',lines:['태양 주위를 공전하고, 모양이 둥글어요.','하지만 행성보다 질량과 크기가 훨씬 작아요.','명왕성은 지구의 위성인 달보다도 작아요.']},
   {k:'as',btn:'소행성',lines:['주로 화성과 목성의 공전 궤도 사이에서 태양 주위를 공전해요.','크기가 작고, 모양이 불규칙해요.']},
   {k:'co',btn:'혜성',lines:['얼음과 먼지로 되어 있어요.','대부분 태양 주위를 긴 타원 궤도로 공전해요.','태양에 가까워지면 태양 반대쪽으로 꼬리가 생겨요.']},
   {k:'sat',btn:'위성',lines:['행성 주위를 공전해요. 달은 지구의 위성이에요.','스스로 빛을 내지 못하고 햇빛을 반사해요.','수성과 금성을 뺀 행성들은 위성을 가지고 있어요.']}];
  var NOTE={sun:'표면이 끓듯 움직이고(쌀알 무늬), 가장자리에서 홍염이 솟아요',pl:'1년 = 6초 · 공전 빠르기는 실제 비율 (크기·거리는 줄였어요)',dw:'달 · 명왕성 · 에리스 · 세레스를 같은 비율로 그렸어요',
    as:'화성과 목성 궤도 사이를 도는 수많은 작은 천체',co:'태양에 가까울수록 빨리 움직이고 꼬리가 길어져요',sat:'달은 지구를, 갈릴레이 위성 4개는 목성을 돌아요 (위성 크기는 키웠어요)'};
  var html='';D.forEach(function(d){var b=document.createElement('button');b.className='pick';b.dataset.pick=d.k;b.textContent=d.btn;pick.appendChild(b);
    b.addEventListener('click',function(){mode=d.k;t0=performance.now();go()});
    html+='<div class="panel" data-panel="'+d.k+'"><div style="position:absolute;left:44px;top:474px;right:40px">'+d.lines.map(function(l){return '<div class="mid" style="margin-bottom:16px">· '+l+'</div>'}).join('')+'</div></div>'});
  $('#mbPanels').insertAdjacentHTML('beforeend',html);
  var AST=[];(function(){var q=S.R(11);for(var i=0;i<420;i++)AST.push([200+q()*170,q()*6.2832,q()<.85?1.6:2.6,q()])})();
  function lab(t,x,y,col,sz,al){c.font='600 '+(sz||20)+'px Pretendard Variable, system-ui';c.fillStyle=col||'#d1d1d6';c.textAlign=al||'center';c.fillText(t,x,y)}
  function la(x,y,sx,sy){return Math.atan2(sy-y,sx-x)}
  function frame(){var t=(performance.now()-t0)/1000;c.clearRect(0,0,W,H);c.fillStyle='#000';c.fillRect(0,0,W,H);S.stars(c,W,H,t,160,4,0);if(!mode)return;
    if(mode==='sun'){S.sun(c,540,235,165,t)}
    else if(mode==='pl'){var cx=540,cy=225,RX=[95,130,165,200,290,365,440,500],PR=[5,8,8.5,6.5,20,16,11.5,11.5],ob=[];
      c.strokeStyle='rgba(255,255,255,.14)';c.lineWidth=1.3;RX.forEach(function(r){c.beginPath();c.ellipse(cx,cy,r,r*.27,0,0,6.2832);c.stroke()});
      PL.forEach(function(p,i){var th=i*1.7+t*6.2832/(p.T*6),x=cx+RX[i]*Math.cos(th),y=cy+RX[i]*.27*Math.sin(th);ob.push([y,function(){var r=PR[i]*(1+.12*Math.sin(th));S.body(c,p.k,x,y,r,t,la(x,y,cx,cy),{tilt:-.35});lab(p.n,x,y-r-8,'#e5e5ea',18)}])});
      ob.push([cy,function(){S.sun(c,cx,cy,30,t,{noProm:1})}]);ob.sort(function(a,b){return a[0]-b[0]}).forEach(function(o){o[1]()})}
    else if(mode==='dw'){[['mo',180,104,'달 · 지름 약 3500 km'],['pl',430,71,'명왕성 · 약 2400 km'],['er',650,70,'에리스 · 약 2300 km'],['ce',880,28,'세레스 · 약 940 km']].forEach(function(q,i){
        S.body(c,q[0],q[1],230,q[2],t,Math.PI*.9,{per:14+i*3});lab(q[3],q[1],385,'#d1d1d6',20)})}
    else if(mode==='as'){var cx=540,cy=225,ord=[];c.strokeStyle='rgba(255,255,255,.18)';c.lineWidth=1.3;
      [[140,'화성 궤도'],[440,'목성 궤도']].forEach(function(q){c.beginPath();c.ellipse(cx,cy,q[0],q[0]*.3,0,0,6.2832);c.stroke()});
      AST.forEach(function(a){var th=a[1]+t*.9*Math.pow(200/a[0],1.5)*.35,x=cx+a[0]*Math.cos(th),y=cy+a[0]*.3*Math.sin(th);c.fillStyle='rgba(190,175,155,'+(.45+.45*(Math.sin(th)+1)/2)+')';c.fillRect(x-a[2]/2,y-a[2]/2,a[2],a[2])});
      var tm=t*.9*.35*Math.pow(200/140,1.5)+1,tj=t*.9*.35*Math.pow(200/440,1.5)+4;
      S.sun(c,cx,cy,22,t,{noProm:1});S.body(c,'ma',cx+140*Math.cos(tm),cy+42*Math.sin(tm),6,t,la(cx+140*Math.cos(tm),cy+42*Math.sin(tm),cx,cy));
      S.body(c,'ju',cx+440*Math.cos(tj),cy+132*Math.sin(tj),15,t,la(cx+440*Math.cos(tj),cy+132*Math.sin(tj),cx,cy));
      lab('화성',cx+140*Math.cos(tm),cy+42*Math.sin(tm)-12,'#ffb199',18);lab('목성',cx+440*Math.cos(tj),cy+132*Math.sin(tj)-22,'#f0d2a8',18);lab('소행성대',cx+290,cy-70,'#cfc3b3',22);
      S.rock(c,150,360+6*Math.sin(t*.5),40,t,5,Math.PI*.2);S.rock(c,950,90+5*Math.sin(t*.4),30,t,9,Math.PI*.8);S.rock(c,1000,380,18,t,13,Math.PI)}
    else if(mode==='co'){var a=420,e=.8,b=170,cx=600,cy=225,fx=cx-a*e,P=7,M=2*Math.PI*((t/P+.9)%1),E=keplerE(M,e),x=cx+a*Math.cos(E),y=cy+b*Math.sin(E),
        vx=-a*Math.sin(E),vy=b*Math.cos(E),vl=Math.hypot(vx,vy),r=Math.hypot(x-fx,y-cy),L=r>600?0:Math.min(260,260*Math.pow(84/r,1.1));
      c.strokeStyle='rgba(124,196,255,.3)';c.setLineDash([8,10]);c.lineWidth=2;c.beginPath();c.ellipse(cx,cy,a,b,0,0,6.2832);c.stroke();c.setLineDash([]);
      S.sun(c,fx,cy,40,t,{noProm:1});S.comet(c,x,y,fx,cy,L,t,{vx:vx/vl,vy:vy/vl,w:Math.max(5,Math.min(14,L*.07))});lab('혜성',x,y-22,'#bfe6ff',20)}
    else if(mode==='sat'){var ex=250,ey=225,mt=t*6.2832/6,mx=ex+150*Math.cos(mt),my=ey+32*Math.sin(mt),front=Math.sin(mt)>0;
      c.strokeStyle='rgba(255,255,255,.2)';c.lineWidth=1.3;c.beginPath();c.ellipse(ex,ey,150,32,0,0,6.2832);c.stroke();
      if(!front)S.body(c,'mo',mx,my,12.5,t,Math.PI);S.body(c,'ea',ex,ey,46,t,Math.PI);if(front)S.body(c,'mo',mx,my,12.5,t,Math.PI);lab('지구',ex,ey+80);lab('달',mx,my-20,'#e5e5ea',18);
      var jx=740,jy=225,ms=[['io',92,1.77,6,'이오'],['eu',135,3.55,5.5,'유로파'],['ga',190,7.15,8,'가니메데'],['ca',265,16.69,7.5,'칼리스토']],back=[],fr=[];
      c.strokeStyle='rgba(255,255,255,.16)';ms.forEach(function(m){c.beginPath();c.ellipse(jx,jy,m[1],m[1]*.18,0,0,6.2832);c.stroke()});
      ms.forEach(function(m,i){var th=i*1.9+t*6.2832/(m[2]*1.2),x=jx+m[1]*Math.cos(th),y=jy+m[1]*.18*Math.sin(th);(Math.sin(th)>0?fr:back).push(function(){S.body(c,m[0],x,y,m[3],t,Math.PI);if(Math.abs(x-jx)>70)lab(m[4],x,y-(i%2?16:-28),'#e5e5ea',16)})});
      back.forEach(function(f){f()});S.body(c,'ju',jx,jy,60,t,Math.PI);fr.forEach(function(f){f()});lab('목성',jx,jy+95)}
    lab(NOTE[mode],W-24,H-16,'#a1a1a6',20,'right')}
  function loop(){if(!run)return;frame();rf=requestAnimationFrame(loop)}
  function go(){if(run)return;run=true;rf=requestAnimationFrame(loop)}
  function stop(){run=false;cancelAnimationFrame(rf)}
  frame();reg('sc-members',{enter:function(){if(mode)go();else frame()},leave:stop});
})();
}catch(e){console.warn(e)}
try{
/* 1. 여덟 행성 */
(function(){var sv=$('#plSvg');if(!sv)return;var real=false,sel=null;
  var INFO={me:['태양에 가장 가까운 행성','대기가 거의 없어 낮과 밤의 온도 차가 아주 커요.','물과 공기에 의한 풍화가 없어 운석 구덩이가 많이 남아 있어요.'],
    ve:['지구와 크기가 비슷한 행성','이산화 탄소로 된 두꺼운 대기가 있어요.','온실 효과 때문에 표면 온도가 아주 높아요(약 460 ℃).'],
    ea:['우리가 사는 행성','표면에 액체 상태의 물이 있어요.','지금까지 생명체가 사는 것이 확인된 유일한 행성이에요. 위성은 달 하나예요.'],
    ma:['붉은 행성','표면의 흙에 산화 철이 많아 붉게 보여요.','물이 흘렀던 흔적이 있고, 극지방에 얼음과 드라이아이스로 된 흰 극관이 있어요.'],
    ju:['태양계에서 가장 큰 행성','주로 수소와 헬륨으로 되어 있어요.','적도와 나란한 줄무늬와 거대한 소용돌이(대적점)가 있어요. 희미한 고리와 위성이 많아요.'],
    sa:['뚜렷한 고리를 가진 행성','주로 수소와 헬륨으로 되어 있고, 적도와 나란한 줄무늬가 있어요.','얼음과 암석 조각으로 된 뚜렷한 고리와 많은 위성이 있어요.'],
    ur:['누워서 도는 행성','대기의 메테인 때문에 청록색으로 보여요.','자전축이 공전 궤도면과 거의 나란해요. 희미한 고리와 위성이 있어요.'],
    ne:['태양에서 가장 먼 행성','청록색(푸른색)으로 보이고, 대기의 소용돌이(대흑점)가 나타나기도 해요.','희미한 고리와 위성이 있어요.']};
  function draw(){var s=starsSVG(1680,440,120,9),r0=12,x=0,y=230,HIT=[];
    if(real){var R=SUN_D/12742*r0;s+=sunSVG(-R+40,y,R,1);x=90;
      PL.forEach(function(p){var r=p.d/12742*r0,pad=p.k==='sa'?r*1.3:0;x+=r+pad;s+='<g data-p="'+p.k+'" style="cursor:pointer">'+planetSVG(p.k,x,y,r)+'<circle cx="'+x+'" cy="'+y+'" r="'+Math.max(r,22)+'" fill="#000" opacity="0"/></g>';
        HIT.push([p,x,r]);x+=r+pad+(p.d<20000?36:30)});
      s+=TX(1660,420,'지름 비율 그대로 (거리는 실제와 달라요)','#a1a1a6',22,'end')}
    else{var step=1680/8;PL.forEach(function(p,i){var cx=step*(i+.5),r=p.k==='sa'?54:64;s+='<g data-p="'+p.k+'" style="cursor:pointer">'+planetSVG(p.k,cx,y,r)+'<circle cx="'+cx+'" cy="'+y+'" r="80" fill="#000" opacity="0"/></g>';HIT.push([p,cx,r])});
      s+=TX(1660,420,'모양을 보려고 같은 크기로 그렸어요','#a1a1a6',22,'end')}
    HIT.forEach(function(h){var p=h[0];s+=TX(h[1],y+Math.max(h[2],real?20:64)+(real?42:56),p.n,sel===p.k?'#FFD60A':'#f5f5f7',real?24:32,'middle',700);
      if(sel===p.k)s+='<circle cx="'+h[1]+'" cy="'+y+'" r="'+(Math.max(h[2],14)+10)+'" stroke="#FFD60A" stroke-width="4" fill="none"/>'});
    sv.innerHTML=s;
    $$('[data-p]',sv).forEach(function(g){g.addEventListener('click',function(){sel=g.dataset.p;pop();draw();card()})})}
  function card(){var p=PLK[sel],I=INFO[sel];if(!p)return;
    $('#plCard').innerHTML='<div class="pcard"><div><div class="pn">'+p.n+'</div><div class="mute mid" style="margin-top:8px">'+I[0]+'</div></div><ul><li>'+I[1]+'</li><li>'+I[2]+'</li></ul></div>'}
  $('#plReal').addEventListener('click',function(e){e.preventDefault();real=!real;this.classList.toggle('on',real);draw()});
  draw();
})();
}catch(e){console.warn(e)}

try{
/* 1. 실제 비율로 태양에서 출발 (크기·거리 모두 같은 비율)
   화면: 태양 반지름 = 230 px. 행성 지름·태양과의 평균 거리도 같은 배율로 그림 → 지구 반지름 약 2 px, 지구까지 약 5만 px
   모형: 태양을 고른 공 크기로 줄였을 때 행성 지름과 거리를 계산 */
(function(){var cv=$('#scCv');if(!cv)return;
  var W=1680,H=540,c=hiDPI(cv,W,H),S=window.SA,RS=230,SX=330,cam=0,from=0,to=0,ft=0,FD=3.2,fly=false,rf=0,run=false,idx=-1,t=0,last=0,spd=0;
  var BALL=[['탁구공',.04],['축구공',.22],['교실 높이 공 (3 m)',3],['아파트 높이 공 (30 m)',30]],b=1;
  var DR=PL.map(function(p){return p.a*AU_KM/(SUN_D/2)});   /* 태양 반지름을 1로 한 거리 */
  BALL.forEach(function(q,i){var bt=document.createElement('button');bt.className='btn ghost ball'+(i===b?' sel':'');bt.textContent=q[0];
    bt.addEventListener('click',function(){b=i;$$('.ball').forEach(function(x,j){x.classList.toggle('sel',j===i)});info()});$('#scPick').appendChild(bt)});
  function size(m){var mm=m*1000;if(mm<0.8)return '모래알';if(mm<1.6)return '깨';if(mm<3)return '좁쌀';if(mm<7)return '콩';if(mm<16)return '구슬';if(mm<45)return '탁구공';if(mm<120)return '야구공';if(mm<300)return '축구공';if(mm<900)return '짐볼';if(mm<5000)return '자동차';return '건물'}
  function len(m){return m<0.01?(m*1000).toFixed(1)+' mm':m<1?(m*100).toFixed(m<.1?1:0)+' cm':m<1000?(m<10?m.toFixed(1):m.toFixed(0))+' m':(m/1000).toFixed(m<10000?1:0)+' km'}
  function place(m){return m<12?'교실 안':m<150?'운동장 안':m<1500?'학교 근처 동네':m<15000?'옆 동네':m<60000?'다른 구 · 옆 도시':'먼 도시'}
  function light(km){var s=km/299792.458;return s<60?s.toFixed(1)+'초':s<3600?Math.floor(s/60)+'분 '+Math.round(s%60)+'초':Math.floor(s/3600)+'시간 '+Math.round((s%3600)/60)+'분'}
  function info(){var D=BALL[b][1],k=D/SUN_D,el=$('#scInfo');
    if(idx<0){el.innerHTML='<b>'+BALL[b][0]+'</b>을 태양으로 하면 · 지구는 지름 <b style="color:#64D2FF">'+len(PL[2].d*k)+'</b>('+size(PL[2].d*k)+'), 태양에서 <b style="color:#FFD60A">'+len(PL[2].a*AU_KM*k)+'</b> ('+place(PL[2].a*AU_KM*k)+')';return}
    var p=PL[idx],dm=p.d*k,am=p.a*AU_KM*k;
    el.innerHTML='<b>'+p.n+'</b> · 실제로 태양에서 빛으로 <b>'+light(p.a*AU_KM)+'</b><br>'+BALL[b][0]+' 태양이면 → 지름 <b style="color:#64D2FF">'+len(dm)+'</b>('+size(dm)+') · 거리 <b style="color:#FFD60A">'+len(am)+'</b> ('+place(am)+')'}
  function ease(u){return u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2}
  function X(d){return SX+(d-cam)*RS}
  function draw(){c.clearRect(0,0,W,H);c.fillStyle='#000';c.fillRect(0,0,W,H);
    /* 빨리 날 때는 별이 줄처럼 늘어남 */
    var q=S.R(21);for(var i=0;i<220;i++){var x=((q()*W*3-cam*RS*(.02+q()*.05))%W+W)%W,y=q()*H,len2=Math.min(320,spd*.003*(.4+q()));c.fillStyle='rgba(255,255,255,'+(.3+q()*.5)+')';c.fillRect(x,y,Math.max(1.2,len2),1.2)}
    var cy=H/2-10,sx=X(0);if(sx>-RS*2)S.sun(c,sx,cy,RS,t);else{var gl=c.createLinearGradient(0,0,90,0);gl.addColorStop(0,'rgba(255,170,40,.35)');gl.addColorStop(1,'rgba(255,170,40,0)');c.fillStyle=gl;c.fillRect(0,0,90,H);c.font='700 22px Pretendard Variable, system-ui';c.fillStyle='#FFD60A';c.textAlign='left';c.fillText('◀ 태양',14,cy+8)}
    PL.forEach(function(p,i){var x=X(DR[i]);if(x<-60||x>W+60)return;var r=p.d/SUN_D*RS;S.body(c,p.k,x,cy,Math.max(1.3,r),t,Math.PI,{tilt:-.3});
      c.strokeStyle='#FFD60A';c.lineWidth=2;c.beginPath();c.arc(x,cy,Math.max(r,4)+12,0,6.2832);c.stroke();
      c.font='700 26px Pretendard Variable, system-ui';c.fillStyle='#FFD60A';c.textAlign='center';c.fillText(p.n,x,cy-Math.max(r,4)-26);
      /* 돋보기 */
      if(Math.abs(x-1180)<400&&r<10){var mx=x+160,my=cy+150,mr=70;c.strokeStyle='rgba(255,214,10,.6)';c.beginPath();c.moveTo(x+Math.max(r,4)+10,cy+10);c.lineTo(mx-mr*.7,my-mr*.7);c.stroke();
        c.save();c.beginPath();c.arc(mx,my,mr,0,6.2832);c.fillStyle='#05070d';c.fill();c.clip();S.body(c,p.k,mx,my,p.k==='sa'?24:40,t,Math.PI,{tilt:-.3});c.restore();
        c.strokeStyle='#FFD60A';c.lineWidth=3;c.beginPath();c.arc(mx,my,mr,0,6.2832);c.stroke();c.font='600 18px Pretendard Variable, system-ui';c.fillStyle='#d1d1d6';c.fillText('확대 '+Math.round((p.k==='sa'?24:40)/r)+'배',mx,my+mr+24)}});
    /* 계기판 */
    var dd=(idx<0&&!fly)?0:Math.max(0,cam+(1180-SX)/RS),dkm=dd*SUN_D/2,hx=W-40;c.textAlign='right';c.font='600 22px Pretendard Variable, system-ui';c.fillStyle='#a1a1a6';c.fillText('노란 원까지 태양 중심에서 거리',hx,100);
    c.font='700 34px Pretendard Variable, system-ui';c.fillStyle='#fff';c.fillText('태양 지름의 '+(dd/2).toFixed(dd<20?1:0)+'배',hx,140);
    c.font='600 22px Pretendard Variable, system-ui';c.fillStyle='#64D2FF';c.fillText('빛으로 '+light(dkm),hx,172);c.textAlign='left';
    if(fly){c.fillStyle='#FF9F0A';c.textAlign='right';c.fillText('▶ 실제 비율로 날아가는 중 · 텅 빈 우주',W-40,H-24);c.textAlign='left'}
    /* 아래 지도: 태양~해왕성 (실제 거리 비율) */
    var x0=760,x1=W-40,yy=36,Lm=DR[7];c.strokeStyle='#48484a';c.lineWidth=3;c.beginPath();c.moveTo(x0,yy);c.lineTo(x1,yy);c.stroke();c.fillStyle='#FFD60A';c.beginPath();c.arc(x0,yy,6,0,6.2832);c.fill();
    PL.forEach(function(p,i){var x=x0+DR[i]/Lm*(x1-x0);c.fillStyle=i===idx?'#FFD60A':'#64D2FF';c.fillRect(x-1.5,yy-10,3,20);if(i>3||i===2){c.font='600 16px Pretendard Variable, system-ui';c.textAlign='center';c.fillText(i===2?'지구':p.n,x,yy+30)}});
    var cx2=x0+Math.max(0,cam)/Lm*(x1-x0);c.fillStyle='#FF453A';c.beginPath();c.moveTo(cx2,yy-14);c.lineTo(cx2-7,yy-26);c.lineTo(cx2+7,yy-26);c.fill()}
  function loop(tt){if(!run)return;var dt=last?Math.min(.05,(tt-last)/1000):0;last=tt;t+=dt;
    if(fly){ft+=dt;var u=Math.min(1,ft/FD),prev=cam;cam=from+(to-from)*ease(u);spd=Math.abs(cam-prev)*RS/Math.max(dt,1e-3);if(u>=1){fly=false;spd=0;info()}}
    draw();rf=requestAnimationFrame(loop)}
  function start(){if(run)return;run=true;last=0;rf=requestAnimationFrame(loop)}
  function stop(){run=false;cancelAnimationFrame(rf)}
  $('#scGo').addEventListener('click',function(){if(fly)return;if(idx===7){cam=0;idx=-1}idx=(idx+1)%8;from=cam;to=DR[idx]-(1180-SX)/RS;if(idx===0)from=Math.min(from,0);ft=0;fly=true;
    $('#scGo').textContent=idx<7?'다음 행성으로':'처음부터 다시';if(idx===7){}start();info()});
  $('#scRe').addEventListener('click',function(){fly=false;cam=0;idx=-1;spd=0;$('#scGo').textContent='다음 행성으로 출발';info();draw()});
  info();draw();reg('sc-scale',{enter:start,leave:stop});
})();
}catch(e){console.warn(e)}
try{
/* 1. 분류 흐름도 */
(function(){var sv=$('#srSvg');if(!sv)return;
  /* 질문: [x,y,글, 예→, 아니요→] / 끝: [x,y,이름,색] */
  var Q={q1:[300,50,'스스로 빛을 내는가?','L_sun','q2'],q2:[300,175,'태양 주위를 공전하는가?','q3','L_sat'],q3:[300,300,'태양에 가까워지면 꼬리가 생기는가?','L_co','q4'],
    q4:[300,425,'모양이 둥근가?','q5','L_as'],q5:[300,550,'행성만큼 크고 무거운가?','L_pl','L_dw']};
  var L={L_sun:[760,50,'태양','#FF9F0A'],L_sat:[760,175,'위성','#8e8e93'],L_co:[760,300,'혜성','#0a84ff'],L_as:[760,425,'소행성','#a2845e'],L_pl:[1100,515,'행성','#30d158'],L_dw:[1100,600,'왜소 행성','#bf5af2']};
  var OB={'핼리 혜성':{a:{q1:0,q2:1,q3:1},w:'약 76년마다 태양에 다가오고, 가까워지면 꼬리가 생겨요.'},
    '명왕성':{a:{q1:0,q2:1,q3:0,q4:1,q5:0},w:'둥글지만 달보다도 작아요.'},
    '세레스':{a:{q1:0,q2:1,q3:0,q4:1,q5:0},w:'소행성이 많은 곳에 있지만 둥글어서 왜소 행성이에요.'},
    '달':{a:{q1:0,q2:0},w:'지구 주위를 공전해요.'},
    '이오':{a:{q1:0,q2:0},w:'목성 주위를 공전해요.'},
    '타이탄':{a:{q1:0,q2:0},w:'수성보다 크지만 토성 주위를 공전해요.'},
    '이토카와':{a:{q1:0,q2:1,q3:0,q4:0},w:'길이 약 500 m의 땅콩 모양이에요.'},
    '목성':{a:{q1:0,q2:1,q3:0,q4:1,q5:1},w:'태양계에서 가장 큰 행성이에요.'},
    '태양':{a:{q1:1},w:'태양계에서 스스로 빛을 내는 유일한 천체예요.'}};
  var cur=null,path=[],done=false;
  function box(x,y,w,h,t,fill,stroke,col,fs){return '<rect x="'+(x-w/2)+'" y="'+(y-h/2)+'" width="'+w+'" height="'+h+'" rx="18" fill="'+fill+'" stroke="'+stroke+'" stroke-width="4"/>'+TX(x,y+fs*.35,t,col,fs,'middle',700)}
  function draw(){var s='',on={};path.forEach(function(p){on[p]=1});
    function edge(a,b,lab,yes){var A=Q[a],B=Q[b]||L[b],hot=on[a]&&on[b],col=hot?'#0071e3':'#c7c7cc',d;
      if(Q[b])d='M'+A[0]+' '+(A[1]+36)+' L'+B[0]+' '+(B[1]-36);else if(B[0]===760)d='M'+(A[0]+230)+' '+A[1]+' L'+(B[0]-110)+' '+B[1];else d='M'+(A[0]+230)+' '+A[1]+' L'+(B[0]-260)+' '+A[1]+' L'+(B[0]-260)+' '+B[1]+' L'+(B[0]-110)+' '+B[1];
      var mx=Q[b]?A[0]+30:B[0]===760?A[0]+245:B[0]-250,my=Q[b]?(A[1]+B[1])/2+8:B[0]===760?A[1]-12:B[1]-12;
      return '<path d="'+d+'" stroke="'+col+'" stroke-width="'+(hot?7:4)+'" fill="none"/>'+TX(mx,my,lab,hot?'#0071e3':'#8e8e93',24,'start',700)}
    Object.keys(Q).forEach(function(k){var q=Q[k];s+=edge(k,q[3],'예',1)+edge(k,q[4],'아니요',0)});
    Object.keys(Q).forEach(function(k){var q=Q[k],h=on[k];s+=box(q[0],q[1],460,72,q[2],h?'#e8f2ff':'#fff',h?'#0071e3':'#d2d2d7','#1d1d1f',28)});
    Object.keys(L).forEach(function(k){var l=L[k],h=on[k];s+=box(l[0],l[1],220,72,l[2],h?l[3]:'#f5f5f7',l[3],h?'#fff':l[3],32)});
    if(path.length){var last=path[path.length-1],P=Q[last]||L[last];s+='<circle cx="'+(P[0]-(Q[last]?260:140))+'" cy="'+P[1]+'" r="16" fill="#FFD60A" stroke="#1d1d1f" stroke-width="3"/>'}
    sv.innerHTML=s}
  function nextQ(){if(!cur||done)return false;var last=path[path.length-1];if(!Q[last])return false;var ans=OB[cur].a[last],to=ans?Q[last][3]:Q[last][4];path.push(to);pop();
    if(L[to]){done=true;$('#srMsg').innerHTML='<b>'+cur+'</b> → <b style="color:'+L[to][3]+'">'+L[to][2]+'</b> · '+OB[cur].w}
    else $('#srMsg').innerHTML='<b>'+cur+'</b> · '+Q[last][2]+' <b>'+(ans?'예':'아니요')+'</b>';draw();return true}
  Object.keys(OB).forEach(function(n){var b=document.createElement('button');b.className='srchip';b.textContent=n;
    b.addEventListener('click',function(){cur=n;path=['q1'];done=false;$$('.srchip').forEach(function(x){x.classList.toggle('sel',x===b)});$('#srMsg').innerHTML='<b>'+n+'</b> · 첫 질문: 스스로 빛을 내는가? 예상해 보고 「다음 질문」을 눌러요.';draw()});$('#srPick').appendChild(b)});
  $('#srNext').addEventListener('click',nextQ);
  $('#srAll').addEventListener('click',function(){var n=0;(function f(){if(nextQ()&&n++<6)setTimeout(f,450)})()});
  draw();
})();
}catch(e){console.warn(e)}

try{
/* 확인 문제 · 혜성 꼬리 방향 */
(function(){var sv=$('#qcSvg');if(!sv)return;
  var s=starsSVG(1000,300,50,8)+sunSVG(140,150,70),cx=600,cy=150,toS=Math.atan2(150-cy,140-cx),away=toS+Math.PI,mv=-Math.PI/2+.25;
  s+='<path d="M380 290 Q 560 210 640 20" stroke="#7cc4ff" stroke-opacity=".4" stroke-dasharray="8 10" stroke-width="3" fill="none"/>';
  s+='<circle cx="'+cx+'" cy="'+cy+'" r="12" fill="#fff"/><circle cx="'+cx+'" cy="'+cy+'" r="24" fill="#cfefff" opacity=".3"/>';
  s+=AR(cx+75,cy+125,cx+97,cy+40,'#30d158',7)+TX(cx+112,cy+100,'움직이는 방향','#30d158',24,'start',700);
  function cand(ang,t){var L=100,x=cx+Math.cos(ang)*36,y=cy+Math.sin(ang)*36,ex=cx+Math.cos(ang)*L,ey=cy+Math.sin(ang)*L;
    return '<line x1="'+x+'" y1="'+y+'" x2="'+ex+'" y2="'+ey+'" stroke="#FFD60A" stroke-width="4" stroke-dasharray="10 8"/>'+TX(cx+Math.cos(ang)*(L+26),cy+Math.sin(ang)*(L+26)+11,t,'#FFD60A',32,'middle',700)}
  s+=cand(toS,'ㄱ')+cand(away,'ㄴ')+cand(mv+Math.PI,'ㄷ')+cand(mv,'ㄹ');
  sv.innerHTML=s})()}catch(e){console.warn(e)}
