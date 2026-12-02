/* ============================================================
   태양계 3차시 · 태양의 표면과 대기
   - 흑점 이동: 태양 자전(지구에서 본 주기, 적도 약 26.2일 · 위도가 높을수록 느림: 13.7 − 2.4 sin²φ °/일)
     화면 x = R sin(경도) cos(위도) → 가장자리에서는 조금씩만 움직이고 납작하게 보임
   - 쌀알 무늬: 세포(보로노이) 모양, 가운데 밝음(올라오는 뜨거운 기체), 테두리 어두움(내려가는 식은 기체), 수 분 만에 생기고 사라짐
   - 개기 일식: 달의 겉보기 크기가 태양보다 약간 큼, 다 가려야 채층·코로나가 보임
   ============================================================ */
function rotDeg(lat){var s=Math.sin(lat*Math.PI/180);return 13.7-2.4*s*s}
window.rotDeg=rotDeg;

try{coverAnim(function(c,t,u){var S=window.SA;S.stars(c,1920,1080,t,300,51,0);var r=300+140*u;S.sun(c,1560,470,r,t)})}catch(e){console.warn(e)}

try{
/* 3. 투영판 관측 */
(function(){var cv=$('#prCv');if(!cv)return;var day=0,play=false,pt=0,trace=true;
  var SP=[[18,-62,26],[16,-55,15],[-12,-35,22],[-20,10,14],[25,-80,12]];   /* [위도, 첫날 경도, 크기(‰ of R)] */
  var A=anim('sc-proj',cv,1040,660,function(c,t,dt){c.clearRect(0,0,1040,660);c.fillStyle='#0b0b0d';c.fillRect(0,0,1040,660);
    if(play){pt+=dt;if(pt>.9){pt=0;day++;if(day>12){day=12;play=false;$('#prPlay').textContent='날마다 넘겨 보기'}$('#prDay').value=day;$('#prDayo').textContent=(day+1)+'일째'}}
    /* 왼쪽: 망원경과 투영판 옆모습 */
    var S=window.SA;S.sun(c,60,90,34,t,{noProm:1});c.strokeStyle='rgba(255,214,10,.35)';c.lineWidth=2;for(var i=-1;i<=1;i++){c.beginPath();c.moveTo(90,105+i*10);c.lineTo(170,165+i*10);c.stroke()}
    c.save();c.translate(170,170);c.rotate(.62);c.fillStyle='#d1d1d6';c.fillRect(0,-16,170,32);c.fillStyle='#8e8e93';c.fillRect(170,-8,24,16);c.restore();
    c.strokeStyle='#8e8e93';c.lineWidth=4;c.beginPath();c.moveTo(230,230);c.lineTo(190,420);c.moveTo(230,230);c.lineTo(270,420);c.stroke();
    c.fillStyle='rgba(255,235,170,.25)';c.beginPath();c.moveTo(300,262);c.lineTo(330,320);c.lineTo(286,330);c.fill();
    c.save();c.translate(312,330);c.rotate(.62);c.fillStyle='#f5f5f7';c.fillRect(-50,0,100,6);c.restore();ctx_t(c,'투영판(흰 종이)',250,380,'#a1a1a6',18);ctx_t(c,'태양을 직접 보지 않아요',40,470,'#FF453A',20,'left',700);
    /* 오른쪽: 투영판 위의 태양 */
    var cx=700,cy=330,R=270;c.fillStyle='#f2f2ee';c.fillRect(cx-310,cy-310,620,620);
    var g=c.createRadialGradient(cx,cy,0,cx,cy,R);g.addColorStop(0,'#fffbe8');g.addColorStop(.75,'#f6e7b4');g.addColorStop(1,'#e2c27c');c.fillStyle=g;c.beginPath();c.arc(cx,cy,R,0,6.2832);c.fill();
    c.strokeStyle='#c7c7cc';c.lineWidth=1;c.beginPath();c.moveTo(cx-R-20,cy);c.lineTo(cx+R+20,cy);c.moveTo(cx,cy-R-20);c.lineTo(cx,cy+R+20);c.stroke();
    ctx_t(c,'동',cx-R-14,cy-10,'#3a3a3c',26,'right',700);ctx_t(c,'서',cx+R+14,cy-10,'#3a3a3c',26,'left',700);ctx_t(c,'북',cx,cy-R-30,'#3a3a3c',22,'center',700);
    function P(s,d){var lon=s[1]+rotDeg(s[0])*d,la=s[0]*Math.PI/180,lo=lon*Math.PI/180;return {x:cx+R*Math.sin(lo)*Math.cos(la),y:cy-R*Math.sin(la),z:Math.cos(lo)*Math.cos(la)}}
    SP.forEach(function(s){if(trace)for(var d=0;d<day;d++){var q=P(s,d);if(q.z>0){c.fillStyle='rgba(10,132,255,.45)';c.beginPath();c.arc(q.x,q.y,4,0,6.2832);c.fill()}}
      var p=P(s,day);if(p.z<=0)return;var w=s[2]/1000*R*Math.max(.15,p.z),h=s[2]/1000*R;c.fillStyle='rgba(60,40,20,.45)';c.beginPath();c.ellipse(p.x,p.y,w*1.7,h*1.7,0,0,6.2832);c.fill();c.fillStyle='#1d1208';c.beginPath();c.ellipse(p.x,p.y,w,h,0,0,6.2832);c.fill()});
    ctx_t(c,(day+1)+'일째',cx+R-10,cy+R+34,'#1d1d1f',26,'right',700);
    /* 노란 고리 흑점: 날마다 투영판 위에서 움직인 거리 */ var hs=SP[4],hp=P(hs,day);if(hp.z>0){c.strokeStyle='#FFB800';c.lineWidth=3;c.beginPath();c.arc(hp.x,hp.y,16,0,6.2832);c.stroke()}
    c.fillStyle='#1c1c1e';c.beginPath();c.roundRect(10,490,380,160,12);c.fill();ctx_t(c,'노란 고리 흑점이 하루에 움직인 거리',22,518,'#FFD60A',18,'left',700);
    for(var d2=1;d2<=12;d2++){var a1=P(hs,d2-1),a2=P(hs,d2),ok=a1.z>0&&a2.z>0&&d2<=day,len=ok?Math.abs(a2.x-a1.x):0,bh=len*1.6;c.fillStyle=ok?'#FFB800':'#3a3a3c';c.fillRect(22+(d2-1)*30,632-Math.max(3,bh),20,Math.max(3,bh));if(d2%2===1)ctx_t(c,d2+'',32+(d2-1)*30,646,'#8e8e93',12,'center')}
    ctx_t(c,'가장자리 → 짧게 · 가운데 → 길게',380,518+20,'#a1a1a6',14,'right',600)});
  function set(){$('#prDayo').textContent=(day+1)+'일째';A.draw()}
  $('#prDay').addEventListener('input',function(){day=+this.value;play=false;set()});
  $('#prPlay').addEventListener('click',function(){if(play){play=false;this.textContent='날마다 넘겨 보기';return}if(day>=12)day=0;play=true;pt=0;this.textContent='멈추기';set()});
  $('#prTrace').addEventListener('click',function(e){e.preventDefault();trace=!trace;this.classList.toggle('on',trace);A.draw()});
})();
}catch(e){console.warn(e)}

