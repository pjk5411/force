/* ============================================================
   태양계 4차시 · 태양 활동과 지구
   - 흑점 수: 해마다의 평균 흑점 수(SILSO, 약값) 1996~2024
   - 도달 시간: 빛(전자기파) 약 8분 20초, 고에너지 입자 수 시간, 코로나 물질 방출 2~3일 (화면 시간은 줄여서 보여 줌)
   - 자기권: 태양 쪽은 눌리고 반대쪽은 길게 늘어난 모양, 태양풍 입자는 대부분 비켜 가고 일부가 극지방으로 들어와 오로라
   ============================================================ */
var SN={1996:11.6,1997:28.9,1998:88.3,1999:136.3,2000:173.9,2001:170.4,2002:163.6,2003:99.3,2004:65.3,2005:45.8,2006:24.7,2007:12.6,2008:4.2,2009:4.8,2010:24.9,2011:80.8,2012:84.5,2013:94,2014:113.3,2015:69.8,2016:39.8,2017:21.7,2018:7,2019:3.6,2020:8.8,2021:29.6,2022:83.2,2023:125.5,2024:154.7};
/* 지구와 자기권, 태양풍(왼쪽에서 옴) */
function magEarth(c,ex,ey,er,t,P,st){var S=window.SA;st=st||1;
  c.lineWidth=1.6;for(var L=1.7;L<=5.2;L+=.7){c.strokeStyle='rgba(120,180,255,'+(.42-L*.05)+')';c.beginPath();
    for(var k=-1;k<=1;k+=2){for(var i=0;i<=60;i++){var th=.12+i/60*(Math.PI-.24),r=L*er*Math.pow(Math.sin(th),2),x=r*Math.sin(th)*k,y=-r*Math.cos(th);x*=k<0?(.5/st):(2.2*st);var px=ex+x,py=ey+y;i?c.lineTo(px,py):c.moveTo(px,py)}}c.stroke()}
  /* 태양풍 입자: 자기권 경계(옆으로 누운 포물선)를 비켜 감 */
  var bx=ex-er*2.6/st;P.forEach(function(p){p.x+=p.v*.016*st;if(p.x>ex+er*9){p.x=ex-er*14;p.y=ey+(Math.random()-.5)*er*12}
    var dy=p.y-ey,lim=p.x>bx?er*3.6*Math.sqrt((p.x-bx)/(er*3.4))/1:0,yy=p.y;if(p.x>bx&&Math.abs(dy)<lim)yy=ey+Math.sign(dy||1)*lim;
    c.fillStyle='rgba(255,200,120,.75)';c.fillRect(p.x,yy,2.4,2.4)});
  S.body(c,'ea',ex,ey,er,t,Math.PI,{per:14,ax:23.4*Math.PI/180});
  /* 오로라 고리(극 근처) */
  [-1,1].forEach(function(s){var g=c.createRadialGradient(ex,ey+s*er*.86,0,ex,ey+s*er*.86,er*.6);g.addColorStop(0,'rgba(80,255,140,'+(.25+.2*st*(.6+.4*Math.sin(t*3)))+')');g.addColorStop(1,'rgba(80,255,140,0)');c.fillStyle=g;c.beginPath();c.ellipse(ex,ey+s*er*.9,er*.6,er*.22,0,0,6.2832);c.fill()})}
function windP(n,ex,ey,er){var a=[];for(var i=0;i<n;i++)a.push({x:ex-er*14+Math.random()*er*23,y:ey+(Math.random()-.5)*er*12,v:120+Math.random()*80});return a}

try{(function(){var P=windP(380,1450,470,150);coverAnim(function(c,t,u){var S=window.SA;S.stars(c,1920,1080,t,260,61,0);S.sun(c,-60,470,260,t);magEarth(c,1450,470,150*(.7+.3*u),t,P,1+.3*Math.sin(t*.8))})})()}catch(e){console.warn(e)}

