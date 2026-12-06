(function(){
var $=function(i){return document.getElementById(i)};
function z2h(s){return String(s).replace(/[０-９．，]/g,function(c){return String.fromCharCode(c.charCodeAt(0)-0xFEE0)})}
function num(id){var x=parseFloat(z2h($(id).value).replace(/,/g,''));return isFinite(x)?x:NaN}
function r1(x){return (Math.round(x*10+1e-9)/10).toFixed(1)}
function r2(x){return (Math.round(x*100+1e-9)/100).toFixed(2)}
var tab='hs';
function setTab(s){tab=s;[].forEach.call(document.querySelectorAll('#tabs button'),function(b){b.classList.toggle('on',b.getAttribute('data-s')===s)});$('p_hs').classList.toggle('hide',s!=='hs');$('p_uni').classList.toggle('hide',s!=='uni');calc()}
[].forEach.call(document.querySelectorAll('#tabs button'),function(b){b.onclick=function(){setTab(b.getAttribute('data-s'))}});
var GAI=[[4.3,'A'],[3.5,'B'],[2.7,'C'],[1.9,'D'],[0,'E']];
function gai(v){for(var i=0;i<GAI.length;i++)if(v>=GAI[i][0]-1e-9)return GAI[i][1];return 'E'}
function hs(){
 var c=[0,0,0,0,0,0],ok=true;
 for(var g=1;g<=5;g++){var v=num('n'+g);if(!(v>=0)||Math.floor(v)!==v)ok=false;c[g]=v}
 var n=c[1]+c[2]+c[3]+c[4]+c[5],sum=c[1]+2*c[2]+3*c[3]+4*c[4]+5*c[5];
 if(!ok||!(n>0)){$('err1').classList.remove('hide');['o_avg','o_raw','o_sum','o_gai','o_nx','o_need'].forEach(function(i){$(i).textContent='-'});$('o_needn').textContent='';return}
 $('err1').classList.add('hide');
 var avg=sum/n,rd=Math.round(sum*10/n+1e-9)/10;
 $('o_avg').textContent=rd.toFixed(1);$('o_raw').textContent=avg.toFixed(3);$('o_sum').textContent=sum+'／'+n;
 var gg=gai(rd);$('o_gai').textContent=gg;
 var nx='-';for(var i=GAI.length-1;i>0;i--){if(rd<GAI[i-1][0]-1e-9){nx=GAI[i-1][1]+'まで あと'+(GAI[i-1][0]-rd).toFixed(1);break}}
 if(gg==='A')nx='いちばん上の区分';$('o_nx').textContent=nx;
 // 目標
 var tg=num('tg'),rest=num('rest');
 if(!(tg>0&&tg<=5)||!(rest>=0)){$('o_need').textContent='-';$('o_needn').textContent='目標は0より大きく5以下、科目数は0以上で入れてください。';return}
 var lim=tg-0.05,N=n+rest;
 if(rest===0){$('o_need').textContent=rd>=tg-1e-9?'届いています':'届きません';$('o_needn').textContent='これからの科目が0なので、今の評定平均 '+rd.toFixed(1)+' のままです。';return}
 var need=(lim*N-sum)/rest;
 if(need<=1+1e-9){$('o_need').textContent='全部1でも届く';$('o_needn').textContent='今の合計のままで、目標 '+Number(tg).toFixed(1)+' を下回りません。'}
 else if(need>5+1e-9){var mx=Math.round((sum+5*rest)*10/N+1e-9)/10;$('o_need').textContent='届きません';$('o_needn').textContent='これからの'+rest+'科目が全部5でも、評定平均は '+mx.toFixed(1)+' までです。'}
 else{var tot=Math.ceil(lim*N-sum-1e-9);$('o_need').textContent=need.toFixed(2)+' 以上';
  var k5=Math.max(0,tot-4*rest);var t=tot<=4*rest?'たとえば全部4なら合計 '+(4*rest)+'。':'全部4に加えて、5があと '+k5+' 科目必要。';
  $('o_needn').textContent='これからの'+rest+'科目の評定の合計を '+tot+' 以上にすると、全体の評定平均が '+Number(tg).toFixed(1)+'（四捨五入）に届きます。'+t}
}
// 大学
var SC={s:[['S',4],['A',3],['B',2],['C',1],['不可',0]],y:[['秀',4],['優',3],['良',2],['可',1],['不可',0]],a:[['A+',4.3],['A',4],['B',3],['C',2],['D',1],['F',0]]};
var rows=[['英語',2,1],['数学',2,0],['経済学入門',4,2],['体育',1,0],['ゼミ',2,3]];
function sc(){return SC[$('sc').value]}
function drawRows(){var s=sc(),h='<tr><th>科目（メモ）</th><th class="r">単位</th><th>評価</th></tr>';
 rows.forEach(function(r,i){var o='<option value="">（なし）</option>';s.forEach(function(g,j){o+='<option value="'+j+'"'+(r[2]===j?' selected':'')+'>'+g[0]+'（'+g[1]+'）</option>'});o+='<option value="x"'+(r[2]==='x'?' selected':'')+'>数えない</option>';
  h+='<tr><td><input data-i="'+i+'" data-k="0" value="'+String(r[0]).replace(/"/g,'&quot;')+'"></td><td style="width:70px"><input data-i="'+i+'" data-k="1" inputmode="decimal" value="'+r[1]+'"></td><td style="width:120px"><select data-i="'+i+'" data-k="2">'+o+'</select></td></tr>'});
 $('rows').innerHTML=h;
 [].forEach.call($('rows').querySelectorAll('input,select'),function(e){e.oninput=e.onchange=function(){var i=+e.getAttribute('data-i'),k=+e.getAttribute('data-k');var v=e.value;if(k===2)v=(v===''||v==='x')?v:+v;rows[i][k]=v;calc()}});
 $('gpnote').textContent='点：'+s.map(function(g){return g[0]+'='+g[1]}).join('・')+'。大学によって配点や不可の扱いがちがうので、学生便覧で確かめてください。'}
$('sc').onchange=function(){rows.forEach(function(r){if(typeof r[2]==='number'&&r[2]>=sc().length)r[2]=sc().length-1});drawRows();calc()};
$('add').onclick=function(){for(var i=0;i<5;i++)rows.push(['','','']);drawRows();calc()};
function uni(){var s=sc(),cr=0,qp=0,ok=0,dist={};
 rows.forEach(function(r){var u=parseFloat(z2h(r[1]));if(!(u>0)||r[2]===''||r[2]==='x'||typeof r[2]!=='number')return;var g=s[r[2]];cr+=u;qp+=g[1]*u;if(g[1]>0)ok+=u;dist[g[0]]=(dist[g[0]]||0)+u});
 $('o_cr').textContent=cr?cr+'単位':'-';$('o_qp').textContent=cr?r2(qp):'-';$('o_ok').textContent=cr?ok+'単位':'-';
 $('o_dist').textContent=cr?s.filter(function(g){return dist[g[0]]}).map(function(g){return g[0]+' '+dist[g[0]]}).join('・'):'-';
 var gpa=cr?qp/cr:NaN;$('o_gpa').textContent=cr?r2(gpa):'-';
 var pg=num('pg'),pc=num('pc');if(!(pg>=0))pg=0;if(!(pc>=0))pc=0;
 var tc=cr+pc,tq=qp+pg*pc;$('o_tot').textContent=tc?r2(tq/tc):'-';$('o_totc').textContent=tc?tc+'単位':'-';
 var ug=num('ug'),uc=num('uc'),mx=s[0][1];
 if(!(ug>=0)||!(uc>0)){$('o_uneed').textContent='-';$('o_uneedn').textContent='目標と、このあと取る単位数（0より大きい数）を入れてください。';return}
 var need=(ug*(tc+uc)-tq)/uc;
 if(need<=1e-9){$('o_uneed').textContent='0でも届く';$('o_uneedn').textContent='今の通算のままで目標 '+ug+' を下回りません。'}
 else if(need>mx+1e-9){$('o_uneed').textContent='届きません';$('o_uneedn').textContent='このあと'+uc+'単位を全部いちばん上の評価にしても、通算は '+r2((tq+mx*uc)/(tc+uc))+' までです。単位数をふやすと届くこともあります。'}
 else{$('o_uneed').textContent=r2(need+0.004999)+' 以上';$('o_uneedn').textContent='このあと'+uc+'単位を平均 '+r2(need+0.004999)+' 以上で取ると、通算 '+(tc+uc)+'単位でGPA '+ug+' に届きます。'}
}
function table(){var h='<tr><th>科目数</th>';var ks=[0,2,4,6,8,10];ks.forEach(function(k){h+='<th class="r">5が'+k+'</th>'});h+='</tr>';
 [10,12,15,20,25,30].forEach(function(n){h+='<tr><td>'+n+'科目</td>';ks.forEach(function(k){h+='<td class="r">'+(k<=n?r1((4*n+k)/n):'')+'</td>'});h+='</tr>'});$('tq').innerHTML=h}
function calc(){if(tab==='hs')hs();else uni()}
$('paste').oninput=function(){var a=z2h(this.value).match(/[1-5]/g);if(!a)return;var c={1:0,2:0,3:0,4:0,5:0};a.forEach(function(x){c[x]++});for(var g=1;g<=5;g++)$('n'+g).value=c[g];calc()};
['n1','n2','n3','n4','n5','tg','rest','pg','pc','ug','uc'].forEach(function(i){$(i).oninput=calc});
$('cp').onclick=function(){var p=new URLSearchParams();p.set('t',tab);['n5','n4','n3','n2','n1','tg','rest'].forEach(function(i){p.set(i,z2h($(i).value))});var u=location.origin+location.pathname+'?'+p.toString();
 var done=function(){$('cp').textContent='コピーしました'};try{navigator.clipboard.writeText(u).then(done,function(){prompt('URL',u)})}catch(e){prompt('URL',u)}};
try{var q=new URLSearchParams(location.search);['n5','n4','n3','n2','n1','tg','rest'].forEach(function(i){if(q.get(i)!==null)$(i).value=q.get(i)});if(q.get('t')==='uni')tab='uni'}catch(e){}
drawRows();table();setTab(tab);
})();
