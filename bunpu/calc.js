(function(){
function $(i){return document.getElementById(i)}
function ga(k){try{gtag('event','bunpu_calc',{kind:k})}catch(e){}}
function z(s){return String(s).replace(/[０-９]/g,function(c){return String.fromCharCode(c.charCodeAt(0)-65248)}).replace(/[－ー−‐]/g,'-').replace(/／/g,'/').replace(/．/g,'.').replace(/[％]/g,'%').replace(/\s/g,'')}
function num(s){s=z(s);if(s==='')return null;var m;if((m=s.match(/^(-?\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/))){var d=+m[2];if(d===0)return NaN;return +m[1]/d}if((m=s.match(/^(-?\d+(?:\.\d+)?)%$/)))return +m[1]/100;if(/^-?\d+(\.\d+)?$/.test(s))return +s;return NaN}
function f(x,d){if(d===undefined)d=4;if(!isFinite(x))return x>0?'∞':'−∞';var t=x.toFixed(d);if(/^-0\.?0*$/.test(t))t=t.slice(1);return t.replace(/^-/,'−')}
function g(x){if(Math.abs(x-Math.round(x))<1e-9)return String(Math.round(x)).replace(/^-/,'−');var t=(+x.toPrecision(10)).toString();if(t.indexOf('e')>=0)return f(x,6);if(t.split('.')[1]&&t.split('.')[1].length>4)return f(x,4);return t.replace(/^-/,'−')}
function pc(x){return f(x*100,2)+'％'}
/* standard normal */
function erfc(x){var t=1/(1+0.5*Math.abs(x));var y=t*Math.exp(-x*x-1.26551223+t*(1.00002368+t*(0.37409196+t*(0.09678418+t*(-0.18628806+t*(0.27886807+t*(-1.13520398+t*(1.48851587+t*(-0.82215223+t*0.17087277)))))))));return x>=0?y:2-y}
function Phi0(x){if(x===Infinity)return 1;if(x===-Infinity)return 0;
 /* series for |x|<5 (accurate), else erfc */
 if(Math.abs(x)<5){var s=x,t=x,k=0;while(Math.abs(t)>1e-17*Math.abs(s)&&k<500){k++;t*=x*x/(2*k+1);s+=t}return 0.5+s*Math.exp(-x*x/2)/Math.sqrt(2*Math.PI)}
 return 0.5*erfc(-x/Math.SQRT2)}
function u(x){return Phi0(x)-0.5}
function zinv(p){/* Acklam + Newton */var a=[-39.69683028665376,220.9460984245205,-275.9285104469687,138.357751867269,-30.66479806614716,2.506628277459239],b=[-54.47609879822406,161.5858368580409,-155.6989798598866,66.80131188771972,-13.28068155288572],c=[-0.007784894002430293,-0.3223964580411365,-2.400758277161838,-2.549732539343734,4.374664141464968,2.938163982698783],d=[0.007784695709041462,0.3224671290700398,2.445134137142996,3.754408661907416];var q,r,x;if(p<0.02425){q=Math.sqrt(-2*Math.log(p));x=(((((c[0]*q+c[1])*q+c[2])*q+c[3])*q+c[4])*q+c[5])/((((d[0]*q+d[1])*q+d[2])*q+d[3])*q+1)}else if(p<=1-0.02425){q=p-0.5;r=q*q;x=(((((a[0]*r+a[1])*r+a[2])*r+a[3])*r+a[4])*r+a[5])*q/(((((b[0]*r+b[1])*r+b[2])*r+b[3])*r+b[4])*r+1)}else{q=Math.sqrt(-2*Math.log(1-p));x=-(((((c[0]*q+c[1])*q+c[2])*q+c[3])*q+c[4])*q+c[5])/((((d[0]*q+d[1])*q+d[2])*q+d[3])*q+1)}for(var i=0;i<3;i++){var e=Phi0(x)-p;x-=e*Math.sqrt(2*Math.PI)*Math.exp(x*x/2)}return x}
function r2(x){return Math.round(x*100+(x>=0?1e-9:-1e-9))/100}
function u4(x){return Math.round(u(Math.abs(x))*1e4)/1e4}
function lg(x){/* Lanczos log-gamma */var c=[676.5203681218851,-1259.1392167224028,771.32342877765313,-176.61502916214059,12.507343278686905,-0.13857109526572012,9.9843695780195716e-6,1.5056327351493116e-7];if(x<0.5)return Math.log(Math.PI/Math.abs(Math.sin(Math.PI*x)))-lg(1-x);x-=1;var a=0.99999999999980993,t=x+7.5;for(var i=0;i<8;i++)a+=c[i]/(x+i+1);return 0.5*Math.log(2*Math.PI)+(x+0.5)*Math.log(t)-t+Math.log(a)}
function bpmf(n,k,p){if(p===0)return k===0?1:0;if(p===1)return k===n?1:0;return Math.exp(lg(n+1)-lg(k+1)-lg(n-k+1)+k*Math.log(p)+(n-k)*Math.log(1-p))}
function row(a){return '<div>'+a[0]+'<b>'+a[1]+'</b></div>'}
function res(arr){return '<div class="res">'+arr.map(row).join('')+'</div>'}
function big(l,v){return '<div class="big"><small>'+l+'</small><b>'+v+'</b></div>'}
function st(a){return '<div class="steps">'+a.join('<br>')+'</div>'}
/* z-interval phrase with table values */
function zprob(z1,z2){/* P(z1<=Z<=z2) via table, returns {s:steps, v:value} */
 var A=isFinite(z1)?r2(z1):-Infinity,B=isFinite(z2)?r2(z2):Infinity,v,s;
 function U(t){return 'u('+f(Math.abs(t),2)+')'}
 function Uv(t){return f(u4(t),4)}
 if(!isFinite(A)&&!isFinite(B)){return{s:'全体なので 1',v:1}}
 if(!isFinite(A)){if(B>=0){v=0.5+u4(B);s='P(Z≦'+f(B,2)+')＝0.5＋'+U(B)+'＝0.5＋'+Uv(B)}else{v=0.5-u4(B);s='P(Z≦'+f(B,2)+')＝0.5−'+U(B)+'＝0.5−'+Uv(B)}}
 else if(!isFinite(B)){if(A<=0){v=0.5+u4(A);s='P(Z≧'+f(A,2)+')＝0.5＋'+U(A)+'＝0.5＋'+Uv(A)}else{v=0.5-u4(A);s='P(Z≧'+f(A,2)+')＝0.5−'+U(A)+'＝0.5−'+Uv(A)}}
 else if(A<=0&&B>=0){v=u4(A)+u4(B);s='P('+f(A,2)+'≦Z≦'+f(B,2)+')＝'+U(A)+'＋'+U(B)+'＝'+Uv(A)+'＋'+Uv(B)}
 else if(A>0){v=u4(B)-u4(A);s='P('+f(A,2)+'≦Z≦'+f(B,2)+')＝'+U(B)+'−'+U(A)+'＝'+Uv(B)+'−'+Uv(A)}
 else{v=u4(A)-u4(B);s='P('+f(A,2)+'≦Z≦'+f(B,2)+')＝'+U(A)+'−'+U(B)+'＝'+Uv(A)+'−'+Uv(B)}
 v=Math.round(v*1e4)/1e4;return{s:s+'＝'+f(v,4),v:v}}
function go1(){var w=$('w1'),o=$('r1');w.textContent='';o.innerHTML='';
 var n=num($('bn').value),p=num($('bp').value),a=num($('ba').value),b=num($('bb').value);
 if(n===null||isNaN(n)||n<1||n!==Math.floor(n)||n>100000){w.textContent='n は 1〜100000 の整数で入れてください。';return}
 if(p===null||isNaN(p)||p<0||p>1){w.textContent='p は 0 から 1 の間（1/6・0.3・30% など）で入れてください。';return}
 if(a===null)a=0;if(b===null)b=n;if(isNaN(a)||isNaN(b)||a!==Math.floor(a)||b!==Math.floor(b)){w.textContent='a・b は整数で入れてください。';return}
 a=Math.max(0,a);b=Math.min(n,b);ga('binom');
 var E=n*p,V=n*p*(1-p),S=Math.sqrt(V),P=0,k;
 if(a<=b){for(k=a;k<=b;k++)P+=bpmf(n,k,p)}
 var ps=$('bp').value.trim()||g(p);
 var h=res([['期待値 E(X)',g(E)],['分散 V(X)',g(V)],['標準偏差 σ(X)',(Math.abs(S-Math.round(S))<1e-9?g(S):'√'+g(V)+' ≈ '+f(S,4))],['P('+a+'≦X≦'+b+')',a<=b?f(P,4):'0']]);
 var s=['E(X)＝np＝'+n+'×'+ps+'＝'+g(E),'V(X)＝np(1−p)＝'+n+'×'+ps+'×(1−'+ps+')＝'+g(V),'σ(X)＝√V(X)＝√'+g(V)+(Math.abs(S-Math.round(S))<1e-9?'＝'+g(S):' ≈ '+f(S,4)),'P(X＝k)＝ₙCₖ pᵏ(1−p)ⁿ⁻ᵏ を k＝'+a+'〜'+b+' でたすと '+(a<=b?f(P,6):'0')];
 h+=st(s);
 if(S>0&&a<=b){var z1=a>0?(a-E)/S:-Infinity,z2=b<n?(b-E)/S:Infinity,zp=zprob(z1,z2);
  var z1c=a>0?(a-0.5-E)/S:-Infinity,z2c=b<n?(b+0.5-E)/S:Infinity,pcc=Phi0(z2c)-Phi0(z1c);
  h+='<h2 style="font-size:14px;margin:12px 0 4px">正規分布で近似すると（N('+g(E)+', '+g(V)+')）</h2>';
  h+=st(['Z＝(X−'+g(E)+')/'+(Math.abs(S-Math.round(S))<1e-9?g(S):f(S,4))+' とおくと、'+(a>0?'X＝'+a+' → Z＝'+f(z1,4):'')+(a>0&&b<n?'、':'')+(b<n?'X＝'+b+' → Z＝'+f(z2,4):''),zp.s+'（正規分布表）','半整数補正（'+(a>0?g(a-0.5)+'≦X':'X')+(b<n?'≦'+g(b+0.5):'')+' で計算）をすると ≈ '+f(pcc,4),'正確な二項分布の値は '+f(P,4)+(n*p<5||n*(1-p)<5?'（np または n(1−p) が5未満なので、近似はずれやすい）':'')]);
 }
 if(n<=30){var t='<div class="scroll"><table class="h"><tr><th>k</th><th class="r">P(X＝k)</th><th class="r">P(X≦k)</th></tr>',c=0;for(k=0;k<=n;k++){var q=bpmf(n,k,p);c+=q;t+='<tr><td>'+k+'</td><td class="r">'+f(q,4)+'</td><td class="r">'+f(Math.min(c,1),4)+'</td></tr>'}o.innerHTML=h+t+'</table></div>';return}
 o.innerHTML=h}
function go2(){var w=$('w2'),o=$('r2');w.textContent='';o.innerHTML='';
 var m=num($('nm').value),s=num($('ns').value),a=num($('na').value),b=num($('nb').value),t=num($('nt').value);
 if(m===null||isNaN(m)){w.textContent='平均 m を数で入れてください。';return}
 if(s===null||isNaN(s)||s<=0){w.textContent='標準偏差 σ は正の数で入れてください。';return}
 if(isNaN(a)||isNaN(b)){w.textContent='a・b は数で入れてください（空欄も可）。';return}
 if(a!==null&&b!==null&&a>b){w.textContent='a は b 以下にしてください。';return}
 ga('normal');var h='';
 var z1=a===null?-Infinity:(a-m)/s,z2=b===null?Infinity:(b-m)/s;
 var zp=zprob(z1,z2),ex=Phi0(z2)-Phi0(z1);
 var lab='P('+(a===null?'':g(a)+'≦')+'X'+(b===null?'':'≦'+g(b))+')';if(a===null&&b===null)lab='P(全体)';
 h+=big(lab+'（正規分布表）',f(zp.v,4))+res([['より正確な値',f(ex,4)],['％で',pc(ex)]]);
 var ss=['Z＝(X−'+g(m)+')/'+g(s)+' とおくと Z は N(0, 1) に従う'];
 if(a!==null)ss.push('X＝'+g(a)+' のとき Z＝('+g(a)+'−'+g(m)+')/'+g(s)+'＝'+f(z1,4)+(Math.abs(z1-r2(z1))>1e-9?' → 表では '+f(r2(z1),2):''));
 if(b!==null)ss.push('X＝'+g(b)+' のとき Z＝('+g(b)+'−'+g(m)+')/'+g(s)+'＝'+f(z2,4)+(Math.abs(z2-r2(z2))>1e-9?' → 表では '+f(r2(z2),2):''));
 ss.push(zp.s);h+=st(ss);
 if(t!==null){if(isNaN(t)||t<=0||t>=100){h+='<div class="warn">上位何％は 0 より大きく 100 より小さい数で入れてください。</div>'}else{var q=t/100,zz=zinv(1-q),x=m+zz*s;
  h+='<h2 style="font-size:14px;margin:12px 0 4px">上位 '+g(t)+'％ の境目</h2>'+res([['Z の値',f(zz,4)],['X の値',f(x,2)]])+st(['P(Z≧z)＝'+g(q)+' となる z は、u(z)＝0.5−'+g(q)+'＝'+g(0.5-q)+(q>0.5?'（負の側）':'')+' より z ≈ '+f(zz,4),'X＝m＋zσ＝'+g(m)+'＋('+f(zz,4)+')×'+g(s)+' ≈ '+f(x,2),'つまり X が約 '+f(x,2)+' 以上なら上位 '+g(t)+'％']);}}
 o.innerHTML=h}
function sync(){var p=$('ek').value==='p';$('el1').innerHTML=p?'該当した数 X<small>または標本比率 p̂（0.55 や 55%）</small>':'標本平均 x̄';$('el2').innerHTML=p?'（母比率では使わない）':'母標準偏差 σ<small>わからなければ標本の標準偏差</small>';$('es').disabled=p;
 var q=$('tk').value==='m';$('tl1').innerHTML=q?'標本平均 x̄':'起こった回数 X<small>または標本比率（0.55 や 55%）</small>';$('tl2').innerHTML=q?'帰無仮説の母平均 m₀':'帰無仮説の母比率 p₀';$('tl3').innerHTML=q?'母標準偏差 σ<small>わからなければ標本の標準偏差</small>':'（母比率では使わない）';$('ts').disabled=!q}
function phat(xs,n){var s=z(xs),x=num(xs);if(x===null||isNaN(x))return NaN;if(/%$|\//.test(s)||(x<1&&x>0&&s.indexOf('.')>=0))return x;return x/n}
function go3(){var w=$('w3'),o=$('r3');w.textContent='';o.innerHTML='';
 var k=$('ek').value,n=num($('en').value),c=+$('ec').value,zc=c===95?1.96:2.58,ze=zinv(1-(1-c/100)/2);
 if(n===null||isNaN(n)||n<1||n!==Math.floor(n)){w.textContent='n は 1 以上の整数で入れてください。';return}
 ga('est_'+k);var h,lo,hi,se,ss;
 if(k==='m'){var x=num($('ex').value),s=num($('es').value);if(x===null||isNaN(x)){w.textContent='標本平均を数で入れてください。';return}if(s===null||isNaN(s)||s<=0){w.textContent='標準偏差は正の数で入れてください。';return}
  se=s/Math.sqrt(n);lo=x-zc*se;hi=x+zc*se;
  ss=['σ/√n＝'+g(s)+'/√'+n+(Math.abs(Math.sqrt(n)-Math.round(Math.sqrt(n)))<1e-9?'＝'+g(s)+'/'+Math.round(Math.sqrt(n)):'')+' ≈ '+f(se,4),zc+'×σ/√n ≈ '+f(zc*se,4),g(x)+'−'+f(zc*se,4)+' ≦ m ≦ '+g(x)+'＋'+f(zc*se,4)];
  h=big('母平均 m の '+c+'％信頼区間',f(lo,2)+' ≦ m ≦ '+f(hi,2))+st(['x̄ − '+zc+'·σ/√n ≦ m ≦ x̄ ＋ '+zc+'·σ/√n'].concat(ss))+'<p class="note">'+zc+' のかわりに、より正確な '+f(ze,5)+' を使うと '+f(x-ze*se,2)+' ≦ m ≦ '+f(x+ze*se,2)+'。n が小さく σ がわからないときは t 分布を使うのが正確です（高校数学の範囲外）。</p>';
 }else{var p=phat($('ex').value,n);if(isNaN(p)||p<0||p>1){w.textContent='該当した数（n 以下）か、標本比率（0〜1 または %）を入れてください。';return}
  se=Math.sqrt(p*(1-p)/n);lo=p-zc*se;hi=p+zc*se;
  h=big('母比率 p の '+c+'％信頼区間',f(Math.max(0,lo),4)+' ≦ p ≦ '+f(Math.min(1,hi),4))+res([['％で',pc(Math.max(0,lo))+'〜'+pc(Math.min(1,hi))],['標本比率 p̂',f(p,4)]])+st(['p̂ − '+zc+'√(p̂(1−p̂)/n) ≦ p ≦ p̂ ＋ '+zc+'√(p̂(1−p̂)/n)','√('+f(p,4)+'×'+f(1-p,4)+'/'+n+') ≈ '+f(se,4),zc+'×'+f(se,4)+' ≈ '+f(zc*se,4),f(p,4)+' ± '+f(zc*se,4)]);
  if(n*p<5||n*(1-p)<5)h+='<div class="warn">n が小さく正規分布の近似がずれやすい条件です。</div>';
 }
 o.innerHTML=h}
function go4(){var w=$('w4'),o=$('r4');w.textContent='';o.innerHTML='';
 var k=$('tk').value,n=num($('tn').value),hy=$('th').value,al=+$('ta').value,Z,ss,H0,H1;
 if(n===null||isNaN(n)||n<1||n!==Math.floor(n)){w.textContent='n は 1 以上の整数で入れてください。';return}
 var c2=al===5?1.96:2.58,c1=al===5?1.645:2.33;
 if(k==='p'){var p0=num($('t0').value),ph=phat($('tx').value,n);if(p0===null||isNaN(p0)||p0<=0||p0>=1){w.textContent='p₀ は 0 と 1 の間で入れてください。';return}if(isNaN(ph)||ph<0||ph>1){w.textContent='起こった回数（n 以下）か標本比率を入れてください。';return}
  var X=ph*n,E=n*p0,S=Math.sqrt(n*p0*(1-p0));Z=(X-E)/S;
  H0='p＝'+g(p0);H1='p'+(hy==='2'?'≠':hy==='r'?'＞':'＜')+g(p0);
  ss=['帰無仮説 H₀：'+H0+'、対立仮説 H₁：'+H1,'H₀ が正しいとき X は B('+n+', '+g(p0)+') に従い、近似的に N('+g(E)+', '+g(S*S)+')','Z＝(X−np₀)/√(np₀(1−p₀))＝('+g(X)+'−'+g(E)+')/'+(Math.abs(S-Math.round(S))<1e-9?g(S):f(S,4))+' ≈ '+f(Z,4)];
 }else{var x=num($('tx').value),m0=num($('t0').value),s=num($('ts').value);if(x===null||isNaN(x)||m0===null||isNaN(m0)){w.textContent='標本平均と m₀ を数で入れてください。';return}if(s===null||isNaN(s)||s<=0){w.textContent='母平均の検定では標準偏差 σ（正の数）を入れてください。';return}
  var se=s/Math.sqrt(n);Z=(x-m0)/se;H0='m＝'+g(m0);H1='m'+(hy==='2'?'≠':hy==='r'?'＞':'＜')+g(m0);
  ss=['帰無仮説 H₀：'+H0+'、対立仮説 H₁：'+H1,'H₀ が正しいとき x̄ は近似的に N('+g(m0)+', '+g(s)+'²/'+n+') に従う','Z＝(x̄−m₀)/(σ/√n)＝('+g(x)+'−'+g(m0)+')/'+f(se,4)+' ≈ '+f(Z,4)];
 }
 ga('test_'+k);var rej,area,pv;
 if(hy==='2'){rej=Math.abs(Z)>=c2;area='|Z|≧'+c2;pv=2*(1-Phi0(Math.abs(Z)))}else if(hy==='r'){rej=Z>=c1;area='Z≧'+c1;pv=1-Phi0(Z)}else{rej=Z<=-c1;area='Z≦−'+c1;pv=Phi0(Z)}
 ss.push('有意水準 '+al+'％の棄却域は '+area,'Z ≈ '+f(Z,4)+' は棄却域に'+(rej?'入る':'入らない'));
 o.innerHTML=big('結論',rej?'H₀ を棄却する':'H₀ を棄却しない')+res([['検定統計量 Z',f(Z,4)],['p値（参考）',f(pv,4)]])+st(ss)+'<p class="note">'+(rej?'有意水準 '+al+'％で「'+H1+'」と判断できます。':'有意水準 '+al+'％では「'+H1+'」とは言えません（H₀ が正しいと決まったわけではありません）。')+'</p>'}
var ids=['bn','bp','ba','bb','nm','ns','na','nb','nt','ek','en','ex','es','ec','tk','tn','tx','t0','ts','th','ta'];
try{var U=new URLSearchParams(location.search);ids.forEach(function(i){if(U.has(i))$(i).value=U.get(i)})}catch(e){}
$('cp').addEventListener('click',function(){var u=location.origin+location.pathname+'?'+ids.map(function(i){return i+'='+encodeURIComponent($(i).value)}).join('&');try{navigator.clipboard.writeText(u);this.textContent='コピーしました'}catch(e){prompt('URL',u)}});
var D={ek:{m:['60','12'],p:['220','']},tk:{p:['220','1/2',''],m:['52','50','10']}};
$('ek').addEventListener('change',function(){var v=D.ek[this.value];$('ex').value=v[0];$('es').value=v[1];sync();go3()});
$('tk').addEventListener('change',function(){var v=D.tk[this.value];$('tx').value=v[0];$('t0').value=v[1];$('ts').value=v[2];sync();go4()});
['ec','th','ta'].forEach(function(i){$(i).addEventListener('change',function(){if(i==='ec')go3();else go4()})});
$('go1').addEventListener('click',go1);$('go2').addEventListener('click',go2);$('go3').addEventListener('click',go3);$('go4').addEventListener('click',go4);
ids.forEach(function(i){$(i).addEventListener('keydown',function(e){if(e.key==='Enter'){var c=i.charAt(0);if(c==='b')go1();else if(c==='n')go2();else if(c==='e')go3();else go4()}})});
sync();go1();go2();go3();go4();
})();
