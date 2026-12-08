(function(){
function $(i){return document.getElementById(i)}
function z2h(s){return String(s).replace(/[０-９－ー−＋／．]/g,function(c){if(c==='－'||c==='ー'||c==='−')return '-';if(c==='＋')return '+';if(c==='／')return '/';if(c==='．')return '.';return String.fromCharCode(c.charCodeAt(0)-0xFEE0)})}
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){var t=a%b;a=b;b=t}return a}
function F(n,d){if(d===undefined)d=1;if(d<0){n=-n;d=-d}var g=gcd(n,d)||1;return {n:n/g,d:d/g}}
function add(x,y){return F(x.n*y.d+y.n*x.d,x.d*y.d)}
function sub(x,y){return F(x.n*y.d-y.n*x.d,x.d*y.d)}
function mul(x,y){return F(x.n*y.n,x.d*y.d)}
function div(x,y){return F(x.n*y.d,x.d*y.n)}
function neg(x){return F(-x.n,x.d)}
function isZ(x){return x.n===0}
function val(x){return x.n/x.d}
function ok(x){return Math.abs(x.n)<=9e12&&Math.abs(x.d)<=9e12}
function P(s){s=z2h(s).replace(/[\s,]/g,'');var m;
 if(/^[+-]?\d+$/.test(s)){var v=Number(s);return Math.abs(v)<=1e5?F(v,1):null}
 if((m=s.match(/^([+-]?\d+)\/(\d+)$/))){var a=Number(m[1]),b=Number(m[2]);return (b&&Math.abs(a)<=1e5&&b<=1e5)?F(a,b):null}
 if((m=s.match(/^([+-]?)(\d*)\.(\d{1,4})$/))){var dd=Math.pow(10,m[3].length);var v2=Number((m[2]||'0')+m[3]);if(v2/dd>1e5)return null;return F((m[1]==='-'?-1:1)*v2,dd)}
 return null}
function s(x){var t=(x.d===1?String(Math.abs(x.n)):Math.abs(x.n)+'/'+x.d);return (x.n<0?'−':'')+t}
function sp(x){return x.n<0?'('+s(x)+')':s(x)}
function term(k,v,first){if(isZ(k))return '';var neg=k.n<0,ak=F(Math.abs(k.n),k.d),cs=(ak.n===1&&ak.d===1&&v)?'':s(ak);return (first?(neg?'−':''):(neg?' − ':' ＋ '))+cs+v}
function poly(a,b,c){var p=[[a,'x²'],[b,'x'],[c,'']].filter(function(x){return !isZ(x[0])});if(!p.length)return '0';return p.map(function(x,i){return term(x[0],x[1],i===0)}).join('')}
function xp(p){return isZ(p)?'x':'(x '+(p.n>0?'− '+s(p):'＋ '+s(neg(p)))+')'}
function vform(a,p,q){var A=(a.n===1&&a.d===1)?'':(a.n===-1&&a.d===1)?'−':s(a);var t=A+xp(p)+'²';if(!isZ(q))t+=(q.n<0?' − '+s(neg(q)):' ＋ '+s(q));return 'y ＝ '+t}
function rd(v){return (Math.round(v*10000)/10000).toString().replace('-','−')}
function sq(n){var k=1,m=n;for(var i=2;i*i<=m;i++){while(m%(i*i)===0){m/=i*i;k*=i}}return [k,m]}
function roots(a,b,c){var D=sub(mul(b,b),mul(F(4),mul(a,c)));var out={D:D};
 if(D.n<0){out.txt='なし（判別式 D＝'+s(D)+' ＜ 0 で x軸と交わらない）';return out}
 if(D.n===0){var r=div(neg(b),mul(F(2),a));out.txt='x ＝ '+s(r)+'（D＝0 で x軸に接する）';out.list=[r];return out}
 var Dn=D.n*D.d,den=D.d,r0=Math.round(Math.sqrt(Dn));
 if(r0*r0===Dn){var sD=F(r0,den);var r1=div(sub(neg(b),sD),mul(F(2),a)),r2=div(add(neg(b),sD),mul(F(2),a));if(val(r1)>val(r2)){var t=r1;r1=r2;r2=t}out.txt='x ＝ '+s(r1)+'、'+s(r2);out.list=[r1,r2];return out}
 // 無理数：(−b ± √D)/(2a) を k√m で
 var km=sq(Dn);var two=mul(F(2),a);// √D = k√m / den
 var A=div(neg(b),two),B=div(F(km[0],den),two);if(B.n<0)B=neg(B);
 var Bt=(B.n===1?'':String(B.n))+'√'+km[1]+(B.d===1?'':'/'+B.d);
 var vA=val(A),vB=val(B)*Math.sqrt(km[1]);
 out.txt='x ＝ '+(isZ(A)?'':s(A)+' ')+'± '+Bt+'（≒ '+rd(vA-vB)+'、'+rd(vA+vB)+'）';return out}
