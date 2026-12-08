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
function rd(v){return (Math.round(v*10000)/10000).toString().replace('-','−')}
function sq(n){var k=1,m=n;for(var i=2;i*i<=m;i++){while(m%(i*i)===0){m/=i*i;k*=i}}return [k,m]}
var SYM={lt:'＜',le:'≦',gt:'＞',ge:'≧'},FLIP={lt:'gt',le:'ge',gt:'lt',ge:'le'};
function cmp0(v,op){return op==='lt'?v<0:op==='le'?v<=0:op==='gt'?v>0:v>=0}
// 区間 {lo:{t,v,inc}|null, hi:{...}|null} / {all:1} / {none:1} / {pts:[...]}（点の除外/ただ1点）
function pt(x){return {t:s(x),v:val(x)}}
function itxt(I){if(I.none)return '解なし';if(I.all)return 'すべての実数';if(I.only)return 'x ＝ '+I.only.t;if(I.except)return 'x ≠ '+I.except.t+'（'+I.except.t+' 以外のすべての実数）';
 if(I.out)return 'x '+(I.out[0].inc?'≦':'＜')+' '+I.out[0].t+'、 '+I.out[1].t+' '+(I.out[1].inc?'≦':'＜')+' x';
 if(I.lo&&I.hi)return I.lo.t+' '+(I.lo.inc?'≦':'＜')+' x '+(I.hi.inc?'≦':'＜')+' '+I.hi.t;
 if(I.lo)return 'x '+(I.lo.inc?'≧':'＞')+' '+I.lo.t;return 'x '+(I.hi.inc?'≦':'＜')+' '+I.hi.t}
function read(ids,w){var v=ids.map(function(i){return P($(i).value)});if(v.some(function(x){return x===null})){$(w).textContent='整数・分数（1/2）・小数（0.5）を入れてください（±10万まで）。';return null}return v}
function lin(a,b,op,c,d,st,tag){var k=sub(a,c),r=sub(d,b);tag=tag||'';
 st.push(tag+'x の項を左、数を右へ：'+(isZ(k)?'0':poly(F(0),k,F(0)))+' '+SYM[op]+' '+s(r));
 if(isZ(k)){var okk=cmp0(-val(r),op);st.push(tag+'x が消えた：0 '+SYM[op]+' '+s(r)+' は '+(okk?'いつも正しい → すべての実数':'成り立たない → 解なし'));return okk?{all:1}:{none:1}}
 var x=div(r,k),o=op;
 if(k.n<0){o=FLIP[op];st.push(tag+'両辺を '+sp(k)+' でわる。<b>負の数でわるので不等号の向きが逆</b>：x '+SYM[o]+' '+s(x))}
 else if(!(k.n===1&&k.d===1))st.push(tag+'両辺を '+s(k)+' でわる（正の数なので向きはそのまま）：x '+SYM[o]+' '+s(x));
 var p=pt(x);p.inc=(o==='le'||o==='ge');return (o==='gt'||o==='ge')?{lo:p,hi:null}:{lo:null,hi:p}}
function inter(A,B){if(A.none||B.none)return {none:1};if(A.all)return B;if(B.all)return A;
 var lo=A.lo,hi=A.hi;
 if(B.lo&&(!lo||B.lo.v>lo.v||(B.lo.v===lo.v&&!B.lo.inc)))lo=B.lo;
 if(B.hi&&(!hi||B.hi.v<hi.v||(B.hi.v===hi.v&&!B.hi.inc)))hi=B.hi;
 if(lo&&hi){if(lo.v>hi.v)return {none:1};if(lo.v===hi.v)return (lo.inc&&hi.inc)?{only:lo}:{none:1}}
 return {lo:lo,hi:hi}}