try{
/* 4. 흑점 수 그래프와 태양 모습 */
(function(){var cv=$('#cyCv');if(!cv)return;var y=2008,play=false,pt=0,S=window.SA;
  var A=anim('sc-cyc',cv,1680,640,function(c,t,dt){if(play){pt+=dt;if(pt>.6){pt=0;y++;if(y>2024){y=2024;play=false;$('#cyPlay').textContent='해마다 넘겨 보기'}$('#cyY').value=y;$('#cyYo').textContent=y+'년'}}
    c.clearRect(0,0,1680,640);c.fillStyle='#000';c.fillRect(0,0,1680,640);S.stars(c,560,640,t,60,62,0);
    var n=SN[y],k=n/175,cx=290,cy=330,R=170;
    /* 코로나(크기가 활동에 따라) */
    var cr=R*(1.35+.9*k);var g=c.createRadialGradient(cx,cy,R,cx,cy,cr);g.addColorStop(0,'rgba(255,240,210,.55)');g.addColorStop(1,'rgba(255,240,210,0)');c.fillStyle=g;c.beginPath();c.arc(cx,cy,cr,0,6.2832);c.fill();
    for(var i=0;i<Math.round(3+k*12);i++){var a=i*2.39996+.3,L=R*(1.3+k*(.6+.4*Math.sin(i*1.7)));var gr=c.createRadialGradient(cx,cy,R,cx,cy,L);gr.addColorStop(0,'rgba(255,255,255,.35)');gr.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=gr;c.beginPath();c.moveTo(cx+Math.cos(a-.08)*R,cy+Math.sin(a-.08)*R);c.lineTo(cx+Math.cos(a)*L,cy+Math.sin(a)*L);c.lineTo(cx+Math.cos(a+.08)*R,cy+Math.sin(a+.08)*R);c.fill()}
    S.sun(c,cx,cy,R,t,{noSpots:1,noCorona:1,noProm:k<.15});
    /* 흑점(수에 따라) */
    var q=S.R(y),ns=Math.round(n/12);for(i=0;i<ns;i++){var la=(q()-.5)*1.1,lo=(q()-.5)*2.6,cz=Math.cos(lo);if(cz<.15)continue;var px=cx+R*Math.sin(lo)*Math.cos(la),py=cy-R*Math.sin(la),sz=R*(.015+q()*.03);c.fillStyle='rgba(90,40,10,.6)';c.beginPath();c.ellipse(px,py,sz*1.6*cz,sz*1.6,0,0,6.2832);c.fill();c.fillStyle='#1d0e05';c.beginPath();c.ellipse(px,py,sz*cz,sz,0,0,6.2832);c.fill()}
    if(k>.55&&(t%2.4)<.5)S.glow(c,cx+R*.7,cy-R*.5,60,'rgba(255,255,255,.85)');
    ctx_t(c,y+'년 · 흑점 수 약 '+Math.round(n),cx,600,'#fff',28,'center',700);ctx_t(c,k>.55?'활발한 태양':k<.15?'조용한 태양':'',cx,40,k>.55?'#FF9F0A':'#64D2FF',28,'center',700);
    /* 그래프 */
    var gx=640,gy=40,gw=1000,gh=500,X=function(yy){return gx+(yy-1996)/28*gw},Y=function(v){return gy+gh-v/190*gh};
    c.strokeStyle='#48484a';c.lineWidth=2;c.beginPath();c.moveTo(gx,gy);c.lineTo(gx,gy+gh);c.lineTo(gx+gw,gy+gh);c.stroke();
    for(var v=0;v<=150;v+=50){ctx_t(c,v+'',gx-12,Y(v)+8,'#8e8e93',18,'right');c.strokeStyle='#2c2c2e';c.beginPath();c.moveTo(gx,Y(v));c.lineTo(gx+gw,Y(v));c.stroke()}
    for(var yy=1996;yy<=2024;yy++){var hh=gy+gh-Y(SN[yy]);c.fillStyle=yy===y?'#FFD60A':yy<=y?'#FF9F0A':'#3a3a3c';c.fillRect(X(yy)-12,Y(SN[yy]),24,hh);if(yy%4===0)ctx_t(c,yy+'',X(yy),gy+gh+30,'#a1a1a6',18,'center')}
    ctx_t(c,'흑점 수',gx,gy-12,'#a1a1a6',20);ctx_t(c,'(연도)',gx+gw,gy+gh+58,'#a1a1a6',18,'right');
    [[2001,'활발'],[2008.5,'조용'],[2014,'활발'],[2019,'조용']].forEach(function(p){if(p[0]<=y+.5)ctx_t(c,p[1],X(p[0]),Y(p[1]==='활발'?185:30),p[1]==='활발'?'#FF9F0A':'#64D2FF',22,'center',700)})});
  $('#cyY').addEventListener('input',function(){y=+this.value;play=false;$('#cyYo').textContent=y+'년';A.draw()});
  $('#cyPlay').addEventListener('click',function(){if(play){play=false;this.textContent='해마다 넘겨 보기';return}if(y>=2024)y=1996;play=true;pt=0;this.textContent='멈추기'});
})();
}catch(e){console.warn(e)}

