(function(){
function $(i){return document.getElementById(i)}
function ga(k){try{gtag('event','seishiki_calc',{kind:k})}catch(e){}}
function ab(x){return x<0n?-x:x}
function gcd(a,b){a=ab(a);b=ab(b);while(b){var t=a%b;a=b;b=t}return a}
function F(n,d){if(d===undefined)d=1n;if(d<0n){n=-n;d=-d}var g=gcd(n,d)||1n;return{n:n/g,d:d/g}}
function add(x,y){return F(x.n*y.d+y.n*x.d,x.d*y.d)}
function sb(x,y){return F(x.n*y.d-y.n*x.d,x.d*y.d)}
function mul(x,y){return F(x.n*y.n,x.d*y.d)}
function dv(x,y){return F(x.n*y.d,x.d*y.n)}
function pw(x,k){var r=F(1n);for(var i=0;i<k;i++)r=mul(r,x);return r}
function isZ(x){return x.n===0n}
function fs(x){var s=(x.n<0n?'−':'')+ab(x.n).toString();return x.d===1n?s:s+'/'+x.d.toString()}
function fp(x){return x.n<0n||x.d!==1n?'('+fs(x)+')':fs(x)}
var SUP={'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','-':'⁻'};
function sup(k){return String(k).split('').map(function(c){return SUP[c]}).join('')}
function xp(e){return e===0?'':e===1?'x':'x'+sup(e)}
function norm(s){return String(s).trim().replace(/[−ー－‐]/g,'-').replace(/＋/g,'+').replace(/／/g,'/').replace(/＾/g,'^').replace(/[０-９]/g,function(c){return String.fromCharCode(c.charCodeAt(0)-65248)}).replace(/．/g,'.').replace(/[ｘX×]/g,function(c){return c==='×'?'*':'x'}).replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g,function(m){return '^'+m.split('').map(function(c){return '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)}).join('')}).replace(/\s+/g,'').replace(/\*/g,'')}
function num(s){var m=s.match(/^(\d+)\/(\d+)$/);if(m){if(m[2]==='0')return null;return F(BigInt(m[1]),BigInt(m[2]))}
m=s.match(/^(\d*)(?:\.(\d+))?$/);if(m&&(m[1]||m[2])){var fr=m[2]||'';return F(BigInt((m[1]||'0')+fr),10n**BigInt(fr.length))}return null}
function trim(p){while(p.length>1&&isZ(p[p.length-1]))p.pop();return p}
function deg(p){return trim(p).length-1}
function ppoly(id,maxd){var el=$(id),s=norm(el.value),name=el.dataset.n;if(!s)throw name+'：式を入れてください';
if(!/^[-+]/.test(s))s='+'+s;var parts=s.match(/[-+][^-+]+/g);if(!parts||parts.join('')!==s)throw name+'：式が読めません（例 2x^3−3x^2＋x−5）';
var p=[F(0n)];parts.forEach(function(t){var sg=t[0]==='-'?-1n:1n,b=t.slice(1),e=0,c;
var m=b.match(/^([^x]*)(x(?:\^(\d+))?)?$/);if(!m)throw name+'：「'+t+'」が読めません（x の指数は x^3 のように）';
if(m[2]){e=m[3]===undefined?1:parseInt(m[3],10);if(e>maxd)throw name+'：次数は '+maxd+' までにしてください'}
if(m[1]===''){if(!m[2])throw name+'：式が読めません';c=F(1n)}else{c=num(m[1]);if(!c)throw name+'：「'+t+'」の係数が読めません'}
c=F(c.n*sg,c.d);while(p.length<=e)p.push(F(0n));p[e]=add(p[e],c)});return trim(p)}
function pnum(id){var el=$(id),s=norm(el.value),sg=1n;if(/^[-+]/.test(s)){if(s[0]==='-')sg=-1n;s=s.slice(1)}var c=num(s);if(!c)throw el.dataset.n+'：数を入れてください（例 3、−2、3/4）';return F(c.n*sg,c.d)}
function term(c,e,first){var neg=c.n<0n,a={n:ab(c.n),d:c.d},s;
if(e===0)s=fs(a);else s=(a.n===1n&&a.d===1n?'':fs(a)+(a.d!==1n?' ':''))+xp(e);
return first?(neg?'−':'')+s:(neg?' − ':' ＋ ')+s}
function ps(p){var out='',f=true;for(var e=p.length-1;e>=0;e--){if(isZ(p[e]))continue;out+=term(p[e],e,f);f=false}return out||'0'}
function pp(p){var d=deg(p),nz=p.filter(function(c){return !isZ(c)}).length;return nz>1?'('+ps(p)+')':ps(p)}
function pdiv(A,B){A=A.slice();var db=deg(B),lb=B[db],Q=[],steps=[];for(var i=0;i<=Math.max(0,deg(A)-db);i++)Q.push(F(0n));
while(deg(A)>=db&&!(deg(A)===0&&isZ(A[0]))){var da=deg(A),k=da-db,t=dv(A[da],lb);Q[k]=t;var tb=[];for(var i=0;i<k;i++)tb.push(F(0n));B.forEach(function(c){tb.push(mul(c,t))});
var tp=[];for(var i=0;i<k;i++)tp.push(F(0n));tp.push(t);for(var i=0;i<=da;i++){A[i]=sb(A[i],tb[i]||F(0n))}A[da]=F(0n);trim(A);steps.push([tp,tb,A.slice()]);if(da===0)break}
return{Q:trim(Q),R:trim(A),steps:steps}}
function ev(p,c){var r=F(0n);for(var i=p.length-1;i>=0;i--)r=add(mul(r,c),p[i]);return r}
function show(w,r,fn,k){$(w).textContent='';$(r).innerHTML='';try{$(r).innerHTML=fn();if(k)ga(k)}catch(e){$(w).textContent=String(e)}}
function big(lbl,v){return '<div class="big"><small>'+lbl+'</small><b style="font-size:22px;word-break:break-all">'+v+'</b></div>'}
function s1(){var A=ppoly('pa',20),B=ppoly('pb',20);if(deg(B)===0&&isZ(B[0]))throw '割る式が 0 です';
var d=pdiv(A,B),h=big('商',ps(d.Q))+big('余り',ps(d.R));
h+='<div class="steps">'+ps(A)+' ＝ '+pp(B)+pp(d.Q)+(isZ(d.R[0])&&deg(d.R)===0?'':(ps(d.R)[0]==='−'?' − '+ps(d.R).slice(1):' ＋ '+ps(d.R)))+'<br>'+(isZ(d.R[0])&&deg(d.R)===0?'余りが 0 なので割り切れます。':'（余りの次数 '+deg(d.R)+' ＜ 割る式の次数 '+deg(B)+'）')+'</div>';
var t='<div class="scroll"><table class="h"><tr><th>手順</th><th>商に立てる項</th><th>引く式（割る式×その項）</th><th>引いた残り</th></tr>';
d.steps.forEach(function(s,i){t+='<tr><td>'+(i+1)+'</td><td>'+ps(s[0])+'</td><td>'+ps(s[1])+'</td><td>'+ps(s[2])+'</td></tr>'});
h+='<p class="note">筆算の流れ（残りの最高次の項 ÷ 割る式の最高次の項 を商に立て、割る式をかけて引く）</p>'+t+'</table></div>';
if(deg(B)===1){var c=dv(F(-B[0].n,B[0].d),B[1]);h+='<p class="note">1次式で割るときは剰余の定理でも確かめられます：P('+fs(c)+') ＝ '+fs(ev(A,c))+'</p>'}
return h}
function synth(P,c){var n=deg(P),top=[],mid=[''],bot=[],acc=F(0n);for(var i=n;i>=0;i--){top.push(fs(P[i]));if(i<n){var m=mul(acc,c);mid.push(fs(m));acc=add(P[i],m)}else acc=P[i];bot.push(fs(acc))}
var t='<div class="scroll"><table class="z"><tr>'+top.map(function(v){return '<td>'+v+'</td>'}).join('')+'<td rowspan="2" style="border:0">｜'+fs(c)+'</td></tr><tr>'+mid.map(function(v){return '<td>'+v+'</td>'}).join('')+'</tr><tr>'+bot.map(function(v,i){return '<td'+(i===bot.length-1?' style="background:#fff3bf"':'')+'>'+v+'</td>'}).join('')+'<td style="border:0"></td></tr></table></div>';
var acc2=F(0n),q=[];for(var i=n;i>=1;i--){acc2=i===n?P[i]:add(P[i],mul(acc2,c));q.unshift(acc2)}
return{t:t,Q:trim(q.length?q:[F(0n)]),R:ev(P,c)}}
function s2(){var P=ppoly('qa',20),a=pnum('qd1'),b=pnum('qd0');if(isZ(a))throw '割る式 ax＋b の a は 0 以外にしてください';
var c=dv(F(-b.n,b.d),a),R=ev(P,c),h=big('余り',fs(R));
var sub=[];for(var i=P.length-1;i>=0;i--){if(isZ(P[i]))continue;sub.push((sub.length?' ＋ ':'')+fp(P[i])+(i?'×'+fp(c)+(i>1?sup(i):''):''))}
h+='<div class="steps">剰余の定理：P(x) を '+ps([b,a])+' で割った余りは P('+fs(c)+')（'+ps([b,a])+' ＝ 0 になる x）<br>P('+fs(c)+') ＝ '+sub.join('')+' ＝ '+fs(R)+(isZ(R)?'<br>余りが 0 なので、'+ps([b,a])+' は P(x) の因数です（因数定理）。':'')+'</div>';
var sy=synth(P,c);h+='<p class="note">組立除法（x − '+fp(c)+' で割る。最後の数が余り、残りが商の係数）</p>'+sy.t;
var Qs=a.n===1n&&a.d===1n?sy.Q:sy.Q.map(function(v){return dv(v,a)});
h+='<div class="steps">商：'+ps(Qs)+(a.n===1n&&a.d===1n?'':'（組立除法の商を a＝'+fs(a)+' で割ったもの）')+'<br>P(x) ＝ '+pp([b,a])+pp(Qs)+(isZ(R)?'':(R.n<0n?' − '+fs(F(-R.n,R.d)):' ＋ '+fs(R)))+'</div>';return h}
function divs(n){n=ab(n);if(n>1000000000000n)throw '係数が大きすぎます（定数項と最高次の係数は1兆まで）';var v=Number(n),r=[];for(var i=1;i*i<=v;i++)if(v%i===0){r.push(i);if(i*i!==v)r.push(v/i)}return r.sort(function(a,b){return a-b}).map(BigInt)}
function iev(p,P,Q){var n=p.length-1,s=0n;for(var i=0;i<=n;i++)s+=p[i]*P**BigInt(i)*Q**BigInt(n-i);return s}
function idiv(p,P,Q){var n=p.length-1,q=[],r=p.slice();for(var i=n;i>=1;i--){var c=r[i]/Q;q.unshift(c);r[i]=0n;r[i-1]+=c*P}return q}
function sqf(n){var k=1n,m=n;for(var i=2n;i*i<=m;i++){while(m%(i*i)===0n){m/=i*i;k*=i}}return[k,m]}
function ng(v){return v<0n?'(−'+(-v)+')':String(v)}
function ipoly(p){return ps(p.map(function(c){return F(c)}))}
function s3(){var P=ppoly('fa',10),n=deg(P);if(n<1)throw '1次以上の式を入れてください';
var L=1n;P.forEach(function(c){L=L*c.d/gcd(L,c.d)});var ip=P.map(function(c){return c.n*(L/c.d)}),g=0n;ip.forEach(function(c){g=gcd(g,c)});if(ip[n]<0n)g=-g;ip=ip.map(function(c){return c/g});
var cst=F(g,L),fac=[],roots=[],h='',z=0;while(ip.length>1&&ip[0]===0n){ip.shift();z++}
if(z){fac.push(['x',z]);roots.push(['0',z])}
var log=[];var tried=false;
while(ip.length>2){var a0=ip[0],an=ip[ip.length-1],ps0=divs(a0),qs=divs(an),found=null;tried=true;
outer:for(var qi=0;qi<qs.length;qi++)for(var pi=0;pi<ps0.length;pi++)for(var sg=1n;sg>=-1n;sg-=2n){var Pn=sg*ps0[pi],Qd=qs[qi];if(gcd(Pn,Qd)!==1n)continue;if(iev(ip,Pn,Qd)===0n){found=[Pn,Qd];break outer}}
if(!found)break;var m=0;var nm=(found[1]===1n?'x '+(found[0]<0n?'＋ '+(-found[0]):'− '+found[0]):found[1]+'x '+(found[0]<0n?'＋ '+(-found[0]):'− '+found[0]));
var rs=fs(F(found[0],found[1]));while(ip.length>1&&iev(ip,found[0],found[1])===0n){log.push('P('+rs+') ＝ 0 → ('+nm+') で割る：'+ipoly(ip)+' ÷ ('+nm+') ＝ '+ipoly(idiv(ip,found[0],found[1])));ip=idiv(ip,found[0],found[1]);m++}
fac.push(['('+nm+')',m]);roots.push([rs,m])}
var rest=ip,restS='',extra=[];
if(rest.length===2){var a=rest[1],b=rest[0];var nm2=a===1n?'x '+(b<0n?'− '+(-b):'＋ '+b):a+'x '+(b<0n?'− '+(-b):'＋ '+b);fac.push(['('+nm2+')',1]);roots.push([fs(F(-b,a)),1]);rest=[1n]}
else if(rest.length===3){var c=rest[0],b=rest[1],a=rest[2],D=b*b-4n*a*c;restS='('+ipoly(rest)+')';
var k=sqf(ab(D)),gg=gcd(gcd(b,k[0]),2n*a);if(2n*a<0n)gg=-gg;var B0=-b/gg,K=k[0]/gg,A2=2n*a/gg;
var im=D<0n?'i':'',rt=(K===1n&&(k[1]!==1n||im)?'':String(K))+(k[1]===1n?'':'√'+k[1])+im;
var sol=(B0===0n?'':String(B0).replace('-','−'))+(B0===0n?'±':' ± ')+rt;if(A2!==1n)sol='('+sol+') / '+A2;
extra.push('残りの 2次式 '+ipoly(rest)+' ＝ 0 は有理数の解がないので解の公式：判別式 D ＝ '+ng(b)+'² − 4×'+ng(a)+'×'+ng(c)+' ＝ '+String(D).replace('-','−')+(D<0n?'（D＜0 なので虚数解）':'')+'<br>x ＝ '+sol);
fac.push([restS,1]);roots.push([sol,1]);rest=[1n]}
else if(rest.length>3){restS='('+ipoly(rest)+')';fac.push([restS,1]);extra.push('残りの '+(rest.length-1)+'次式 '+ipoly(rest)+' には有理数の解がありません（1次式の因数はありません）'+(rest.length===5&&rest[1]===0n&&rest[3]===0n?'。x² ＝ t とおくと t の2次式 '+ipoly([rest[0],rest[2],rest[4]]).replace(/x/g,'t')+' になるので、t の2次式として因数分解できないか確かめてください（複2次式）':''));}
var cs=fs(cst),pre=cs==='1'?'':cs==='−1'?'−':cs+' ';
var fstr=pre+fac.map(function(f){return f[0]+(f[1]>1?sup(f[1]):'')}).join('');
h+=big('因数分解',fstr);
h+='<div class="big"><small>P(x) ＝ 0 の解</small><b style="font-size:18px;word-break:break-all">'+(roots.length?'x ＝ '+roots.map(function(r){return r[0]+(r[1]>1?'（'+r[1]+'重解）':'')}).join('、 '):'有理数の解はありません')+'</b></div>';
var st='';if(!(cst.n===1n&&cst.d===1n))st+='係数を整数にそろえて '+cs+' をくくり出しました。<br>';
if(z)st+='定数項が 0 なので x'+(z>1?sup(z):'')+' でくくりました。<br>';
if(tried)st+='因数定理：P(p/q)＝0 となる p/q をさがす（p は定数項の約数、q は最高次の係数の約数、±両方）。<br>';
st+=log.join('<br>');if(extra.length)st+=(log.length?'<br>':'')+extra.join('<br>');
h+='<div class="steps">'+st+'</div>';return h}
function cf(x){return x.n===x.d?'':x.n===-x.d?'−':fp(x)}
function s4(){var al=pnum('ra'),r1=pnum('rr1'),be=pnum('rb'),r2=pnum('rr2');if(isZ(sb(al,be)))throw 'α と β は違う数にしてください';
var a=dv(sb(r1,r2),sb(al,be)),b=sb(r1,mul(a,al)),R=[b,a],h=big('(x − α)(x − β) で割った余り',ps(R));
var d1=ps([F(-al.n,al.d),F(1n)]),d2=ps([F(-be.n,be.d),F(1n)]);
h+='<div class="steps">P(x) ＝ ('+d1+')('+d2+')Q(x) ＋ ax ＋ b とおく（2次式で割った余りは1次以下）<br>剰余の定理：P('+fs(al)+') ＝ '+fs(r1)+' より '+cf(al)+'a ＋ b ＝ '+fs(r1)+'<br>P('+fs(be)+') ＝ '+fs(r2)+' より '+cf(be)+'a ＋ b ＝ '+fs(r2)+'<br>引き算して ('+fs(al)+' − '+fp(be)+')a ＝ '+fs(r1)+' − '+fp(r2)+' → a ＝ '+fs(a)+'、b ＝ '+fs(r1)+' − '+fp(a)+'×'+fp(al)+' ＝ '+fs(b)+'</div>';return h}
var ids=['pa','pb','qa','qd1','qd0','fa','ra','rr1','rb','rr2'];
try{var Q=new URLSearchParams(location.search);ids.forEach(function(i){if(Q.has(i))$(i).value=Q.get(i)})}catch(e){}
$('go1').addEventListener('click',function(){show('w1','r1',s1,'waru')});
$('go2').addEventListener('click',function(){show('w2','r2',s2,'joyo')});
$('go3').addEventListener('click',function(){show('w3','r3',s3,'insu')});
$('go4').addEventListener('click',function(){show('w4','r4',s4,'amari2')});
$('cp').addEventListener('click',function(){var u=location.origin+location.pathname+'?'+ids.map(function(i){return i+'='+encodeURIComponent($(i).value)}).join('&');try{navigator.clipboard.writeText(u);this.textContent='コピーしました'}catch(e){prompt('URL',u)}});
show('w1','r1',s1,'');show('w2','r2',s2,'');show('w3','r3',s3,'');show('w4','r4',s4,'');
})();
