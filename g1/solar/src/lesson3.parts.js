/* ---------- 3차시 공용 그림: 쌀알 무늬 · 대류 단면 · 흑점 · 코로나 · 채층 · 홍염 ----------
   - 쌀알 무늬: 세포(보로노이) 계산. 밝은 가운데 = 뜨거운 기체가 올라오는 곳, 어두운 좁은 테두리 = 식은 기체가 내려가는 곳
   - 대류 단면: 아래가 뜨겁고 위가 식는 기체를 부력·비압축 조건으로 계산(열 단원과 같은 방법). 입자 색 = 온도
   - 흑점: 불규칙한 암부(가장 어두움) + 바깥으로 뻗은 가는 줄무늬의 반암부, 암부 속 작은 밝은 점, 빛 다리
   - 코로나: 헬멧 모양 스트리머 + 바깥으로 흘러 나가는 가는 줄기와 입자(태양풍) · 채층: 붉은 고리 위 가는 불꽃(스피큘)
   - 홍염: 자기력선을 따라 고리 모양으로 떠 있는 붉은 기체, 기체가 고리를 따라 흘러내림 */
function Gran(GW,GH,n){var G={cv:document.createElement('canvas'),S:[],fc:0,own:[],row:-1};G.cv.width=GW;G.cv.height=GH;var oc=G.cv.getContext('2d'),img=oc.createImageData(GW,GH);
  function seed(){return {x:Math.random()*GW,y:Math.random()*GH,b:Math.random()*6,l:5+Math.random()*4,vx:(Math.random()-.5)*.8,vy:(Math.random()-.5)*.8,k:.85+Math.random()*.3}}
  for(var i=0;i<n;i++)G.S.push(seed());
  G.tick=function(dt,every){if((G.fc++)%(every||3))return;dt*=(every||3);G.S.forEach(function(s,i){s.b+=dt;s.x+=s.vx*dt;s.y+=s.vy*dt;if(s.b>s.l){G.S[i]=seed();G.S[i].b=0}});
    var d=img.data;for(var y=0;y<GH;y++)for(var x=0;x<GW;x++){var d1=1e9,d2=1e9,bi=0;for(var k=0;k<G.S.length;k++){var s=G.S[k],dx=x-s.x,dy=y-s.y,q=dx*dx+dy*dy;if(q<d1){d2=d1;d1=q;bi=k}else if(q<d2)d2=q}
      var e=Math.sqrt(d2)-Math.sqrt(d1),sb=G.S[bi],life=Math.sin(Math.PI*Math.min(1,sb.b/sb.l)),v=Math.min(1,e/(G.lane||2.2)),cen=Math.max(0,1-Math.sqrt(d1)/9)*.12,br=Math.min(1,(v*.8+cen)*(.75+.25*life)*sb.k),o=(y*GW+x)*4;
      if(G.hc){var rr2=Math.sqrt(d1)/(Math.sqrt(d1)+Math.sqrt(d2)+1e-6)*2;br=Math.pow(Math.max(0,1-rr2*.75),1.3)*Math.min(1,e/(G.lane||2))*(.85+.15*life)*sb.k;br=Math.max(0,Math.min(1,br));d[o]=110+145*br;d[o+1]=35+205*Math.pow(br,1.15);d[o+2]=5+160*Math.pow(br,2.6)}else{d[o]=Math.min(255,170+90*br);d[o+1]=Math.min(255,80+140*br);d[o+2]=Math.min(255,20+70*br)}d[o+3]=255;if(G.row===y)G.own[x]=bi}
    oc.putImageData(img,0,0)};
  /* 화면 위 가운데(올라옴)·테두리(내려감) 위치 */
  G.marks=function(){var up=[],dn=[];G.S.forEach(function(s,i){if(s.b>1&&s.b<s.l-1)up.push([s.x,s.y])});
    for(var i=0;i<G.S.length;i++){var a=G.S[i],best=-1,bd=1e9;for(var j=0;j<G.S.length;j++){if(i===j)continue;var dx=a.x-G.S[j].x,dy=a.y-G.S[j].y,q=dx*dx+dy*dy;if(q<bd){bd=q;best=j}}dn.push([(a.x+G.S[best].x)/2,(a.y+G.S[best].y)/2])}return{up:up,dn:dn}};
  G.tick(1,1);return G}