function f(a,b,c,x){return add(add(mul(a,mul(x,x)),mul(b,x)),c)}
function read(ids,w){var v=ids.map(function(i){return P($(i).value)});if(v.some(function(x){return x===null})){$(w).textContent='整数・分数（1/2）・小数（0.5）を入れてください（±10万まで）。';return null}return v}
function clr(r,q,st,w){$(r).textContent='—';$(q).textContent='';$(st).innerHTML='';$(w).textContent=''}
function hk(){clr('hr','hq','hs','hw');var v=read(['ha','hb','hc'],'hw');if(!v)return;var a=v[0],b=v[1],c=v[2];
 if(isZ(a)){$('hw').textContent='a が 0 だと2次関数ではありません（1次関数）。「比例・反比例・1次関数」のページへ。';return}
 var p=div(neg(b),mul(F(2),a)),q=sub(c,div(mul(b,b),mul(F(4),a)));if(!ok(p)||!ok(q)){$('hw').textContent='数が大きすぎます。';return}
 var ba=div(b,a),h=div(ba,F(2)),st=[];
 $('hq').textContent='y ＝ '+poly(a,b,c)+' ＝';
 if(a.n===1&&a.d===1){st.push('① x² ＋ '+(isZ(ba)?'0':s(ba))+'x の部分：(x の係数の半分)＝'+s(h)+' を使う')}
 else st.push('① a＝'+s(a)+' でくくる：y ＝ '+s(a)+'{x² '+(ba.n<0?'− '+s(neg(ba)):'＋ '+s(ba))+'x} '+(isZ(c)?'':(c.n<0?'− '+s(neg(c)):'＋ '+s(c))));
 if(!isZ(b)){var h2=mul(h,h);st.push('② x の係数の半分 '+s(h)+' を使い、x²'+(ba.n<0?' − ':' ＋ ')+s(F(Math.abs(ba.n),ba.d))+'x ＝ (x '+(h.n<0?'− '+s(neg(h)):'＋ '+s(h))+')² − '+s(h2));
  st.push('③ y ＝ '+(a.n===1&&a.d===1?'':s(a))+'(x '+(h.n<0?'− '+s(neg(h)):'＋ '+s(h))+')² − '+sp(a)+'×'+s(h2)+(isZ(c)?'':' ＋ '+sp(c))+' ＝ '+vform(a,p,q).slice(4))}
 else st.push('② x の項が0なので、そのまま '+vform(a,p,q));
 $('hr').textContent=vform(a,p,q);
 var R=roots(a,b,c);
 $('hres').innerHTML='<div>頂点<b>('+s(p)+', '+s(q)+')</b></div><div>軸<b>x ＝ '+s(p)+'</b></div><div>グラフの向き<b>'+(a.n>0?'下に凸（∪）':'上に凸（∩）')+'</b></div><div>'+(a.n>0?'最小値':'最大値')+'<b>'+s(q)+'（x＝'+s(p)+'）</b></div><div>y軸との交点<b>(0, '+s(c)+')</b></div><div>判別式 D<b>'+s(R.D)+'</b></div>';
 st.push('x軸との交点（y＝0）：'+R.txt);
 $('hs').innerHTML=st.join('<br>');draw(a,b,c,p,q);ga()}
function draw(a,b,c,p,q){var cv=$('cv');if(!cv||!cv.getContext)return;var W=cv.width,H=cv.height,g=cv.getContext('2d');g.clearRect(0,0,W,H);
 var pv=val(p),qv=val(q),span=Math.max(3,Math.abs(pv)*0.6+3,Math.sqrt(Math.abs(6/val(a)))*1.2);var x0=pv-span,x1=pv+span;
 var ys=[],i,N=200;for(i=0;i<=N;i++){var x=x0+(x1-x0)*i/N;ys.push(val(a)*x*x+val(b)*x+val(c))}
 var y0=Math.min.apply(null,ys.concat([0,qv])),y1=Math.max.apply(null,ys.concat([0,qv]));if(y1-y0<1){y1+=1;y0-=1}var pad=(y1-y0)*0.08;y0-=pad;y1+=pad;
 var X=function(x){return (x-x0)/(x1-x0)*W},Y=function(y){return H-(y-y0)/(y1-y0)*H};
 g.strokeStyle='#bbb';g.lineWidth=1;g.beginPath();if(x0<0&&x1>0){g.moveTo(X(0),0);g.lineTo(X(0),H)}g.moveTo(0,Y(0));g.lineTo(W,Y(0));g.stroke();
 g.setLineDash([4,4]);g.strokeStyle='#8aa0e0';g.beginPath();g.moveTo(X(pv),0);g.lineTo(X(pv),H);g.stroke();g.setLineDash([]);
 g.strokeStyle='#3b5bdb';g.lineWidth=2;g.beginPath();for(i=0;i<=N;i++){var xx=x0+(x1-x0)*i/N;if(i)g.lineTo(X(xx),Y(ys[i]));else g.moveTo(X(xx),Y(ys[i]))}g.stroke();
 g.fillStyle='#c92a2a';g.beginPath();g.arc(X(pv),Y(qv),4,0,7);g.fill();g.fillStyle='#222';g.font='12px sans-serif';g.fillText('頂点('+s(p)+', '+s(q)+')',Math.min(X(pv)+6,W-110),Math.max(Y(qv)+(val(a)>0?16:-8),12))}