try{
/* 4. 태양 폭발 → 지구 도착 */
(function(){var cv=$('#wdCv');if(!cv)return;var S=window.SA,t0=-99,ex=1440,ey=320,er=46,P=windP(260,1440,320,46);
  var TS=[0,1.6,5.5,12],LT=[0,Math.log10(500),Math.log10(4*3600),Math.log10(2.5*86400)];
  function real(s){if(s<=0)return 0;for(var i=1;i<4;i++)if(s<=TS[i]){var u=(s-TS[i-1])/(TS[i]-TS[i-1]);return i===1?500*u:Math.pow(10,LT[i-1]+(LT[i]-LT[i-1])*u)}return 2.5*86400}
  function fmt(x){return x<60?Math.round(x)+'초':x<3600?Math.floor(x/60)+'분 '+Math.round(x%60)+'초':x<86400?(x/3600).toFixed(1)+'시간':(x/86400).toFixed(1)+'일'}
  var A=anim('sc-wind',cv,1680,640,function(c,t){c.clearRect(0,0,1680,640);c.fillStyle='#000';c.fillRect(0,0,1680,640);S.stars(c,1680,640,t,140,63,0);
    var s=t-t0,on=s>=0&&s<16,sx=130,sy=320;S.sun(c,sx,sy,110,t);var big=on&&s>TS[3]-.3;
    magEarth(c,ex,ey,er,t,P,big?1.6:on&&s>TS[2]?1.2:1);
    if(on){if(s<1)S.glow(c,sx+80,sy-60,90*(1-s)+20,'rgba(255,255,255,'+(1-s)+')');
      var D=ex-er-sx-110,fx=function(T){return sx+110+D*Math.min(1,s/T)};
      /* 빛: 노란 띠 */ if(s<TS[1]+.4){var x1=fx(TS[1]);c.strokeStyle='rgba(255,240,120,.9)';c.lineWidth=6;c.beginPath();c.arc(sx,sy,x1-sx,-.35,.35);c.stroke()}
      /* 고에너지 입자 */ var x2=fx(TS[2]);if(s<TS[2]+.5)for(var i=0;i<40;i++){var a=(i/40-.5)*.5,rr=x2-sx-(i%5)*12;c.fillStyle='#ff6ad5';c.fillRect(sx+Math.cos(a)*rr,sy+Math.sin(a)*rr,4,4)}
      /* 코로나 물질 덩어리 */ var x3=fx(TS[3]);if(s<TS[3]+.6){var rb=40+(x3-sx)*.18;var g=c.createRadialGradient(x3-rb*.3,sy,0,x3-rb*.3,sy,rb);g.addColorStop(0,'rgba(255,170,90,.15)');g.addColorStop(.7,'rgba(255,170,90,.55)');g.addColorStop(1,'rgba(255,150,80,0)');c.fillStyle=g;c.beginPath();c.arc(x3-rb*.3,sy,rb,0,6.2832);c.fill()}
      var R=real(s);ctx_t(c,'폭발 뒤 '+fmt(R),840,50,'#fff',34,'center',700)}
    ctx_t(c,'태양',sx,sy-135,'#FFD60A',24,'center',700);ctx_t(c,'지구',ex,ey-er-30,'#64D2FF',24,'center',700);ctx_t(c,'거리와 크기는 실제와 달라요 · 시간은 줄여서 보여 줘요',1660,625,'#8e8e93',18,'right');
    /* 도착 기록 */
    var L=[[TS[1],'빛(전자기파) · 약 8분','무선 통신 방해','#FFE066'],[TS[2],'고에너지 입자 · 수 시간','인공위성 고장 · 방사선','#ff6ad5'],[TS[3],'코로나 물질 · 2~3일','오로라 · 정전','#FF9F0A']];
    L.forEach(function(q,i){var y=520+i*0,x=260+i*420,arr=on&&s>=q[0];c.fillStyle=arr?'rgba(40,40,44,.95)':'rgba(28,28,30,.6)';c.beginPath();c.roundRect(x-180,470,380,120,16);c.fill();
      ctx_t(c,(i+1)+'. '+q[1],x-160,510,arr?q[3]:'#636366',24,'left',700);ctx_t(c,arr?'→ '+q[2]:'도착 전',x-160,555,arr?'#fff':'#636366',24,'left',600)})});
  $('#wdGo').addEventListener('click',function(){t0=A.t;pop();A.go()});
})();
}catch(e){console.warn(e)}

