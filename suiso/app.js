(function(){
var $=function(i){return document.getElementById(i)};
function num(id){var v=String($(id).value).replace(/[０-９．]/g,function(c){return String.fromCharCode(c.charCodeAt(0)-0xFEE0)}).replace(/,/g,'');var x=parseFloat(v);return isFinite(x)?x:NaN}
function f(x,d){return x.toLocaleString('ja-JP',{maximumFractionDigits:d,minimumFractionDigits:0})}
// 寸法は例（製品によってちがう）
var P={box:[['','（選ぶ）'],['30,30,30','30cmキューブの例 30×30×30'],['45,27,30','45cm水槽の例 45×27×30'],['60,30,36','60cm水槽の例 60×30×36'],['90,45,45','90cm水槽の例 90×45×45'],['120,45,45','120cm水槽の例 120×45×45']],
 cyl:[['','（選ぶ）'],['20,0,20','直径20×高さ20'],['30,0,30','直径30×高さ30'],['40,0,40','直径40×高さ40']],
 bowl:[['','（選ぶ）'],['30,20,15','鉢の例 上30・底20・高さ15'],['40,28,22','鉢の例 上40・底28・高さ22'],['50,35,25','鉢の例 上50・底35・高さ25']]};
var shape='box';
function fillPre(){var h='';P[shape].forEach(function(p){h+='<option value="'+p[0]+'">'+p[1]+'</option>'});$('pre').innerHTML=h}
function lab(){var b=shape==='box',bw=shape==='bowl';
 $('l_w').textContent=b?'横幅（cm）':(bw?'上（口）の直径（cm）':'直径（cm）');
 $('l_d').classList.toggle('hide',!b);$('d').classList.toggle('hide',!b);
 $('l_d2').classList.toggle('hide',!bw);$('d2').classList.toggle('hide',!bw);
 $('l_t').textContent=b?'ガラス・アクリルの厚み（mm）':'かべの厚み（mm）'}
// 高さ0〜zまでの体積（cm3）。内寸で
function vol(s,W,D,D2,H,z){if(z<=0)return 0;z=Math.min(z,H);
 if(s==='box')return W*D*z;
 if(s==='cyl')return Math.PI*W*W/4*z;
 var R=W/2,r=D2/2,rz=r+(R-r)*z/H;return Math.PI*z/3*(rz*rz+rz*r+r*r)}
function calcCore(s,w,d,d2,h,mode,t,gap,sand){
 var tc=mode==='out'?t/10:0,W=w-2*tc,D=d-2*tc,D2=d2-2*tc,H=h-tc;
 var wl=H-gap;
 if(!(W>0&&H>0&&wl>0&&sand>=0&&sand<wl&&(s!=='box'||D>0)&&(s!=='bowl'||D2>0)))return null;
 var full=vol(s,W,D,D2,H,H),sv=vol(s,W,D,D2,H,sand),wv=vol(s,W,D,D2,H,wl)-sv;
 return {full:full/1000,water:wv/1000,sand:sv/1000,W:W,D:D,H:H,wl:wl}}
var sent=false;
function out(id,v){$(id).textContent=v}
function calc(){
 lab();
 var r=calcCore(shape,num('w'),num('d'),num('d2'),num('h'),$('mode').value,num('t')||0,num('gap')||0,num('sand')||0);
 $('err').classList.toggle('hide',!!r);
 var ids=['o_l','o_full','o_kg','o_sand','o_gal','o_ch','o_bk','o_c1','o_c2','o_s1','o_s2'];
 if(!r){ids.forEach(function(i){out(i,'-')});$('o_note').textContent='';return}
 var L=r.water,k=parseFloat($('kind').value);
 out('o_l',f(L,1)+' L');out('o_full',f(r.full,1)+' L');out('o_kg','約'+f(L*k,1)+' kg');
 out('o_sand',f(r.sand,1)+' L');out('o_gal',f(L/3.78541,1)+' / '+f(L/4.54609,1));
 $('o_note').textContent='内側の大きさ '+(shape==='box'?f(r.W,1)+'×'+f(r.D,1)+'×':'')+f(r.H,1)+'cm、水の深さ（底から）'+f(r.wl,1)+'cm で計算。流木・石・ろ過器の分は引いていません。';
 var p=num('pct'),ch=L*p/100,bk=num('bk');
 out('o_ch',p>=0?f(ch,1)+' L':'-');out('o_bk',bk>0&&p>=0?f(Math.ceil(ch/bk*10-1e-9)/10,1)+' 杯':'-');
 var cw=num('cw'),cm=num('cm');
 if(cw>0&&cm>=0){out('o_c1',f(L/cw*cm,2)+' mL');out('o_c2',f(ch/cw*cm,2)+' mL')}else{out('o_c1','-');out('o_c2','-')}
 var sa=num('salt'),sea=k>1;
 if(sea&&sa>=0){out('o_s1',f(L*sa,0)+' g');out('o_s2',f(ch*sa,0)+' g')}else{out('o_s1','海水のとき');out('o_s2','海水のとき')}
 if(!sent&&window.gtag){sent=true;try{gtag('event','suiso_calc')}catch(e){}}
}
function table(){var h='<tr><th>寸法（外寸cm）</th><th class="r">満水</th><th class="r">実際の水</th><th class="r">重さ</th></tr>';
 P.box.slice(1).forEach(function(p){var a=p[0].split(',').map(Number),r=calcCore('box',a[0],a[1],0,a[2],'out',5,3,3);
  h+='<tr><td>'+p[1].replace(/の例.*/,'')+'（'+a.join('×')+'）</td><td class="r">'+f(r.full,1)+'L</td><td class="r">'+f(r.water,1)+'L</td><td class="r">約'+f(r.water,0)+'kg</td></tr>'});
 $('tq').innerHTML=h}
var F=['w','d','d2','h','mode','t','gap','sand','kind','pct','bk','cw','cm','salt'];
function load(){try{var q=new URLSearchParams(location.search);if(q.get('s')&&P[q.get('s')])shape=q.get('s');F.forEach(function(k){if(q.has(k))$(k).value=q.get(k)})}catch(e){}}
function setTab(){Array.prototype.forEach.call($('tabs').children,function(b){b.classList.toggle('on',b.getAttribute('data-s')===shape)})}
load();fillPre();setTab();table();calc();
$('tabs').addEventListener('click',function(e){var s=e.target.getAttribute&&e.target.getAttribute('data-s');if(!s)return;shape=s;setTab();fillPre();
 var p=P[s][P[s].length>3?3:1][0].split(',');$('w').value=p[0];if(s==='box')$('d').value=p[1];else if(s==='bowl')$('d2').value=p[1];$('h').value=p[2];
 if(s!=='box'){$('mode').value='in';$('t').value='0'}else{$('mode').value='out';$('t').value='5'}calc()});
$('pre').addEventListener('change',function(){var v=this.value;if(!v)return;var p=v.split(',');$('w').value=p[0];if(shape==='box')$('d').value=p[1];if(shape==='bowl')$('d2').value=p[1];$('h').value=p[2];calc()});
F.forEach(function(k){$(k).addEventListener('input',calc);$(k).addEventListener('change',calc)});
$('cp').addEventListener('click',function(){var q=new URLSearchParams();q.set('s',shape);F.forEach(function(k){q.set(k,$(k).value)});var u=location.origin+location.pathname+'?'+q.toString();
 try{navigator.clipboard.writeText(u);this.textContent='コピーしました'}catch(e){prompt('URL',u)}});
})();