function mm(){clr('mr','mq','ms','mw');var v=read(['ma','mb','mc','m1','m2'],'mw');if(!v)return;var a=v[0],b=v[1],c=v[2],l=v[3],r=v[4];
 if(isZ(a)){$('mw').textContent='a が 0 だと2次関数ではありません。';return}
 if(val(l)>val(r)){var t=l;l=r;r=t}
 var p=div(neg(b),mul(F(2),a)),q=sub(c,div(mul(b,b),mul(F(4),a)));
 var fl=f(a,b,c,l),fr=f(a,b,c,r),st=[];
 st.push('① 平方完成：'+vform(a,p,q)+'（頂点 ('+s(p)+', '+s(q)+')、軸 x＝'+s(p)+'）');
 st.push('② はしの値：x＝'+s(l)+' のとき y＝'+s(fl)+'、x＝'+s(r)+' のとき y＝'+s(fr));
 var cand=[[l,fl],[r,fr]],inside=val(p)>=val(l)&&val(p)<=val(r);
 if(inside){cand.push([p,q]);st.push('③ 軸 x＝'+s(p)+' は範囲 '+s(l)+' ≦ x ≦ '+s(r)+' の中にある → 頂点の y＝'+s(q)+' も候補')}
 else st.push('③ 軸 x＝'+s(p)+' は範囲の外 → はしの2つだけで決まる');
 var mx=cand.reduce(function(A,B){return val(B[1])>val(A[1])?B:A}),mn=cand.reduce(function(A,B){return val(B[1])<val(A[1])?B:A});
 function at(V){return cand.filter(function(x){return val(x[1])===val(V)}).map(function(x){return 'x＝'+s(x[0])}).filter(function(t,i,arr){return arr.indexOf(t)===i}).join('、')}
 $('mq').textContent='y ＝ '+poly(a,b,c)+'（'+s(l)+' ≦ x ≦ '+s(r)+'）';
 $('mr').textContent='最大値 '+s(mx[1])+'／最小値 '+s(mn[1]);
 st.push('→ 最大値 '+s(mx[1])+'（'+at(mx[1])+'）、最小値 '+s(mn[1])+'（'+at(mn[1])+'）');
 $('ms').innerHTML=st.join('<br>');ga()}
function vp(){clr('vr','vq','vs','vw');var v=read(['vp','vq2','vx','vy'],'vw');if(!v)return;var p=v[0],q=v[1],x=v[2],y=v[3];
 var dx=sub(x,p);if(isZ(dx)){$('vw').textContent='通る点の x が頂点の x と同じだと a が決まりません。別の点を入れてください。';return}
 var a=div(sub(y,q),mul(dx,dx));if(isZ(a)){$('vw').textContent='通る点の y が頂点の y と同じなので、2次関数になりません（a＝0）。';return}
 var b=mul(F(-2),mul(a,p)),c=add(mul(a,mul(p,p)),q),st=[];
 st.push('① 頂点が ('+s(p)+', '+s(q)+') なので y ＝ a'+xp(p)+'²'+(isZ(q)?'':(q.n<0?' − '+s(neg(q)):' ＋ '+s(q))));
 st.push('② ('+s(x)+', '+s(y)+') を代入：'+s(y)+' ＝ a×('+s(x)+' − '+sp(p)+')²'+(isZ(q)?'':' ＋ '+sp(q))+' → '+s(sub(y,q))+' ＝ '+s(mul(dx,dx))+'a → a ＝ '+s(a));
 st.push('③ 展開：y ＝ '+poly(a,b,c));
 $('vq').textContent='頂点 ('+s(p)+', '+s(q)+')・点 ('+s(x)+', '+s(y)+') を通る';$('vr').textContent=vform(a,p,q);$('vs').innerHTML=st.join('<br>');ga()}
var sent=0;function ga(){if(sent)return;sent=1;try{gtag('event','nijikansu_calc')}catch(e){}}
$('hgo').onclick=hk;$('mgo').onclick=mm;$('vgo').onclick=vp;
[['ha','hb','hc',hk],['ma','mb','mc','m1','m2',mm],['vp','vq2','vx','vy',vp]].forEach(function(g){var fn=g.pop();g.forEach(function(i){$(i).addEventListener('keydown',function(e){if(e.key==='Enter')fn()})})});
try{var u=new URLSearchParams(location.search);['a','b','c'].forEach(function(k){if(u.get(k)!==null){$('h'+k).value=u.get(k);$('m'+k).value=u.get(k)}});if(u.get('from')!==null)$('m1').value=u.get('from');if(u.get('to')!==null)$('m2').value=u.get('to')}catch(e){}
sent=1;hk();mm();vp();sent=0;
})();
