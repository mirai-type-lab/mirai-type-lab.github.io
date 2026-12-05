(function(){
var R=[];
function $(i){return document.getElementById(i)}
function state(r){var n=r.length,i=0,f;for(f=0;f<9;f++){if(i>=n)return{f:f,max:10};if(r[i]===10){i++;continue}if(i+1>=n)return{f:f,max:10-r[i]};i+=2}
var t=r.slice(i);if(t.length===0)return{f:9,max:10};if(t.length===1)return{f:9,max:t[0]===10?10:10-t[0]};
if(t.length===2){if(t[0]===10)return{f:9,max:t[1]===10?10:10-t[1]};if(t[0]+t[1]===10)return{f:9,max:10};return{f:10,done:true}}return{f:10,done:true}}
function frames(r){var n=r.length,i=0,out=[],f;for(f=0;f<10;f++){if(i>=n){out.push({s:i,rl:[],sc:null});continue}
if(f===9){var t=r.slice(i),st=state(r);out.push({s:i,rl:t,sc:st.done?t.reduce(function(a,b){return a+b},0):null,ten:true});break}
if(r[i]===10){out.push({s:i,rl:[10],k:'X',sc:(i+2<n)?10+r[i+1]+r[i+2]:null});i++}
else if(i+1<n){var sp=r[i]+r[i+1]===10;out.push({s:i,rl:[r[i],r[i+1]],k:sp?'/':'',sc:sp?((i+2<n)?10+r[i+2]:null):r[i]+r[i+1]});i+=2}
else{out.push({s:i,rl:[r[i]],sc:null});i++}}return out}
function sym(rl,ten){var o=[],j;for(j=0;j<rl.length;j++){var v=rl[j],prev=j>0?rl[j-1]:null;
var fresh=(j===0)||(ten&&(prev===10||(j===2&&rl[0]!==10&&rl[0]+rl[1]===10)))||(ten&&j===2&&rl[0]===10&&rl[1]===10);
if(ten&&j===2&&rl[0]===10&&rl[1]!==10)fresh=false;
if(fresh&&v===10)o.push('X');else if(!fresh&&prev+v===10)o.push('/');else o.push(v===0?'-':String(v))}return o}
function total(r){var fs=frames(r),t=0,ok=0;fs.forEach(function(f){if(f.sc!==null){t+=f.sc;ok++}});return{t:t,fs:fs}}
function maxScore(r){var c=r.slice(),g=0;while(!state(c).done&&g<30){c.push(state(c).max);g++}return total(c).t}
function render(){var tt=total(R),st=state(R),h='',cum=0,cnt=0,sp=0,strike=0;
tt.fs.forEach(function(f,k){var s=sym(f.rl,f.ten),cell='';s.forEach(function(x){cell+='<span>'+x+'</span>';if(x==='X')strike++;if(x==='/')sp++});
var shown='';if(f.sc!==null){cum+=f.sc;shown=cum}
h+='<div class="'+(k===st.f?'cur':'')+'"><div class="fn">'+(k+1)+'</div><div class="rl">'+(cell||'<span>&nbsp;</span>')+'</div><div class="tt">'+shown+'</div></div>'});
$('sh').innerHTML=h;
var cur=0;tt.fs.forEach(function(f){if(f.sc!==null)cur+=f.sc});
$('oT').textContent=cur+(st.done?'（終了）':'');$('oM').textContent=maxScore(R);$('oS').textContent=strike+' / '+sp;
$('oN').textContent=st.done?'ゲーム終了':'0〜'+st.max+'本';
var b=$('pad').querySelectorAll('button[data-v]');for(var i=0;i<b.length;i++){var v=+b[i].getAttribute('data-v');b[i].disabled=st.done||v>st.max}
var sb=$('pad').querySelector('button[data-s]');sb.disabled=st.done||st.max===10;
if(!st.done&&st.max<10)sb.setAttribute('data-n',st.max)}
var p='';for(var v=0;v<=9;v++)p+='<button type="button" data-v="'+v+'">'+v+'</button>';
p+='<button type="button" class="x" data-v="10">X</button><button type="button" class="x" data-s="1">/</button><button type="button" class="u" id="ub" style="grid-column:span 2">1つ戻す</button><button type="button" class="u" id="cb" style="grid-column:span 2">最初から</button>';
$('pad').innerHTML=p;
$('pad').addEventListener('click',function(e){var b=e.target.closest('button');if(!b||b.disabled)return;
if(b.id==='ub'){R.pop()}else if(b.id==='cb'){if(R.length&&!confirm('入れた点を消して最初からにしますか？'))return;R=[]}
else if(b.hasAttribute('data-s')){R.push(+b.getAttribute('data-n'))}else{R.push(+b.getAttribute('data-v'))}render()});
$('tb').addEventListener('click',function(){var s=$('tx').value.replace(/[　\s,、]/g,'').toUpperCase().replace(/[０-９]/g,function(c){return String.fromCharCode(c.charCodeAt(0)-65248)}).replace(/[Ｘｘ]/g,'X').replace(/／/g,'/'),r=[],err='';
for(var i=0;i<s.length;i++){var c=s[i],st=state(r),v;if(st.done){err=(i+1)+'文字目から先は、ゲームが終わったあとなので使いませんでした。';break}
if(c==='X')v=10;else if(c==='/'){if(st.max===10){err=(i+1)+'文字目の「/」の前に1投目がありません。';break}v=st.max}
else if(c==='-'||c==='G'||c==='F')v=0;else if(/[0-9]/.test(c))v=+c;else{err=(i+1)+'文字目「'+c+'」は使えない字です。';break}
if(v>st.max){err=(i+1)+'文字目：ここでは'+st.max+'本までしか倒せません。';break}r.push(v)}
$('te').textContent=err;R=r;render()});
function avg(){var a=($('av').value.match(/\d+/g)||[]).map(Number).filter(function(x){return x<=300});
if(!a.length){['aA','aN','aH','aL'].forEach(function(i){$(i).textContent='-'});return}
var s=a.reduce(function(x,y){return x+y},0),m=s/a.length;
$('aA').textContent=(Math.round(m*10)/10).toFixed(1);$('aN').textContent=a.length+'ゲーム・'+s;
$('aH').textContent=Math.max.apply(null,a);$('aL').textContent=Math.min.apply(null,a)}
$('av').addEventListener('input',avg);render();
window._bw={state:state,total:total,maxScore:maxScore,sym:sym};
})();
