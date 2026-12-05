(function(){
function $(i){return document.getElementById(i)}
function c100(x){return Math.ceil(x/100)*100}
function fmt(n){return n.toLocaleString('ja-JP')}
var NAMES={2000:'満貫',3000:'跳満',4000:'倍満',6000:'三倍満',8000:'役満'};
function base(h,f,kiri,kazoe){
if(h>=13)return kazoe?8000:6000;if(h>=11)return 6000;if(h>=8)return 4000;if(h>=6)return 3000;if(h>=5)return 2000;
var b=f*Math.pow(2,h+2);if(b>=2000)return 2000;if(kiri&&b>=1920)return 2000;return b}
function valid(h,f,how){if(h>=5)return true;if(f===20&&(h<2||how==='ron'))return false;if(f===25&&(h<2||(how==='tsumo'&&h<3)))return false;return true}
function pay(h,f,oya,kiri,kazoe){var b=base(h,f,kiri,kazoe);
return{b:b,ron:c100(b*(oya?6:4)),tk:c100(b),to:c100(b*2),name:NAMES[b]&&(b>=2000)?NAMES[b]:''}}
var S={oya:0,how:'ron',tb:0};
function tabs(id,key,cb){var el=$(id);el.addEventListener('click',function(e){var t=e.target.closest('button');if(!t)return;
[].forEach.call(el.children,function(x){x.classList.toggle('on',x===t)});var v=t.getAttribute('data-v');S[key]=/^\d$/.test(v)?+v:v;cb()})}
function calc(){var h=+$('han').value,f=+$('fu').value,hon=+$('hon').value,kyo=+$('kyo').value,kiri=$('kiri').checked,kz=$('kazoe').checked,oya=S.oya===1;
var p=pay(h,f,oya,kiri,kz),w=[];
var vr=valid(h,f,'ron'),vt=valid(h,f,'tsumo');
$('oName').textContent=(oya?'親':'子')+'の'+h+'翻'+(h<5?f+'符':'')+(p.name?'（'+p.name+'）':'')+'・ロン';
$('oRon').textContent=vr?fmt(p.ron)+'点':'-';
$('oRonD').textContent=vr?'振り込んだ人が払う':'この翻・符のロンはありません';
var tt;
if(oya){tt=p.to*3;$('oTsumo').textContent=vt?fmt(p.to)+'点オール':'-'}
else{tt=p.tk*2+p.to;$('oTsumo').textContent=vt?fmt(p.tk)+' / '+fmt(p.to):'-'}
$('oTsumoT').textContent=vt?fmt(tt)+'点':'-';
$('oRonG').textContent=vr?fmt(p.ron+hon*300+kyo*1000)+'点':'-';
$('oTsumoG').textContent=vt?fmt(tt+hon*300+kyo*1000)+'点':'-';
if(!vr&&!vt)w.push('この翻と符の組み合わせはありません（20符は平和ツモで2翻から、25符は七対子で2翻から）。');
$('oW').textContent=w.join('');
var ex;if(h>=5||p.b>=2000)ex='基本点は'+(p.name||'')+'の'+fmt(p.b)+'点。';
else ex='基本点＝'+f+'符×2の'+(h+2)+'乗＝'+fmt(p.b)+(p.b===2000&&kiri?'（切り上げ満貫で2,000）':'')+'。';
ex+=oya?'ロン＝基本点×6、ツモ＝基本点×2を1人ずつ（100点未満切り上げ）。':'ロン＝基本点×4、ツモ＝子が基本点×1・親が基本点×2（100点未満切り上げ）。';
if(!oya&&vt)ex+='ツモは「子の払い / 親の払い」。';
if(hon||kyo)ex+='本場は1本につきロン300点・ツモ1人100点、リーチ棒は1本1000点を足しています。';
$('oCalc').textContent=ex;
try{history.replaceState(null,'','?h='+h+'&f='+f+(oya?'&o=1':''))}catch(e){}
table()}
function fuCalc(){var how=S.how,men=$('menzen').checked;
if($('chiitoi').checked){$('fOut').textContent='25符';$('fD').textContent='七対子は25符でかためます';return 25}
var m={m2:2,m4:4,a4:4,a8:8,k8:8,k16:16,q16:16,q32:32},ms=0,k;for(k in m)ms+=m[k]*(+$(k).value);
var ex=ms+(+$('machi').value)+(+$('atama').value),s=20,d=['副底20'];
if(men&&how==='ron'){s+=10;d.push('門前ロン10')}
if(ms)d.push('面子'+ms);if(+$('machi').value)d.push('待ち2');if(+$('atama').value)d.push('雀頭'+$('atama').value);
s+=ex;var r;
if(how==='tsumo'&&men&&ex===0){r=20;d=['平和ツモは20符']}
else{if(how==='tsumo'){s+=2;d.push('ツモ2')}r=Math.ceil(s/10)*10;if(r<30&&!(how==='tsumo'&&men&&ex===0)){if(r===20)d=['鳴いて符が20符のままなので30符'];r=30}}
if(how==='ron'&&men&&ex===0)d=['平和ロンは30符'];
$('fOut').textContent=r+'符';$('fD').textContent=d.join('＋')+(d.length>1?'＝'+s+'→'+r+'符':'');return r}
function table(){var oya=S.tb===1,kiri=$('kiri').checked,kz=$('kazoe').checked,fus=[20,25,30,40,50,60,70,80,90,100,110],h,i;
var x='<thead><tr><th>符</th>';for(h=1;h<=4;h++)x+='<th class="r">'+h+'翻</th>';x+='</tr></thead><tbody>';
fus.forEach(function(f){x+='<tr><td>'+f+'符</td>';for(h=1;h<=4;h++){var p=pay(h,f,oya,kiri,kz),r=valid(h,f,'ron')?fmt(p.ron):'-',t=valid(h,f,'tsumo')?(oya?fmt(p.to)+'オール':fmt(p.tk)+'/'+fmt(p.to)):'-';
x+='<td class="r">'+r+'<br><small>'+t+'</small></td>'}x+='</tr>'});
$('tbl').innerHTML=x+'</tbody>'}
tabs('oya','oya',calc);tabs('agari','how',fuCalc);tabs('tb','tb',table);
['han','fu','hon','kyo','kiri','kazoe'].forEach(function(i){$(i).addEventListener('change',calc)});
['menzen','chiitoi','machi','atama','m2','m4','a4','a8','k8','k16','q16','q32'].forEach(function(i){$(i).addEventListener('change',fuCalc)});
$('fUse').addEventListener('click',function(){var f=fuCalc();$('fu').value=String(f);calc();$('han').scrollIntoView({behavior:'smooth',block:'center'})});
var q=new URLSearchParams(location.search),qh=+q.get('h'),qf=+q.get('f');
if(qh>=1&&qh<=13)$('han').value=String(qh);if([20,25,30,40,50,60,70,80,90,100,110].indexOf(qf)>=0)$('fu').value=String(qf);
if(q.get('o')==='1'){$('oya').children[1].click()}
calc();fuCalc();
})();
