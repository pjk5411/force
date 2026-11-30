/* ============================================================
   열 7차시 · 열팽창 (실제 선팽창 계수, 1/℃: 철 12e-6, 구리 17e-6, 놋쇠 19e-6, 알루미늄 23e-6, 종이 약 5e-6)
   - 두 층 띠가 휘는 정도: 곡률 κ ≈ 1.5·Δα·ΔT/두께 (두 층 두께·단단함이 비슷할 때)
   - 액체 팽창: 물 밀도 표로 계산, 유리(붕규산) 부피 팽창 9.9e-6/℃ · 바깥 물 → 유리 → 속 물 순서로 데워짐
   ============================================================ */
try{(function(){var sv=$('#coverSvg');if(!sv)return;
  var s='<rect x="0" y="380" width="740" height="140" fill="#3a3a3c"/>';
  for(var i=0;i<8;i++)s+='<rect x="'+(20+i*95)+'" y="395" width="60" height="110" rx="6" fill="#6b4a2b"/>';
  s+='<rect x="0" y="420" width="355" height="22" fill="#a1a1a6"/><rect x="385" y="420" width="355" height="22" fill="#a1a1a6"/><rect x="0" y="470" width="355" height="22" fill="#a1a1a6"/><rect x="385" y="470" width="355" height="22" fill="#a1a1a6"/>';
  s+=AR(370,330,370,410,'#FFD60A',6)+TX(370,310,'이 틈은 왜 있을까?','#FFD60A',32);
  s+='<line x1="80" y1="60" x2="80" y2="300" stroke="#8a6440" stroke-width="12"/><line x1="660" y1="60" x2="660" y2="300" stroke="#8a6440" stroke-width="12"/><path d="M80 80 Q370 200 660 80" fill="none" stroke="#1d1d1f" stroke-width="5" stroke-opacity=".9"/><path d="M80 80 Q370 200 660 80" fill="none" stroke="#c7c7cc" stroke-width="3"/>';
  sv.innerHTML=s})()}catch(e){console.warn(e)}

try{
/* 7. 여름과 겨울 (과장) */
(function(){var sv=$('#ssSvg');if(!sv)return;var f=1,tg=1,rf=0;
  function draw(){var s='<rect x="0" y="0" width="1100" height="780" fill="'+(f>.5?'#1f3b57':'#2a2f3a')+'"/>';
    s+=TX(550,50,f>.5?'여름 (약 35 ℃)':'겨울 (약 영하 10 ℃)',f>.5?'#FF9F0A':'#64D2FF',34);
    /* 전봇대와 전깃줄 */
    s+='<line x1="80" y1="100" x2="80" y2="360" stroke="#8a6440" stroke-width="14"/><line x1="620" y1="100" x2="620" y2="360" stroke="#8a6440" stroke-width="14"/>';
    s+='<path d="M80 120 Q350 '+(150+110*f)+' 620 120" fill="none" stroke="#d1d1d6" stroke-width="4"/>'+TX(350,(150+110*f)/2+90,'전깃줄','#a1a1a6',24);
    /* 철탑 */
    var th=300+40*f;s+='<path d="M800 '+(400)+' L860 '+(400-th)+' L920 400 Z" fill="none" stroke="#c7c7cc" stroke-width="6"/><line x1="815" y1="'+(400-th*.3)+'" x2="905" y2="'+(400-th*.3)+'" stroke="#c7c7cc" stroke-width="4"/><line x1="835" y1="'+(400-th*.65)+'" x2="885" y2="'+(400-th*.65)+'" stroke="#c7c7cc" stroke-width="4"/>'+TX(860,430,'철탑','#a1a1a6',24);
    /* 철로 */
    var gap=60-44*f;s+='<rect x="0" y="560" width="1100" height="160" fill="#3a3a3c"/>';for(var i=0;i<9;i++)s+='<rect x="'+(i*120+(i>=4?100:20))+'" y="575" width="70" height="130" rx="6" fill="#6b4a2b"/>';
    s+='<rect x="0" y="600" width="'+(550-gap/2)+'" height="26" fill="#a1a1a6"/><rect x="'+(550+gap/2)+'" y="600" width="'+(550-gap/2)+'" height="26" fill="#a1a1a6"/>';
    s+='<rect x="0" y="660" width="'+(550-gap/2)+'" height="26" fill="#a1a1a6"/><rect x="'+(550+gap/2)+'" y="660" width="'+(550-gap/2)+'" height="26" fill="#a1a1a6"/>';
    s+=AR(550,520,550,592,'#FFD60A',6)+TX(550,505,'철로의 틈','#FFD60A',26);
    sv.innerHTML=s}
  function go(to){tg=to;cancelAnimationFrame(rf);(function g(){f+=(tg-f)*.08;draw();if(Math.abs(tg-f)>.01)rf=requestAnimationFrame(g);else{f=tg;draw()}})()}
  $$('#sc-season [data-ss]').forEach(function(b){b.addEventListener('click',function(){$$('#sc-season [data-ss]').forEach(function(x){x.className='btn'+(x===b?'':' ghost')});go(b.dataset.ss==='s'?1:0)})});
  draw();
})();
}catch(e){console.warn(e)}

