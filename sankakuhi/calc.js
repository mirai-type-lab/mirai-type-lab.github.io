(function(){
function $(i){return document.getElementById(i)}
function z2h(s){return String(s).replace(/[０-９－ー−＋／．]/g,function(c){if(c==='－'||c==='ー'||c==='−')return '-';if(c==='＋')return '+';if(c==='／')return '/';if(c==='．')return '.';return String.fromCharCode(c.charCodeAt(0)-0xFEE0)})}
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){var t=a%b;a=b;b=t}return a}
function F(n,d){if(d===undefined)d=1;if(d<0){n=-n;d=-d}var g=gcd(n,d)||1;return {n:n/g,d:d/g}}
function P(s){s=z2h(s).replace(/[\s,]/g,'');var m;
 if(/^[+-]?\d+$/.test(s)){var v=Number(s);return Math.abs(v)<=1e4?F(v,1):null}
 if((m=s.match(/^([+-]?\d+)\/(\d+)$/))){var a=Number(m[1]),b=Number(m[2]);return (b&&Math.abs(a)<=1e4&&b<=1e4)?F(a,b):null}
 if((m=s.match(/^([+-]?)(\d*)\.(\d{1,4})$/))){var dd=Math.pow(10,m[3].length);var v2=Number((m[2]||'0')+m[3]);if(v2/dd>1e4)return null;return F((m[1]==='-'?-1:1)*v2,dd)}
 return null}
function sq(n){var k=1,m=n;for(var i=2;i*i<=m;i++){while(m%(i*i)===0){m/=i*i;k*=i}}return [k,m]}
function rd(v){if(Math.abs(v)<1e-12)v=0;return (Math.round(v*10000)/10000).toString().replace('-','−')}
// (p/q)√r を文字に
function R(p,q,r){if(p===0)return '0';var g=gcd(p,q);p/=g;q/=g;if(q<0){p=-p;q=-q}var sg=p<0?'−':'';p=Math.abs(p);var root=r===1?'':'√'+r;var top=(r===1?String(p):(p===1?root:p+root));return sg+(q===1?top:top+'/'+q)}
function Rv(p,q,r){return p/q*Math.sqrt(r)}
// 有名角の表（0〜360の30°・45°の倍数）
var EX={0:['0','1','0'],30:['1/2','√3/2','√3/3'],45:['√2/2','√2/2','1'],60:['√3/2','1/2','√3'],90:['1','0',null]};
function exact(a){a=((a%360)+360)%360;var ref,ss=1,cs=1,quad;
 if(a<=90){ref=a}else if(a<=180){ref=180-a;cs=-1}else if(a<=270){ref=a-180;ss=-1;cs=-1}else{ref=360-a;ss=-1}
 if(!(ref in EX))return null;var e=EX[ref];
 function sg(v,s){if(v===null)return null;if(v==='0')return '0';return (s<0?'−':'')+v}
 var t=e[2]===null?null:sg(e[2],ss*cs);return {sin:sg(e[0],ss),cos:sg(e[1],cs),tan:t,ref:ref}}
