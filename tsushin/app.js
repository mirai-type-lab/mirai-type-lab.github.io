(function(){
function $(i){return document.getElementById(i)}
function num(v){v=String(v).replace(/[０-９．]/g,function(c){return String.fromCharCode(c.charCodeAt(0)-0xFEE0)}).replace(/[,，\s]/g,'');var x=parseFloat(v);return isFinite(x)?x:NaN}
function f(x,d){return x.toLocaleString('ja-JP',{minimumFractionDigits:d,maximumFractionDigits:d})}
function B(){return $('bin').checked?1024:1000}
// bytes -> 読みやすい
function sz(b){var k=B(),u=['B','KB','MB','GB','TB'],i=0;while(b>=k&&i<4){b/=k;i++}return f(b,b<10&&i?2:(b<100&&i?1:0))+u[i]}
function tm(s){if(!isFinite(s))return '-';if(s<1)return f(s,2)+'秒';if(s<60)return f(s,1)+'秒';var d=Math.floor(s/86400);s-=d*86400;var h=Math.floor(s/3600);s-=h*3600;var m=Math.floor(s/60);var ss=Math.round(s-m*60);if(ss==60){m++;ss=0}
 return (d?d+'日':'')+(h?h+'時間':'')+(m?m+'分':'')+(!d&&!h&&ss?ss+'秒':'')||'0秒'}
function hm(h){if(!isFinite(h))return '-';var m=Math.round(h*60);return (m>=60?Math.floor(m/60)+'時間':'')+(m%60?m%60+'分':(m?'':'0分'))}
/* 1 ダウンロード */
function dl(){
 var k=B(),s=num($('d_s').value),su=+$('d_su').value,v=num($('d_v').value),vu=+$('d_vu').value,e=num($('d_e').value);
 if(!(e>0))e=100;e=Math.min(e,100);
 var pw={'0.001':1,'1':2,'1000':3,'1000000':4}[String(su)];
 var bytes=s*Math.pow(k,pw);
 var bps=vu==8?v*k*k*8:v*vu*1e6;
 if(!(bytes>0)||!(bps>0)){$('d_o').textContent='-';$('d_n').textContent='大きさと速さを入れてください。';$('d_t').innerHTML='';return}
 var t=bytes*8/(bps*e/100);
 $('d_o').textContent=tm(t);
 $('d_n').textContent=sz(bytes)+'（'+f(bytes*8/1e6,0)+'メガビット）を、実効 '+f(bps*e/100/1e6,1)+'Mbps（1秒に約'+sz(bps*e/100/8)+'）で送る計算です。実効100%なら '+tm(bytes*8/bps)+'。';
 var r='<tr><th>回線の速さ</th><th class="r">理論値</th><th class="r">実効'+f(e,0)+'%</th></tr>';
 [1,10,30,100,300,1000,10000].forEach(function(m){r+='<tr><td>'+(m>=1000?f(m/1000,0)+'Gbps':m+'Mbps')+'</td><td class="r">'+tm(bytes*8/(m*1e6))+'</td><td class="r">'+tm(bytes*8/(m*1e6*e/100))+'</td></tr>'});
 $('d_t').innerHTML=r;
}
/* 2 月の通信量 */
var A=[['動画（1080p）',30,2250,1],['動画（480p）',0,495,1],['音楽（160kbps）',60,72,0],['ビデオ通話',0,675,0],['SNS・ウェブ',60,150,0],['ゲーム・そのほか',0,50,0]];
var Q=[['4K',9000],['1080p',2250],['720p',1125],['480p',495],['360p',315]];
var box=$('acts');
A.forEach(function(a,i){var d=document.createElement('div');d.className='ac';
 d.innerHTML='<span>'+a[0]+(a[3]?'<span class="pre">'+Q.map(function(q){return '<button type="button" data-v="'+q[1]+'">'+q[0]+'</button>'}).join('')+'</span>':'')+'</span><label style="font-size:11px;color:#666">分/日<input class="mi" value="'+a[1]+'" inputmode="decimal"></label><label style="font-size:11px;color:#666">MB/時<input class="mb" value="'+a[2]+'" inputmode="decimal"></label>';
 box.appendChild(d);
 [].forEach.call(d.querySelectorAll('.pre button'),function(b){b.onclick=function(){d.querySelector('.mb').value=b.dataset.v;var q=Q.filter(function(x){return x[1]==b.dataset.v})[0];d.querySelector('span').firstChild.textContent='動画（'+q[0]+'）';all()}});
});
function rows(){return [].map.call(box.querySelectorAll('.ac'),function(d){return {nm:d.querySelector('span').firstChild.textContent,mi:num(d.querySelector('.mi').value)||0,mb:num(d.querySelector('.mb').value)||0}})}
function mon(){
 var k=B(),days=num($('m_d').value)||30,plan=num($('m_p').value),G=k*k*k;
 var t=0,r='<tr><th>使い方</th><th class="r">1日</th><th class="r">1か月</th></tr>';
 rows().forEach(function(x){var b=x.mi/60*x.mb*1e6;t+=b*days;if(x.mi>0)r+='<tr><td>'+x.nm+'</td><td class="r">'+sz(b)+'</td><td class="r">'+sz(b*days)+'</td></tr>'});
 r+='<tr class="nx"><td>合計</td><td class="r">'+sz(t/days)+'</td><td class="r">'+sz(t)+'</td></tr>';
 $('m_t').innerHTML=r;$('m_o').textContent=f(t/G,1)+'GB';
 if(plan>0){var p=t/(plan*G)*100;$('m_bar').style.width=Math.min(p,100)+'%';$('m_bar').style.background=p>100?'#c92a2a':'#f08c00';
  $('m_n').textContent='契約 '+f(plan,0)+'GB の '+f(p,0)+'%。'+(p>100?'約'+f(t/G-plan,1)+'GB 足りません。動画の画質を下げるか、Wi-Fiで見る時間を増やすと減らせます。':'あと約'+f(plan-t/G,1)+'GB の余裕があります。')}
 else{$('m_bar').style.width='0';$('m_n').textContent=''}
}
/* 3 残り */
function rem(){
 var k=B(),g=num($('r_g').value),G=k*k*k,dd=num($('r_d').value);
 if(!(g>0)){$('r_t').innerHTML='';return}
 var r='<tr><th>使い方</th><th class="r">あと見られる時間</th>'+(dd>0?'<th class="r">1日あたり</th>':'')+'</tr>';
 var seen={};rows().concat(Q.map(function(q){return {nm:'動画（'+q[0]+'）',mb:q[1]}})).forEach(function(x){if(!(x.mb>0)||seen[x.nm])return;seen[x.nm]=1;var h=g*G/(x.mb*1e6);r+='<tr><td>'+x.nm+'</td><td class="r">'+hm(h)+'</td>'+(dd>0?'<td class="r">'+hm(h/dd)+'</td>':'')+'</tr>'});
 $('r_t').innerHTML=r;
}
function setDays(){var n=new Date(),e=new Date(n.getFullYear(),n.getMonth()+1,0);$('r_d').value=e.getDate()-n.getDate()+1;$('r_dn').textContent='月末までの日数は今日（'+(n.getMonth()+1)+'/'+n.getDate()+'）から数えた初期値です（今日を含む）。';}
/* 4 換算 */
function conv(){
 var k=B(),v=num($('c_v').value);
 $('c_o').textContent=v>0?'＝1秒に約'+sz(v*1e6/8)+'・1分に約'+sz(v*1e6/8*60)+'・1時間に約'+sz(v*1e6/8*3600):'';
 var S=[['写真1枚（4MB）',4e6],['音楽1曲（8MB）',8e6],['アプリ（200MB）',2e8],['動画1本（1GB）',1e9],['ゲーム（50GB）',5e10]];
 var V=[10,100,1000];
 var r='<tr><th>大きさ</th>'+V.map(function(x){return '<th class="r">'+(x>=1000?'1Gbps':x+'Mbps')+'</th>'}).join('')+'</tr>';
 S.forEach(function(s){r+='<tr><td>'+s[0]+'</td>'+V.map(function(x){return '<td class="r">'+tm(s[1]*8/(x*1e6))+'</td>'}).join('')+'</tr>'});
 $('h_t').innerHTML=r;
}
function all(){dl();mon();rem();conv()}
document.addEventListener('input',all);document.addEventListener('change',all);
setDays();all();
})();