try{
/* 7. 열팽창 입자 모형 (구리, 과장) */
(function(){var cv=$('#ltCv');if(!cv)return;
  var W=1100,H=780,c=hiDPI(cv,W,H),T=20,run=false,rf=0,t=0,NX=9,NY=7,A0=78,EXA=60,EXV=8,AL=17e-6;
  var P=[];for(var j=0;j<NY;j++)for(var i=0;i<NX;i++)P.push([i+(j%2)*.5,j*.866,Math.random()*6.3,Math.random()*6.3,8+Math.random()*5,9+Math.random()*5]);
  function a(Tc){return A0*(1+EXA*AL*(Tc-20))}
  function draw(){c.clearRect(0,0,W,H);var cx0=W/2,cy0=H/2+20;
    function box(sp,col,dash){var w=(NX-.5)*sp+60,h=(NY-1)*.866*sp+60;c.strokeStyle=col;c.lineWidth=4;c.setLineDash(dash||[]);c.strokeRect(cx0-w/2,cy0-h/2,w,h);c.setLineDash([])}
    var sp=a(T),amp=3*(1+EXV*(Math.sqrt((T+273.15)/293.15)-1));box(a(20),'#8e8e93',[12,10]);
    var ox=cx0-(NX-.5)*sp/2+sp*.25-sp*.25,oy=cy0-(NY-1)*.866*sp/2;
    P.forEach(function(p){var x=cx0+(p[0]-(NX-.5)/2+.25)*sp+amp*Math.sin(p[4]*t+p[2]),y=oy+p[1]*sp+amp*Math.cos(p[5]*t+p[3]);
      c.fillStyle='#c87533';c.beginPath();c.arc(x,y,24,0,6.2832);c.fill();c.fillStyle='rgba(255,255,255,.3)';c.beginPath();c.arc(x-8,y-8,7,0,6.2832);c.fill()});
    box(sp,'#FF9F0A');
    c.fillStyle='#a1a1a6';c.font='600 24px Pretendard Variable, system-ui';c.textAlign='center';
    c.fillText('구리 · 실제 길이 변화 '+((AL*(T-20))*100).toFixed(2)+' %',W/2,H-30)}
  function loop(tt){var last=loop.l||tt,dt=Math.min(.05,(tt-last)/1000);loop.l=tt;if(!run)return;t+=dt;draw();rf=requestAnimationFrame(loop)}
  $('#ltT').addEventListener('input',function(){T=+this.value;$('#ltTo').textContent=T+' ℃'});
  draw();reg('sc-lat',{enter:function(){if(!run){run=true;loop.l=0;rf=requestAnimationFrame(loop)}},leave:function(){run=false;cancelAnimationFrame(rf)}});
})();
}catch(e){console.warn(e)}

