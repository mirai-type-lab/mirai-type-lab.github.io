(function(){
'use strict';
var KEY='mirai-tokuten-v1';
var COLORS=['#d0021b','#2a5bd7','#27ae60','#e67e22','#8e44ad','#16a085'];
var NAMES=['赤','青','緑','オレンジ','むらさき','みどり青'];
var $=function(id){return document.getElementById(id);};
var S,undo=[];
function fresh(){var t=[];for(var i=0;i<6;i++)t.push({name:NAMES[i],color:COLORS[i],score:0,sets:0});return {n:2,steps:'1,2,3',snd:false,teams:t,hist:[],cm:'down',cMin:10,cSec:0};}
function load(){try{var j=JSON.parse(localStorage.getItem(KEY)||'null');if(j&&j.teams&&j.teams.length===6)return j;}catch(e){}return fresh();}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}}
S=load();
function snap(){undo.push(JSON.stringify({teams:S.teams,hist:S.hist}));if(undo.length>500)undo.shift();}
function steps(){var a=String(S.steps).replace(/[０-９]/g,function(c){return String.fromCharCode(c.charCodeAt(0)-65248);}).split(/[,、，\s]+/).map(function(x){return parseInt(x,10);}).filter(function(x){return x>0&&x<1000;});if(!a.length)a=[1];return a.slice(0,4);}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function maxScore(){var m=-Infinity,c=0;for(var i=0;i<S.n;i++){var v=S.teams[i].score;if(v>m){m=v;c=1;}else if(v===m)c++;}return {m:m,c:c};}
var ac=null;function beep(f,d){if(!S.snd)return;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();var o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f;o.connect(g);g.connect(ac.destination);g.gain.setValueAtTime(.2,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+d);o.start();o.stop(ac.currentTime+d);}catch(e){}}
function add(i,v){if(i>=S.n)return;snap();S.teams[i].score+=v;beep(v>0?880:440,.08);save();draw();}
function endSet(){var ms=maxScore(),row=[];for(var i=0;i<S.n;i++)row.push(S.teams[i].score);if(row.every(function(x){return x===0;})){msg('点が入っていないのでセットは終えていません。');return;}snap();if(ms.c===1){for(i=0;i<S.n;i++)if(S.teams[i].score===ms.m)S.teams[i].sets++;}S.hist.push(row);for(i=0;i<S.n;i++)S.teams[i].score=0;beep(660,.3);save();draw();msg(ms.c===1?'セット'+S.hist.length+'を記録しました。':'同点なのでセット数は足さずに記録しました。');}
function msg(t){$('msg').textContent=t;}
function draw(){
 var st=steps(),ms=maxScore(),h='';
 for(var i=0;i<S.n;i++){var t=S.teams[i],lead=ms.c===1&&t.score===ms.m&&ms.m!==0;
  h+='<div class="tm'+(lead?' lead':'')+'" style="--c:'+esc(t.color)+'"><div class="top"><input type="text" data-nm="'+i+'" value="'+esc(t.name)+'" maxlength="20" aria-label="チーム名"><input type="color" data-cl="'+i+'" value="'+esc(t.color)+'" aria-label="色"></div>'+
  '<div class="sc">'+t.score+'</div><div class="sets">セット '+t.sets+'</div><div class="pm"><button class="m" data-a="'+i+'" data-v="-1">−1</button>';
  st.forEach(function(v){h+='<button data-a="'+i+'" data-v="'+v+'">＋'+v+'</button>';});
  h+='</div></div>';}
 $('teams').innerHTML=h;
 var hh='';if(S.hist.length){hh='<table><tr><th>セット</th>';for(i=0;i<S.n;i++)hh+='<th>'+esc(S.teams[i].name)+'</th>';hh+='</tr>';
  S.hist.forEach(function(r,k){hh+='<tr><td>'+(k+1)+'</td>';for(var j=0;j<S.n;j++)hh+='<td>'+(r[j]==null?'':r[j])+'</td>';hh+='</tr>';});
  hh+='<tr><th>セット数</th>';for(i=0;i<S.n;i++)hh+='<th>'+S.teams[i].sets+'</th>';hh+='</tr></table>';}else hh='<p class="note">まだありません。「このセットを終える」を押すとここに残ります。</p>';
 $('hist').innerHTML=hh;
 if($('fs').classList.contains('on'))drawFs();
}
function drawFs(){var g=$('fsGrid'),n=S.n,land=innerWidth>innerHeight,cols=n===2?(land?2:1):(n<=4?2:(land?3:2));
 g.style.gridTemplateColumns='repeat('+cols+',1fr)';var rows=Math.ceil(n/cols),sz=Math.min(innerWidth/cols*0.45,(innerHeight-140)/rows*0.55),h='';
 for(var i=0;i<n;i++){var t=S.teams[i];h+='<div class="fp" style="--c:'+esc(t.color)+'" data-fa="'+i+'"><div class="n">'+esc(t.name)+'</div><div class="v" style="font-size:'+Math.max(40,sz|0)+'px">'+t.score+'</div><div class="st">セット '+t.sets+'</div><button class="mi" data-fm="'+i+'">−1</button></div>';}
 g.innerHTML=h;}
