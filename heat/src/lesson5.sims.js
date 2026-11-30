/* ============================================================
   열 5차시 · 열의 이동 정리와 단열
   보온병 식는 모형: C dT/dt = −(G마개 + G벽 + G복사)(T − 20), C = 0.5 kg × 4186 J/(kg·K)
   G(W/K): 마개 닫음 0.02 / 엶 0.8 · 진공 0.008 / 공기 0.25 · 은색 면 0.006 / 없음 0.30
   (모두 켜면 6시간 뒤 약 69 ℃: 실제 보온병 성능과 비슷하게 맞춤)
   ============================================================ */
function flaskSVG(o){o=o||{};var x=o.x||0,y=o.y||0,s='';
  var vac=o.vac!==false,mir=o.mir!==false,cap=o.cap!==false;
  s+='<g transform="translate('+x+','+y+')">';
  s+='<rect x="40" y="90" width="320" height="600" rx="50" fill="#5e6670"/>';
  s+='<rect x="62" y="112" width="276" height="556" rx="40" fill="'+(vac?'#0b0b12':'#33404d')+'"'+(mir?' stroke="#e8e8ea" stroke-width="6"':'')+'/>';
  if(!vac)for(var i=0;i<40;i++)s+='<circle cx="'+(68+(i*37)%14+(i%2?262:0))+'" cy="'+(130+i*13)+'" r="3" fill="#9fb4c8"/>';
  s+='<rect x="84" y="134" width="232" height="512" rx="30" fill="'+(mir?'url(#mirG)':'#7a7f86')+'"/>';
  s+='<rect x="98" y="220" width="204" height="412" rx="22" fill="#c0392b" opacity=".85"/>';
  s+='<defs><linearGradient id="mirG" x1="0" x2="1"><stop offset="0" stop-color="#e8e8ea"/><stop offset=".5" stop-color="#ffffff"/><stop offset="1" stop-color="#bfc3c8"/></linearGradient></defs>';
  if(cap)s+='<rect x="110" y="40" width="180" height="110" rx="20" fill="#2c2c2e" stroke="#8e8e93" stroke-width="3"/>';
  s+='</g>';return s}











try{(function(){var sv=$('#qtSvg');if(!sv)return;
  var s='<g transform="translate(250,-10) scale(.45)">'+flaskSVG({})+'</g>';
  s+='<line x1="290" y1="140" x2="150" y2="110" stroke="#FFD60A" stroke-width="3"/>'+TX(120,118,'A 진공층','#FFD60A',28,'end');
  s+='<line x1="300" y1="210" x2="150" y2="230" stroke="#FFD60A" stroke-width="3"/>'+TX(120,238,'B 은색 면','#FFD60A',28,'end');
  s+='<line x1="350" y1="30" x2="520" y2="40" stroke="#FFD60A" stroke-width="3"/>'+TX(530,48,'C 마개','#FFD60A',28,'start');
  sv.innerHTML=s})()}catch(e){console.warn(e)}

/* ---------- 마우스·손가락 좌표를 캔버스 좌표로 ---------- */
function cvPt(cv,e,W,H){var r=cv.getBoundingClientRect(),p=e.touches?e.touches[0]:e;return {x:(p.clientX-r.left)*W/r.width,y:(p.clientY-r.top)*H/r.height}}
function skin(c,x,y,w,h){var g=c.createLinearGradient(x,y,x+w,y+h);g.addColorStop(0,'#f2c194');g.addColorStop(1,'#cf8f5c');return g}
/* 실제 비율의 손 (손바닥이 오른쪽을 향함) */
function hand(c,x,y,s){c.save();c.translate(x,y);c.scale(s,s);var g=skin(c,-60,-90,120,180);
  rr(c,-260,-34,200,68,24,'#3a5ea8');rr(c,-80,-30,30,60,10,'#2e4c8a');
  c.fillStyle=g;c.beginPath();c.roundRect(-55,-52,78,104,26);c.fill();
  [[-44,8],[-20,9],[4,9],[28,8]].forEach(function(f,i){c.beginPath();c.roundRect(f[0]-f[1],-52-[34,44,42,32][i],f[1]*2,[40,50,48,38][i],f[1]);c.fill()});
  c.save();c.translate(-50,10);c.rotate(-.9);c.beginPath();c.roundRect(-9,-52,18,52,9);c.fill();c.restore();
  c.strokeStyle='rgba(120,60,30,.35)';c.lineWidth=2;c.beginPath();c.moveTo(-30,0);c.quadraticCurveTo(0,10,18,-10);c.stroke();c.restore()}
