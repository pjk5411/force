
/* ===================== 기체 2차시 : 기체의 압력과 부피 (탐구) ===================== */
var GC='#64D2FF';
/* 주사기 그림(가로) : x0 = 입구 쪽 끝, V(mL)만큼 피스톤 위치, k = mL당 px */
function syr(x0,y,V,k,h,dark){var xp=x0+V*k,c=dark?'#d1d1d6':'#8e8e93',s='<rect x="'+x0+'" y="'+(y-h/2)+'" width="'+(21*k)+'" height="'+h+'" rx="8" fill="'+(dark?'rgba(255,255,255,.07)':'#fff')+'" stroke="'+c+'" stroke-width="4"/>';
  for(var v=0;v<=20;v++)s+='<line x1="'+(x0+v*k)+'" y1="'+(y-h/2)+'" x2="'+(x0+v*k)+'" y2="'+(y-h/2+(v%5?10:18))+'" stroke="'+c+'" stroke-width="2"/>'+(v%5||!v?'':TX(x0+v*k,y-h/2-10,v,c,20));
  s+='<rect x="'+(xp-7)+'" y="'+(y-h/2+3)+'" width="14" height="'+(h-6)+'" rx="3" fill="#FF9F0A"/><rect x="'+(xp+7)+'" y="'+(y-9)+'" width="'+(22*k-V*k)+'" height="18" fill="#FF9F0A"/><rect x="'+(x0+22*k)+'" y="'+(y-h/2+8)+'" width="16" height="'+(h-16)+'" rx="5" fill="#FF9F0A"/>';
  return s}

/* 표지 : 눌렀다 놓는 주사기와 센서 숫자 */
animScene('sc-cover',function(ms){var t=ms/1000,V=16+4*Math.cos(t*1.2),s='';
  s+=syr(150,200,V,20,100,true);
  s+='<rect x="90" y="190" width="60" height="20" fill="#8e8e93"/><rect x="40" y="290" width="240" height="110" rx="16" fill="#1d1d1f" stroke="#3a3a3c" stroke-width="3"/><line x1="100" y1="210" x2="100" y2="290" stroke="#8e8e93" stroke-width="6"/>';
  s+=TX(160,330,'압력 센서','#a1a1a6',22)+TX(160,380,(20/V).toFixed(2)+' 기압','#30d158',40,'middle',700);
  for(var i=0;i<10;i++){var u=(i*0.137+t*.3*(1+i%3*.3))%1,w=(i*.61)%1;s+='<circle cx="'+(160+(V*20-20)*u)+'" cy="'+(165+70*w)+'" r="8" fill="'+GC+'"/>'}
  $('#cvSvg').innerHTML=s});

/* 1. 고무공 예상하기 : 위에서 누르는 무게가 클수록 공이 더 찌그러진다 */
(function(){var p=0,sq=0;
  $$('#ballSeg [data-p]').forEach(function(b){b.addEventListener('click',function(){p=+b.dataset.p;$$('#ballSeg [data-p]').forEach(function(x){x.classList.toggle('sel',x===b)});pop()})});
  animScene('sc-ball',function(ms){var t=ms/1000,tg=[0,.22,.36][p];sq+=(tg-sq)*.08;var gy=520,R=170,ry=R*(1-sq),rx=R*Math.sqrt(1/(1-sq))*.98,cx=430,cy=gy-ry,s='';
    s+='<rect x="0" y="'+gy+'" width="860" height="60" fill="#3a3a3c"/>';
    s+='<ellipse cx="'+cx+'" cy="'+cy+'" rx="'+rx+'" ry="'+ry+'" fill="rgba(255,106,61,.25)" stroke="#FF6A3D" stroke-width="8"/>';
    s+=blob(cx,cy,rx-14,ry-14,14,GC,t,11);
    if(p){var top=cy-ry,big=p===2;/* 앉은 사람 : 엉덩이가 공 위, 무릎을 굽혀 발은 바닥 */
      s+='<rect x="'+(cx-70)+'" y="'+(top-90)+'" width="140" height="90" rx="40" fill="'+(big?'#5E5CE6':'#30D158')+'"/>';
      s+='<rect x="'+(cx-50)+'" y="'+(top-260)+'" width="100" height="190" rx="34" fill="'+(big?'#5E5CE6':'#30D158')+'"/><circle cx="'+cx+'" cy="'+(top-300)+'" r="46" fill="#F2C49B"/>';
      s+='<path d="M'+(cx+50)+' '+(top-50)+' L'+(cx+210)+' '+(top-40)+' L'+(cx+220)+' '+gy+'" stroke="#1d1d1f" stroke-width="30" fill="none" stroke-linejoin="round"/>';
      s+=AR(cx-200,top-180,cx-200,top-30,'#4DA3FF',10)+TX(cx-215,top-120,big?'누르는 힘 더 큼':'누르는 힘','#4DA3FF',26,'end')}
    s+=TX(430,40,'공기 입자 14개 · '+(p?'부피가 줄어들었어요':'처음 부피'),'#a1a1a6',28);
    $('#ballSvg').innerHTML=s},function(){p=0;sq=0;$$('#ballSeg [data-p]').forEach(function(x){x.classList.toggle('sel',x.dataset.p==='0')})});
})();

