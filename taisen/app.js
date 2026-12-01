(function(){
'use strict';
var $=function(id){return document.getElementById(id)};
var KEY='mtl_taisen_v1';
var st={mode:'T',title:'',names:[],seeds:[],win:{},score:{},pts:[3,1,0],dbl:false,made:false};
function save(){try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}}
function load(){try{var s=JSON.parse(localStorage.getItem(KEY)||'null');if(s&&s.names)st=Object.assign(st,s)}catch(e){}}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function rnd(n){var a=new Uint32Array(1),lim=Math.floor(4294967296/n)*n;do{crypto.getRandomValues(a)}while(a[0]>=lim);return a[0]%n}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=rnd(i+1),t=a[i];a[i]=a[j];a[j]=t}return a}
function seedOrder(P){var o=[1];while(o.length<P){var n=o.length*2,r=[];o.forEach(function(s){r.push(s,n+1-s)});o=r}return o}

function setMode(m){st.mode=m;$('tT').classList.toggle('on',m==='T');$('tL').classList.toggle('on',m==='L');$('optT').style.display=m==='T'?'':'none';$('optL').style.display=m==='L'?'':'none'}
$('tT').onclick=function(){setMode('T');if(st.made){save();render()}};
$('tL').onclick=function(){setMode('L');if(st.made){save();render()}};
$('ex').onclick=function(){$('names').value=['北町ファイターズ','南台クラブ','東小レッズ','西が丘SC','中央ブルース','緑ヶ丘キッズ'].join('\n')};

function make(){
  var ns=$('names').value.split(/\r?\n/).map(function(s){return s.trim()}).filter(Boolean);
  var seen={},dup=[];ns.forEach(function(n){if(seen[n])dup.push(n);seen[n]=1});
  if(ns.length<2){$('msg').textContent='名前を2つ以上入れてください。';return}
  if(ns.length>64){$('msg').textContent='64までです（いま'+ns.length+'）。';return}
  if(dup.length){$('msg').textContent='同じ名前があります：'+dup.slice(0,3).join('、')+'（番号などを付けて分けてください）';return}
  $('msg').textContent='';
  var order=ns.map(function(_,i){return i});if($('shuf').checked)order=shuffle(order);
  st.title=$('name').value.trim();st.names=ns;st.seeds=order;st.win={};st.score={};
  st.pts=[+$('pw').value||0,+$('pd').value||0,+$('pl').value||0];st.dbl=$('dbl').checked;st.made=true;
  save();render();
}
$('make').onclick=make;