/* 금속 냄비 (몸통 3D 음영) */
function pot(c,x0,x1,y0,y1,waterCol,o){o=o||{};var cx=(x0+x1)/2,rx=(x1-x0)/2,ry=rx*.16;
  var g=c.createLinearGradient(x0,0,x1,0);g.addColorStop(0,'#5d636a');g.addColorStop(.25,'#d6dade');g.addColorStop(.55,'#9aa1a8');g.addColorStop(1,'#4d5258');
  c.fillStyle=g;c.beginPath();c.moveTo(x0,y0);c.lineTo(x0,y1-ry);c.ellipse(cx,y1-ry,rx,ry,0,Math.PI,0,true);c.lineTo(x1,y0);c.closePath();c.fill();
  /* 손잡이(금속) */if(o.handle!==false){var hg=c.createLinearGradient(0,y0+30,0,y0+56);hg.addColorStop(0,'#c9ced3');hg.addColorStop(1,'#62686e');c.fillStyle=hg;c.beginPath();c.roundRect(x1-6,y0+30,o.hl||260,26,12);c.fill();c.fillStyle='#2c2c2e';c.beginPath();c.roundRect(x1+(o.hl||260)-110,y0+28,110,30,14);c.fill()}
  c.fillStyle='#454a50';c.beginPath();c.ellipse(cx,y0,rx,ry,0,0,6.2832);c.fill();
  c.fillStyle=waterCol||'#2f6fae';c.beginPath();c.ellipse(cx,y0+8,rx-14,ry-5,0,0,6.2832);c.fill();
  c.strokeStyle='#e4e7ea';c.lineWidth=3;c.beginPath();c.ellipse(cx,y0,rx,ry,0,0,6.2832);c.stroke()}
function gasFlames(c,cx,y,n,pw,t){for(var i=0;i<n;i++){var a=(i/n-.5)*1,x=cx+a*260,h=(24+14*pw)*(1+.15*Math.sin(t*25+i*2));var g=c.createLinearGradient(0,y,0,y-h);g.addColorStop(0,'rgba(60,120,255,.95)');g.addColorStop(.6,'rgba(120,190,255,.8)');g.addColorStop(1,'rgba(160,210,255,0)');c.fillStyle=g;c.beginPath();c.moveTo(x-9,y);c.quadraticCurveTo(x,y-h*1.4,x+9,y);c.fill()}}