try{
/* 7. 알루미늄 테이프 (실제 크기로 계산: 반쪽 길이 50 mm, 두께 0.12 mm) */
(function(){var cv=$('#flCv');if(!cv)return;
  var W=1100,H=780,c=hiDPI(cv,W,H),dT=0,PXM=5000,LH=.05,K0=(Math.PI/2)/LH;
  function strip(cx,y0,k,alIn,lab){/* 철사 위에서 양쪽으로 내려가는 띠 */
    c.fillStyle='#f5f5f7';c.font='700 34px Pretendard Variable, system-ui';c.textAlign='center';c.fillText(lab,cx,y0-60);
    [1,-1].forEach(function(sg){var x=cx,y=y0,th=0,N=80,ds=LH/N,pts=[];
      for(var i=0;i<=N;i++){pts.push([x,y,th]);var dx=Math.cos(th)*ds*PXM,dy=Math.sin(th)*ds*PXM;x+=sg*dx;y+=dy;th+=k*ds}
      [[alIn?6:-6,'#d0d4da'],[alIn?-6:6,'#fbf6e9']].forEach(function(L){c.strokeStyle=L[1];c.lineWidth=11;c.lineCap='round';c.beginPath();
        pts.forEach(function(p,i){var nx=-Math.sin(p[2])*sg,ny=Math.cos(p[2]);var X=p[0]+nx*L[0],Y=p[1]+ny*L[0];i?c.lineTo(X,Y):c.moveTo(X,Y)});c.stroke()})});
    c.fillStyle='#8e8e93';c.beginPath();c.arc(cx,y0,7,0,6.2832);c.fill()}
  function draw(){c.clearRect(0,0,W,H);var dk=1.5*(23e-6-5e-6)*dT/1.2e-4;
    c.strokeStyle='#8e8e93';c.lineWidth=4;c.beginPath();c.moveTo(60,200);c.lineTo(W-60,200);c.stroke();
    strip(300,200,K0+dk,false,'(가) 종이 쪽으로 접음');strip(800,200,K0-dk,true,'(나) 알루미늄 쪽으로 접음');
    c.fillStyle='#3a3a3c';c.fillRect(180,640,740,60);c.fillStyle=dT>0?'rgba(255,69,58,'+(.3+dT/250)+')':'#48484a';c.fillRect(200,620,700,20);
    c.fillStyle='#a1a1a6';c.font='600 22px Pretendard Variable, system-ui';c.textAlign='center';c.fillText('가열 장치',550,680);
    c.textAlign='left';c.fillStyle='#d0d4da';c.fillRect(80,730,40,16);c.fillStyle='#a1a1a6';c.fillText('알루미늄박',130,746);c.fillStyle='#fbf6e9';c.fillRect(320,730,40,16);c.fillStyle='#a1a1a6';c.fillText('종이',370,746)}
  $('#foT').addEventListener('input',function(){dT=+this.value;$('#foTo').textContent='+'+dT+' ℃';draw()});draw();
})();
}catch(e){console.warn(e)}

try{
/* 7. 바이메탈 (놋쇠 위, 철 아래 · 길이 6 cm · 두께 1 mm) */
(function(){var cv=$('#bmCv');if(!cv)return;
  var W=1100,H=780,c=hiDPI(cv,W,H),T=20,mode='iron',EX=6,X0=200,Y0=330,L=600,LM=.06,SET={iron:170,fire:70};
  function kap(Tc){return 1.5*(19e-6-12e-6)*(Tc-20)/0.001}
  function defl(Tc){return EX*kap(Tc)*LM*LM/2*1000*10} /* 화면 px (1 mm = 10 px, 과장 EX배) */
  function draw(){c.clearRect(0,0,W,H);var d=defl(T),dS=defl(SET[mode]),show,on;
    if(mode==='iron'){show=Math.max(0,d-dS);on=d<dS}else{show=Math.min(d,dS);on=d>=dS}
    var kv=2*show/(L*L);
    c.fillStyle='#48484a';c.fillRect(X0-60,Y0-80,60,160);
    [[-9,'#d4a72c','놋쇠'],[9,'#8a8f96','철']].forEach(function(q){c.strokeStyle=q[1];c.lineWidth=18;c.beginPath();for(var i=0;i<=60;i++){var x=i/60*L,y=kv*x*x/2,sl=kv*x,n=1/Math.sqrt(1+sl*sl);var X=X0+x-sl*n*q[0]*0,Y=Y0+y+q[0]*n;i?c.lineTo(X,Y):c.moveTo(X,Y)}c.stroke();
      c.fillStyle=q[1];c.font='700 24px Pretendard Variable, system-ui';c.textAlign='left';c.fillText(q[2],X0+20,Y0+q[0]*4.6+(q[0]<0?-14:30))});
    var tipY=Y0+kv*L*L/2;
    var cy=mode==='iron'?Y0-20:Y0+dS+20;c.fillStyle='#FFD60A';c.beginPath();c.arc(X0+L,cy,10,0,6.2832);c.fill();c.fillStyle='#8e8e93';c.fillRect(X0+L-6,mode==='iron'?cy-120:cy+8,12,112);
    c.strokeStyle=on?'#FFD60A':'#6e6e73';c.lineWidth=4;c.beginPath();c.moveTo(X0+L,mode==='iron'?cy-120:cy+120);c.lineTo(X0+L+180,mode==='iron'?cy-120:cy+120);c.lineTo(X0+L+180,620);c.lineTo(X0-30,620);c.lineTo(X0-30,Y0+80);c.stroke();
    c.fillStyle='#3a3a3c';c.fillRect(X0+180,595,90,50);c.fillStyle='#fff';c.font='600 20px Pretendard Variable, system-ui';c.textAlign='center';c.fillText('전원',X0+225,627);
    if(mode==='iron'){c.fillStyle=on?'#FF453A':'#48484a';c.fillRect(X0+380,600,140,40);c.fillStyle='#fff';c.fillText('열선 '+(on?'켜짐':'꺼짐'),X0+450,627)}
    else{c.fillStyle=on?'#FF453A':'#48484a';c.beginPath();c.arc(X0+450,620,34,0,6.2832);c.fill();c.fillStyle='#fff';c.fillText(on?'따르릉!':'벨',X0+450,627)}
    $('#bmMsg').innerHTML=mode==='iron'?(on?'전기가 흘러 다리미가 데워져요.':'<b style="color:#FF9F0A">'+SET.iron+' ℃를 넘어 접점이 떨어졌어요.</b> 전기가 끊겨 더 뜨거워지지 않아요.'):(on?'<b style="color:#FF453A">'+SET.fire+' ℃가 넘어 접점에 닿았어요!</b> 경보가 울려요.':'평소에는 접점에 닿지 않아요.')}
  $('#bmT').addEventListener('input',function(){T=+this.value;$('#bmTo').textContent=T+' ℃';draw()});
  $$('#sc-bim [data-bm]').forEach(function(b){b.addEventListener('click',function(){mode=b.dataset.bm;$$('#sc-bim [data-bm]').forEach(function(x){x.className='btn'+(x===b?'':' ghost')});draw()})});
  draw();
})();
}catch(e){console.warn(e)}

