/* ============================================================
   태양계 단원 공통: 천체 자료와 그림
   - 자료: NASA 행성 자료표 값(평균 지름 km, 태양과의 평균 거리 AU, 공전 주기 년)
   - 그림은 모두 코드로 새로 그림(SVG). 빛은 왼쪽(태양 쪽)에서 온다고 보고 오른쪽을 어둡게 칠함
   ============================================================ */
var AU_KM=149597871, SUN_D=1392700;
var PL=[
  {k:'me',n:'수성',d:4879,a:0.387,T:0.241,c:'#a39e98',t:'지구형'},
  {k:'ve',n:'금성',d:12104,a:0.723,T:0.615,c:'#e9d3a0',t:'지구형'},
  {k:'ea',n:'지구',d:12742,a:1.000,T:1.000,c:'#3d7fd6',t:'지구형'},
  {k:'ma',n:'화성',d:6779,a:1.524,T:1.881,c:'#c4532f',t:'지구형'},
  {k:'ju',n:'목성',d:139820,a:5.203,T:11.86,c:'#d9b58b',t:'목성형'},
  {k:'sa',n:'토성',d:116460,a:9.537,T:29.46,c:'#e5d09c',t:'목성형'},
  {k:'ur',n:'천왕성',d:50724,a:19.19,T:84.01,c:'#93d9df',t:'목성형'},
  {k:'ne',n:'해왕성',d:49244,a:30.07,T:164.8,c:'#4a72dc',t:'목성형'}];
var PLK={};PL.forEach(function(p){PLK[p.k]=p});
var _gid=0;