try{
/* 5. 냄비 하나에 세 가지 · 불 켜기와 세기, 눌러서 확대 */
(function(){var cv=$('#p3Cv');if(!cv)return;
  var W=1100,H=790,c=hiDPI(cv,W,H),fire=false,pw=2,Tw=20,mode='',t=0,run=false,rf=0,NR=14,rod=[],F=null;
  var X0=330,X1=650,Y0=420,Y1=640,STOVE=670;
  function reset(){rod=[];for(var i=0;i<NR;i++)rod.push(20);F=new Fluid(34,26,{T0:Tw,buoy:.05,kappa:.05,damp:.02});F.seed(140)}reset();
  function zoomFrame(ox,oy,title){var zx=860,zy=200,R=180;c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=3;c.beginPath();c.moveTo(ox,oy);c.lineTo(zx-R*.6,zy+R*.8);c.moveTo(ox,oy);c.lineTo(zx+R*.2,zy+R*.98);c.stroke();
    c.save();c.beginPath();c.arc(zx,zy,R,0,6.2832);c.clip();c.fillStyle='#101014';c.fillRect(zx-R,zy-R,2*R,2*R);return {zx:zx,zy:zy,R:R,end:function(){c.restore();c.strokeStyle='#d2d2d7';c.lineWidth=6;c.beginPath();c.arc(zx,zy,R,0,6.2832);c.stroke();label(c,title,zx,zy+R+34,'#f5f5f7',24)}}}
  function draw(){c.clearRect(0,0,W,H);c.fillStyle='#1a1a1e';c.fillRect(0,0,W,H);
    /* 가스레인지 */rr(c,200,STOVE,580,90,16,'#2c2c2e');rr(c,200,STOVE,580,12,6,'#48484a');rr(c,400,STOVE-14,180,14,6,'#1c1c1e');
    if(fire)gasFlames(c,490,STOVE-12,9,pw,t);
    pot(c,X0,X1,Y0,Y1,tColor(Tw,15,100),{hl:300});
    if(Tw>70)steam(c,490,Y0-30,t,3,'rgba(255,255,255,'+(.15+.3*(Tw-70)/30)+')');
    hand(c,190,520,1.05);
    label(c,'냄비 손잡이 · 물 · 손을 눌러 보세요',W/2,H-14,'#a1a1a6',24);
    if(!fire&&mode)label(c,'불을 켜 보세요',490,330,'#FF9F0A',30);
    if(mode==='handle'){var z=zoomFrame(860,Y0+44,'냄비 금속 속 입자 (확대)');
      for(var r=0;r<4;r++)for(var i=0;i<NR;i++){var T=rod[i],A=1.5+9*(T-20)/130,x=z.zx-z.R+30+i*24+A*Math.sin(t*15+i*1.7+r),y=z.zy-60+r*40+A*Math.cos(t*13+i+r*2);dot(c,x,y,10,tCol2(T,20,150))}
      label(c,'바닥 쪽',z.zx-z.R+70,z.zy+110,'#FF9F0A',20);label(c,'손잡이 쪽',z.zx+z.R-80,z.zy+110,'#a1a1a6',20);z.end()}
    if(mode==='water'){var z2=zoomFrame(490,520,'냄비 속 물 (확대) · 점: 물 입자 무리');var CW=2*z2.R/34,CH=2*z2.R/26;
      for(var j=0;j<26;j++)for(var i2=0;i2<34;i2++){c.globalAlpha=.4;c.fillStyle=tColor(F.T[j*34+i2],15,100);c.fillRect(z2.zx-z2.R+i2*CW,z2.zy-z2.R+j*CH,CW+.5,CH+.5)}c.globalAlpha=1;
      F.tr.forEach(function(q){dot(c,z2.zx-z2.R+q[0]*CW,z2.zy-z2.R+q[1]*CH,5,tCol2(F.samp(F.T,q[0],q[1]),Tw-5,Tw+20))});z2.end()}
    if(mode==='hand'){var n=fire||Tw>30?Math.max(1,Math.round(1+4*(Tw-20)/80)):0;for(var k=0;k<n;k++){var yy=440+k*36;emWave(c,X0-10,yy,250,yy+(520-yy)*.3,t,'#FFD60A',6+4*(Tw-20)/80,34,.9)}
      label(c,'복사 (전자기파)',300,400,'#FFD60A',28);label(c,n?'손이 따뜻해져요':'',190,630,'#FFD60A',24)}}
  function loop(ts){var last=loop.l||ts,dt=Math.min(.05,(ts-last)/1000);loop.l=ts;if(!run)return;t+=dt;
    /* 물 0.4 kg, 시간 몇 배 빠르게: 불 세기 1·2·3 → 데우는 빠르기 */
    Tw+=dt*((fire?[0,1.2,2.4,3.6][pw]:0)*(Tw<100?1:0)-.012*(Tw-20));Tw=Math.min(100,Tw);
    var src=fire?20+[0,60,100,140][pw]:Math.max(20,rod[0]-dt*5);
    for(var k=0;k<6;k++){var h=dt/6,N=rod.slice();for(var i=0;i<NR;i++){var L=i?rod[i-1]:src,R=i<NR-1?rod[i+1]:rod[i];N[i]=rod[i]+h*(2.5*(L-2*rod[i]+R)-.02*(rod[i]-20))}rod=N}
    F.heat=fire?[[10,23,24,25,Tw+12+6*pw,.4*pw]]:[];F.heat.push([0,33,0,0,Tw-3,.08]);if(mode==='water')F.step(.12+.06*pw);
    $('#p3T').textContent=Tw.toFixed(0)+' ℃';draw();rf=requestAnimationFrame(loop)}
  cv.addEventListener('click',function(e){var p=cvPt(cv,e,W,H);
    if(p.x>X1&&p.x<X1+310&&p.y>Y0+10&&p.y<Y0+80)mode='handle';else if(p.x>X0&&p.x<X1&&p.y>Y0-30&&p.y<Y1)mode='water';else if(p.x<300&&p.y>400&&p.y<620)mode='hand'});
  $('#p3Fire').addEventListener('click',function(){fire=!fire;this.textContent=fire?'불 끄기':'🔥 불 켜기';this.className='btn'+(fire?' ghost':'')});
  $('#p3Pow').addEventListener('input',function(){pw=+this.value;$('#p3PowT').textContent=['','약','중','강'][pw]});
  reg('sc-pot3',{enter:function(){run=true;loop.l=0;rf=requestAnimationFrame(loop)},leave:function(){run=false;cancelAnimationFrame(rf)}});draw();
})();
}catch(e){console.warn(e)}

