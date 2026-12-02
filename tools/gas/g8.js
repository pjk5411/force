
/* ===================== 기체 8차시 : 생활 속 온도와 부피 · 단원 정리 ===================== */
var GC='#64D2FF';
/* 축구공 : k = 부피 비, 찌그러짐은 아래쪽이 눌린 모양 */
function ball(cx,gy,k,t,T){var R=130,sq=Math.max(0,(1-k)*5),ry=R*(1-sq*.35),rx=R*(1+sq*.12),cy=gy-ry,s='';
  s+='<ellipse cx="'+cx+'" cy="'+cy+'" rx="'+rx+'" ry="'+ry+'" fill="#f5f5f7" stroke="#1d1d1f" stroke-width="5"/>';
  [[0,-.45],[-.55,.05],[.55,.05],[-.3,.6],[.3,.6]].forEach(function(p){var x=cx+p[0]*rx,y=cy+p[1]*ry;s+='<polygon points="'+[0,1,2,3,4].map(function(i){var a=i*1.2566-1.5708;return (x+Math.cos(a)*24).toFixed(1)+','+(y+Math.sin(a)*24*(ry/R)).toFixed(1)}).join(' ')+'" fill="#1d1d1f" opacity=".85"/>'});
  return s+blob(cx,cy,rx-30,ry-30,10,tcol(T),t*(T<10?.5:1.2),8)}

/* 표지 : 떠오르는 열기구 */
animScene('sc-cover',function(ms){var t=ms/1000,y=300-60*Math.sin(t*.5),s='<rect width="640" height="480" rx="18" fill="#1b2a44"/><path d="M0 480 L160 380 L300 430 L460 350 L640 440 V480z" fill="#2c3e50"/>';
  s+='<path d="M320 '+(y-200)+' C190 '+(y-200)+' 190 '+(y-40)+' 290 '+y+' L350 '+y+' C450 '+(y-40)+' 450 '+(y-200)+' 320 '+(y-200)+'z" fill="#FF9F0A"/><path d="M320 '+(y-200)+' C270 '+(y-200)+' 270 '+(y-40)+' 305 '+y+' L335 '+y+' C370 '+(y-40)+' 370 '+(y-200)+' 320 '+(y-200)+'z" fill="#FF453A"/>';
  s+='<line x1="295" y1="'+y+'" x2="300" y2="'+(y+40)+'" stroke="#d1d1d6" stroke-width="2"/><line x1="345" y1="'+y+'" x2="340" y2="'+(y+40)+'" stroke="#d1d1d6" stroke-width="2"/><rect x="298" y="'+(y+40)+'" width="44" height="30" fill="#8b5e34"/>';
  s+='<path d="M314 '+(y+2)+' q6 -'+(20+8*Math.sin(t*9))+' 12 0z" fill="#FFD60A"/>';
  $('#cvSvg').innerHTML=s});

/* 1. 겨울 축구공 */
(function(){var T=20,k=1;
  $$('#cbSeg [data-t]').forEach(function(b){b.addEventListener('click',function(){T=+b.dataset.t;$$('#cbSeg [data-t]').forEach(function(x){x.classList.toggle('sel',x===b)});pop()})});
  animScene('sc-cold',function(ms){var t=ms/1000,tg=(T+273)/293;k+=(tg-k)*.03;var s=T<0?'<rect width="860" height="560" rx="20" fill="#16324a"/>':'<rect width="860" height="560" rx="20" fill="#2c2c2e"/>';
    s+='<rect x="0" y="470" width="860" height="90" fill="'+(T<0?'#cfd8dc':'#8d6e63')+'"/>'+ball(430,470,k,t,T);
    s+=TX(430,60,(T<0?'겨울 운동장 −5 °C':'교실 20 °C')+' · 입자 10개',T<0?'#9fd3ef':'#FFB340',30);
    $('#cbSvg').innerHTML=s},function(){T=20;k=1;$$('#cbSeg [data-t]').forEach(function(x){x.classList.toggle('sel',x.dataset.t==='20')})});
})();

