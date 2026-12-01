(function(){
'use strict';
var $=function(id){return document.getElementById(id);};
var cv=$('cv'),ctx=cv.getContext('2d');
var PAL=[
['#2a5bd7','#e8743b','#19a979','#d0021b','#945ecf','#f1c40f','#13a4b4','#e8578e','#6c8893','#8a5a2b'],
['#7aa6e8','#f4a582','#8fd3b6','#f28e8e','#c3a6e8','#f7d774','#88d4dc','#f4b3cc','#b7c4ca','#d2b48c'],
['#0b2e6f','#163f8f','#2a5bd7','#4f7de0','#7a9de8','#a4bdf0','#c8d7f6','#dfe8fa','#5a6f9a','#2f4370'],
['#111111','#555555','#888888','#bbbbbb','#333333','#777777','#aaaaaa','#dddddd','#444444','#999999']];
var KEY='mtl-graph-v1';
function num(s){if(s==null)return NaN;s=String(s).trim().replace(/[，,　\s¥￥円%％]/g,'').replace(/[０-９．－]/g,function(c){return c==='．'?'.':c==='－'?'-':String.fromCharCode(c.charCodeAt(0)-0xFEE0);}).replace(/^−/,'-');if(s===''||!/^-?\d*\.?\d+(e-?\d+)?$/i.test(s))return NaN;return parseFloat(s);}
function parse(t){
var lines=t.split(/\r?\n/).map(function(l){return l.replace(/\s+$/,'');}).filter(function(l){return l.trim()!=='';});
var rows=lines.map(function(l){
if(l.indexOf('\t')>=0)return l.split('\t');
if(/[,，]/.test(l)&&!/^\s*[\d.,]+\s*$/.test(l)){var p=l.split(/[,，]/);return p;}
var m=l.trim().split(/[ 　]+/);if(m.length>1)return m;return [l];});
var head=null;
if(rows.length>1){var r0=rows[0];var allNum=r0.slice(1).length>0&&r0.slice(1).every(function(c){return !isNaN(num(c));});if(!allNum)head=r0;}
var body=head?rows.slice(1):rows;
var ncol=0;body.forEach(function(r){ncol=Math.max(ncol,r.length-1);});ncol=Math.max(1,Math.min(ncol,8));
var items=[];
body.forEach(function(r){
// 1列だけで数なら、項目名は番号
if(r.length===1){var v=num(r[0]);if(!isNaN(v))items.push({l:String(items.length+1),v:[v]});return;}
var vs=[];for(var i=1;i<=ncol;i++)vs.push(r[i]===undefined?NaN:num(r[i]));
if(vs.every(function(x){return isNaN(x);}))return;
items.push({l:r[0].trim()||String(items.length+1),v:vs.map(function(x){return isNaN(x)?0:x;})});});
var names=[];for(var i=1;i<=ncol;i++)names.push(head&&head[i]?head[i].trim():(ncol>1?'系列'+i:''));
return {items:items,names:names};}
function fmt(v){var a=Math.abs(v);var d=a>=100||Number.isInteger(v)?0:a>=1?2:3;return v.toLocaleString('ja-JP',{maximumFractionDigits:d});}
function nice(max){if(max<=0)return 1;var e=Math.pow(10,Math.floor(Math.log10(max)));var f=max/e;var s=f<=1?1:f<=2?2:f<=5?5:10;return s*e;}
function ticks(lo,hi){var span=hi-lo||1;var st=nice(span/5);var a=Math.floor(lo/st)*st,b=Math.ceil(hi/st)*st;var out=[];for(var x=a;x<=b+st/2;x+=st)out.push(Math.round(x/st)*st);return out;}
function txt(s,x,y,size,col,align,bold,base){ctx.font=(bold?'700 ':'')+size+'px "Hiragino Sans","Noto Sans JP",sans-serif';ctx.fillStyle=col;ctx.textAlign=align||'left';ctx.textBaseline=base||'middle';ctx.fillText(s,x,y);}
function fit(s,w,size){ctx.font=size+'px "Hiragino Sans","Noto Sans JP",sans-serif';if(ctx.measureText(s).width<=w)return s;while(s.length>1&&ctx.measureText(s+'…').width>w)s=s.slice(0,-1);return s+'…';}
function contrast(hex){var r=parseInt(hex.substr(1,2),16),g=parseInt(hex.substr(3,2),16),b=parseInt(hex.substr(5,2),16);return (r*299+g*587+b*114)/1000>150?'#222':'#fff';}
function draw(){
var o=state();save(o);
var sz=$('size').value.split('x');cv.width=+sz[0];cv.height=+sz[1];var W=cv.width,H=cv.height;
ctx.fillStyle='#fff';ctx.fillRect(0,0,W,H);
var d=parse($('data').value);var t=o.t;var unit=$('unit').value;var pal=PAL[+$('pal').value];
var items=d.items.slice();
if($('sort').checked&&t!=='line')items.sort(function(a,b){return b.v[0]-a.v[0];});
var top=40;var title=$('title').value.trim();
if(title){txt(fit(title,W-80,44),W/2,58,44,'#222','center',true);top=110;}
var msg='';
if(!items.length){txt('データを入れるとここにグラフが出ます',W/2,H/2,32,'#999','center');$('msg').textContent='';$('tbl').innerHTML='';return;}
var ns=d.names.length;
if(t==='pie'||t==='donut'){
var pos=items.filter(function(it){return it.v[0]>0;});
if(pos.length<items.length)msg='0以下の数（'+(items.length-pos.length)+'件）は円グラフに入れていません。';
if(ns>1)msg+=(msg?' ':'')+'円グラフは「'+(d.names[0]||'1列目')+'」の列だけを使っています。';
var sum=pos.reduce(function(s,it){return s+it.v[0];},0);
var legW=Math.min(W*0.42,460);var cx=(W-legW)/2+10,cy=top+(H-top)/2-10;var R=Math.min((W-legW)/2-40,(H-top)/2-40);
if(sum<=0){txt('0より大きい数がありません',W/2,H/2,32,'#999','center');}else{
var a=-Math.PI/2;
pos.forEach(function(it,i){var ang=it.v[0]/sum*Math.PI*2;var c=pal[i%pal.length];
ctx.beginPath();ctx.moveTo(cx,cy);ctx.arc(cx,cy,R,a,a+ang);ctx.closePath();ctx.fillStyle=c;ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=3;ctx.stroke();
var p=it.v[0]/sum*100;var mid=a+ang/2;var rr=t==='donut'?R*0.78:R*0.64;
if(p>=4&&($('pct').checked||$('val').checked)){var lab=$('pct').checked?p.toFixed(1)+'%':fmt(it.v[0])+unit;txt(lab,cx+Math.cos(mid)*rr,cy+Math.sin(mid)*rr,p>=10?30:24,contrast(c),'center',true);}
a+=ang;});
if(t==='donut'){ctx.beginPath();ctx.arc(cx,cy,R*0.55,0,Math.PI*2);ctx.fillStyle='#fff';ctx.fill();txt('合計',cx,cy-24,26,'#666','center');txt(fmt(sum)+unit,cx,cy+18,40,'#222','center',true);}
var lx=W-legW,lh=Math.min(56,(H-top-40)/pos.length),ly=cy-lh*pos.length/2+lh/2,fs=Math.max(16,Math.min(28,lh*0.55));
pos.forEach(function(it,i){var y=ly+i*lh;ctx.fillStyle=pal[i%pal.length];ctx.fillRect(lx,y-fs/2,fs,fs);
var s=it.l;var extra=[];if($('val').checked)extra.push(fmt(it.v[0])+unit);if($('pct').checked)extra.push((it.v[0]/sum*100).toFixed(1)+'%');
txt(fit(s+(extra.length?'　'+extra.join('・'):''),legW-fs-30,fs),lx+fs+10,y,fs,'#333','left');});}
table(items,d.names,unit,true);
}else{
var series=[];for(var k=0;k<ns;k++)series.push(k);
var vals=[];items.forEach(function(it){if(t==='stack'){var p=0,n=0;it.v.forEach(function(x){if(x>0)p+=x;else n+=x;});vals.push(p,n);}else it.v.forEach(function(x){vals.push(x);});});
var lo=Math.min(0,Math.min.apply(null,vals)),hi=Math.max(0,Math.max.apply(null,vals));if(hi===lo)hi=lo+1;
var tk=ticks(lo,hi);lo=tk[0];hi=tk[tk.length-1];
var legH=ns>1?50:0;var horiz=t==='hbar';
ctx.font='22px sans-serif';var maxLab=0;items.forEach(function(it){maxLab=Math.max(maxLab,ctx.measureText(it.l).width);});
var tkW=0;tk.forEach(function(v){tkW=Math.max(tkW,ctx.measureText(fmt(v)).width);});
var L,R2=W-40,T=top+legH,B;
if(horiz){L=Math.min(Math.max(80,maxLab+30),W*0.32);B=H-60;}else{L=Math.max(70,tkW+30);B=H-80;}
if(unit)txt('（'+unit+'）',L-10,horiz?B+20:T-18,20,'#666','right');
if(ns>1){var lxx=L;series.forEach(function(k){ctx.fillStyle=pal[k%pal.length];ctx.fillRect(lxx,top+8,22,22);var nm=d.names[k];txt(nm,lxx+30,top+19,22,'#333');ctx.font='22px sans-serif';lxx+=ctx.measureText(nm).width+70;});}
function sc(v){return horiz?L+(v-lo)/(hi-lo)*(R2-L):B-(v-lo)/(hi-lo)*(B-T);}
ctx.lineWidth=1;
tk.forEach(function(v){var p=sc(v);ctx.strokeStyle=v===0?'#888':'#e3e7ef';ctx.beginPath();if(horiz){ctx.moveTo(p,T);ctx.lineTo(p,B);}else{ctx.moveTo(L,p);ctx.lineTo(R2,p);}ctx.stroke();
if(horiz)txt(fmt(v),p,B+20,20,'#666','center');else txt(fmt(v),L-10,p,20,'#666','right');});
var n=items.length;var band=(horiz?(B-T):(R2-L))/n;var lfs=Math.max(14,Math.min(24,band*0.5));
var showV=$('val').checked;var sumAll=items.reduce(function(s,it){return s+it.v[0];},0);var showP=$('pct').checked&&ns===1&&t!=='line'&&items.every(function(it){return it.v[0]>=0;})&&sumAll>0;
items.forEach(function(it,i){var c0=(horiz?T:L)+band*i+band/2;
if(horiz)txt(fit(it.l,L-20,lfs),L-10,c0,lfs,'#333','right');
else{var lb=fit(it.l,Math.max(band-6,40),lfs);if(band<60&&n>8){ctx.save();ctx.translate(c0,B+12);ctx.rotate(-Math.PI/4);txt(fit(it.l,90,lfs),0,0,lfs,'#333','right');ctx.restore();}else txt(lb,c0,B+24,lfs,'#333','center');}
if(t==='line')return;
var z=sc(0);
if(t==='stack'){var bw=band*0.62,pp=0,nn=0;it.v.forEach(function(x,k){var a0=x>=0?pp:nn,a1=a0+x;if(x>=0)pp=a1;else nn=a1;var p0=sc(a0),p1=sc(a1);ctx.fillStyle=pal[k%pal.length];
ctx.fillRect(c0-bw/2,Math.min(p0,p1),bw,Math.abs(p1-p0));
if(showV&&Math.abs(p1-p0)>26&&x!==0)txt(fmt(x),c0,(p0+p1)/2,Math.min(22,bw*0.4),contrast(pal[k%pal.length]),'center',true);});
if(showV)txt(fmt(pp+nn)+unit,c0,sc(pp)-16,20,'#333','center',true);return;}
var g=band*0.72/ns;
it.v.forEach(function(x,k){var col=pal[(ns>1?k:i)%pal.length];var off=c0-band*0.36+g*k+g/2;var p=sc(x);ctx.fillStyle=col;
if(horiz){ctx.fillRect(Math.min(z,p),off-g*0.45,Math.abs(p-z),g*0.9);}else{ctx.fillRect(off-g*0.45,Math.min(z,p),g*0.9,Math.abs(p-z));}
var lab=[];if(showV)lab.push(fmt(x));if(showP)lab.push((x/sumAll*100).toFixed(1)+'%');
if(lab.length){var s=lab.join(' / ');var fsz=Math.max(14,Math.min(22,horiz?g*0.6:g*0.45+8));
if(horiz)txt(s,x>=0?p+8:p-8,off,fsz,'#333',x>=0?'left':'right',true);else txt(s,off,x>=0?p-14:p+14,fsz,'#333','center',true);}});});
if(t==='line'){series.forEach(function(k){var col=pal[k%pal.length];ctx.strokeStyle=col;ctx.lineWidth=4;ctx.beginPath();
items.forEach(function(it,i){var x=L+band*i+band/2,y=sc(it.v[k]);if(i)ctx.lineTo(x,y);else ctx.moveTo(x,y);});ctx.stroke();
items.forEach(function(it,i){var x=L+band*i+band/2,y=sc(it.v[k]);ctx.beginPath();ctx.arc(x,y,7,0,Math.PI*2);ctx.fillStyle='#fff';ctx.fill();ctx.lineWidth=3;ctx.strokeStyle=col;ctx.stroke();
if(showV&&n<=24)txt(fmt(it.v[k]),x,y-22,Math.max(14,Math.min(20,band*0.4)),col,'center',true);});});}
ctx.strokeStyle='#888';ctx.lineWidth=2;ctx.beginPath();if(horiz){ctx.moveTo(L,T);ctx.lineTo(L,B);}else{ctx.moveTo(L,B);ctx.lineTo(R2,B);}ctx.stroke();
table(items,d.names,unit,ns===1);
}
txt('mirai-type-lab.github.io/graph',W-16,H-14,16,'#bbb','right',false,'alphabetic');
$('msg').textContent=msg;}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function table(items,names,unit,withPct){
var ns=names.length;var h='<table><tr><th>項目</th>';
names.forEach(function(nm,k){h+='<th>'+esc(nm||'数')+'</th>';});
var sum=items.reduce(function(s,it){return s+it.v[0];},0);var pc=withPct&&sum>0&&items.every(function(it){return it.v[0]>=0;});
if(pc)h+='<th>割合</th>';h+='</tr>';
items.forEach(function(it){h+='<tr><td>'+esc(it.l)+'</td>';it.v.forEach(function(x){h+='<td>'+fmt(x)+esc(unit)+'</td>';});if(pc)h+='<td>'+(it.v[0]/sum*100).toFixed(1)+'%</td>';h+='</tr>';});
h+='<tr><th>合計</th>';for(var k=0;k<ns;k++){var s=items.reduce(function(a,it){return a+it.v[k];},0);h+='<th style="text-align:right">'+fmt(s)+esc(unit)+'</th>';}
if(pc)h+='<th style="text-align:right">100%</th>';h+='</tr></table>';
if(items.length)h+='<p class="note">平均 '+fmt(sum/items.length)+esc(unit)+'・いちばん大きい '+esc(items.reduce(function(a,b){return b.v[0]>a.v[0]?b:a;}).l)+'（'+fmt(Math.max.apply(null,items.map(function(i){return i.v[0];})))+esc(unit)+'）・'+items.length+'項目</p>';
$('tbl').innerHTML=h;}
function state(){var t=document.querySelector('input[name=t]:checked').value;return {t:t,data:$('data').value,title:$('title').value,unit:$('unit').value,pct:$('pct').checked,val:$('val').checked,sort:$('sort').checked,pal:$('pal').value,size:$('size').value};}
function save(o){try{localStorage.setItem(KEY,JSON.stringify(o));}catch(e){}}
function load(){try{var o=JSON.parse(localStorage.getItem(KEY)||'null');if(!o)return;$('data').value=o.data;$('title').value=o.title;$('unit').value=o.unit;$('pct').checked=o.pct;$('val').checked=o.val;$('sort').checked=o.sort;$('pal').value=o.pal;$('size').value=o.size;var r=document.querySelector('input[name=t][value="'+o.t+'"]');if(r)r.checked=true;}catch(e){}}
var tm;function later(){clearTimeout(tm);tm=setTimeout(draw,150);}
['data','title','unit'].forEach(function(id){$(id).addEventListener('input',later);});
['pct','val','sort','pal','size'].forEach(function(id){$(id).addEventListener('change',draw);});
document.querySelectorAll('input[name=t]').forEach(function(r){r.addEventListener('change',draw);});
function fname(){var s=($('title').value.trim()||'graph').replace(/[\\\/:*?"<>|\s]+/g,'_').slice(0,40);return s+'.png';}
$('bPng').onclick=function(){cv.toBlob(function(b){var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=fname();document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},500);});if(window.gtag)gtag('event','graph_png',{type:state().t});};
$('bCopy').onclick=function(){if(!navigator.clipboard||!window.ClipboardItem){$('msg').textContent='このブラウザは画像のコピーに対応していません。「PNGで保存」を使ってください。';return;}
cv.toBlob(function(b){navigator.clipboard.write([new ClipboardItem({'image/png':b})]).then(function(){$('msg').textContent='画像をコピーしました。';},function(){$('msg').textContent='コピーできませんでした。「PNGで保存」を使ってください。';});});};
$('bClear').onclick=function(){$('data').value='';$('title').value='';draw();$('data').focus();};
load();draw();
})();
