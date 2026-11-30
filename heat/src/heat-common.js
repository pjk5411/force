/* ============================================================
   열 단원 공통: 입자 상자 (실제 물리로 계산)
   - 입자 평균 속력은 실제 값(맥스웰 분포, v = √(8kT/πm))에 비례해서 움직인다.
   - 화면 속력 = 실제 속력 × 일정한 배율 (아주 느리게 보여 줌). 과장(ex>1)은 화면에 「과장」 표시를 꼭 함께 띄운다.
   - 액체: 입자를 촘촘히 넣고 서로 부딪히게 함(탄성 충돌). 온도를 바꾸면 주변과 열을 주고받듯 천천히 맞춰짐(τ).
   - 화면에 쓰는 평균 속력은 상자의 지금 온도(Tcur)로 계산한 실제 값이고, 입자 전체의 운동 에너지도 늘 그 온도에 맞춘다.
   ============================================================ */
var KB=1.380649e-23, AMU=1.66054e-27, M_H2O=18.015*AMU, M_N2=28.014*AMU;
function vMean(Tc,m){var T=Math.max(1,Tc+273.15);return Math.sqrt(8*KB*T/(Math.PI*(m||M_H2O)))}
function randn(){var u=1-Math.random(),v=Math.random();return Math.sqrt(-2*Math.log(u))*Math.cos(6.283185*v)}
/* 물의 점성(mPa·s), Vogel 식 · 0~100 ℃에서 실제 값과 1~2 % 안에서 맞음 */
function etaW(Tc){var T=Tc+273.15;return 0.02939*Math.exp(507.88/(T-149.3))}
/* 스토크스-아인슈타인: 확산 계수 ∝ T/η */
function diffRatio(Th,Tc){return ((Th+273.15)/etaW(Th))/((Tc+273.15)/etaW(Tc))}

function hiDPI(cv,w,h){var d=Math.min(2,(window.devicePixelRatio||1))*1.25;cv.width=Math.round(w*d);cv.height=Math.round(h*d);cv.style.width=w+'px';cv.style.height=h+'px';var c=cv.getContext('2d');c.setTransform(d,0,0,d,0,0);return c}

/* 입자 상자
   o: {w,h,n,r,T,m,base(25 ℃에서 화면 평균 속력 px/s),ex(과장 배율, 1=실제),tau(초),col,bg,trace,circle(돋보기 원 모양)} */
function PBox(cv,o){
  var B=this; B.o=o; B.w=o.w; B.h=o.h; B.cx=hiDPI(cv,o.w,o.h); B.cv=cv;
  B.n=o.n; B.r=o.r; B.T=o.T; B.Tset=o.T; B.Tcur=o.T; B.ex=o.ex||1; B.m=o.m||M_H2O; B.base=o.base||120; B.tau=o.tau||0.6;
  B.x=[];B.y=[];B.vx=[];B.vy=[];B.trail=[];B.run=false;B.rf=0;B.t=0;B.top=0;
  B.place(); B.scaleTo(1);
}
PBox.prototype.vis=function(Tc){ /* 화면 평균 속력(px/s) */
  var k=vMean(Tc,this.m)/vMean(25,this.m); return this.base*(1+this.ex*(k-1)) };