/* 2. 실험 장치 그림 */
animScene('sc-setup',function(ms){var t=ms/1000,V=16+4*Math.cos(t),s='';
  s+=syr(250,170,V,24,90,false);
  s+='<rect x="190" y="160" width="60" height="20" fill="#8e8e93"/><line x1="200" y1="180" x2="200" y2="300" stroke="#8e8e93" stroke-width="7"/>';
  s+='<rect x="90" y="300" width="230" height="120" rx="16" fill="#1d1d1f"/>'+TX(205,340,'압력 센서','#a1a1a6',22)+TX(205,395,(20/V).toFixed(2)+' 기압','#30d158',36,'middle',700);
  s+='<path d="M320 360 C420 360 430 470 520 470" stroke="#5f6368" stroke-width="6" fill="none"/><rect x="520" y="400" width="300" height="170" rx="14" fill="#2c2c2e"/><rect x="536" y="414" width="268" height="130" rx="6" fill="#0b1b2b"/>';
  s+='<path d="M560 440 Q620 520 780 530" stroke="#64D2FF" stroke-width="4" fill="none"/>'+TX(670,594,'컴퓨터 · 그래프','#6e6e73',22);
  var xp=250+V*24;s+='<line x1="'+(xp-7)+'" y1="100" x2="'+(xp-7)+'" y2="128" stroke="#d93025" stroke-width="4"/>'+TX(xp-7,90,'여기를 읽어요','#d93025',22);
  s+=TX(440,260,'주사기 · 피스톤','#6e6e73',24);
  $('#setSvg').innerHTML=s});

/* 2. 가상 압력 센서 (학생 앱과 같은 시뮬레이션) */
tvSim('sc-sensor','sim-boyle','tsBoyle','손으로 쥐지 않은 채 20 mL부터 12 mL까지 9개를 기록해요');

/* 3. 결과 표와 그래프 */
(function(){var Vs=[20,19,18,17,16,15,14,13,12];
  $('#resTb').innerHTML='<tr><th>부피(mL)</th><th>압력(기압)</th><th>부피 × 압력</th></tr>'+Vs.map(function(v){var p=20/v;return '<tr><td>'+v+'</td><td>'+p.toFixed(2)+'</td><td class="st" data-s="2">'+(v*+p.toFixed(2)).toFixed(1)+'</td></tr>'}).join('');
  var ox=90,oy=360,sx=70,sy=420,s=axes(ox,oy,640,320,'부피(mL)','압력(기압)','#6e6e73',22);
  Vs.forEach(function(v){s+=TX(ox+(v-12)*sx+20,oy+30,v,'#6e6e73',18)});
  [1,1.2,1.4,1.6].forEach(function(p){s+=TX(ox-12,oy-(p-1)*400+6,p.toFixed(1),'#6e6e73',18,'end')});
  var pts=Vs.map(function(v){return [ox+(v-12)*sx+20,oy-(20/v-1)*400]});
  s+='<polyline points="'+pts.map(function(p){return p.join(',')}).join(' ')+'" fill="none" stroke="#1a73e8" stroke-width="4"/>';
  pts.forEach(function(p){s+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="9" fill="#1a73e8"/>'});
  $('#resSvg').innerHTML=s})();

/* 3. 손으로 쥐었을 때 비교 그래프 */
(function(){var ox=70,oy=360,s=axes(ox,oy,430,300,'부피','압력','#a1a1a6',22);
  function line(k,c,d){var p=[];for(var v=12;v<=20;v++)p.push((ox+(v-12)*50+10)+','+(oy-(20/v*k-.9)*330));return '<polyline points="'+p.join(' ')+'" fill="none" stroke="'+c+'" stroke-width="5"'+(d?' stroke-dasharray="10 7"':'')+'/>'}
  s+=line(1,'#64D2FF')+line(1.045,'#FF453A',1)+'<line x1="300" y1="40" x2="350" y2="40" stroke="#FF453A" stroke-width="5" stroke-dasharray="10 7"/>'+TX(360,48,'손으로 쥠','#FF453A',24,'start')+'<line x1="300" y1="80" x2="350" y2="80" stroke="#64D2FF" stroke-width="5"/>'+TX(360,88,'쥐지 않음','#64D2FF',24,'start');
  $('#handSvg').innerHTML=s})();
