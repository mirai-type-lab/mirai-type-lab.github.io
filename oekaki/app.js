(function(){
var $=function(id){return document.getElementById(id)};
var N=10,P=null,g=[],hist=[],tool=1,usedHint=false,start=0,timer=null,done=false,drag=null;
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
function fmt(s){var m=Math.floor(s/60),x=s%60;return m+':'+(x<10?'0':'')+x}
function cellSize(){var w=Math.min(document.querySelector('.wrap').clientWidth,640);var maxClue=Math.ceil(N/2);var avail=w-maxClue*9-10;var s=Math.floor(avail/N);return Math.max(18,Math.min(34,s))}
function build(cs0){var t=$('bd'),cs=cs0||cellSize(),html='<tr><th class="cx"></th>';
 for(var c=0;c<N;c++){html+='<th class="ch'+((c%5===4&&c<N-1)?' v5':'')+'" id="cc'+c+'" style="width:'+cs+'px;min-width:'+cs+'px">'+(P.cc[c].length?P.cc[c].join('<br>'):'0')+'</th>'}
 html+='</tr>';
 for(var r=0;r<N;r++){var h5=(r%5===4&&r<N-1)?' h5':'';html+='<tr><th class="rh'+h5+'" id="rc'+r+'">'+(P.rc[r].length?P.rc[r].join(' '):'0')+'</th>';
  for(var c2=0;c2<N;c2++){html+='<td class="c'+h5+((c2%5===4&&c2<N-1)?' v5':'')+'" data-r="'+r+'" data-c="'+c2+'" style="width:'+cs+'px;min-width:'+cs+'px;height:'+cs+'px"></td>'}
  html+='</tr>'}
 t.innerHTML=html;if(cs>18&&t.offsetWidth>t.parentNode.clientWidth){return build(cs-1)}paint()}
function paint(){var tds=$('bd').querySelectorAll('td.c'),cnt=0;
 for(var i=0;i<tds.length;i++){var r=+tds[i].dataset.r,c=+tds[i].dataset.c,v=g[r][c];tds[i].classList.toggle('b',v===1);tds[i].classList.toggle('x',v===2);if(v===1)cnt++}
 $('ct').textContent=cnt;
 for(var r2=0;r2<N;r2++){$('rc'+r2).classList.toggle('ok',same(NG.clue(g[r2].map(function(v){return v===1?1:0})),P.rc[r2]))}
 for(var c3=0;c3<N;c3++){var col=[];for(var r3=0;r3<N;r3++)col.push(g[r3][c3]===1?1:0);$('cc'+c3).classList.toggle('ok',same(NG.clue(col),P.cc[c3]))}
 $('ud').disabled=!hist.length||done}
function same(a,b){if(a.length!==b.length)return false;for(var i=0;i<a.length;i++)if(a[i]!==b[i])return false;return true}
function solved(){for(var r=0;r<N;r++)if(!same(NG.clue(g[r].map(function(v){return v===1?1:0})),P.rc[r]))return false;
 for(var c=0;c<N;c++){var col=[];for(var r2=0;r2<N;r2++)col.push(g[r2][c]===1?1:0);if(!same(NG.clue(col),P.cc[c]))return false}return true}
function tick(){if(!start||done)return;$('tm').textContent=fmt(Math.floor((Date.now()-start)/1000))}
function newGame(){P=NG.make(N);g=[];for(var r=0;r<N;r++)g.push(new Array(N).fill(0));hist=[];usedHint=false;done=false;start=0;$('tm').textContent='0:00';$('msg').textContent='';
 var tot=0;P.sol.forEach(function(row){row.forEach(function(v){tot+=v})});$('tt').textContent=tot;build();showBest();
 try{gtag('event','oekaki_new',{size:N})}catch(e){}}
function restart(){for(var r=0;r<N;r++)g[r].fill(0);hist=[];done=false;start=0;$('tm').textContent='0:00';$('msg').textContent='';clearMarks();paint()}
function showBest(){var b=ls('oekaki_best_'+N);$('best').textContent=b?fmt(+b):'—'}
function set(r,c,v,batch){if(g[r][c]===v)return;batch.push([r,c,g[r][c]]);g[r][c]=v}
function finish(){if(!solved())return;done=true;var s=Math.floor((Date.now()-start)/1000);$('tm').textContent=fmt(s);
 // 白マスを×で見せる
 for(var r=0;r<N;r++)for(var c=0;c<N;c++)if(g[r][c]!==1)g[r][c]=0;paint();
 var msg='クリア！ タイム '+fmt(s);
 if(!usedHint){var b=ls('oekaki_best_'+N);if(!b||s<+b){ls('oekaki_best_'+N,String(s));msg+='（自己ベスト！）'}}else msg+='（ヒントあり）';
 $('msg').textContent=msg;showBest();try{gtag('event','oekaki_clear',{size:N,sec:s,hint:usedHint?1:0})}catch(e){}}
function clearMarks(){var b=$('bd').querySelectorAll('.bad,.hl');for(var i=0;i<b.length;i++)b[i].classList.remove('bad','hl')}
function cellAt(x,y){var el=document.elementFromPoint(x,y);if(el&&el.classList&&el.classList.contains('c'))return el;return null}
var bd=$('bd');
bd.addEventListener('pointerdown',function(e){var el=e.target;if(done||!el.classList.contains('c'))return;e.preventDefault();clearMarks();
 if(!start){start=Date.now()}
 var r=+el.dataset.r,c=+el.dataset.c,cur=g[r][c];var want=tool===1?1:2;var v=cur===want?0:want;
 drag={v:v,batch:[],last:r+','+c};set(r,c,v,drag.batch);paint();try{bd.setPointerCapture&&bd.releasePointerCapture&&bd.releasePointerCapture(e.pointerId)}catch(x){}});
window.addEventListener('pointermove',function(e){if(!drag)return;var el=cellAt(e.clientX,e.clientY);if(!el)return;var k=el.dataset.r+','+el.dataset.c;if(k===drag.last)return;drag.last=k;
 var r=+el.dataset.r,c=+el.dataset.c;
 // 塗る時は×のマスを上書きしない（消す時は同じ種類だけ消す）
 if(drag.v===0){if(g[r][c]!==(tool===1?1:2))return}else if(g[r][c]!==0)return;
 set(r,c,drag.v,drag.batch);paint()});
function end(){if(!drag)return;if(drag.batch.length)hist.push(drag.batch);drag=null;paint();finish()}
window.addEventListener('pointerup',end);window.addEventListener('pointercancel',end);
$('ud').onclick=function(){if(done||!hist.length)return;var b=hist.pop();for(var i=b.length-1;i>=0;i--)g[b[i][0]][b[i][1]]=b[i][2];clearMarks();paint()};
$('ck').onclick=function(){if(done)return;clearMarks();var n=0,tds=bd.querySelectorAll('td.c');
 for(var i=0;i<tds.length;i++){var r=+tds[i].dataset.r,c=+tds[i].dataset.c,v=g[r][c];if((v===1&&P.sol[r][c]===0)||(v===2&&P.sol[r][c]===1)){tds[i].classList.add('bad');n++}}
 $('msg').textContent=n?('まちがい '+n+'マス（赤わく）'):'今のところ、まちがいはありません'};
$('hn').onclick=function(){if(done)return;clearMarks();var cand=[];for(var r=0;r<N;r++)for(var c=0;c<N;c++){var want=P.sol[r][c]===1?1:2,v=g[r][c];if(want===1?v!==1:v===1)cand.push([r,c,want]);}
 if(!cand.length){var c2=[];for(var r2=0;r2<N;r2++)for(var cc=0;cc<N;cc++)if(P.sol[r2][cc]===0&&g[r2][cc]===0)c2.push([r2,cc,2]);cand=c2}
 if(!cand.length)return;if(!start)start=Date.now();usedHint=true;var h=cand[Math.floor(Math.random()*cand.length)],b=[];set(h[0],h[1],h[2],b);hist.push(b);paint();
 var td=bd.querySelector('td[data-r="'+h[0]+'"][data-c="'+h[1]+'"]');if(td)td.classList.add('hl');$('msg').textContent='青わくのマスを'+(h[2]===1?'塗りました':'×にしました');finish()};
$('rs').onclick=restart;$('nw').onclick=newGame;
Array.prototype.forEach.call($('sz').querySelectorAll('button'),function(b){b.onclick=function(){Array.prototype.forEach.call($('sz').querySelectorAll('button'),function(x){x.classList.toggle('on',x===b)});N=+b.dataset.n;ls('oekaki_size',String(N));newGame()}});
Array.prototype.forEach.call($('tool').querySelectorAll('button'),function(b){b.onclick=function(){Array.prototype.forEach.call($('tool').querySelectorAll('button'),function(x){x.classList.toggle('on',x===b)});tool=+b.dataset.t}});
document.addEventListener('keydown',function(e){if(e.target.tagName==='INPUT')return;if(e.key==='z'||e.key==='Z'){$('ud').click()}else if(e.key==='x'||e.key==='X'){$('tool').querySelectorAll('button')[tool===1?1:0].click()}});
var s0=+ls('oekaki_size');if([5,10,15,20].indexOf(s0)>=0){N=s0;Array.prototype.forEach.call($('sz').querySelectorAll('button'),function(x){x.classList.toggle('on',+x.dataset.n===N)})}
setInterval(tick,500);var rt;window.addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(function(){if(P)build()},200)});
newGame();
})();