/* 유체(기체) 대류 계산: 부력 + 비압축(압력 맞춤) + 온도 이동·확산 */
function SFluid(nx,ny,o){var F=this;F.nx=nx;F.ny=ny;var N=nx*ny;F.u=new Float32Array(N);F.v=new Float32Array(N);F.T=new Float32Array(N);F.p=new Float32Array(N);F.d=new Float32Array(N);
  for(var k=0;k<N;k++)F.T[k]=50+(Math.random()-.5)*8;F.b=o.buoy;F.kap=o.kappa;F.heat=o.heat;F.tr=[]}
SFluid.prototype.samp=function(A,x,y){var nx=this.nx,ny=this.ny;x=((x%nx)+nx)%nx;y=Math.max(0,Math.min(ny-1.001,y));var i=x|0,j=y|0,a=x-i,b=y-j,i2=(i+1)%nx,k=j*nx;return A[k+i]*(1-a)*(1-b)+A[k+i2]*a*(1-b)+A[k+nx+i]*(1-a)*b+A[k+nx+i2]*a*b};
SFluid.prototype.step=function(dt){var F=this,nx=F.nx,ny=F.ny,T=F.T,i,j,k;
  F.heat.forEach(function(h){for(j=h[0];j<=h[1];j++)for(i=0;i<nx;i++){k=j*nx+i;T[k]+=(h[2]-T[k])*Math.min(1,h[3]*dt)}});
  var m=0;for(k=0;k<T.length;k++)m+=T[k];m/=T.length;for(k=0;k<T.length;k++)F.v[k]-=F.b*(T[k]-m)*dt;
  var U=new Float32Array(F.u),V=new Float32Array(F.v),TT=new Float32Array(T);
  for(j=0;j<ny;j++)for(i=0;i<nx;i++){k=j*nx+i;var x=i-dt*F.u[k],y=j-dt*F.v[k];U[k]=F.samp(F.u,x,y);V[k]=F.samp(F.v,x,y);TT[k]=F.samp(T,x,y)}
  for(i=0;i<nx;i++){V[i]=0;V[(ny-1)*nx+i]=0}
  var d=F.d,p=F.p,L=function(i){return (i-1+nx)%nx},R=function(i){return (i+1)%nx};
  for(j=1;j<ny-1;j++)for(i=0;i<nx;i++){k=j*nx+i;d[k]=-.5*(U[j*nx+R(i)]-U[j*nx+L(i)]+V[k+nx]-V[k-nx]);p[k]=0}
  for(var it=0;it<20;it++){for(j=1;j<ny-1;j++)for(i=0;i<nx;i++){k=j*nx+i;p[k]=(d[k]+p[j*nx+L(i)]+p[j*nx+R(i)]+p[k-nx]+p[k+nx])/4}for(i=0;i<nx;i++){p[i]=p[i+nx];p[(ny-1)*nx+i]=p[(ny-2)*nx+i]}}
  for(j=1;j<ny-1;j++)for(i=0;i<nx;i++){k=j*nx+i;U[k]-=.5*(p[j*nx+R(i)]-p[j*nx+L(i)]);V[k]-=.5*(p[k+nx]-p[k-nx])}
  for(i=0;i<nx;i++){V[i]=0;V[(ny-1)*nx+i]=0}
  for(j=0;j<ny;j++)for(i=0;i<nx;i++){k=j*nx+i;var a=TT[j*nx+L(i)],b=TT[j*nx+R(i)],up=j?TT[k-nx]:TT[k],dn=j<ny-1?TT[k+nx]:TT[k];T[k]=TT[k]+F.kap*dt*(a+b+up+dn-4*TT[k])}
  F.u=U;F.v=V;F.tr.forEach(function(q){q[0]+=dt*F.samp(F.u,q[0],q[1]);q[1]+=dt*F.samp(F.v,q[0],q[1]);q[0]=((q[0]%nx)+nx)%nx;q[1]=Math.max(.3,Math.min(ny-1.3,q[1]))})};
function sunT(f){f=Math.max(0,Math.min(1,f));return 'rgb('+Math.round(120+135*f)+','+Math.round(30+200*f)+','+Math.round(5+150*f*f*f)+')'}

