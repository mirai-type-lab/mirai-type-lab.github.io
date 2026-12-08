(function(){
function $(i){return document.getElementById(i)}
function z2h(s){return String(s).replace(/[０-９－ー−＋／．]/g,function(c){var t={'－':'-','ー':'-','−':'-','＋':'+','／':'/','．':'.'};if(t[c]!==undefined)return t[c];return String.fromCharCode(c.charCodeAt(0)-0xFEE0)}).replace(/[，、]/g,',').replace(/[；]/g,';').replace(/　/g,' ')}
function bg(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){var t=a%b;a=b;b=t}return a}
function F(n,d){if(d===undefined)d=1n;if(d<0n){n=-n;d=-d}var g=bg(n,d)||1n;return {n:n/g,d:d/g}}
var Z=F(0n),ONE=F(1n);
function add(x,y){return F(x.n*y.d+y.n*x.d,x.d*y.d)}
function sub(x,y){return F(x.n*y.d-y.n*x.d,x.d*y.d)}
function mul(x,y){return F(x.n*y.n,x.d*y.d)}
function div(x,y){return F(x.n*y.d,x.d*y.n)}
function neg(x){return F(-x.n,x.d)}
function iz(x){return x.n===0n}
function eq(x,y){return x.n===y.n&&x.d===y.d}
function num(x){return Number(x.n)/Number(x.d)}
function PN(s){var m;s=String(s);
 if(/^[+-]?\d{1,9}$/.test(s))return F(BigInt(s));
 if((m=s.match(/^([+-]?\d{1,9})\/(\d{1,9})$/))){if(/^0+$/.test(m[2]))return null;return F(BigInt(m[1]),BigInt(m[2]))}
 if((m=s.match(/^([+-]?)(\d{0,9})\.(\d{1,6})$/))){var v=BigInt((m[2]||'0')+m[3]);return F(m[1]==='-'?-v:v,10n**BigInt(m[3].length))}
 return null}
function fr(x){var s=(x.n<0n?'−':'')+(x.n<0n?-x.n:x.n).toString();return x.d===1n?s:s+'/'+x.d}
function fp(x){return (x.n>=0n&&x.d===1n)?fr(x):'('+fr(x)+')'}
function sqf(n){var a=1n,b=n;if(n===0n)return [0n,1n];for(var p=2n;p*p<=b&&p<=100000n;p++){while(b%(p*p)===0n){b/=p*p;a*=p}}return [a,b]}
function rt(q){if(iz(q))return {k:Z,r:1n};var s=sqf(q.n*q.d);return {k:F(s[0],q.d),r:s[1]}}
function rs(o){if(iz(o.k))return '0';if(o.r===1n)return fr(o.k);var k=o.k;
 if(k.n===1n&&k.d===1n)return '√'+o.r;if(k.d===1n)return fr(k)+'√'+o.r;
 return (k.n===1n?'':fr(F(k.n)))+'√'+o.r+'/'+k.d}
// ---- 行列 ----
function PM(s){var rows=z2h(s).split(/[\n;]/).map(function(r){return r.trim()}).filter(function(r){return r.length});
 if(!rows.length||rows.length>4)return null;var M=[],w=-1;
 for(var i=0;i<rows.length;i++){var cs=rows[i].split(/[\s,]+/).filter(Boolean);if(w<0)w=cs.length;if(cs.length!==w||w>4)return null;
  var r=[];for(var j=0;j<w;j++){var v=PN(cs[j]);if(!v)return null;r.push(v)}M.push(r)}
 return M}
function R(M){return M.length}function Cn(M){return M[0].length}
function cpy(M){return M.map(function(r){return r.slice()})}
function I(n){var M=[];for(var i=0;i<n;i++){var r=[];for(var j=0;j<n;j++)r.push(i===j?ONE:Z);M.push(r)}return M}
function madd(A,B){return A.map(function(r,i){return r.map(function(v,j){return add(v,B[i][j])})})}
function msub(A,B){return A.map(function(r,i){return r.map(function(v,j){return sub(v,B[i][j])})})}
function msc(k,A){return A.map(function(r){return r.map(function(v){return mul(k,v)})})}
function mmul(A,B){var M=[];for(var i=0;i<R(A);i++){var r=[];for(var j=0;j<Cn(B);j++){var s=Z;for(var t=0;t<Cn(A);t++)s=add(s,mul(A[i][t],B[t][j]));r.push(s)}M.push(r)}return M}
function mT(A){var M=[];for(var j=0;j<Cn(A);j++){var r=[];for(var i=0;i<R(A);i++)r.push(A[i][j]);M.push(r)}return M}
function same(A,B){return R(A)===R(B)&&Cn(A)===Cn(B)}
function sq(A){return R(A)===Cn(A)}
function mh(M,bar){var s='<table class="m">';M.forEach(function(r){s+='<tr>';r.forEach(function(v,j){s+='<td'+(bar&&j===bar?' class="bl"':'')+'>'+fr(v)+'</td>'});s+='</tr>'});return s+'</table>'}
function lab(t,M,bar){return '<div class="mx"><span>'+t+'</span>'+mh(M,bar)+'</div>'}
var CIR=['①','②','③','④'];
// 掃き出し法：拡大行列 M を簡約化。ncol 列目までをピボット対象に
function rref(M,ncol){M=cpy(M);var ops=[],piv=[],r=0,rows=R(M);
 for(var c=0;c<ncol&&r<rows;c++){var p=-1;for(var i=r;i<rows;i++)if(!iz(M[i][c])){p=i;break}
  if(p<0)continue;
  if(p!==r){var t=M[p];M[p]=M[r];M[r]=t;ops.push(CIR[r]+'↔'+CIR[p])}
  var pv=M[r][c];if(!eq(pv,ONE)){var iv=div(ONE,pv);M[r]=M[r].map(function(v){return mul(v,iv)});ops.push(CIR[r]+'×'+fp(iv))}
  for(var i2=0;i2<rows;i2++){if(i2===r||iz(M[i2][c]))continue;var f=M[i2][c];
   M[i2]=M[i2].map(function(v,j){return sub(v,mul(f,M[r][j]))});
   ops.push(CIR[i2]+(f.n>0n?'−':'＋')+(eq(F(f.n<0n?-f.n:f.n,f.d),ONE)?'':fp(F(f.n<0n?-f.n:f.n,f.d))+'×')+CIR[r])}
  piv.push(c);r++}
 return {M:M,ops:ops,piv:piv}}
function det(A){var n=R(A),M=cpy(A),d=ONE;
 for(var c=0;c<n;c++){var p=-1;for(var i=c;i<n;i++)if(!iz(M[i][c])){p=i;break}
  if(p<0)return {d:Z,U:M};if(p!==c){var t=M[p];M[p]=M[c];M[c]=t;d=neg(d)}
  d=mul(d,M[c][c]);for(var i2=c+1;i2<n;i2++){var f=div(M[i2][c],M[c][c]);if(iz(f))continue;M[i2]=M[i2].map(function(v,j){return sub(v,mul(f,M[c][j]))})}}
 return {d:d,U:M}}
function inv(A){var n=R(A),aug=A.map(function(r,i){return r.concat(I(n)[i])});var o=rref(aug,n);
 if(o.piv.length<n)return null;return {M:o.M.map(function(r){return r.slice(n)}),ops:o.ops,aug:aug,fin:o.M}}
function card(lbl,val){return '<div>'+lbl+'<b>'+val+'</b></div>'}
function g(A,i,j){return fp(A[i][j])}
function detSteps(A){var n=R(A),d=det(A).d,s='';
 if(n===1)return 'det A＝'+fr(d);
 if(n===2){s='det A＝ad−bc＝'+g(A,0,0)+'×'+g(A,1,1)+'−'+g(A,0,1)+'×'+g(A,1,0)+'＝'+fr(mul(A[0][0],A[1][1]))+'−'+fp(mul(A[0][1],A[1][0]))+'＝<b>'+fr(d)+'</b>';return s}
 if(n===3){var t=[[0,1,2],[1,2,0],[2,0,1]],u=[[2,1,0],[0,2,1],[1,0,2]];
  function pr(p){return g(A,0,p[0])+'×'+g(A,1,p[1])+'×'+g(A,2,p[2])}
  function pv(p){return mul(mul(A[0][p[0]],A[1][p[1]]),A[2][p[2]])}
  s='サラスの方法：det A＝a₁₁a₂₂a₃₃＋a₁₂a₂₃a₃₁＋a₁₃a₂₁a₃₂−a₁₃a₂₂a₃₁−a₁₁a₂₃a₃₂−a₁₂a₂₁a₃₃<br>＝'+t.map(pr).join('＋')+'−'+u.map(pr).join('−');
  s+='<br>＝'+t.map(function(p){return fp(pv(p))}).join('＋')+'−'+u.map(function(p){return fp(pv(p))}).join('−')+'＝<b>'+fr(d)+'</b>';return s}
 var U=det(A).U;s='行の入れかえと「ある行に別の行の何倍かを足す」で上三角行列にし、対角成分の積を求めます（行を入れかえるたびに符号が変わります）。'+lab('上三角',U)+'det A＝<b>'+fr(d)+'</b>';return s}
function mpow(A,n){var P=I(R(A)),B=A;var m=n<0?-n:n;if(n<0){var v=inv(A);if(!v)return null;B=v.M}
 for(var i=0;i<m;i++)P=mmul(P,B);return P}
function poly(ts){var o='';ts.forEach(function(t){var c=t[0],y=t[1];if(iz(c))return;var ab=F(c.n<0n?-c.n:c.n,c.d),cs=(y&&eq(ab,ONE))?'':(y&&ab.d!==1n?'('+fr(ab)+')':fr(ab));o+=(o?(c.n<0n?'−':'＋'):(c.n<0n?'−':''))+cs+y});return o||'0'}
function rd(v){return (Math.round(v*10000)/10000).toString().replace('-','−')}
function W(id,t){$(id).textContent=t||''}
var A,B;
function run(){W('w');['r1','s2','r2','r3','r4','r5'].forEach(function(i){$(i).innerHTML=''});
 A=PM($('a').value);B=PM($('b').value);
 if(!A){W('w','A の成分を数（整数・分数 3/4・小数）で入れてください。1行ずつ改行し、数は空白かカンマで区切ります（4行4列まで）。');return}
 var k=PN(z2h($('k').value).replace(/\s/g,''));
 var s='<div class="mrow">'+lab('A＝',A)+(B?lab('B＝',B):'')+'</div>';
 if(B){
  if(same(A,B))s+='<div class="mrow">'+lab('A＋B＝',madd(A,B))+lab('A−B＝',msub(A,B))+'</div>';else s+='<p class="warn">A と B の行数・列数がちがうので、和・差はできません。</p>';
  if(Cn(A)===R(B)){var P=mmul(A,B);s+='<div class="mrow">'+lab('AB＝',P)+'</div><div class="steps">AB の (i, j) 成分＝A の第 i 行と B の第 j 列の成分を順にかけて足す。例：(1, 1) 成分＝'+A[0].map(function(v,t){return fp(v)+'×'+fp(B[t][0])}).join('＋')+'＝'+fr(P[0][0])+'</div>'}
  else s+='<p class="warn">A の列数（'+Cn(A)+'）と B の行数（'+R(B)+'）がちがうので、AB はできません。</p>';
  if(Cn(B)===R(A)){var Q=mmul(B,A);s+='<div class="mrow">'+lab('BA＝',Q)+'</div>';if(sq(A)&&same(A,B)){var P2=mmul(A,B);s+='<p class="note">'+(P2.every(function(r,i){return r.every(function(v,j){return eq(v,Q[i][j])})})?'この A, B では AB＝BA です。':'AB と BA はちがいます（行列のかけ算は順番で変わります）。')+'</p>'}}
 }else if($('b').value.trim())s+='<p class="warn">B の成分が読めませんでした（B は空でもかまいません）。</p>';
 if(k)s+='<div class="mrow">'+lab((k.d!==1n?'('+fr(k)+')':fr(k))+'A＝',msc(k,A))+lab('ᵗA（転置）＝',mT(A))+'</div>';
 $('r1').innerHTML=s;
 // 2 行列式・逆行列
 if(!sq(A)){$('r2').innerHTML='<p class="warn">A が正方行列（行数＝列数）でないので、行列式・逆行列・n乗・固有値はありません。</p>'}
 else{var d=det(A).d,tr=Z;for(var i=0;i<R(A);i++)tr=add(tr,A[i][i]);
  var h='<div class="res">'+card('行列式 det A',fr(d))+card('トレース（対角成分の和）',fr(tr))+'</div>';
  var st=detSteps(A);
  if(iz(d)){h+='<p class="warn">det A＝0 なので、A の逆行列はありません。</p>'}
  else{var v=inv(A);h+='<div class="mrow">'+lab('A⁻¹＝',v.M)+'</div>';
   if(R(A)===2){st+='<br>A⁻¹＝(1/det A)×[d −b ; −c a]＝(1/'+fr(d)+')×'+'['+fr(A[1][1])+'  '+fr(neg(A[0][1]))+' ; '+fr(neg(A[1][0]))+'  '+fr(A[0][0])+']'}
   else{st+='<br>掃き出し法：[A | E] に行の操作をして [E | A⁻¹] にします。<br>操作：'+(v.ops.join('、')||'なし')+lab('[A | E]',v.aug,R(A))+lab('→',v.fin,R(A))}
   st+='<br>確かめ：A×A⁻¹＝E（単位行列）になります。'}
  $('r2').innerHTML=h;$('s2').innerHTML=st}
 run3();run4();run5();
 try{if(window.gtag)gtag('event','gyoretsu_calc',{kind:R(A)+'x'+Cn(A)})}catch(e){}
}
function run3(){$('r3').innerHTML='';W('nw');if(!A)return;if(!sq(A)){$('r3').innerHTML='<p class="note">正方行列のときだけ計算できます。</p>';return}
 var t=z2h($('n').value).trim();if(!/^-?\d{1,2}$/.test(t)||+t<-10||+t>30){W('nw','n は −10〜30 の整数で入れてください。');return}
 var n=+t,P=mpow(A,n);if(!P){W('nw','det A＝0 で逆行列が無いので、マイナス乗はできません。');return}
 var s='<div class="mrow">'+lab('A'+sup(n)+'＝',P)+'</div>';
 if(R(A)===2){var tr=add(A[0][0],A[1][1]),d=det(A).d;s+='<div class="steps">ケーリー・ハミルトンの定理：A²−(a＋d)A＋(ad−bc)E＝O → A²＝'+poly([[tr,'A'],[neg(d),'E']])+(n===2?'':'。これをくり返し使うと、n乗の次数を下げられます。')+'</div>'}
 else s+='<div class="steps">'+(n<0?'A⁻¹ を '+(-n)+' 回かけています。':'A を '+n+' 回かけています（A⁰＝E）。')+'</div>';
 $('r3').innerHTML=s}
function sup(n){var m={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};return String(n).split('').map(function(c){return m[c]}).join('')}
function vstr(v){return '('+v.map(fr).join(', ')+')'}
function evec(lam){var a=A[0][0],b=A[0][1],c=A[1][0],d=A[1][1];var v;
 if(!iz(b))v=[b,sub(lam,a)];else if(!iz(c))v=[sub(lam,d),c];else return null;
 var L=1n;v.forEach(function(x){L=L*x.d/bg(L,x.d)});var w=v.map(function(x){return x.n*(L/x.d)});var G=bg(w[0],w[1])||1n;w=w.map(function(x){return x/G});if(w[0]<0n||(w[0]===0n&&w[1]<0n))w=w.map(function(x){return -x});return '('+w.map(function(x){return fr(F(x))}).join(', ')+')'}
function run4(){$('r4').innerHTML='';if(!A)return;if(!(sq(A)&&R(A)===2)){$('r4').innerHTML='<p class="note">固有値は 2×2 の行列のとき計算します。</p>';return}
 var tr=add(A[0][0],A[1][1]),d=det(A).d,D=sub(mul(tr,tr),mul(F(4n),d)),h=div(tr,F(2n));
 var s='固有方程式：det(A−λE)＝0 → '+poly([[ONE,'λ²'],[neg(tr),'λ'],[d,'']])+'＝0<br>判別式 D＝(a＋d)²−4(ad−bc)＝'+fr(D);
 var out='';
 if(iz(D)){out='λ＝'+fr(h)+'（重解）';var e=evec(h);s+='<br>λ＝'+fr(h)+' の固有ベクトル：'+(e?'k'+e+'（k≠0）':'すべての0でないベクトル（A＝'+fr(h)+'E）')}
 else if(D.n>0n){var q=rt(D),hk={k:div(q.k,F(2n)),r:q.r};
  if(q.r===1n){var l1=add(h,hk.k),l2=sub(h,hk.k);out='λ＝'+fr(l1)+'、'+fr(l2);s+='<br>λ＝('+fr(tr)+' ± √'+fr(D)+')/2＝'+fr(l1)+'、'+fr(l2);
   [l1,l2].forEach(function(l){var e=evec(l);s+='<br>λ＝'+fr(l)+' の固有ベクトル：'+(e?'k'+e+'（k≠0）':'—')})}
  else{out='λ＝'+(iz(h)?'':fr(h)+' ')+'± '+rs(hk);s+='<br>λ＝('+fr(tr)+' ± √'+fr(D)+')/2＝'+out.slice(2)+'（≒'+rd(num(h)+Math.sqrt(num(D))/2)+'、'+rd(num(h)-Math.sqrt(num(D))/2)+'）'}}
 else{var q2=rt(neg(D)),hk2={k:div(q2.k,F(2n)),r:q2.r};var im=rs(hk2);out='λ＝'+(iz(h)?'':fr(h)+' ')+'± '+(im==='1'?'':im)+'i';s+='<br>D＜0 なので固有値は虚数：'+out}
 $('r4').innerHTML='<div class="big"><small>固有値</small><b>'+out+'</b></div><div class="steps">'+s+'</div>'}
function run5(){$('r5').innerHTML='';W('vw');if(!A)return;
 var vs=z2h($('v').value).split(/[\s,;]+/).filter(Boolean);if(vs.length!==R(A)){W('vw','右辺は A の行数と同じ '+R(A)+' 個の数を入れてください。');return}
 var v=[];for(var i=0;i<vs.length;i++){var x=PN(vs[i]);if(!x){W('vw','右辺に数でないものがあります。');return}v.push(x)}
 var n=Cn(A),aug=A.map(function(r,i){return r.concat([v[i]])}),o=rref(aug,n),M=o.M;
 var X=['x','y','z','w'],s='';
 var eqs=A.map(function(r,i){var t='';r.forEach(function(c,j){if(iz(c))return;var ab=F(c.n<0n?-c.n:c.n,c.d);t+=(t?(c.n<0n?' − ':' ＋ '):(c.n<0n?'−':''))+(eq(ab,ONE)?'':fr(ab))+X[j]});return (t||'0')+' ＝ '+fr(v[i])});
 s+='連立方程式：<br>'+eqs.join('<br>')+'<br>拡大係数行列 [A | b] を掃き出します。操作：'+(o.ops.join('、')||'なし')+lab('[A | b]',aug,n)+lab('→',M,n);
 var bad=M.some(function(r){return r.slice(0,n).every(iz)&&!iz(r[n])});
 var out;
 if(bad){out='解なし';s+='<br>0＝（0でない数）の行が出たので、解はありません（rank A ＜ rank [A | b]）。'}
 else if(o.piv.length===n){out=o.piv.map(function(c,i){return X[c]+'＝'+fr(M[i][n])}).join('、');s+='<br>左側が単位行列になったので、ただ1組の解：'+out}
 else{var free=[];for(var j=0;j<n;j++)if(o.piv.indexOf(j)<0)free.push(j);
  var names=['s','t','u','r'],nm={};free.forEach(function(j,i){nm[j]=names[i]});
  var parts=o.piv.map(function(c,i){var t=fr(M[i][n]),z=iz(M[i][n]);free.forEach(function(j){var co=M[i][j];if(iz(co))return;var mc=neg(co),ab=F(mc.n<0n?-mc.n:mc.n,mc.d);t=(z?(mc.n<0n?'−':''):t+(mc.n<0n?' − ':' ＋ '))+(eq(ab,ONE)?'':fr(ab))+nm[j];z=false});return X[c]+'＝'+t});
  free.forEach(function(j){parts.push(X[j]+'＝'+nm[j])});
  out='解は無数（'+free.map(function(j){return nm[j]}).join('・')+' は任意の数）';s+='<br>未知数 '+n+' 個に対して rank が '+o.piv.length+' なので、解は無数にあります：<br>'+parts.join('、')}
 $('r5').innerHTML='<div class="big"><small>解</small><b>'+out+'</b></div><div class="steps">'+s+'</div>'}
var IDS=['a','b','k','n','v'];
function enc(i){var t=z2h($(i).value);if(i==='a'||i==='b')t=t.split(/\n/).map(function(r){return r.trim().split(/[\s,]+/).filter(Boolean).join(',')}).filter(Boolean).join(';');return encodeURIComponent(t)}
function url(){return location.pathname+'?'+IDS.map(function(i){return i+'='+enc(i)}).join('&')}
(function(){var u=new URLSearchParams(location.search);IDS.forEach(function(i){var v=u.get(i);if(v!==null&&v.length<200)$(i).value=(i==='a'||i==='b')?v.split(';').map(function(r){return r.split(',').join(' ')}).join('\n'):v});
 $('go').onclick=run;$('go3').onclick=run3;$('go5').onclick=run5;
 $('ex').onchange=function(){var e=EX[$('ex').value];if(!e)return;$('a').value=e[0];$('b').value=e[1];$('v').value=e[2];run()};
 $('cp').onclick=function(){var t=location.origin+url();try{navigator.clipboard.writeText(t);$('cp').textContent='コピーしました'}catch(e){prompt('URL',t)}};
 $('n').addEventListener('keydown',function(e){if(e.key==='Enter')run3()});
 $('v').addEventListener('keydown',function(e){if(e.key==='Enter')run5()});
 run()})();
var EX={'2':['2 1\n5 3','1 2\n3 4','5 13'],'3':['2 1 1\n1 3 2\n1 0 0','1 0 2\n0 1 0\n3 0 1','4 5 6'],'4':['1 2 0 1\n0 1 3 0\n2 0 1 1\n1 1 1 1','','4 4 4 4'],'n':['1 2 3\n2 4 6\n1 1 1','','6 12 3']};
})();