try{
/* 7. 액체의 열팽창 · 처음엔 살짝 내려갔다가 올라감 */
(function(){var cv=$('#lqCv');if(!cv)return;
  var W=1100,H=780,c=hiDPI(cv,W,H),RHO=[[20,.99820],[30,.99565],[40,.99222],[50,.98803],[60,.98320]],V0=250e3,A=Math.PI*4,BG=9.9e-6,t=0,run=false,rf=0,Tl=20,Tg=20,hist=[];
  function rho(T){for(var i=1;i<RHO.length;i++)if(T<=RHO[i][0]){var a=RHO[i-1],b=RHO[i],f=(T-a[0])/(b[0]-a[0]);return a[1]+(b[1]-a[1])*f}return RHO[RHO.length-1][1]}
  function hmm(){return V0*((.99820/rho(Tl)-1)-BG*(Tg-20))/A}
  function draw(){c.clearRect(0,0,W,H);var h=hmm(),base=560,top0=300;
    c.fillStyle=t>0?'rgba(255,90,60,.25)':'rgba(120,160,200,.15)';c.fillRect(160,440,460,300);c.strokeStyle='#8e8e93';c.lineWidth=4;c.strokeRect(160,440,460,300);
    c.fillStyle='#a1a1a6';c.font='600 22px Pretendard Variable, system-ui';c.textAlign='center';c.fillText(t>0?'뜨거운 물 (60 ℃)':'',390,730);
    c.fillStyle='rgba(80,160,255,.85)';c.beginPath();c.moveTo(330,base-130);c.lineTo(450,base-130);c.lineTo(520,700);c.lineTo(260,700);c.closePath();c.fill();
    c.strokeStyle='#d1d1d6';c.lineWidth=5;c.stroke();
    c.fillStyle='#1c1c1e';c.fillRect(370,40,40,base-170);c.strokeStyle='#d1d1d6';c.lineWidth=3;c.strokeRect(370,40,40,base-170);
    var y=top0-h;c.fillStyle='rgba(80,160,255,.95)';c.fillRect(382,y,16,base-130-y);
    c.strokeStyle='#FFD60A';c.setLineDash([8,6]);c.beginPath();c.moveTo(340,top0);c.lineTo(440,top0);c.stroke();c.setLineDash([]);c.fillStyle='#FFD60A';c.textAlign='left';c.fillText('처음 높이',450,top0+8);
    /* 그래프 */
    var gx=680,gy=80,gw=380,gh=360;c.strokeStyle='#8e8e93';c.lineWidth=2;c.beginPath();c.moveTo(gx,gy);c.lineTo(gx,gy+gh);c.lineTo(gx+gw,gy+gh);c.stroke();
    function Y(v){return gy+gh*.85-v/320*gh*.8}c.setLineDash([6,6]);c.beginPath();c.moveTo(gx,Y(0));c.lineTo(gx+gw,Y(0));c.stroke();c.setLineDash([]);
    c.strokeStyle='#64D2FF';c.lineWidth=4;c.beginPath();hist.forEach(function(p,i){var x=gx+p[0]/60*gw;i?c.lineTo(x,Y(p[1])):c.moveTo(x,Y(p[1]))});c.stroke();
    c.fillStyle='#a1a1a6';c.textAlign='center';c.fillText('시간 →',gx+gw-40,gy+gh+28);c.textAlign='left';c.fillText('수면 높이',gx+6,gy-12);
    $('#lqH').textContent=(h>=0?'+':'')+h.toFixed(1)+' mm'}
  function loop(tt){var last=loop.l||tt,dt=Math.min(.05,(tt-last)/1000);loop.l=tt;if(!run)return;t+=dt;Tg+=(60-Tg)*dt/1.5;Tl+=(Tg-Tl)*dt/10;hist.push([t,hmm()]);draw();if(t<60)rf=requestAnimationFrame(loop);else run=false}
  function reset(){run=false;cancelAnimationFrame(rf);t=0;Tl=Tg=20;hist=[];draw()}
  $('#lqGo').addEventListener('click',function(){reset();t=.0001;run=true;loop.l=0;rf=requestAnimationFrame(loop)});$('#lqRe').addEventListener('click',reset);
  reset();reg('sc-liq',{leave:function(){run=false;cancelAnimationFrame(rf)}});
})();
}catch(e){console.warn(e)}