try{
/* 4. 지구에 미치는 영향 6가지 (모션) */
(function(){var pick=$('#efPick'),cv=$('#efCv');if(!pick||!cv)return;var S=window.SA,W=1080,H=440,mode=null,t0=0;
  var D=[['au','오로라',['태양풍 입자가 지구 대기의 공기 입자와 부딪쳐 빛을 내요.','태양이 활발하면 더 넓은 지역에서 자주 생겨요.']],
    ['ra','무선 통신',['플레어의 강한 빛이 전파를 반사하는 대기층(전리층)을 흔들어요.','무선 통신이 끊기거나 오류가 생겨요.']],
    ['sa','인공위성',['고에너지 입자가 인공위성의 전자 장치와 태양 전지판을 망가뜨려요.','위성 위치 확인(GPS)도 틀어질 수 있어요.']],
    ['pw','정전',['강한 태양풍이 땅속과 송전선에 센 전류를 흐르게 해요.','송전 시설이 고장 나 넓은 지역이 정전될 수 있어요.']],
    ['fl','북극 항로',['극지방 하늘은 통신이 끊기기 쉽고 방사선도 많아요.','비행기가 북극을 피해 돌아가서 시간이 더 걸려요.']],
    ['as','우주인',['우주인이 더 많은 태양 방사선에 노출될 수 있어요.','우주 정거장의 방사선 차폐 구역으로 피해요.']]];
  var html='';D.forEach(function(d){var b=document.createElement('button');b.className='pick';b.dataset.pick=d[0];b.textContent=d[1];pick.appendChild(b);b.addEventListener('click',function(){mode=d[0];t0=A.t});
    html+='<div class="panel" data-panel="'+d[0]+'"><div style="position:absolute;left:44px;top:474px;right:40px">'+d[2].map(function(l){return '<div class="mid" style="margin-bottom:16px">· '+l+'</div>'}).join('')+'</div></div>'});
  $('#efPanels').insertAdjacentHTML('beforeend',html);
  var city=[];(function(){var q=S.R(3),x=0;while(x<W){var w=30+q()*60,h=60+q()*160;city.push([x,w,h,q()]);x+=w+4}})();
  var A=anim('sc-eff',cv,W,H,function(c,t){var u=t-t0;c.clearRect(0,0,W,H);c.fillStyle='#02040a';c.fillRect(0,0,W,H);if(!mode)return;S.stars(c,W,H,t,120,64,0);var i,k;
    if(mode==='au'){for(k=0;k<3;k++){for(i=0;i<140;i++){var x=i/140*W,base=150+k*30+Math.sin(x*.008+t*.6+k)*40+Math.sin(x*.02-t*.9)*14,h=90+60*Math.sin(x*.013+t+k*2)*Math.sin(t*.7+i*.05);var g=c.createLinearGradient(0,base-h,0,base+30);g.addColorStop(0,'rgba(180,80,255,0)');g.addColorStop(.35,'rgba(140,90,255,.18)');g.addColorStop(.75,'rgba(70,255,140,'+(.28+.12*Math.sin(t*2+i*.3))+')');g.addColorStop(1,'rgba(70,255,140,0)');c.fillStyle=g;c.fillRect(x,base-h,W/140+1,h+30)}}
      c.fillStyle='#0b1018';c.beginPath();c.moveTo(0,H);for(i=0;i<=20;i++)c.lineTo(i*W/20,330-Math.abs(Math.sin(i*1.7))*80);c.lineTo(W,H);c.fill();c.fillStyle='#dde6f0';c.fillRect(0,400,W,40);ctx_t(c,'극지방의 밤하늘',24,40,'#fff',22,'left',700)}
    else if(mode==='ra'){var tw=[150,330];c.fillStyle='#1a2a44';c.fillRect(0,60,W,30);ctx_t(c,'전리층 (전파를 반사하는 대기층)',W/2,52,'#9ad0ff',20,'center',700);var bad=(u%8)>4;
      c.strokeStyle='#c7c7cc';c.lineWidth=4;c.beginPath();c.moveTo(150,380);c.lineTo(150,250);c.moveTo(930,380);c.lineTo(930,250);c.stroke();
      for(i=0;i<12;i++){var p=((t*.5+i/12)%1),x1=150+p*780,y1=250-Math.sin(p*Math.PI)*170+(bad?Math.sin(t*30+i)*25*Math.sin(p*Math.PI):0);c.fillStyle=bad?(i%3?'rgba(255,90,60,.8)':'rgba(255,255,255,.2)'):'#64D2FF';c.beginPath();c.arc(x1,y1,6,0,6.2832);c.fill()}
      if(bad){S.glow(c,W/2,75,200,'rgba(255,230,120,.35)');ctx_t(c,'플레어의 빛 → 전리층이 흔들려 통신 끊김',W/2,350,'#FF9F0A',26,'center',700)}else ctx_t(c,'평소 : 전파가 전리층에 반사되어 멀리까지 가요',W/2,350,'#64D2FF',24,'center',700);c.fillStyle='#22303d';c.fillRect(0,380,W,60)}
    else if(mode==='sa'){S.body(c,'ea',540,700,420,t,Math.PI*.7);var a=t*.3,sx=540+Math.cos(a)*300,sy=180+Math.sin(a)*40,hit=(u%6)>3;
      for(i=0;i<60;i++){var px=((i*97+t*400)%(W+200))-100,py=(i*53)%300;c.fillStyle='rgba(255,106,213,.7)';c.fillRect(px,py,3,3)}
      c.save();c.translate(sx,sy);c.fillStyle='#c9a227';c.fillRect(-14,-14,28,28);c.fillStyle=hit&&Math.sin(t*20)>0?'#3a3a3c':'#2a5bd7';c.fillRect(-90,-10,70,20);c.fillRect(20,-10,70,20);c.restore();
      if(hit){S.glow(c,sx+40,sy,30,'rgba(255,255,255,.9)');ctx_t(c,'고에너지 입자 → 전자 장치 오작동!',sx,sy-40,'#FF6A3D',24,'center',700)}ctx_t(c,'인공위성',sx,sy+40,'#fff',20,'center',600)}
    else if(mode==='pw'){var out=(u%9)>4,prog=Math.min(1,((u%9)-4)/1.5);c.fillStyle='#0a0f1c';c.fillRect(0,0,W,H);S.stars(c,W,H,t,80,65,0);if(out)for(i=0;i<3;i++)S.glow(c,200+i*340,60,160,'rgba(70,255,140,.15)');
      city.forEach(function(b,j){var dark=out&&b[0]/W<prog;c.fillStyle='#141a26';c.fillRect(b[0],H-b[2],b[1],b[2]);for(var yy=H-b[2]+10;yy<H-10;yy+=18)for(var xx=b[0]+6;xx<b[0]+b[1]-8;xx+=14){if(((xx*7+yy*13)%5)>1){c.fillStyle=dark?'#1c2230':'rgba(255,214,120,.9)';c.fillRect(xx,yy,7,9)}}});
      ctx_t(c,out?'송전 시설 고장 → 정전':'평소의 도시',W/2,50,out?'#FF6A3D':'#FFD60A',28,'center',700)}
    else if(mode==='fl'){var cx=540,cy=210,R=200;c.fillStyle='#0d2238';c.beginPath();c.arc(cx,cy,R,0,6.2832);c.fill();
      c.fillStyle='#2f6b3a';c.beginPath();c.ellipse(cx-120,cy+110,90,70,.5,0,6.2832);c.fill();c.beginPath();c.ellipse(cx+120,cy+110,90,70,-.5,0,6.2832);c.fill();
      var dz=c.createRadialGradient(cx,cy,0,cx,cy,95);dz.addColorStop(0,'rgba(255,106,213,'+(.35+.1*Math.sin(t*3))+')');dz.addColorStop(1,'rgba(255,106,213,0)');c.fillStyle=dz;c.beginPath();c.arc(cx,cy,95,0,6.2832);c.fill();
      c.fillStyle='#e8f0f8';c.beginPath();c.arc(cx,cy,8,0,6.2832);c.fill();ctx_t(c,'북극',cx,cy+30,'#e8f0f8',20,'center',700);
      var A0=[cx-170,cy+90],A2=[cx+170,cy+90];c.setLineDash([10,8]);c.strokeStyle='rgba(255,255,255,.6)';c.lineWidth=3;c.beginPath();c.moveTo(A0[0],A0[1]);c.quadraticCurveTo(cx,cy-110,A2[0],A2[1]);c.stroke();c.setLineDash([]);
      c.strokeStyle='#FFD60A';c.lineWidth=4;c.beginPath();c.moveTo(A0[0],A0[1]);c.quadraticCurveTo(cx,cy+230,A2[0],A2[1]);c.stroke();
      var p=(t*.15)%1,bx=(1-p)*(1-p)*A0[0]+2*(1-p)*p*cx+p*p*A2[0],by=(1-p)*(1-p)*A0[1]+2*(1-p)*p*(cy+230)+p*p*A2[1];c.fillStyle='#fff';c.beginPath();c.arc(bx,by,8,0,6.2832);c.fill();
      [A0,A2].forEach(function(q,j){c.fillStyle='#fff';c.beginPath();c.arc(q[0],q[1],7,0,6.2832);c.fill();ctx_t(c,j?'북아메리카':'아시아',q[0]+(j?60:-60),q[1]+8,'#fff',20,j?'left':'right',700)});
      ctx_t(c,'원래 길 : 북극 가까이',cx,cy-70,'#e5e5ea',20,'center',600);ctx_t(c,'방사선·통신 장애 위험',cx+230,cy-150,'#ff6ad5',20,'left',700);
      ctx_t(c,'돌아가는 길 → 비행 시간이 길어져요',cx,428,'#FFD60A',22,'center',700)}
    else if(mode==='as'){S.body(c,'ea',540,760,480,t,Math.PI*.7);c.fillStyle='#c7c7cc';c.fillRect(380,170,320,26);c.fillStyle='#2a5bd7';[300,330,720,750].forEach(function(x){c.fillRect(x,120,24,130)});c.fillStyle='#e5e5ea';c.fillRect(500,150,80,66);
      for(i=0;i<50;i++){var px2=((i*91+t*350)%(W+100))-50,py2=(i*47)%420;c.fillStyle='rgba(255,106,213,.75)';c.fillRect(px2,py2,3,3)}
      var safe=(u%7)>3.5;c.fillStyle=safe?'#30D158':'#FFD60A';c.beginPath();c.arc(safe?540:440,183,9,0,6.2832);c.fill();ctx_t(c,safe?'차폐 구역으로 대피!':'우주인',safe?540:440,90,safe?'#30D158':'#fff',26,'center',700)}});
  reg('sc-eff',{enter:A.go,leave:A.stop});
})();
}catch(e){console.warn(e)}

