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
  var FL=null,W=668,H=468,c=hiDPI(G,W,H),st={vac:true,mir:true,cap:true},C=0.5*4186,hr=0,run=false,rf=0,t=0;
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
    /* 물: 벽과 입구에서 식은 물이 가라앉고 가운데로 올라오는 대류 (식는 빠르기에 비례) · 그림은 오른쪽 절반 단면 */
    if(!FL){FL=new FBox(14,30,{T0:Tn,buoy:.08,kappa:.04,damp:.02},70)}var gr=Gt(st);FL.F.heat=[[13,13,2,29,Tn-6,Math.min(2,gr*2)]];if(!st.cap)FL.F.heat.push([0,13,0,0,Tn-10,1.5]);var m0=FL.F.mean(0,29);for(var q2=0;q2<FL.F.T.length;q2++)FL.F.T[q2]+=(Tn-m0)*.2;FL.tick(t,8);
    FL.draw(c,cx,TOP+70,WX1-cx,WB-TOP-70,Tn-8,Tn+1,0,true);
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

/* ---------- 5차시 골라 보기: 실제 모습 그림 + 일부분 확대 ---------- */
function zoomC(c,ox,oy,zx,zy,R,title,fn){c.strokeStyle='rgba(255,255,255,.4)';c.lineWidth=2.5;var a=Math.atan2(zy-oy,zx-ox);
  c.beginPath();c.moveTo(ox,oy);c.lineTo(zx-R*Math.cos(a-1.1),zy-R*Math.sin(a-1.1));c.moveTo(ox,oy);c.lineTo(zx-R*Math.cos(a+1.1),zy-R*Math.sin(a+1.1));c.stroke();
  c.strokeStyle='#FFD60A';c.lineWidth=3;c.beginPath();c.arc(ox,oy,14,0,6.2832);c.stroke();
  c.save();c.beginPath();c.arc(zx,zy,R,0,6.2832);c.clip();c.fillStyle='#111116';c.fillRect(zx-R,zy-R,2*R,2*R);fn(zx-R,zy-R,2*R);c.restore();
  c.strokeStyle='#d2d2d7';c.lineWidth=5;c.beginPath();c.arc(zx,zy,R,0,6.2832);c.stroke();if(title)label(c,title,zx,zy+R+32,'#f5f5f7',23)}
function stars(c,x,y,w,h,n,seed){for(var i=0;i<n;i++){var a=Math.sin(i*12.9898+seed)*43758.5;a-=Math.floor(a);var b=Math.sin(i*78.233+seed)*12345.6;b-=Math.floor(b);dot(c,x+a*w,y+b*h,1+(i%3)*.6,'rgba(255,255,255,.7)')}}
/* 우주비행사 옆모습 (발 기준 x,y, 키 h). lit: 왼쪽에서 햇빛 */
function astro(c,x,y,h,lit){var u=h/7;c.save();
  function suit(){var g=c.createLinearGradient(x-1.6*u,0,x+1.6*u,0);if(lit){g.addColorStop(0,'#fff3e0');g.addColorStop(.5,'#c9ccd4');g.addColorStop(1,'#3a4660')}else{g.addColorStop(0,'#f2f2f5');g.addColorStop(1,'#9a9ea8')}return g}
  rr(c,x+.9*u,y-5.6*u,1.3*u,2.6*u,.3*u,lit?'#5a6070':'#b8bcc6');
  c.fillStyle=suit();c.beginPath();c.roundRect(x-1.1*u,y-5.4*u,2.2*u,2.9*u,.8*u);c.fill();
  c.beginPath();c.roundRect(x-1*u,y-2.7*u,.9*u,2.5*u,.4*u);c.fill();c.beginPath();c.roundRect(x+.1*u,y-2.7*u,.9*u,2.5*u,.4*u);c.fill();
  rr(c,x-1.15*u,y-.45*u,1.1*u,.5*u,.2*u,'#6e7280');rr(c,x+.05*u,y-.45*u,1.1*u,.5*u,.2*u,'#6e7280');
  c.beginPath();c.roundRect(x-1.7*u,y-5.1*u,.7*u,2.4*u,.35*u);c.fill();
  c.fillStyle=suit();c.beginPath();c.arc(x,y-6.1*u,1.05*u,0,6.2832);c.fill();
  var vg=c.createLinearGradient(x-u,y-6.6*u,x,y-5.6*u);vg.addColorStop(0,'#ffe9a8');vg.addColorStop(.5,'#d4a12a');vg.addColorStop(1,'#6b4a10');c.fillStyle=vg;c.beginPath();c.ellipse(x-.35*u,y-6.1*u,.65*u,.72*u,0,0,6.2832);c.fill();c.restore()}
