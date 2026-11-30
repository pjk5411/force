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
  s+='<rect x="62" y="112" width="276" height="556" rx="40" fill="'+(vac?'#0b0b12':'#33404d')+'"/>';
  if(!vac)for(var i=0;i<40;i++)s+='<circle cx="'+(68+(i*37)%14+(i%2?262:0))+'" cy="'+(130+i*13)+'" r="3" fill="#9fb4c8"/>';
  s+='<rect x="84" y="134" width="232" height="512" rx="30" fill="'+(mir?'url(#mirG)':'#7a7f86')+'"/>';
  s+='<rect x="98" y="220" width="204" height="412" rx="22" fill="#c0392b" opacity=".85"/>';
  s+='<defs><linearGradient id="mirG" x1="0" x2="1"><stop offset="0" stop-color="#e8e8ea"/><stop offset=".5" stop-color="#ffffff"/><stop offset="1" stop-color="#bfc3c8"/></linearGradient></defs>';
  if(cap)s+='<rect x="110" y="40" width="180" height="110" rx="20" fill="#2c2c2e" stroke="#8e8e93" stroke-width="3"/>';
  s+='</g>';return s}

try{(function(){var sv=$('#coverSvg');if(!sv)return;
  sv.innerHTML='<g transform="translate(200,-10) scale(.72)">'+flaskSVG({})+'</g>'+TX(560,250,'몇 시간 뒤에도','#FFD60A',34)+TX(560,300,'따뜻해!','#FFD60A',34)})()}catch(e){console.warn(e)}

try{(function(){var sv=$('#p3Svg');if(!sv)return;
  var s='<style>.mv{animation:mv 1.2s linear infinite}@keyframes mv{to{stroke-dashoffset:-48}}</style>';
  s+='<rect x="0" y="700" width="1100" height="80" fill="#2c2c2e"/><rect x="250" y="640" width="420" height="30" rx="8" fill="#48484a"/>';
  [0,1,2,3,4].forEach(function(k){var x=330+k*65;s+='<path d="M'+x+' 640 q-20 -30 0 -60 q20 30 0 60" fill="#4ea3ff"/>'});
  s+='<rect x="230" y="300" width="460" height="290" rx="20" fill="#8a8f96"/><rect x="250" y="320" width="420" height="250" fill="#2f6fae"/>';
  s+='<rect x="690" y="330" width="230" height="30" rx="14" fill="#8a8f96"/>';
  s+='<path d="M300 585 L620 585" stroke="#FF9F0A" stroke-width="10" stroke-dasharray="24 24" class="mv"/><path d="M690 345 L900 345" stroke="#FF9F0A" stroke-width="8" stroke-dasharray="24 24" class="mv"/>';
  s+='<path d="M460 560 C 600 520 600 380 460 350 C 320 380 320 520 460 560" fill="none" stroke="#30D158" stroke-width="8" stroke-dasharray="24 24" class="mv"/>';
  s+='<circle cx="80" cy="430" r="40" fill="#e0a66b"/><rect x="0" y="410" width="60" height="40" fill="#5e5ce6"/>';
  [0,1,2].forEach(function(k){s+='<path d="M215 '+(390+k*40)+' q-15 -10 -30 0 t-30 0 t-30 0" fill="none" stroke="#FFD60A" stroke-width="5" stroke-dasharray="12 12" class="mv"/>'});
  s+=TX(780,320,'전도','#FF9F0A',32)+TX(460,460,'대류','#30D158',32)+TX(150,360,'복사','#FFD60A',32);
  sv.innerHTML=s})()}catch(e){console.warn(e)}