try{(function(){var sv=$('#qcySvg');if(!sv)return;var s='<rect width="1000" height="300" rx="16" fill="#1c1c1e"/>',gx=80,gy=30,gw=880,gh=220,X=function(y){return gx+(y-2004)/18*gw},Y=function(v){return gy+gh-v/130*gh};
  s+='<line x1="'+gx+'" y1="'+(gy+gh)+'" x2="'+(gx+gw)+'" y2="'+(gy+gh)+'" stroke="#8e8e93" stroke-width="2"/><line x1="'+gx+'" y1="'+gy+'" x2="'+gx+'" y2="'+(gy+gh)+'" stroke="#8e8e93" stroke-width="2"/>';
  var d='';for(var y=2004;y<=2022;y++)d+=(y===2004?'M':'L')+X(y)+' '+Y(SN[y]);s+='<path d="'+d+'" fill="none" stroke="#FF9F0A" stroke-width="4"/>';
  [2004,2010,2016,2022].forEach(function(y){s+=TX(X(y),gy+gh+30,y+'','#a1a1a6',20,'middle')});s+=TX(gx-10,gy+6,'흑점 수','#a1a1a6',20,'end');
  s+='<circle cx="'+X(2008.5)+'" cy="'+Y(4.5)+'" r="12" fill="none" stroke="#FFD60A" stroke-width="3"/>'+TX(X(2008.5),Y(4.5)-24,'(가)','#FFD60A',28,'middle',700);
  s+='<circle cx="'+X(2014)+'" cy="'+Y(113)+'" r="12" fill="none" stroke="#FFD60A" stroke-width="3"/>'+TX(X(2014),Y(113)-24,'(나)','#FFD60A',28,'middle',700);
  sv.innerHTML=s})()}catch(e){console.warn(e)}

