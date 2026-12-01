(function(){
var $=function(i){return document.getElementById(i)};
function zen(s){return String(s).replace(/[０-９]/g,function(c){return String.fromCharCode(c.charCodeAt(0)-65248)})}
function cl(v,a,b,d){v=parseInt(zen(v),10);return isNaN(v)?d:Math.min(b,Math.max(a,v))}
function sget(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}}
function sset(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
var NAMES=[[20,40,'Grave（重々しく）'],[40,60,'Largo（幅広く、ゆるやかに）'],[60,72,'Adagio（ゆるやかに）'],[72,96,'Andante（歩くような速さで）'],[96,120,'Moderato（中くらいの速さで）'],[120,156,'Allegro（速く）'],[156,176,'Vivace（活発に）'],[176,201,'Presto（急速に）'],[201,301,'Prestissimo（きわめて速く）']];
var PRE=[60,72,80,90,100,120,140,160,180];
var S=sget('metronome_s')||{};
var bpm=cl(S.bpm,20,300,120),beats=cl(S.beat,1,12,4),acc=Array.isArray(S.acc)?S.acc:null;
var sel=$('beat');for(var i=1;i<=12;i++){var o=document.createElement('option');o.value=i;o.textContent=i+'拍子';sel.appendChild(o)}
sel.value=beats;
if(S.sub)$('sub').value=S.sub;if(S.tone)$('tone').value=S.tone;if(S.vol!=null)$('vol').value=S.vol;if(S.fl===false)$('fl').checked=false;if(S.cnt)$('cnt').checked=true;
['upn','upd','upmax'].forEach(function(k){if(S[k])$(k).value=S[k]});
function defAcc(n){var a=[];for(var i=0;i<n;i++)a.push(i===0?2:1);return a}
if(!acc||acc.length!==beats)acc=defAcc(beats);
function save(){sset('metronome_s',{bpm:bpm,beat:beats,acc:acc,sub:$('sub').value,tone:$('tone').value,vol:$('vol').value,fl:$('fl').checked,cnt:$('cnt').checked,upn:$('upn').value,upd:$('upd').value,upmax:$('upmax').value})}
function setBpm(v,keep){bpm=cl(v,20,300,bpm);$('bn').textContent=bpm;$('bpm').value=bpm;if(!keep)$('bpmn').value=bpm;
var n='';NAMES.forEach(function(x){if(bpm>=x[0]&&bpm<x[1])n=x[2]});$('tname').textContent=n+'　1拍 '+(60/bpm).toFixed(3)+'秒';
[].forEach.call($('pre').children,function(b){b.className=(+b.getAttribute('data-b')===bpm)?'on':''});save()}
$('pre').innerHTML=PRE.map(function(b){return '<button data-b="'+b+'">'+b+'</button>'}).join('');
$('pre').onclick=function(e){var b=e.target.getAttribute('data-b');if(b)setBpm(b)};
$('bpm').oninput=function(){setBpm(this.value)};
$('bpmn').oninput=function(){var v=parseInt(zen(this.value),10);if(v>=20&&v<=300)setBpm(v,true)};
$('bpmn').onchange=function(){setBpm(this.value)};
[].forEach.call(document.querySelectorAll('.pm .s'),function(b){b.onclick=function(){setBpm(bpm+(+b.getAttribute('data-d')))}});
function drawBeats(){var h='';for(var i=0;i<beats;i++)h+='<span data-i="'+i+'" class="'+(acc[i]===2?'acc':acc[i]===0?'mute':'')+'" title="'+(i+1)+'拍目"></span>';$('beats').innerHTML=h}
$('beats').onclick=function(e){var i=e.target.getAttribute('data-i');if(i==null)return;i=+i;acc[i]=acc[i]===2?1:acc[i]===1?0:2;drawBeats();save()};
sel.onchange=function(){beats=cl(sel.value,1,12,4);acc=defAcc(beats);drawBeats();save()};
['sub','tone','vol','fl','cnt','upn','upd','upmax'].forEach(function(k){$(k).onchange=save});

/* audio */
var ctx=null,timer=null,running=false,next=0,step=0,barN=0,queue=[],raf=0,master=null;
function ensure(){if(!ctx){var C=window.AudioContext||window.webkitAudioContext;if(!C)return false;ctx=new C();master=ctx.createGain();master.connect(ctx.destination)}if(ctx.state==='suspended')ctx.resume();return true}
function click(t,level){var vol=$('vol').value/100;if(vol<=0||level===0)return;var tone=$('tone').value;
var f,len,g=ctx.createGain(),o=ctx.createOscillator();
if(tone==='beep'){f=level===2?1760:level===1?880:660;len=.05;o.type='square'}
else if(tone==='wood'){f=level===2?1200:level===1?800:600;len=.06;o.type='sine'}
else{f=level===2?2000:level===1?1400:1000;len=.03;o.type='triangle'}
var amp=(level===3?.35:level===2?1:.7)*vol*(tone==='beep'?.25:.9);
o.frequency.setValueAtTime(f,t);if(tone==='wood')o.frequency.exponentialRampToValueAtTime(f*.6,t+len);
g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(amp,.0002),t+.002);g.gain.exponentialRampToValueAtTime(.0001,t+len);
o.connect(g);g.connect(master);o.start(t);o.stop(t+len+.02)}
function sched(){var sub=+$('sub').value;
while(next<ctx.currentTime+.12){var bi=Math.floor(step/sub)%beats,si=step%sub;
var lv=si===0?acc[bi]:(acc[bi]===0?0:3);click(next,lv);
if(si===0)queue.push({t:next,b:bi});
next+=60/bpm/sub;step++;
if(step%(sub*beats)===0){barN++;
if($('up').checked){var n=cl($('upn').value,1,64,4);if(barN%n===0){var mx=cl($('upmax').value,20,300,160);if(bpm<mx)setBpm(Math.min(mx,bpm+cl($('upd').value,1,20,2)))}}}}}
function draw(){if(!running)return;var now=ctx.currentTime;
while(queue.length&&queue[0].t<=now){var q=queue.shift();var sp=$('beats').children;[].forEach.call(sp,function(s,i){s.classList.toggle('hit',i===q.b)});
if(q.b===0){if($('cnt').checked)$('bar').textContent='小節 '+(curBar=curBar+1);
if($('fl').checked&&acc[0]!==0){$('main').classList.add('flash');setTimeout(function(){$('main').classList.remove('flash')},90)}}}
raf=requestAnimationFrame(draw)}
var curBar=0;
function start(){if(!ensure()){alert('このブラウザでは音を鳴らせません');return}
running=true;step=0;barN=0;curBar=0;queue=[];next=ctx.currentTime+.06;$('bar').textContent='';
sched();timer=setInterval(sched,25);raf=requestAnimationFrame(draw);$('go').textContent='ストップ';$('go').classList.add('on')}
function stop(){running=false;clearInterval(timer);cancelAnimationFrame(raf);queue=[];[].forEach.call($('beats').children,function(s){s.classList.remove('hit')});$('go').textContent='スタート';$('go').classList.remove('on')}
$('go').onclick=function(){running?stop():start()};

/* tap */
var taps=[],tapBpm=0;
function tap(){var t=performance.now();if(taps.length&&t-taps[taps.length-1]>2000)taps=[];taps.push(t);if(taps.length>12)taps.shift();
if(taps.length<2){$('tapinfo').textContent='あと3回たたいてください';$('tapuse').style.display='none';return}
var d=(taps[taps.length-1]-taps[0])/(taps.length-1);tapBpm=Math.round(60000/d);
if(taps.length<4){$('tapinfo').textContent='およそ '+tapBpm+' BPM（あと'+(4-taps.length)+'回）';$('tapuse').style.display='none';return}
$('tapinfo').innerHTML='<b style="font-size:22px">'+tapBpm+'</b> BPM（'+taps.length+'回の平均）';$('tapuse').style.display=(tapBpm>=20&&tapBpm<=300)?'inline-block':'none'}
$('tap').onclick=tap;$('tapuse').onclick=function(){setBpm(tapBpm)};
document.addEventListener('keydown',function(e){var tg=e.target.tagName;if(tg==='INPUT'||tg==='SELECT'||tg==='TEXTAREA')return;
if(e.key===' '){e.preventDefault();$('go').click()}else if(e.key==='t'||e.key==='T'){tap()}else if(e.key==='ArrowUp'||e.key==='ArrowRight'){e.preventDefault();setBpm(bpm+1)}else if(e.key==='ArrowDown'||e.key==='ArrowLeft'){e.preventDefault();setBpm(bpm-1)}});
drawBeats();setBpm(bpm);
})();