try{
/* 5. 보온병 식는 그래프 */
(function(){var G=$('#flG');if(!G)return;
  var W=668,H=468,c=hiDPI(G,W,H),st={vac:true,mir:true,cap:true},C=0.5*4186;
  function Gt(o){return (o.cap?.02:.8)+(o.vac?.008:.25)+(o.mir?.006:.30)}
  function Tat(g,h){return 20+70*Math.exp(-g*h*3600/C)}
  function X(h){return 70+h/12*(W-100)}function Y(T){return H-50-(T-20)/70*(H-90)}
  function draw(){c.clearRect(0,0,W,H);c.strokeStyle='#48484a';c.lineWidth=1;c.fillStyle='#a1a1a6';c.font='600 18px Pretendard Variable, system-ui';
    for(var T=20;T<=90;T+=10){c.beginPath();c.moveTo(70,Y(T));c.lineTo(W-30,Y(T));c.stroke();c.textAlign='right';c.fillText(T,60,Y(T)+6)}
    for(var h=0;h<=12;h+=2){c.textAlign='center';c.fillText(h,X(h),H-24)}c.fillText('시간(h)',W-60,H-4);c.textAlign='left';c.fillText('온도(℃)',8,24);
    function curve(g,col,dash){c.strokeStyle=col;c.lineWidth=5;c.setLineDash(dash||[]);c.beginPath();for(var k=0;k<=120;k++){var h=k/10;k?c.lineTo(X(h),Y(Tat(g,h))):c.moveTo(X(h),Y(Tat(g,h)))}c.stroke();c.setLineDash([])}
    curve(1.2,'#8e8e93',[10,8]);curve(Gt(st),'#FF6A3D');
    c.fillStyle='#8e8e93';c.textAlign='left';c.fillText('보통 머그잔',X(.5),Y(28));c.fillStyle='#FF6A3D';c.fillText('보온병',X(9),Y(Tat(Gt(st),9))-12);
    $('#flT6').textContent=Tat(Gt(st),6).toFixed(0)+' ℃';
    var s=flaskSVG({x:10,y:10,vac:st.vac,mir:st.mir,cap:st.cap});
    if(!st.vac)s+=AR(80,420,20,420,'#FF9F0A',8)+TX(46,400,'전도·대류','#FF9F0A',20);
    if(!st.mir)s+='<path d="M380 360 q15 -10 30 0 t30 0" stroke="#FFD60A" stroke-width="5" fill="none"/>'+TX(410,340,'복사','#FFD60A',22);
    if(!st.cap)s+=AR(210,140,210,30,'#30D158',8)+TX(280,60,'김·더운 공기','#30D158',22,'start');
    $('#flSvg').innerHTML=s}
  [['flVac','vac'],['flMir','mir'],['flCap','cap']].forEach(function(p){$('#'+p[0]).addEventListener('click',function(){st[p[1]]=!st[p[1]];this.classList.toggle('on',st[p[1]]);draw()})});
  draw();
})();
}catch(e){console.warn(e)}

try{(function(){var p=$('#suitPick');if(!p)return;
  makePicks(p,$('#suitPanels'),[
    {k:'space',btn:'우주 환경',how:['복사'],lines:['우주는 공기가 거의 없는 진공이에요.','그래서 전도와 대류는 거의 일어나지 않고','열은 복사로 오가요.','지구 둘레에서 햇빛 쪽은 약 120 ℃,','그늘 쪽은 약 영하 150 ℃까지 내려가요.'],ly:250},
    {k:'visor',btn:'헬멧 바이저',how:['복사'],path:[['햇빛','#c9a227'],['금 코팅|바이저','#b8860b'],['얼굴','#e0a66b']],arrows:['','조금만'],lines:['아주 얇은 금 막을 입혀','햇빛의 복사를 되돌려 보내요.']},
    {k:'mli',btn:'여러 겹 단열재',how:['복사','전도'],path:[['몸','#e0a66b'],['얇은 반사막|여러 겹','#7a7f86'],['우주','#1c1c3a']],arrows:['','조금만'],lines:['얇은 반사막을 여러 겹 겹쳤어요.','막마다 복사를 되돌려 보내고,','막 사이가 진공이라 전도도 거의 없어요.']},
    {k:'cool',btn:'냉각 내의',how:['전도','대류'],path:[['몸','#e0a66b'],['관 속 물','#2f6fae'],['생명 유지|장치','#555']],arrows:['전도','흘러서'],lines:['몸에 붙은 가는 관 속으로 물이 흘러요.','몸의 열이 물로 전도되고,','흐르는 물이 열을 날라 밖으로 버려요.']},
    {k:'boot',btn:'부츠 밑창',how:['전도'],path:[['발','#e0a66b'],['단열 밑창','#3a3a3c'],['차가운|달 표면','#8e8e93']],arrows:['','조금만'],lines:['차가운 땅에 닿는 곳이라','열을 잘 전도하지 않는 재료로 만들어요.']},
    {k:'glove',btn:'장갑 손끝 히터',how:['전도'],path:[['히터','#c0392b'],['장갑 안감','#5e5ce6'],['손끝','#e0a66b']],lines:['손끝은 열이 빨리 빠져나가는 곳이에요.','작은 히터의 열을 전도로 손끝에 전해요.']}]);
})()}catch(e){console.warn(e)}