/* 흑점: (x,y) 중심, R 반암부 반지름, seed 모양 */
function spotDraw(c,x,y,R,t,seed,noDots){var q=window.SA.R(seed||7),ph=[],i;for(i=0;i<6;i++)ph.push([q()*6.28,.012+q()*.03,2+Math.floor(q()*6)]);
  function rr(a,base,k){var v=1;ph.forEach(function(p,j){v+=p[1]*k*Math.sin(p[2]*a+p[0]+t*.05*(j%2?1:-1))});return base*v}
  var N=220,ru=.45;
  /* 반암부 바탕 */ c.fillStyle='#5e2a0c';c.beginPath();for(i=0;i<=N;i++){var a=i/N*6.2832,r=rr(a,R,1.3);i?c.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r):c.moveTo(x+Math.cos(a)*r,y+Math.sin(a)*r)}c.fill();
  /* 반암부 가는 줄무늬(바깥으로 뻗음) */ c.lineCap='round';for(i=0;i<N*1.4;i++){var a2=i/(N*1.4)*6.2832+Math.sin(i*1.7)*.01,r0=rr(a2,R*ru,1.6)*(.95+.1*Math.sin(i*2.3)),r1=rr(a2,R,1.3)*(.86+.14*Math.sin(i*5.1+t*.3)),br=.5+.5*Math.sin(i*3.7+Math.sin(i*.7)*3);
    c.strokeStyle=br>.55?'rgba(214,128,52,'+(.45+.4*br)+')':'rgba(50,20,6,'+(.35+.4*(1-br))+')';c.lineWidth=Math.max(.8,R*.018);c.beginPath();c.moveTo(x+Math.cos(a2)*r0,y+Math.sin(a2)*r0);c.lineTo(x+Math.cos(a2+.02*Math.sin(i))*r1,y+Math.sin(a2+.02*Math.sin(i))*r1);c.stroke()}
  /* 암부 */ var ug=c.createRadialGradient(x,y,0,x,y,R*ru*1.1);ug.addColorStop(0,'#160803');ug.addColorStop(1,'#2e1306');c.fillStyle=ug;c.beginPath();for(i=0;i<=N;i++){a=i/N*6.2832;r=rr(a,R*ru,1.6);i?c.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r):c.moveTo(x+Math.cos(a)*r,y+Math.sin(a)*r)}c.fill();
  /* 빛 다리와 암부 속 작은 밝은 점 */ c.strokeStyle='rgba(170,85,30,.45)';c.lineWidth=R*.025;c.beginPath();c.moveTo(x-R*ru*.85,y-R*.08);c.quadraticCurveTo(x-R*.05,y+R*.02,x+R*ru*.3,y+R*.2);c.stroke();
  if(!noDots)for(i=0;i<14;i++){var aa=q()*6.28,dd=q()*R*ru*.8;c.fillStyle='rgba(150,70,25,'+(.4+.4*Math.sin(t*2+i))+')';c.beginPath();c.arc(x+Math.cos(aa)*dd,y+Math.sin(aa)*dd,R*.012+.6,0,6.2832);c.fill()}}

/* 코로나: 바깥으로 흘러 나가는 줄기와 입자 · k = 밝기 */
var CORO=(function(){var q=window.SA?window.SA.R(17):Math.random,st=[],pt=[],i;for(i=0;i<11;i++)st.push([q()*6.2832,1.8+q()*1.6,.16+q()*.18]);for(i=0;i<180;i++)pt.push([q()*6.2832,q(),.25+q()*.5]);var ln=[];for(i=0;i<150;i++)ln.push([q()*6.2832,1.3+q()*1.8,q()]);return{st:st,pt:pt,ln:ln}})();
function coronaDraw(c,cx,cy,R,t,k){k=k==null?1:k;var g=c.createRadialGradient(cx,cy,R*.98,cx,cy,R*3);g.addColorStop(0,'rgba(255,255,255,'+.95*k+')');g.addColorStop(.12,'rgba(240,242,255,'+.55*k+')');g.addColorStop(.4,'rgba(215,225,255,'+.16*k+')');g.addColorStop(1,'rgba(200,210,255,0)');c.fillStyle=g;c.beginPath();c.arc(cx,cy,R*3,0,6.2832);c.fill();
  /* 헬멧 스트리머 */ CORO.st.forEach(function(s,j){var a=s[0]+.03*Math.sin(t*.15+j),L=R*s[1]*(1+.06*Math.sin(t*.4+j)),w=s[2];var gr=c.createRadialGradient(cx,cy,R,cx,cy,L);gr.addColorStop(0,'rgba(255,255,255,'+.55*k+')');gr.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=gr;c.beginPath();
    c.moveTo(cx+Math.cos(a-w)*R,cy+Math.sin(a-w)*R);c.quadraticCurveTo(cx+Math.cos(a-w*.3)*R*1.5,cy+Math.sin(a-w*.3)*R*1.5,cx+Math.cos(a)*L,cy+Math.sin(a)*L);c.quadraticCurveTo(cx+Math.cos(a+w*.3)*R*1.5,cy+Math.sin(a+w*.3)*R*1.5,cx+Math.cos(a+w)*R,cy+Math.sin(a+w)*R);c.fill()});
  /* 바깥으로 흘러 나가는 가는 줄기 */ c.lineCap='round';CORO.ln.forEach(function(l,j){var a=l[0],L=R*(1+l[1]),gl=c.createLinearGradient(cx+Math.cos(a)*R,cy+Math.sin(a)*R,cx+Math.cos(a)*L,cy+Math.sin(a)*L);gl.addColorStop(0,'rgba(255,255,255,'+.45*k+')');gl.addColorStop(1,'rgba(255,255,255,0)');c.strokeStyle=gl;c.lineWidth=Math.max(.6,R*.006);
    c.setLineDash([R*.08,R*.12]);c.lineDashOffset=-((t*R*.25+l[2]*100)%(R*.2));c.beginPath();c.moveTo(cx+Math.cos(a)*R,cy+Math.sin(a)*R);c.lineTo(cx+Math.cos(a+.04)*L,cy+Math.sin(a+.04)*L);c.stroke()});c.setLineDash([]);
  /* 흘러 나가는 입자(태양풍) */ CORO.pt.forEach(function(p){var f=(p[1]+t*p[2]*.12)%1,r=R*(1.05+f*2.4),a=p[0]+f*.05;c.fillStyle='rgba(255,255,255,'+(.6*k*(1-f))+')';c.beginPath();c.arc(cx+Math.cos(a)*r,cy+Math.sin(a)*r,Math.max(.6,R*.007),0,6.2832);c.fill()})}
