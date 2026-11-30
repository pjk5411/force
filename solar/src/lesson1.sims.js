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
/* 1. 태양계 가족 (고르면 그림판) */
(function(){var pick=$('#mbPick');if(!pick)return;var W=1080,H=760;
  function T(x,y,t,c,s,a,w){return TX(x,y,t,c||'#f5f5f7',s||34,a||'start',w||500)}
  function lab(x,y,t){return TX(x,y,t,'#a1a1a6',22,'middle',600)}
  var D=[
   {k:'sun',btn:'태양',art:function(){return starsSVG(W,430,60,1)+sunSVG(540,250,150)+lab(540,445,'(태양 표면 그림은 3차시에 자세히)')},
    lines:['태양계에서 유일하게 스스로 빛을 내요.','태양계의 중심에 있고, 주로 수소와 헬륨으로 되어 있어요.','태양계 전체 질량의 대부분(약 99.8 %)을 차지해요.']},
   {k:'pl',btn:'행성',art:function(){var s=starsSVG(W,430,60,2),x=60;PL.forEach(function(p,i){var r=[12,22,23,15,58,50,34,33][i];x+=r+(i?18:0)+(p.k==='sa'?68:0);s+=planetSVG(p.k,x,230,r)+lab(x,230+Math.max(r,30)+40,p.n);x+=r+(p.k==='sa'?68:0)});return s},
    lines:['태양 주위를 공전해요.','모양이 둥글고, 크기와 질량이 커요.','수성부터 해왕성까지 모두 8개예요.']},
   {k:'dw',btn:'왜소 행성',art:function(){var s=starsSVG(W,430,60,3);
      s+=moonSVG(250,230,104,'#b8b5ae')+lab(250,375,'달 (지름 약 3500 km)')+moonSVG(560,240,71,'#c9b39a')+lab(560,375,'명왕성 (약 2400 km)')+moonSVG(820,256,28,'#9c968e')+lab(820,375,'세레스 (약 940 km)');
      return s+TX(540,60,'같은 비율로 그렸어요','#FFD60A',26,'middle',700)},
    lines:['태양 주위를 공전하고, 모양이 둥글어요.','하지만 행성보다 질량과 크기가 훨씬 작아요.','명왕성은 지구의 위성인 달보다도 작아요.']},
   {k:'as',btn:'소행성',art:function(){var s=starsSVG(W,430,60,4)+rockSVG(260,220,90,2,'#8a7f74')+rockSVG(560,250,55,7,'#7d7268')+rockSVG(790,200,38,11,'#968a7e')+rockSVG(900,300,24,5,'#8a7f74');
      return s+lab(540,400,'모양이 울퉁불퉁하고 크기가 제각각이에요')},
    lines:['주로 화성과 목성의 공전 궤도 사이에서 태양 주위를 공전해요.','크기가 작고, 모양이 불규칙해요.']},
   {k:'co',btn:'혜성',art:function(){var s=starsSVG(W,430,60,5),SX=157,SY=215;s+=sunSVG(SX,SY,40);
      s+='<ellipse cx="560" cy="'+SY+'" rx="430" ry="150" stroke="#7cc4ff" stroke-opacity=".35" stroke-dasharray="8 10" stroke-width="3" fill="none"/>';
      [2.3,1.4,0.3].forEach(function(E){var x=560+430*Math.cos(E),y=SY+150*Math.sin(E),a=Math.atan2(y-SY,x-SX),d=Math.hypot(x-SX,y-SY);s+=cometSVG(x,y,a,Math.min(170,30+3.5e6/(d*d)),20)});
      return s+TX(1040,60,'꼬리는 늘 태양 반대쪽 · 태양에 가까울수록 길어요','#a1a1a6',22,'end',600)},
    lines:['얼음과 먼지로 되어 있어요.','대부분 태양 주위를 긴 타원 궤도로 공전해요.','태양에 가까워지면 태양 반대쪽으로 꼬리가 생겨요.']},
   {k:'sat',btn:'위성',art:function(){var s=starsSVG(W,430,60,6);
      s+='<circle cx="260" cy="230" r="120" stroke="#fff" stroke-opacity=".25" stroke-width="2" fill="none"/>'+planetSVG('ea',260,230,48)+moonSVG(260+120*Math.cos(-.6),230+120*Math.sin(-.6),14)+lab(260,400,'지구와 달');
      s+=planetSVG('ju',760,220,52);[[78,'이오'],[102,'유로파'],[128,'가니메데'],[158,'칼리스토']].forEach(function(q,i){var a=-2.4+i*1.25;s+='<circle cx="760" cy="220" r="'+q[0]+'" stroke="#fff" stroke-opacity=".18" stroke-width="2" fill="none"/>'+moonSVG(760+q[0]*Math.cos(a),220+q[0]*Math.sin(a),7+i%2*2,'#c9b98f')});
      return s+lab(760,400,'목성과 큰 위성 4개')},
    lines:['행성 주위를 공전해요. 달은 지구의 위성이에요.','스스로 빛을 내지 못하고 햇빛을 반사해요.','수성과 금성을 뺀 행성들은 위성을 가지고 있어요.']}];
  var out='';D.forEach(function(d){var b=document.createElement('button');b.className='pick';b.dataset.pick=d.k;b.textContent=d.btn;pick.appendChild(b);
    var s='<svg viewBox="0 0 '+W+' '+H+'" width="'+W+'" height="'+H+'"><rect width="'+W+'" height="440" fill="#000"/><defs><clipPath id="ac'+d.k+'"><rect width="'+W+'" height="440"/></clipPath></defs><g clip-path="url(#ac'+d.k+')">'+d.art()+'</g>'+TX(40,70,d.btn,'#f5f5f7',48,'start',700);
    d.lines.forEach(function(l,i){s+=T(60,520+i*62,'· '+l)});out+='<div class="panel" data-panel="'+d.k+'">'+s+'</svg></div>'});
  $('#mbPanels').insertAdjacentHTML('beforeend',out);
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
/* 1. 축소 모형: 실제 지름 · 평균 거리를 같은 비율로 */
(function(){var sv=$('#scSvg');if(!sv)return;
  var BALL=[['탁구공',4],['축구공',22],['짐볼',65]],b=1;
  BALL.forEach(function(q,i){var bt=document.createElement('button');bt.className='btn ghost ball'+(i===b?' sel':'');bt.textContent=q[0]+' ('+q[1]+' cm)';
    bt.addEventListener('click',function(){b=i;$$('.ball').forEach(function(x,j){x.classList.toggle('sel',j===i)});draw()});$('#scPick').appendChild(bt)});
  function size(mm){if(mm<0.3)return '먼지 알갱이';if(mm<0.8)return '모래알';if(mm<1.6)return '깨';if(mm<3)return '좁쌀';if(mm<6)return '콩';if(mm<13)return '구슬';if(mm<30)return '탁구공보다 작은 공';return '탁구공 이상'}
  function len(m){return m<1?(m*100).toFixed(0)+' cm':m<10?m.toFixed(1)+' m':m.toFixed(0)+' m'}
  function draw(){var D=BALL[b][1]/100,k=D/SUN_D,s='<rect width="1680" height="660" rx="20" fill="#1c1c1e"/>';
    s+=TX(40,56,'행성','#a1a1a6',24,'start')+TX(250,56,'모형 지름','#a1a1a6',24,'start')+TX(470,56,'비슷한 크기','#a1a1a6',24,'start')+TX(760,56,'태양에서 거리','#a1a1a6',24,'start');
    PL.forEach(function(p,i){var y=96+i*40,mm=p.d*k*1000,m=p.a*AU_KM*k;
      s+=TX(40,y,p.n,'#f5f5f7',28,'start',700)+TX(250,y,(mm<1?mm.toFixed(2):mm.toFixed(1))+' mm','#64D2FF',28,'start',600)+TX(470,y,size(mm),'#f5f5f7',26,'start',500)+TX(760,y,len(m),'#FFD60A',28,'start',700)});
    /* 실제 비율 거리 줄 */
    var max=PL[7].a*AU_KM*k,X0=60,X1=1620,yA=455,yB=585;
    function line(y,lim,lab){var t='<line x1="'+X0+'" y1="'+y+'" x2="'+X1+'" y2="'+y+'" stroke="#48484a" stroke-width="3"/>'+TX(X0,y-46,lab,'#a1a1a6',22,'start');
      t+='<circle cx="'+X0+'" cy="'+y+'" r="'+Math.max(3,D/2/lim*(X1-X0))+'" fill="#FFD60A"/>';
      PL.forEach(function(p,i){var m=p.a*AU_KM*k;if(m>lim*1.001)return;var x=X0+m/lim*(X1-X0),far=lim>PL[4].a*AU_KM*k;t+='<line x1="'+x+'" y1="'+(y-14)+'" x2="'+x+'" y2="'+(y+14)+'" stroke="#64D2FF" stroke-width="3"/>'+(far&&i<4?(i===1?TX(x+20,y+40,'수성~화성','#d1d1d6',20):''):TX(x,y+40,p.n,'#d1d1d6',20))});
      return t+TX(X1,y-46,len(lim),'#a1a1a6',22,'end')}
    s+=line(yA,max,'태양부터 해왕성까지 (실제 비율 · 행성은 너무 작아 눈금으로만 표시)');
    s+=line(yB,PL[3].a*AU_KM*k*1.05,'크게 확대: 태양부터 화성까지');
    s+=TX(1640,56,'운동장 한 바퀴(200 m)의 약 '+(max/200).toFixed(1)+'배','#FF9F0A',24,'end',700);
    sv.innerHTML=s}
  draw();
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
  var s=starsSVG(1000,300,50,8)+sunSVG(140,150,70),cx=600,cy=170,toS=Math.atan2(150-cy,140-cx),away=toS+Math.PI,mv=-Math.PI/2+.25;
  s+='<path d="M380 290 Q 560 230 640 40" stroke="#7cc4ff" stroke-opacity=".4" stroke-dasharray="8 10" stroke-width="3" fill="none"/>';
  s+='<circle cx="'+cx+'" cy="'+cy+'" r="12" fill="#fff"/><circle cx="'+cx+'" cy="'+cy+'" r="24" fill="#cfefff" opacity=".3"/>';
  s+=AR(cx+70,cy+125,cx+92,cy+40,'#30d158',7)+TX(cx+108,cy+100,'움직이는 방향','#30d158',22,'start');
  function cand(ang,t){var L=120,x=cx+Math.cos(ang)*36,y=cy+Math.sin(ang)*36,ex=cx+Math.cos(ang)*L,ey=cy+Math.sin(ang)*L;
    return '<line x1="'+x+'" y1="'+y+'" x2="'+ex+'" y2="'+ey+'" stroke="#FFD60A" stroke-width="4" stroke-dasharray="10 8"/>'+TX(cx+Math.cos(ang)*(L+28),cy+Math.sin(ang)*(L+28)+10,t,'#FFD60A',30,'middle',700)}
  s+=cand(toS,'ㄱ')+cand(away,'ㄴ')+cand(mv+Math.PI,'ㄷ')+cand(mv,'ㄹ');
  sv.innerHTML=s})()}catch(e){console.warn(e)}