try{
/* 5. 보온병 · 오른쪽 절반을 자른 3D 모습 + 식는 그래프 (실제 보온병 빠르기) */
(function(){var G=$('#flG');if(!G)return;
  var W=668,H=468,c=hiDPI(G,W,H),st={vac:true,mir:true,cap:true},C=0.5*4186,hr=0,run=false,rf=0,t=0;
  var cv=$('#flCv'),FW=470,FH=780,f=hiDPI(cv,FW,FH);
  function Gt(o){return (o.cap?.02:.8)+(o.vac?.008:.25)+(o.mir?.006:.30)}
  function Tat(g,h){return 20+70*Math.exp(-g*h*3600/C)}
  function X(h){return 70+h/12*(W-100)}function Y(T){return H-50-(T-20)/70*(H-90)}
  function graph(){c.clearRect(0,0,W,H);c.strokeStyle='#48484a';c.lineWidth=1;c.fillStyle='#a1a1a6';c.font='600 18px Pretendard Variable, system-ui';
    for(var T=20;T<=90;T+=10){c.beginPath();c.moveTo(70,Y(T));c.lineTo(W-30,Y(T));c.stroke();c.textAlign='right';c.fillText(T,60,Y(T)+6)}
    for(var h=0;h<=12;h+=2){c.textAlign='center';c.fillText(h,X(h),H-24)}c.fillText('시간(h)',W-60,H-4);c.textAlign='left';c.fillText('온도(℃)',8,24);
    function curve(g,col,dash){c.strokeStyle=col;c.lineWidth=5;c.setLineDash(dash||[]);c.beginPath();for(var k=0;k<=120;k++){var h=k/10;k?c.lineTo(X(h),Y(Tat(g,h))):c.moveTo(X(h),Y(Tat(g,h)))}c.stroke();c.setLineDash([])}
    curve(1.2,'#8e8e93',[10,8]);curve(Gt(st),'#FF6A3D');
    c.fillStyle='#8e8e93';c.textAlign='left';c.fillText('보통 머그잔',X(.5),Y(28));c.fillStyle='#FF6A3D';c.fillText('보온병',X(9),Y(Tat(Gt(st),9))-12);
    dot(c,X(hr),Y(Tat(Gt(st),hr)),9,'#FFD60A');label(c,hr.toFixed(1)+' h',X(hr),Y(Tat(Gt(st),hr))-18,'#FFD60A',18);
    $('#flT6').textContent=Tat(Gt(st),6).toFixed(0)+' ℃'}
  /* 보온병 그림: 중심 cx, 바깥 벽 x 40~320 */
  var cx=180,OX0=40,OX1=320,TOP=170,BOT=720,ry=34,ow=12,gap=34,iw=8;
  function flask(){var c=f;c.clearRect(0,0,FW,FH);var Tn=Tat(Gt(st),hr);
    var IX1=OX1-ow-gap,WX1=IX1-iw,IB=BOT-ow-gap,WB=IB-iw;
    /* 왼쪽 절반: 바깥 모습 */var g=c.createLinearGradient(OX0,0,cx,0);g.addColorStop(0,'#3b4148');g.addColorStop(.35,'#b8bfc6');g.addColorStop(1,'#7d858d');
    c.fillStyle=g;c.beginPath();c.moveTo(cx,TOP);c.lineTo(OX0+20,TOP);c.quadraticCurveTo(OX0,TOP,OX0,TOP+30);c.lineTo(OX0,BOT-10);c.ellipse(cx,BOT-10,cx-OX0,ry,0,Math.PI,Math.PI/2,true);c.closePath();c.fill();
    /* 오른쪽 절반: 자른 면 */
    var sg=c.createLinearGradient(cx,0,OX1,0);sg.addColorStop(0,'#5d646b');sg.addColorStop(1,'#3d4248');c.fillStyle=sg;c.fillRect(cx,TOP,OX1-cx,BOT-TOP);
    c.fillStyle=st.vac?'#07070c':'#23303c';c.fillRect(cx,TOP+20,OX1-ow-cx,BOT-ow-TOP-20);
    c.fillStyle='#9aa1a8';c.fillRect(cx,TOP+20,IX1-cx,IB-TOP-20);
    c.fillStyle=tColor(Tn,15,95);c.fillRect(cx,TOP+70,WX1-cx,WB-TOP-70);
    if(st.mir){c.fillStyle='#f4f4f6';c.fillRect(IX1-3,TOP+20,4,IB-TOP-20);c.fillRect(cx,IB-3,IX1-cx,4);c.fillRect(OX1-ow-1,TOP+20,4,BOT-ow-TOP-20);c.fillRect(cx,BOT-ow-1,OX1-ow-cx,4)}
    /* 물 입자: 바깥쪽 벽에서 식어 내려오고 가운데로 올라오는 느린 흐름 (식는 빠르기에 비례) */
    var sp=Math.min(1,Gt(st)/.6)*.5+.05;for(var i=0;i<26;i++){var ph=(t*sp*.25+i/26)%1,a=ph*6.2832,xr=(WX1-cx-24)/2,yr=(WB-TOP-110)/2,x=cx+12+xr+xr*Math.cos(a)*(.4+.6*((i*37)%10)/10),y=TOP+70+20+yr-yr*Math.sin(a)*(.5+.5*((i*53)%10)/10);dot(c,x,y,6,tCol2(Math.cos(a)>0?Tn-2:Tn,Tn-6,Tn+2))}
    /* 벽 사이 */
    if(!st.vac){for(var k=0;k<14;k++){var a2=Math.sin(k*12.9898)*43758.5;a2-=Math.floor(a2);var px=IX1+5+tri(a2*(gap-10)+t*60*(k%2?1:-1),gap-10),py=TOP+30+tri(a2*600+t*(30+k*3),BOT-TOP-ow-60);dot(c,px,py,4,tCol2(px<IX1+gap/2?Tn:30,20,90))}
      label(c,'공기',OX1+22,TOP+300,'#9fb4c8',20,'left')}else label(c,'진공',OX1+22,TOP+300,'#a1a1a6',20,'left');
    /* 복사: 안쪽 벽에서 바깥으로. 은색 면이면 되돌아옴 */
    for(var w=0;w<3;w++){var yy=TOP+200+w*150;if(st.mir){emWave(c,WX1-30,yy,OX1-ow-4,yy+10,t+w,'#FFD60A',5,22,.9);emWave(c,OX1-ow-4,yy+10,WX1-40,yy+24,t+w+.3,'#FFD60A',5,22,.5)}else emWave(c,WX1-30,yy,FW-10,yy+16,t+w,'#FFD60A',6,22,.9)}
    /* 입구와 마개 */
    var ny=TOP;if(st.cap){var cg=c.createLinearGradient(cx-100,0,cx+100,0);cg.addColorStop(0,'#1c1c1e');cg.addColorStop(.4,'#5a5a5e');cg.addColorStop(1,'#1c1c1e');c.fillStyle=cg;c.beginPath();c.roundRect(cx-100,ny-110,200,120,18);c.fill();c.fillStyle='#48484a';c.beginPath();c.ellipse(cx,ny-110,100,18,0,0,6.2832);c.fill();label(c,'마개',OX1+22,ny-50,'#a1a1a6',20,'left')}
    else{c.fillStyle='#454a50';c.beginPath();c.ellipse(cx,ny,cx-OX0-6,ry*.8,0,Math.PI,0);c.fill();c.fillStyle='#111';c.beginPath();c.ellipse(cx,ny,(cx-OX0)-30,ry*.55,0,0,6.2832);c.fill();
      for(var s2=0;s2<16;s2++){var ph2=(t*.45+s2/16)%1;c.globalAlpha=.6*(1-ph2);dot(c,cx-60+((s2*29)%120)+10*Math.sin(t*2+s2),ny-ph2*170,5+6*ph2,'rgba(255,255,255,.8)')}c.globalAlpha=1;label(c,'김·더운 공기',cx,ny-180,'#30D158',22)}
    if(st.mir)label(c,'은색 면',OX1+22,TOP+460,'#f4f4f6',20,'left');
    label(c,Tn.toFixed(0)+' ℃',cx+60,TOP+120,'#fff',28)}
  function loop(ts){var last=loop.l||ts,dt=Math.min(.05,(ts-last)/1000);loop.l=ts;if(!run)return;t+=dt;hr=(hr+dt*12/16)%12;graph();flask();rf=requestAnimationFrame(loop)}
  [['flVac','vac'],['flMir','mir'],['flCap','cap']].forEach(function(p){$('#'+p[0]).addEventListener('click',function(){st[p[1]]=!st[p[1]];this.classList.toggle('on',st[p[1]])})});
  reg('sc-flask',{enter:function(){run=true;loop.l=0;rf=requestAnimationFrame(loop)},leave:function(){run=false;cancelAnimationFrame(rf)}});graph();flask();
})();
}catch(e){console.warn(e)}

