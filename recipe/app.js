(function(){
function $(i){return document.getElementById(i)}
function z2h(s){return String(s).replace(/[０-９．／]/g,function(c){return String.fromCharCode(c.charCodeAt(0)-0xFEE0)})}
function num(v){var x=parseFloat(z2h(v).replace(/[,，\s]/g,''));return isFinite(x)?x:NaN}
function f(x,d){return x.toLocaleString('ja-JP',{minimumFractionDigits:0,maximumFractionDigits:d})}
var mode='p';
var EX={cake:'薄力粉 60g\n卵 2個\nグラニュー糖 60g\nバター 10g\n牛乳 大さじ1\n生クリーム 200ml\n砂糖（クリーム用） 大さじ1と1/2\nいちご 1パック\nバニラエッセンス 少々',
curry:'牛肉 300g\nじゃがいも 2個\nにんじん 1本\n玉ねぎ 1と1/2個\nサラダ油 大さじ1\n水 700ml\nカレールウ 1/2箱\n塩 少々'};
function K(){var a,b;
 if(mode==='p'){a=num($('p_a').value);b=num($('p_b').value);return {k:b/a,n:f(a,2)+'人分 → '+f(b,2)+'人分'}}
 if(mode==='r'){a=num($('r_a').value);b=num($('r_b').value);var k=b*b/(a*a),n='直径'+f(a,1)+'cm → '+f(b,1)+'cm（面積 '+f(Math.PI*a*a/4,0)+'cm² → '+f(Math.PI*b*b/4,0)+'cm²）';
  var ha=num($('r_ha').value),hb=num($('r_hb').value);if(ha>0&&hb>0){k*=hb/ha;n+='、高さ '+f(ha,1)+'→'+f(hb,1)+'cm'}return {k:k,n:n}}
 if(mode==='s'){var a1=num($('s_a1').value),a2=num($('s_a2').value),b1=num($('s_b1').value),b2=num($('s_b2').value),A=$('s_rnd').checked?Math.PI*a1*a1/4:a1*a2,B=b1*b2;
  return {k:B/A,n:'底の面積 '+f(A,0)+'cm² → '+f(B,0)+'cm²（高さは同じとして）'}}
 a=num($('x_v').value);return {k:a,n:''}}
var FR={0.25:'1/4',0.5:'1/2',0.75:'3/4',0.33:'1/3',0.67:'2/3'};
function show(x,unit){
 var q=$('rnd').checked&&/大さじ|小さじ|個|本|枚|カップ|切れ|片|かけ|束|袋|パック|箱|玉|株|房/.test(unit);
 if(q){var r=Math.round(x*4)/4;if(r===0)r=0.25;var w=Math.floor(r),fr=r-w,fs=FR[fr];
  if(!fs)return String(w);return w?w+'と'+fs:fs}
 if(/g|ml|cc|ｇ|グラム|ミリ/.test(unit)){return x>=10?String(Math.round(x)):String(Math.round(x*10)/10)}
 return String(Math.round(x*100)/100)}
// 「1と1/2」「1/2」「1.5」「２」をさがす
var RE=/(\d+(?:\.\d+)?)\s*と\s*(\d+)\/(\d+)|(\d+)\/(\d+)|(\d+(?:\.\d+)?)/g;
function conv(line,k){var s=z2h(line);if(!s.trim())return null;
 if(/少々|適量|適宜|ひとつまみ|お好み/.test(s)&&!/\d/.test(s))return {a:line,b:line,same:1};
 var eggs=0;
 var out=s.replace(RE,function(m,w,n1,d1,n2,d2,dec,off){var v=w?(+w+n1/d1):n2?(n2/d2):+dec;var after=s.slice(off+m.length,off+m.length+4),before=s.slice(Math.max(0,off-4),off);
  var nv=v*k;if(/卵|たまご|玉子/.test(s)&&/個/.test(after))eggs=nv;
  return show(nv,before+after)});
 if(eggs)out+='（約'+Math.round(eggs*50)+'g）';
 return {a:line,b:out}}
function calc(){var r=K(),k=r.k;$('k_o').textContent=isFinite(k)&&k>0?f(k,3)+' 倍':'-';
 $('k_n').textContent=r.n+(k>0&&isFinite(k)?'。焼き時間・煮る時間は同じ倍率にならないので様子を見て調整を。':'');
 var lines=$('src').value.split(/\n/),h='<tr><th>元の分量</th><th>換算後</th></tr>',txt=[];
 if(isFinite(k)&&k>0)lines.forEach(function(l){var c=conv(l,k);if(!c)return;h+='<tr><td>'+esc(c.a)+'</td><td class="'+(c.same?'':'ch')+'">'+esc(c.b)+'</td></tr>';txt.push(c.b)});
 $('out').innerHTML=txt.length?h:'';$('copy').dataset.t=txt.join('\n');
 try{localStorage.setItem('recipe_v1',JSON.stringify({m:mode,s:$('src').value}))}catch(e){}}
function esc(s){return s.replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function setMode(m){mode=m;['p','r','s','x'].forEach(function(x){$('m_'+x).hidden=x!==m});
 [].forEach.call(document.querySelectorAll('#mode button'),function(b){b.classList.toggle('on',b.dataset.m===m)});calc()}
document.querySelectorAll('#mode button').forEach(function(b){b.onclick=function(){setMode(b.dataset.m)}});
document.querySelectorAll('.pre button').forEach(function(b){b.onclick=function(){var e=b.dataset.ex;$('src').value=e==='clear'?'':EX[e];
 if(e==='cake'){$('r_a').value=15;$('r_b').value=18;setMode('r')}else if(e==='curry'){$('p_a').value=4;$('p_b').value=6;setMode('p')}else calc()}});
document.querySelectorAll('input,textarea').forEach(function(i){i.addEventListener('input',calc)});
$('copy').onclick=function(){var t=this.dataset.t||'';if(navigator.clipboard)navigator.clipboard.writeText(t).then(function(){$('cp').textContent='コピーしました'},function(){$('cp').textContent='コピーできませんでした'})};
// 早見表
var S=[10,12,15,18,21,24],h='<tr><th>元＼使う</th>'+S.map(function(s){return '<th class="r">'+s+'cm</th>'}).join('')+'</tr>';
S.forEach(function(a){h+='<tr><th>'+a+'cm</th>'+S.map(function(b){var v=b*b/(a*a);return '<td class="r"'+(a===b?' style="color:#aaa"':'')+'>'+f(v,2)+'</td>'}).join('')+'</tr>'});
$('tb').innerHTML=h;
// 初期・URL
var q=new URLSearchParams(location.search),st=null;try{st=JSON.parse(localStorage.getItem('recipe_v1')||'null')}catch(e){}
if(q.get('a')&&q.get('b')){$('r_a').value=q.get('a');$('r_b').value=q.get('b');$('src').value=EX.cake;setMode('r')}
else if(st&&st.s){$('src').value=st.s;setMode(st.m||'p')}else{$('src').value=EX.curry;$('p_a').value=4;$('p_b').value=6;setMode('p')}
})();