/* ---------- トーナメント ---------- */
var H=30,W=150,G=26;
function tBuild(){
  var n=st.seeds.length,P=2;while(P<n)P*=2;
  var so=seedOrder(P),s0=so.map(function(s){return s<=n?st.seeds[s-1]:-1});
  var R=Math.log2(P),sl=[s0];
  for(var r=1;r<=R;r++){var prev=sl[r-1],cur=[];for(var j=0;j<prev.length/2;j++){
    var a=prev[2*j],b=prev[2*j+1],k=r+'-'+j,v=null;
    if(a===-1&&b===-1)v=-1;else if(a===-1&&b!=null)v=b;else if(b===-1&&a!=null)v=a;
    else if(a!=null&&b!=null&&(st.win[k]===a||st.win[k]===b))v=st.win[k];
    cur.push(v)}sl.push(cur)}
  return {P:P,R:R,sl:sl};
}
function rname(r,R){var f=R-r;return f===0?'優勝':f===1?'決勝':f===2?'準決勝':f===3?'準々決勝':r+'回戦'}
function tRender(){
  var b=tBuild(),P=b.P,R=b.R,sl=b.sl,n=st.seeds.length;
  var hgt=P*H+20,wid=(R+1)*(W+G);
  var y=[];y[0]=[];for(var i=0;i<P;i++)y[0].push(20+i*H);
  for(var r=1;r<=R;r++){y[r]=[];for(var j=0;j<sl[r].length;j++)y[r].push((y[r-1][2*j]+y[r-1][2*j+1])/2)}
  var h='<div class="scroll"><div id="br" style="width:'+wid+'px;height:'+(hgt+10)+'px"><svg width="'+wid+'" height="'+(hgt+10)+'">';
  for(r=1;r<=R;r++)for(j=0;j<sl[r].length;j++){
    var x0=(r-1)*(W+G)+W,x1=r*(W+G),xm=x0+G/2,ya=y[r-1][2*j]+12,yb=y[r-1][2*j+1]+12,yc=y[r][j]+12;
    var on=function(v){return v!=null&&v!==-1};
    h+='<path d="M'+x0+' '+ya+'H'+xm+'V'+yb+'H'+x0+'M'+xm+' '+yc+'H'+x1+'" fill="none" stroke="'+(on(sl[r][j])?'#2a5bd7':'#cfd6e4')+'" stroke-width="1.5"/>';
  }
  h+='</svg>';
  for(r=0;r<=R;r++){
    h+='<div class="rh" style="left:'+(r*(W+G))+'px;width:'+W+'px">'+(r===0?'1回戦':rname(r,R))+'</div>';
    for(j=0;j<sl[r].length;j++){
      var v=sl[r][j],cls='sl',txt='',top=y[r][j];
      if(v===-1){if(r===0){cls+=' bye';txt='（不戦勝）'}else continue}
      else if(v==null){cls+=' e';txt='—'}
      else{var sd=st.seeds.indexOf(v)+1;txt=(r===0?'<span class="sd">'+sd+'</span>':'')+esc(st.names[v]);
        if(r===R)cls+=' ch';else if(sl[r+1][j>>1]===v)cls+=' w'}
      h+='<div class="'+cls+'" style="left:'+(r*(W+G))+'px;top:'+top+'px;width:'+W+'px" data-r="'+r+'" data-j="'+j+'" title="'+(v!=null&&v!==-1?esc(st.names[v]):'')+'">'+(r===R&&v!=null&&v!==-1?'🏆 ':'')+txt+'</div>';
    }
  }
  h+='</div></div>';
  var games=n-1,byes=P-n;
  $('out').innerHTML=head()+h;
  $('hint').textContent=n+'人・'+games+'試合（'+R+'回戦まで'+(byes?'、不戦勝'+byes:'')+'）。名前を押すと勝ち上がります。';
  $('br').onclick=function(e){var t=e.target.closest('.sl');if(!t||t.classList.contains('e')||t.classList.contains('bye'))return;
    var r=+t.dataset.r,j=+t.dataset.j;if(r>=R)return;var v=sl[r][j];if(v==null||v===-1)return;
    var o=sl[r][j^1];if(o==null){return}
    if(o===-1)return;
    var k=(r+1)+'-'+(j>>1);if(st.win[k]===v){delete st.win[k]}else st.win[k]=v;save();tRender()};
}
function tText(){var b=tBuild(),out=[];for(var r=1;r<=b.R;r++){out.push('【'+rname(r,b.R)+'】');var p=b.sl[r-1];for(var j=0;j<p.length/2;j++){var a=p[2*j],c=p[2*j+1];if(a===-1||c===-1)continue;var nm=function(v){return v==null?'（未定）':st.names[v]};var w=b.sl[r][j];out.push(nm(a)+' 対 '+nm(c)+(w!=null&&w!==-1?' → '+nm(w)+' の勝ち':''))}}var ch=b.sl[b.R][0];if(ch!=null&&ch!==-1)out.push('優勝：'+st.names[ch]);return out.join('\n')}