/* 행성 SVG: k 종류, (x,y) 중심, r 반지름, o.lit=false 이면 그늘 없이 */
function planetSVG(k,x,y,r,o){o=o||{};var id='pg'+(++_gid),P=PLK[k]||{c:'#999'},c=P.c,s='',f='';
  var defs='<defs><radialGradient id="'+id+'b" cx="38%" cy="35%" r="70%"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".25"/></radialGradient>'+
    '<linearGradient id="'+id+'n" x1="0" x2="1"><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".6"/></linearGradient>'+
    '<clipPath id="'+id+'c"><circle cx="'+x+'" cy="'+y+'" r="'+r+'"/></clipPath></defs>';
  function band(y0,h,col,op){return '<rect x="'+(x-r)+'" y="'+(y+y0*r)+'" width="'+(2*r)+'" height="'+(h*r)+'" fill="'+col+'" opacity="'+(op||1)+'"/>'}
  function el(dx,dy,rx,ry,col,op){return '<ellipse cx="'+(x+dx*r)+'" cy="'+(y+dy*r)+'" rx="'+(rx*r)+'" ry="'+(ry*r)+'" fill="'+col+'" opacity="'+(op||1)+'"/>'}
  if(k==='me'){f=el(-.3,-.2,.18,.18,'#7d7872')+el(.25,.3,.12,.12,'#7d7872')+el(.35,-.35,.09,.09,'#86817b')+el(-.15,.45,.1,.1,'#8a857f')+el(.05,-.05,.07,.07,'#7d7872')}
  else if(k==='ve'){f=band(-.6,.25,'#f3e2b8',.7)+band(-.1,.3,'#dcc289',.5)+band(.35,.25,'#f3e2b8',.6)}
  else if(k==='ea'){f=el(-.35,-.1,.32,.42,'#3e9a4f')+el(.3,.25,.25,.3,'#7a9a3e')+el(.25,-.45,.2,.12,'#3e9a4f')+el(0,-.92,.5,.15,'#fff',.9)+el(0,.95,.5,.12,'#fff',.9)+
     '<path d="M'+(x-.8*r)+' '+(y+.1*r)+' q'+(.4*r)+' '+(-.25*r)+' '+(.8*r)+' 0 t'+(.7*r)+' '+(.1*r)+'" stroke="#fff" stroke-width="'+(.09*r)+'" fill="none" opacity=".8"/>'}
  else if(k==='ma'){f=el(-.2,.15,.35,.2,'#8e3a22',.7)+el(.35,-.2,.2,.12,'#8e3a22',.6)+el(0,-.9,.42,.18,'#fff',.95)}
  else if(k==='ju'){f=band(-.75,.18,'#b98b63')+band(-.4,.16,'#f1dcc0')+band(-.18,.2,'#a9774f')+band(.12,.14,'#f1dcc0')+band(.3,.18,'#b98b63')+band(.6,.15,'#e8d1b0')+el(.3,.38,.2,.11,'#c1502e')}
  else if(k==='sa'){f=band(-.6,.2,'#d1b77d',.7)+band(-.15,.15,'#f1e3bd',.8)+band(.2,.2,'#cdb075',.6)}
  else if(k==='ur'){f=band(-.95,.3,'#b7eef1',.5)}
  else if(k==='ne'){f=band(-.3,.08,'#7ea2ff',.6)+band(.3,.06,'#7ea2ff',.5)+el(-.2,.15,.18,.1,'#1f3a8f')}
  var disc='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/><g clip-path="url(#'+id+'c)">'+f+'</g><circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="url(#'+id+'b)"/>'+
    (o.lit===false?'':'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="url(#'+id+'n)"/>');
  if(k==='sa'){var rx=2.25*r,ry=.5*r,g='<g transform="rotate(-12 '+x+' '+y+')">',ring=function(top){var a='';[[2.25,'#d8c49a',.11],[1.95,'#b8a170',.1],[1.6,'#e8d8b0',.14]].forEach(function(q){var X=q[0]*r,Y=q[0]*.22*r;
      a+='<path d="M'+(x+(top?-X:X))+' '+y+' A'+X+' '+Y+' 0 0 1 '+(x+(top?X:-X))+' '+y+'" stroke="'+q[1]+'" stroke-width="'+(q[2]*r)+'" fill="none"/>'});return a};
    return defs+g+ring(true)+'</g>'+disc+g+ring(false)+'</g>'}
  if(k==='ur')return defs+disc+'<ellipse cx="'+x+'" cy="'+y+'" rx="'+(.25*r)+'" ry="'+(1.35*r)+'" stroke="#d6f4f6" stroke-opacity=".4" stroke-width="'+Math.max(1,.04*r)+'" fill="none"/>';
  return defs+disc}

/* 태양 SVG (빛나는 공) */
function sunSVG(x,y,r,noGlow){var id='sg'+(++_gid);
  return '<defs><radialGradient id="'+id+'"><stop offset="0" stop-color="#fff6c8"/><stop offset=".55" stop-color="#FFD60A"/><stop offset=".85" stop-color="#FF9F0A"/><stop offset="1" stop-color="#FF6A00"/></radialGradient>'+
    '<radialGradient id="'+id+'g"><stop offset=".6" stop-color="#FFB800" stop-opacity=".45"/><stop offset="1" stop-color="#FFB800" stop-opacity="0"/></radialGradient></defs>'+
    (noGlow?'':'<circle cx="'+x+'" cy="'+y+'" r="'+(r*1.45)+'" fill="url(#'+id+'g)"/>')+'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="url(#'+id+')"/>'}