/* clock */
var run=false,base=0,acc=0,tick=null,ended=false;
function total(){return (Math.max(0,parseInt(S.cMin,10)||0)*60+Math.min(59,Math.max(0,parseInt(S.cSec,10)||0)))*1000;}
function elapsed(){return acc+(run?Date.now()-base:0);}
function fmt(ms){var s=Math.ceil(ms/1000);if(S.cm==='up')s=Math.floor(ms/1000);var m=Math.floor(s/60);s%=60;return m+':'+(s<10?'0':'')+s;}
function showClock(){var e=elapsed(),v=S.cm==='down'?Math.max(0,total()-e):e,end=S.cm==='down'&&total()-e<=0&&(e>0);
 if(end&&run){run=false;acc=total();clearInterval(tick);if(!ended){ended=true;beep(990,.6);setTimeout(function(){beep(990,.6);},700);}}
 var t=fmt(v);$('clock').textContent=t;$('fsClock').textContent=t;$('clock').classList.toggle('end',end);$('fsClock').classList.toggle('end',end);
 $('cGo').textContent=run?'停止':(e>0&&!end?'再開':'開始');}
function go(){if(run){acc=elapsed();run=false;clearInterval(tick);}else{if(S.cm==='down'&&elapsed()>=total()){acc=0;}ended=false;base=Date.now();run=true;tick=setInterval(showClock,200);}showClock();}
function creset(){run=false;clearInterval(tick);acc=0;ended=false;showClock();}
/* events */
document.addEventListener('click',function(e){var b=e.target.closest('[data-a]');if(b){add(+b.dataset.a,+b.dataset.v);return;}
 var m=e.target.closest('[data-fm]');if(m){e.stopPropagation();add(+m.dataset.fm,-1);return;}
 var f=e.target.closest('[data-fa]');if(f){add(+f.dataset.fa,steps()[0]);}});
$('teams').addEventListener('input',function(e){var t=e.target;if(t.dataset.nm!=null){S.teams[+t.dataset.nm].name=t.value;save();if(S.hist.length){var keep=t;draw();var el=document.querySelector('[data-nm="'+keep.dataset.nm+'"]');if(el){el.focus();el.setSelectionRange(el.value.length,el.value.length);}}}
 if(t.dataset.cl!=null){S.teams[+t.dataset.cl].color=t.value;save();draw();}});
$('n').addEventListener('change',function(){S.n=+this.value;save();draw();});
$('steps').addEventListener('input',function(){S.steps=this.value;save();draw();});
$('snd').addEventListener('change',function(){S.snd=this.checked;save();});
$('bUndo').onclick=$('fsUndo').onclick=function(){var u=undo.pop();if(!u){msg('戻せる操作はありません。');return;}var j=JSON.parse(u);S.teams=j.teams;S.hist=j.hist;save();draw();msg('ひとつ戻しました。');};
$('bSet').onclick=$('fsSet').onclick=endSet;
$('bReset').onclick=function(){snap();for(var i=0;i<6;i++)S.teams[i].score=0;save();draw();msg('点数を0にしました（セット数と記録は残っています）。');};
$('bAll').onclick=function(){if(!confirm('点数・セット数・記録を全部消しますか？'))return;snap();for(var i=0;i<6;i++){S.teams[i].score=0;S.teams[i].sets=0;}S.hist=[];save();draw();msg('全部消しました（ひとつ戻すで元に戻せます）。');};
$('bCopy').onclick=function(){var L=[],i,r=['チーム'];for(i=0;i<S.hist.length;i++)r.push('セット'+(i+1));r.push('今の点','セット数');L.push(r.join('\t'));
 for(i=0;i<S.n;i++){r=[S.teams[i].name];S.hist.forEach(function(h){r.push(h[i]);});r.push(S.teams[i].score,S.teams[i].sets);L.push(r.join('\t'));}
 var txt=L.join('\n');(navigator.clipboard?navigator.clipboard.writeText(txt):Promise.reject()).then(function(){msg('コピーしました。');},function(){prompt('コピーしてください',txt);});};
$('bFs').onclick=function(){$('fs').classList.add('on');drawFs();showClock();try{document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen().catch(function(){});}catch(e){}};
$('fsClose').onclick=function(){$('fs').classList.remove('on');try{document.fullscreenElement&&document.exitFullscreen();}catch(e){}};
$('fsGo').onclick=$('cGo').onclick=go;$('cReset').onclick=creset;
Array.prototype.forEach.call(document.getElementsByName('cm'),function(r){r.checked=r.value===S.cm;r.onchange=function(){S.cm=this.value;save();creset();};});
$('cMin').oninput=function(){S.cMin=this.value;save();if(!run)showClock();};$('cSec').oninput=function(){S.cSec=this.value;save();if(!run)showClock();};
addEventListener('resize',function(){if($('fs').classList.contains('on'))drawFs();});
addEventListener('keydown',function(e){if(e.target.tagName==='INPUT'||e.target.tagName==='SELECT'||e.ctrlKey&&!/z/i.test(e.key)||e.metaKey||e.altKey)return;
 var m=/^Digit([1-6])$/.exec(e.code);if(m){e.preventDefault();add(+m[1]-1,e.shiftKey?-1:1);return;}
 if(/^z$/i.test(e.key)){e.preventDefault();$('bUndo').onclick();return;}
 if(e.code==='Space'){e.preventDefault();go();}});
var q=new URLSearchParams(location.search);if(q.get('n')){var qn=parseInt(q.get('n'),10);if(qn>=2&&qn<=6)S.n=qn;}
$('n').value=S.n;$('steps').value=S.steps;$('snd').checked=S.snd;$('cMin').value=S.cMin;$('cSec').value=S.cSec;
Array.prototype.forEach.call(document.getElementsByName('cm'),function(r){r.checked=r.value===S.cm;});
draw();showClock();
})();
