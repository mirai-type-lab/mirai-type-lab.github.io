(function(){
var $=function(i){return document.getElementById(i)};
function num(id){var v=String($(id).value).replace(/[０-９．]/g,function(c){return String.fromCharCode(c.charCodeAt(0)-0xFEE0)}).replace(/,/g,'');var x=parseFloat(v);return isFinite(x)?x:NaN}
function f(x,d){return x.toLocaleString('ja-JP',{maximumFractionDigits:d,minimumFractionDigits:0})}
// [key, 名前, 横mm, 縦mm, 種類]
var S=[
['A0','A0',841,1189,'A'],['A1','A1',594,841,'A'],['A2','A2',420,594,'A'],['A3','A3',297,420,'A'],['A4','A4',210,297,'A'],['A5','A5',148,210,'A'],['A6','A6（文庫本）',105,148,'A'],['A7','A7',74,105,'A'],['A8','A8',52,74,'A'],
['B0','B0（JIS）',1030,1456,'B'],['B1','B1（JIS）',728,1030,'B'],['B2','B2（JIS・ポスター）',515,728,'B'],['B3','B3（JIS）',364,515,'B'],['B4','B4（JIS）',257,364,'B'],['B5','B5（JIS）',182,257,'B'],['B6','B6（JIS）',128,182,'B'],['B7','B7（JIS）',91,128,'B'],['B8','B8（JIS）',64,91,'B'],
['iB3','B3（ISO）',353,500,'I'],['iB4','B4（ISO）',250,353,'I'],['iB5','B5（ISO）',176,250,'I'],['iB6','B6（ISO）',125,176,'I'],
['hagaki','はがき',100,148,'O'],['ofuku','往復はがき（開いた形）',148,200,'O'],['L','写真 L判',89,127,'O'],['2L','写真 2L判',127,178,'O'],['KG','写真 KG（はがき大）',102,152,'O'],['meishi','名刺（日本）',55,91,'O'],
['naga3','封筒 長形3号',120,235,'O'],['kaku2','封筒 角形2号',240,332,'O'],['shinsho','本 新書判',103,182,'O'],['shiroku','本 四六判',127,188,'O'],
['letter','レター（米国）',215.9,279.4,'O'],['legal','リーガル（米国）',215.9,355.6,'O']];
var BY={};S.forEach(function(s){BY[s[0]]=s});
function opts(sel,def,custom){var h='';S.forEach(function(s){h+='<option value="'+s[0]+'"'+(s[0]===def?' selected':'')+'>'+s[1]+'（'+f(s[2],1)+'×'+f(s[3],1)+'mm）</option>'});if(custom)h+='<option value="c">寸法を入れる</option>';$(sel).innerHTML=h}
opts('s1','A4',1);opts('s2','B5',1);opts('p1','meishi',1);opts('p2','A4',0);
function dims(sel,w,h){var k=$(sel).value;if(k==='c')return [num(w),num(h)];return [BY[k][2],BY[k][3]]}
function show(sel,lab,box){var c=$(sel).value==='c';$(lab).classList.toggle('hide',!c);$(box).classList.toggle('hide',!c)}
function ratio(a,b,mode){var as=Math.min(a[0],a[1]),al=Math.max(a[0],a[1]),bs=Math.min(b[0],b[1]),bl=Math.max(b[0],b[1]);
 var r1=bs/as,r2=bl/al;return {r:mode==='out'?Math.max(r1,r2):Math.min(r1,r2),as:as,al:al,bs:bs,bl:bl}}
function pct(r,mode){return mode==='out'?Math.ceil(r*100-1e-9):Math.floor(r*100+1e-9)}
var sent=false;
function calc(){
 show('s1','l_c1','c1');show('s2','l_c2','c2');
 var a=dims('s1','w1','h1'),b=dims('s2','w2','h2'),mode=$('fit').value;
 var bad=!(a[0]>0&&a[1]>0&&b[0]>0&&b[1]>0);$('err').classList.toggle('hide',!bad);
 if(bad){['o_r','o_rx','o_sz','o_mw','o_mh'].forEach(function(i){$(i).textContent='-'});$('o_note').textContent='';return}
 var x=ratio(a,b,mode),r=x.r,p=pct(r,mode);
 $('o_r').textContent=p+'%';
 $('o_rx').textContent=f(r*100,2)+'%';
 var w=x.as*r,h=x.al*r;$('o_sz').textContent=f(w,1)+'×'+f(h,1)+'mm';
 function m(d){return d>=0?'余白 '+f(d,1)+'mm':'切れる '+f(-d,1)+'mm'}
 $('o_mw').textContent=m(x.bs-w);$('o_mh').textContent=m(x.bl-h);
 var n=(r>1?'拡大':r<1?'縮小':'等倍')+'。短い辺どうし・長い辺どうしを合わせて計算しています（横長の原稿は用紙も横向きに）。';
 if(mode==='in')n+='コピー機では表示の'+p+'%を選ぶと、はみ出さずに入ります。面積は約'+f(r*r*100,0)+'%になります。';
 else n+='すき間なく埋めると、はみ出した部分は切れます。';
 $('o_note').textContent=n;
 if(!sent&&window.gtag){sent=true;try{gtag('event','yoshi_calc')}catch(e){}}
}
function table(){var P=[['A4','B5'],['B5','A4'],['A4','A3'],['A3','A4'],['B4','A4'],['A4','B4'],['B4','B5'],['B5','B4'],['A3','B4'],['B4','A3'],['A4','A5'],['A5','A4'],['B5','A5'],['A3','B5'],['A4','hagaki'],['L','2L'],['letter','A4'],['A4','letter']];
 var h='<tr><th>元</th><th>仕上がり</th><th class="r">倍率</th><th class="r">くわしく</th></tr>';
 P.forEach(function(q){var a=BY[q[0]],b=BY[q[1]],x=ratio([a[2],a[3]],[b[2],b[3]],'in');h+='<tr><td>'+a[1]+'</td><td>'+b[1]+'</td><td class="r"><b>'+pct(x.r,'in')+'%</b></td><td class="r">'+f(x.r*100,1)+'%</td></tr>'});$('tq').innerHTML=h}
function list(){var dpi=num('dpi'),g=$('grp').value;if(!(dpi>0))dpi=300;
 var h='<tr><th>名前</th><th class="r">mm</th><th class="r">インチ</th><th class="r">'+f(dpi,0)+'dpiのpx</th></tr>';
 S.forEach(function(s){if(g!=='all'&&s[4]!==g)return;h+='<tr><td>'+s[1]+'</td><td class="r">'+f(s[2],1)+'×'+f(s[3],1)+'</td><td class="r">'+f(s[2]/25.4,2)+'×'+f(s[3]/25.4,2)+'</td><td class="r">'+f(Math.round(s[2]/25.4*dpi),0)+'×'+f(Math.round(s[3]/25.4*dpi),0)+'</td></tr>'});$('tl').innerHTML=h}
function face(){show('p1','l_p1c','p1c');
 var a=dims('p1','pw','ph'),b=dims('p2'),m=Math.max(0,num('pm')||0),g=Math.max(0,num('pg')||0);
 if(!(a[0]>0&&a[1]>0)){$('o_n').textContent='-';$('o_nn').textContent='';return}
 var W=b[0]-2*m,H=b[1]-2*m;
 function cnt(w,h){if(W<w||H<h)return [0,0];return [Math.floor((W+g)/(w+g)+1e-9),Math.floor((H+g)/(h+g)+1e-9)]}
 var c1=cnt(a[0],a[1]),c2=cnt(a[1],a[0]),n1=c1[0]*c1[1],n2=c2[0]*c2[1],best=n1>=n2?c1:c2,n=Math.max(n1,n2);
 $('o_n').textContent=n+'枚';
 $('o_nn').textContent=n?('用紙をたて置きにして、横に'+best[0]+'列×縦に'+best[1]+'段（向きを変えると'+Math.min(n1,n2)+'枚）。印刷できる範囲 '+f(W,1)+'×'+f(H,1)+'mm。'):'用紙より大きいので、1枚もとれません。';
}
['s1','s2','fit','w1','h1','w2','h2'].forEach(function(i){$(i).addEventListener('input',calc)});
['dpi','grp'].forEach(function(i){$(i).addEventListener('input',list)});
['p1','p2','pw','ph','pm','pg'].forEach(function(i){$(i).addEventListener('input',face)});
$('swap').addEventListener('click',function(){var t=$('s1').value;$('s1').value=$('s2').value;$('s2').value=t;var a=$('w1').value,b=$('h1').value;$('w1').value=$('w2').value;$('h1').value=$('h2').value;$('w2').value=a;$('h2').value=b;calc()});
calc();table();list();face();
})();
