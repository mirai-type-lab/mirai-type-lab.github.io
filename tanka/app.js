(function(){
var U={g:['w',1,'g'],kg:['w',1000,'g'],ml:['v',1,'ml'],L:['v',1000,'ml'],ko:['n',1,'個'],mai:['n',1,'枚'],hon:['n',1,'本'],m:['l',1,'m'],roll:['n',1,'ロール'],kai:['n',1,'回分']};
var UL=[['g','g'],['kg','kg'],['ml','ml'],['L','L'],['ko','個'],['mai','枚'],['hon','本'],['roll','ロール'],['m','m'],['kai','回分']];
var GN={w:'重さ（g）',v:'量（ml）',n:'数',l:'長さ（m）'};
var box=document.getElementById('items');
var defs=[['大きい袋',398,1,'kg',1],['小さい袋',158,300,'g',1],['3個パック',248,120,'g',3]];
var n=0;
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function add(d){
 if(n>=6)return;n++;
 d=d||['商品'+n,'','','g',1];
 var el=document.createElement('div');el.className='it';
 el.innerHTML='<h3>'+n+'つめ</h3><div class="row">'+
 '<label>名前<input class="nm" value="'+esc(d[0])+'"></label>'+
 '<label>値段（円）<input class="pr" value="'+d[1]+'" inputmode="decimal"></label>'+
 '<label>内容量<input class="qt" value="'+d[2]+'" inputmode="decimal"></label>'+
 '<label>単位<select class="un">'+UL.map(function(u){return '<option value="'+u[0]+'"'+(u[0]==d[3]?' selected':'')+'>'+u[1]+'</option>'}).join('')+'</select></label>'+
 '<label>入数（パックの数）<input class="ir" value="'+d[4]+'" inputmode="numeric"></label>'+
 '<label>値段は<select class="tx"><option value="0">税込</option><option value="8">税抜（8%）</option><option value="10">税抜（10%）</option></select></label>'+
 '<label>ポイント還元（%）<input class="pt" value="0" inputmode="decimal"></label>'+
 '</div>';
 box.appendChild(el);
 el.addEventListener('input',calc);el.addEventListener('change',calc);
}
function num(v){v=String(v).replace(/[０-９．]/g,function(c){return String.fromCharCode(c.charCodeAt(0)-0xFEE0)}).replace(/[,，円\s]/g,'');var x=parseFloat(v);return isFinite(x)?x:NaN}
function f(x,d){return x.toLocaleString('ja-JP',{minimumFractionDigits:d,maximumFractionDigits:d})}
function calc(){
 var its=[].map.call(box.querySelectorAll('.it'),function(el){
  var pr=num(el.querySelector('.pr').value),qt=num(el.querySelector('.qt').value),ir=num(el.querySelector('.ir').value)||1;
  var u=U[el.querySelector('.un').value],tx=+el.querySelector('.tx').value,pt=num(el.querySelector('.pt').value)||0;
  if(!(pr>0)||!(qt>0)||ir<=0)return null;
  var price=Math.round(pr*(1+tx/100)*100)/100; // 税込
  var eff=price*(1-Math.min(Math.max(pt,0),100)/100);
  var base=qt*u[1]*ir;
  return {nm:el.querySelector('.nm').value||'(名前なし)',price:price,eff:eff,pt:pt,g:u[0],unit:u[2],base:base,per:eff/base};
 });
 var groups={};its.forEach(function(it){if(it){(groups[it.g]=groups[it.g]||[]).push(it)}});
 var html='',bestTxt='',note='';
 Object.keys(groups).forEach(function(g){
  var a=groups[g];var min=Math.min.apply(null,a.map(function(x){return x.per}));
  var unitBase=(g=='w'||g=='v')?100:1,ul=(g=='w'||g=='v')?'100'+a[0].unit:'1'+(new Set(a.map(function(x){return x.unit})).size==1?a[0].unit:'つ');
  html+='<tr><th colspan="4">'+GN[g]+'で比べる</th></tr><tr><th>名前</th><th class="r">払う額</th><th class="r">'+ul+'あたり</th><th class="r">いちばん安い物と</th></tr>';
  a.slice().sort(function(x,y){return x.per-y.per}).forEach(function(x){
   var b=x.per===min,diff=(x.per/min-1)*100;
   html+='<tr class="'+(b?'best':'')+'"><td>'+esc(x.nm)+'</td><td class="r">'+f(x.eff,0)+'円'+(x.pt>0?'<br><small>ポイント後</small>':'')+'</td><td class="r">'+f(x.per*unitBase,2)+'円</td><td class="r">'+(b?'いちばんお得':'+'+f(diff,1)+'%')+'</td></tr>';
  });
  var best=a.filter(function(x){return x.per===min});
  if(!bestTxt&&a.length>1){bestTxt=best.map(function(x){return x.nm}).join('・');
   var sec=a.map(function(x){return x.per}).filter(function(p){return p>min});
   if(sec.length){var s=Math.min.apply(null,sec);note=ul+'あたり '+f(min*unitBase,2)+'円。次に安い物より '+f((1-min/s)*100,1)+'% 安い（同じ量なら '+f((s-min)*best[0].base,0)+'円の差）。'}else{note='単価は同じです。'}}
 });
 var gk=Object.keys(groups);
 if(!gk.length){bestTxt='-';note='値段と内容量を入れてください。'}
 else if(!bestTxt){bestTxt='-';note='同じ単位のグループに2つ以上入れると比べられます。'}
 if(gk.length>1)note+=' 単位のちがう物は別のグループで比べています。';
 document.getElementById('o_b').textContent=bestTxt;
 document.getElementById('o_n').textContent=note;
 document.getElementById('tbl').innerHTML=html;
}
defs.forEach(add);
document.getElementById('add').onclick=function(){add();calc()};
calc();
})();
