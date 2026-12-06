(function(){
function $(i){return document.getElementById(i)}
function z2h(s){return String(s).replace(/[０-９．]/g,function(c){return String.fromCharCode(c.charCodeAt(0)-0xFEE0)})}
function num(id){var x=parseFloat(z2h($(id).value).replace(/[,，\s]/g,''));return isFinite(x)?x:NaN}
function f(x,d){return x.toLocaleString('ja-JP',{minimumFractionDigits:0,maximumFractionDigits:d})}
function yen(x){return isFinite(x)?f(Math.round(x),0)+'円':'-'}
function yen1(x){return isFinite(x)?f(x,1)+'円':'-'}
var IDS=['kind','wp','gp','cal','eff','tw','bl','bt','bn','sl','st','sm'];
var K={toshi:{gp:180,cal:45,eff:80,gl:'ガスの単価（円/m³）',u:'m³',e:'従来型80・エコジョーズ95くらい'},
 lp:{gp:600,cal:100,eff:80,gl:'ガスの単価（円/m³）',u:'m³',e:'従来型80・エコジョーズ95くらい'},
 den:{gp:31,cal:3.6,eff:95,gl:'電気の単価（円/kWh）',u:'kWh',e:'電気温水器は90〜95くらい'},
 eco:{gp:31,cal:3.6,eff:300,gl:'電気の単価（円/kWh）',u:'kWh',e:'エコキュートはCOP約3＝300%（冬は下がる）'}};
function lab(){var k=K[$('kind').value],el=$('kind').value==='den'||$('kind').value==='eco';
 $('gl').textContent=k.gl;$('effn').textContent=k.e;
 $('cl').innerHTML=el?'1kWhの熱（MJ）<small>3.6で固定</small>':'ガスの発熱量（MJ/m³）<small>都市ガス約45・LPガス約100</small>';$('cal').disabled=el}
function P(){var o={};IDS.forEach(function(i){o[i]=i==='kind'?$('kind').value:num(i)});return o}
// L リットルを T℃ にする費用
function cost(p,L,T){var w=L/1000*p.wp,mj=L*(T-p.tw)*4.186/1000,fu=mj/(p.cal*p.eff/100);return {L:L,w:w,mj:mj,fu:fu,g:fu*p.gp,t:w+fu*p.gp}}
function month(p){var b=cost(p,p.bl,p.bt),s=cost(p,p.sl*p.sm,p.st);return {b:b,s:s,m:b.t*p.bn*30/7+s.t*30,y:b.t*p.bn*365/7+s.t*365}}
function calc(){lab();var p=P(),u=K[p.kind].u,r=month(p);
 var bad=[];['wp','gp','cal','eff','tw','bl','bt','bn','sl','st','sm'].forEach(function(i){if(!(p[i]>=0))bad.push(i)});
 if(bad.length||p.cal<=0||p.eff<=0){['o_m','o_b','o_s','o_y','o_e'].forEach(function(i){$(i).textContent='-'});$('w').textContent='数字を入れてください。';return}
 $('w').textContent=(p.bt<=p.tw||p.st<=p.tw)?'お湯の温度が水温より低いので、温める費用は0以下になります。':'';
 $('o_m').textContent=yen(r.m);$('o_y').textContent=yen(r.y);
 $('o_b').textContent=yen1(r.b.t);$('o_b2').textContent='水道'+yen1(r.b.w)+'＋'+(u==='kWh'?'電気':'ガス')+yen1(r.b.g);
 $('o_s').textContent=yen1(r.s.t);$('o_s2').textContent='水道'+yen1(r.s.w)+'＋'+(u==='kWh'?'電気':'ガス')+yen1(r.s.g);
 $('o_e').textContent=p.sl>0?f(p.bl/p.sl,1)+'分':'-';
 var nm=u==='kWh'?'電気':'ガス',h='<tr><th></th><th class="r">水の量</th><th class="r">'+nm+'の量</th><th class="r">水道代</th><th class="r">'+nm+'代</th></tr>';
 function row(t,c,n){return '<tr><td>'+t+'</td><td class="r">'+f(c.L*n,0)+'L</td><td class="r">'+f(c.fu*n,2)+u+'</td><td class="r">'+yen(c.w*n)+'</td><td class="r">'+yen(c.g*n)+'</td></tr>'}
 h+=row('お風呂 1か月',r.b,p.bn*30/7)+row('シャワー 1か月',r.s,30);
 h+='<tr class="nx"><td>合計 1か月</td><td class="r">'+f(r.b.L*p.bn*30/7+r.s.L*30,0)+'L</td><td class="r">'+f(r.b.fu*p.bn*30/7+r.s.fu*30,2)+u+'</td><td class="r">'+yen(r.b.w*p.bn*30/7+r.s.w*30)+'</td><td class="r">'+yen(r.b.g*p.bn*30/7+r.s.g*30)+'</td></tr>';
 $('det').innerHTML=h;
 var S=[['シャワーを1日1分短く',{sm:Math.max(0,p.sm-1)}],['シャワーの温度を1℃下げる',{st:p.st-1}],['お風呂の温度を1℃下げる',{bt:p.bt-1}],['浴槽のお湯を20L減らす',{bl:Math.max(0,p.bl-20)}],['節水シャワーヘッド（1分の量 3割減）',{sl:p.sl*0.7}],['お湯はりを週1回減らす',{bn:Math.max(0,p.bn-1)}]];
 var sv='<tr><th>変えること</th><th class="r">1年で減る額</th></tr>';
 S.forEach(function(s){var q=Object.assign({},p,s[1]);sv+='<tr><td>'+s[0]+'</td><td class="r">'+yen(r.y-month(q).y)+'</td></tr>'});$('sv').innerHTML=sv;
 var tb='<tr><th>シャワー</th><th class="r">水の量</th><th class="r">水道代</th><th class="r">'+nm+'代</th><th class="r">合計</th></tr>';
 [3,5,10,15,20,30].forEach(function(m){var c=cost(p,p.sl*m,p.st);tb+='<tr'+(m===p.sm?' class="nx"':'')+'><td>'+m+'分</td><td class="r">'+f(c.L,0)+'L</td><td class="r">'+yen1(c.w)+'</td><td class="r">'+yen1(c.g)+'</td><td class="r">'+yen1(c.t)+'</td></tr>'});
 var c=cost(p,p.bl,p.bt);tb+='<tr><td>浴槽1杯</td><td class="r">'+f(c.L,0)+'L</td><td class="r">'+yen1(c.w)+'</td><td class="r">'+yen1(c.g)+'</td><td class="r">'+yen1(c.t)+'</td></tr>';
 $('tb').innerHTML=tb;
 var o={};IDS.forEach(function(i){o[i]=$(i).value});try{localStorage.setItem('suido',JSON.stringify(o))}catch(e){}
 seaOn()}
function seaOn(){var t=String(num('tw'));[].forEach.call($('sea').children,function(b){b.className=b.dataset.t===t?'on':''})}
function load(){var o=null;try{o=JSON.parse(localStorage.getItem('suido')||'null')}catch(e){}
 var q=new URLSearchParams(location.search);if(q.toString()){o=o||{};IDS.forEach(function(i){if(q.has(i))o[i]=q.get(i)})}
 if(o){if(o.kind&&K[o.kind])$('kind').value=o.kind;IDS.forEach(function(i){if(i!=='kind'&&o[i]!=null&&o[i]!=='')$(i).value=o[i]})}}
$('kind').addEventListener('change',function(){var k=K[this.value];$('gp').value=k.gp;$('cal').value=k.cal;$('eff').value=k.eff;calc()});
IDS.forEach(function(i){if(i!=='kind')$(i).addEventListener('input',calc)});
$('sea').addEventListener('click',function(e){var t=e.target.dataset&&e.target.dataset.t;if(t){$('tw').value=t;calc()}});
function bill(){var k=num('bk'),m=num('bm');$('bo').textContent=(k>0&&m>0)?'平均の単価：'+f(k/m,1)+'円/m³（基本料金も含む）':'請求額÷使用量＝基本料金も含んだ平均の単価です。';return k>0&&m>0?Math.round(k/m*10)/10:NaN}
$('bk').addEventListener('input',bill);$('bm').addEventListener('input',bill);
$('bw').addEventListener('click',function(){var v=bill();if(v>0){$('wp').value=v;calc()}});
$('bg').addEventListener('click',function(){var v=bill();if(v>0){$('gp').value=v;calc()}});
load();calc();
})();
