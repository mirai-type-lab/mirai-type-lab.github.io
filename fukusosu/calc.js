(function(){
function $(i){return document.getElementById(i)}
function z2h(s){return String(s).replace(/[０-９－ー−＋／．]/g,function(c){var t={'－':'-','ー':'-','−':'-','＋':'+','／':'/','．':'.'};if(t[c]!==undefined)return t[c];return String.fromCharCode(c.charCodeAt(0)-0xFEE0)})}
function bg(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){var t=a%b;a=b;b=t}return a}
function F(n,d){if(d===undefined)d=1n;if(d<0n){n=-n;d=-d}var g=bg(n,d)||1n;return {n:n/g,d:d/g}}
var Z=F(0n),ONE=F(1n);
function add(x,y){return F(x.n*y.d+y.n*x.d,x.d*y.d)}
function sub(x,y){return F(x.n*y.d-y.n*x.d,x.d*y.d)}
function mul(x,y){return F(x.n*y.n,x.d*y.d)}
function div(x,y){return F(x.n*y.d,x.d*y.n)}
function iz(x){return x.n===0n}
function num(x){return Number(x.n)/Number(x.d)}
function PN(s){var m;s=String(s);
 if(/^[+-]?\d{1,9}$/.test(s))return F(BigInt(s));
 if((m=s.match(/^([+-]?\d{1,9})\/(\d{1,9})$/))){if(/^0+$/.test(m[2]))return null;return F(BigInt(m[1]),BigInt(m[2]))}
 if((m=s.match(/^([+-]?)(\d{0,9})\.(\d{1,6})$/))){var v=BigInt((m[2]||'0')+m[3]);return F(m[1]==='-'?-v:v,10n**BigInt(m[3].length))}
 return null}
function P(s){return PN(z2h(s).replace(/\s/g,''))}
function fr(x){var s=(x.n<0n?'−':'')+(x.n<0n?-x.n:x.n).toString();return x.d===1n?s:s+'/'+x.d}
function fp(x){return (x.n>=0n)?fr(x):'('+fr(x)+')'}
function rd(v){if(Math.abs(v)<1e-12)v=0;return (Math.round(v*10000)/10000).toString().replace('-','−')}
// 整数の平方根をくくり出す：n = a²·b
function sqf(n){var a=1n,b=n;if(n===0n)return [0n,1n];for(var p=2n;p*p<=b&&p<=100000n;p++){while(b%(p*p)===0n){b/=p*p;a*=p}}return [a,b]}
// √(有理数 q) を {k:分数, r:整数} で k√r
function rt(q){if(iz(q))return {k:Z,r:1n};var s=sqf(q.n*q.d);return {k:F(s[0],q.d),r:s[1]}}
function rs(o){if(iz(o.k))return '0';if(o.r===1n)return fr(o.k);var k=o.k,t='';
 if(k.n===1n&&k.d===1n)t='√'+o.r;else if(k.n===-1n&&k.d===1n)t='−√'+o.r;
 else if(k.d===1n)t=fr(k)+'√'+o.r;else{var nn=k.n<0n?-k.n:k.n;t=(k.n<0n?'−':'')+(nn===1n?'':nn.toString())+'√'+o.r+'/'+k.d}
 return t}
function rv(o){return num(o.k)*Math.sqrt(Number(o.r))}
function C(re,im){return {re:re,im:im}}
function cadd(x,y){return C(add(x.re,y.re),add(x.im,y.im))}
function csub(x,y){return C(sub(x.re,y.re),sub(x.im,y.im))}
function cmul(x,y){return C(sub(mul(x.re,y.re),mul(x.im,y.im)),add(mul(x.re,y.im),mul(x.im,y.re)))}
function cab2(x){return add(mul(x.re,x.re),mul(x.im,x.im))}
function cdiv(x,y){var q=cab2(y);return C(div(add(mul(x.re,y.re),mul(x.im,y.im)),q),div(sub(mul(x.im,y.re),mul(x.re,y.im)),q))}
function cz(x){return iz(x.re)&&iz(x.im)}
function ic(k){var a=k.n<0n?F(-k.n,k.d):k;var s=(a.n===1n&&a.d===1n)?'i':(a.d===1n?fr(a)+'i':'('+fr(a)+')i');return s}
function cs(x){var r=x.re,m=x.im;if(iz(m))return fr(r);if(iz(r))return (m.n<0n?'−':'')+ic(m);return fr(r)+(m.n<0n?'−':'＋')+ic(m)}
function cp(x){return (iz(x.im)&&x.re.n>=0n)||(iz(x.re)&&x.im.n>0n)?cs(x):'('+cs(x)+')'}
function fq(x){return (x.d!==1n||x.n<0n)?'('+fr(x)+')':fr(x)}
function th(g){return (g.ex!==null?'＝':'')+degs(g)}
function card(lbl,val){return '<div>'+lbl+'<b>'+val+'</b></div>'}
function rdz(){var a=P($('a').value),b=P($('b').value),c=P($('c').value),d=P($('d').value);if(!a||!b||!c||!d)return null;return [C(a,b),C(c,d)]}
// 偏角：45°の倍数なら正確に
var RAD={0:'0',45:'π/4',90:'π/2',135:'3π/4',180:'π',225:'5π/4',270:'3π/2',315:'7π/4'};
var CS={0:['1','0'],45:['√2/2','√2/2'],90:['0','1'],135:['−√2/2','√2/2'],180:['−1','0'],225:['−√2/2','−√2/2'],270:['0','−1'],315:['√2/2','−√2/2']};
function arg(x){var a=x.re,b=x.im;if(cz(x))return null;var ex=null;
 if(iz(b))ex=a.n>0n?0:180;else if(iz(a))ex=b.n>0n?90:270;
 else{var t=div(b,a);if(t.d===1n&&(t.n===1n||t.n===-1n)){ex=a.n>0n?(b.n>0n?45:315):(b.n>0n?135:225)}}
 var deg=Math.atan2(num(b),num(a))*180/Math.PI;if(deg<0)deg+=360;return {ex:ex,deg:ex===null?deg:ex}}
function degs(g){return g.ex!==null?g.ex+'°（'+RAD[g.ex]+'）':'≒'+rd(g.deg)+'°（≒'+rd(g.deg*Math.PI/180)+' rad）'}
function rpow(o,n){// (k√r)^n, n は整数（負も可）
 var neg=n<0,m=neg?-n:n,k=ONE,r=1n;for(var i=0;i<m;i++)k=mul(k,o.k);var e=BigInt(m>>1);var rr=o.r**e;k=mul(k,F(rr));if(m%2)r=o.r;
 if(neg){// 1/(k√r) = √r/(k r)
  if(r===1n)k=div(ONE,k);else k=div(ONE,mul(k,F(r)))}
 return {k:k,r:r}}
function run(){
 var zz=rdz();$('w').textContent='';
 if(!zz){$('w').textContent='数（整数・分数 3/4・小数）を入れてください。';return}
 var z=zz[0],w=zz[1],a=z.re,b=z.im,c=w.re,d=w.im;
 var S=cadd(z,w),D=csub(z,w),M=cmul(z,w);
 var h=card('z＋w',cs(S))+card('z−w',cs(D))+card('zw',cs(M));
 var st='z＝'+cs(z)+'、w＝'+cs(w)+'<br>';
 st+='z＋w＝('+fr(a)+'＋'+fp(c)+')＋('+fr(b)+'＋'+fp(d)+')i＝'+cs(S)+'<br>';
 st+='z−w＝('+fr(a)+'−'+fp(c)+')＋('+fr(b)+'−'+fp(d)+')i＝'+cs(D)+'<br>';
 st+='zw＝('+cs(z)+')('+cs(w)+')＝'+fp(a)+'×'+fp(c)+'＋'+fp(a)+'×'+fp(d)+'i＋'+fp(b)+'×'+fp(c)+'i＋'+fp(b)+'×'+fp(d)+'i²<br>　＝('+fr(mul(a,c))+'−'+fp(mul(b,d))+')＋('+fr(mul(a,d))+'＋'+fp(mul(b,c))+')i＝'+cs(M)+'（i²＝−1）';
 if(cz(w)){h+=card('z÷w','w＝0 で割れません')}
 else{var Q=cdiv(z,w),wb=C(c,F(-d.n,d.d)),q2=cab2(w),nu=cmul(z,wb);h+=card('z÷w',cs(Q));
  st+='<br>z÷w＝('+cs(z)+')／('+cs(w)+')　分母の共役 '+cs(wb)+' を上下にかける<br>　＝('+cs(z)+')('+cs(wb)+')／{'+fq(c)+'²＋'+fq(d)+'²}＝('+cs(nu)+')／'+fr(q2)+'＝'+cs(Q)}
 $('r1').innerHTML=h;$('s1').innerHTML=st;
 // 2
 var h2='',s2='';[['z',z],['w',w]].forEach(function(p){var n=p[0],x=p[1],cb=C(x.re,F(-x.im.n,x.im.d)),q=cab2(x),R=rt(q),g=arg(x);
  h2+='<p><b>'+n+'＝'+cs(x)+'</b>　共役 '+n+'̄＝'+cs(cb)+'、|'+n+'|＝'+rs(R)+(R.r!==1n?'（≒'+rd(rv(R))+'）':'')+'、偏角 '+(g?degs(g):'なし（0）')+'</p>';
  s2+='|'+n+'|＝√('+fq(x.re)+'²＋'+fq(x.im)+'²)＝√'+fr(q)+(rs(R)!=='√'+fr(q)?'＝'+rs(R):'')+'、'+n+n+'̄＝'+fr(q)+'<br>';
  if(g){var rS=rs(R);s2+='cosθ＝'+fp(x.re)+'／'+(R.r===1n?fr(R.k):rS)+'、sinθ＝'+fp(x.im)+'／'+(R.r===1n?fr(R.k):rS)+' → θ'+th(g)+'<br>';
   s2+='極形式：'+n+'＝'+(rS==='1'?'':rS)+'(cos'+(g.ex!==null?RAD[g.ex]:rd(g.deg)+'°')+'＋i sin'+(g.ex!==null?RAD[g.ex]:rd(g.deg)+'°')+')<br>'}});
 s2+='<span class="note">偏角は 0°≦θ＜360°（0≦θ＜2π）で表示。−180°＜θ≦180° で答える場合は 180° をこえた角から 360° を引きます。</span>';
 $('r2').innerHTML=h2;$('s2').innerHTML=s2;
 draw(z,w,S);run3();
 try{if(window.gtag)gtag('event','fukusosu_calc',{kind:'all'})}catch(e){}
}
function run3(){var zz=rdz();$('nw').textContent='';$('r3').innerHTML='';$('s3').innerHTML='';if(!zz)return;var z=zz[0];
 var n=parseInt(z2h($('n').value),10);if(isNaN(n)||n<-20||n>60||String(n)!==z2h($('n').value).replace(/^\+/,'')){$('nw').textContent='n は −20〜60 の整数で入れてください。';return}
 if(cz(z)){$('nw').textContent=n>0?'z＝0 なので zⁿ＝0 です。':'z＝0 の 0 乗・マイナス乗は決まりません。';return}
 var m=n<0?-n:n,P1=C(ONE,Z);for(var i=0;i<m;i++)P1=cmul(P1,z);if(n<0)P1=cdiv(C(ONE,Z),P1);
 var R=rt(cab2(z)),Rn=rpow(R,n),g=arg(z);
 $('r3').innerHTML='<div class="big"><small>z'+'＝'+cs(z)+' の '+n+' 乗</small><b>'+cs(P1)+'</b></div>';
 var s='|z|＝'+rs(R)+'、θ'+th(g)+'<br>ド・モアブルの定理：zⁿ＝|z|ⁿ(cos nθ＋i sin nθ)<br>|z|<sup>'+n+'</sup>＝'+rs(Rn)+(Rn.r!==1n?'（≒'+rd(rv(Rn))+'）':'')+'<br>';
 if(g.ex!==null){var t=((g.ex*n)%360+360)%360;s+=n+'θ＝'+n+'×'+g.ex+'°＝'+(g.ex*n)+'°'+(t!==g.ex*n?'（＝'+t+'°と同じ向き）':'')+'<br>cos'+t+'°＝'+CS[t][0]+'、sin'+t+'°＝'+CS[t][1]+'<br>zⁿ＝'+rs(Rn)+'×('+CS[t][0]+(CS[t][1].charAt(0)==='−'?CS[t][1]:'＋'+CS[t][1])+'i)＝'+cs(P1)}
 else{var t2=((g.deg*n)%360+360)%360;s+=n+'θ≒'+rd(g.deg*n)+'°（≒'+rd(t2)+'°と同じ向き）<br>角が 45° の倍数でないため、答えは z を '+m+' 回かけて正確に求めました'+(n<0?'（そのあと 1 を割る）':'')+'：zⁿ＝'+cs(P1)+'<br>確かめ：|z|ⁿcos nθ≒'+rd(rv(Rn)*Math.cos(g.deg*n*Math.PI/180))+'、|z|ⁿsin nθ≒'+rd(rv(Rn)*Math.sin(g.deg*n*Math.PI/180))}
 $('s3').innerHTML=s}
function run4(){$('qw').textContent='';$('r4').innerHTML='';$('s4').innerHTML='';
 var p=P($('p').value),q=P($('q').value),r=P($('r').value);if(!p||!q||!r){$('qw').textContent='p・q・r に数を入れてください。';return}
 if(iz(p)){$('qw').textContent='p＝0 は2次方程式ではありません（p は 0 以外）。';return}
 var D=sub(mul(q,q),mul(F(4n),mul(p,r))),m=div(F(-q.n,q.d),mul(F(2n),p)),ad=D.n<0n?F(-D.n,D.d):D,K=rt(div(ad,mul(F(4n),mul(p,p)))),ans,kind;
 if(iz(D)){ans='x＝'+fr(m)+'（重解）';kind='実数の重解'}
 else if(K.r===1n){var x1=add(m,K.k),x2=sub(m,K.k);ans=D.n>0n?'x＝'+fr(x1)+'、'+fr(x2):'x＝'+cs(C(m,K.k))+'、'+cs(C(m,F(-K.k.n,K.k.d)));kind=D.n>0n?'異なる2つの実数解':'異なる2つの虚数解'}
 else{var ks=rs(K);ans='x＝'+(iz(m)?'':fr(m))+' ± '+(D.n<0n?(ks.indexOf('/')>=0?'('+ks+')i':ks+'i'):ks);kind=D.n>0n?'異なる2つの実数解':'異なる2つの虚数解'}
 $('r4').innerHTML='<div class="big"><small>'+kind+'</small><b>'+ans+'</b></div>';
 var s='判別式 D＝q²−4pr＝'+fq(q)+'²−4×'+fp(p)+'×'+fp(r)+'＝'+fr(D)+(D.n<0n?'＜0 → 虚数解':D.n>0n?'＞0 → 実数解':' → 重解')+'<br>';
 s+='x＝(−q ± √D)／(2p)＝('+fr(F(-q.n,q.d))+' ± √'+fp(D)+')／'+fr(mul(F(2n),p));
 if(D.n<0n)s+='<br>√'+fp(D)+'＝√'+fr(ad)+' i＝'+rs(rt(ad))+'i';
 s+='<br>解と係数の関係：2つの解の和＝−q/p＝'+fr(div(F(-q.n,q.d),p))+'、積＝r/p＝'+fr(div(r,p));
 $('s4').innerHTML=s}
function draw(z,w,s){var cv=$('cv'),x=cv.getContext('2d'),W=cv.width,H=cv.height;x.clearRect(0,0,W,H);
 var pts=[[0,0],[num(z.re),num(z.im)],[num(w.re),num(w.im)],[num(s.re),num(s.im)]],m=1;
 pts.forEach(function(p){m=Math.max(m,Math.abs(p[0]),Math.abs(p[1]))});var sc=(Math.min(W,H)/2-24)/m,cx=W/2,cy=H/2;
 function X(v){return cx+v*sc}function Y(v){return cy-v*sc}
 x.strokeStyle='#ddd';x.lineWidth=1;x.beginPath();x.moveTo(0,cy);x.lineTo(W,cy);x.moveTo(cx,0);x.lineTo(cx,H);x.stroke();
 x.fillStyle='#999';x.font='12px sans-serif';x.fillText('実軸',W-30,cy-4);x.fillText('虚軸',cx+4,12);x.fillText('O',cx+4,cy+14);
 x.setLineDash([4,4]);x.strokeStyle='#aaa';x.beginPath();x.moveTo(X(pts[1][0]),Y(pts[1][1]));x.lineTo(X(pts[3][0]),Y(pts[3][1]));x.lineTo(X(pts[2][0]),Y(pts[2][1]));x.stroke();x.setLineDash([]);
 arrow(pts[1],'#3b5bdb','z');arrow(pts[2],'#e8590c','w');arrow(pts[3],'#2b8a3e','z＋w');
 function arrow(p,c,t){var ex=X(p[0]),ey=Y(p[1]);x.strokeStyle=c;x.fillStyle=c;x.lineWidth=2.5;x.beginPath();x.moveTo(cx,cy);x.lineTo(ex,ey);x.stroke();
  var an=Math.atan2(ey-cy,ex-cx);if(ex!==cx||ey!==cy){x.beginPath();x.moveTo(ex,ey);x.lineTo(ex-10*Math.cos(an-0.4),ey-10*Math.sin(an-0.4));x.lineTo(ex-10*Math.cos(an+0.4),ey-10*Math.sin(an+0.4));x.closePath();x.fill()}
  x.font='bold 14px sans-serif';x.fillText(t,ex+6,ey-6)}
}
var IDS=['a','b','c','d','n','p','q','r'];
function url(){var q='?';IDS.forEach(function(i,j){q+=(j?'&':'')+i+'='+encodeURIComponent(z2h($(i).value))});return location.pathname+q}
(function(){var u=new URLSearchParams(location.search);IDS.forEach(function(i){var v=u.get(i);if(v!==null&&v.length<20)$(i).value=v});
 $('go').onclick=run;$('go3').onclick=run3;$('go4').onclick=run4;
 $('cp').onclick=function(){var t=location.origin+url();try{navigator.clipboard.writeText(t);$('cp').textContent='コピーしました'}catch(e){prompt('URL',t)}};
 ['a','b','c','d'].forEach(function(i){$(i).addEventListener('keydown',function(e){if(e.key==='Enter')run()})});
 $('n').addEventListener('keydown',function(e){if(e.key==='Enter')run3()});
 ['p','q','r'].forEach(function(i){$(i).addEventListener('keydown',function(e){if(e.key==='Enter')run4()})});
 run();run4()})();
})();