try{(function(){var p=$('#u7Pick');if(!p)return;
  makePicks(p,$('#u7Panels'),[
    {k:'rail',btn:'철로의 틈',how:['열팽창'],lines:['여름에 레일이 늘어나 휘지 않도록','레일과 레일 사이에 틈을 둬요.','요즘은 레일을 길게 이어 붙이고','늘어나는 힘을 버티게 만들기도 해요.'],ly:240},
    {k:'bridge',btn:'다리 이음매',how:['열팽창'],lines:['다리가 늘어나도 갈라지지 않도록','중간에 톱니 모양 이음매를 둬요.','여름에는 좁아지고 겨울에는 넓어져요.'],ly:240},
    {k:'pipe',btn:'가스관의 굽은 부분',how:['열팽창'],lines:['관이 늘어나면 굽은 부분이 휘어서','관이 터지거나 파손되지 않게 해요.'],ly:240},
    {k:'rc',btn:'철근 콘크리트',how:['열팽창'],lines:['철근과 콘크리트는 열팽창 정도가 비슷해요.','온도가 바뀌어도 서로 떨어지지 않아요.','치아 충전재도 치아와 비슷한 재료를 써요.'],ly:240},
    {k:'jar',btn:'안 열리는 병뚜껑',how:['열팽창'],path:[['뜨거운 물','#c0392b'],['금속 뚜껑','#8a8f96'],['유리병','#9fd6e0']],lines:['금속은 유리보다 많이 팽창해요.','뚜껑을 뜨거운 물에 잠깐 담그면','뚜껑이 더 커져서 쉽게 열려요.']},
    {k:'barrel',btn:'나무통의 금속 테',how:['열팽창'],lines:['금속 테를 가열해 늘린 뒤 나무통에 끼워요.','식으면 테가 줄어들며 통을 꽉 조여','액체가 새지 않아요.'],ly:240}]);
})()}catch(e){console.warn(e)}

try{(function(){var sv=$('#qbSvg');if(!sv)return;
  var s='<rect x="100" y="40" width="40" height="120" fill="#48484a"/><rect x="140" y="80" width="620" height="18" fill="#c87533"/><rect x="140" y="98" width="620" height="18" fill="#8a8f96"/>';
  s+=TX(800,96,'구리','#c87533',28,'start')+TX(800,126,'철','#a1a1a6',28,'start')+'<path d="M450 190 q-16 -26 0 -52 q16 26 0 52" fill="#FF6A3D"/>';sv.innerHTML=s})()}catch(e){console.warn(e)}
