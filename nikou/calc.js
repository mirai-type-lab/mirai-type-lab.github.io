(function(){
function $(i){return document.getElementById(i)}
function ga(k){try{gtag('event','nikou_calc',{kind:k})}catch(e){}}
function ab(x){return x<0n?-x:x}
function gcd(a,b){a=ab(a);b=ab(b);while(b){var t=a%b;a=b;b=t}return a}
function F(n,d){if(d===undefined)d=1n;if(d<0n){n=-n;d=-d}var g=gcd(n,d)||1n;return{n:n/g,d:d/g}}
function add(x,y){return F(x.n*y.d+y.n*x.d,x.d*y.d)}
function mul(x,y){return F(x.n*y.n,x.d*y.d)}
function pw(x,k){var r=F(1n);for(var i=0;i<k;i++)r=mul(r,x);return r}
function isZ(x){return x.n===0n}
function fs(x){var s=(x.n<0n?'−':'')+ab(x.n).toString();return x.d===1n?s:s+'/'+x.d.toString()}
function ni(v){return v<0?'(−'+(-v)+')':String(v)}
function fp(x){return x.n<0n||x.d!==1n?'('+fs(x)+')':fs(x)}
function parse(id){var el=$(id),s=String(el.value).trim().replace(/[−ー－]/g,'-').replace(/[＋]/g,'+').replace(/[／]/g,'/').replace(/[０-９]/g,function(c){return String.fromCharCode(c.charCodeAt(0)-65248)}).replace(/．/g,'.');
var m=s.match(/^([+-]?)(\d+)\/(\d+)$/);if(m){if(m[3]==='0')throw el.dataset.n+'：分母が0です';return F(BigInt(m[1]+m[2]),BigInt(m[3]))}
m=s.match(/^([+-]?)(\d*)(?:\.(\d+))?$/);if(m&&(m[2]||m[3])){var fr=m[3]||'';return F(BigInt(m[1]+(m[2]||'0')+fr),10n**BigInt(fr.length))}
throw el.dataset.n+'：数を入れてください（例 3、−2、3/4、0.5）'}
function pint(id,lo,hi){var x=parse(id);if(x.d!==1n)throw $(id).dataset.n+'：整数を入れてください';var v=Number(x.n);if(v<lo||v>hi)throw $(id).dataset.n+'：'+lo+'〜'+hi+' の整数にしてください';return v}
var C=[];function nCk(n,k){if(k<0||k>n)return 0n;while(C.length<=n){var i=C.length,row=[1n];for(var j=1;j<i;j++)row.push(C[i-1][j-1]+C[i-1][j]);if(i>0)row.push(1n);C.push(row)}return C[n][k]}
function fact(n){var r=1n;for(var i=2;i<=n;i++)r*=BigInt(i);return r}
var SUP={'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','-':'⁻'};
function sup(k){return String(k).split('').map(function(c){return SUP[c]}).join('')}
function xp(v,e){return e===0?'':e===1?v:v+sup(e)}
function term(c,mono,first){var neg=c.n<0n,a={n:ab(c.n),d:c.d},s;
if(mono===''){s=fs(a)}else{s=(a.n===1n&&a.d===1n?'':a.d!==1n?fs(a)+' ':fs(a))+mono}
return first?(neg?'−':'')+s:(neg?' − ':' ＋ ')+s}
function poly(list){var out='',f=true;list.forEach(function(t){if(isZ(t[0]))return;out+=term(t[0],t[1],f);f=false});return out||'0'}
function sub(k){var D='₀₁₂₃₄₅₆₇₈₉';return String(k).split('').map(function(c){return D[+c]}).join('')}
function show(w,r,fn,k){$(w).textContent='';$(r).innerHTML='';try{$(r).innerHTML=fn();if(k)ga(k)}catch(e){$(w).textContent=String(e)}}
function big(lbl,v){return '<div class="big"><small>'+lbl+'</small><b style="font-size:22px;word-break:break-all">'+v+'</b></div>'}
function s1(){var a=parse('a'),b=parse('b'),n=pint('n',0,60);
var list=[],rows='',sum=F(0n);
for(var k=0;k<=n;k++){var c=mul(F(nCk(n,k)),mul(pw(a,n-k),pw(b,k)));sum=add(sum,c);list.push([c,xp('x',n-k)]);
rows+='<tr><td>'+k+'</td><td>'+xp('x',n-k||0)+(n-k===0?'（定数項）':'')+'</td><td>'+sub(n)+'C'+sub(k)+'×'+fp(a)+sup(n-k)+'×'+fp(b)+sup(k)+'</td><td class="r">'+fs(c)+'</td></tr>'}
var h=big('(' + poly([[a,'x'],[b,'']]) + ')'+sup(n)+' ＝',poly(list));
h+='<div class="steps">一般項（k＋1 番目の項）：'+sub(n)+'C<sub>k</sub> ('+poly([[a,'x']])+')<sup>'+n+'−k</sup> ('+fs(b)+')<sup>k</sup><br>係数の和（x＝1 を代入）：('+fs(a)+' ＋ '+fp(b)+')'+sup(n)+' ＝ '+fs(sum)+'</div>';
h+='<div class="scroll"><table class="h"><tr><th>k</th><th>項</th><th>計算</th><th class="r">係数</th></tr>'+rows+'</table></div>';return h}
function s2(){var a=parse('sa'),b=parse('sb'),p=pint('sp',-60,60),q=pint('sq',-60,60),n=pint('sn',0,60),m=pint('sm',-3600,3600);
var mono=function(c,e){return poly([[c,xp('x',e)]])};
var h='<div class="steps">一般項：'+sub(n)+'C<sub>k</sub> ('+mono(a,p)+')<sup>'+n+'−k</sup> ('+mono(b,q)+')<sup>k</sup> ＝ '+sub(n)+'C<sub>k</sub> '+fp(a)+'<sup>'+n+'−k</sup> '+fp(b)+'<sup>k</sup> x<sup>'+ni(p)+'('+n+'−k)＋'+ni(q)+'k</sup><br>';
if(p===q){h+='2つの項の x の指数が同じなので、どの項も x'+sup(p*n)+' です。</div>';
if(m!==p*n)return h+big('x'+sup(m)+' の係数','0')+'<p class="note">x'+sup(m)+' の項はありません。</p>';
return h+big('x'+sup(m)+' の係数',fs(pw(add(a,b),n)))}
h+='x の指数：'+ni(p*n)+' ＋ '+ni(q-p)+'k ＝ '+ni(m)+' とおくと k ＝ ('+ni(m)+' − '+ni(p*n)+') ÷ '+ni(q-p);
var num=m-p*n,den=q-p;
if(num%den!==0){return h+' は整数になりません。</div>'+big('x'+sup(m)+' の係数','0')+'<p class="note">x'+sup(m)+' の項は出てきません（係数は 0）。</p>'}
var k=num/den;h+=' ＝ '+k;
if(k<0||k>n)return h+'（0〜'+n+' の外）</div>'+big('x'+sup(m)+' の係数','0')+'<p class="note">x'+sup(m)+' の項は出てきません（係数は 0）。</p>';
var c=mul(F(nCk(n,k)),mul(pw(a,n-k),pw(b,k)));
h+='<br>係数：'+sub(n)+'C'+sub(k)+' × '+fp(a)+sup(n-k)+' × '+fp(b)+sup(k)+' ＝ '+nCk(n,k)+' × '+fs(pw(a,n-k))+' × '+fs(pw(b,k))+' ＝ '+fs(c)+'</div>';
return big((m===0?'定数項':'x'+sup(m)+' の係数')+'（'+(k+1)+' 番目の項）',fs(c))+h}
function s3(){var n=pint('pn',0,200),r=pint('pr',0,200);if(r>n)throw 'r は n 以下にしてください';
var v=nCk(n,r),h=big(sub(n)+'C'+sub(r),v.toString());
h+='<div class="steps">'+sub(n)+'C'+sub(r)+' ＝ '+n+'! ÷ ('+r+'! × '+(n-r)+'!)';
if(r>0&&n<=30){var a=[],b=[];for(var i=0;i<Math.min(r,n-r);i++){a.push(n-i);b.push(Math.min(r,n-r)-i)}h+=' ＝ ('+a.join('×')+') ÷ ('+b.join('×')+')'}
h+=' ＝ '+v+'<br>'+sub(n)+'C'+sub(r)+' ＝ '+sub(n)+'C'+sub(n-r)+'。二項係数の和 '+sub(n)+'C₀＋…＋'+sub(n)+'C'+sub(n)+' ＝ 2'+sup(n)+' ＝ '+(1n<<BigInt(n))+'</div>';
var top=Math.min(n,15),t='<div class="scroll"><table class="z" style="margin:8px auto">';
for(var i=0;i<=top;i++){t+='<tr><th>'+i+'</th>';for(var j=0;j<=i;j++){var hl=(i===n&&j===r)?' style="background:#3b5bdb;color:#fff"':(i===n-1&&n<=15&&(j===r||j===r-1))?' style="background:#dbe4ff"':'';t+='<td'+hl+'>'+nCk(i,j)+'</td>'}t+='</tr>'}
t+='</table></div>';
h+='<p class="note">パスカルの三角形（'+top+' 段目まで）'+(n<=15?'。色つきの数は '+(n>0&&r>0&&r<n?'上の2つ（薄い色）の和になっています':'n 段目の ₙCᵣ です'):'。n が16以上なので表は15段目までです')+'。</p>'+t;return h}
function s4(){var a=parse('ma'),b=parse('mb'),c=parse('mc'),n=pint('mn',0,60),p=pint('mp',0,60),q=pint('mq',0,60),r=n-p-q;
if(r<0)throw 'p ＋ q が n をこえています（r ＝ n − p − q が 0 以上になるようにしてください）';
var mcoef=fact(n)/(fact(p)*fact(q)*fact(r)),c0=mul(F(mcoef),mul(pw(a,p),mul(pw(b,q),pw(c,r))));
var mono=xp('x',p)+xp('y',q)+xp('z',r);
var h=big((mono||'定数項')+' の係数',fs(c0));
h+='<div class="steps">r ＝ '+n+' − '+p+' − '+q+' ＝ '+r+'<br>'+n+'! ÷ ('+p+'! '+q+'! '+r+'!) ＝ '+fact(n)+' ÷ ('+fact(p)+'×'+fact(q)+'×'+fact(r)+') ＝ '+mcoef+'<br>係数：'+mcoef+' × '+fp(a)+sup(p)+' × '+fp(b)+sup(q)+' × '+fp(c)+sup(r)+' ＝ '+mcoef+' × '+fs(pw(a,p))+' × '+fs(pw(b,q))+' × '+fs(pw(c,r))+' ＝ '+fs(c0)+'</div>';
if(isZ(c)&&r>0)h+='<p class="note">c ＝ 0 なので z を含む項の係数は 0 です。</p>';return h}
var ids=['a','b','n','sa','sp','sb','sq','sn','sm','pn','pr','ma','mb','mc','mn','mp','mq'];
try{var Q=new URLSearchParams(location.search);ids.forEach(function(i){if(Q.has(i))$(i).value=Q.get(i)})}catch(e){}
$('go1').addEventListener('click',function(){show('w1','r1',s1,'tenkai')});
$('go2').addEventListener('click',function(){show('w2','r2',s2,'keisu')});
$('go3').addEventListener('click',function(){show('w3','r3',s3,'pascal')});
$('go4').addEventListener('click',function(){show('w4','r4',s4,'takou')});
$('cp').addEventListener('click',function(){var u=location.origin+location.pathname+'?'+ids.map(function(i){return i+'='+encodeURIComponent($(i).value)}).join('&');try{navigator.clipboard.writeText(u);this.textContent='コピーしました'}catch(e){prompt('URL',u)}});
show('w1','r1',s1,'');show('w2','r2',s2,'');show('w3','r3',s3,'');show('w4','r4',s4,'');
})();
