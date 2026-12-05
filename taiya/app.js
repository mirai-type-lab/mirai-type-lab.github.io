(function(){
var $=function(i){return document.getElementById(i)};
function od(w,a,r){return r*25.4+2*w*a/100}
function f1(x){return (Math.round(x*10)/10).toFixed(1)}
function fill(p,w,a,r){
 var W=$(p+'w'),A=$(p+'a'),R=$(p+'r'),i,h='';
 for(i=125;i<=355;i+=10)h+='<option>'+i+'</option>';W.innerHTML=h;h='';
 for(i=25;i<=85;i+=5)h+='<option>'+i+'</option>';A.innerHTML=h;h='';
 for(i=10;i<=24;i++)h+='<option>'+i+'</option>';R.innerHTML=h;
 W.value=w;A.value=a;R.value=r}
function get(p){return [+$(p+'w').value,+$(p+'a').value,+$(p+'r').value]}
function parse(s){var m=String(s).replace(/[０-９]/g,function(c){return String.fromCharCode(c.charCodeAt(0)-65248)}).match(/(\d{3})\s*[\/／]\s*(\d{2})\s*Z?R?F?\s*[RrＲ-]\s*(\d{2})/);
 if(!m)return null;var w=+m[1],a=+m[2],r=+m[3];if(w%10!=5||a%5||r<10||r>24)return null;return [w,a,r]}
function calc(){
 var A=get('a'),B=get('b'),da=od(A[0],A[1],A[2]),db=od(B[0],B[1],B[2]),d=(db-da)/da*100,
 ha=A[0]*A[1]/100,hb=B[0]*B[1]/100,ca=Math.PI*da,cb=Math.PI*db;
 $('cmp').innerHTML='<div>いまの外径<b>'+f1(da)+'mm</b>側面 '+f1(ha)+'mm・1回転 '+Math.round(ca)+'mm</div>'+
 '<div>新しい外径<b>'+f1(db)+'mm</b>側面 '+f1(hb)+'mm・1回転 '+Math.round(cb)+'mm</div>'+
 '<div>外径の差<b class="'+(d>0?'up':d<0?'dn':'')+'">'+(d>0?'+':'')+f1(db-da)+'mm</b>'+(d>0?'+':'')+d.toFixed(2)+'%</div>'+
 '<div>車高の変化<b>'+(db>da?'+':'')+f1((db-da)/2)+'mm</b>半径の差（目安）</div>'+
 '<div>1kmで回る数<b>'+Math.round(1e6/ca)+'→'+Math.round(1e6/cb)+'</b>回転</div>'+
 '<div>幅の差<b>'+(B[0]>=A[0]?'+':'')+(B[0]-A[0])+'mm</b>'+A[2]+'→'+B[2]+'インチ</div>';
 var h='<thead><tr><th>速度計の表示</th><th class="r">実際の速度（目安）</th><th class="r">差</th></tr></thead><tbody>';
 [30,40,50,60,80,100].forEach(function(v){var t=v*db/da;h+='<tr><td>'+v+'km/h</td><td class="r">'+f1(t)+'km/h</td><td class="r">'+(t>=v?'+':'')+f1(t-v)+'</td></tr>'});
 $('spd').innerHTML=h+'</tbody>';
 $('wn').textContent=Math.abs(d)>3?'外径が3%以上かわります。速度計のずれ・車体への当たりが大きくなりやすいので、取付の前にタイヤ店・整備工場で確かめてください。':(B[0]-A[0]>=30?'幅が30mm以上広くなります。フェンダーやサスペンションへの当たりを確かめてください。':'');
 cand(A,da)}
function cand(A,da){
 var tol=+$('tol').value,rows=[];
 for(var r=A[2]-1;r<=A[2]+3;r++){if(r<10||r>24)continue;
  for(var w=A[0]-10;w<=A[0]+30;w+=10)for(var a=25;a<=80;a+=5){
   var d=(od(w,a,r)-da)/da*100;if(Math.abs(d)<=tol)rows.push([w,a,r,od(w,a,r),d])}}
 rows.sort(function(x,y){return x[2]-y[2]||Math.abs(x[4])-Math.abs(y[4])});
 var h='<thead><tr><th>サイズ</th><th class="r">外径</th><th class="r">差</th></tr></thead><tbody>',last=0;
 rows.forEach(function(x){var me=x[0]==A[0]&&x[1]==A[1]&&x[2]==A[2];
  h+='<tr'+(me?' class="nx"':'')+'><td><a href="#" data-s="'+x[0]+'/'+x[1]+'R'+x[2]+'">'+x[0]+'/'+x[1]+'R'+x[2]+'</a>'+(me?'（いま）':x[2]>A[2]?'（+'+(x[2]-A[2])+'インチ）':x[2]<A[2]?'（−1インチ）':'')+'</td><td class="r">'+f1(x[3])+'</td><td class="r">'+(x[4]>=0?'+':'')+x[4].toFixed(2)+'%</td></tr>'});
 $('cand').innerHTML=rows.length?h+'</tbody>':'<tr><td>この範囲には候補がありません。範囲を広げてください。</td></tr>'}
function hy(){
 var L=['145/80R13','155/65R14','155/80R13','165/55R15','165/65R14','175/65R15','185/60R15','185/65R15','195/65R15','205/55R16','205/60R16','215/45R17','215/55R17','215/60R16','225/45R18','225/55R18','225/65R17','235/55R18','235/60R18','245/40R19','265/65R17'];
 var h='<thead><tr><th>サイズ</th><th class="r">外径</th><th class="r">側面の高さ</th></tr></thead><tbody>';
 L.forEach(function(s){var p=parse(s);h+='<tr><td>'+s+'</td><td class="r">'+f1(od(p[0],p[1],p[2]))+'mm</td><td class="r">'+f1(p[0]*p[1]/100)+'mm</td></tr>'});
 $('hy').innerHTML=h+'</tbody>'}
function setFrom(p,s){var x=parse(s);if(!x)return false;$(p+'w').value=x[0];$(p+'a').value=x[1];$(p+'r').value=x[2];return true}
fill('a',205,55,16);fill('b',215,45,17);
var q=new URLSearchParams(location.search);if(q.get('a'))setFrom('a',q.get('a'));if(q.get('b'))setFrom('b',q.get('b'));
['aw','aa','ar','bw','ba','br','tol'].forEach(function(i){$(i).addEventListener('change',calc)});
$('t1').addEventListener('input',function(){if(setFrom('a',this.value))calc()});
$('t2').addEventListener('input',function(){if(setFrom('b',this.value))calc()});
$('cand').addEventListener('click',function(e){var s=e.target.getAttribute('data-s');if(s){e.preventDefault();setFrom('b',s);calc();window.scrollTo({top:0,behavior:'smooth'});
 if(window.gtag)gtag('event','taiya_pick',{size:s})}});
calc();hy();
window._ty={od:od,parse:parse};
})();