try{(function(){var p=$('#homePick');if(!p)return;
  makePicks(p,$('#homePanels'),[
    {k:'win',btn:'이중창',how:['단열'],path:[['방 안','#c0392b'],['유리|공기층|유리','#4a6a8a'],['바깥','#2f6fae']],arrows:['','조금만'],lines:['유리 두 장 사이에 공기(또는 기체)를 가뒀어요.','갇힌 공기는 열을 잘 전도하지 않고','좁아서 대류도 잘 일어나지 않아요.']},
    {k:'box',btn:'아이스박스',how:['단열'],path:[['바깥','#c0392b'],['스티로폼','#e8e8ea'],['얼음·음식','#64D2FF']],arrows:['','조금만'],lines:['스티로폼은 부피의 대부분이 공기 방울이에요.','바깥의 열이 안으로 잘 들어오지 못해요.']},
    {k:'down',btn:'오리털 패딩',how:['단열'],path:[['몸','#e0a66b'],['깃털 사이|공기','#8e7cc3'],['찬 바깥','#2f6fae']],arrows:['','조금만'],lines:['깃털이 공기를 가둬 움직이지 못하게 해요.','몸의 열이 빠져나가는 것을 막아요.']},
    {k:'blanket',btn:'전기장판 위 이불',how:['단열'],path:[['전기장판','#c0392b'],['이불','#8e7cc3'],['방 공기','#2f6fae']],arrows:['','조금만'],lines:['장판 위를 이불로 덮으면','데워진 공기가 대류로 빠져나가지 않아요.','전원을 끈 뒤에도 오래 따뜻해요.']},
    {k:'handle',btn:'냄비 손잡이',how:['단열'],path:[['뜨거운 냄비','#c0392b'],['플라스틱|손잡이','#3a3a3c'],['손','#e0a66b']],arrows:['','조금만'],lines:['열이 잘 전도되지 않는 재료라','손이 데지 않아요.']},
    {k:'curtain',btn:'두꺼운 커튼',how:['단열'],path:[['방 안','#c0392b'],['커튼|(갇힌 공기)','#7a4a8a'],['차가운 창','#2f6fae']],arrows:['','조금만'],lines:['창가의 차가운 공기가 방으로 도는 대류를 줄이고','방 안의 열이 창으로 빠져나가는 것도 줄여요.']}]);
})()}catch(e){console.warn(e)}

try{(function(){var sv=$('#qtSvg');if(!sv)return;
  var s='<g transform="translate(250,-10) scale(.45)">'+flaskSVG({})+'</g>';
  s+='<line x1="290" y1="140" x2="150" y2="110" stroke="#FFD60A" stroke-width="3"/>'+TX(120,118,'A 진공층','#FFD60A',28,'end');
  s+='<line x1="300" y1="210" x2="150" y2="230" stroke="#FFD60A" stroke-width="3"/>'+TX(120,238,'B 은색 면','#FFD60A',28,'end');
  s+='<line x1="350" y1="30" x2="520" y2="40" stroke="#FFD60A" stroke-width="3"/>'+TX(530,48,'C 마개','#FFD60A',28,'start');
  sv.innerHTML=s})()}catch(e){console.warn(e)}