/* 1. 생활 속 예 그림 */
(function(){function cur(){var p=$('#sc-life2 .pick.sel');return p?p.dataset.pick:''}
  animScene('sc-life2',function(ms){var t=ms/1000,u=(Math.sin(t*.9)+1)/2,k=cur(),s='';
    if(k==='tire'){var T=10+25*u;s='<rect width="920" height="540" fill="'+(u>.5?'#ffe0b2':'#e3f2fd')+'"/><circle cx="460" cy="290" r="'+(170+8*u)+'" fill="none" stroke="#1d1d1f" stroke-width="'+(44+6*u)+'"/><circle cx="460" cy="290" r="20" fill="#5f6368"/>'+TX(760,80,T.toFixed(0)+' °C',tcol(T*2.5),40,'middle',700)}
    else if(k==='snack'){var T=20+20*u,kk=(T+273)/293;s='<rect width="920" height="540" fill="#fff8e1"/><circle cx="800" cy="90" r="'+(40+10*u)+'" fill="#FFD60A" opacity="'+(.3+.7*u)+'"/>'+bag8(460,300,1+(kk-1)*5)+TX(160,80,T.toFixed(0)+' °C','#C77700',40,'middle',700)}
    else if(k==='bottle'){var T=20-16*u,sq=u;s='<rect width="920" height="540" fill="#e3f2fd"/><path d="M430 90 h60 v40 q60 20 60 80 v'+(220)+' q0 20 -20 20 h-140 q-20 0 -20 -20 v-220 q0 -60 60 -80z" fill="rgba(100,180,255,.25)" stroke="#5f9ed1" stroke-width="5" transform="translate(460 0) scale('+(1-.18*sq)+' 1) translate(-460 0)"/><rect x="430" y="70" width="60" height="24" rx="4" fill="#1a73e8"/>'+TX(760,80,T.toFixed(0)+' °C','#1a73e8',40,'middle',700)}
    else if(k==='egg'){var T=20+80*u,r=30*(1+.25*u);s='<rect width="920" height="540" fill="#fff"/><rect x="230" y="260" width="460" height="240" rx="20" fill="'+(u>.5?'#ffccbc':'#e3f2fd')+'"/><ellipse cx="460" cy="300" rx="110" ry="140" fill="#fff3e0" stroke="#d7a86e" stroke-width="5"/><ellipse cx="460" cy="'+(170+r*.6)+'" rx="'+(r*1.6)+'" ry="'+r+'" fill="#cfd8dc" stroke="#90a4ae" stroke-width="3"/>'+TX(460,140,'공기주머니','#5f6368',24)+TX(780,80,T.toFixed(0)+' °C',tcol(T),40,'middle',700)}
    var id={tire:'lfTire',snack:'lfSnack',bottle:'lfBottle',egg:'lfEgg'}[k];if(id)$('#'+id).innerHTML=s});
  function bag8(cx,cy,k){var w=150*Math.pow(k,.3),h=170*Math.pow(k,.4),b=30*(k-1);return '<path d="M'+(cx-w)+' '+(cy-h)+' Q'+cx+' '+(cy-h-b)+' '+(cx+w)+' '+(cy-h)+' Q'+(cx+w+b*2)+' '+cy+' '+(cx+w)+' '+(cy+h)+' Q'+cx+' '+(cy+h+b)+' '+(cx-w)+' '+(cy+h)+' Q'+(cx-w-b*2)+' '+cy+' '+(cx-w)+' '+(cy-h)+'z" fill="#FFB340" stroke="#C77700" stroke-width="5"/>'}
})();