try{
/* 3. 광구 확대: 쌀알 무늬(위에서 본 모습 + 광구 아래 대류 단면) · 흑점 */
(function(){var cv=$('#sfCv');if(!cv)return;var view=0,W=1040,H=580,S=window.SA;
  var G1=Gran(240,60,58),G2=Gran(260,145,150),F=new SFluid(80,22,{buoy:.12,kappa:.03,heat:[[20,21,100,2],[0,1,8,2]]}),FC=document.createElement('canvas');FC.width=80;FC.height=22;var FX=FC.getContext('2d'),FI=FX.createImageData(80,22);for(var i=0;i<360;i++)F.tr.push([Math.random()*80,1+Math.random()*20]);
  for(i=0;i<200;i++)F.step(.4);
  var NOTE=['<b>광구</b> : 우리 눈에 보이는 태양의 둥근 표면이에요. 가장자리가 조금 더 어둡게 보여요.','<b>쌀알 무늬</b> : 밝은 가운데는 뜨거운 기체가 <b style="color:#FF9F0A">올라오는</b> 곳, 어두운 좁은 테두리는 식은 기체가 <b style="color:#64D2FF">내려가는</b> 곳이에요. 아래 단면처럼 광구 아래의 <b>대류</b> 때문에 생겨요.','<b>흑점</b> : 가운데 가장 어두운 <b>암부</b>와 가는 줄무늬가 바깥으로 뻗은 <b>반암부</b>로 되어 있어요. 주변(약 6000 ℃)보다 온도가 낮아(약 4000 ℃) 어둡게 보여요.'];
  var A=anim('sc-surf',cv,W,H,function(c,t,dt){dt=dt||.016;c.clearRect(0,0,W,H);c.fillStyle='#000';c.fillRect(0,0,W,H);
    if(view===0){S.stars(c,W,H,t,80,52,0);S.sun(c,W/2,H/2,250,t);ctx_t(c,'광구',W/2+180,H/2-200,'#FFD60A',28,'left',700);return}
    if(view===1){G1.tick(dt,2);var tx=20,ty=40,tw=1000,th=250;c.imageSmoothingEnabled=true;c.drawImage(G1.cv,tx,ty,tw,th);ctx_t(c,'위에서 본 광구 (쌀알 무늬 · 세포 하나의 폭 약 1000 km)',tx,28,'#fff',20,'left',700);
      var M=G1.marks(),kx=tw/240,ky=th/60;M.up.slice(0,9).forEach(function(q){var x=tx+q[0]*kx,y=ty+q[1]*ky;if(x<tx+30||x>tx+tw-30||y<ty+30||y>ty+th-30)return;ctx_ar(c,x,y+18,x,y-18,'rgba(255,255,255,.95)',4)});
      M.dn.slice(0,14).forEach(function(q){var x=tx+q[0]*kx,y=ty+q[1]*ky;if(x<tx+20||x>tx+tw-20||y<ty+20||y>ty+th-20)return;c.fillStyle='#64D2FF';c.beginPath();c.arc(x,y,6,0,6.2832);c.fill();c.strokeStyle='#0b2a4a';c.lineWidth=2;c.beginPath();c.moveTo(x-3.5,y-3.5);c.lineTo(x+3.5,y+3.5);c.moveTo(x+3.5,y-3.5);c.lineTo(x-3.5,y+3.5);c.stroke()});
      c.fillStyle='rgba(0,0,0,.6)';c.beginPath();c.roundRect(tx+tw-330,ty+th-44,320,36,10);c.fill();ctx_ar(c,tx+tw-310,ty+th-14,tx+tw-310,ty+th-36,'#fff',3);ctx_t(c,'올라옴',tx+tw-296,ty+th-18,'#fff',18,'left',700);c.fillStyle='#64D2FF';c.beginPath();c.arc(tx+tw-200,ty+th-26,6,0,6.2832);c.fill();ctx_t(c,'내려감(테두리)',tx+tw-186,ty+th-18,'#64D2FF',18,'left',700);
      var n=Math.min(6,Math.ceil(dt*60));for(var s=0;s<n;s++)F.step(.35);
      var bx=20,by=330,bw=1000,bh=230,cw=bw/F.nx,ch=bh/F.ny;c.save();c.beginPath();c.roundRect(bx,by,bw,bh,10);c.clip();
      var mT=0;for(var k2=0;k2<F.T.length;k2++)mT+=F.T[k2];mT/=F.T.length;function cf(T){return .5+(T-mT)/45}
      for(var k3=0;k3<F.T.length;k3++){var f=Math.max(0,Math.min(1,cf(F.T[k3]))),o=k3*4;FI.data[o]=120+135*f;FI.data[o+1]=30+200*f;FI.data[o+2]=5+120*f*f*f;FI.data[o+3]=255}FX.putImageData(FI,0,0);c.imageSmoothingEnabled=true;c.drawImage(FC,bx,by,bw,bh);
      F.tr.forEach(function(q){c.fillStyle=sunT(cf(F.samp(F.T,q[0],q[1]))*1.1);c.beginPath();c.arc(bx+q[0]*cw,by+q[1]*ch,3,0,6.2832);c.fill()});
      for(var i2=4;i2<F.nx;i2+=8)for(var j=5;j<F.ny-3;j+=6){var vx=F.samp(F.u,i2,j),vy=F.samp(F.v,i2,j),sp=Math.hypot(vx,vy);if(sp<.05)continue;var k=Math.min(26,sp*30)/sp,x0=bx+i2*cw,y0=by+j*ch;ctx_ar(c,x0,y0,x0+vx*k,y0+vy*k,vy<0?'rgba(255,255,255,.85)':'rgba(140,210,255,.9)',2.5)}
      c.restore();ctx_t(c,'광구 아래를 옆에서 자른 모습 · 아래쪽이 뜨거워요 (대류)',bx,by-10,'#fff',20,'left',700);ctx_t(c,'↑ 광구 표면',bx+bw-10,by+22,'#fff',18,'right',700);return}
    G2.tick(dt,3);c.imageSmoothingEnabled=true;c.drawImage(G2.cv,0,0,W,H);spotDraw(c,W/2-40,H/2+10,210,t,7);spotDraw(c,880,120,62,t,23,1);
    [[150,470,5],[220,90,4],[760,470,6],[960,330,4]].forEach(function(p){c.fillStyle='rgba(40,15,5,.85)';c.beginPath();c.arc(p[0],p[1],p[2],0,6.2832);c.fill()});
    ctx_ar(c,170,140,W/2-75,H/2-5,'#fff',3);ctx_t(c,'암부 (가장 어두움)',30,130,'#fff',22,'left',800);ctx_ar(c,170,530,W/2-120,H/2+160,'#fff',3);ctx_t(c,'반암부 (가는 줄무늬)',30,545,'#fff',22,'left',800);
    c.fillStyle='rgba(0,0,0,.55)';c.beginPath();c.roundRect(W-330,H-60,310,44,10);c.fill();ctx_t(c,'흑점 약 4000 ℃ · 주변 약 6000 ℃',W-30,H-30,'#fff',20,'right',700)});
  function set(){$('#sfNote').innerHTML=NOTE[view];A.draw()}
  $$('#sfTab .btn').forEach(function(b){b.addEventListener('click',function(){view=+b.dataset.v;$$('#sfTab .btn').forEach(function(x){x.classList.toggle('sel',x===b)});pop();set()})});set();
})();
}catch(e){console.warn(e)}

