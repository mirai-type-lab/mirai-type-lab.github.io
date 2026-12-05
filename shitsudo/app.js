(function(){
var $=function(i){return document.getElementById(i)};
function es(t){return 6.1078*Math.pow(10,7.5*t/(t+237.3))}
function td(e){var a=Math.log10(e/6.1078);return 237.3*a/(7.5-a)}
function ah(e,t){return 217*e/(t+273.15)}
function di(t,r){return 0.81*t+0.01*r*(0.99*t-14.3)+46.3}
function dik(d){return d<55?'寒い':d<60?'肌寒い':d<65?'何も感じない':d<70?'快い':d<75?'暑くない':d<80?'やや暑い':d<85?'暑くて汗が出る':'暑くてたまらない'}
function tf(t,r,v){return 37-(37-t)/(0.68-0.0014*r+1/(1.76+1.4*Math.pow(v,0.75)))-0.29*t*(1-r/100)}
function n(id){var x=parseFloat(String($(id).value).replace(/[０-９．－]/g,function(c){return String.fromCharCode(c.charCodeAt(0)-0xFEE0)}).replace('ー','-'));return x}
function f(x,d){return isFinite(x)?x.toFixed(d):'-'}
function calc(){
 var t=n('t'),r=n('rh'),v=n('v');if(!isFinite(v)||v<0)v=0;
 var bad=!(t>=-40&&t<=60&&r>=1&&r<=100);$('err').classList.toggle('hide',!bad);
 var ids=['o_td','o_ah','o_di','o_tf','o_sat','o_e','o_rh2','o_ket','o_w'];
 if(bad){ids.forEach(function(i){$(i).textContent='-'});$('o_dik').textContent='';$('o_rh2n').textContent='';$('o_ketn').textContent='';return}
 var e=es(t)*r/100,d=td(e);
 $('o_td').textContent=f(d,1)+'℃';$('o_ah').textContent=f(ah(e,t),1)+'g/m³';
 var D=di(t,r);$('o_di').textContent=f(D,1);$('o_dik').textContent=dik(D);
 $('o_tf').textContent=f(tf(t,r,v),1)+'℃';$('o_sat').textContent=f(ah(es(t),t),1)+'g/m³';$('o_e').textContent=f(e,1)+'hPa';
 var t2=n('t2');
 if(t2>=-40&&t2<=60){var r2=e/es(t2)*100;
  if(r2>100){$('o_rh2').textContent='100%';$('o_rh2n').textContent=f(t2,1)+'℃は露点（'+f(d,1)+'℃）より低いので、水蒸気の一部が水（結露・霧）になります。'}
  else{$('o_rh2').textContent=f(r2,0)+'%';$('o_rh2n').textContent='水蒸気の量（'+f(ah(e,t),1)+'g/m³）はそのままで、温度が'+(t2>t?'上がると湿度は下がります。':t2<t?'下がると湿度は上がります。':'同じなら湿度も同じです。')}}
 else{$('o_rh2').textContent='-';$('o_rh2n').textContent=''}
 var ts=n('ts');
 if(isFinite(ts)){var m=ts-d;
  if(m<=0){$('o_ket').innerHTML='<span class="ng">結露しやすい</span>';$('o_ketn').textContent='表面（'+f(ts,1)+'℃）が露点（'+f(d,1)+'℃）以下です。換気や湿度を下げる、窓の断熱などで差を広げましょう。'}
  else if(m<3){$('o_ket').innerHTML='<span class="ng">ぎりぎり</span>';$('o_ketn').textContent='露点まであと'+f(m,1)+'℃。夜に冷えると結露する見込みが高いです。'}
  else{$('o_ket').innerHTML='<span class="ok">結露しにくい</span>';$('o_ketn').textContent='露点まで'+f(m,1)+'℃の余裕があります。'}}
 var jo=n('jo'),h=n('h'),rt=n('rht');
 if(jo>0&&h>0&&rt>0&&rt<=100){var vol=jo*1.62*h,need=(ah(es(t)*rt/100,t)-ah(e,t))*vol;
  $('o_w').textContent=need<=0?'足さなくてよい（もう目標以上）':f(need,0)+'g（約'+f(need,0)+'mL）・部屋'+f(vol,1)+'m³'}else $('o_w').textContent='-';
}
function table(){var T=[0,5,10,15,18,20,22,25,28,30,35],R=[30,40,50,60,70,80,90],s='<thead><tr><th>気温＼湿度</th>';
 R.forEach(function(r){s+='<th class="r">'+r+'%</th>'});s+='</tr></thead><tbody>';
 T.forEach(function(t){s+='<tr><td>'+t+'℃</td>';R.forEach(function(r){s+='<td class="r">'+td(es(t)*r/100).toFixed(1)+'</td>'});s+='</tr>'});
 $('tbl').innerHTML=s+'</tbody>'}
try{var q=new URLSearchParams(location.search);if(q.get('t'))$('t').value=q.get('t');if(q.get('rh'))$('rh').value=q.get('rh')}catch(x){}
['t','rh','v','t2','ts','jo','h','rht'].forEach(function(i){$(i).addEventListener('input',calc)});
table();calc();
})();