function heatDots(c,x1,y1,x2,y2,t,n,col){for(var k=0;k<n;k++){var ph=(t*.35+k/n)%1;c.globalAlpha=Math.sin(ph*Math.PI);dot(c,x1+(x2-x1)*ph+6*Math.sin(k*3.1),y1+(y2-y1)*ph+10*Math.sin(k*1.7),5,col||'#FFD60A')}c.globalAlpha=1}
/* 갇힌 공기 칸: 칸 안에서만 흔들리는 공기 입자 */
function cell(c,x,y,r,t,k,col){c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=2;c.beginPath();c.arc(x,y,r,0,6.2832);c.stroke();for(var q=0;q<3;q++)dot(c,x+r*.55*Math.sin(t*5+q*2.1+k),y+r*.55*Math.cos(t*4.3+q*2.9+k*1.3),Math.max(2,r*.13),col||'#9fb4c8')}
/* 입자 사슬: 한 줄 전도. T 배열(0~1)을 받아 그림 */
function chain(c,x1,y1,x2,y2,T,t,r,rows,gap){rows=rows||1;gap=gap||0;var n=T.length;for(var w=0;w<(rows||1);w++)for(var i=0;i<n;i++){var f=(i+.5)/n,A=1+5*T[i],px=x1+(x2-x1)*f-(y2-y1)/Math.hypot(x2-x1,y2-y1)*(w-(rows-1)/2)*(gap||0),py=y1+(y2-y1)*f+(x2-x1)/Math.hypot(x2-x1,y2-y1)*(w-(rows-1)/2)*(gap||0);dot(c,px+A*Math.sin(t*15+i*1.7+w),py+A*Math.cos(t*13+i+w*2),r||7,tCol2(T[i],0,1))}}
function diffuse(T,k,src,dt,end){var n=T.length,sub=Math.ceil(dt*120);for(var s=0;s<sub;s++){var h=dt/sub,N=T.slice();for(var i=0;i<n;i++){var L=i?T[i-1]:src,R=i<n-1?T[i+1]:(end==null?T[i]:end),gl=i?Math.min(k[i],k[i-1]):k[i],gr=i<n-1?Math.min(k[i],k[i+1]):k[i]*(end==null?0:1);N[i]=T[i]+h*40*(gl*(L-T[i])+gr*(R-T[i]))}for(var j=0;j<n;j++)T[j]=N[j]}}
function kArr(segs){var a=[];segs.forEach(function(s){for(var i=0;i<s[0];i++)a.push(s[1])});return a}