/* 혜성 SVG: 핵(x,y), 꼬리 방향(태양 반대쪽) 각도 ang(라디안), 길이 L */
function cometSVG(x,y,ang,L,w){var id='cg'+(++_gid),ex=x+Math.cos(ang)*L,ey=y+Math.sin(ang)*L,nx=-Math.sin(ang),ny=Math.cos(ang);w=w||L*.18;
  return '<defs><linearGradient id="'+id+'" gradientUnits="userSpaceOnUse" x1="'+x+'" y1="'+y+'" x2="'+ex+'" y2="'+ey+'"><stop offset="0" stop-color="#e8f6ff" stop-opacity=".95"/><stop offset="1" stop-color="#7cc4ff" stop-opacity="0"/></linearGradient>'+
    '<radialGradient id="'+id+'h"><stop offset="0" stop-color="#fff"/><stop offset=".4" stop-color="#cfefff" stop-opacity=".7"/><stop offset="1" stop-color="#7cc4ff" stop-opacity="0"/></radialGradient></defs>'+
    '<path d="M'+(x+nx*w*.25)+' '+(y+ny*w*.25)+' L'+(ex+nx*w)+' '+(ey+ny*w)+' L'+(ex-nx*w)+' '+(ey-ny*w)+' L'+(x-nx*w*.25)+' '+(y-ny*w*.25)+'Z" fill="url(#'+id+')"/>'+
    '<circle cx="'+x+'" cy="'+y+'" r="'+(w*.9)+'" fill="url(#'+id+'h)"/><circle cx="'+x+'" cy="'+y+'" r="'+Math.max(2,w*.18)+'" fill="#fff"/>'}

/* 소행성 SVG: 울퉁불퉁한 덩어리 (seed 고정) */
function rockSVG(x,y,r,seed,col){var s='',n=11,pts=[],R=function(i){var v=Math.sin(i*12.9898+seed*78.233)*43758.5453;return v-Math.floor(v)};
  for(var i=0;i<n;i++){var a=i/n*6.2832,rr=r*(.7+.45*R(i));pts.push([x+Math.cos(a)*rr*1.25,y+Math.sin(a)*rr*.85])}
  s='<path d="M'+pts.map(function(p){return p[0].toFixed(1)+' '+p[1].toFixed(1)}).join(' L')+'Z" fill="'+(col||'#8a7f74')+'" stroke="#5e554c" stroke-width="2" stroke-linejoin="round"/>';
  for(i=0;i<3;i++)s+='<circle cx="'+(x+(R(i+20)-.5)*r)+'" cy="'+(y+(R(i+30)-.5)*r*.6)+'" r="'+(r*.13*(1+R(i+40)))+'" fill="#000" opacity=".2"/>';
  return s}

/* 위성(달처럼 회색, 구덩이) */
function moonSVG(x,y,r,col){var id='mg'+(++_gid);col=col||'#b8b5ae';
  return '<defs><linearGradient id="'+id+'" x1="0" x2="1"><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></linearGradient></defs>'+
    '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+col+'"/><circle cx="'+(x-r*.3)+'" cy="'+(y-r*.2)+'" r="'+(r*.2)+'" fill="#000" opacity=".15"/><circle cx="'+(x+r*.25)+'" cy="'+(y+r*.3)+'" r="'+(r*.15)+'" fill="#000" opacity=".15"/>'+
    '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="url(#'+id+')"/>'}

/* 별 배경 (SVG 문자열) */
function starsSVG(w,h,n,seed){var s='',R=function(i){var v=Math.sin(i*91.17+(seed||1)*13.7)*43758.5453;return v-Math.floor(v)};
  for(var i=0;i<n;i++)s+='<circle cx="'+(R(i)*w).toFixed(1)+'" cy="'+(R(i+500)*h).toFixed(1)+'" r="'+(R(i+900)*1.4+.4).toFixed(2)+'" fill="#fff" opacity="'+(R(i+1300)*.6+.25).toFixed(2)+'"/>';return s}

/* 케플러 방정식: 평균 근점 이각 M → 이심 근점 이각 E */
function keplerE(M,e){var E=M;for(var i=0;i<12;i++)E-=(E-e*Math.sin(E)-M)/(1-e*Math.cos(E));return E}
function hiDPI(cv,w,h){var d=Math.min(2,(window.devicePixelRatio||1))*1.25;cv.width=Math.round(w*d);cv.height=Math.round(h*d);cv.style.width=w+'px';cv.style.height=h+'px';var c=cv.getContext('2d');c.setTransform(d,0,0,d,0,0);return c}
