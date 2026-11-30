
/* ===================== 기체 7차시 : 샤를 법칙 ===================== */
var GC='#64D2FF';
/* 피스톤 달린 세로 용기 속 입자(온도 T) */
function hotBox(g,x,yb,w,h,T){g.b=[x,yb-h,x+w,yb];g.v=2.6*Math.sqrt((T+273)/293);g.step();
  var s='<rect x="'+x+'" y="'+(yb-320)+'" width="'+w+'" height="320" fill="rgba(255,255,255,.05)" stroke="#d1d1d6" stroke-width="4"/>';
  s+=arrowP(g,tcol(T),g.v*5)+'<rect x="'+x+'" y="'+(yb-h-14)+'" width="'+w+'" height="14" fill="#FF9F0A"/>';return s}

/* 표지 : 버너 위 피스톤이 오르내림 */
(function(){var g=Gas({b:[220,200,420,420],n:12,v:3,r:9});
  animScene('sc-cover',function(ms){var t=ms/1000,T=50+50*Math.sin(t*.7),h=180*(T+273)/323,s=hotBox(g,220,420,200,h,T);
    s+='<rect x="200" y="420" width="240" height="14" fill="#636366"/>';if(T>50)for(var i=0;i<3;i++)s+='<path d="M'+(270+i*50)+' 470 q12 -36 0 -40 q-12 4 0 40" fill="#FF453A" opacity="'+((T-50)/50)+'"/>';
    s+=TX(540,260,T.toFixed(0)+' °C',tcol(T),40,'middle',700);$('#cvSvg').innerHTML=s})})();

/* 1. 스포이트 : 손으로 감싸면 안의 공기가 데워져 부피가 늘고 잉크가 밀려 올라감 */
(function(){var h=0,T=20;
  $$('#drSeg [data-h]').forEach(function(b){b.addEventListener('click',function(){h=+b.dataset.h;$$('#drSeg [data-h]').forEach(function(x){x.classList.toggle('sel',x===b)});pop()})});
  animScene('sc-dropper',function(ms){var t=ms/1000;T+=((h?34:20)-T)*.01;var k=(T+273)/293,s='';
    /* 거꾸로 세운 스포이트 : 위가 유리관 입구, 아래가 고무 부분 */
    var x=500,top=60,bulbY=470,gl=24,air0=150,air=air0*((k-1)*7+1),ink=60;
    s+='<rect x="'+(x-gl/2)+'" y="'+top+'" width="'+gl+'" height="'+(bulbY-top-60)+'" rx="8" fill="rgba(255,255,255,.08)" stroke="#d1d1d6" stroke-width="4"/>';
    s+='<ellipse cx="'+x+'" cy="'+bulbY+'" rx="70" ry="90" fill="#FF6A3D"/>';
    var inkTop=bulbY-60-air-ink;s+='<rect x="'+(x-gl/2+3)+'" y="'+inkTop+'" width="'+(gl-6)+'" height="'+ink+'" fill="#5E5CE6"/>';
    s+=blob(x,bulbY-60-air/2,4,air/2-8,5,tcol(T),t*(1+(T-20)/10),6);
    if(h)s+='<path d="M'+(x-120)+' '+(bulbY-90)+' q-40 90 20 170 h200 q60 -80 20 -170z" fill="#F2C49B" opacity=".85"/>';
    s+=AR(x+60,inkTop+ink/2,x+60,inkTop-40,'#FFD60A',6)+TX(x+90,inkTop+ink/2,'잉크','#a29bfe',28,'start');
    s+=TX(x-90,bulbY-60-air/2,'공기','#a1a1a6',26,'end')+TX(800,560,'스포이트 속 공기 '+T.toFixed(0)+' °C',T>22?'#FF6A3D':'#a1a1a6',30);
    $('#drSvg').innerHTML=s},function(){h=0;T=20;$$('#drSeg [data-h]').forEach(function(x){x.classList.toggle('sel',x.dataset.h==='0')})});
})();