/* 채층: 붉은 고리 + 가는 불꽃 기둥(스피큘) */
function chromoDraw(c,cx,cy,R,t,k){k=k==null?1:k;c.save();c.shadowColor='#ff2a5a';c.shadowBlur=R*.08;c.strokeStyle='rgba(255,60,95,'+.9*k+')';c.lineWidth=Math.max(2,R*.035);c.beginPath();c.arc(cx,cy,R*1.01,0,6.2832);c.stroke();c.shadowBlur=0;
  for(var i=0;i<260;i++){var a=i/260*6.2832+Math.sin(i*7.3)*.01,h=R*(.02+.05*Math.abs(Math.sin(i*1.37+t*(.8+i%5*.2))));c.strokeStyle='rgba(255,'+(70+Math.round(60*Math.abs(Math.sin(i))))+',110,'+.55*k+')';c.lineWidth=Math.max(.7,R*.008);c.beginPath();c.moveTo(cx+Math.cos(a)*R,cy+Math.sin(a)*R);c.lineTo(cx+Math.cos(a+.006)*(R+h),cy+Math.sin(a+.006)*(R+h));c.stroke()}c.restore()}
/* 홍염: 가장자리 각 ang 에서 높이 h 의 고리, 기체가 고리를 따라 흘러내림 · erupt(0~1) = 떠올라 날아감 */
function promDraw(c,cx,cy,R,ang,h,t,seed,erupt){var q=window.SA.R(seed||3),w=.1+q()*.08,e=erupt||0,lift=e*R*1.2;c.save();c.shadowColor='#ff3d5c';c.shadowBlur=R*.06;c.lineCap='round';
  function P(u,j){var an=ang-w+2*w*u,hh=(h*(1+e*.8))*Math.sin(Math.PI*u)+(j-2.5)*R*.012*Math.sin(Math.PI*u)+lift*Math.sin(Math.PI*u),r=R+hh;return[cx+Math.cos(an)*r,cy+Math.sin(an)*r]}
  for(var j=0;j<6;j++){c.strokeStyle='rgba(255,'+(60+j*14)+',95,'+(.8-.07*j)*(1-e*.6)+')';c.lineWidth=Math.max(2,R*(.045-.004*j));c.beginPath();for(var s=0;s<=24;s++){var p=P(s/24,j);s?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])}c.stroke()}
  /* 고리를 따라 흘러내리는 기체 덩어리 */ for(var b=0;b<10;b++){var f=(b/10+t*.08)%1,u2=f<.5?.5-f:f,p2=P(u2,2+(b%3)-1);c.fillStyle='rgba(255,215,220,'+(.9*(1-e))+')';c.beginPath();c.arc(p2[0],p2[1],Math.max(1.5,R*.018),0,6.2832);c.fill()}
  c.restore()}