try{(function(){var p=$('#suitPick');if(!p)return;
  canvasPicks(p,$('#suitPanels'),[
    {btn:'우주 환경',how:['복사'],lines:['우주는 공기가 거의 없는 진공이라 전도와 대류가 거의 없고,','태양의 열은 복사로만 와요. 햇빛 받는 면과 그늘진 면의 온도 차이가 아주 커요.'],draw:function(c,W,H,t){
      c.fillStyle='#05060c';c.fillRect(40,110,1000,520);stars(c,40,110,1000,520,90,3);
      var g=c.createRadialGradient(150,360,10,150,360,150);g.addColorStop(0,'#fffbe0');g.addColorStop(.35,'#FFD60A');g.addColorStop(.6,'rgba(255,159,10,.5)');g.addColorStop(1,'rgba(255,159,10,0)');c.fillStyle=g;c.fillRect(0,210,300,300);label(c,'태양',150,560,'#FFD60A',26);
      /* 태양 표면 여러 곳에서 퍼져 나가 우주복 표면 전체(머리~발)에 실제로 닿도록: 평행한 직선 다발 대신 구면에서 나가는 부채꼴 */
      var sunCx=150,sunCy=360,sunR=150,NR=8;
      for(var k=0;k<NR;k++){var f=k/(NR-1),ang=-.6+1.2*f,sx=sunCx+sunR*Math.cos(ang),sy=sunCy+sunR*Math.sin(ang),ty=185+f*(560-185),tx=792+5*Math.sin(f*5+1);emWave(c,sx,sy,tx,ty,t+f*.35,'#FFD60A',7,32,.9-.15*Math.abs(f-.5))}
      label(c,'진공 · 복사로만 전달',505,170,'#a1a1a6',24);
      astro(c,850,560,380,1);
      c.strokeStyle='#FF9F0A';c.lineWidth=2;c.beginPath();c.moveTo(700,520);c.lineTo(790,470);c.stroke();label(c,'햇빛 받는 면 약 120 ℃',690,528,'#FF9F0A',22,'right');c.strokeStyle='#64D2FF';c.beginPath();c.moveTo(930,580);c.lineTo(905,520);c.stroke();label(c,'그늘진 면 약 −150 ℃',920,606,'#64D2FF',21)}},
    {btn:'헬멧 바이저',how:['복사'],lines:['바이저 바깥쪽의 아주 얇은 금 막이 햇빛의 복사를 대부분 되돌려 보내요.','얼굴 쪽으로는 조금만 들어와요.'],draw:function(c,W,H,t){
      c.fillStyle='#05060c';c.fillRect(40,110,1000,520);stars(c,40,110,1000,520,60,7);
      var hx=330,hy=380,R=170;var g=c.createRadialGradient(hx-60,hy-60,20,hx,hy,R);g.addColorStop(0,'#ffffff');g.addColorStop(1,'#9aa0aa');c.fillStyle=g;c.beginPath();c.arc(hx,hy,R,0,6.2832);c.fill();
      var vg=c.createLinearGradient(hx-150,hy-120,hx+40,hy+120);vg.addColorStop(0,'#fff0b0');vg.addColorStop(.4,'#d9a52b');vg.addColorStop(1,'#5a3c0a');c.fillStyle=vg;c.beginPath();c.ellipse(hx-35,hy+5,120,135,0,0,6.2832);c.fill();
      c.fillStyle='rgba(255,255,255,.35)';c.beginPath();c.ellipse(hx-80,hy-60,30,14,-.6,0,6.2832);c.fill();rr(c,hx-110,hy+R-20,220,60,20,'#c9ccd4');
      for(var k=0;k<3;k++){var y=hy-90+k*55;emWave(c,40,y-40,hx-150,y,t+k*.3,'#FFD60A',7,30,.95);emWave(c,hx-150,y,60,y+60,t+k*.3+.2,'#FFD60A',7,30,.55)}
      zoomC(c,hx-150,hy-30,820,370,200,'바이저 단면 (확대)',function(x,y,s){c.fillStyle='#05060c';c.fillRect(x,y,s*.35,s);c.fillStyle='#d4a12a';c.fillRect(x+s*.35,y,8,s);c.fillStyle='rgba(170,200,230,.35)';c.fillRect(x+s*.35+8,y,s*.2,s);c.fillStyle='#2a2a30';c.fillRect(x+s*.55+8,y,s,s);
        for(var k=0;k<3;k++){var yy=y+s*(.28+.22*k);emWave(c,x,yy-40,x+s*.35,yy,t+k*.4,'#FFD60A',8,30,.95);emWave(c,x+s*.35,yy,x,yy+40,t+k*.4+.2,'#FFD60A',8,30,.6);emWave(c,x+s*.35+8,yy,x+s*.85,yy+10,t+k*.4,'#FFD60A',3,30,.3)}
        label(c,'금 막',x+s*.36,y+40,'#FFD60A',20);label(c,'바이저',x+s*.47,y+s-30,'#cfe0f0',20);label(c,'헬멧 안',x+s*.72,y+s*.5,'#a1a1a6',20)})}},
    {btn:'여러 겹 단열재',how:['복사','전도'],lines:['얇은 반사막을 여러 겹 겹쳐, 막마다 복사를 되돌려 보내요.','막 사이는 진공이라 전도도 거의 일어나지 않아요.'],draw:function(c,W,H,t){
      c.fillStyle='#05060c';c.fillRect(40,110,1000,520);stars(c,40,110,1000,520,60,11);astro(c,230,600,440,1);
      zoomC(c,240,330,720,360,230,'우주복 겉감 단면 (확대)',function(x,y,s){c.fillStyle='#05060c';c.fillRect(x,y,s,s);for(var L=0;L<6;L++){var lx=x+s*.25+L*s*.09;c.fillStyle='#e2e4e8';c.fillRect(lx,y,5,s)}rr(c,x+s*.82,y,s*.2,s,0,'#e0a66b');
        for(var k=0;k<4;k++){var yy=y+s*(.2+.2*k);for(var L2=0;L2<6;L2++){var a=Math.pow(.38,L2),lx2=x+s*.25+L2*s*.09,px=L2?lx2-s*.09+5:x;if(a<.03)break;emWave(c,px,yy,lx2,yy,t+k*.3,'#FFD60A',7*a+1,26,Math.min(1,a+.15));emWave(c,lx2,yy+12,lx2-s*.07,yy+20,t+k*.3,'#FFD60A',5*a+1,26,.5*a+.1)}}
        label(c,'햇빛',x+s*.12,y+s*.1,'#FFD60A',20);label(c,'막 사이 진공',x+s*.5,y+s*.94,'#a1a1a6',19);label(c,'몸',x+s*.9,y+s*.5,'#3a2000',22)})}},
    {btn:'냉각 내의',how:['전도','대류'],lines:['몸의 열이 내의 속 가는 관의 물로 전도되고,','흐르는 물이 열을 실어 생명 유지 장치로 날라 밖으로 버려요.'],draw:function(c,W,H,t){
      c.fillStyle='#16161c';c.fillRect(40,110,1000,520);var x0=330,y0=170;rr(c,x0,y0,300,420,60,'#e0a66b');label(c,'몸통',x0+150,y0+40,'#3a2000',24);
      var pts=[];for(var r=0;r<6;r++){var yy=y0+90+r*55;pts.push([r%2?x0+260:x0+40,yy]);pts.push([r%2?x0+40:x0+260,yy])}pts.push([x0+40,y0+400]);pts.push([700,y0+400]);pts.push([700,y0+60]);pts.push([x0+40,y0+60]);pts.push([x0+40,y0+90]);
      c.strokeStyle='rgba(120,180,255,.55)';c.lineWidth=10;c.lineJoin='round';c.beginPath();pts.forEach(function(q,i){i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])});c.stroke();
      rr(c,660,y0+20,180,400,24,'#8a8f96');label(c,'생명 유지',750,y0+200,'#1c1c1e',24);label(c,'장치',750,y0+232,'#1c1c1e',24);
      var L=[0];for(var i=1;i<pts.length;i++)L.push(L[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));var TL=L[L.length-1],body=L[12];
      for(var k=0;k<40;k++){var d=((t*.04+k/40)%1)*TL,j=1;while(j<L.length-1&&L[j]<d)j++;var u=(d-L[j-1])/(L[j]-L[j-1]),px=pts[j-1][0]+(pts[j][0]-pts[j-1][0])*u,py=pts[j-1][1]+(pts[j][1]-pts[j-1][1])*u,T=d<body?d/body:Math.max(0,1-(d-body)/(TL-body)*1.6);dot(c,px,py,7,tCol2(.15+.7*T,0,1))}
      for(var m=0;m<5;m++)heatDots(c,x0+60+m*45,y0+120+m*40,x0+60+m*45+20,y0+150+m*40,t+m,3);for(var w=-1;w<=1;w++)emWave(c,840,y0+200+w*60,1000,y0+200+w*60,t,'#FFD60A',6,26,.8);label(c,'열을 밖으로',930,y0+120,'#FFD60A',22)}},
    {btn:'부츠 밑창',how:['전도'],lines:['밑창은 열을 잘 전도하지 않는 재료라','발의 열이 차가운 달 표면으로 거의 빠져나가지 않아요.'],draw:function(c,W,H,t,s,dt){
      if(!s.T){s.T=[0,0,0,0,0,0,0,0,0,0,0,0,0,0];s.k=kArr([[4,1],[6,.03],[4,1]])}diffuse(s.T,s.k,1,dt||0,0);
      c.fillStyle='#0a0a10';c.fillRect(40,110,1000,520);c.fillStyle='#8e8e93';c.beginPath();c.moveTo(40,560);c.quadraticCurveTo(500,540,1040,570);c.lineTo(1040,630);c.lineTo(40,630);c.fill();
      /* 실제 부츠처럼: 정강이 + 발목 주름 + 앞으로 둥글게 나온 발끝 + 요철 밑창 */
      c.fillStyle='#e8e8ec';c.beginPath();c.roundRect(165,230,120,160,22);c.fill();
      for(var ak=0;ak<3;ak++){c.fillStyle=ak%2?'#cfd0d4':'#e8e8ec';c.beginPath();c.ellipse(225,392+ak*15,72,11,0,0,6.2832);c.fill()}
      c.fillStyle='#e8e8ec';c.beginPath();c.moveTo(155,432);c.lineTo(295,432);c.quadraticCurveTo(352,440,356,478);c.quadraticCurveTo(358,508,318,520);c.lineTo(205,520);c.quadraticCurveTo(152,510,152,470);c.closePath();c.fill();
      c.fillStyle='rgba(0,0,0,.12)';c.beginPath();c.ellipse(230,455,70,30,0,0,6.2832);c.fill();
      rr(c,145,520,225,34,14,'#3a3a3c');c.strokeStyle='#1c1c1e';c.lineWidth=5;for(var tk=0;tk<5;tk++){c.beginPath();c.moveTo(165+tk*42,522);c.lineTo(165+tk*42,550);c.stroke()}
      label(c,'달 표면 약 −170 ℃ (밤)',540,610,'#64D2FF',22);
      zoomC(c,280,535,760,340,210,'부츠 바닥 단면 (확대)',function(x,y,S){rr(c,x,y,S,S*.32,0,'#e0a66b');rr(c,x,y+S*.32,S,S*.4,0,'#3a3a3c');rr(c,x,y+S*.72,S,S*.3,0,'#8e8e93');
        for(var col=0;col<7;col++)chain(c,x+S*(.12+col*.13),y+S*.05,x+S*(.12+col*.13),y+S*.98,s.T,t,8);label(c,'발',x+S*.5,y+S*.18,'#3a2000',22);label(c,'밑창',x+S*.5,y+S*.53,'#f5f5f7',22);label(c,'달 표면',x+S*.5,y+S*.86,'#1c1c1e',22)})}},
    {btn:'장갑 손끝 히터',how:['전도'],lines:['손끝 쪽에 넣은 작은 히터의 열이','장갑 안감을 지나 손가락으로 전도돼요.'],draw:function(c,W,H,t,s,dt){
      if(!s.T){s.T=[0,0,0,0,0,0,0,0,0,0,0,0];s.k=kArr([[4,.3],[8,.3]])}diffuse(s.T,s.k,1,dt||0);
      c.fillStyle='#16161c';c.fillRect(40,110,1000,520);
      /* 실제 장갑처럼: 손목 커프 + 손등 + 길이가 다른 둥근 손가락(검지~새끼) + 옆으로 붙은 엄지 */
      c.fillStyle='#cfd0d4';rr(c,55,315,75,165,18,'#cfd0d4');
      c.fillStyle='#e8e8ec';c.beginPath();c.roundRect(118,298,235,196,42);c.fill();
      var flen=[148,172,162,128],fy0=312,fh=40,fgap=4;
      for(var f=0;f<4;f++){var fy=fy0+f*(fh+fgap),fl=flen[f],fr=fh/2;
        c.beginPath();c.moveTo(348,fy);c.lineTo(348+fl-fr,fy);c.arc(348+fl-fr,fy+fr,fr,-Math.PI/2,Math.PI/2);c.lineTo(348,fy+fh);c.closePath();c.fill();
        c.strokeStyle='rgba(0,0,0,.14)';c.lineWidth=2;c.beginPath();c.moveTo(348+20,fy+3);c.lineTo(348+20,fy+fh-3);c.stroke()}
      c.save();c.translate(205,300);c.rotate(-.5);c.beginPath();c.roundRect(-28,-92,56,104,26);c.fill();c.restore();
      for(var f2=0;f2<4;f2++){var wy=fy0+f2*(fh+fgap)+fh/2;c.strokeStyle='rgba(255,'+Math.round(90+60*Math.sin(t*4))+',40,.95)';c.lineWidth=4;c.beginPath();for(var z=0;z<6;z++){var zx=500+z*6;c.lineTo(zx,wy+(z%2?14:-14))}c.stroke()}label(c,'히터',520,280,'#FF6A3D',22);
      zoomC(c,515,325,800,370,200,'손끝 단면 (확대)',function(x,y,S){rr(c,x,y,S*.22,S,0,'#c0392b');rr(c,x+S*.22,y,S*.3,S,0,'#5e5ce6');rr(c,x+S*.52,y,S*.5,S,0,'#e0a66b');
        for(var r=0;r<5;r++)chain(c,x+S*.04,y+S*(.18+r*.16),x+S*.98,y+S*(.18+r*.16),[1,1,1].concat(s.T),t,8);label(c,'히터',x+S*.11,y+S*.08,'#fff',19);label(c,'안감',x+S*.37,y+S*.08,'#fff',19);label(c,'손가락',x+S*.76,y+S*.08,'#3a2000',19)})}}],'sc-suit');
})()}catch(e){console.warn(e)}