/* ---------- 골라 보는 모션: 왼쪽(뜨거운 쪽) → 가운데(막는 것) → 오른쪽 · 입자 흔들림 = 온도, 물결 = 복사 ----------
   k:[왼,가운데,오른] 전도 빠르기(0 = 진공), rad:'refl'(되돌림) 'pass'(그대로 지나감) 'layers'(여러 겹마다 되돌림) '', trap: 가운데에 갇힌 공기 방울, flow: 가운데로 물이 흘러 열을 나름 */
function motionPicks(pick,panels,D){var W=1080,H=760,cv=document.createElement('canvas');cv.className='pbx';cv.style.position='absolute';cv.style.left='0';cv.style.top='0';panels.appendChild(cv);
  var c=hiDPI(cv,W,H),cur=null,T=[],t=0,run=false,rf=0,BX=[[60,330],[360,700],[730,1020]],N=[7,9,7];
  D.forEach(function(d){var b=document.createElement('button');b.className='pick';b.textContent=d.btn;pick.appendChild(b);
    b.addEventListener('click',function(){$$('.pick',pick).forEach(function(x){x.classList.toggle('sel',x===b)});var h=panels.querySelector('.pickhint');if(h)h.style.display='none';cur=d;t=0;T=[];for(var i=0;i<23;i++)T.push(i<7?1:0)})});
  function seg(i){return i<7?0:i<16?1:2}
  function step(dt){var k=cur.k;for(var s=0;s<8;s++){var h=dt/8,M=T.slice();for(var i=0;i<23;i++){if(i<7){M[i]=1;continue}var a=k[seg(i)],L=i?Math.min(a,k[seg(i-1)]):0,R=i<22?Math.min(a,k[seg(i+1)]):0;M[i]=T[i]+h*4*(L*(T[i-1]-T[i])+R*((i<22?T[i+1]:T[i])-T[i]))-h*.05*T[i]}
    if(cur.flow){M[22]=Math.max(0,M[22]-h*1)}T=M}
    if(cur.rad==='pass'||cur.rad==='heatR')T[22]=Math.min(1,T[22]+dt*.15)}
  function draw(){c.clearRect(0,0,W,H);if(!cur)return;
    label(c,cur.btn,40,60,'#f5f5f7',38,'left');var bx=0;(cur.how||[]).forEach(function(w){var col={'전도':'#FF9F0A','대류':'#30D158','복사':'#FFD60A','단열':'#64D2FF'}[w]||'#fff';rr(c,W-40-(bx+1)*120,24,108,46,23,col);label(c,w,W-40-(bx+1)*120+54,57,'#000',24);bx++});
    cur.path.forEach(function(p,i){var x0=BX[i][0],x1=BX[i][1],vac=i===1&&cur.k[1]===0;rr(c,x0,130,x1-x0,300,22,vac?'#0b0b14':p[1]);if(vac){c.strokeStyle='#48484a';c.lineWidth=3;c.setLineDash([10,8]);c.beginPath();c.roundRect(x0,130,x1-x0,300,22);c.stroke();c.setLineDash([])}
      p[0].split('|').forEach(function(s,k,a){label(c,s,(x0+x1)/2,470+k*32,'#d1d1d6',24)})});
    if(cur.trap)for(var b=0;b<14;b++){var x=380+(b%5)*64+6*Math.sin(t*3+b),y=160+Math.floor(b/5)*90+6*Math.cos(t*2.6+b);c.strokeStyle='rgba(255,255,255,.6)';c.lineWidth=2;c.beginPath();c.arc(x,y,20,0,6.2832);c.stroke();for(var q=0;q<3;q++)dot(c,x+12*Math.sin(t*9+q*2+b),y+12*Math.cos(t*8+q*3+b),3,'#9fb4c8')}
    for(var i=0;i<23;i++){var sg=seg(i),k=sg?(sg===1?i-7:i-16):i,n=N[sg],x0=BX[sg][0],x1=BX[sg][1],x=x0+(k+.5)*(x1-x0)/n;if(sg===1&&(cur.k[1]===0||cur.trap||cur.flow))continue;
      for(var r=0;r<4;r++){var A=1+9*T[i],px=x+A*Math.sin(t*15+i*1.7+r*2),py=175+r*68+A*Math.cos(t*13+i+r);dot(c,px,py,11,tCol2(T[i],0,1))}}
    if(cur.flow){for(var f2=0;f2<18;f2++){var ph=(t*.25+f2/18)%1,yy=170+ph*220;c.globalAlpha=1;dot(c,400+(f2%3)*120+10*Math.sin(t*3+f2),yy,9,tCol2(.8-ph*.7,0,1))}c.fillStyle='rgba(47,111,174,.35)';[380,500,620].forEach(function(x){c.fillRect(x+6,140,28,280)})}
    if(cur.rad){for(var w=0;w<3;w++){var y=190+w*90;if(cur.rad==='refl'){emWave(c,200,y,BX[1][0]+8,y,t+w*.3,'#FFD60A',7,30,.95);emWave(c,BX[1][0]+8,y+14,200,y+28,t+w*.3+.2,'#FFD60A',7,30,.5)}
      else if(cur.rad==='layers'){for(var L=0;L<4;L++){var lx=BX[1][0]+40+L*80;c.fillStyle='#d8dce0';c.fillRect(lx,135,6,290)}emWave(c,200,y,BX[1][0]+40,y,t+w*.3,'#FFD60A',7,30,.95);emWave(c,BX[1][0]+40,y+14,200,y+28,t+w*.3,'#FFD60A',7,30,.45);emWave(c,BX[1][0]+46,y,BX[1][0]+120,y,t,'#FFD60A',4,30,.3)}
      else emWave(c,200,y,BX[2][0]+60,y,t+w*.3,'#FFD60A',7,30,.95)}}
    if(cur.sun){var g=c.createRadialGradient(130,280,10,130,280,120);g.addColorStop(0,'#fff6c8');g.addColorStop(.5,'#FFD60A');g.addColorStop(1,'rgba(255,159,10,0)');c.fillStyle=g;c.fillRect(20,160,240,240);
      label(c,'햇빛 쪽 약 120 ℃',875,170,'#FF6A3D',24);label(c,'그늘 쪽 약 −150 ℃',875,410,'#64D2FF',24)}
    cur.lines.forEach(function(s,i){label(c,s,W/2,590+i*44,'#f5f5f7',28)})}
  function loop(ts){var last=loop.l||ts,dt=Math.min(.05,(ts-last)/1000);loop.l=ts;if(!run)return;t+=dt;if(cur&&!cur.sun)step(dt);draw();rf=requestAnimationFrame(loop)}
  return {start:function(){run=true;loop.l=0;rf=requestAnimationFrame(loop)},stop:function(){run=false;cancelAnimationFrame(rf)}}}