/* 1. 샤를 법칙 그래프 : 실선은 측정, 점선은 0 °C까지 이어 본 선 */
animScene('sc-charles',function(ms){var t=ms/1000,ox=110,oy=540,s=axes(ox,oy,720,460,'온도(°C)','부피(mL)','#6e6e73',24);
  function X(T){return ox+T*8}function Y(v){return oy-v*15}
  for(var T=0;T<=80;T+=20)s+=TX(X(T),oy+34,T,'#6e6e73',22);for(var v=0;v<=30;v+=10)s+=TX(ox-14,Y(v)+8,v,'#6e6e73',20,'end');
  var V=function(T){return 25*(T+273)/273};
  s+='<line x1="'+X(0)+'" y1="'+Y(V(0))+'" x2="'+X(20)+'" y2="'+Y(V(20))+'" stroke="#d93025" stroke-width="4" stroke-dasharray="10 8"/><line x1="'+X(20)+'" y1="'+Y(V(20))+'" x2="'+X(80)+'" y2="'+Y(V(80))+'" stroke="#d93025" stroke-width="5"/>';
  s+='<circle cx="'+X(0)+'" cy="'+Y(V(0))+'" r="12" fill="#FF9F0A"/>'+TX(X(0)+24,Y(V(0))+50,'0 °C에서도 부피가 있어요','#C77700',26,'start');
  var T0=20+60*(1-Math.cos(t*.8))/2;s+='<circle cx="'+X(T0)+'" cy="'+Y(V(T0))+'" r="11" fill="#1a73e8"/>'+TX(X(T0),Y(V(T0))-24,V(T0).toFixed(1)+' mL','#1a73e8',24);
  $('#chGr').innerHTML=s});

/* 2. 온도와 입자 운동 (학생 앱과 같은 시뮬레이션) */
tvSim('sc-temp','sim-temp','tsTemp','피스톤이 처음보다 높이 올라가게 만들어요');

/* 2. 예상하기 : 차가운 기체와 따뜻한 기체 */
(function(){var a=Gas({b:[0,0,1,1],n:12,v:2,r:10}),b=Gas({b:[0,0,1,1],n:12,v:2,r:10});
  animScene('sc-model2',function(){var s=hotBox(a,120,520,240,200,0)+hotBox(b,500,520,240,200*373/273,100);
    s+=TX(240,570,'차가운 기체 (0 °C)','#64D2FF',28)+TX(620,570,'따뜻한 기체 (100 °C)','#FF6A3D',28);
    $('#m2Svg').innerHTML=s})})();

/* 2. 세 용기 (가)(나)(다) */
(function(){var gs=[0,1,2].map(function(){return Gas({b:[0,0,1,1],n:10,v:2,r:9})});
  animScene('sc-abc',function(){var s='',T=[0,50,100];gs.forEach(function(g,i){s+=hotBox(g,20+i*230,440,190,150*(T[i]+273)/273,T[i])+TX(115+i*230,475,['(가)','(나)','(다)'][i],'#f5f5f7',30)});
    $('#abcSvg').innerHTML=s})})();

/* 2. 그래프 네 개 */
(function(){var s='';[['①',function(x){return x}],['②',function(x){return .35+.55*x}],['③',function(x){return .9-.75*Math.sqrt(x)}],['④',function(){return .5}]].forEach(function(g,i){var ox=40+i*420,oy=260,w=320,h=210;
  s+='<rect x="'+(ox-30)+'" y="10" width="390" height="290" rx="16" fill="rgba(255,255,255,.05)"/>'+axes(ox,oy,w,h,'온도(°C)','부피','#a1a1a6',20);
  var d='';for(var x=0;x<=1.0001;x+=.05)d+=(x?'L':'M')+(ox+x*w).toFixed(1)+' '+(oy-g[1](x)*h).toFixed(1);s+='<path d="'+d+'" fill="none" stroke="#64D2FF" stroke-width="5"/>'+TX(ox+w-10,40,g[0],'#FFD60A',36,'end')+TX(ox-10,oy+30,'0','#a1a1a6',20)});
  $('#g4Svg').innerHTML=s})();