/* 단열 장면 공용: 입자를 줄 맞추지 않고 고르게 흩어 놓고(지터 격자) 제자리에서 흔들리게 */
function hr(i,s){var a=Math.sin(i*12.9898+s*78.233)*43758.5453;return a-Math.floor(a)}
function gasBox(c,x,y,w,h,n,t,col,seed,amp,r){var cols=Math.max(1,Math.round(Math.sqrt(n*w/h))),rows=Math.ceil(n/cols),k=0;
  for(var j=0;j<rows;j++)for(var i=0;i<cols&&k<n;i++,k++){var px=x+(i+.15+.7*hr(k,seed))*w/cols,py=y+(j+.15+.7*hr(k,seed+7))*h/rows;
    dot(c,px+amp*Math.sin(t*(5+4*hr(k,seed+3))+k),py+amp*Math.cos(t*(4.5+4*hr(k,seed+5))+k*1.3),r||5,col)}}
/* 천천히 도는 공기(대류) · 타원 안에 고르게 퍼진 입자가 같은 방향으로 순환 */
function gasLoop(c,cx,cy,rx,ry,n,t,col,seed,speed,r){for(var k=0;k<n;k++){var q=Math.sqrt(.06+.94*hr(k,seed)),th=hr(k,seed+2)*6.2832+speed*t/(.35+q);
    dot(c,cx+rx*q*Math.cos(th)+1.5*Math.sin(t*6+k),cy+ry*q*Math.sin(th)+1.5*Math.cos(t*5+k),r||5,col)}}
