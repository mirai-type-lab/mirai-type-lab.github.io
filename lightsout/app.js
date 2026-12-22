(function(){
var $=function(id){return document.getElementById(id)};
var n=5,mode=1,b,start,moves=0,hist=[],done=false,hint=-1,eb,sol=null;
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
function ev(name,p){try{gtag('event',name,p||{})}catch(e){}}
function best(){var s=ls('lo_best_'+n);if(!s){$('best').textContent='—';return}try{var o=JSON.parse(s);$('best').textContent=n+'×'+n+'：'+o.m+'手（最少'+o.min+'手のとき）'}catch(e){$('best').textContent='—'}}
function cnt(x){var c=0;for(var i=0;i<x.length;i++)c+=x[i];return c}
function draw(el,arr,click,mark){el.style.gridTemplateColumns='repeat('+n+',1fr)';el.innerHTML='';
 for(var i=0;i<n*n;i++){var d=document.createElement('button');d.className='c'+(arr[i]?' on':'')+(mark&&mark[i]?' sol':'')+(i===hint&&el.id==='bd'?' hint':'');d.setAttribute('aria-label',(Math.floor(i/n)+1)+'行'+(i%n+1)+'列 '+(arr[i]?'点灯':'消灯'));(function(i){d.onclick=function(){click(i)}})(i);el.appendChild(d);}}
function newGame(){b=LO.make(n);start=Uint8Array.from(b);moves=0;hist=[];done=false;hint=-1;$('msg').textContent='';render();ev('lightsout_start',{size:n});}
function render(){draw($('bd'),b,tap);$('mv').textContent=moves;$('lt').textContent=cnt(b);var s=LO.solve(b,n);$('mn').textContent=s?cnt(s):'—';$('ud').disabled=!hist.length||done;}
function tap(i){if(done)return;hist.push(i);LO.press(b,n,i);moves++;hint=-1;
 if(!cnt(b)){done=true;var min=cnt(LO.solve(start,n));$('msg').textContent='クリア！ '+moves+'手（この問題の最少は'+min+'手）';
  var o=null;try{o=JSON.parse(ls('lo_best_'+n)||'null')}catch(e){}if(!o||moves-min<o.m-o.min||(moves-min===o.m-o.min&&moves<o.m)){ls('lo_best_'+n,JSON.stringify({m:moves,min:min}));}best();ev('lightsout_clear',{size:n,moves:moves,min:min});}
 render();}
$('ud').onclick=function(){if(!hist.length||done)return;LO.press(b,n,hist.pop());moves++;hint=-1;$('msg').textContent='';render();};
$('rs').onclick=function(){b=Uint8Array.from(start);moves=0;hist=[];done=false;hint=-1;$('msg').textContent='';render();};
$('nw').onclick=newGame;
$('hn').onclick=function(){if(done)return;var s=LO.solve(b,n);if(!s)return;for(var i=0;i<s.length;i++)if(s[i]){hint=i;break;}$('msg').textContent='光っている枠のマスを押すと近づきます';render();ev('lightsout_hint',{size:n});};
// 解き方モード
function editInit(){eb=new Uint8Array(n*n);sol=null;editRender();}
function editRender(){draw($('eb'),eb,function(i){eb[i]^=1;sol=null;editRender();},sol);
 $('er').innerHTML=sol===null?'':(sol===false?'<span class="err">この並びは、どう押しても全部は消せません（'+n+'×'+n+'では消せない並びがあります）。</span>':'<b>'+cnt(sol)+'</b>か所を押せば全部消えます（押す順番は自由）。印のついたマスが押す場所です。');}
$('sv').onclick=function(){var s=LO.solve(eb,n);sol=s||false;editRender();ev('lightsout_solve',{size:n});};
$('ec').onclick=function(){editInit();};
$('ei').onclick=function(){for(var i=0;i<eb.length;i++)eb[i]^=1;sol=null;editRender();};
function setN(v){n=v;[].forEach.call(document.querySelectorAll('#sz button'),function(x){x.classList.toggle('on',+x.dataset.n===n)});best();newGame();editInit();}
[].forEach.call(document.querySelectorAll('#sz button'),function(x){x.onclick=function(){setN(+x.dataset.n)}});
[].forEach.call(document.querySelectorAll('#md button'),function(x){x.onclick=function(){mode=+x.dataset.m;[].forEach.call(document.querySelectorAll('#md button'),function(y){y.classList.toggle('on',y===x)});$('m1').classList.toggle('hide',mode!==1);$('m2').classList.toggle('hide',mode!==2);}});
setN(5);
})();