// 数直線（SVG）
function line(id,sets){var svg=$(id),W=640,vs=[];sets.forEach(function(I){['lo','hi','only','except'].forEach(function(k){if(I[k])vs.push(I[k].v)});if(I.out)vs.push(I.out[0].v,I.out[1].v)});
 var mn=vs.length?Math.min.apply(null,vs):0,mx=vs.length?Math.max.apply(null,vs):0;var pad=(mx-mn)||Math.max(2,Math.abs(mn));mn-=pad*0.6;mx+=pad*0.6;
 function X(v){return 30+(v-mn)/(mx-mn)*(W-60)}
 var H=sets.length*30+56,yb=H-32,o='';svg.setAttribute('viewBox','0 0 '+W+' '+H);
 o+='<line x1="20" y1="'+yb+'" x2="'+(W-14)+'" y2="'+yb+'" stroke="#555" stroke-width="1.5"/><path d="M'+(W-14)+' '+yb+' l-8 -5 v10z" fill="#555"/>';
 var lab={};var cols=['#3b5bdb','#e8590c','#2b8a3e'];
 sets.forEach(function(I,n){var y=yb-16-n*30,c=sets.length>1&&n===sets.length-1?'#2b8a3e':cols[n%2];
  function seg(a,b){o+='<line x1="'+a+'" y1="'+y+'" x2="'+b+'" y2="'+y+'" stroke="'+c+'" stroke-width="'+(n===sets.length-1&&sets.length>1?6:4)+'" stroke-linecap="butt" opacity=".85"/>'}
  function dot(p){var x=X(p.v);o+='<line x1="'+x+'" y1="'+y+'" x2="'+x+'" y2="'+yb+'" stroke="#bbb" stroke-dasharray="3 3"/><circle cx="'+x+'" cy="'+y+'" r="8" fill="'+(p.inc?c:'#fff')+'" stroke="'+c+'" stroke-width="2"/>';lab[p.t]=x}
  if(I.all)seg(20,W-20);
  else if(I.lo||I.hi){seg(I.lo?X(I.lo.v):20,I.hi?X(I.hi.v):W-20);if(I.lo)dot(I.lo);if(I.hi)dot(I.hi)}
  else if(I.out){seg(20,X(I.out[0].v));seg(X(I.out[1].v),W-20);dot(I.out[0]);dot(I.out[1])}
  else if(I.except){seg(20,W-20);dot({t:I.except.t,v:I.except.v,inc:false})}
  else if(I.only){dot({t:I.only.t,v:I.only.v,inc:true})}
  else if(I.none){o+='<text x="'+W/2+'" y="'+(y+4)+'" text-anchor="middle" font-size="22" fill="#c92a2a">解なし</text>'}});
 Object.keys(lab).forEach(function(t){o+='<text x="'+lab[t]+'" y="'+(H-4)+'" text-anchor="middle" font-size="22" fill="#222">'+t+'</text>'});
 svg.innerHTML=o}
var sent=0;function ga(){if(sent)return;sent=1;try{gtag('event','futoushiki_calc')}catch(e){}}
function lk(){$('lw').textContent='';var v=read(['la','lb','lc','ld'],'lw');if(!v){$('lr').textContent='—';return}var op=$('lo').value,st=[];
 $('lq').textContent=poly(F(0),v[0],v[1])+' '+SYM[op]+' '+poly(F(0),v[2],v[3]);
 var I=lin(v[0],v[1],op,v[2],v[3],st);$('lr').textContent=itxt(I);$('ls').innerHTML=st.join('<br>');line('ln',[I]);ga()}
function sk(){$('sw').textContent='';var v=read(['aa','ab','ac','ad','ba','bb','bc','bd'],'sw');if(!v){$('sr').textContent='—';return}var st=[],o1=$('ao').value,o2=$('bo').value;
 var A=lin(v[0],v[1],o1,v[2],v[3],st,'① '),r1=itxt(A);st.push('① の答え：'+r1);
 var B=lin(v[4],v[5],o2,v[6],v[7],st,'② '),r2=itxt(B);st.push('② の答え：'+r2);
 var I=inter(A,B);st.push('2つの重なり（数直線の緑）：'+itxt(I));
 $('sq').textContent='① '+poly(F(0),v[0],v[1])+' '+SYM[o1]+' '+poly(F(0),v[2],v[3])+'　② '+poly(F(0),v[4],v[5])+' '+SYM[o2]+' '+poly(F(0),v[6],v[7]);
 $('sr').textContent=itxt(I);$('ss').innerHTML=st.join('<br>');line('sn',[A,B,I]);ga()}
