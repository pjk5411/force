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
    ctx_t(c,(day+1)+'일째',cx+R-10,cy+R+34,'#1d1d1f',26,'right',700)});
  function set(){$('#prDayo').textContent=(day+1)+'일째';A.draw()}
  $('#prDay').addEventListener('input',function(){day=+this.value;play=false;set()});
  $('#prPlay').addEventListener('click',function(){if(play){play=false;this.textContent='날마다 넘겨 보기';return}if(day>=12)day=0;play=true;pt=0;this.textContent='멈추기';set()});
  $('#prTrace').addEventListener('click',function(e){e.preventDefault();trace=!trace;this.classList.toggle('on',trace);A.draw()});
})();
}catch(e){console.warn(e)}

try{
/* 3. 광구 확대: 쌀알 무늬(세포 무늬 계산) · 흑점 */
(function(){var cv=$('#sfCv');if(!cv)return;var view=0,W=1040,H=580,GW=260,GH=145,K=W/GW,fc=0;
  var off=document.createElement('canvas');off.width=GW;off.height=GH;var oc=off.getContext('2d'),img=oc.createImageData(GW,GH),SEED=[];
  function seed(){return {x:Math.random()*GW,y:Math.random()*GH,b:Math.random()*6.28,l:4+Math.random()*4,vx:(Math.random()-.5)*1.2,vy:(Math.random()-.5)*1.2}}
  for(var i=0;i<150;i++)SEED.push(seed());
  function gran(t,dt,spot){if((fc++)%3)return;dt*=3;SEED.forEach(function(s,i){s.b+=dt;s.x+=s.vx*dt;s.y+=s.vy*dt;if(s.b>s.l){SEED[i]=seed();SEED[i].b=0}});
    var d=img.data,cxs=GW*.5,cys=GH*.5;for(var y=0;y<GH;y++)for(var x=0;x<GW;x++){var d1=1e9,d2=1e9,bi=0;for(var k=0;k<SEED.length;k++){var s=SEED[k],dx=x-s.x,dy=y-s.y,q=dx*dx+dy*dy;if(q<d1){d2=d1;d1=q;bi=k}else if(q<d2)d2=q}
      var e=Math.sqrt(d2)-Math.sqrt(d1),life=Math.sin(Math.PI*Math.min(1,SEED[bi].b/SEED[bi].l)),v=Math.min(1,e/2.6)*(.72+.28*life),o=(y*GW+x)*4;
      var r=200+55*v,g=110+120*v,b=30+80*v;
      d[o]=r;d[o+1]=g;d[o+2]=b;d[o+3]=255}
    oc.putImageData(img,0,0)}
  var NOTE=['<b>광구</b> : 우리 눈에 보이는 태양의 둥근 표면이에요. 가장자리가 조금 더 어둡게 보여요.','<b>쌀알 무늬</b> : 밝은 가운데는 뜨거운 기체가 <b style="color:#FF9F0A">올라오는</b> 곳, 어두운 테두리는 식은 기체가 <b style="color:#64D2FF">내려가는</b> 곳이에요. 광구 아래의 <b>대류</b> 때문에 생겨요.','<b>흑점</b> : 주변(약 6000 ℃)보다 온도가 낮아(약 4000 ℃) 어둡게 보여요. 크기와 모양이 여러 가지이고, 흑점 수는 약 11년을 주기로 늘었다 줄어요.'];
  var A=anim('sc-surf',cv,W,H,function(c,t,dt){c.clearRect(0,0,W,H);c.fillStyle='#000';c.fillRect(0,0,W,H);
    if(view===0){window.SA.stars(c,W,H,t,80,52,0);window.SA.sun(c,W/2,H/2,250,t);ctx_t(c,'광구',W/2+180,H/2-200,'#FFD60A',28,'left',700)}
    else{gran(t,dt||.016,view===2);c.imageSmoothingEnabled=true;c.drawImage(off,0,0,W,H);
      if(view===2){var sx=W/2,sy=H/2-10,pr=175,ur=80;c.save();c.beginPath();c.ellipse(sx,sy,pr,pr*.92,0,0,6.2832);c.clip();var pg=c.createRadialGradient(sx,sy,ur,sx,sy,pr);pg.addColorStop(0,'#5a2c10');pg.addColorStop(1,'#a8601e');c.fillStyle=pg;c.fillRect(sx-pr,sy-pr,2*pr,2*pr);
        for(var a=0;a<6.2832;a+=.045){var w=.5+.5*Math.sin(a*13+Math.sin(a*5)*2);c.strokeStyle='rgba('+(w>.5?'230,150,60':'70,30,10')+','+(.35+.3*w)+')';c.lineWidth=3;c.beginPath();c.moveTo(sx+Math.cos(a)*ur,sy+Math.sin(a)*ur*.92);c.lineTo(sx+Math.cos(a)*pr,sy+Math.sin(a)*pr*.92);c.stroke()}
        c.restore();var ug=c.createRadialGradient(sx,sy,0,sx,sy,ur);ug.addColorStop(0,'#1a0c05');ug.addColorStop(1,'#33170a');c.fillStyle=ug;c.beginPath();c.ellipse(sx,sy,ur,ur*.92,0,0,6.2832);c.fill();
        ctx_t(c,'암부(가장 어두움)',sx,sy+8,'#e5c9a8',22,'center',700);ctx_t(c,'반암부',sx+pr-20,sy-pr*.6,'#fff',22,'left',700)}
      if(view===1){[5,40,90].forEach(function(i){var q=SEED[i],px=q.x*K,py=q.y*K;if(py<H-170){ctx_ar(c,px,py+24,px,py-24,'#fff',4);ctx_t(c,'올라옴',px+8,py+6,'#fff',18)}});
        c.fillStyle='rgba(0,0,0,.55)';c.beginPath();c.roundRect(20,H-150,W-40,130,16);c.fill();
        /* 단면: 대류 고리 속 입자 */
        for(var j=0;j<4;j++){var x0=80+j*240;for(var k=0;k<10;k++){var a=t*1.3+k*.628,px=x0+100+Math.cos(a)*90,py=H-85+Math.sin(a)*42;c.fillStyle=Math.sin(a)<0?'#FFB340':'#9ad0ff';c.beginPath();c.arc(px,py,4.5,0,6.2832);c.fill()}}
        ctx_t(c,'옆에서 자른 모습 : 뜨거운 기체가 올라왔다 식어서 내려가요 (대류)',W/2,H-160,'#fff',22,'center',700);ctx_t(c,'폭 약 1000 km 세포 · 몇 분마다 바뀜',W-30,40,'#fff',22,'right',700)}
      else{ctx_t(c,'흑점 약 4000 ℃',W/2,H/2+205,'#fff',28,'center',700);ctx_t(c,'주변 광구 약 6000 ℃',W-30,40,'#fff',24,'right',700)}}});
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
    if(tot){c.save();c.globalAlpha=.9;var g=c.createRadialGradient(cx,cy,R,cx,cy,R*3.2);g.addColorStop(0,'rgba(255,255,255,.85)');g.addColorStop(.25,'rgba(230,235,255,.35)');g.addColorStop(1,'rgba(200,210,255,0)');c.fillStyle=g;c.beginPath();c.arc(cx,cy,R*3.2,0,6.2832);c.fill();
      RAY.forEach(function(q){var a=q[0]+Math.sin(t*.2+q[0])*.03,L=R*q[1],w=q[2];var gr=c.createRadialGradient(cx,cy,R,cx,cy,L);gr.addColorStop(0,'rgba(255,255,255,.5)');gr.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=gr;c.beginPath();c.moveTo(cx+Math.cos(a-w)*R,cy+Math.sin(a-w)*R);c.lineTo(cx+Math.cos(a)*L,cy+Math.sin(a)*L);c.lineTo(cx+Math.cos(a+w)*R,cy+Math.sin(a+w)*R);c.fill()});c.restore();
      c.strokeStyle='rgba(255,60,90,.9)';c.lineWidth=6;c.shadowColor='#ff2a5a';c.shadowBlur=12;c.beginPath();c.arc(cx,cy,R+3,0,6.2832);c.stroke();c.shadowBlur=0;
      [[-.8,.2],[2.4,.14],[3.6,.17]].forEach(function(p,i){var h=R*p[1]*(.8+.2*Math.sin(t+i));c.strokeStyle='rgba(255,80,120,.9)';c.lineWidth=7;c.beginPath();for(var s=0;s<=16;s++){var uu=s/16,an=p[0]-.08+.16*uu,rr=R+h*Math.sin(Math.PI*uu);s?c.lineTo(cx+Math.cos(an)*rr,cy+Math.sin(an)*rr):c.moveTo(cx+Math.cos(an)*rr,cy+Math.sin(an)*rr)}c.stroke()})}
    else{S.glow(c,cx,cy,R*(1.6+.8*(1-f)),'rgba(255,255,230,'+(.9*(1-f)+.1)+')');S.sun(c,cx,cy,R,t,{noProm:1,noCorona:1})}
    /* 플레어 */
    if(t-fl<3){var k=(t-fl)/3,fx=cx+R*Math.cos(-.5),fy=cy+R*Math.sin(-.5);S.glow(c,fx,fy,40+(1-k)*80,'rgba(255,255,255,'+(1-k)+')');
      c.strokeStyle='rgba(255,150,80,'+(1-k)+')';c.lineWidth=5;c.beginPath();c.arc(fx+Math.cos(-.5)*k*260,fy+Math.sin(-.5)*k*260,30+k*140,0,6.2832);c.stroke();ctx_t(c,'플레어 : 흑점 부근의 강력한 폭발',W-24,H-24,'#FFD60A',26,'right',700)}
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
END=[
 function(c,w,h,t){var S=window.SA;endBg(c,w,h,'#200800');S.sun(c,w/2,h*1.55,h*1.45,t,{noProm:1,noCorona:1});
   var q=S.R(31);for(var i=0;i<60;i++){var x=q()*w,y=q()*h*.8,r=10+q()*14,f=.5+.5*Math.sin(t*2+i);c.strokeStyle='rgba(120,40,0,'+(.25+.2*f)+')';c.lineWidth=2;c.beginPath();c.arc(x,y,r,0,6.2832);c.stroke()}
   c.fillStyle='rgba(110,45,10,.75)';c.beginPath();c.ellipse(300,130,48,34,0,0,6.2832);c.fill();c.fillStyle='#1d0a03';c.beginPath();c.ellipse(300,130,24,17,0,0,6.2832);c.fill();
   ctx_t(c,'흑점 : 온도가 낮아 어두움',300,200,'#fff',18,'center',700);ctx_t(c,'쌀알 무늬',100,60,'#FFD60A',20,'center',700)},
 function(c,w,h,t){var S=window.SA;endBg(c,w,h);var cx=w/2,cy=h/2-6,r=82;
   for(var i=0;i<14;i++){var a=i*.449+.2,L=r*(1.6+.5*Math.sin(i*1.7+t*.4));var g=c.createRadialGradient(cx,cy,r,cx,cy,L);g.addColorStop(0,'rgba(255,255,255,.45)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.beginPath();c.moveTo(cx+Math.cos(a-.1)*r,cy+Math.sin(a-.1)*r);c.lineTo(cx+Math.cos(a)*L,cy+Math.sin(a)*L);c.lineTo(cx+Math.cos(a+.1)*r,cy+Math.sin(a+.1)*r);c.fill()}
   c.strokeStyle='rgba(255,70,90,'+(.75+.2*Math.sin(t*3))+')';c.lineWidth=5;c.beginPath();c.arc(cx,cy,r+2,0,6.2832);c.stroke();c.fillStyle='#000';c.beginPath();c.arc(cx,cy,r,0,6.2832);c.fill();
   ctx_t(c,'채층 (붉은 층)',cx-r-14,cy+r+18,'#FF6A7A',18,'right',700);ctx_t(c,'코로나',cx+r+40,cy-r+10,'#fff',20,'left',700);ctx_t(c,'개기 일식 때 잘 보여요',cx,h-10,'#a1a1a6',16,'center',600)},
 function(c,w,h,t){var S=window.SA;endBg(c,w,h);S.sun(c,w/2,h+150,260,t,{noProm:1,noCorona:1});var u=(t%4)/4,cx=150,by=h-110+0;
   c.strokeStyle='rgba(255,90,40,.9)';c.lineWidth=10;c.lineCap='round';c.beginPath();c.moveTo(cx-50,by+40);c.bezierCurveTo(cx-60,by-60-50*u,cx+60,by-60-50*u,cx+50,by+40);c.stroke();
   var f=(t%3)<.4;if(f)S.glow(c,330,by+20,90,'rgba(255,255,255,.9)');S.glow(c,330,by+20,24,'rgba(255,240,200,.8)');
   ctx_t(c,'홍염',cx,40,'#FF6A3D',22,'center',700);ctx_t(c,'플레어 (폭발)',330,40,'#FFD60A',22,'center',700)}];