function fr(x){return x.d===1?String(x.n).replace('-','−'):String(x.n).replace('-','−')+'/'+x.d}
// 1. 角度→値
function one(){var a=Number(z2h($('ad').value).replace(/\s/g,''));var w=$('aw');w.textContent='';$('as').innerHTML='';$('ar').innerHTML='';
 if(!isFinite(a)||Math.abs(a)>36000){w.textContent='角度は −36000〜36000 の数で入れてください。';return}
 var r=a*Math.PI/180,sv=Math.sin(r),cv=Math.cos(r),e=exact(a),na=((a%360)+360)%360;
 var tv=Math.abs(cv)<1e-12?null:sv/cv;
 var st=[];
 if(na!==a)st.push('θ＝'+rd(a)+'° は 360° の整数倍をのぞくと '+rd(na)+'°（同じ値）');
 if(na>90&&na<=180)st.push(rd(na)+'° は第2象限：sin は＋、cos・tan は−。180°−θ＝'+rd(180-na)+'° を使う（sin(180°−θ)＝sinθ、cos(180°−θ)＝−cosθ、tan(180°−θ)＝−tanθ）');
 else if(na>180&&na<=270)st.push(rd(na)+'° は第3象限：sin・cos は−、tan は＋。θ−180°＝'+rd(na-180)+'° を使う');
 else if(na>270)st.push(rd(na)+'° は第4象限：cos は＋、sin・tan は−。360°−θ＝'+rd(360-na)+'° を使う');
 var rad=F(Math.round(a*1000),180000);var piS=(Math.abs(a*1000-Math.round(a*1000))<1e-9)?(rad.n===0?'0':(rad.n===1?'':rad.n===-1?'−':String(rad.n).replace('-','−'))+'π'+(rad.d===1?'':'/'+rad.d)):'';
 st.push('弧度法：'+rd(a)+'° ＝ '+(piS?piS+' ≒ ':'')+rd(r)+' ラジアン');
 $('as').innerHTML=st.join('<br>');
 function cell(n,ex,v){return '<div>'+n+'<b>'+(v===null?'なし':(ex?ex:rd(v)))+'</b>'+(v!==null&&ex&&ex.indexOf('√')>=0?'≒ '+rd(v):(v===null?'（cos＝0）':(ex?'':'近似値')))+'</div>'}
 $('ar').innerHTML=cell('sin '+rd(a)+'°',e&&e.sin,sv)+cell('cos '+rd(a)+'°',e&&e.cos,cv)+cell('tan '+rd(a)+'°',e&&e.tan,tv)+'<div>sin²＋cos²<b>1</b>たしかめ：'+rd(sv*sv+cv*cv)+'</div>';
}
// 2. 1つの値から残り（0°≦θ≦180°）
function two(){var k=$('tk').value,x=P($('tv').value),w=$('tw');w.textContent='';$('ts').innerHTML='';$('tr').innerHTML='';
 if(!x){w.textContent='値は整数・分数（例 1/3）・小数で入れてください。';return}
 var n=x.n,d=x.d,v=n/d,st=[],res;
 if(k==='sin'){
  if(v<0||v>1){w.textContent='0°≦θ≦180° では 0 ≦ sinθ ≦ 1 です。';return}
  var N=d*d-n*n,D=d*d;st.push('sin²θ＋cos²θ＝1 より cos²θ ＝ 1 − ('+fr(x)+')² ＝ '+fr(F(N,D)));
  var q=sq(N*D);// cos=√(N/D)=√(ND)/D
  var cP=N===0?0:q[0],cQ=D,cR=N===0?1:q[1];var cs=R(cP,cQ,cR);
  st.push(N===0?'cosθ ＝ 0':'cosθ ＝ ±√('+fr(F(N,D))+') ＝ ±'+cs+'（θ が鋭角なら＋、鈍角なら−）');
  var rows=[];
  if(N===0){st.push('cosθ＝0 なので θ＝90°、tanθ はなし');rows.push(['90°',fr(x),'0','なし'])}
  else{ // tan = (n/d)/(cP√cR/cQ)= n*cQ*√cR/(d*cP*cR)
   var tA=R(n*cQ,d*cP*cR,cR);st.push('tanθ ＝ sinθ / cosθ ＝ ('+fr(x)+') ÷ (±'+cs+') ＝ ±'+tA+(cR>1?'（分母を有理化）':''));
   var th=Math.asin(v)*180/Math.PI;
   rows.push([rd(th)+'°（鋭角）',fr(x),cs,tA]);
   if(n!==0)rows.push([rd(180-th)+'°（鈍角）',fr(x),'−'+cs,'−'+tA]);else rows.push(['180°',fr(x),'−1','0'])}
  res=rows}
 else if(k==='cos'){
  if(v<-1||v>1){w.textContent='−1 ≦ cosθ ≦ 1 です。';return}
  var N2=d*d-n*n,D2=d*d;st.push('sin²θ ＝ 1 − ('+fr(x)+')² ＝ '+fr(F(N2,D2))+'、0°≦θ≦180° では sinθ ≧ 0');
  var q2=N2===0?[0,1]:sq(N2*D2),ss=R(q2[0],D2,q2[1]);st.push('sinθ ＝ √('+fr(F(N2,D2))+') ＝ '+ss);
  var tt;if(n===0){tt='なし';st.push('cosθ＝0 なので tanθ はなし（θ＝90°）')}
  else{ // tan=(q0√q1/D2)/(n/d)=q0*d√q1/(D2*n)
   tt=N2===0?'0':R(q2[0]*d,D2*n,q2[1]);st.push('tanθ ＝ sinθ / cosθ ＝ '+ss+' ÷ ('+fr(x)+') ＝ '+tt+(n<0?'（cos が負なので θ は鈍角）':''))}
  res=[[rd(Math.acos(v)*180/Math.PI)+'°',ss,fr(x),tt]]}
 else{
  var M=d*d+n*n;st.push('1 ＋ tan²θ ＝ 1/cos²θ より cos²θ ＝ 1 ÷ (1 ＋ ('+fr(x)+')²) ＝ '+fr(F(d*d,M)));
  var q3=sq(M);// cos=±d/√M = ±d*√q1/(q0*q1)
  var sgn=n<0?-1:1;var cA=R(sgn*d,q3[0]*q3[1],q3[1]);
  st.push(n<0?'tanθ が負なので θ は鈍角、cosθ ＜ 0':(n===0?'tanθ＝0 なので θ＝0° または 180°':'tanθ が正なので θ は鋭角、cosθ ＞ 0'));
  st.push('cosθ ＝ '+(n===0?'±1（0° なら 1、180° なら −1）':cA));var sA=R(Math.abs(n),q3[0]*q3[1],q3[1]);st.push('sinθ ＝ tanθ × cosθ ＝ '+sA);
  if(n===0)res=[['0°','0','1','0'],['180°','0','−1','0']];
  else{var th3=Math.atan(v)*180/Math.PI;if(th3<0)th3+=180;res=[[rd(th3)+'°',sA,cA,fr(x)]]}}
 $('ts').innerHTML=st.join('<br>');
 $('tr').innerHTML='<table class="h"><tr><th>θ</th><th>sinθ</th><th>cosθ</th><th>tanθ</th></tr>'+res.map(function(r){return '<tr><td>'+r.join('</td><td>')+'</td></tr>'}).join('')+'</table>';
}
// 3. 値→角度（0°≦θ≦180° / 0°≦θ＜360°）
function three(){var k=$('ek').value,x=P($('ev').value),rg=$('er').value,w=$('ew');w.textContent='';$('es').innerHTML='';
 if(!x){w.textContent='値は整数・分数・小数で入れてください（√ の値は近似値で、例 0.8660）。';return}
 var v=x.n/x.d,ans=[],lim=rg==='180'?180:360;
 if((k==='sin'||k==='cos')&&(v<-1||v>1)){w.textContent='sin・cos は −1 から 1 の間です。解なし。';return}
 var base=k==='sin'?Math.asin(v):k==='cos'?Math.acos(v):Math.atan(v);base=base*180/Math.PI;
 var cand=k==='sin'?[base,180-base]:k==='cos'?[base,360-base]:[base,base+180];
 cand.forEach(function(c){c=((c%360)+360)%360;c=Math.round(c*1e6)/1e6;if(c<lim+1e-9&&!(lim===180&&k==='tan'&&false)&&ans.indexOf(c)<0&&(lim===360?c<360:c<=180))ans.push(c)});
 if(k==='sin'&&lim===180&&v<0)ans=[];
 ans.sort(function(a,b){return a-b});
 var nice=ans.every(function(a){return Math.abs(a-Math.round(a))<1e-6});
 $('es').innerHTML=(ans.length?ans.map(function(a){return 'θ ＝ '+rd(a)+'°'}).join('、'):'解なし（この範囲には無い）')+'<br><small>'+(k==='sin'?'sinθ は y 座標：単位円で y＝'+fr(x)+' の点を探す':k==='cos'?'cosθ は x 座標：単位円で x＝'+fr(x)+' の点を探す':'tanθ は傾き：原点を通る傾き '+fr(x)+' の直線と単位円の交点')+(nice?'':'（角度は近似値）')+'</small>';
}
function table(){var h='<table class="h"><tr><th>θ</th><th>sinθ</th><th>cosθ</th><th>tanθ</th><th>ラジアン</th></tr>';
 [0,30,45,60,90,120,135,150,180,210,225,240,270,300,315,330,360].forEach(function(a){var e=exact(a),rad=F(a,180);
  h+='<tr><td>'+a+'°</td><td>'+e.sin+'</td><td>'+e.cos+'</td><td>'+(e.tan===null?'なし':e.tan)+'</td><td>'+(a===0?'0':((rad.n===1?'':rad.n)+'π'+(rad.d===1?'':'/'+rad.d)))+'</td></tr>'});
 $('tb').innerHTML=h+'</table>'}
function q(){var u=new URLSearchParams(location.search);if(u.get('a'))$('ad').value=u.get('a');if(u.get('k')&&/^(sin|cos|tan)$/.test(u.get('k')))$('tk').value=u.get('k');if(u.get('v'))$('tv').value=u.get('v')}
$('ago').onclick=one;$('tgo').onclick=two;$('ego').onclick=three;
['ad'].forEach(function(i){$(i).addEventListener('keydown',function(e){if(e.key==='Enter')one()})});
q();table();one();two();three();
})();