try{
/* 3. 개기 일식으로 보는 태양의 대기 */
(function(){var cv=$('#atCv');if(!cv)return;var m=10,auto=false,fl=-9,W=1040,H=660,S=window.SA;
  function cover(d,R,r){if(d>=R+r)return 0;if(d<=r-R)return 1;var a=R*R*Math.acos((d*d+R*R-r*r)/(2*d*R))+r*r*Math.acos((d*d+r*r-R*R)/(2*d*r))-.5*Math.sqrt((-d+R+r)*(d+R-r)*(d-R+r)*(d+R+r));return a/(Math.PI*R*R)}
  var RAY=[];(function(){var q=S.R(9);for(var i=0;i<22;i++)RAY.push([q()*6.2832,1.6+q()*1.6,.05+q()*.1])})();
  var A=anim('sc-atm',cv,W,H,function(c,t,dt){if(auto){m+=dt*(Math.abs(m-50)<6?2.2:9);if(m>92){m=92;auto=false}$('#atM').value=m}
    var cx=W/2,cy=H/2,R=150,mr=157,mx=cx+(m-50)/50*480,f=cover(Math.abs(mx-cx),R,mr),tot=f>.999,sky=Math.pow(1-f,.35);
    var gs=c.createLinearGradient(0,0,0,H);gs.addColorStop(0,'rgb('+Math.round(40+60*sky)+','+Math.round(70+110*sky)+','+Math.round(120+120*sky)+')');gs.addColorStop(1,'rgb('+Math.round(20+80*sky)+','+Math.round(30+130*sky)+','+Math.round(60+140*sky)+')');
    c.fillStyle=gs;c.fillRect(0,0,W,H);if(sky<.25)S.stars(c,W,H,t,70,53,0);
    if(tot){coronaDraw(c,cx,cy,R,t,1);chromoDraw(c,cx,cy,R,t,1);
      promDraw(c,cx,cy,R,-.8,R*.5,t,3);promDraw(c,cx,cy,R,2.5,R*.32,t,5);
      var ep=(t%14)/14;promDraw(c,cx,cy,R,3.7,R*.38,t,8,ep<.55?0:Math.min(1,(ep-.55)/.45))}
    else{S.glow(c,cx,cy,R*(1.6+.8*(1-f)),'rgba(255,255,230,'+(.9*(1-f)+.1)+')');S.sun(c,cx,cy,R,t,{noProm:1,noCorona:1})}
    /* 플레어 */
    if(t-fl<4){var k=(t-fl)/4,an=-.5,fx=cx+R*Math.cos(an),fy=cy+R*Math.sin(an);S.glow(c,fx,fy,50+(1-k)*120,'rgba(255,255,255,'+Math.max(0,1-k*1.6)+')');
      var rr=R*(.2+k*1.8),bx2=fx+Math.cos(an)*rr*.9,by2=fy+Math.sin(an)*rr*.9;c.save();c.globalAlpha=Math.max(0,1-k);c.lineWidth=3;
      for(var q2=0;q2<5;q2++){c.strokeStyle=q2%2?'rgba(255,200,140,.7)':'rgba(255,140,80,.6)';c.beginPath();c.ellipse(bx2,by2,rr*(.7+q2*.07),rr*(.55+q2*.06),an,0,6.2832);c.stroke()}
      for(q2=0;q2<60;q2++){var aa=q2/60*6.2832,r2=rr*(.5+.5*Math.abs(Math.sin(q2*2.1)));c.fillStyle='rgba(255,220,170,.8)';c.fillRect(bx2+Math.cos(aa)*r2,by2+Math.sin(aa)*r2*.8,2.5,2.5)}c.restore();
      ctx_t(c,'플레어 : 흑점 부근의 강력한 폭발',W-24,H-24,'#FFD60A',26,'right',700)}
    /* 달 */
    c.fillStyle='#07080b';c.beginPath();c.arc(mx,cy,mr,0,6.2832);c.fill();
    if(f>.985&&!tot){var side=mx>cx?-1:1;S.glow(c,cx+side*R*.97,cy,60,'rgba(255,255,255,.95)')}
    if(tot){ctx_t(c,'코로나',cx+R*1.9,cy-R*1.3,'#fff',28,'left',700);ctx_t(c,'채층(붉은 고리)',cx-R-20,cy+R+50,'#ff7a95',26,'right',700);ctx_t(c,'홍염',cx+R*.7+40,cy-R*1.05,'#ff7a95',26,'left',700)}
    ctx_t(c,'태양이 가려진 정도 '+Math.round(f*100)+'%',24,40,'#fff',24,'left',700);
    $('#atNote').innerHTML=tot?'<b>개기 일식!</b> 광구가 다 가려지자 붉은 <b>채층</b>, 멀리 뻗은 흰 <b>코로나</b>, 불꽃처럼 솟은 <b>홍염</b>이 보여요.':f>.5?'광구가 조금이라도 보이면 너무 밝아서 대기가 보이지 않아요. 끝까지 가려 보세요.':'달을 움직여 태양(광구)을 가려 보세요.'});
  $('#atM').addEventListener('input',function(){m=+this.value;auto=false;A.draw()});
  $('#atAuto').addEventListener('click',function(){m=8;auto=true;pop();A.go()});
  $('#atFlare').addEventListener('click',function(){fl=A.t;pop();A.go()});
})();
}catch(e){console.warn(e)}