/* 1. 열기구 원리 : 버너를 켜면 속 공기 입자가 빨라지고 일부가 아래 입구로 빠져나가 가벼워짐 */
(function(){var on=0,n=40,P=[],y=0,T=20;
  function reset(){P=[];for(var i=0;i<n;i++){var a=rnd(0,6.28),d=Math.sqrt(Math.random())*.85;P.push({x:Math.cos(a)*d,y:Math.sin(a)*d,a:rnd(0,6.28)})}y=0;T=20}
  $$('#habSeg [data-b]').forEach(function(b){b.addEventListener('click',function(){on=+b.dataset.b;$$('#habSeg [data-b]').forEach(function(x){x.classList.toggle('sel',x===b)});pop()})});
  animScene('sc-hab',function(ms){var t=ms/1000;T+=((on?100:20)-T)*.004;var want=Math.round(40*293/(T+273));
    var sp=.012*Math.sqrt((T+273)/293);P.forEach(function(p){p.x+=Math.cos(p.a)*sp;p.y+=Math.sin(p.a)*sp;if(p.x*p.x+p.y*p.y>.86){if(P.length>want&&p.y>.6&&!p.out){p.out=1}else if(!p.out){p.a+=Math.PI+rnd(-.5,.5);p.x*=.97;p.y*=.97}}});
    P=P.filter(function(p){return !p.out||p.y<1.6});P.forEach(function(p){if(p.out){p.y+=.01}});
    var inside=P.filter(function(p){return !p.out}).length,lift=Math.max(0,(40-inside)-4);y+=((lift>0?-lift*14:0)-y)*.02;
    var cx=420,cy=250+y,R=190,s='<rect width="980" height="600" rx="20" fill="#1b2a44"/><rect y="560" width="980" height="40" fill="#2c3e50"/>';
    s+='<path d="M'+cx+' '+(cy-R)+' C'+(cx-R*1.4)+' '+(cy-R)+' '+(cx-R*1.1)+' '+(cy+R*.8)+' '+(cx-40)+' '+(cy+R*1.05)+' L'+(cx+40)+' '+(cy+R*1.05)+' C'+(cx+R*1.1)+' '+(cy+R*.8)+' '+(cx+R*1.4)+' '+(cy-R)+' '+cx+' '+(cy-R)+'z" fill="rgba(255,159,10,.25)" stroke="#FF9F0A" stroke-width="6"/>';
    P.forEach(function(p){s+='<circle cx="'+(cx+p.x*R*.95).toFixed(1)+'" cy="'+(cy+p.y*R*.95).toFixed(1)+'" r="8" fill="'+tcol(T)+'" opacity="'+(p.out?.5:1)+'"/>'});
    s+='<rect x="'+(cx-40)+'" y="'+(cy+R*1.05+50)+'" width="80" height="50" fill="#8b5e34"/><line x1="'+(cx-40)+'" y1="'+(cy+R*1.05)+'" x2="'+(cx-36)+'" y2="'+(cy+R*1.05+50)+'" stroke="#d1d1d6" stroke-width="2"/><line x1="'+(cx+40)+'" y1="'+(cy+R*1.05)+'" x2="'+(cx+36)+'" y2="'+(cy+R*1.05+50)+'" stroke="#d1d1d6" stroke-width="2"/>';
    if(on)s+='<path d="M'+(cx-12)+' '+(cy+R*1.05+46)+' q12 -'+(36+10*Math.sin(t*12))+' 24 0z" fill="#FFD60A"/>';
    s+='<rect x="700" y="60" width="250" height="220" rx="16" fill="#1d1d1f"/>'+TX(825,105,'풍선 속 공기','#a1a1a6',24)+TX(825,165,T.toFixed(0)+' °C',tcol(T),44,'middle',700)+TX(825,225,'입자 '+inside+'개','#f5f5f7',34)+TX(825,262,inside<40?'처음보다 가벼워요':'처음 그대로','#FFD60A',22);
    $('#habSvg').innerHTML=s},function(){on=0;reset();$$('#habSeg [data-b]').forEach(function(x){x.classList.toggle('sel',x.dataset.b==='0')})});
  reset();
})();

/* 2. 문제 해결 : 단추로 상황 바꾸기 (뜨거운 물에 넣으면 속 기체가 늘어남) */
(function(){var k='pp',u=0;
  $$('#svSeg [data-k]').forEach(function(b){b.addEventListener('click',function(){k=b.dataset.k;u=0;$$('#svSeg [data-k]').forEach(function(x){x.classList.toggle('sel',x===b)});pop()})});
  animScene('sc-solve',function(ms){var t=ms/1000;u=Math.min(1,u+.004);var s='<rect width="900" height="600" rx="20" fill="#2c2c2e"/>';
    s+='<rect x="200" y="380" width="500" height="190" rx="20" fill="#ff8a65" opacity=".6"/>'+TX(450,550,'뜨거운 물','#fff',30);for(var i=0;i<5;i++)s+='<path d="M'+(250+i*100)+' 370 q12 -24 0 -48" stroke="#ffab91" stroke-width="4" fill="none" opacity=".7"/>';
    if(k==='pp'){var dent=40*(1-u);s+='<circle cx="450" cy="300" r="90" fill="#fff"/><ellipse cx="'+(450+60)+'" cy="260" rx="'+(dent*.9)+'" ry="'+(dent*.6)+'" fill="#d1d1d6"/>'+TX(450,140,u<1?'속 기체가 데워지는 중…':'펴졌어요!','#FFD60A',32)}
    else if(k==='jar'){var lift=u>.6?(u-.6)*60:0;s+='<rect x="340" y="230" width="220" height="200" rx="16" fill="rgba(255,255,255,.25)" stroke="#d1d1d6" stroke-width="5"/><rect x="330" y="'+(206-lift)+'" width="240" height="28" rx="8" fill="#64D2FF"/>'+blob(450,330,90,80,10,tcol(20+60*u),t*(1+u),8)+TX(450,140,u<.6?'속 기체가 데워지는 중…':'기체가 뚜껑을 밀어요','#FFD60A',32)}
    else{var lift=u>.5?(u-.5)*50:0;s+='<path d="M300 300 q150 150 300 0z" fill="#9e9e9e" stroke="#e0e0e0" stroke-width="5"/><path d="M300 '+(286-lift)+' q150 150 300 0z" fill="#bdbdbd" stroke="#fff" stroke-width="5"/>'+TX(450,140,u<.5?'아래 그릇 쪽 공기가 데워지는 중…':'위 그릇이 들려요','#FFD60A',32)}
    $('#svSvg').innerHTML=s},function(){u=0});
})();

