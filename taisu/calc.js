(function(){
function $(i){return document.getElementById(i)}
function z2h(s){return String(s).replace(/[０-９－ー−＋／．]/g,function(c){if(c==='－'||c==='ー'||c==='−')return '-';if(c==='＋')return '+';if(c==='／')return '/';if(c==='．')return '.';return String.fromCharCode(c.charCodeAt(0)-0xFEE0)})}
function bg(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){var t=a%b;a=b;b=t}return a}
// 有理数 {n:BigInt,d:BigInt}（d>0）
function F(n,d){if(d<0n){n=-n;d=-d}var g=bg(n,d)||1n;return {n:n/g,d:d/g}}
function P(s){s=z2h(s).replace(/[\s,]/g,'');var m;
 if(/^[+-]?\d{1,9}$/.test(s))return F(BigInt(s),1n);
 if((m=s.match(/^([+-]?\d{1,9})\/(\d{1,9})$/))){if(m[2]==='0'||/^0+$/.test(m[2]))return null;return F(BigInt(m[1]),BigInt(m[2]))}
 if((m=s.match(/^([+-]?)(\d{0,9})\.(\d{1,8})$/))){var d=10n**BigInt(m[3].length);var v=BigInt((m[2]||'0')+m[3]);return F(m[1]==='-'?-v:v,d)}
 return null}
function fr(x){var s=(x.n<0n?'−':'')+(x.n<0n?-x.n:x.n).toString();return x.d===1n?s:s+'/'+x.d}
function fp(x){return (x.d===1n&&x.n>=0n)?fr(x):'('+fr(x)+')'}
function num(x){return Number(x.n)/Number(x.d)}
function lg(x){return Math.log10(Number(x.n))-Math.log10(Number(x.d))}// x>0
function rd(v,k){if(k===undefined)k=4;if(Math.abs(v)<1e-12)v=0;var p=Math.pow(10,k);var r=Math.round(v*p)/p;if(Math.abs(v)>=1e15||(Math.abs(v)<1e-4&&v!==0))return v.toExponential(4).replace('e',' × 10^').replace('+','').replace('-','−');return r.toString().replace('-','−')}
function pw(x,p){// x^p（p は整数 BigInt）
 if(p<0n){x={n:x.d,d:x.n};p=-p;if(x.d<0n){x.n=-x.n;x.d=-x.d}}return F(x.n**p,x.d**p)}
function iroot(v,q){// v>=0 の q乗根が整数ならそれを返す
 if(v<0n)return null;if(v<2n)return v;var lo=0n,hi=1n;while(hi**q<=v)hi*=2n;while(lo<hi){var m=(lo+hi+1n)/2n;if(m**q<=v)lo=m;else hi=m-1n}return lo**q===v?lo:null}
function sup(s){var t={'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','−':'⁻','-':'⁻','/':'ᐟ'};return String(s).split('').map(function(c){return t[c]||c}).join('')}
function rootS(q){return q===2n?'√':q===3n?'∛':q===4n?'∜':sup(q.toString())+'√'}
// 1. log_a b
function one(){var a=P($('la').value),b=P($('lb').value),w=$('lw');w.textContent='';$('lr').innerHTML='';$('ls').innerHTML='';$('lbig').innerHTML='';
 if(!a||!b){w.textContent='a・b は整数・分数（例 1/8）・小数で入れてください。';return}
 if(a.n<=0n||(a.n===a.d)){w.textContent='底 a は正で 1 ではない数です。';return}
 if(b.n<=0n){w.textContent='真数 b は正の数です（0 や負の数の log はありません）。';return}
 var la=lg(a),lb=lg(b),x=lb/la,st=[],ex=null;
 for(var q=1;q<=12&&!ex;q++){var p=Math.round(x*q);if(Math.abs(x*q-p)<1e-9&&Math.abs(p)<=200){// b^q == a^p ?
   var L=pw(b,BigInt(q)),R=pw(a,BigInt(p));if(L.n===R.n&&L.d===R.d)ex=F(BigInt(p),BigInt(q))}}
 var ans=ex?fr(ex):'≒ '+rd(x,6);
 $('lbig').innerHTML='<small>log<sub>'+fr(a)+'</sub> '+fr(b)+'</small><b>'+(ex?'＝ ':'')+ans+'</b>';
 if(ex){var e=fr(ex);st.push(fr(a)+' を x 乗すると '+fr(b)+' になる x をさがす');
  if(ex.d===1n)st.push(fp(a)+sup(e)+' ＝ '+fr(b)+'（'+fr(a)+' を '+e+' 乗）');
  else{st.push(fp(a)+'^('+e+') ＝ ('+rootS(ex.d)+fp(a)+')'+sup((ex.n<0n?'−':'')+(ex.n<0n?-ex.n:ex.n).toString())+' ＝ '+fr(b));}
  st.push('よって log<sub>'+fr(a)+'</sub> '+fr(b)+' ＝ '+e)}
 else{st.push('きれいな分数にならないので、底の変換公式で近似値を出す');}
 st.push('底の変換：log<sub>'+fr(a)+'</sub> '+fp(b)+' ＝ log₁₀ '+fp(b)+' ÷ log₁₀ '+fp(a)+' ＝ '+rd(lb,6)+' ÷ '+rd(la,6)+' ≒ '+rd(x,6));
 $('ls').innerHTML=st.join('<br>');
 $('lr').innerHTML=[['log₁₀ '+fp(b)+'（常用対数）',rd(lb,6)],['ln '+fp(b)+'（自然対数）',rd(lb*Math.LN10,6)],['log₂ '+fp(b),rd(lb/Math.log10(2),6)],['たしかめ '+fp(a)+'^'+rd(x,4),rd(Math.pow(num(a),x),6)]].map(function(r){return '<div>'+r[0]+'<b>'+r[1]+'</b></div>'}).join('')}
// 2. a^x
function two(){var a=P($('xa').value),e=P($('xe').value),w=$('xw');w.textContent='';$('xs').innerHTML='';$('xbig').innerHTML='';
 if(!a||!e){w.textContent='a・指数は整数・分数（例 −3/2）・小数で入れてください。';return}
 if(e.d>1000n){w.textContent='分数の指数は分母 1000 までにしてください（小数は分数に直して計算します）。';return}
 var st=[],ab=Number(e.n<0n?-e.n:e.n)*Math.abs(lg(a.n<0n?{n:-a.n,d:a.d}:a)||0);
 if(a.n===0n){if(e.n<=0n){w.textContent='0 の 0 乗・マイナス乗は決まりません。';return}$('xbig').innerHTML='<b>0</b>';$('xs').innerHTML='0 を正の数乗すると 0';return}
 if(a.n<0n&&e.d!==1n){w.textContent='a が負の数のときは、指数を整数にしてください。';return}
 if(e.n===0n){$('xbig').innerHTML='<small>'+fp(a)+'⁰</small><b>＝ 1</b>';$('xs').innerHTML='0 でない数の 0 乗は 1';return}
 var A=fp(a),E=fr(e);var neg=e.n<0n,m=neg?-e.n:e.n,q=e.d;
 if(neg)st.push(A+'^('+E+') ＝ 1 ÷ '+A+'^('+fr(F(m,q))+')（マイナス乗は逆数）');
 if(q!==1n)st.push(A+'^('+fr(F(m,q))+') ＝ '+(m===1n?rootS(q)+A:'('+rootS(q)+A+')'+sup(m.toString())+' ＝ '+rootS(q)+'('+A+sup(m.toString())+')'));
 var rn=a.n<0n?null:iroot(a.n,q),rdn=iroot(a.d,q),val=Math.pow(num(a),num(e)),exact=null;
 if(a.n<0n&&q===1n)rn=a.n;
 if(rn!==null&&rdn!==null&&ab<=3000){if(q!==1n)st.push(rootS(q)+A+' ＝ '+fr(F(rn,rdn)));exact=pw(F(rn,rdn),neg?-m:m)}
 var big;if(exact){var s=fr(exact);big=s.length>60?'（'+s.length+'文字の数）':s;st.push('答え ＝ '+(s.length>200?s.slice(0,200)+'…':s))}
 else if(q!==1n)st.push(rootS(q)+A+' がきれいな数にならないので近似値');
 if(ab>300)st.push('とても大きい（小さい）数なので、小数は 10 の何乗の形で表示');
 var approx=ab>300?(function(){var L=num(e)*lg(a.n<0n?{n:-a.n,d:a.d}:a),k=Math.floor(L);return (a.n<0n&&m%2n===1n?'−':'')+rd(Math.pow(10,L-k),4)+' × 10^'+String(k).replace('-','−')})():rd(val,6);
 $('xbig').innerHTML='<small>'+A+(e.d===1n?sup(E):'^('+E+')')+'</small><b>'+(exact&&big.indexOf('文字')<0?'＝ '+big:'≒ '+approx)+'</b>'+(exact&&big.indexOf('/')>=0?'<small>≒ '+approx+'</small>':'');
 $('xs').innerHTML=st.join('<br>')}
// 3. 桁数・小数第何位
var T={2:'0.3010',3:'0.4771',5:'0.6990',7:'0.8451'};
function three(){var a=P($('da').value),n=parseInt(z2h($('dn').value),10),w=$('dw');w.textContent='';$('dr').innerHTML='';$('ds').innerHTML='';$('dbig').innerHTML='';
 if(!a||a.n<=0n){w.textContent='a は正の数（整数・分数・小数）で入れてください。';return}
 if(!(n>=1&&n<=10000)){w.textContent='n は 1〜10000 の整数にしてください。';return}
 if(a.n===a.d){$('dbig').innerHTML='<b>1</b>';$('ds').innerHTML='1 は何乗しても 1（1桁）';return}
 var size=n*Math.max(Math.log10(Number(a.n)),Math.log10(Number(a.d)));if(size>60000){w.textContent='数が大きすぎます。n を小さくしてください。';return}
 var N=n.toString(),la=lg(a),L=n*la,st=[];
 var la4=Math.round(la*10000)/10000,L4=Math.round(n*la4*10000)/10000,AA=fp(a);
 st.push('log₁₀ '+AA+(a.d===1n&&T[Number(a.n)]?' ＝ '+T[Number(a.n)]+'（教科書の値）':' ≒ '+la4.toFixed(4).replace('-','−')));
 st.push('log₁₀ '+AA+sup(N)+' ＝ '+N+' × log₁₀ '+AA+' ≒ '+N+' × ('+la4.toFixed(4).replace('-','−')+') ＝ '+L4.toFixed(4).replace('-','−'));
 var P1=a.n**BigInt(n),Q1=a.d**BigInt(n),res=[];
 if(P1>=Q1){var ip=(P1/Q1).toString(),dg=ip.length,k=dg-1;
  st.push('10'+sup(String(k))+' ≦ '+AA+sup(N)+' ＜ 10'+sup(String(k+1))+' なので、整数部分は '+dg+' 桁');
  if(Math.floor(L4)!==k)st.push('※ 小数第4位の値だと境目に近くずれるため、正確な計算で決めました');
  $('dbig').innerHTML='<small>'+AA+sup(N)+(a.d===1n?' の桁数':' の整数部分の桁数')+'</small><b>'+dg+' 桁</b>';
  res=[['最高位の数字',ip[0]],['一の位の数字',a.d===1n?ip[dg-1]:'—'],['log₁₀（正確）',rd(L,6)],['値',dg<=16&&a.d===1n?Number(ip).toLocaleString():(L<15?rd(Math.pow(num(a),n),4):ip[0]+'.'+ip.slice(1,5)+' × 10'+sup(String(k)))]];
  var f=L4-Math.floor(L4);st.push('最高位：小数部分 '+f.toFixed(4)+' を見ると 10^'+f.toFixed(4)+' ≒ '+rd(Math.pow(10,f),3)+(String(Math.floor(Math.pow(10,f)))===ip[0]?' なので、最高位の数字は '+ip[0]:'（小数第4位の値だと境目に近いので、正確な計算で）最高位の数字は '+ip[0]))}
 else{// 小数第何位
  var k2=Math.max(0,Math.floor(-L)-1);while(P1*(10n**BigInt(k2+1))<Q1)k2++;var pos=k2+1,dig=((P1*(10n**BigInt(pos)))/Q1).toString()[0];
  st.push('10'+sup('−'+pos)+' ≦ '+AA+sup(N)+' ＜ 10'+sup(pos===1?'0':'−'+(pos-1))+' なので、小数第 '+pos+' 位に初めて 0 でない数字が出る');
  if(-Math.floor(L4)!==pos)st.push('※ 小数第4位の値だと境目に近くずれるため、正確な計算で決めました');
  $('dbig').innerHTML='<small>'+AA+sup(N)+'</small><b>小数第 '+pos+' 位</b><small>に初めて 0 でない数字</small>';
  res=[['その数字',dig],['log₁₀（正確）',rd(L,6)]];st.push('その数字は '+dig)}
 $('dr').innerHTML=res.map(function(r){return '<div>'+r[0]+'<b>'+r[1]+'</b></div>'}).join('');
 $('ds').innerHTML=st.join('<br>')}
function table(){var h='<table class="h"><tr><th>x</th><th class="r">log₁₀ x</th><th class="r">ln x</th><th class="r">log₂ x</th></tr>';
 [2,3,4,5,6,7,8,9,10,100,1000].forEach(function(x){h+='<tr><td>'+x+'</td><td class="r">'+Math.log10(x).toFixed(4)+'</td><td class="r">'+Math.log(x).toFixed(4)+'</td><td class="r">'+(Math.abs(Math.log2(x)-Math.round(Math.log2(x)))<1e-12?Math.round(Math.log2(x)):Math.log2(x).toFixed(4))+'</td></tr>'});
 $('tb').innerHTML=h+'</table>'}
function q(){var u=new URLSearchParams(location.search);[['a','la'],['b','lb'],['xa','xa'],['xe','xe'],['da','da'],['n','dn']].forEach(function(p){var v=u.get(p[0]);if(v&&v.length<30)$(p[1]).value=v})}
function ev(name){try{if(window.gtag)gtag('event','taisu_calc',{kind:name})}catch(e){}}
$('lgo').onclick=function(){one();ev('log')};$('xgo').onclick=function(){two();ev('pow')};$('dgo').onclick=function(){three();ev('digits')};
[['la',one],['lb',one],['xa',two],['xe',two],['da',three],['dn',three]].forEach(function(p){$(p[0]).addEventListener('keydown',function(e){if(e.key==='Enter')p[1]()})});
q();table();one();two();three();
})();
