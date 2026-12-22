(function(){
var $=function(i){return document.getElementById(i)};
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
function ev(n,p){try{gtag('event',n,p||{})}catch(e){}}
var mode=1,d=3,secret='',cur='',n=0,over=false,cand=[],A=[];
function esc(s){return String(s).replace(/[&<>]/g,'')}
function pick(){var p='0123456789'.split(''),s='';while(s.length<d){var i=Math.floor(Math.random()*p.length);s+=p.splice(i,1)[0]}return s}
function slots(){var h='';for(var i=0;i<d;i++)h+='<span>'+(cur[i]||'')+'</span>';$('sl').innerHTML=h;
 [].forEach.call($('pd').children,function(b){b.disabled=over||cur.indexOf(b.textContent)>=0||cur.length>=d})}
function best(){var b=ls('hb_best'+d);$('best').textContent=b?(d+'けた '+b+'回'):'—'}
function row(tb,i,g,h,b,c){var tr=document.createElement('tr');tr.innerHTML='<td>'+i+'</td><td class="g">'+esc(g)+'</td><td class="h">'+h+'</td><td class="bl">'+b+'</td><td class="cc">'+c+'</td>';$(tb).appendChild(tr)}
function showC(){[].forEach.call(document.querySelectorAll('#hs .cc'),function(x){x.style.visibility=$('sc').checked?'visible':'hidden'})}
function start1(){secret=pick();cur='';n=0;over=false;cand=A;$('hs').innerHTML='';$('msg').textContent='数字を'+d+'つ選んで「これで聞く」。';slots();best()}
function ask(){if(over)return;if(cur.length!==d){$('msg').textContent=d+'けたそろえてください。';return}
 if(n===0)ev('hitblow_start',{digits:d});n++;var s=HB.score(cur,secret);cand=HB.filter(cand,cur,s[0],s[1]);row('hs',n,cur,s[0],s[1],cand.length);showC();
 if(s[0]===d){over=true;$('msg').textContent='正解！ '+n+'回で当たりました（答え '+secret+'）';var b=+ls('hb_best'+d);if(!b||n<b){ls('hb_best'+d,n);$('msg').textContent+='　自己ベスト更新！'}best();ev('hitblow_clear',{digits:d,tries:n})}
 else $('msg').textContent=s[0]+'ヒット '+s[1]+'ブロー';cur='';slots()}
function start2(){cand=A;n=0;$('hs2').innerHTML='';$('msg2').textContent='';next2(HB.first(d))}
function next2(g){$('cg').textContent=g;$('cg').dataset.g=g;var o='';for(var i=0;i<=d;i++)o+='<option>'+i+'</option>';$('ah').innerHTML=o;$('ab').innerHTML=o;$('an').disabled=false}
function ans(){var g=$('cg').dataset.g,h=+$('ah').value,b=+$('ab').value;if(!g)return;if(h+b>d){$('msg2').textContent='ヒットとブローの合計は'+d+'以下です。';return}
 if(h===d-1&&b===1){$('msg2').textContent=(d-1)+'ヒット1ブローはありえません（もう一度たしかめてください）。';return}
 if(n===0)ev('hitblow_cpu_start',{digits:d});n++;cand=HB.filter(cand,g,h,b);row('hs2',n,g,h,b,cand.length);
 if(h===d){$('msg2').textContent='コンピュータが '+n+'回で当てました！';$('cg').dataset.g='';$('an').disabled=true;ev('hitblow_cpu_end',{digits:d,tries:n});return}
 if(!cand.length){$('msg2').textContent='答えに合う数がありません。どこかで答えをまちがえたかもしれません。「はじめから」でやり直してください。';$('cg').dataset.g='';$('an').disabled=true;return}
 $('msg2').textContent='考えています…';$('an').disabled=true;setTimeout(function(){$('msg2').textContent='のこり候補 '+cand.length+'通り';next2(cand.length===1?cand[0]:HB.best(cand,d,A))},30)}
function reset(){A=HB.all(d);$('dn').textContent=d;$('dn2').textContent=d;if(mode===1)start1();else start2()}
var ph='';for(var i=1;i<=9;i++)ph+='<button>'+i+'</button>';ph+='<button>0</button>';$('pd').innerHTML=ph;
[].forEach.call($('pd').children,function(b){b.onclick=function(){if(over||cur.length>=d||cur.indexOf(b.textContent)>=0)return;cur+=b.textContent;slots()}});
$('bk').onclick=function(){cur=cur.slice(0,-1);slots()};$('go').onclick=ask;$('nw').onclick=start1;$('nw2').onclick=start2;$('an').onclick=ans;
$('gu').onclick=function(){if(over)return;over=true;$('msg').textContent='答えは '+secret+' でした。';slots()};
$('sc').onchange=function(){ls('hb_sc',$('sc').checked?1:0);showC()};$('sc').checked=ls('hb_sc')==='1';
document.addEventListener('keydown',function(e){if(mode!==1)return;if(/^[0-9]$/.test(e.key)){if(!over&&cur.length<d&&cur.indexOf(e.key)<0){cur+=e.key;slots()}}else if(e.key==='Backspace'){cur=cur.slice(0,-1);slots()}else if(e.key==='Enter')ask()});
[].forEach.call($('md').children,function(x){x.onclick=function(){[].forEach.call($('md').children,function(y){y.className=''});x.className='on';mode=+x.dataset.m;$('m1').className='card'+(mode===1?'':' hide');$('m2').className='card'+(mode===2?'':' hide');reset()}});
[].forEach.call($('dg').children,function(x){x.onclick=function(){[].forEach.call($('dg').children,function(y){y.className=''});x.className='on';d=+x.dataset.d;reset()}});
reset();
})();