/* 글자 뒤에 반투명 바탕 */
function tag(c,s,x,y,col,sz,bg){sz=sz||20;c.font='700 '+sz+'px Pretendard Variable, system-ui';var w=c.measureText(s).width+22;c.fillStyle=bg||'rgba(15,15,20,.75)';c.beginPath();c.roundRect(x-w/2,y-sz*1.02,w,sz*1.5,9);c.fill();label(c,s,x,y,col,sz)}
/* 막히는 열의 흐름: x1 → x2 방향 화살표 무늬가 단열재(xa~x2)에 들어가며 점점 약해져 사라짐 */
function blockFlow(c,x1,y,xa,x2,t,col,n){n=n||7;var L=x2-x1,fa=(xa-x1)/L,d=L>0?1:-1;for(var k=0;k<n;k++){var f=(t*.45+k/n)%1,x=x1+L*f,al=f<fa?Math.min(1,f/.15):Math.pow(Math.max(0,1-(f-fa)/(1-fa)),2.2),sz=10*(f<fa?1:.4+.6*al);
    if(al<.03)continue;c.globalAlpha=al;c.strokeStyle=col||'#FF9F0A';c.lineWidth=5;c.lineCap='round';c.beginPath();c.moveTo(x-d*sz,y-sz);c.lineTo(x,y);c.lineTo(x-d*sz,y+sz);c.stroke()}c.globalAlpha=1}