function qk(){$('qw').textContent='';var v=read(['qa','qb','qc'],'qw');if(!v){$('qr').textContent='—';return}var a=v[0],b=v[1],c=v[2],op=$('qo').value,st=[];
 $('qq').textContent=poly(a,b,c)+' '+SYM[op]+' 0';
 if(isZ(a)){$('qw').textContent='a が 0 なので1次不等式です（上の 1. で計算しました）。';var I0=lin(F(0),c,op,neg(b),F(0),st);$('qr').textContent=itxt(I0);$('qs').innerHTML=st.join('<br>');line('qn',[I0]);ga();return}
 if(a.n<0){a=neg(a);b=neg(b);c=neg(c);op=FLIP[op];st.push('x² の係数を正にするため両辺に −1 をかける（向きが逆）：'+poly(a,b,c)+' '+SYM[op]+' 0')}
 var D=sub(mul(b,b),mul(F(4),mul(a,c)));st.push('判別式 D ＝ b² − 4ac ＝ '+sp(b)+'² − 4×'+sp(a)+'×'+sp(c)+' ＝ '+s(D));
 var inc=(op==='le'||op==='ge'),big=(op==='gt'||op==='ge'),I;
 if(D.n<0){st.push('D ＜ 0 なので '+poly(a,b,c)+' ＝ 0 は実数の解がなく、グラフ（下に凸）はいつも x軸より上：式の値はいつも正');I=big?{all:1}:{none:1}}
 else if(D.n===0){var r=div(neg(b),mul(F(2),a)),p=pt(r);st.push('D ＝ 0 なので解は x ＝ −b/2a ＝ '+s(r)+' の1つ（重解）。式 ＝ '+(a.n===1&&a.d===1?'':s(a))+'(x '+(r.n>0?'− '+s(r):r.n<0?'＋ '+s(neg(r)):'')+')² で、x ＝ '+s(r)+' のとき 0、ほかは正');
  I=op==='gt'?{except:p}:op==='ge'?{all:1}:op==='lt'?{none:1}:{only:p}}
 else{var Dn=D.n*D.d,den=D.d,r0=Math.round(Math.sqrt(Dn)),p1,p2,two=mul(F(2),a);
  if(r0*r0===Dn){var sD=F(r0,den),x1=div(sub(neg(b),sD),two),x2=div(add(neg(b),sD),two);p1=pt(x1);p2=pt(x2);st.push('ax²＋bx＋c ＝ 0 を解く：x ＝ (−b ± √D)/2a ＝ ('+s(neg(b))+' ± '+s(sD)+')/'+s(two)+' → α ＝ '+p1.t+'、β ＝ '+p2.t)}
  else{var km=sq(Dn),A=div(neg(b),two),B=div(F(km[0],den),two),Bt=(B.n===1?'':String(B.n))+'√'+km[1]+(B.d===1?'':'/'+B.d),vA=val(A),vB=val(B)*Math.sqrt(km[1]);
   p1={t:(isZ(A)?'−':s(A)+' − ')+Bt,v:vA-vB};p2={t:(isZ(A)?'':s(A)+' ＋ ')+Bt,v:vA+vB};
   st.push('ax²＋bx＋c ＝ 0 を解の公式で：x ＝ '+(isZ(A)?'':s(A)+' ')+'± '+Bt+' → α ＝ '+p1.t+'（≒ '+rd(p1.v)+'）、β ＝ '+p2.t+'（≒ '+rd(p2.v)+'）')}
  p1.inc=inc;p2.inc=inc;
  if(big){I={out:[p1,p2]};st.push('グラフ（下に凸）が x軸より'+(inc?'上か x軸上':'上')+'になるのは α の左側と β の右側（外側）')}
  else{I={lo:p1,hi:p2};st.push('グラフ（下に凸）が x軸より'+(inc?'下か x軸上':'下')+'になるのは α と β の間（内側）')}}
 $('qr').textContent=itxt(I);$('qs').innerHTML=st.join('<br>');line('qn',[I]);ga()}
$('lgo').onclick=lk;$('sgo').onclick=sk;$('qgo').onclick=qk;
[['la','lb','lc','ld',lk],['aa','ab','ac','ad','ba','bb','bc','bd',sk],['qa','qb','qc',qk]].forEach(function(g){var fn=g.pop();g.forEach(function(i){$(i).addEventListener('keydown',function(e){if(e.key==='Enter')fn()})})});
['lo','ao','bo','qo'].forEach(function(i){$(i).addEventListener('change',function(){({lo:lk,ao:sk,bo:sk,qo:qk})[i]()})});
try{var u=new URLSearchParams(location.search);['a','b','c'].forEach(function(k){if(u.get(k)!==null)$('q'+k).value=u.get(k)});if(u.get('op')&&SYM[u.get('op')])$('qo').value=u.get('op')}catch(e){}
sent=1;lk();sk();qk();sent=0;
})();
