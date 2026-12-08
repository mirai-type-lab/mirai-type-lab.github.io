(function(){
function $(i){return document.getElementById(i)}
function z2h(s){return String(s).replace(/[０-９－ー−＋]/g,function(c){var t={'－':'-','ー':'-','−':'-','＋':'+'};if(t[c]!==undefined)return t[c];return String.fromCharCode(c.charCodeAt(0)-0xFEE0)}).replace(/[\s,，、]/g,'')}
function PI(id,min){var s=z2h($(id).value);if(!/^[+-]?\d{1,15}$/.test(s))return null;var v=BigInt(s);if(min!==undefined&&v<min)return null;return v}
function ab(x){return x<0n?-x:x}
function f(x){x=BigInt(x);return (x<0n?'−':'')+ab(x).toString().replace(/\B(?=(\d{3})+(?!\d))/g,',')}
function fp(x){return x<0n?'('+f(x)+')':f(x)}
function sg(x,first){x=BigInt(x);if(first)return f(x);return x<0n?' − '+f(-x):' ＋ '+f(x)}
function ev(k,o){try{gtag('event','seisu_calc',Object.assign({kind:k},o||{}))}catch(e){}}
// 1. 互除法
function eu(a,b){var rows=[];a=ab(a);b=ab(b);while(b){var q=a/b,r=a%b;rows.push([a,b,q,r]);a=b;b=r}return {g:a,rows:rows}}
function run1(){var a=PI('a'),b=PI('b');$('w1').textContent='';$('r1').innerHTML='';
 if(a===null||b===null){$('w1').textContent='a と b に 15 けたまでの整数を入れてください。';return}
 if(a===0n&&b===0n){$('w1').textContent='a と b の両方が 0 のときは最大公約数が決まりません。';return}
 var A=ab(a),B=ab(b);if(A<B){var t=A;A=B;B=t}
 var o=eu(A,B),g=o.g,s='';
 if(B===0n)s='片方が 0 なので、最大公約数はもう片方の絶対値 '+f(g)+' です。';
 else{s=o.rows.map(function(r){return f(r[0])+' ＝ '+f(r[1])+' × '+f(r[2])+' ＋ '+f(r[3])+(r[3]===0n?'　← 余り 0':'')}).join('<br>');
  s+='<br>余りが 0 になったときの割る数 '+f(g)+' が最大公約数です（割り算 '+o.rows.length+' 回）。'}
 var l=(A===0n||B===0n)?null:A/g*B;
 var h='<div class="res"><div>最大公約数<b>'+f(g)+'</b></div><div>最小公倍数<b>'+(l===null?'—':f(l))+'</b></div></div>';
 if(l!==null)s+='<br>最小公倍数 ＝ '+f(A)+' × '+f(B)+' ÷ '+f(g)+' ＝ '+f(l);
 if(g===1n&&l!==null)s+='<br>最大公約数が 1 なので、'+f(A)+' と '+f(B)+' は「互いに素」です。';
 else if(l!==null)s+='<br>約分すると '+f(ab(a))+'/'+f(ab(b))+' ＝ '+f(ab(a)/g)+'/'+f(ab(b)/g);
 $('r1').innerHTML=h+'<div class="steps">'+s+'</div>';ev('gcd',{steps:o.rows.length})}
// 2. 不定方程式
function run2(){var a=PI('pa'),b=PI('pb'),c=PI('pc');$('w2').textContent='';$('r2').innerHTML='';
 if(a===null||b===null||c===null){$('w2').textContent='a・b・c に 15 けたまでの整数を入れてください。';return}
 if(a===0n||b===0n){$('w2').textContent='a と b は 0 以外にしてください（片方が 0 なら1文字の方程式です）。';return}
 var A=ab(a),B=ab(b);
 // 拡張互除法の表：r = A·x + B·y
 var r0=A,r1=B,x0=1n,x1=0n,y0=0n,y1=1n,T=[[r0,'',x0,y0],[r1,'',x1,y1]];
 while(r1){var q=r0/r1,t;t=r0-q*r1;r0=r1;r1=t;t=x0-q*x1;x0=x1;x1=t;t=y0-q*y1;y0=y1;y1=t;T.push([r1,q,x1,y1])}
 var g=r0,X=x0,Y=y0; // A·X + B·Y = g
 var eqn=f(a)+'x'+sg(b)+'y ＝ '+f(c);
 var s='方程式：'+eqn+'<br>まず |a|＝'+f(A)+'、|b|＝'+f(B)+' に互除法を使い、各余りを '+f(A)+'X＋'+f(B)+'Y の形で表します（下の表）。';
 var tb='<table class="h"><tr><th>余り r</th><th class="r">商 q</th><th class="r">X</th><th class="r">Y</th></tr>'+T.map(function(r){return '<tr><td>'+f(r[0])+'</td><td class="r">'+(r[1]===''?'':f(r[1]))+'</td><td class="r">'+f(r[2])+'</td><td class="r">'+f(r[3])+'</td></tr>'}).join('')+'</table><p class="note">上の2行から順に「前々行 − 商 × 前行」で作ります。余りが 0 の1つ前の行が最大公約数です。</p>';
 s+='<br>最大公約数 g ＝ '+f(g)+'、そして '+f(A)+' × '+fp(X)+' ＋ '+f(B)+' × '+fp(Y)+' ＝ '+f(g);
 if(c%g!==0n){$('r2').innerHTML='<div class="big"><small>整数解</small><b>なし</b></div><div class="steps">'+s+'<br>右辺 '+f(c)+' は最大公約数 '+f(g)+' で割り切れないので、整数解はありません（左辺はいつも '+f(g)+' の倍数）。</div>'+tb;ev('futei',{ok:0});return}
 var m=c/g,px=X*m*(a<0n?-1n:1n),py=Y*m*(b<0n?-1n:1n);
 s+='<br>両辺を '+f(m)+' 倍し、a・b の符号をもどすと '+f(a)+' × '+fp(px)+' ＋ '+fp(b)+' × '+fp(py)+' ＝ '+f(c)+'　→ 特殊解 (x, y) ＝ ('+f(px)+', '+f(py)+')';
 var bb=b/g,aa=a/g,BB=ab(bb);
 // x を 0 以上 |bb| 未満にそろえた解
 var k0=((px%BB)+BB)%BB,kk=(k0-px)/bb,qx=px+bb*kk,qy=py-aa*kk;
 s+='<br>元の式から特殊解の式を引くと '+f(a)+'(x − '+fp(px)+') ＝ '+f(-b)+'(y − '+fp(py)+')。両辺を '+f(g)+' で割ると '+f(aa)+'(x − '+fp(px)+') ＝ '+f(-bb)+'(y − '+fp(py)+')、'+f(ab(aa))+' と '+f(BB)+' は互いに素なので x − '+fp(px)+' は '+f(BB)+' の倍数。';
 var gen='x ＝ '+f(qx)+sg(bb)+'k、y ＝ '+f(qy)+sg(-aa)+'k';
 s+='<br>一般解（k は整数）：'+gen+'<br>（特殊解は x が 0 以上 '+f(BB)+' 未満になるものにそろえています。元の特殊解なら x ＝ '+f(px)+sg(bb)+'k、y ＝ '+f(py)+sg(-aa)+'k でも同じ解の集まりです。）';
 var ex=[];for(var k=-2n;k<=2n;k++)ex.push('k＝'+f(k)+'：('+f(qx+bb*k)+', '+f(qy-aa*k)+')');
 s+='<br>例：'+ex.join('、');
 $('r2').innerHTML='<div class="big"><small>一般解（k は整数）</small><b style="font-size:20px">'+gen+'</b></div><div class="steps">'+s+'</div>'+tb;ev('futei',{ok:1})}
// 3. 累乗の余り
function run3(){var a=PI('ma'),n=PI('mn',0n),m=PI('mm',2n);$('w3').textContent='';$('r3').innerHTML='';
 if(a===null||n===null||m===null){$('w3').textContent='a は整数、n は 0 以上、m は 2 以上の整数（15 けたまで）を入れてください。';return}
 var b=((a%m)+m)%m,s='まず a ＝ '+f(a)+' を '+f(m)+' で割った余りにして '+f(b)+'（合同式で '+f(a)+' ≡ '+f(b)+' (mod '+f(m)+')）。';
 var bits=n.toString(2);s+='<br>n ＝ '+f(n)+' を 2進法で書くと '+bits+'。2乗をくり返して余りの表を作り、1 の桁の分をかけ合わせます。';
 var rows=[],p=b,e=1n,res=1n%m,used=[];
 for(var i=bits.length-1;i>=0;i--){var on=bits[i]==='1';rows.push([e,p,on]);if(on){res=res*p%m;used.push(e)}p=p*p%m;e*=2n}
 var tb='<table class="h"><tr><th>指数</th><th class="r">'+f(b)+' の その乗 を '+f(m)+' で割った余り</th><th class="r">使う</th></tr>'+rows.map(function(r){return '<tr><td>'+f(r[0])+'</td><td class="r">'+f(r[1])+'</td><td class="r">'+(r[2]?'○':'')+'</td></tr>'}).join('')+'</table>';
 if(n===0n)s+='<br>0 乗は 1 なので、余りは '+f(1n%m)+'。';
 else s+='<br>'+f(n)+' ＝ '+(used.length<=12?used.map(f).join(' ＋ '):used.slice(0,3).map(f).join(' ＋ ')+' ＋ …（'+used.length+' 個）')+' なので、○の行の余りをかけて '+f(m)+' で割った余りを順に取ると '+f(res)+'。';
 // 周期
 var per='';if(m<=100000n&&n>0n){var seen={},x=b,j=1;while(j<=100001){var key=x.toString();if(seen[key]){per='参考：'+f(b)+' の累乗の余りは '+seen[key]+' 乗から先、'+(j-seen[key])+' 個ごとにくり返します。';break}seen[key]=j;x=x*b%m;j++}}
 $('r3').innerHTML='<div class="big"><small>'+f(a)+' の '+f(n)+' 乗を '+f(m)+' で割った余り</small><b>'+f(res)+'</b></div><div class="steps">'+s+(per?'<br>'+per:'')+'</div>'+tb;ev('modpow',{})}
// 4. 約数
function run4(){var n=PI('dn',1n);$('w4').textContent='';$('r4').innerHTML='';
 if(n===null||n>1000000000000n){$('w4').textContent='n に 1 から 1兆 までの整数を入れてください。';return}
 var N=Number(n),fs=[],x=N;for(var p=2;p*p<=x;p++){if(x%p===0){var e=0;while(x%p===0){x/=p;e++}fs.push([p,e])}}if(x>1)fs.push([x,1]);
 var cnt=1,sum=1n,ps=[],cs=[],ss=[];
 fs.forEach(function(q){cnt*=q[1]+1;var P=BigInt(q[0]),t=1n,pw=1n,terms=['1'];for(var i=1;i<=q[1];i++){pw*=P;t+=pw;terms.push(q[0]+(i>1?'<sup>'+i+'</sup>':''))}sum*=t;ps.push(q[0]+(q[1]>1?'<sup>'+q[1]+'</sup>':''));cs.push('('+q[1]+'＋1)');ss.push('('+terms.join('＋')+')')});
 var s;if(N===1)s='1 の約数は 1 だけです。';else s=f(n)+' ＝ '+ps.join(' × ')+'<br>約数の個数 ＝ '+cs.join('')+' ＝ '+cnt+' 個<br>約数の総和 ＝ '+ss.join('')+' ＝ '+f(sum);
 var lst='';if(cnt<=240){var d=[1];fs.forEach(function(q){var nd=[];d.forEach(function(v){var pw=1;for(var i=0;i<=q[1];i++){nd.push(v*pw);pw*=q[0]}});d=nd});d.sort(function(u,v){return u-v});lst='<p class="note">約数：'+d.map(function(v){return f(v)}).join('、')+'</p>'}
 var kind=N>1&&fs.length===1&&fs[0][1]===1?'素数':(sum===2n*n?'完全数':'');
 $('r4').innerHTML='<div class="res"><div>約数の個数<b>'+cnt+' 個</b></div><div>約数の総和<b>'+f(sum)+'</b></div></div><div class="steps">'+s+(kind?'<br>'+f(n)+' は'+kind+'です'+(kind==='完全数'?'（自分以外の約数の和が自分と等しい）':'')+'。':'')+'</div>'+lst;ev('yakusu',{})}
var IDS=['a','b','pa','pb','pc','ma','mn','mm','dn'];
(function(){var u=new URLSearchParams(location.search);IDS.forEach(function(i){var v=u.get(i);if(v!==null&&v.length<30)$(i).value=v});
 $('go1').onclick=run1;$('go2').onclick=run2;$('go3').onclick=run3;$('go4').onclick=run4;
 [['a',run1],['b',run1],['pa',run2],['pb',run2],['pc',run2],['ma',run3],['mn',run3],['mm',run3],['dn',run4]].forEach(function(p){$(p[0]).addEventListener('keydown',function(e){if(e.key==='Enter')p[1]()})});
 $('cp').onclick=function(){var t=location.origin+location.pathname+'?'+IDS.map(function(i){return i+'='+encodeURIComponent(z2h($(i).value))}).join('&');try{navigator.clipboard.writeText(t);$('cp').textContent='コピーしました'}catch(e){prompt('URL',t)}};
 run1();run2();run3();run4()})();
})();