try{(function(){var p=$('#homePick');if(!p)return;
  function room(c,x,y,w,h,warm){c.fillStyle=warm?'#3a2a20':'#1d2a3a';c.fillRect(x,y,w,h)}
  function snow(c,x,y,w,h,t){for(var i=0;i<30;i++){var a=hr(i,3.1),b=hr(i,8.7),sp=22+16*hr(i,5.5);dot(c,x+((a*w+12*Math.sin(t*(.6+hr(i,2))+i))%w+w)%w,y+((b*h+t*sp)%h),1.8+1.6*hr(i,9),'rgba(255,255,255,.85)')}}
  canvasPicks(p,$('#homePanels'),[
    {btn:'이중창',how:['단열'],lines:['유리 두 장 사이에 공기를 가뒀어요. 갇힌 공기는 열을 잘 전도하지 않고,','틈이 좁아 대류도 거의 일어나지 않아 방 안의 열이 잘 빠져나가지 않아요.'],draw:function(c,W,H,t){
      room(c,40,110,480,520,1);room(c,520,110,520,520,0);snow(c,560,110,480,520,t);label(c,'따뜻한 방 안',220,150,'#FFB36B',26);label(c,'추운 바깥',840,150,'#64D2FF',26);
      rr(c,480,180,80,400,6,'#d8d0c0');c.fillStyle='rgba(170,210,240,.45)';c.fillRect(492,190,14,380);c.fillRect(534,190,14,380);c.fillStyle='rgba(30,40,55,.6)';c.fillRect(506,190,28,380);
      gasBox(c,507,195,26,370,14,t,'#9fb4c8',4,2.5,4);gasLoop(c,260,380,190,200,30,t,'#FF8A5C',11,.35,5);
      blockFlow(c,300,300,492,640,t,'#FF9F0A');blockFlow(c,300,460,492,640,t+.5,'#FF9F0A');
      zoomC(c,520,300,800,330,170,'유리 사이 (확대)',function(x,y,S){rr(c,x,y,S*.3,S,0,'#3a2a20');c.fillStyle='rgba(170,210,240,.6)';c.fillRect(x+S*.3,y,S*.08,S);c.fillStyle='#1a222c';c.fillRect(x+S*.38,y,S*.24,S);c.fillStyle='rgba(170,210,240,.6)';c.fillRect(x+S*.62,y,S*.08,S);rr(c,x+S*.7,y,S*.3,S,0,'#1d2a3a');
        gasBox(c,x+S*.39,y+S*.06,S*.22,S*.74,12,t,'#9fb4c8',6,3,6);blockFlow(c,x+S*.04,y+S*.45,x+S*.3,x+S*.7,t,'#FF9F0A',6);tag(c,'갇힌 공기',x+S*.5,y+S*.92,'#f5f5f7',18)})}},
    {btn:'아이스박스',how:['단열'],lines:['스티로폼은 부피의 대부분이 작은 칸에 갇힌 공기예요.','바깥의 열이 안으로 잘 들어오지 못해 얼음이 오래가요.'],draw:function(c,W,H,t){
      c.fillStyle='#3a5f86';c.fillRect(40,110,1000,520);c.fillStyle='#c9a45c';c.fillRect(40,560,1000,70);
      c.fillStyle='#f2f2f5';c.beginPath();c.moveTo(140,300);c.lineTo(500,300);c.lineTo(560,260);c.lineTo(200,260);c.closePath();c.fill();rr(c,140,300,360,260,10,'#e5e5ea');c.fillStyle='#d1d1d6';c.beginPath();c.moveTo(500,300);c.lineTo(560,260);c.lineTo(560,520);c.lineTo(500,560);c.closePath();c.fill();
      c.fillStyle='#1d4a60';c.fillRect(180,330,280,200);for(var i=0;i<6;i++)rr(c,200+(i%3)*85,350+Math.floor(i/3)*85,70,70,10,'rgba(200,235,255,.85)');for(var i2=0;i2<10;i2++){var x=150+(i2%2)*325,y=320+Math.floor(i2/2)*45;cell(c,x+8,y,10,t,i2)}
      /* 바깥 열은 벽까지 오지만 공기 칸에 막혀 안쪽으로 거의 못 들어감 */
      blockFlow(c,50,380,140,200,t,'#FF9F0A',6);blockFlow(c,50,470,140,200,t+.4,'#FF9F0A',6);blockFlow(c,640,420,560,470,t+.2,'#FF9F0A',6);
      tag(c,'얼음 · 음료',320,520,'#ffffff',20,'rgba(10,30,45,.85)');tag(c,'바깥 열',95,350,'#FFB36B',18);
      zoomC(c,150,420,800,350,180,'스티로폼 벽 (확대)',function(x,y,S){c.fillStyle='#e8e8ec';c.fillRect(x,y,S,S);for(var r=0;r<4;r++)for(var q=0;q<5;q++)cell(c,x+S*(.12+q*.19)+(r%2)*12,y+S*(.12+r*.17),S*.075,t,r*5+q,'#7a8aa0');
        blockFlow(c,x+S*.02,y+S*.3,x+S*.1,x+S*.55,t,'#FF6A3D',6);tag(c,'칸마다 공기가 갇혀 있어요',x+S/2,y+S*.86,'#1c1c1e',18,'rgba(255,255,255,.92)')})}},
    {btn:'오리털 패딩',how:['단열'],lines:['솜털 사이사이에 공기가 갇혀 움직이지 못해요.','몸의 열이 차가운 바깥으로 빠져나가는 것을 막아요.'],draw:function(c,W,H,t){
      room(c,40,110,1000,520,0);snow(c,40,110,1000,520,t);var x=260,y=600,u=60;dot(c,x,y-7.1*u,.62*u,'#e0a66b');
      for(var b=0;b<5;b++)rr(c,x-1.4*u,y-6.3*u+b*.62*u,2.8*u,.7*u,.35*u,'#c0392b');rr(c,x-.9*u,y-3.2*u,.8*u,3.1*u,.3*u,'#2c2c3a');rr(c,x+.1*u,y-3.2*u,.8*u,3.1*u,.3*u,'#2c2c3a');
      zoomC(c,x+60,y-4.6*u,770,350,210,'패딩 단면 (확대)',function(X,Y,S){rr(c,X,Y,S*.22,S,0,'#e0a66b');rr(c,X+S*.22,Y,S*.04,S,0,'#8a2a20');c.fillStyle='#f4efe6';c.fillRect(X+S*.26,Y,S*.48,S);rr(c,X+S*.74,Y,S*.04,S,0,'#c0392b');rr(c,X+S*.78,Y,S*.3,S,0,'#1d2a3a');
        /* 솜털 섬유가 단면 전체에 얽혀 있고, 그 빈틈마다 공기 입자가 갇혀 제자리에서 흔들림 */
        c.save();c.beginPath();c.rect(X+S*.26,Y,S*.48,S);c.clip();c.strokeStyle='rgba(150,135,110,.75)';c.lineWidth=2;c.lineCap='round';
        for(var f=0;f<26;f++){var x0=X+S*(.24+.52*hr(f,1)),y0=Y+S*hr(f,2),a0=hr(f,3)*6.28,L=S*(.12+.14*hr(f,4));c.beginPath();c.moveTo(x0,y0);
          c.bezierCurveTo(x0+L*.5*Math.cos(a0+.9),y0+L*.5*Math.sin(a0+.9),x0+L*.7*Math.cos(a0-.6),y0+L*.7*Math.sin(a0-.6),x0+L*Math.cos(a0),y0+L*Math.sin(a0));c.stroke();
          for(var b2=0;b2<3;b2++){var bx=x0+L*(.3+.25*b2)*Math.cos(a0),by=y0+L*(.3+.25*b2)*Math.sin(a0),ba=a0+(b2%2?1.2:-1.2);c.beginPath();c.moveTo(bx,by);c.lineTo(bx+12*Math.cos(ba),by+12*Math.sin(ba));c.stroke()}}
        gasBox(c,X+S*.27,Y+S*.04,S*.46,S*.9,26,t,'#5f8fc0',12,2.2,6);c.restore();
        blockFlow(c,X+S*.05,Y+S*.35,X+S*.26,X+S*.62,t,'#FF6A3D',6);blockFlow(c,X+S*.05,Y+S*.62,X+S*.26,X+S*.62,t+.5,'#FF6A3D',6);
        tag(c,'몸',X+S*.12,Y+S*.49,'#3a2000',19,'rgba(255,240,225,.85)');tag(c,'솜털 + 갇힌 공기',X+S*.5,Y+S*.94,'#1c1c1e',18,'rgba(255,255,255,.9)');tag(c,'바깥',X+S*.9,Y+S*.49,'#64D2FF',19)})}},
    {btn:'전기장판 위 이불',how:['단열'],lines:['이불이 데워진 공기를 가둬 대류로 빠져나가지 못하게 해요.','그래서 이불 속이 오래 따뜻해요.'],draw:function(c,W,H,t){
      room(c,40,110,1000,520,0);rr(c,100,480,880,90,20,'#6e5a4a');rr(c,120,470,840,18,6,'#c0392b');for(var i=0;i<12;i++){c.strokeStyle='rgba(255,180,100,'+(.5+.3*Math.sin(t*3))+')';c.lineWidth=3;c.beginPath();c.moveTo(140+i*68,472);c.lineTo(140+i*68,486);c.stroke()}
      dot(c,880,420,40,'#e0a66b');c.fillStyle='#5a4a7a';c.beginPath();c.moveTo(120,470);c.quadraticCurveTo(130,330,300,330);c.lineTo(820,340);c.quadraticCurveTo(860,350,860,470);c.closePath();c.fill();
      /* 이불 속: 따뜻한 공기가 갇혀 안에서만 맴돎 */
      c.save();c.beginPath();c.moveTo(140,465);c.quadraticCurveTo(150,350,300,350);c.lineTo(810,358);c.quadraticCurveTo(840,365,840,465);c.closePath();c.clip();c.fillStyle='rgba(255,120,60,.25)';c.fillRect(120,330,740,140);
      gasLoop(c,490,412,340,48,30,t,'#FF8A5C',31,.7,5);c.restore();
      /* 방 공기: 방 전체에 퍼진 차가운 공기가 이불 위에서 천천히 순환 */
      gasLoop(c,540,225,470,105,40,t,'#64D2FF',33,.22,5);
      tag(c,'이불 속 따뜻한 공기 (갇힘)',470,420,'#FFB36B',20);tag(c,'방 공기',540,145,'#64D2FF',22)}},
    {btn:'냄비 손잡이',how:['단열'],lines:['플라스틱 손잡이는 열을 잘 전도하지 않아서','손잡이 끝까지 입자의 흔들림이 거의 전해지지 않아요.'],draw:function(c,W,H,t,s,dt){
      if(!s.T){s.T=[];for(var i=0;i<20;i++)s.T.push(0);s.k=kArr([[8,1],[12,.03]])}diffuse(s.T,s.k,1,dt||0);
      c.fillStyle='#16161c';c.fillRect(40,110,1000,520);gasFlames(c,280,560,8,2,t);rr(c,120,570,320,14,6,'#2c2c2e');pot(c,140,420,360,540,'#2f6fae',{handle:false});steam(c,280,330,t,3,'rgba(255,255,255,.35)');
      rr(c,420,395,180,26,10,'#8a8f96');rr(c,600,388,300,40,18,'#2c2c2e');chain(c,420,408,900,408,s.T,t,8);
      c.save();c.translate(860,410);var g=c.createLinearGradient(-50,-50,50,50);g.addColorStop(0,'#f0bf92');g.addColorStop(1,'#c98a58');c.fillStyle=g;c.beginPath();c.roundRect(-45,-50,90,100,30);c.fill();c.restore();
      label(c,'금속',510,370,'#a1a1a6',22);label(c,'플라스틱 손잡이',720,360,'#a1a1a6',22);label(c,'손',940,350,'#e0a66b',24)}},
    {btn:'두꺼운 커튼',how:['단열'],lines:['커튼이 창가의 차가운 공기를 가둬 방 안으로 퍼지지 못하게 하고,','방 안의 열이 창으로 빠져나가는 것도 줄여요.'],draw:function(c,W,H,t){
      room(c,40,110,800,520,1);room(c,900,110,140,520,0);snow(c,900,110,140,520,t);rr(c,840,160,60,420,4,'#d8d0c0');c.fillStyle='rgba(170,210,240,.5)';c.fillRect(856,170,28,400);
      /* 커튼과 창 사이 좁은 틈: 식은 공기가 무거워 아래쪽에 고여 있음 */
      c.fillStyle='rgba(100,190,255,.18)';c.fillRect(796,400,44,200);gasBox(c,798,420,40,175,12,t,'#64D2FF',41,2,5);gasBox(c,798,190,40,200,3,t,'#7fb6e0',43,2,4);
      c.fillStyle='#6a3a6a';for(var f=0;f<6;f++){c.beginPath();c.moveTo(700+f*16,130);c.quadraticCurveTo(708+f*16+6*Math.sin(t+f),380,700+f*16,600);c.lineTo(716+f*16,600);c.quadraticCurveTo(722+f*16,380,716+f*16,130);c.fill()}
      /* 방 안: 따뜻한 공기가 부드럽게 돌다가 커튼에 막힘 */
      gasLoop(c,370,370,310,230,36,t,'#FF8A5C',45,.3,6);blockFlow(c,560,250,700,795,t,'#FF9F0A',5);
      tag(c,'갇힌 찬 공기',800,622,'#64D2FF',19);tag(c,'따뜻한 방 공기',370,150,'#FFB36B',24)}}],'sc-home');
})()}catch(e){console.warn(e)}


