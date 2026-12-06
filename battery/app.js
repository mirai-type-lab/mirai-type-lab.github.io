(function(){
var $=function(i){return document.getElementById(i)};
function num(id){var v=String($(id).value).replace(/[０-９．]/g,function(c){return String.fromCharCode(c.charCodeAt(0)-0xFEE0)}).replace(/,/g,'');var x=parseFloat(v);return isFinite(x)?x:NaN}
function f(x,d){return x.toLocaleString('ja-JP',{maximumFractionDigits:d,minimumFractionDigits:0})}
function hm(h){if(!isFinite(h)||h<=0)return '-';var m=Math.round(h*60);if(m<60)return m+'分';return Math.floor(m/60)+'時間'+(m%60?(m%60)+'分':'')}
var mode='mah';
function wh(){var c=num('c');if(mode==='wh')return c;return c*num('v')/1000}
function calc(){
 var W=wh(),e=num('e')/100,bad=!(W>0&&e>0&&e<=1);
 $('err').classList.toggle('hide',!bad);
 if(bad){['o_wh','o_use','o_n','o_h','o_t'].forEach(function(i){$(i).textContent='-'});return}
 var U=W*e;
 $('o_wh').textContent=f(W,1)+' Wh';
 $('o_mah').textContent=mode==='wh'?('3.7Vなら約'+f(W*1000/3.7,0)+'mAh'):'';
 $('o_use').textContent=f(U,1)+' Wh';
 $('o_air').innerHTML=W<=100?'<span class="ok">100Wh以下</span>：多くの航空会社で機内に持ちこめる大きさです（預け荷物は不可）。':W<=160?'<span class="ng">100Wh超〜160Wh</span>：持ちこめる個数に制限がある大きさです（多くは2個まで）。':'<span class="ng">160Wh超</span>：多くの航空会社で持ちこめません。';
 $('o_air').innerHTML+='<br>決まりは航空会社・国で変わります。乗る便の案内で確かめてください。';
 var dW=num('dm')*num('dv')/1000*Math.min(Math.max(num('dp'),0),100)/100;
 if(dW>0){var n=U/dW;$('o_n').textContent='約'+f(n,1)+'回';$('o_n2').textContent='機器1回分 '+f(dW,1)+'Wh。'+(n>=1?'まるごと'+Math.floor(n)+'回＋'+Math.round((n-Math.floor(n))*100)+'％くらい。':'満タンまでは届かず、'+Math.round(n*100)+'％くらいまで。')}else{$('o_n').textContent='-';$('o_n2').textContent=''}
 var load=num('w')*Math.max(num('wn')||1,1),mx=num('mx');
 if(load>0){var h=U/load;$('o_h').textContent=hm(h);$('o_bar').style.width=Math.min(100,h/24*100)+'%'}else{$('o_h').textContent='-'}
 $('o_over').classList.toggle('hide',!(mx>0&&load>mx));
 var cw=num('cw'),ce=num('ce')/100;
 $('o_t').textContent=(cw>0&&ce>0)?hm(W/(cw*ce)):'-';
 $('t_e').textContent=f(e*100,0);
 var B=[5000,10000,20000,30000],P=[3000,4000,5000,8000],s='<tr><th>バッテリー＼機器</th>'+P.map(function(p){return '<th class="r">'+f(p,0)+'mAh</th>'}).join('')+'</tr>';
 B.forEach(function(b){s+='<tr><td>'+f(b,0)+'mAh（'+f(b*3.7/1000,0)+'Wh）</td>'+P.map(function(p){return '<td class="r">'+f(b*3.7*e/(p*3.85),1)+'回</td>'}).join('')+'</tr>'});
 $('tb').innerHTML=s;
}
$('mode').addEventListener('click',function(ev){var b=ev.target.closest('button');if(!b)return;var old=mode;mode=b.dataset.m;
 [].forEach.call(this.children,function(x){x.classList.toggle('on',x===b)});
 var c=num('c'),v=num('v');if(old!==mode&&c>0&&v>0){$('c').value=mode==='wh'?f(c*v/1000,1).replace(/,/g,''):Math.round(c*1000/v)}
 $('l_c').innerHTML=mode==='wh'?'容量（Wh）<small>本体の表示の「Wh」の数字</small>':'容量（mAh）<small>本体や箱の「電池容量」（大きいほうの数字）</small>';
 $('v').disabled=mode==='wh';calc()});
$('dev').addEventListener('change',function(){if(this.value!=='x')$('dm').value=this.value;calc()});
$('ap').addEventListener('change',function(){if(this.value!=='x')$('w').value=this.value;calc()});
['c','v','e','dm','dv','dp','w','wn','mx','cw','ce'].forEach(function(i){$(i).addEventListener('input',calc)});
var q=new URLSearchParams(location.search);
if(q.get('c'))$('c').value=q.get('c');if(q.get('w'))$('w').value=q.get('w');if(q.get('d'))$('dm').value=q.get('d');
$('cp').addEventListener('click',function(){var u=location.origin+location.pathname+'?c='+encodeURIComponent($('c').value)+'&d='+encodeURIComponent($('dm').value)+'&w='+encodeURIComponent($('w').value);
 if(navigator.clipboard)navigator.clipboard.writeText(u).then(function(){$('cp').textContent='コピーしました'});else prompt('URL',u)});
calc();
})();
