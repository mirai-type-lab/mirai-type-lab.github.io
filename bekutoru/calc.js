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
var dim=2,names=['x','y','z'];
function vs(v){return '('+v.map(fr).join(', ')+')'}
function dot(a,b){var s=Z;for(var i=0;i<a.length;i++)s=add(s,mul(a[i],b[i]));return s}
function rdv(id){var v=[];for(var i=0;i<dim;i++){var x=P($(id+names[i]).value);if(!x)return null;v.push(x)}return v}
function setDim(d){dim=d;$('t2').className=d===2?'on':'';$('t3').className=d===3?'on':'';
 var zs=document.querySelectorAll('.zc');for(var i=0;i<zs.length;i++)zs[i].style.display=d===3?'':'none';
 $('cvw').style.display=d===2?'':'none';run()}
var ANG=[['1','0'],['√3/2','30'],['√2/2','45'],['1/2','60'],['0','90'],['−1/2','120'],['−√2/2','135'],['−√3/2','150'],['−1','180']];
function card(lbl,val){return '<div>'+lbl+'<b>'+val+'</b></div>'}
function run(){
 var a=rdv('a'),b=rdv('b'),k=P($('k').value),l=P($('l').value);
 $('w').textContent='';
 if(!a||!b||!k||!l){$('w').textContent='成分・係数は整数・分数（3/4）・小数で入れてください。';return}
 var A2=dot(a,a),B2=dot(b,b),AB=dot(a,b),Ar=rt(A2),Br=rt(B2);
 var sum=a.map(function(x,i){return add(x,b[i])}),df=a.map(function(x,i){return sub(x,b[i])}),lc=a.map(function(x,i){return add(mul(k,x),mul(l,b[i]))});
 // 1. 基本
 var h='';h+=card('|a| 大きさ',rs(Ar)+(Ar.r!==1n?'<small>≒'+rd(rv(Ar))+'</small>':''));
 h+=card('|b| 大きさ',rs(Br)+(Br.r!==1n?'<small>≒'+rd(rv(Br))+'</small>':''));
 h+=card('a＋b',vs(sum));h+=card('a−b',vs(df));
 h+=card(fr(k)+'a＋'+fp(l)+'b',vs(lc));h+=card('内積 a・b',fr(AB));
 $('r1').innerHTML=h;
 var st='|a|＝√('+a.map(function(x){return fp(x)+'²'}).join('＋')+')＝√'+fr(A2)+(rs(Ar)==='√'+fr(A2)?'':'＝'+rs(Ar))+'<br>';
 st+='|b|＝√('+b.map(function(x){return fp(x)+'²'}).join('＋')+')＝√'+fr(B2)+(rs(Br)==='√'+fr(B2)?'':'＝'+rs(Br))+'<br>';
 st+='a・b＝'+a.map(function(x,i){return fp(x)+'×'+fp(b[i])}).join('＋')+'＝'+fr(AB)+'<br>';
 st+=fr(k)+'a＋'+fp(l)+'b＝('+a.map(function(x,i){return fr(k)+'×'+fp(x)+'＋'+fp(l)+'×'+fp(b[i])}).join(', ')+')＝'+vs(lc);
 $('s1').innerHTML=st;
 // 2. なす角
 var h2='',s2='';
 if(iz(A2)||iz(B2)){h2='<p>零ベクトル（大きさ0）があるので、なす角は決まりません。</p>'}
 else{var N=mul(A2,B2),Nr=rt(N),c={k:div(mul(AB,Nr.k),N),r:Nr.r};// AB/√N = AB·√N/N
  var cs=rs(c),cv=rv(c);if(cv>1)cv=1;if(cv<-1)cv=-1;var deg=Math.acos(cv)*180/Math.PI,ex=null;
  for(var i=0;i<ANG.length;i++)if(ANG[i][0]===cs)ex=ANG[i][1];
  h2='<div class="res">'+card('cosθ',cs+(c.r!==1n?'<small>≒'+rd(rv(c))+'</small>':''))+card('なす角 θ',ex!==null?ex+'°':'≒'+rd(deg)+'°')+'</div>';
  s2='cosθ＝a・b／(|a||b|)＝'+fr(AB)+'／('+rs(Ar)+'×'+rs(Br)+')＝'+fr(AB)+'／√'+fr(N)+'＝'+cs+'<br>';
  s2+=ex!==null?'cosθ＝'+cs+' となる 0°≦θ≦180° の角は θ＝'+ex+'°':'表の角（0°・30°・45°…）にならないので、θ＝cos⁻¹('+rd(rv(c))+')≒'+rd(deg)+'°（'+rd(deg*Math.PI/180)+' rad）';
 }
 $('r2').innerHTML=h2;$('s2').innerHTML=s2;
 // 3. 垂直・平行・単位ベクトル・面積
 var h3='',s3='';
 var par=true;if(dim===2)par=iz(sub(mul(a[0],b[1]),mul(a[1],b[0])));else{var cr=cross(a,b);par=cr.every(iz)}
 if(iz(A2)||iz(B2))h3+='<p>零ベクトルがあるので、垂直・平行は考えません。</p>';
 else{h3+='<p><b>垂直か：</b>'+(iz(AB)?'垂直（a・b＝0）':'垂直ではない（a・b＝'+fr(AB)+'≠0）')+'</p>';
  h3+='<p><b>平行か：</b>'+(par?'平行（b＝'+fr(ratio(a,b))+'a）':'平行ではない')+'</p>';
  var ua={k:div(Ar.k,A2),r:Ar.r};// a/|a| の係数 1/|a| = √A2/A2
  h3+='<p><b>a と同じ向きの単位ベクトル：</b>'+(ua.r===1n?vs(a.map(function(x){return mul(x,ua.k)})):'('+a.map(function(x){return rs({k:mul(x,ua.k),r:ua.r})}).join(', ')+')')+'</p>';
  var Q=sub(mul(A2,B2),mul(AB,AB)),Qr=rt(Q),S={k:mul(Qr.k,F(1n,2n)),r:Qr.r};
  h3+='<p><b>a と b がつくる三角形の面積：</b>'+rs(S)+(S.r!==1n?'（≒'+rd(rv(S))+'）':'')+'　平行四辺形は '+rs({k:Qr.k,r:Qr.r})+'</p>';
  s3='単位ベクトル＝a／|a|＝'+vs(a)+'／'+rs(Ar)+'<br>面積 S＝(1/2)√(|a|²|b|²−(a・b)²)＝(1/2)√('+fr(A2)+'×'+fr(B2)+'−'+fp(AB)+'²)＝(1/2)√'+fr(Q)+'＝'+rs(S);
  if(dim===2)s3+='<br>（平面なら S＝(1/2)|a₁b₂−a₂b₁|＝(1/2)|'+fp(a[0])+'×'+fp(b[1])+'−'+fp(a[1])+'×'+fp(b[0])+'| でも同じ）';
  if(dim===3){var cr2=cross(a,b);h3+='<p><b>外積 a×b（a にも b にも垂直なベクトル）：</b>'+vs(cr2)+'</p>';
   s3+='<br>a×b＝(a₂b₃−a₃b₂, a₃b₁−a₁b₃, a₁b₂−a₂b₁)＝'+vs(cr2)}
 }
 $('r3').innerHTML=h3;$('s3').innerHTML=s3;
 draw(a,b);
 try{history.replaceState(null,'',url())}catch(e){}
}
function cross(a,b){return [sub(mul(a[1],b[2]),mul(a[2],b[1])),sub(mul(a[2],b[0]),mul(a[0],b[2])),sub(mul(a[0],b[1]),mul(a[1],b[0]))]}
function ratio(a,b){for(var i=0;i<a.length;i++)if(!iz(a[i]))return div(b[i],a[i]);return Z}
// 2点 → ベクトル AB
function run2(){var p=[],q=[];$('pw').textContent='';
 for(var i=0;i<dim;i++){var x=P($('p'+names[i]).value),y=P($('q'+names[i]).value);if(!x||!y){$('pw').textContent='座標は整数・分数・小数で入れてください。';return}p.push(x);q.push(y)}
 var v=q.map(function(y,i){return sub(y,p[i])}),L=rt(dot(v,v)),M=q.map(function(y,i){return mul(add(y,p[i]),F(1n,2n))});
 $('pr').innerHTML='<div class="res">'+card('ベクトル AB',vs(v))+card('|AB|（2点の距離）',rs(L)+(L.r!==1n?'<small>≒'+rd(rv(L))+'</small>':''))+card('中点 M',vs(M))+'</div>';
 $('ps').innerHTML='AB＝B−A＝('+q.map(function(y,i){return fr(y)+'−'+fp(p[i])}).join(', ')+')＝'+vs(v)+'<br>|AB|＝√'+fr(dot(v,v))+'＝'+rs(L)+'<br>中点＝((A＋B)／2)＝'+vs(M);
}
function draw(a,b){if(dim!==2)return;var cv=$('cv'),x=cv.getContext('2d'),W=cv.width,H=cv.height;x.clearRect(0,0,W,H);
 var pts=[[0,0],[num(a[0]),num(a[1])],[num(b[0]),num(b[1])],[num(a[0])+num(b[0]),num(a[1])+num(b[1])]],m=1;
 pts.forEach(function(p){m=Math.max(m,Math.abs(p[0]),Math.abs(p[1]))});var s=(Math.min(W,H)/2-24)/m,cx=W/2,cy=H/2;
 function X(v){return cx+v*s}function Y(v){return cy-v*s}
 x.strokeStyle='#ddd';x.lineWidth=1;x.beginPath();x.moveTo(0,cy);x.lineTo(W,cy);x.moveTo(cx,0);x.lineTo(cx,H);x.stroke();
 x.fillStyle='#999';x.font='12px sans-serif';x.fillText('x',W-12,cy-4);x.fillText('y',cx+4,12);x.fillText('O',cx+4,cy+14);
 x.setLineDash([4,4]);x.strokeStyle='#aaa';x.beginPath();x.moveTo(X(pts[1][0]),Y(pts[1][1]));x.lineTo(X(pts[3][0]),Y(pts[3][1]));x.lineTo(X(pts[2][0]),Y(pts[2][1]));x.stroke();x.setLineDash([]);
 arrow(pts[1],'#3b5bdb','a');arrow(pts[2],'#e8590c','b');arrow(pts[3],'#2b8a3e','a＋b');
 function arrow(p,c,t){var ex=X(p[0]),ey=Y(p[1]);x.strokeStyle=c;x.fillStyle=c;x.lineWidth=2.5;x.beginPath();x.moveTo(cx,cy);x.lineTo(ex,ey);x.stroke();
  var an=Math.atan2(ey-cy,ex-cx);if(ex!==cx||ey!==cy){x.beginPath();x.moveTo(ex,ey);x.lineTo(ex-10*Math.cos(an-0.4),ey-10*Math.sin(an-0.4));x.lineTo(ex-10*Math.cos(an+0.4),ey-10*Math.sin(an+0.4));x.closePath();x.fill()}
  x.font='bold 14px sans-serif';x.fillText(t,ex+6,ey-6)}
}
var IDS=['ax','ay','az','bx','by','bz','k','l'];
function url(){var q='?d='+dim;IDS.forEach(function(i){q+='&'+i+'='+encodeURIComponent(z2h($(i).value))});return location.pathname+q}
(function(){var u=new URLSearchParams(location.search);IDS.forEach(function(i){var v=u.get(i);if(v!==null&&v.length<20)$(i).value=v});
 $('t2').onclick=function(){setDim(2)};$('t3').onclick=function(){setDim(3)};
 $('go').onclick=run;$('go2').onclick=run2;
 $('cp').onclick=function(){var t=location.origin+url();try{navigator.clipboard.writeText(t);$('cp').textContent='コピーしました'}catch(e){prompt('URL',t)}};
 IDS.forEach(function(i){$(i).addEventListener('keydown',function(e){if(e.key==='Enter')run()})});
 setDim(u.get('d')==='3'?3:2);run2()})();
})();