/* ---------- 표지: 눈 오는 밤, 보온병에서 따르는 김 나는 코코아 · 보온병 속 구조는 보여 주지 않음 ---------- */
COVER=function(c,W,H,t){var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0a1020');g.addColorStop(1,'#1a2030');c.fillStyle=g;c.fillRect(0,0,W,H);
  for(var i=0;i<120;i++){var a=(i*97.13)%1,b=(i*61.7)%1,x=(a*W+30*Math.sin(t*.8+i))%W,y=(b*H+t*(40+(i%5)*12))%H;dot(c,x,y,1.5+(i%4),'rgba(255,255,255,.75)')}
  c.fillStyle='#e8eef5';c.beginPath();c.moveTo(0,H);c.lineTo(0,710);c.quadraticCurveTo(700,650,W,720);c.lineTo(W,H);c.fill();
  /* 기울여 따르는 보온병 (바깥 모습) — 아래 "생각 열기" 카드와 겹치지 않도록 화면 위쪽에만 그림 */
  c.save();c.translate(1330,410);c.rotate(-1.0+.06*Math.sin(t*.8));var fg=c.createLinearGradient(-80,0,80,0);fg.addColorStop(0,'#7a1f2b');fg.addColorStop(.35,'#d84a5a');fg.addColorStop(1,'#5a1620');
  c.fillStyle=fg;c.beginPath();c.roundRect(-80,-60,160,360,30);c.fill();c.fillStyle='#c9ced3';c.beginPath();c.roundRect(-60,-110,120,60,12);c.fill();c.restore();
  /* 흘러내리는 코코아 */c.strokeStyle='#6b3a1f';c.lineWidth=14;c.lineCap='round';c.beginPath();c.moveTo(1205,335);c.quadraticCurveTo(1180,410,1185,540);c.stroke();
  /* 컵 */var cg=c.createLinearGradient(1080,0,1300,0);cg.addColorStop(0,'#cfd6de');cg.addColorStop(.4,'#ffffff');cg.addColorStop(1,'#aab3bc');c.fillStyle=cg;c.beginPath();c.moveTo(1080,530);c.lineTo(1290,530);c.lineTo(1270,710);c.lineTo(1100,710);c.closePath();c.fill();
  c.fillStyle='#6b3a1f';c.beginPath();c.ellipse(1185,535,100,16,0,0,6.2832);c.fill();steam(c,1185,510,t,4,'rgba(255,255,255,.55)');
  c.strokeStyle='#cfd6de';c.lineWidth=14;c.beginPath();c.arc(1300,610,40,-1.2,1.2);c.stroke()};
