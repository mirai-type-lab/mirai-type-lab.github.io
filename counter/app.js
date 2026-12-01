(function(){
var $=function(i){return document.getElementById(i)};
var KEY='counter_s';
function sget(){try{return JSON.parse(localStorage.getItem(KEY))}catch(e){return null}}
function sset(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function zen(s){return String(s).replace(/[０-９－]/g,function(c){return c==='－'?'-':String.fromCharCode(c.charCodeAt(0)-65248)})}
function int(v,a,b,d){v=parseInt(zen(v),10);return isNaN(v)?d:Math.min(b,Math.max(a,v))}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function fmt(n){return n.toLocaleString('ja-JP')}
function mk(i){return{name:'項目'+(i+1),v:0,step:1,goal:0,start:0,neg:false}}
var S=sget();
if(!S||!Array.isArray(S.c)||!S.c.length)S={c:[mk(0)],log:[],snd:false,vib:true,fs:0};
S.log=S.log||[];
$('n').value=S.c.length;$('snd').checked=!!S.snd;$('vib').checked=S.vib!==false;
var ac=null;
function beep(up){if(!S.snd)return;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();var o=ac.createOscillator(),g=ac.createGain();o.frequency.value=up?880:440;g.gain.setValueAtTime(.2,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+.08);o.connect(g);g.connect(ac.destination);o.start();o.stop(ac.currentTime+.09)}catch(e){}}
function buzz(){if(S.vib&&navigator.vibrate)try{navigator.vibrate(15)}catch(e){}}
function now(){var d=new Date(),p=function(x){return(x<10?'0':'')+x};return d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate())+' '+p(d.getHours())+':'+p(d.getMinutes())+':'+p(d.getSeconds())}
function add(i,sign){
  var c=S.c[i];if(!c)return;var d=sign*c.step,nv=c.v+d;
  if(!c.neg&&nv<0){d=-c.v;nv=0}
  if(d===0)return;
  c.v=nv;S.log.unshift({t:now(),i:i,d:d});if(S.log.length>1000)S.log.length=1000;
  beep(d>0);buzz();sset();paint(i);
  if(typeof gtag==='function'&&S.log.length%50===1)try{gtag('event','count',{n:S.c.length})}catch(e){}
}
function undo(){var e=S.log.shift();if(!e)return;var c=S.c[e.i];if(c)c.v-=e.d;sset();render()}
function render(){
  var h='';S.c.forEach(function(c,i){
    h+='<div class="ct" id="c'+i+'"><div class="top"><input value="'+esc(c.name)+'" data-i="'+i+'" class="nm" maxlength="30" aria-label="項目'+(i+1)+'の名前"><span class="key">'+(i<9?'キー '+(i+1):'')+'</span></div>'+
    '<div class="num"></div><div class="meta"></div><div class="bar"><i></i></div>'+
    '<div class="pm"><button class="m" data-i="'+i+'" data-s="-1" aria-label="減らす">−</button><button data-i="'+i+'" data-s="1" aria-label="足す">＋</button></div>'+
    '<details><summary>設定</summary><div class="row">1回に <input type="number" class="st" data-i="'+i+'" min="1" max="1000" value="'+c.step+'"> ずつ</div>'+
    '<div class="row">目標 <input type="number" class="gl" data-i="'+i+'" min="0" max="99999999" value="'+(c.goal||'')+'" placeholder="なし"></div>'+
    '<div class="row">はじめの数 <input type="number" class="sv" data-i="'+i+'" value="'+c.start+'"></div>'+
    '<div class="row"><label><input type="checkbox" class="ng" data-i="'+i+'"'+(c.neg?' checked':'')+'> マイナスも可</label> <button class="z" data-i="'+i+'">この項目を戻す</button></div></details></div>';
  });
  $('list').innerHTML=h;S.c.forEach(function(c,i){paint(i)});
}
function paint(i){
  var c=S.c[i],el=$('c'+i);if(el){
    el.querySelector('.num').textContent=fmt(c.v);
    var m='',p=0;if(c.goal>0){p=Math.min(100,Math.max(0,c.v/c.goal*100));m=c.v>=c.goal?'目標 '+fmt(c.goal)+' 達成':'目標まであと '+fmt(c.goal-c.v)}
    if(c.step!==1)m+=(m?'・':'')+c.step+'ずつ';
    el.querySelector('.meta').textContent=m;el.querySelector('.bar i').style.width=p+'%';
    el.classList.toggle('done',c.goal>0&&c.v>=c.goal);}
  summary();fsPaint();
}
function summary(){
  var tot=0;S.c.forEach(function(c){tot+=c.v});
  var h='<b>合計 '+fmt(tot)+'</b>（'+S.c.length+'項目・押した回数 '+fmt(S.log.length)+(S.log.length>=1000?'＋':'')+'）';
  if(S.c.length>1){h+='<table><tr><th>項目</th><th>数</th><th>割合</th></tr>';S.c.forEach(function(c){h+='<tr><td>'+esc(c.name)+'</td><td class="r">'+fmt(c.v)+'</td><td class="r">'+(tot>0?(c.v/tot*100).toFixed(1)+'%':'−')+'</td></tr>'});h+='</table>'}
  $('sum').innerHTML=h;
  $('log').innerHTML=S.log.length?S.log.slice(0,1000).map(function(e){var c=S.c[e.i];return esc(e.t)+'　'+esc(c?c.name:'(消した項目)')+'　'+(e.d>0?'+':'')+e.d}).join('<br>'):'まだありません';
}
function setN(n){
  n=int(n,1,20,1);$('n').value=n;if(n===S.c.length)return;
  if(n<S.c.length){var lose=S.c.slice(n).some(function(c){return c.v!==0});if(lose&&!confirm((n+1)+'番目より後ろの項目を消します。よろしいですか？')){$('n').value=S.c.length;return}S.c.length=n;S.log=S.log.filter(function(e){return e.i<n})}
  while(S.c.length<n)S.c.push(mk(S.c.length));
  if(S.fs>=n)S.fs=0;sset();render();fsOpts();
}
$('n').addEventListener('change',function(){setN(this.value)});
$('snd').addEventListener('change',function(){S.snd=this.checked;sset()});
$('vib').addEventListener('change',function(){S.vib=this.checked;sset()});
$('list').addEventListener('click',function(e){
  var b=e.target.closest('button');if(!b)return;var i=+b.getAttribute('data-i');
  if(b.hasAttribute('data-s'))add(i,+b.getAttribute('data-s'));
  else if(b.classList.contains('z')){var c=S.c[i];if(confirm('「'+c.name+'」をはじめの数 '+c.start+' に戻しますか？')){c.v=c.start;S.log=S.log.filter(function(x){return x.i!==i});sset();paint(i)}}
});
$('list').addEventListener('input',function(e){
  var t=e.target,i=+t.getAttribute('data-i'),c=S.c[i];if(!c)return;
  if(t.classList.contains('nm')){c.name=t.value.trim()||('項目'+(i+1));summary();fsOpts()}
  else if(t.classList.contains('st'))c.step=int(t.value,1,1000,1);
  else if(t.classList.contains('gl'))c.goal=int(t.value,0,99999999,0);
  else if(t.classList.contains('sv')){var s=int(t.value,-99999999,99999999,0);if(!c.neg&&s<0)s=0;var was=c.start;c.start=s;if(c.v===was&&!S.log.some(function(x){return x.i===i}))c.v=s}
  else if(t.classList.contains('ng')){c.neg=t.checked;if(!c.neg&&c.v<0)c.v=0}
  sset();paint(i);
});
$('bUndo').addEventListener('click',undo);
$('bReset').addEventListener('click',function(){if(!confirm('すべての項目をはじめの数に戻し、記録も消します。よろしいですか？'))return;S.c.forEach(function(c){c.v=c.start});S.log=[];sset();render()});
function copy(t,okm){var done=function(){$('msg').textContent=okm};if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(done,function(){fb(t);done()});else{fb(t);done()}}
function fb(t){var a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();try{document.execCommand('copy')}catch(e){}a.remove()}
function cell(s){s=String(s);return /[",\n\t]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s}
$('bCopy').addEventListener('click',function(){var tot=0;S.c.forEach(function(c){tot+=c.v});var t='項目\t数\t割合\n'+S.c.map(function(c){return c.name.replace(/\t/g,' ')+'\t'+c.v+'\t'+(tot>0?(c.v/tot*100).toFixed(1)+'%':'')}).join('\n')+'\n合計\t'+tot+'\t'+(tot>0?'100%':'');copy(t,'結果をコピーしました（'+now()+'）')});
$('bLog').addEventListener('click',function(){var t='時刻,項目,増減\n'+S.log.slice().reverse().map(function(e){var c=S.c[e.i];return cell(e.t)+','+cell(c?c.name:'')+','+e.d}).join('\n');copy(t,'記録 '+S.log.length+' 件をCSVでコピーしました')});
/* 全画面 */
function fsOpts(){$('fsSel').innerHTML=S.c.map(function(c,i){return'<option value="'+i+'"'+(i===S.fs?' selected':'')+'>'+esc(c.name)+'</option>'}).join('');fsPaint()}
function fsPaint(){var c=S.c[S.fs]||S.c[0];$('fsName').textContent=c.name;$('fsNum').textContent=fmt(c.v)}
$('bFs').addEventListener('click',function(){fsOpts();$('fs').classList.add('on');try{if(document.documentElement.requestFullscreen)document.documentElement.requestFullscreen().catch(function(){})}catch(e){}});
function fsClose(){$('fs').classList.remove('on');try{if(document.fullscreenElement)document.exitFullscreen()}catch(e){}}
$('fsClose').addEventListener('click',fsClose);
$('fsSel').addEventListener('change',function(){S.fs=+this.value;sset();fsPaint()});
$('fsTap').addEventListener('pointerdown',function(e){e.preventDefault();add(S.fs,1);var t=$('fsTap');t.classList.remove('flash');void t.offsetWidth;t.classList.add('flash')});
$('fsMinus').addEventListener('click',function(){add(S.fs,-1)});
$('fsUndo').addEventListener('click',undo);
document.addEventListener('keydown',function(e){
  var tg=e.target&&e.target.tagName;if(tg==='INPUT'||tg==='SELECT'||tg==='TEXTAREA'||e.altKey||e.metaKey)return;
  if((e.key==='z'||e.key==='Z')){e.preventDefault();undo();return}
  if(e.ctrlKey)return;
  var m=/^Digit([1-9])$/.exec(e.code||'');
  if(m){var i=+m[1]-1;if(i<S.c.length){e.preventDefault();add(i,e.shiftKey?-1:1)}return}
  if(e.key===' '||e.key==='Enter'){if(tg==='BUTTON'&&e.key==='Enter')return;e.preventDefault();add($('fs').classList.contains('on')?S.fs:0,1);return}
  if(e.key==='Escape')fsClose();
});
document.addEventListener('keydown',function(e){if(e.ctrlKey&&(e.key==='z'||e.key==='Z')){var tg=e.target&&e.target.tagName;if(tg!=='INPUT'){e.preventDefault()}}},true);
render();fsOpts();
})();
