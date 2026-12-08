(function(){
function $(i){return document.getElementById(i)}
function ga(k){try{gtag('event','sankansu_calc',{kind:k})}catch(e){}}
function z(s){return String(s).replace(/[０-９]/g,function(c){return String.fromCharCode(c.charCodeAt(0)-65248)}).replace(/[－ー−‐]/g,'-').replace(/／/g,'/').replace(/[＋]/g,'+').replace(/\s/g,'').replace(/ルート|r/g,'√')}
function esc(s){return String(s).replace(/[&<>]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;'}[c]})}
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){var t=a%b;a=b;b=t}return a}
function R(n,d){if(d===undefined)d=1;if(d<0){n=-n;d=-d}var g=gcd(n,d)||1;return[n/g,d/g]}
function ra(x,y){return R(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}
function rm(x,y){return R(x[0]*y[0],x[1]*y[1])}
function rd(x,y){return R(x[0]*y[1],x[1]*y[0])}
function rn(x){return[-x[0],x[1]]}
function fr(x){var s=x[0]<0?'−':'';var n=Math.abs(x[0]);return s+(x[1]===1?n:n+'/'+x[1])}
function simp(n){var k=1,m=n;for(var p=2;p*p<=m;p++){while(m%(p*p)===0){m/=p*p;k*=p}}return[k,m]}
/* Q = a + b√m */
function Q(a,b,m){if(!b||b[0]===0||m===1){if(m===1&&b)a=ra(a,b);return{a:a,b:[0,1],m:1}}var s=simp(m);if(s[1]===1)return{a:ra(a,rm(b,[s[0],1])),b:[0,1],m:1};return{a:a,b:rm(b,[s[0],1]),m:s[1]}}
function qv(q){return q.a[0]/q.a[1]+q.b[0]/q.b[1]*Math.sqrt(q.m)}
function qadd(x,y){var m=x.b[0]===0?y.m:x.m;return Q(ra(x.a,y.a),ra(x.b,y.b),m)}
function qmul(x,y){var m=x.b[0]===0?y.m:x.m;var a=ra(rm(x.a,y.a),rm(rm(x.b,y.b),[m,1]));var b=ra(rm(x.a,y.b),rm(x.b,y.a));return Q(a,b,m)}
function qinv(x){var den=ra(rm(x.a,x.a),rn(rm(rm(x.b,x.b),[x.m,1])));return Q(rd(x.a,den),rn(rd(x.b,den)),x.m)}
function qr(n,d){return Q(R(n,d),[0,1],1)}
function qs(q){if(q.b[0]===0)return fr(q.a);var L=q.a[1]*q.b[1]/gcd(q.a[1],q.b[1]);var A=q.a[0]*L/q.a[1],B=q.b[0]*L/q.b[1];var bs=(Math.abs(B)===1?'':Math.abs(B))+'√'+q.m;var t;if(A===0)t=(B<0?'−':'')+bs;else t=A+(B<0?' − ':' ＋ ')+bs;t=t.replace(/^-/,'−');if(L===1)return t;if(A===0)return t+'/'+L;return '('+t+')/'+L}
/* exact table for multiples of 15 */
var S={0:'0',15:'(√6 − √2)/4',30:'1/2',45:'√2/2',60:'√3/2',75:'(√6 ＋ √2)/4',90:'1'};
var T={0:'0',15:'2 − √3',30:'√3/3',45:'1',60:'√3',75:'2 ＋ √3'};
function neg(s){if(s==='0')return '0';if(s==='2 − √3')return '√3 − 2';if(s==='2 ＋ √3')return '−2 − √3';if(s==='√3 − 2')return '2 − √3';if(s==='−2 − √3')return '2 ＋ √3';if(s.charAt(0)==='−')return s.slice(1);return /[＋−] /.test(s)&&s.charAt(0)!=='('?'−('+s+')':'−'+s}
function md(t,n){return((t%n)+n)%n}
function sinE(t){if(t%15!==0)return null;t=md(t,360);if(t>180)return neg(sinE(t-180));if(t>90)t=180-t;return S[t]}
function cosE(t){return sinE(90-t)}
function tanE(t){if(t%15!==0)return null;t=md(t,180);if(t===90)return 'なし';if(t>90)return neg(T[180-t]);return T[t]}
var D=Math.PI/180;
function f4(x){if(Math.abs(x)<5e-13)x=0;return x.toFixed(4).replace(/^-/,'−')}
function sv(t){return Math.sin(t*D)}function cv(t){return Math.cos(t*D)}function tv(t){return md(t,180)===90?NaN:Math.tan(t*D)}
function show(e,n){return e===null?'≈ '+f4(n):e+(e.indexOf('√')>=0?'（≈ '+f4(n)+'）':'')}
function pi(id){var s=z($(id).value);if(!/^-?\d+(\.\d+)?$/.test(s))throw $(id).dataset.n+' は数（度）で入れてください';var v=parseFloat(s);if(Math.abs(v)>100000)throw $(id).dataset.n+' が大きすぎます';return v}
function box(items){return '<div class="res">'+items.map(function(x){return '<div>'+x[0]+'<b>'+x[1]+'</b></div>'}).join('')+'</div>'}
function p(s){s=String(s);return (/[＋−] /.test(s)&&s.charAt(0)!=='(')||s.charAt(0)==='−'?'('+s+')':s}
function dg(x){return String(x).replace(/^-/,'−')}
var EC={'0':[[0,1],1],'1':[[1,1],1],'1/2':[[1,2],1],'√2/2':[[1,2],2],'√3/2':[[1,2],3]};
function ecx(e){var g=1;if(e.charAt(0)==='−'){g=-1;e=e.slice(1)}var c=EC[e];return c?[[g*c[0][0],c[0][1]],c[1]]:null}
function go1(){$('w1').textContent='';$('r1').innerHTML='';try{var a=pi('aa'),b=pi('ab');
var ex=a%15===0&&b%15===0;var sa=sinE(a),ca=cosE(a),sb=sinE(b),cb=cosE(b),ta=tanE(a),tb=tanE(b);
var h='';var out=[];
[[1,'＋'],[-1,'−']].forEach(function(o){var g=a+o[0]*b,sg=o[1];
var sN=sv(g),cN=cv(g),tN=tv(g);
out.push(['sin('+a+'° '+sg+' '+b+'°)',show(sinE(g),sN)]);out.push(['cos('+a+'° '+sg+' '+b+'°)',show(cosE(g),cN)]);out.push(['tan('+a+'° '+sg+' '+b+'°)',isNaN(tN)?'なし':show(tanE(g),tN)]);
h+='<div class="steps"><b>α '+sg+' β ＝ '+dg(g)+'°</b><br>';
h+='sin(α '+sg+' β) ＝ sinα cosβ '+sg+' cosα sinβ'+(ex?' ＝ '+p(sa)+'·'+p(cb)+' '+sg+' '+p(ca)+'·'+p(sb):'')+' ＝ '+show(sinE(g),sN)+'<br>';
var cs=o[0]>0?'−':'＋';
h+='cos(α '+sg+' β) ＝ cosα cosβ '+cs+' sinα sinβ'+(ex?' ＝ '+p(ca)+'·'+p(cb)+' '+cs+' '+p(sa)+'·'+p(sb):'')+' ＝ '+show(cosE(g),cN)+'<br>';
if(isNaN(tv(a))||isNaN(tv(b)))h+='tan α か tan β が定義されない（90° など）ので、tan の加法定理は使えません。tan('+dg(g)+'°) は sin/cos から '+(isNaN(tN)?'なし':show(tanE(g),tN))+'<br>';
else h+='tan(α '+sg+' β) ＝ (tanα '+sg+' tanβ)/(1 '+cs+' tanα tanβ)'+(ex?' ＝ ('+p(ta)+' '+sg+' '+p(tb)+')/(1 '+cs+' '+p(ta)+'·'+p(tb)+')':'')+' ＝ '+(isNaN(tN)?'なし（分母が 0）':show(tanE(g),tN))+'<br>';
h+='</div>'});
$('r1').innerHTML=('<div class="steps">sin'+a+'° ＝ '+show(sa,sv(a))+'、cos'+a+'° ＝ '+show(ca,cv(a))+'、tan'+a+'° ＝ '+(isNaN(tv(a))?'なし':show(ta,tv(a)))+'<br>sin'+b+'° ＝ '+show(sb,sv(b))+'、cos'+b+'° ＝ '+show(cb,cv(b))+'、tan'+b+'° ＝ '+(isNaN(tv(b))?'なし':show(tb,tv(b)))+'</div>'+box(out)+h).replace(/＝ ≈/g,'≈');ga('kahou')}catch(e){$('w1').textContent=e.message||e}}
function pf(id){var s=z($(id).value);var m=s.match(/^(-?\d+)(?:\/(-?\d+))?$/);if(!m)throw $(id).dataset.n+' は 3/5 のような分数か整数で入れてください';var d=m[2]?parseInt(m[2]):1;if(d===0)throw '分母が 0 です';if(Math.abs(d)>10000||Math.abs(parseInt(m[1]))>10000)throw '数が大きすぎます（10000まで）';return R(parseInt(m[1]),d)}
function go2(){$('w2').textContent='';$('r2').innerHTML='';try{var k=$('dk').value,v=pf('dv'),q=parseInt($('dq').value);
if(Math.abs(v[0])>=v[1])throw '値は −1 より大きく 1 より小さくしてください（±1 と 0 は象限の境目です）';if(v[0]===0)throw '0 は象限の境目なので、0 以外を入れてください';
var sp=(q===1||q===2),cp=(q===1||q===4);
if(k==='s'&&(v[0]>0)!==sp)throw '第'+q+'象限では sin α は'+(sp?'正':'負')+'です。値か象限を見直してください';
if(k==='c'&&(v[0]>0)!==cp)throw '第'+q+'象限では cos α は'+(cp?'正':'負')+'です。値か象限を見直してください';
var other2=ra([1,1],rn(rm(v,v)));/* = (d^2-n^2)/d^2 */
var on=other2[0],od=other2[1];var sd=simp(od);/* sqrt(on/od)=sqrt(on*od)/od */
var oq=Q([0,1],R((k==='s'?cp:sp)?1:-1,od),on*od);
var s=k==='s'?qr(v[0],v[1]):oq,c=k==='c'?qr(v[0],v[1]):oq;var kn=k==='s'?'sin':'cos',on2=k==='s'?'cos':'sin';
var h='<div class="steps">'+on2+'²α ＝ 1 − '+kn+'²α ＝ 1 − ('+fr(v)+')² ＝ '+fr(other2)+'<br>第'+q+'象限なので '+on2+' α は'+(qv(oq)>0?'正':'負')+'：'+on2+' α ＝ '+qs(oq)+'<br>tan α ＝ sin α / cos α ＝ '+qs(qmul(s,qinv(c)))+'</div>';
var s2=qmul(qr(2,1),qmul(s,c)),c2=qadd(qr(1,1),rnq(qmul(qr(2,1),qmul(s,s))));var t2=Math.abs(qv(c2))<1e-12?null:qmul(s2,qinv(c2));
var hs=qmul(qr(1,2),qadd(qr(1,1),rnq(c))),hc=qmul(qr(1,2),qadd(qr(1,1),c));
var hsp=true,hcp=(q===1||q===2);
function sq(x,pos){var val=Math.sqrt(qv(x));var t;if(x.b[0]===0){var r=x.a;var nn=simp(r[0]*r[1]);var y=Q([0,1],R(nn[0],r[1]),nn[1]);t=qs(y)}else t='√('+qs(x)+')';return(pos?'':'−')+(pos?t:p(t))+'（≈ '+f4(pos?val:-val)+'）'}
h+='<div class="steps"><b>2倍角</b><br>sin2α ＝ 2 sinα cosα ＝ 2·'+p(qs(s))+'·'+p(qs(c))+' ＝ '+qs(s2)+'<br>cos2α ＝ 1 − 2sin²α ＝ '+qs(c2)+'<br>tan2α ＝ sin2α / cos2α ＝ '+(t2?qs(t2):'なし（cos2α ＝ 0）')+'</div>';
h+='<div class="steps"><b>半角</b>（0°&lt;α&lt;360° なので 0°&lt;α/2&lt;180°、α/2 は第'+(hcp?1:2)+'象限）<br>sin²(α/2) ＝ (1 − cosα)/2 ＝ '+qs(hs)+' → sin(α/2) ＝ '+sq(hs,true)+'<br>cos²(α/2) ＝ (1 ＋ cosα)/2 ＝ '+qs(hc)+' → cos(α/2) ＝ '+sq(hc,hcp)+'<br>tan(α/2) ≈ '+f4(Math.sqrt(qv(hs))/(hcp?1:-1)/Math.sqrt(qv(hc)))+'</div>';
var al=Math.atan2(qv(s),qv(c))/D;if(al<0)al+=360;
$('r2').innerHTML=box([['sin α',qs(s)],['cos α',qs(c)],['sin2α',qs(s2)],['cos2α',qs(c2)],['tan2α',t2?qs(t2):'なし'],['α の大きさ','≈ '+al.toFixed(2)+'°']])+h;ga('baikaku')}catch(e){$('w2').textContent=e.message||e}}
function rnq(x){return Q(rn(x.a),rn(x.b),x.m)}
function pc(id){var s=z($(id).value);var m=s.match(/^(-?)(\d+(?:\/\d+)?)?(?:√(\d+))?$/);if(!m||(!m[2]&&!m[3]))throw $(id).dataset.n+' は 2、-1、√3、2√3、1/2 のように入れてください';var c=m[2]?(m[2].indexOf('/')>0?R(parseInt(m[2].split('/')[0]),parseInt(m[2].split('/')[1])):R(parseInt(m[2]),1)):[1,1];if(c[1]===0)throw '分母が 0 です';if(m[1])c=rn(c);var r=m[3]?parseInt(m[3]):1;if(r===0)c=[0,1];if(Math.abs(c[0])>10000||r>10000)throw '数が大きすぎます';var t=(m[1]?'−':'')+(m[2]&&!(m[3]&&m[2]==='1')?m[2]:'')+(m[3]?'√'+m[3]:'');if(!m[2]&&!m[3])t='1';return{c:c,r:r,v:c[0]/c[1]*Math.sqrt(r),sq:rm(rm(c,c),[r,1]),t:t}}
function cf(t,first){if(t==='1')return '';if(t==='−1')return '−';return (t.indexOf('/')>0?'('+t+')':t)+' '}
function go3(){$('w3').textContent='';$('r3').innerHTML='';try{var A=pc('ca'),B=pc('cb');if(A.v===0&&B.v===0)throw 'a と b の両方が 0 です';
var r2=ra(A.sq,B.sq);var nn=simp(r2[0]*r2[1]);var rq=Q([0,1],R(nn[0],r2[1]),nn[1]);var rs=qs(rq),rv=qv(rq);
var al=Math.atan2(B.v,A.v)/D;var alr=Math.round(al*1e6)/1e6;var ex=Math.abs(alr-Math.round(alr/15)*15)<1e-6;var alS=ex?String(Math.round(alr/15)*15):alr.toFixed(2);alS=dg(alS);if(ex)al=Math.round(alr/15)*15;
var h='<div class="steps">r ＝ √(a² ＋ b²) ＝ √('+fr(A.sq)+' ＋ '+fr(B.sq)+') ＝ '+rs+'<br>cos α ＝ a/r ＝ '+p(A.t)+'/'+p(rs)+' ≈ '+f4(A.v/rv)+'、sin α ＝ b/r ＝ '+p(B.t)+'/'+p(rs)+' ≈ '+f4(B.v/rv)+'<br>'+(ex?'これを満たす α ＝ '+alS+'°':'α は表の角ではないので ≈ '+alS+'°')+'（−180°&lt;α≦180° でとる）<br>よって '+cf(A.t,true)+'sinθ '+(B.v<0?'− ':'＋ ')+cf(B.t.replace(/^−/,''),false)+'cosθ ＝ '+rs+' sin(θ '+(al<0?'− '+String(alS).replace('−',''):'＋ '+alS)+'°)</div>';
var res=[['r',rs],['α',(ex?'':'≈ ')+alS+'°'],['最大値（範囲なし）',rs],['最小値（範囲なし）',neg(rs)]];
var s1=z($('c1').value),s2=z($('c2').value);
if(s1!==''||s2!==''){var t1=pi('c1'),t2=pi('c2');if(t2<t1)throw '範囲の終わりは始め以上にしてください';if(t2-t1>3600)throw '範囲が広すぎます';
var u1=t1+al,u2=t2+al;var mx=null,mn=null,mxA=[],mnA=[];var cand=[[u1,t1],[u2,t2]];
for(var k=Math.ceil((u1-90)/360);90+360*k<=u2+1e-9;k++)cand.push([90+360*k,90+360*k-al]);
for(var k2=Math.ceil((u1-270)/360);270+360*k2<=u2+1e-9;k2++)cand.push([270+360*k2,270+360*k2-al]);
cand.forEach(function(x){var y=Math.sin(x[0]*D);if(mx===null||y>mx[0]+1e-12)mx=[y,x];if(mn===null||y<mn[0]-1e-12)mn=[y,x]});
function vs(x){var e=ex&&Math.abs(x[0]-Math.round(x[0]))<1e-9?sinE(Math.round(x[0])):null;var th=dg(Math.round(x[1]*1e4)/1e4);if(!e)return['',th,''];var c=ecx(e);var v='';if(c){var y=Q([0,1],rm(rq.b[0]===0?rq.a:rq.b,c[0]),(rq.b[0]===0?1:rq.m)*c[1]);v=qs(y)}return [p(rs)+'·sin('+dg(Math.round(x[0]))+'°) ＝ '+p(rs)+'·'+p(e)+(v?' ＝ '+v:''),th,v]}
var M=vs(mx[1]),N=vs(mn[1]);
h+='<div class="steps">'+t1+'° ≦ θ ≦ '+t2+'° のとき、θ＋α は '+f4(u1).replace(/\.?0+$/,'')+'° 〜 '+f4(u2).replace(/\.?0+$/,'')+'°<br>最大値 '+(M[0]?M[0]+' ':'')+'≈ '+f4(rv*mx[0])+'（θ ＝ '+M[1]+'°）<br>最小値 '+(N[0]?N[0]+' ':'')+'≈ '+f4(rv*mn[0])+'（θ ＝ '+N[1]+'°）</div>';
res.push(['最大値（範囲内）',M[2]||'≈ '+f4(rv*mx[0])]);res.push(['最小値（範囲内）',N[2]||'≈ '+f4(rv*mn[0])])}
$('r3').innerHTML=box(res)+h;ga('gousei')}catch(e){$('w3').textContent=e.message||e}}
var ids=['aa','ab','dk','dv','dq','ca','cb','c1','c2'];
try{var U=new URLSearchParams(location.search);ids.forEach(function(i){if(U.has(i))$(i).value=U.get(i)})}catch(e){}
$('go1').addEventListener('click',go1);$('go2').addEventListener('click',go2);$('go3').addEventListener('click',go3);
ids.forEach(function(i){$(i).addEventListener('keydown',function(e){if(e.key==='Enter'){if(/^a/.test(i))go1();else if(/^d/.test(i))go2();else go3()}})});
$('cp').addEventListener('click',function(){var u=location.origin+location.pathname+'?'+ids.map(function(i){return i+'='+encodeURIComponent($(i).value)}).join('&');try{navigator.clipboard.writeText(u);this.textContent='コピーしました'}catch(e){prompt('URL',u)}});
go1();go2();go3();
})();