try{(function(){var p=$('#suitPick');if(!p)return;
  var m=motionPicks(p,$('#suitPanels'),[
    {btn:'우주 환경',how:['복사'],sun:1,k:[0,0,0],rad:'pass',path:[['태양','#2a1a00'],['우주(진공)','#000'],['우주복','#d8d8dc']],lines:['우주는 공기가 거의 없는 진공이라 전도와 대류는 거의 없고,','열은 복사로 오가요. 햇빛 쪽과 그늘 쪽의 온도 차이가 아주 커요.']},
    {btn:'헬멧 바이저',how:['복사'],k:[0,.02,.3],rad:'refl',path:[['햇빛','#3a2a00'],['금 코팅|바이저','#b8860b'],['얼굴','#e0a66b']],lines:['아주 얇은 금 막이 햇빛의 복사를 대부분 되돌려 보내요.','얼굴 쪽으로는 조금만 들어와요.']},
    {btn:'여러 겹 단열재',how:['복사','전도'],k:[.3,0,.3],rad:'layers',path:[['몸','#e0a66b'],['얇은 반사막|여러 겹','#1a1a24'],['우주','#1c1c3a']],lines:['얇은 반사막을 여러 겹 겹쳤어요. 막마다 복사를 되돌려 보내고,','막 사이가 진공이라 전도도 거의 일어나지 않아요.']},
    {btn:'냉각 내의',how:['전도','대류'],k:[.3,.3,.3],flow:1,path:[['몸','#e0a66b'],['관 속 물','#1d3550'],['생명 유지|장치','#555']],lines:['몸의 열이 관 속 물로 전도되고,','흐르는 물이 열을 날라 장치에서 밖으로 버려요.']},
    {btn:'부츠 밑창',how:['전도'],k:[.3,.01,.3],path:[['발','#e0a66b'],['단열 밑창','#3a3a3c'],['차가운|달 표면','#8e8e93']],lines:['밑창은 열을 잘 전도하지 않는 재료라','발의 열이 차가운 땅으로 거의 빠져나가지 않아요.']},
    {btn:'장갑 손끝 히터',how:['전도'],k:[.3,.3,.3],path:[['히터','#c0392b'],['장갑 안감','#5e5ce6'],['손끝','#e0a66b']],lines:['작은 히터의 열이 안감을 지나 손끝으로 전도돼요.','왼쪽부터 입자의 흔들림이 차례로 커져요.']}]);
  reg('sc-suit',{enter:m.start,leave:m.stop});
})()}catch(e){console.warn(e)}

