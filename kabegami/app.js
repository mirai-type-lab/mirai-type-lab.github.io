(function(){
var $=function(i){return document.getElementById(i)};
function n(id){var s=String($(id).value).replace(/[０-９．]/g,function(c){return String.fromCharCode(c.charCodeAt(0)-0xFEE0)});return parseFloat(s)}
function f(x,d){return isFinite(x)?x.toFixed(d):'-'}
var ftype='cf';
function room(w,d,h,nd,nw,ww,wh,ox){
 var p=2*(w+d),wa=p*h,op=nd*0.8*2.0+nw*ww*wh+ox;if(op>wa)op=wa;
 return {f:w*d,p:p,wa:wa,op:op,wn:wa-op,c:w*d};
}
function paper(p,h,kw,rp,cut){
 var cnt=Math.ceil(p/(kw/100)-1e-9),len=h*100+cut;
 if(rp>0)len=Math.ceil(len/rp-1e-9)*rp;
 return {cnt:cnt,len:len/100,tot:cnt*len/100};
}
function ceilPaper(w,d,kw,cut){
 var a=Math.max(w,d),b=Math.min(w,d),cnt=Math.ceil(b/(kw/100)-1e-9),len=a+cut/100;return cnt*len;
}
function cans(need,sizes){
 // 余りがいちばん少ない組み合わせ（同じなら缶の数が少ない方）
 sizes=sizes.filter(function(s){return s>0}).sort(function(a,b){return b-a}).slice(0,5);
 if(!sizes.length||!(need>0))return null;
 var best=null,max=sizes.map(function(s){return Math.ceil(need/s)});
 function rec(i,cur,tot,cntc){
  if(i===sizes.length){if(tot+1e-9>=need){var k={tot:tot,c:cur.slice(),n:cntc};if(!best||k.tot<best.tot-1e-9||(Math.abs(k.tot-best.tot)<1e-9&&k.n<best.n))best=k}return}
  for(var q=0;q<=max[i];q++){cur[i]=q;rec(i+1,cur,tot+q*sizes[i],cntc+q);if(tot+q*sizes[i]>=need)break}
  cur[i]=0;
 }
 rec(0,[],0,0);
 if(!best)return null;
 var parts=[];sizes.forEach(function(s,i){if(best.c[i])parts.push(s+'L×'+best.c[i])});
 return parts.join('＋')+'（計'+(Math.round(best.tot*100)/100)+'L）';
}
function calc(){
 var w=n('w'),d=n('d'),h=n('h');
 var bad=!(w>=0.5&&w<=30&&d>=0.5&&d<=30&&h>=0.5&&h<=30);$('err').classList.toggle('hide',!bad);
 if(bad){['o_f','o_p','o_wa','o_wn','o_c','o_op','o_k','o_kn','o_kl','o_ka','o_kc','o_pl','o_pa','o_pk','o_fl'].forEach(function(i){$(i).textContent='-'});$('o_fj').textContent='';$('o_kt').textContent='';$('o_fln').textContent='';return}
 var nd=Math.max(0,Math.floor(n('nd'))||0),nw=Math.max(0,Math.floor(n('nw'))||0),ww=n('ww')||0,wh=n('wh')||0,ox=n('ox')||0;
 var r=room(w,d,h,nd,nw,ww,wh,ox);
 $('o_f').textContent=f(r.f,2)+'m²';$('o_fj').textContent='約'+f(r.f/1.62,1)+'畳・'+f(r.f/3.30578,2)+'坪';
 $('o_p').textContent=f(r.p,2)+'m';$('o_wa').textContent=f(r.wa,1)+'m²';$('o_wn').textContent=f(r.wn,1)+'m²';
 $('o_c').textContent=f(r.c,1)+'m²';$('o_op').textContent=f(r.op,1)+'m²';
 var kw=n('kw');if(!(kw>=30&&kw<=200))kw=92;var rp=n('rp');if(!(rp>0))rp=0;var cut=n('cut');if(!(cut>=0))cut=0;
 var pp=paper(r.p,h,kw,rp,cut),ce=$('ce').value==='1';
 var cm=ce?ceilPaper(w,d,kw,cut):0,ca=ce?Math.ceil(r.c/(kw/100)*1.15):0;
 $('o_kn').textContent=pp.cnt+'本';$('o_kl').textContent=f(pp.len,2)+'m';
 $('o_k').textContent=Math.ceil(pp.tot+cm-1e-9)+'m';
 $('o_ka').textContent=Math.ceil(r.wn/(kw/100)*1.15+ca)+'m';
 $('o_kc').textContent=ce?Math.ceil(cm-1e-9)+'m':'貼らない';
 $('o_kt').textContent='壁 '+pp.cnt+'本×'+f(pp.len,2)+'m＝'+f(pp.tot,1)+'m'+(ce?'、天井 '+f(cm,1)+'m（長い辺の向きに貼る）':'')+'。合計を1m単位に切り上げています。';
 var pt=$('pt').value,pa=pt==='w'?r.wn:pt==='wc'?r.wn+r.c:pt==='c'?r.c:n('pm');
 var pn=parseInt($('pn').value,10),pr=n('pr');
 if(pa>0&&pr>0){var need=pa*pn/pr;$('o_pa').textContent=f(pa,1)+'m²×'+pn+'回';$('o_pl').textContent=f(need,2)+'L';
  var sz=String($('pc').value).replace(/[０-９．，、]/g,function(c){return c==='，'||c==='、'?',':String.fromCharCode(c.charCodeAt(0)-0xFEE0)}).split(',').map(parseFloat).filter(isFinite);
  $('o_pk').textContent=cans(need,sz)||'-';
 }else{$('o_pa').textContent='-';$('o_pl').textContent='-';$('o_pk').textContent='-'}
 if(ftype==='cf'){
  var cw=n('cfw');if(!(cw>=30&&cw<=500))cw=182;var cc=n('cfc');if(!(cc>=0))cc=0;
  var sh=Math.min(w,d),lg=Math.max(w,d),k=Math.ceil(sh/(cw/100)-1e-9),len=lg+cc/100;
  $('o_fl_s').textContent='要る長さ（'+cw+'cm幅）';$('o_fl').textContent=f(Math.ceil(k*len*10-1e-9)/10,1)+'m';
  $('o_fln').textContent='短い辺 '+f(sh,2)+'m を '+k+'枚で並べ、長い辺 '+f(lg,2)+'m＋切りしろで1枚 '+f(len,2)+'m。'+(k>1?'つなぎ目が'+(k-1)+'か所できます。':'');
 }else{
  var a=n('csa'),l=n('csl');if(!(l>=0))l=0;
  if(a>0){var c=Math.ceil(r.f*(1+l/100)/a-1e-9);$('o_fl_s').textContent='要るケース数';$('o_fl').textContent=c+'ケース';
   $('o_fln').textContent='床 '+f(r.f,2)+'m²＋ロス'+l+'%＝'+f(r.f*(1+l/100),2)+'m²、1ケース '+a+'m²。貼れる面積は '+f(c*a,2)+'m²。';}
  else{$('o_fl').textContent='-';$('o_fln').textContent=''}
 }
 table(h);
}
function table(h){
 $('th').textContent=f(h,2).replace(/\.?0+$/,'');
 var rows=[['4.5畳',2.73,2.73],['6畳',2.73,3.64],['8畳',3.64,3.64],['10畳',3.64,4.55],['12畳',3.64,5.46]];
 var s='<thead><tr><th>広さ</th><th class="r">壁の面積</th><th class="r">壁紙</th><th class="r">ペンキ</th><th class="r">CF182cm</th></tr></thead><tbody>';
 rows.forEach(function(x){var r=room(x[1],x[2],h,1,1,1.69,1.1,0),p=paper(r.p,h,92,0,10);
  var sh=Math.min(x[1],x[2]),lg=Math.max(x[1],x[2]),cf=Math.ceil(sh/1.82-1e-9)*(lg+0.1);
  s+='<tr><td>'+x[0]+'</td><td class="r">'+f(r.wn,1)+'m²</td><td class="r">'+p.cnt+'本・'+Math.ceil(p.tot-1e-9)+'m</td><td class="r">'+f(r.wn*2/8,1)+'L</td><td class="r">'+f(Math.ceil(cf*10-1e-9)/10,1)+'m</td></tr>'});
 $('tbl').innerHTML=s+'</tbody>';
}
Array.prototype.forEach.call(document.querySelectorAll('#jo button'),function(b){b.addEventListener('click',function(){
 Array.prototype.forEach.call(document.querySelectorAll('#jo button'),function(x){x.classList.toggle('on',x===b)});
 $('w').value=b.getAttribute('data-w');$('d').value=b.getAttribute('data-d');calc()})});
Array.prototype.forEach.call(document.querySelectorAll('#ft button'),function(b){b.addEventListener('click',function(){
 Array.prototype.forEach.call(document.querySelectorAll('#ft button'),function(x){x.classList.toggle('on',x===b)});
 ftype=b.getAttribute('data-t');$('g_cf').classList.toggle('hide',ftype!=='cf');$('g_cs').classList.toggle('hide',ftype!=='cs');calc()})});
Array.prototype.forEach.call(document.querySelectorAll('input,select'),function(e){e.addEventListener('input',calc);e.addEventListener('change',calc)});
var q=new URLSearchParams(location.search);['w','d','h'].forEach(function(k){if(q.get(k))$(k).value=q.get(k)});
calc();
if(window.gtag)gtag('event','kabegami_open');
})();
