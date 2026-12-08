(function(){
function $(i){return document.getElementById(i)}
function z2h(s){return String(s).replace(/[０-９－ー−＋／．（）＾ｘＸ＊×]/g,function(c){var t={'－':'-','ー':'-','−':'-','＋':'+','／':'/','．':'.','（':'(','）':')','＾':'^','ｘ':'x','Ｘ':'x','＊':'','×':''};if(t[c]!==undefined)return t[c];return String.fromCharCode(c.charCodeAt(0)-0xFEE0)})}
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
function fp(x){return (x.d===1n&&x.n>=0n)?fr(x):'('+fr(x)+')'}
var SUP={'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
function sup(k){return String(k).split('').map(function(c){return SUP[c]}).join('')}
function rd(v){if(Math.abs(v)<1e-12)v=0;return (Math.round(v*10000)/10000).toString().replace('-','−')}
// 多項式：c[k] が x^k の係数
function parse(s){s=z2h(s).replace(/\s/g,'').replace(/²/g,'^2').replace(/³/g,'^3').replace(/⁴/g,'^4').replace(/⁵/g,'^5').replace(/⁶/g,'^6').replace(/^(y|f\(x\))=/,'');
 if(!s||s.length>80)return null;
 var parts=s.replace(/([^\^(\/])([+-])/g,'$1|$2').split('|'),c=[];
 for(var i=0;i<parts.length;i++){var t=parts[i];if(!t)return null;
  var m=t.match(/^([+-]?)(?:\(([+-]?[\d.]+(?:\/\d+)?)\)|([\d.]+(?:\/\d+)?))?(x(?:\^(\d+))?)?(?:\/(\d+))?$/);
  if(!m||(!m[2]&&!m[3]&&!m[4]))return null;
  var co=m[2]||m[3]?PN(m[2]||m[3]):ONE;if(!co)return null;
  if(m[1]==='-')co=F(-co.n,co.d);
  if(m[6]){if(/^0+$/.test(m[6]))return null;co=div(co,F(BigInt(m[6])))}
  var k=m[4]?(m[5]?parseInt(m[5],10):1):0;if(k>6)return null;
  while(c.length<=k)c.push(Z);c[k]=add(c[k],co)}
 return trim(c)}
function trim(c){c=c.slice();while(c.length>1&&iz(c[c.length-1]))c.pop();if(!c.length)c=[Z];return c}
function deg(c){return c.length-1}
function ps(c,v){v=v||'x';var s='';for(var k=c.length-1;k>=0;k--){var a=c[k];if(iz(a))continue;var neg=a.n<0n,ab=F(neg?-a.n:a.n,a.d);
  var co=(k>0&&ab.n===1n&&ab.d===1n)?'':(ab.d===1n||k===0?fr(ab):'('+fr(ab)+')');
  var xs=k===0?'':k===1?v:v+sup(k);
  s+=(s?(neg?' − ':' + '):(neg?'−':''))+co+xs}
 return s||'0'}
function dif(c){var r=[];for(var k=1;k<c.length;k++)r.push(mul(c[k],F(BigInt(k))));return trim(r.length?r:[Z])}
function itg(c){var r=[Z];for(var k=0;k<c.length;k++)r.push(div(c[k],F(BigInt(k+1))));return trim(r)}
function ev(c,x){var r=Z;for(var k=c.length-1;k>=0;k--)r=add(mul(r,x),c[k]);return r}
function evf(c,x){var r=0;for(var k=c.length-1;k>=0;k--)r=r*x+num(c[k]);return r}
// a+b√t
function Q(a,b,t){return {a:a,b:b||Z,t:t||1n}}
function qa(x,y){return Q(add(x.a,y.a),add(x.b,y.b),x.t>1n?x.t:y.t)}
function qs(x,y){return Q(sub(x.a,y.a),sub(x.b,y.b),x.t>1n?x.t:y.t)}
function qm(x,y){var t=x.t>1n?x.t:y.t;return Q(add(mul(x.a,y.a),mul(mul(x.b,y.b),F(t))),add(mul(x.a,y.b),mul(x.b,y.a)),t)}
function qev(c,x){var r=Q(Z,Z,x.t);for(var k=c.length-1;k>=0;k--)r=qa(qm(r,x),Q(c[k],Z,x.t));return r}
function qf(x){return num(x.a)+num(x.b)*Math.sqrt(Number(x.t))}
function qabs(x){return qf(x)<0?Q(F(-x.a.n,x.a.d),F(-x.b.n,x.b.d),x.t):x}
function qstr(x){if(iz(x.b)||x.t===1n)return fr(add(x.a,mul(x.b,F(x.t===1n?1n:0n))));
 var D=x.a.d*x.b.d/bg(x.a.d,x.b.d),A=x.a.n*(D/x.a.d),B=x.b.n*(D/x.b.d);
 var bs=(B<0n?-B:B),rt=(bs===1n?'':bs.toString())+'√'+x.t;
 var s=A===0n?(B<0n?'−':'')+rt:(A<0n?'−':'')+(A<0n?-A:A)+(B<0n?' − ':' + ')+rt;
 return D===1n?s:(A===0n?s+'/'+D:'('+s+')/'+D)}
function sqf(n){// n>0 BigInt → [s,t] n=s²t
 var s=1n,t=n,p=2n;while(p*p<=t&&p<100000n){while(t%(p*p)===0n){t/=p*p;s*=p}p++}return [s,t]}
function divisors(n){n=n<0n?-n:n;var r=[];if(n>1000000000000n)return null;for(var i=1n;i*i<=n;i++){if(n%i===0n){r.push(i);if(i*i!==n)r.push(n/i)}}return r}
function intg(c){var L=1n;c.forEach(function(x){L=L*x.d/bg(L,x.d)});return c.map(function(x){return x.n*(L/x.d)})}
function synth(c,r){// c を (x−r) でわった商（余り0前提）
 var n=c.length-1,q=new Array(n),acc=Z;for(var k=n;k>=1;k--){acc=add(mul(acc,r),c[k]);q[k-1]=acc}return trim(q)}
// 実数解（重解は1つ）：{v,ex(Q or null)}
function roots(c){c=trim(c);var out=[];
 function push(v,ex){for(var i=0;i<out.length;i++)if(Math.abs(out[i].v-v)<1e-9)return;out.push({v:v,ex:ex})}
 var guard=0;
 while(deg(c)>=1&&guard++<10){
  if(iz(c[0])){push(0,Q(Z));c=trim(c.slice(1));continue}
  if(deg(c)===1){var r=div(F(-c[0].n,c[0].d),c[1]);push(num(r),Q(r));break}
  if(deg(c)===2){var a=c[2],b=c[1],cc=c[0],D=sub(mul(b,b),mul(F(4n),mul(a,cc)));
   if(D.n<0n)break;var p=div(F(-b.n,b.d),mul(F(2n),a));
   if(iz(D)){push(num(p),Q(p));break}
   var st=sqf(D.n*D.d),k=div(F(st[0],D.d),mul(F(2n),a));if(k.n<0n)k=F(-k.n,k.d);
   if(st[1]===1n){push(num(sub(p,k)),Q(sub(p,k)));push(num(add(p,k)),Q(add(p,k)))}
   else{var q1=Q(p,F(-k.n,k.d),st[1]),q2=Q(p,k,st[1]);push(qf(q1),q1);push(qf(q2),q2)}
   break}
  var I=intg(c),pd=divisors(I[0]),qd=divisors(I[I.length-1]),found=null;
  if(pd&&qd&&pd.length*qd.length<20000){outer:for(var i=0;i<pd.length;i++)for(var j=0;j<qd.length;j++)for(var s=-1n;s<=1n;s+=2n){var r2=F(s*pd[i],qd[j]);if(iz(ev(c,r2))){found=r2;break outer}}}
  if(found){push(num(found),Q(found));c=synth(c,found);continue}
  // 有理数解なし：数値で
  var m2=0;for(var k2=0;k2<c.length-1;k2++)m2=Math.max(m2,Math.abs(num(c[k2])/num(c[c.length-1])));var R=1+m2,N=20000,prev=evf(c,-R),px=-R;
  for(var i2=1;i2<=N;i2++){var x=-R+2*R*i2/N,y=evf(c,x);if(y===0){push(x,null)}else if(prev!==0&&(prev<0)!==(y<0)){var lo=px,hi=x;for(var it=0;it<80;it++){var md=(lo+hi)/2,ym=evf(c,md);if((ym<0)===(evf(c,lo)<0))lo=md;else hi=md}push((lo+hi)/2,null)}prev=y;px=x}
  break}
 out.sort(function(a,b){return a.v-b.v});return out}
function rs(r){return r.ex?qstr(r.ex):'約'+rd(r.v)}
var cur=null,shade=null,tan=null,crit=[];
function msg(id,t){$(id).textContent=t}
function run(){var w=$('fw');w.textContent='';['d1','d2','tr','ts','xr','xs','sr','ss','sw','tw'].forEach(function(i){$(i).innerHTML=''});
 var c=parse($('f').value);cur=c;shade=null;tan=null;crit=[];
 if(!c){w.textContent='f(x) は 2x^3-3x^2+1、x²−4x+3、(1/3)x^3−x のように入れてください（6次まで）。';draw();return}
 var d=dif(c),I=itg(c);
 $('d1').innerHTML='<div><b>'+ps(d)+'</b>f′(x)</div><div><b>'+ps(I)+(deg(I)>0||!iz(I[0])?' + C':'C')+'</b>∫f(x)dx</div>';
 var st=[];for(var k=c.length-1;k>=0;k--){if(iz(c[k]))continue;var t=[];t[k]=c[k];for(var j=0;j<k;j++)t[j]=Z;st.push('('+ps(t)+')′ ＝ '+ps(dif(t)))}
 $('d2').innerHTML='(xⁿ)′＝nxⁿ⁻¹ を1項ずつ：<br>'+st.join('、')+'<br>∫xⁿdx＝xⁿ⁺¹/(n+1)＋C（C は積分定数）';
 // 接線
 var a=P($('ta').value);
 if(!a){$('tw').textContent='接点の x 座標を入れてください。'}else{var fa=ev(c,a),m=ev(d,a),k0=sub(fa,mul(m,a));tan={a:num(a),fa:num(fa),m:num(m)};
  $('tr').innerHTML='<div class="big"><small>接線の方程式</small><b>y ＝ '+ps(trim([k0,m]))+'</b></div><div class="res"><div><b>'+fr(fa)+'</b>f('+fr(a)+')（接点の y）</div><div><b>'+fr(m)+'</b>f′('+fr(a)+')（傾き・微分係数）</div></div>';
  var ln=trim([k0,m]);
  $('ts').innerHTML='接点 ('+fr(a)+', '+fr(fa)+')、傾き f′('+fr(a)+')＝'+fr(m)+'<br>y − '+fp(fa)+' ＝ '+fp(m)+'(x − '+fp(a)+')<br>y ＝ '+ps(ln)+(iz(m)?'':'<br>法線（接点で直交）：'+(function(){var mn=div(F(-1n),m);return 'y ＝ '+ps(trim([sub(fa,mul(mn,a)),mn]))})())}
 // 増減
 if(deg(c)<=1){$('xr').innerHTML='<p class="note">'+(deg(c)===1?'1次関数なので f′(x)＝'+fr(c[1])+'（つねに'+(c[1].n>0n?'増加':'減少')+'）。極値はありません。':'定数なので増減も極値もありません。')+'</p>'}
 else{var cr=roots(d);crit=cr;var pts=[];cr.forEach(function(r){pts.push(r.v)});
  var mids=[];if(!pts.length)mids=[0];else{mids.push(pts[0]-1);for(var i=0;i<pts.length-1;i++)mids.push((pts[i]+pts[i+1])/2);mids.push(pts[pts.length-1]+1)}
  var sg=mids.map(function(x){return evf(d,x)>0?'+':'−'});
  var h1='<tr><th>x</th>',h2='<tr><th>f′(x)</th>',h3='<tr><th>f(x)</th>',ext=[];
  for(var i3=0;i3<mids.length;i3++){h1+='<td>…</td>';h2+='<td>'+sg[i3]+'</td>';h3+='<td class="ar">'+(sg[i3]==='+'?'↗':'↘')+'</td>';
   if(i3<cr.length){var r=cr[i3],fv=r.ex?qev(c,r.ex):null,fvf=fv?qf(fv):evf(c,r.v),kind=sg[i3]===sg[i3+1]?'':sg[i3]==='+'?'極大':'極小';
    h1+='<td><b>'+rs(r)+'</b></td>';h2+='<td>0</td>';h3+='<td>'+(kind?'<b>'+kind+'</b><br>':'')+(fv?qstr(fv):'≒'+rd(fvf))+'</td>';
    if(kind)ext.push(kind+'値 '+(fv?qstr(fv):'≒'+rd(fvf))+'（x＝'+rs(r)+'）'+(fv&&fv.t>1n&&!iz(fv.b)?' ≒ '+rd(fvf):''))}}
  $('xr').innerHTML='<div class="big"><small>極値</small><b style="font-size:20px">'+(ext.length?ext.join('<br>'):'なし')+'</b></div><div class="scroll"><table class="z">'+h1+'</tr>'+h2+'</tr>'+h3+'</tr></table></div>';
  $('xs').innerHTML='f′(x)＝'+ps(d)+(cr.length?' ＝ 0 を解くと x ＝ '+cr.map(rs).join('、'):'。f′(x)＝0 となる実数 x はありません')+'<br>f′(x) の符号が ＋→− で極大、−→＋ で極小。符号が変わらない所は極値ではありません。'+(cr.some(function(r){return !r.ex})?'<br>≒ は近似値です（有理数やルートの形で表せない解）。':'')}
 // 定積分
 var A=P($('ia').value),B=P($('ib').value);
 if(!A||!B){$('sw').textContent='a・b を入れてください（分数・小数可）。'}else{
  var FA=ev(I,A),FB=ev(I,B),val=sub(FB,FA);shade={a:num(A),b:num(B)};
  var lo=num(A)<num(B)?A:B,hi=num(A)<num(B)?B:A,rr=roots(c).filter(function(r){return r.v>num(lo)+1e-12&&r.v<num(hi)-1e-12});
  var pts2=[{v:num(lo),ex:Q(lo)}].concat(rr,[{v:num(hi),ex:Q(hi)}]),t=1n,ok=true;pts2.forEach(function(p){if(!p.ex)ok=false;else if(p.ex.t>1n&&!iz(p.ex.b)){if(t>1n&&t!==p.ex.t)ok=false;t=p.ex.t}});
  var area=ok?Q(Z,Z,t):null,areaf=0,pieces=[];
  for(var i4=0;i4<pts2.length-1;i4++){var p0=pts2[i4],p1=pts2[i4+1];if(ok){var dv=qs(qev(I,p1.ex),qev(I,p0.ex));area=qa(area,qabs(dv));pieces.push([qf(dv)<0,'∫['+qstr(p0.ex)+'→'+qstr(p1.ex)+']'])}
   else{var df=evf(I,p1.v)-evf(I,p0.v);areaf+=Math.abs(df);pieces.push([df<0,'∫['+rd(p0.v)+'→'+rd(p1.v)+']'])}}
  if(ok)areaf=qf(area);
  $('sr').innerHTML='<div class="res"><div><b>'+fr(val)+'</b>∫'+'<sub>'+fr(A)+'</sub><sup>'+fr(B)+'</sup> f(x)dx</div><div><b>'+(ok?qstr(area):'≒'+rd(areaf))+'</b>x軸との間の面積'+(ok&&area.t>1n&&!iz(area.b)?'<br>≒ '+rd(areaf):(ok&&val.d!==1n?'<br>≒ '+rd(areaf):''))+'</div></div>';
  $('ss').innerHTML='F(x)＝'+ps(I)+' とすると<br>∫ ＝ [F(x)] ＝ F('+fr(B)+') − F('+fr(A)+') ＝ '+fp(FB)+' − '+fp(FA)+' ＝ <b>'+fr(val)+'</b>'+(rr.length?'<br>x軸と x＝'+rr.map(rs).join('、')+' で交わるので、面積は区間ごとに分けて、下にある所は −∫ にして足します：<br>'+pieces.map(function(p,i){return (i?(p[0]?' − ':' + '):(p[0]?'−':''))+p[1]}).join('')+' ＝ '+(ok?qstr(area):'≒'+rd(areaf)):'<br>区間の中で x軸と交わらないので、面積は |'+fr(val)+'| ＝ '+fr(val.n<0n?F(-val.n,val.d):val))+(num(A)>num(B)?'<br>※ a＞b なので定積分は符号が逆になります（面積は正）。':'')}
 draw();
 var u=new URLSearchParams();u.set('f',$('f').value);u.set('t',$('ta').value);u.set('a',$('ia').value);u.set('b',$('ib').value);try{history.replaceState(null,'','?'+u.toString())}catch(e){}
}
function draw(){var cv=$('cv'),g=cv.getContext('2d'),W=cv.width,H=cv.height;g.clearRect(0,0,W,H);if(!cur)return;
 var xs=[0];crit.forEach(function(r){xs.push(r.v)});roots(cur).forEach(function(r){xs.push(r.v)});if(shade){xs.push(shade.a,shade.b)}if(tan)xs.push(tan.a);
 var x0=Math.min.apply(null,xs)-1.5,x1=Math.max.apply(null,xs)+1.5;if(x1-x0>40){x0=Math.max(x0,-20);x1=Math.min(x1,20)}
 var ys=[0];for(var i=0;i<=200;i++){ys.push(evf(cur,x0+(x1-x0)*i/200))}ys.sort(function(a,b){return a-b});var y0=Math.min(ys[0],0),y1=Math.max(ys[ys.length-1],0);
 if(y1-y0<1e-9){y0-=1;y1+=1}var pd=(y1-y0)*0.1;y0-=pd;y1+=pd;
 function X(x){return (x-x0)/(x1-x0)*W}function Y(y){return H-(y-y0)/(y1-y0)*H}
 g.strokeStyle='#ccd';g.lineWidth=1;g.beginPath();g.moveTo(0,Y(0));g.lineTo(W,Y(0));g.moveTo(X(0),0);g.lineTo(X(0),H);g.stroke();
 g.fillStyle='#888';g.font='20px sans-serif';g.fillText('x',W-18,Y(0)-6);g.fillText('y',X(0)+6,18);
 if(shade){var sa=Math.min(shade.a,shade.b),sb=Math.max(shade.a,shade.b);g.fillStyle='rgba(59,91,219,.18)';g.beginPath();g.moveTo(X(sa),Y(0));for(var j=0;j<=200;j++){var x=sa+(sb-sa)*j/200;g.lineTo(X(x),Y(evf(cur,x)))}g.lineTo(X(sb),Y(0));g.closePath();g.fill()}
 if(tan){g.strokeStyle='#e8590c';g.lineWidth=2;g.beginPath();g.moveTo(X(x0),Y(tan.fa+tan.m*(x0-tan.a)));g.lineTo(X(x1),Y(tan.fa+tan.m*(x1-tan.a)));g.stroke()}
 g.strokeStyle='#3b5bdb';g.lineWidth=3;g.beginPath();for(var k=0;k<=400;k++){var xx=x0+(x1-x0)*k/400,yy=Y(evf(cur,xx));yy=Math.max(-H,Math.min(2*H,yy));if(k)g.lineTo(X(xx),yy);else g.moveTo(X(xx),yy)}g.stroke();
 g.fillStyle='#c92a2a';crit.forEach(function(r){g.beginPath();g.arc(X(r.v),Y(evf(cur,r.v)),6,0,7);g.fill()});
 if(tan){g.fillStyle='#e8590c';g.beginPath();g.arc(X(tan.a),Y(tan.fa),6,0,7);g.fill()}
}
function q(){var u=new URLSearchParams(location.search);[['f','f'],['t','ta'],['a','ia'],['b','ib']].forEach(function(p){var v=u.get(p[0]);if(v&&v.length<80)$(p[1]).value=v})}
function evn(){try{if(window.gtag)gtag('event','bibun_calc',{kind:'all'})}catch(e){}}
$('go').onclick=function(){run();evn()};
['f','ta','ia','ib'].forEach(function(i){$(i).addEventListener('keydown',function(e){if(e.key==='Enter'){run();evn()}})});
$('cp').onclick=function(){try{navigator.clipboard.writeText(location.href);$('cp').textContent='コピーしました'}catch(e){}};
q();run();
window.__t={parse:parse,ps:ps,dif:dif,itg:itg,roots:roots,qstr:qstr,qev:qev,rs:rs};
})();