/* ---------- 総当たり ---------- */
function lRounds(){
  var t=st.seeds.slice();if(t.length%2)t.push(-1);var m=t.length,rs=[];
  for(var r=0;r<m-1;r++){var ps=[];for(var i=0;i<m/2;i++){var a=t[i],b=t[m-1-i];if(r%2&&i===0){var x=a;a=b;b=x}ps.push([a,b])}rs.push(ps);t.splice(1,0,t.pop())}
  if(st.dbl){var back=rs.map(function(ps){return ps.map(function(p){return[p[1],p[0]]})});rs=rs.concat(back)}
  return rs;
}
function sk(r,a,b){return r+':'+a+'-'+b}
function lStats(rs){
  var n=st.names.length,s={};st.seeds.forEach(function(i){s[i]={i:i,g:0,w:0,d:0,l:0,f:0,a:0,p:0}});var h2h={};
  rs.forEach(function(ps,r){ps.forEach(function(p){if(p[0]===-1||p[1]===-1)return;var sc=st.score[sk(r,p[0],p[1])];if(!sc||sc[0]===''||sc[1]===''||sc[0]==null||sc[1]==null)return;
    var x=+sc[0],y=+sc[1],A=s[p[0]],B=s[p[1]];A.g++;B.g++;A.f+=x;A.a+=y;B.f+=y;B.a+=x;
    var pa,pb;if(x>y){A.w++;B.l++;pa=st.pts[0];pb=st.pts[2]}else if(x<y){B.w++;A.l++;pa=st.pts[2];pb=st.pts[0]}else{A.d++;B.d++;pa=pb=st.pts[1]}
    A.p+=pa;B.p+=pb;h2h[p[0]+'>'+p[1]]=(h2h[p[0]+'>'+p[1]]||0)+pa;h2h[p[1]+'>'+p[0]]=(h2h[p[1]+'>'+p[0]]||0)+pb})});
  var arr=Object.keys(s).map(function(k){return s[k]});
  function cmp(a,b){return b.p-a.p||(b.f-b.a)-(a.f-a.a)||b.f-a.f}
  arr.sort(function(a,b){return cmp(a,b)||((h2h[b.i+'>'+a.i]||0)-(h2h[a.i+'>'+b.i]||0))||st.seeds.indexOf(a.i)-st.seeds.indexOf(b.i)});
  arr.forEach(function(x,k){var pv=arr[k-1];x.rk=(pv&&cmp(pv,x)===0&&(h2h[pv.i+'>'+x.i]||0)===(h2h[x.i+'>'+pv.i]||0))?pv.rk:k+1});
  return {arr:arr,s:s};
}
function lRender(){
  var rs=lRounds(),n=st.names.length,total=0;
  var h='<h2>順位表</h2><div class="scroll" id="rank"></div><h2>星取表</h2><div class="scroll" id="star"></div><h2>対戦の順番と結果</h2><div class="card" id="mts">';
  rs.forEach(function(ps,r){h+='<div class="sec">第'+(r+1)+'節</div>';var rest=[];
    ps.forEach(function(p){if(p[0]===-1||p[1]===-1){rest.push(p[0]===-1?p[1]:p[0]);return}total++;var sc=st.score[sk(r,p[0],p[1])]||['',''];
      h+='<div class="mt'+(sc[0]!==''&&sc[1]!==''?' d':'')+'"><span class="n r">'+esc(st.names[p[0]])+'</span><input inputmode="numeric" data-k="'+sk(r,p[0],p[1])+'" data-s="0" value="'+esc(sc[0])+'" aria-label="点数"> − <input inputmode="numeric" data-k="'+sk(r,p[0],p[1])+'" data-s="1" value="'+esc(sc[1])+'" aria-label="点数"><span class="n">'+esc(st.names[p[1]])+'</span></div>'});
    if(rest.length)h+='<div class="rest">休み：'+esc(st.names[rest[0]])+'</div>'});
  h+='</div>';
  $('out').innerHTML=head()+h;
  $('hint').textContent=n+'チーム・'+rs.length+'節・全'+total+'試合。点数を入れると順位が自動で変わります（勝ち'+st.pts[0]+'・分け'+st.pts[1]+'・負け'+st.pts[2]+'）。';
  $('mts').oninput=function(e){var t=e.target;if(!t.dataset.k)return;var v=t.value.replace(/[０-９]/g,function(c){return String.fromCharCode(c.charCodeAt(0)-65248)}).replace(/[^0-9]/g,'');if(v!==t.value)t.value=v;
    var sc=st.score[t.dataset.k]||['',''];sc[+t.dataset.s]=v;if(sc[0]===''&&sc[1]==='')delete st.score[t.dataset.k];else st.score[t.dataset.k]=sc;
    var both=sc[0]!==''&&sc[1]!=='';t.parentNode.classList.toggle('d',both);save();lTables(rs)};
  lTables(rs);
}
function lTables(rs){
  var r=lStats(rs),h='<table><tr><th>順位</th><th>チーム</th><th>試合</th><th>勝</th><th>分</th><th>負</th><th>得点</th><th>失点</th><th>差</th><th>勝ち点</th></tr>';
  r.arr.forEach(function(x){var d=x.f-x.a;h+='<tr><td>'+x.rk+'</td><td class="l">'+esc(st.names[x.i])+'</td><td>'+x.g+'</td><td>'+x.w+'</td><td>'+x.d+'</td><td>'+x.l+'</td><td>'+x.f+'</td><td>'+x.a+'</td><td>'+(d>0?'+':'')+d+'</td><td><b>'+x.p+'</b></td></tr>'});
  $('rank').innerHTML=h+'</table>';
  var cell={};rs.forEach(function(ps,ri){ps.forEach(function(p){if(p[0]===-1||p[1]===-1)return;var sc=st.score[sk(ri,p[0],p[1])];if(!sc||sc[0]===''||sc[1]==='')return;
    var x=+sc[0],y=+sc[1];(cell[p[0]+'_'+p[1]]=cell[p[0]+'_'+p[1]]||[]).push((x>y?'○':x<y?'●':'△')+x+'-'+y);(cell[p[1]+'_'+p[0]]=cell[p[1]+'_'+p[0]]||[]).push((y>x?'○':y<x?'●':'△')+y+'-'+x)})});
  var ids=st.seeds;h='<table><tr><th></th>'+ids.map(function(i){return'<th>'+esc(st.names[i].slice(0,6))+'</th>'}).join('')+'</tr>';
  ids.forEach(function(a){h+='<tr><td class="l">'+esc(st.names[a])+'</td>'+ids.map(function(b){return a===b?'<td class="x"></td>':'<td>'+(cell[a+'_'+b]||[]).join('<br>')+'</td>'}).join('')+'</tr>'});
  $('star').innerHTML=h+'</table>';
}
function lText(){var rs=lRounds(),r=lStats(rs),o=['【順位】'];r.arr.forEach(function(x){o.push(x.rk+'位 '+st.names[x.i]+'　勝ち点'+x.p+'（'+x.w+'勝'+x.d+'分'+x.l+'敗、得失点差'+(x.f-x.a)+'）')});
  rs.forEach(function(ps,ri){o.push('【第'+(ri+1)+'節】');ps.forEach(function(p){if(p[0]===-1||p[1]===-1){o.push('休み：'+st.names[p[0]===-1?p[1]:p[0]]);return}var sc=st.score[sk(ri,p[0],p[1])];o.push(st.names[p[0]]+' '+(sc&&sc[0]!==''&&sc[1]!==''?sc[0]+'-'+sc[1]:'対')+' '+st.names[p[1]])})});return o.join('\n')}

function head(){return st.title?'<h2 style="text-align:center;font-size:18px">'+esc(st.title)+'</h2>':''}
function render(){if(!st.made){$('out').innerHTML='';$('act').style.display='none';$('hint').textContent='';return}$('act').style.display='';if(st.mode==='T')tRender();else lRender()}
$('prt').onclick=function(){window.print()};
$('cp').onclick=function(){var t=(st.title?st.title+'\n':'')+(st.mode==='T'?tText():lText());
  (navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(function(){$('hint').textContent='コピーしました。'},function(){prompt('コピーしてください',t)})};
$('clr').onclick=function(){if(!confirm('勝ち上がり・点数を消します（組み合わせはそのまま）。'))return;st.win={};st.score={};save();render()};

load();setMode(st.mode);
if(st.names.length){$('names').value=st.names.join('\n');$('name').value=st.title||'';$('pw').value=st.pts[0];$('pd').value=st.pts[1];$('pl').value=st.pts[2];$('dbl').checked=!!st.dbl}
render();
})();