try{(function(){var p=$('#homePick');if(!p)return;
  var m=motionPicks(p,$('#homePanels'),[
    {btn:'이중창',how:['단열'],k:[.3,.01,.3],trap:1,path:[['방 안','#7a2a22'],['유리|공기층|유리','#2a3a4a'],['바깥','#1d3550']],lines:['유리 두 장 사이에 공기를 가뒀어요.','갇힌 공기는 열을 잘 전도하지 않고, 좁아서 대류도 잘 일어나지 않아요.']},
    {btn:'아이스박스',how:['단열'],k:[.3,.01,.3],trap:1,path:[['바깥','#7a2a22'],['스티로폼','#bdbdc2'],['얼음·음식','#1d4a60']],lines:['스티로폼은 부피의 대부분이 작은 공기 방울이에요.','바깥의 열이 안으로 잘 들어오지 못해요.']},
    {btn:'오리털 패딩',how:['단열'],k:[.3,.01,.3],trap:1,path:[['몸','#e0a66b'],['깃털 사이|공기','#4a3f6a'],['찬 바깥','#1d3550']],lines:['깃털이 공기를 가둬 움직이지 못하게 해요.','몸의 열이 빠져나가는 것을 막아요.']},
    {btn:'전기장판 위 이불',how:['단열'],k:[.3,.02,.3],trap:1,path:[['전기장판','#c0392b'],['이불','#5a4a7a'],['방 공기','#1d3550']],lines:['이불이 데워진 공기를 가둬 대류로 빠져나가지 못하게 해요.','전원을 끈 뒤에도 오래 따뜻해요.']},
    {btn:'냄비 손잡이',how:['단열'],k:[.3,.01,.3],path:[['뜨거운 냄비','#c0392b'],['플라스틱|손잡이','#2c2c2e'],['손','#e0a66b']],lines:['플라스틱은 열을 잘 전도하지 않아서','손잡이 끝까지 입자의 흔들림이 거의 전해지지 않아요.']},
    {btn:'두꺼운 커튼',how:['단열'],k:[.3,.02,.3],trap:1,path:[['방 안','#7a2a22'],['커튼|(갇힌 공기)','#5a3a6a'],['차가운 창','#1d3550']],lines:['커튼이 공기를 가둬 창가의 찬 공기가 방으로 도는 대류를 줄이고,','방 안의 열이 창으로 빠져나가는 것도 줄여요.']}]);
  reg('sc-home',{enter:m.start,leave:m.stop});
})()}catch(e){console.warn(e)}