try{(function(){var sv=$('#qlSvg');if(!sv)return;var cx=450,cy=160,R=80,s='<rect width="900" height="320" rx="16" fill="#05060a"/>'+starsSVG(900,320,40,5);
  s+='<defs><radialGradient id="qlc" cx="50%" cy="50%" r="50%"><stop offset=".3" stop-color="#fff" stop-opacity=".9"/><stop offset=".6" stop-color="#dfe6ff" stop-opacity=".35"/><stop offset="1" stop-color="#dfe6ff" stop-opacity="0"/></radialGradient></defs>';
  s+='<circle cx="'+cx+'" cy="'+cy+'" r="'+(R*2.6)+'" fill="url(#qlc)"/>';
  for(var i=0;i<14;i++){var a=i/14*6.2832+.2,L=R*(1.7+(i%3)*.4);s+='<path d="M'+(cx+Math.cos(a-.06)*R)+' '+(cy+Math.sin(a-.06)*R)+' L'+(cx+Math.cos(a)*L)+' '+(cy+Math.sin(a)*L)+' L'+(cx+Math.cos(a+.06)*R)+' '+(cy+Math.sin(a+.06)*R)+'Z" fill="#fff" opacity=".35"/>'}
  s+='<circle cx="'+cx+'" cy="'+cy+'" r="'+(R+3)+'" fill="none" stroke="#ff3c64" stroke-width="5"/><circle cx="'+cx+'" cy="'+cy+'" r="'+R+'" fill="#07080b"/>';
  s+='<line x1="'+(cx+R*1.5)+'" y1="'+(cy-R*1.2)+'" x2="700" y2="60" stroke="#FFD60A" stroke-width="3"/>'+TX(712,68,'A','#FFD60A',36,'start',700);
  s+='<line x1="'+(cx-R-4)+'" y1="'+(cy+20)+'" x2="250" y2="250" stroke="#FFD60A" stroke-width="3"/>'+TX(226,272,'B','#FFD60A',36,'middle',700);
  sv.innerHTML=s})()}catch(e){console.warn(e)}

