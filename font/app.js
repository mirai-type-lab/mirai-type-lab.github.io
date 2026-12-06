(function(){
var $=function(i){return document.getElementById(i)};
var MM_IN=25.4;
function num(id){var s=String($(id).value).replace(/[０-９．－]/g,function(c){return String.fromCharCode(c.charCodeAt(0)-0xFEE0)}).replace(/[,\s]/g,'');var n=parseFloat(s);return isFinite(n)?n:NaN}
function f(n,d){if(!isFinite(n))return '-';var p=Math.pow(10,d);var r=Math.round(n*p)/p;return r.toLocaleString('ja-JP',{maximumFractionDigits:d})}
function toIn(v,u,b){switch(u){case 'pt':return v/72;case 'px':return v/96;case 'mm':return v/MM_IN;case 'q':return v*0.25/MM_IN;case 'in':return v;case 'em':return v*b/96;case 'pc':return v/100*b/96}return NaN}
var q=new URLSearchParams(location.search);
['v','u','b','dpi','lh','ls','w','h'].forEach(function(k){if(q.has(k))$(k).value=q.get(k)});
function calc(){
 var v=num('v'),u=$('u').value,b=num('b');
 if(!(b>0)){b=16}
 var ok=v>0;$('err').classList.toggle('hide',ok);
 var inch=ok?toIn(v,u,b):NaN,pt=inch*72,px=inch*96,mm=inch*MM_IN;
 $('o_pt').textContent=f(pt,2);$('o_px').textContent=f(px,2);$('o_mm').textContent=f(mm,3);
 $('o_q').textContent=f(mm/0.25,2);$('o_in').textContent=f(inch,4);$('o_em').textContent=f(px/b,3);
 $('o_pc').textContent=ok?(f(px/b*100,1)+'%'):'';
 $('pv').style.fontSize=ok?Math.min(Math.max(px,4),200)+'px':'16px';
 var dpi=num('dpi');$('o_dpx').textContent=(ok&&dpi>0)?('約'+f(inch*dpi,1)+'ピクセル'):'-';
 var lh=num('lh'),ls=num('ls')||0,w=num('w'),h=num('h');
 var lf=mm*lh;
 $('o_lf').textContent=(ok&&lh>0)?f(lf,2)+'mm':'-';
 $('o_lf2').textContent=(ok&&lh>0)?(f(pt*lh,1)+'pt・'+f(px*lh,1)+'px・'+f(lf/0.25,1)+'歯'):'';
 $('o_gap').textContent=(ok&&lh>0)?f(lf-mm,2)+'mm':'-';
 var cw=mm*(1+ls/100);var cpl=(ok&&w>0&&cw>0)?Math.floor(w/cw+1e-9):NaN;
 $('o_cpl').textContent=isFinite(cpl)?cpl+'字':'-';
 var lpp=(ok&&h>0&&lf>0)?Math.floor((h-mm)/lf+1e-9)+1:NaN;if(lpp<0)lpp=0;
 $('o_lpp').textContent=isFinite(lpp)?lpp+'行':'-';
 $('o_cpp').textContent=(isFinite(lpp)&&isFinite(cpl))?('約'+(lpp*cpl).toLocaleString('ja-JP')+'字／ページ'):'';
}
function table(){
 var r='<tr><th>pt</th><th class="r">px</th><th class="r">mm</th><th class="r">級</th><th>よく使う所（目安）</th></tr>';
 var use={6:'',7:'注意書き',8:'注釈・脚注',9:'雑誌の本文',10:'',10.5:'本文（Wordでよく使う）',11:'本文',12:'本文・レポート',14:'小見出し',16:'見出し',18:'見出し',20:'',24:'表題',28:'',32:'',36:'ポスターの見出し',48:'',72:'大きな掲示'};
 Object.keys(use).map(Number).sort(function(a,b){return a-b}).forEach(function(p){
  var inch=p/72;r+='<tr><td>'+p+'</td><td class="r">'+f(inch*96,2)+'</td><td class="r">'+f(inch*MM_IN,2)+'</td><td class="r">'+f(inch*MM_IN/0.25,1)+'</td><td>'+use[p]+'</td></tr>'});
 $('tb').innerHTML=r;
}
document.querySelectorAll('input,select').forEach(function(e){e.addEventListener('input',calc);e.addEventListener('change',calc)});
$('cp').addEventListener('click',function(){var p=new URLSearchParams();['v','u','b','dpi','lh','ls','w','h'].forEach(function(k){p.set(k,$(k).value)});var url=location.origin+location.pathname+'?'+p.toString();
 (navigator.clipboard?navigator.clipboard.writeText(url):Promise.reject()).then(function(){$('cp').textContent='コピーしました'},function(){prompt('このURLをコピーしてください',url)})});
table();calc();
})();