/* ---------- 표지: 눈 오는 밤, 보온병에서 따르는 김 나는 코코아 · 보온병 속 구조는 보여 주지 않음 ---------- */
COVER=function(c,W,H,t){var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0a1020');g.addColorStop(1,'#1a2030');c.fillStyle=g;c.fillRect(0,0,W,H);
  for(var i=0;i<120;i++){var a=(i*97.13)%1,b=(i*61.7)%1,x=(a*W+30*Math.sin(t*.8+i))%W,y=(b*H+t*(40+(i%5)*12))%H;dot(c,x,y,1.5+(i%4),'rgba(255,255,255,.75)')}
  c.fillStyle='#e8eef5';c.beginPath();c.moveTo(0,H);c.lineTo(0,820);c.quadraticCurveTo(700,760,W,830);c.lineTo(W,H);c.fill();
  /* 기울여 따르는 보온병 (바깥 모습) */
  c.save();c.translate(1330,520);c.rotate(-1.0+.06*Math.sin(t*.8));var fg=c.createLinearGradient(-80,0,80,0);fg.addColorStop(0,'#7a1f2b');fg.addColorStop(.35,'#d84a5a');fg.addColorStop(1,'#5a1620');
  c.fillStyle=fg;c.beginPath();c.roundRect(-80,-60,160,360,30);c.fill();c.fillStyle='#c9ced3';c.beginPath();c.roundRect(-60,-110,120,60,12);c.fill();c.restore();
  /* 흘러내리는 코코아 */c.strokeStyle='#6b3a1f';c.lineWidth=14;c.lineCap='round';c.beginPath();c.moveTo(1205,445);c.quadraticCurveTo(1180,520,1185,650);c.stroke();
  /* 컵 */var cg=c.createLinearGradient(1080,0,1300,0);cg.addColorStop(0,'#cfd6de');cg.addColorStop(.4,'#ffffff');cg.addColorStop(1,'#aab3bc');c.fillStyle=cg;c.beginPath();c.moveTo(1080,640);c.lineTo(1290,640);c.lineTo(1270,820);c.lineTo(1100,820);c.closePath();c.fill();
  c.fillStyle='#6b3a1f';c.beginPath();c.ellipse(1185,645,100,16,0,0,6.2832);c.fill();steam(c,1185,620,t,4,'rgba(255,255,255,.55)');
  c.strokeStyle='#cfd6de';c.lineWidth=14;c.beginPath();c.arc(1300,720,40,-1.2,1.2);c.stroke()};
END=[
 function(c,w,h,t){c.save();c.scale(.6,.6);c.translate(-60,-150);pot(c,200,500,300,480,'#2f6fae',{hl:200});gasFlames(c,350,520,6,2,t);c.restore();
   for(var i=0;i<12;i++){var a=(t*.4+i/12)*6.2832;dot(c,150+50*Math.cos(a),150-28*Math.sin(a),5,tCol2(Math.sin(a)>0?.4:.9,0,1))}emWave(c,60,150,20,180,t,'#FFD60A',4,20,.9);for(var k=0;k<6;k++)dot(c,270+k*22+3*Math.sin(t*14+k),128,6,tCol2(1-k/6,0,1))},
 function(c,w,h,t){rr(c,150,30,140,250,30,'#3d4248');rr(c,166,46,108,218,22,'#07070c');rr(c,178,58,84,194,18,'#c0392b');c.fillStyle='#f4f4f6';c.fillRect(176,58,3,194);c.fillRect(262,58,3,194);c.fillRect(166,46,3,218);c.fillRect(272,46,3,218);
   emWave(c,250,110,272,110,t,'#FFD60A',4,14,.9);emWave(c,272,124,250,138,t,'#FFD60A',4,14,.5);label(c,'진공',360,160,'#a1a1a6',22);label(c,'은색 면',90,160,'#f4f4f6',22)},
 function(c,w,h,t){rr(c,40,60,400,180,40,'#4a3f6a');for(var b=0;b<10;b++){var x=90+(b%5)*75+4*Math.sin(t*3+b),y=110+Math.floor(b/5)*80+4*Math.cos(t*2.6+b);c.strokeStyle='rgba(255,255,255,.6)';c.lineWidth=2;c.beginPath();c.arc(x,y,22,0,6.2832);c.stroke();for(var q=0;q<3;q++)dot(c,x+13*Math.sin(t*9+q*2+b),y+13*Math.cos(t*8+q*3+b),3,'#9fb4c8')}}];