var E5={};END=[
 function(c,w,h,t){potCut(c,170,40,190,170,t,E5,{fire:2,handle:1,hand:1})},
 function(c,w,h,t){rr(c,150,30,140,250,30,'#3d4248');rr(c,166,46,108,218,22,'#07070c');rr(c,178,58,84,194,18,'#c0392b');c.fillStyle='#f4f4f6';c.fillRect(176,58,3,194);c.fillRect(262,58,3,194);c.fillRect(166,46,3,218);c.fillRect(272,46,3,218);
   emWave(c,250,110,272,110,t,'#FFD60A',4,14,.9);emWave(c,272,124,250,138,t,'#FFD60A',4,14,.5);label(c,'진공',360,160,'#a1a1a6',22);label(c,'은색 면',90,160,'#f4f4f6',22)},
 function(c,w,h,t){c.fillStyle='#3a2a20';c.fillRect(20,30,200,250);c.fillStyle='#1d2a3a';c.fillRect(260,30,200,250);for(var i=0;i<14;i++){var a=(i*97.13)%1;dot(c,270+a*180,30+((i*61.7%1)*250+t*25)%250,2,'#fff')}
   rr(c,210,40,60,230,4,'#d8d0c0');c.fillStyle='rgba(170,210,240,.6)';c.fillRect(218,48,10,214);c.fillRect(252,48,10,214);c.fillStyle='#141c26';c.fillRect(228,48,24,214);for(var k=0;k<9;k++)dot(c,240+5*Math.sin(t*3+k*2),60+k*24+4*Math.cos(t*2.6+k),3.5,'#9fb4c8');
   label(c,'방 안',110,60,'#FFB36B',20);label(c,'바깥',370,60,'#64D2FF',20);label(c,'갇힌 공기',240,300,'#9fb4c8',18)}];
