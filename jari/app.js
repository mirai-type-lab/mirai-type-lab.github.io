(function(){
var $=function(i){return document.getElementById(i)};
function num(id){var v=String($(id).value).replace(/[０-９．]/g,function(c){return String.fromCharCode(c.charCodeAt(0)-0xFEE0)}).replace(/,/g,'');var x=parseFloat(v);return isFinite(x)?x:NaN}
function f(x,d){return x.toLocaleString('ja-JP',{maximumFractionDigits:d,minimumFractionDigits:0})}
var shape='r';
var M={jari:{d:1.6,bag:20,p:400,u:'kg'},saiseki:{d:1.7,bag:20,p:350,u:'kg'},suna:{d:1.5,bag:20,p:350,u:'kg'},tsuchi:{d:1.3,bag:14,p:500,u:'kg'},baiyo:{d:0,bag:25,p:600,u:'L'},con:{d:2.3,bag:12,p:900,u:'Lc'},nama:{d:2.3,bag:0,p:0,u:'m3'}};
var LAB={r:['縦（m）','横（m）'],c:['直径（m）',''],t:['底辺（m）','高さ（m）'],a:['面積（m²）','']};
function area(){var a=num('a'),b=num('b');
 if(shape==='r')return a*b; if(shape==='c')return Math.PI*a*a/4; if(shape==='t')return a*b/2; return a}
function setMat(){var k=$('m').value,o=M[k];
 $('d').value=o.d;$('bag').value=o.bag;$('p').value=o.p;

 $('d').disabled=(o.u==='L'||o.u==='Lc');
 $('l_bag').innerHTML=o.u==='kg'?'1袋の重さ（kg）':o.u==='L'?'1袋の量（L）':o.u==='Lc'?'1袋で作れる量（L）<small>商品ごとにちがいます。袋の表示を入れてください</small>':'（使いません）';
 $('bag').disabled=o.u==='m3';$('p').previousElementSibling.innerHTML=o.u==='m3'?'1m³の値段（円）<small>0なら費用は出しません</small>':'1袋の値段（円）<small>0なら費用は出しません</small>';
 calc()}
function calc(){
 var A=area()*Math.max(1,Math.round(num('n'))||1),t=num('t')/100;
 var bad=!(A>0)||!(t>0);$('err').classList.toggle('hide',!bad);
 if(bad){['o_a','o_v','o_bn','o_w','o_vm','o_c','o_b0'].forEach(function(i){$(i).textContent='-'});return}
 var V=A*t,mg=Math.max(0,num('mg')||0)/100,Vm=V*(1+mg);
 $('o_a').textContent=f(A,2)+' m²';$('o_aj').textContent='約'+f(A/1.62,1)+'畳・'+f(A/3.3058,2)+'坪';
 $('o_v').textContent=f(V,3)+' m³';$('o_vl').textContent=f(V*1000,0)+' L';
 $('o_vm').textContent=f(Vm,3)+' m³';
 var k=$('m').value,u=M[k].u,d=num('d'),bag=num('bag'),p=num('p')||0,n,n0,w='-',note='';
 $('b_w').firstChild.textContent=u==='kg'?'重さ':'重さの目安';
 if(u==='kg'){var kg=Vm*d*1000;w=f(kg,0)+' kg';n=Math.ceil(kg/bag-1e-9);n0=Math.ceil(V*d*1000/bag-1e-9);note='体積'+f(Vm,3)+'m³×比重'+d+'＝'+f(kg/1000,3)+'t。'+(kg>=1000?'1t以上は、袋よりトン単位・軽トラック単位での配達のほうが安いことがあります。':'');}
 else if(u==='L'){n=Math.ceil(Vm*1000/bag-1e-9);n0=Math.ceil(V*1000/bag-1e-9);w='-';note='土は体積で売られていることが多いので、L（リットル）で計算しています（1m³＝1000L）。';}
 else if(u==='Lc'){n=Math.ceil(Vm*1000/bag-1e-9);n0=Math.ceil(V*1000/bag-1e-9);w='約'+f(Vm*2.3,2)+' t';note='重さはできあがりのコンクリートを比重2.3として計算した目安です。広い面積や厚い所は生コンの注文のほうが手間も費用も少ないことがあります。';}
 else{n=null;w='約'+f(Vm*2.3,2)+' t';note='生コンは0.25m³・0.5m³など決まった単位で注文することが多いので、販売店に確かめてください。';}
 if(n===null){$('o_bs').textContent='注文する量（余裕込み）';$('o_bn').textContent=f(Math.ceil(Vm*100-1e-9)/100,2)+' m³';$('o_b0').textContent=f(V,3)+' m³';$('o_c').textContent=p>0?f(Math.round(Vm*p),0)+' 円':'-'}
 else{$('o_bs').textContent='要る袋の数（余裕込み・切り上げ）';$('o_bn').textContent=isFinite(n)&&n>0?n+' 袋':'-';$('o_b0').textContent=isFinite(n0)?n0+' 袋':'-';$('o_c').textContent=p>0&&isFinite(n)?f(n*p,0)+' 円':'-'}
 $('o_w').textContent=w;$('o_note').textContent=note;
 // sheet
 var sw=num('sw'),so=num('so')/100,a=num('a'),b=num('b');
 if(shape==='r'&&sw>so&&a>0&&b>0){var L=Math.max(a,b),S=Math.min(a,b),rows=S<=sw?1:1+Math.ceil((S-sw)/(sw-so)-1e-9);var len=rows*(L+0.1);
  $('o_s').textContent=f(len,1)+' m';$('o_sn').textContent=rows+'列×'+f(L+0.1,1)+'m（はしの折り返し・切りしろ各5cmを足す）。'+(Math.max(1,Math.round(num('n'))||1)>1?'1か所あたりの長さです。':'')}
 else{$('o_s').textContent='-';$('o_sn').textContent='四角の場所のときに計算します。円・三角は四角で囲った大きさで計算してください。'}
}
function table(){var ar=[1,2,3,5,10,20,30],ts=[3,5,10],h='<tr><th>面積</th>'+ts.map(function(t){return '<th class="r">厚さ'+t+'cm</th>'}).join('')+'</tr>';
 ar.forEach(function(a){h+='<tr><td>'+a+'m²（約'+f(a/1.62,1)+'畳）</td>'+ts.map(function(t){var kg=a*t/100*1.6*1000;return '<td class="r">'+f(kg,0)+'kg・'+Math.ceil(kg/20-1e-9)+'袋</td>'}).join('')+'</tr>'});
 $('tbl').innerHTML=h}
document.querySelectorAll('#sh button').forEach(function(btn){btn.onclick=function(){document.querySelectorAll('#sh button').forEach(function(x){x.classList.remove('on')});btn.classList.add('on');shape=btn.getAttribute('data-s');
 $('l_a').textContent=LAB[shape][0];var hb=!LAB[shape][1];$('l_b').textContent=LAB[shape][1];$('l_b').style.display=hb?'none':'';$('b').style.display=hb?'none':'';calc()}});
['a','b','t','n','d','bag','p','mg','sw','so'].forEach(function(i){$(i).addEventListener('input',calc)});
$('m').addEventListener('change',setMat);
var q=new URLSearchParams(location.search);if(q.get('a'))$('a').value=q.get('a');if(q.get('b'))$('b').value=q.get('b');if(q.get('t'))$('t').value=q.get('t');
table();calc();
})();