/* ---------- 정리 카드 모션 ---------- */
var EP4=windP(120,380,150,34);
END=[
 function(c,w,h,t){var S=window.SA;endBg(c,w,h);S.stars(c,w,h,t,40,221,0);S.sun(c,-30,h/2,110,t);var q=S.R(9);
   for(var i=0;i<70;i++){var y0=q()*h,sp=.25+q()*.4,x=((q()+t*sp)%1)*(w+40)+70,y=h/2+(y0-h/2)*(.5+x/w);c.fillStyle='rgba(255,200,120,'+(.5+.4*q())+')';c.fillRect(x,y,4,2)}
   ctx_t(c,'입자의 흐름 → 우주로',w-20,h-18,'#FFD60A',20,'right',700)},
 function(c,w,h,t){var S=window.SA;endBg(c,w,h);var cx=w/2,cy=h/2,r=90,p=1+.12*Math.sin(t*1.5);
   var g=c.createRadialGradient(cx,cy,r,cx,cy,r*1.9*p);g.addColorStop(0,'rgba(255,240,210,.55)');g.addColorStop(1,'rgba(255,240,210,0)');c.fillStyle=g;c.beginPath();c.arc(cx,cy,r*1.9*p,0,6.2832);c.fill();
   S.sun(c,cx,cy,r,t,{noCorona:1});var q=S.R(4);for(var i=0;i<14;i++){var la=(q()-.5)*1.1,lo=(q()-.5)*2.4+t*.05,cz=Math.cos(lo);if(cz<.2)continue;c.fillStyle='#1d0e05';c.beginPath();c.ellipse(cx+r*Math.sin(lo)*Math.cos(la),cy-r*Math.sin(la),4*cz,4,0,0,6.2832);c.fill()}
   if((t%2.5)<.35)S.glow(c,cx+50,cy-30,70,'rgba(255,255,255,.9)');ctx_t(c,'흑점↑ 홍염·플레어↑ 코로나↑',cx,h-12,'#FF9F0A',18,'center',700)},
 function(c,w,h,t){var S=window.SA;endBg(c,w,h);S.stars(c,w,h,t,40,223,0);magEarth(c,300,150,34,t,EP4,1.3);
   var a=t*.8,sx=300+Math.cos(a)*95,sy=150+Math.sin(a)*40,bad=(t%3)<1.2;c.fillStyle='#c9a227';c.fillRect(sx-5,sy-5,10,10);c.fillStyle=bad&&Math.sin(t*25)>0?'#3a3a3c':'#2a5bd7';c.fillRect(sx-22,sy-3,14,6);c.fillRect(sx+8,sy-3,14,6);
   ctx_t(c,'오로라',300,96,'#5CFF9A',18,'center',700);ctx_t(c,'통신 장애 · 위성 고장 · 정전',20,h-14,'#fff',18,'left',700)}];