/* ---------- 정리 카드 모션 ---------- */
var EG=null;
END=[
 function(c,w,h,t){if(!EG)EG=Gran(150,96,46);EG.tick(.016,3);c.imageSmoothingEnabled=true;c.drawImage(EG.cv,0,0,w,h);spotDraw(c,300,150,82,t,7);
   c.fillStyle='rgba(0,0,0,.55)';c.beginPath();c.roundRect(10,10,140,34,8);c.fill();ctx_t(c,'쌀알 무늬',80,34,'#FFD60A',20,'center',800);c.fillStyle='rgba(0,0,0,.55)';c.beginPath();c.roundRect(230,252,140,34,8);c.fill();ctx_t(c,'흑점',300,276,'#fff',20,'center',800)},
 function(c,w,h,t){endBg(c,w,h,'#06080f');var cx=w/2,cy=h/2,R=70;coronaDraw(c,cx,cy,R,t,1);chromoDraw(c,cx,cy,R,t,1);c.fillStyle='#000';c.beginPath();c.arc(cx,cy,R,0,6.2832);c.fill();
   ctx_t(c,'코로나',w-16,30,'#fff',20,'right',800);ctx_t(c,'채층',cx-R-10,cy+R+26,'#ff7a95',20,'right',800)},
 function(c,w,h,t){endBg(c,w,h,'#05060a');var cx=w/2,cy=h+330,R=400;var S=window.SA;S.sun(c,cx,cy,R,t,{noProm:1,noCorona:1,noSpots:1});chromoDraw(c,cx,cy,R,t,.8);
   promDraw(c,cx,cy,R,-Math.PI/2-.2,140,t,3);var k=(t%4)/4;if(k<.5){S.glow(c,cx+130,h-62,30+90*(.5-k),'rgba(255,255,255,'+(1-2*k)+')')}
   ctx_t(c,'홍염',cx-60,40,'#ff7a95',22,'center',800);ctx_t(c,'플레어',cx+150,40,'#FFD60A',22,'center',800)}];