PBox.prototype.place=function(){
  var B=this,r=B.r,cols=Math.max(1,Math.floor((B.w-2*r)/(2.15*r))),i=0,rows=Math.ceil(B.n/cols),gy=(B.h-B.top-2*r)/Math.max(1,rows);
  for(var a=0;a<rows&&i<B.n;a++)for(var b=0;b<cols&&i<B.n;b++,i++){
    B.x[i]=r+(b+.5)*(B.w-2*r)/cols+(Math.random()-.5)*r*.3; B.y[i]=B.top+r+(a+.5)*gy+(Math.random()-.5)*r*.3;
    var s=B.vis(B.T)/Math.sqrt(Math.PI/2); B.vx[i]=randn()*s; B.vy[i]=randn()*s }
  B.trail=[];
};
PBox.prototype.meanV=function(){var s=0;for(var i=0;i<this.n;i++)s+=Math.hypot(this.vx[i],this.vy[i]);return s/this.n};
PBox.prototype.v2=function(){var s=0;for(var i=0;i<this.n;i++)s+=this.vx[i]*this.vx[i]+this.vy[i]*this.vy[i];return s/this.n};
PBox.prototype.scaleTo=function(f){for(var i=0;i<this.n;i++){this.vx[i]*=f;this.vy[i]*=f}};
/* 지금 입자들의 운동으로 거꾸로 계산한 온도(℃) · 화면 속력 → 실제 속력 */
PBox.prototype.Tnow=function(){return this.Tcur};
PBox.prototype.realMean=function(){return vMean(this.Tnow(),this.m)};
PBox.prototype.step=function(dt){
  var B=this,n=B.n,r=B.r,d2=4*r*r,i,j;
  /* 주변과 열을 주고받아 목표 온도로 천천히 (속력 크기만 맞추고 방향은 그대로) */
  B.Tcur+=(B.Tset-B.Tcur)*Math.min(1,dt/B.tau);
  var tv=B.vis(B.Tcur), want=tv*tv*4/Math.PI, cur=B.v2()||1e-6; B.scaleTo(Math.sqrt(want/cur)); /* 2차원 맥스웰: 평균 속력 = √(π<v²>/4) */
  for(i=0;i<n;i++){B.x[i]+=B.vx[i]*dt;B.y[i]+=B.vy[i]*dt;
    if(B.x[i]<r){B.x[i]=r;B.vx[i]=Math.abs(B.vx[i])} if(B.x[i]>B.w-r){B.x[i]=B.w-r;B.vx[i]=-Math.abs(B.vx[i])}
    if(B.y[i]<B.top+r){B.y[i]=B.top+r;B.vy[i]=Math.abs(B.vy[i])} if(B.y[i]>B.h-r){B.y[i]=B.h-r;B.vy[i]=-Math.abs(B.vy[i])}}
  for(i=0;i<n;i++)for(j=i+1;j<n;j++){var dx=B.x[j]-B.x[i],dy=B.y[j]-B.y[i],q=dx*dx+dy*dy;
    if(q<d2&&q>1e-9){var L=Math.sqrt(q),nx=dx/L,ny=dy/L,ov=(2*r-L)/2;B.x[i]-=nx*ov;B.y[i]-=ny*ov;B.x[j]+=nx*ov;B.y[j]+=ny*ov;
      var p=(B.vx[i]-B.vx[j])*nx+(B.vy[i]-B.vy[j])*ny; if(p>0){B.vx[i]-=p*nx;B.vy[i]-=p*ny;B.vx[j]+=p*nx;B.vy[j]+=p*ny}}}
  B.t+=dt; if(B.o.trace){B.trail.push([B.x[0],B.y[0],B.t]); while(B.trail.length&&B.t-B.trail[0][2]>1.6)B.trail.shift()}
};
PBox.prototype.draw=function(){
  var B=this,c=B.cx,o=B.o; c.clearRect(0,0,B.w,B.h); c.save();
  if(o.circle){c.beginPath();c.arc(B.w/2,B.h/2,B.w/2-2,0,6.2832);c.clip()}
  c.fillStyle=o.bg||'#0d2236'; c.fillRect(0,0,B.w,B.h);
  if(B.top>0){c.fillStyle=o.air||'rgba(255,255,255,.05)';c.fillRect(0,0,B.w,B.top)}
  for(var i=0;i<B.n;i++){c.fillStyle=(o.trace&&i===0)?'#FFD60A':(o.col||'#7cc4ff');c.beginPath();c.arc(B.x[i],B.y[i],B.r*.92,0,6.2832);c.fill();
    c.fillStyle='rgba(255,255,255,.35)';c.beginPath();c.arc(B.x[i]-B.r*.3,B.y[i]-B.r*.3,B.r*.28,0,6.2832);c.fill()}
  if(o.trace&&B.trail.length>1){c.strokeStyle='#FFD60A';c.lineWidth=3;c.lineJoin='round';c.beginPath();c.moveTo(B.trail[0][0],B.trail[0][1]);
    for(var k=1;k<B.trail.length;k++)c.lineTo(B.trail[k][0],B.trail[k][1]);c.stroke()}
  c.restore();
  if(o.circle){c.strokeStyle=o.ring||'#d2d2d7';c.lineWidth=6;c.beginPath();c.arc(B.w/2,B.h/2,B.w/2-3,0,6.2832);c.stroke()}
};
PBox.prototype.start=function(){var B=this;if(B.run)return;B.run=true;var t0=performance.now();
  (function f(t){if(!B.run)return;var dt=Math.min(.04,(t-t0)/1000);t0=t;for(var s=0;s<3;s++)B.step(dt/3);B.draw();if(B.onFrame)B.onFrame();B.rf=requestAnimationFrame(f)})(t0)};
PBox.prototype.stop=function(){this.run=false;cancelAnimationFrame(this.rf)};

/* 온도계 (canvas) */
function thermo(c,x,y,h,Tc,lo,hi,dark){
  var f=Math.max(0,Math.min(1,(Tc-lo)/(hi-lo))),w=22;
  c.fillStyle=dark?'#2c2c2e':'#e5e5ea';c.beginPath();c.roundRect(x-w/2,y,w,h,w/2);c.fill();
  c.beginPath();c.arc(x,y+h+16,24,0,6.2832);c.fill();
  c.fillStyle='#FF453A';c.beginPath();c.arc(x,y+h+16,17,0,6.2832);c.fill();
  c.fillRect(x-6,y+h-(h-14)*f,12,(h-14)*f+16);
  c.strokeStyle=dark?'#8e8e93':'#8e8e93';c.lineWidth=2;
  for(var t=lo;t<=hi;t+=10){var yy=y+h-(h-14)*(t-lo)/(hi-lo);c.beginPath();c.moveTo(x+w/2+2,yy);c.lineTo(x+w/2+(t%50===0?16:9),yy);c.stroke()}
}
