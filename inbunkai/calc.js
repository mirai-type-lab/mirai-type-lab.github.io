(function(){
function $(i){return document.getElementById(i)}
function z2h(s){return String(s).replace(/[０-９－ー−＋]/g,function(c){if(c==='－'||c==='ー'||c==='−')return '-';if(c==='＋')return '+';return String.fromCharCode(c.charCodeAt(0)-0xFEE0)})}
function N(s){s=z2h(s).replace(/[\s,]/g,'');if(!/^[+-]?[0-9]+$/.test(s))return null;var n=Number(s);return Math.abs(n)<=1e6?n:null}
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){var t=a%b;a=b;b=t}return a}
function m(n){return n<0?'−'+Math.abs(n):String(n)}
function poly(a,b,c){var s='';function t(k,v,first){if(k===0)return '';var neg=k<0,ak=Math.abs(k),cs=(ak===1&&v)?'':String(ak);var sg=first?(neg?'−':''):(neg?' − ':' ＋ ');return sg+cs+v}
 var p=[[a,'x²'],[b,'x'],[c,'']].filter(function(x){return x[0]!==0});if(!p.length)return '0';
 return p.map(function(x,i){return t(x[0],x[1],i===0)}).join('')}
function lin(p,q){return '('+poly(0,p,q)+')'}
function par(n){return n<0?'('+m(n)+')':String(n)}
function fact(){
 var a=N($('fa').value),b=N($('fb').value),c=N($('fc').value);$('fw').textContent='';$('fs').innerHTML='';
 if(a===null||b===null||c===null){$('fr').textContent='—';$('fq').textContent='';$('fw').textContent='a・b・c に整数（±100万まで）を入れてください。';return}
 if(a===0){$('fr').textContent='—';$('fw').textContent='a が 0 だと2次式ではありません（1次式 '+poly(0,b,c)+'）。';return}
 $('fq').textContent=poly(a,b,c)+' ＝';var st=[];
 var g=gcd(gcd(a,b),c);if(a<0)g=-g;var A=a/g,B=b/g,C=c/g,pre='';
 if(g===-1)pre='−';else if(g!==1)pre=m(g);
 if(g!==1){st.push('① 共通因数 '+m(g)+' をくくり出す：'+poly(a,b,c)+' ＝ '+(g===-1?'−':m(g))+'('+poly(A,B,C)+')')}else st.push('① 共通因数：なし（1）');
 var res=null,how='';
 if(C===0){res=B===0?pre+'x²':pre+'x'+lin(A,B);how=B===0?'② x² の項だけなので、これ以上分けられない':'② 数の項が0なので x をくくり出す';}
 else{
  var ps=[],i;for(i=1;i*i<=A;i++)if(A%i===0){ps.push(i);if(i*i!==A)ps.push(A/i)}
  var qs=[],ac=Math.abs(C);for(i=1;i*i<=ac;i++)if(ac%i===0){qs.push(i,-i);if(i*i!==ac)qs.push(ac/i,-ac/i)}
  ps.sort(function(x,y){return y-x});
  outer:for(var pi=0;pi<ps.length;pi++){var p=ps[pi],r=A/p;for(var qi=0;qi<qs.length;qi++){var q=qs[qi],s=C/q;if(p*s+q*r===B){res=[p,q,r,s];break outer}}}
  if(res){var p=res[0],q=res[1],r=res[2],s=res[3];
   if(A===1){how='② かけて '+m(C)+'、たして '+m(B)+' になる2つの数は '+m(q)+' と '+m(s)+'（'+par(q)+'×'+par(s)+'＝'+m(C)+'、'+par(q)+'＋'+par(s)+'＝'+m(B)+'）';}
   else how='② たすきがけ：'+A+' ＝ '+p+'×'+r+'、'+m(C)+' ＝ '+par(q)+'×'+par(s)+' として、'+p+'×'+par(s)+' ＋ '+par(q)+'×'+r+' ＝ '+m(p*s)+' ＋ '+par(q*r)+' ＝ '+m(B)+'（x の係数と一致）';
   var f1=lin(p,q),f2=lin(r,s),name='';
   if(p===r&&q===s){res=pre+f1+'²';name=q>0?'和の平方 (x＋a)²':'差の平方 (x−a)²'}
   else if(p===r&&q===-s){res=pre+(q>0?f1+f2:f2+f1);name='和と差 (x＋a)(x−a)'}
   else{res=pre+f1+f2;if(A===1)name='和と積 (x＋a)(x＋b)'}
   if(name)how+='。'+(A===1||p===r?'公式：'+name:'');
  }else{
   var D=B*B-4*A*C;how='② 整数の組を全部調べたが見つからない。判別式 b²−4ac ＝ '+par(B)+'² − 4×'+par(A)+'×'+par(C)+' ＝ '+m(D)+(D<0?'（負の数）':'（平方数でない）');
   $('fr').textContent='整数の範囲では因数分解できません';$('fs').innerHTML=st.concat([how,'→ x の値は「方程式（解の公式）」のページで求められます。']).join('<br>');ga();return}
 }
 st.push(how);
 // 確かめ
 $('fr').textContent=res;st.push('③ 確かめ：展開すると '+poly(a,b,c)+' にもどる');$('fs').innerHTML=st.join('<br>');ga();
}
function exp(){
 var a=N($('ea').value),b=N($('eb').value),c=N($('ec').value),d=N($('ed').value);$('ew').textContent='';$('es').innerHTML='';
 if([a,b,c,d].some(function(v){return v===null})){$('er').textContent='—';$('eq').textContent='';$('ew').textContent='4つとも整数（±100万まで）を入れてください。';return}
 var L1=lin(a,b),L2=lin(c,d);var same=(a===c&&b===d);
 $('eq').textContent=(same?L1+'²':L1+L2)+' ＝';
 var X=a*c,Y=a*d+b*c,Z=b*d,st=[];
 st.push('分配法則：'+par(a)+'x×'+par(c)+'x ＋ '+par(a)+'x×'+par(d)+' ＋ '+par(b)+'×'+par(c)+'x ＋ '+par(b)+'×'+par(d));
 st.push('＝ '+m(X)+'x² ＋ ('+m(a*d)+' ＋ '+par(b*c)+')x ＋ '+par(Z));
 var name='';if(a===1&&c===1){if(same)name=b>0?'和の平方':(b<0?'差の平方':'');else if(b===-d)name='和と差';else name='和と積'}
 if(name)st.push('公式：'+name);
 $('er').textContent=poly(X,Y,Z);$('es').innerHTML=st.join('<br>');ga();
}
var sent=0;function ga(){if(sent)return;sent=1;try{gtag('event','inbunkai_calc')}catch(e){}}
$('fgo').onclick=fact;$('ego').onclick=exp;
['fa','fb','fc'].forEach(function(i){$(i).addEventListener('keydown',function(e){if(e.key==='Enter')fact()})});
['ea','eb','ec','ed'].forEach(function(i){$(i).addEventListener('keydown',function(e){if(e.key==='Enter')exp()})});
try{var u=new URLSearchParams(location.search);['a','b','c'].forEach(function(k){if(u.get(k)!==null)$('f'+k).value=u.get(k)});['ea','eb','ec','ed'].forEach(function(k){if(u.get(k)!==null)$(k).value=u.get(k)})}catch(e){}
sent=1;fact();exp();sent=0;
})();