/* 3. 단원 정리 그림 : 보일 · 샤를 */
(function(){var a=Gas({b:[60,140,360,340],n:12,v:3,r:9}),b=Gas({b:[460,240,610,340],n:12,v:3,r:9}),c=Gas({b:[60,240,210,340],n:12,v:1.6,r:9}),d=Gas({b:[460,140,760,340],n:12,v:3.4,r:9});
  animScene('sc-unit',function(){[a,b,c,d].forEach(function(g){g.step()});
    var s='<rect x="50" y="130" width="320" height="220" fill="#fff" stroke="#8e8e93" stroke-width="4"/>'+a.svg('#1a73e8')+'<rect x="450" y="230" width="170" height="120" fill="#fff" stroke="#8e8e93" stroke-width="4"/>'+b.svg('#1a73e8')+AR(390,240,440,240,'#d93025',8)+TX(415,210,'압력 ↑','#d93025',24)+TX(410,60,'보일 법칙 · 온도 일정','#1d1d1f',30)+TX(210,385,'처음','#6e6e73',22)+TX(535,385,'압력 ↑','#6e6e73',22);
    $('#unSvg').innerHTML=s;
    var s2='<rect x="50" y="230" width="170" height="120" fill="#fff" stroke="#8e8e93" stroke-width="4"/>'+c.svg('#64D2FF')+'<rect x="450" y="130" width="320" height="220" fill="#fff" stroke="#8e8e93" stroke-width="4"/>'+d.svg('#FF6A3D')+AR(250,240,420,240,'#d93025',8)+TX(335,210,'온도 ↑','#d93025',24)+TX(410,60,'샤를 법칙 · 압력 일정','#1d1d1f',30)+TX(135,385,'처음','#6e6e73',22)+TX(610,385,'온도 ↑','#6e6e73',22);
    $('#unSvg2').innerHTML=s2})})();

/* 정리 카드 모션 */
endScene([
  function(t){/* 온도 ↑ → 부피 ↑ : 데워진 공기로 떠오르는 열기구 */
    var u=ewave(t,8),y=190-60*u,s='<rect width="460" height="250" fill="#1b2a44"/><rect y="225" width="460" height="25" fill="#2c3e50"/>';
    s+='<path d="M230 '+(y-110)+' C150 '+(y-110)+' 150 '+(y-20)+' 212 '+y+' L248 '+y+' C310 '+(y-20)+' 310 '+(y-110)+' 230 '+(y-110)+'z" fill="#FF9F0A"/><rect x="218" y="'+(y+22)+'" width="24" height="18" fill="#8b5e34"/>';
    s+='<line x1="214" y1="'+y+'" x2="220" y2="'+(y+22)+'" stroke="#d1d1d6"/><line x1="246" y1="'+y+'" x2="240" y2="'+(y+22)+'" stroke="#d1d1d6"/><path d="M224 '+(y+2)+' q6 -'+(14+6*Math.sin(t*9))+' 12 0z" fill="#FFD60A"/>';
    return s+ET(380,60,'공기를 데우면','#cfeaf7',17)+ET(380,84,'떠올라요','#FFD60A',19)},
  function(t){/* 온도 ↓ → 부피 ↓ : 냉장고 속 페트병 */
    var u=ewave(t,8),sq=1-.2*u,s='<rect width="460" height="250" fill="#0f2a3d"/>';
    s+='<g transform="translate(230 0) scale('+sq+' 1) translate(-230 0)"><path d="M210 40 h40 v24 q40 14 40 54 v100 q0 12 -12 12 h-96 q-12 0 -12 -12 v-100 q0 -40 40 -54z" fill="rgba(100,180,255,.25)" stroke="#5f9ed1" stroke-width="4"/></g><rect x="210" y="28" width="40" height="16" rx="3" fill="#1a73e8"/>';
    var T=20-16*u;return s+ET(380,110,T.toFixed(0)+' °C',T<10?'#64D2FF':'#f5f5f7',24)+ET(380,140,'부피 ↓','#FFD60A',19)},
  function(t){/* 단원 정리 : 압력 ↑ → 부피 ↓ (보일) · 온도 ↑ → 부피 ↑ (샤를) */
    var u=ewave(t,6),s='';
    var t1=60+70*u;s+=ECyl(40,200,150,160,t1)+EP(40,t1,150,200-t1,8,110,t,'#64D2FF',6)+ET(115,232,'보일 : 압력 ↑ 부피 ↓','#64D2FF',15);
    var t2=130-80*u;s+=ECyl(270,200,150,160,t2)+EP(270,t2,150,200-t2,8,80+140*u,t,tcol(100*u),6)+ET(345,232,'샤를 : 온도 ↑ 부피 ↑','#FF8A80',15);
    return s}
]);
