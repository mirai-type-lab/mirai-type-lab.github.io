(function(){
function $(i){return document.getElementById(i)}
function z2h(s){return String(s).replace(/[０-９－ー−＋．]/g,function(c){var t={'－':'-','ー':'-','−':'-','＋':'+','．':'.'};if(t[c]!==undefined)return t[c];return String.fromCharCode(c.charCodeAt(0)-0xFEE0)})}
function parse(s){s=z2h(s).replace(/[，、,\t\n\r　;；]/g,' ').trim();if(!s)return [];var a=s.split(/\s+/),o=[];for(var i=0;i<a.length;i++){if(!/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i.test(a[i]))return null;o.push(parseFloat(a[i]))}return o}
function num(id){var s=z2h($(id).value).trim();if(!/^[+-]?(\d+\.?\d*|\.\d+)$/.test(s))return null;return parseFloat(s)}
function r4(x){var v=Math.round(x*10000)/10000;if(Object.is(v,-0)||Math.abs(v)<1e-12)v=0;return v}
function f(x){var v=r4(x);var s=String(Math.abs(v));if(/e/.test(s))s=Math.abs(v).toFixed(10).replace(/0+$/,'').replace(/\.$/,'');var p=s.split('.');p[0]=p[0].replace(/\B(?=(\d{3})+(?!\d))/g,',');return (v<0?'−':'')+p.join('.')}
function eq(x){return Math.abs(r4(x)-x)<1e-12?' ＝ ':' ≒ '}
function fp(x){return r4(x)<0?'('+f(x)+')':f(x)}
function ev(k,o){try{gtag('event','bunseki_calc',Object.assign({kind:k},o||{}))}catch(e){}}
function sum(a){var s=0;for(var i=0;i<a.length;i++)s+=a[i];return s}
function med(a){var n=a.length;if(!n)return NaN;return n%2?a[(n-1)/2]:(a[n/2-1]+a[n/2])/2}
function medTxt(a){var n=a.length;return n%2?f(a[(n-1)/2])+'（'+((n+1)/2)+'番目）':'('+f(a[n/2-1])+'＋'+f(a[n/2])+')÷2'+eq(med(a))+f(med(a))+'（'+(n/2)+'・'+(n/2+1)+'番目）'}
function nice(lo,hi){if(hi===lo){lo-=1;hi+=1}var sp=hi-lo,st=Math.pow(10,Math.floor(Math.log10(sp/5)));[1,2,5,10].some(function(m){if(sp/(st*m)<=6){st*=m;return true}});var a=Math.floor(lo/st)*st,b=Math.ceil(hi/st)*st;return {a:a,b:b,st:st}}
// 1. 1変量
function run1(){var d=parse($('d1').value);$('w1').textContent='';$('r1').innerHTML='';
 if(d===null){$('w1').textContent='数（小数・マイナスも可）をスペース・カンマ・改行で区切って入れてください。';return}
 if(d.length<2||d.length>1000){$('w1').textContent='データは 2〜1000 個にしてください（今は '+d.length+' 個）。';return}
 var n=d.length,s=d.slice().sort(function(u,v){return u-v}),S=sum(d),m=S/n;
 var lo,hi;if(n%2){lo=s.slice(0,(n-1)/2);hi=s.slice((n+1)/2)}else{lo=s.slice(0,n/2);hi=s.slice(n/2)}
 var q2=med(s),q1=med(lo),q3=med(hi);
 var iqr=q3-q1,dev=d.map(function(x){return x-m}),dd=dev.map(function(x){return x*x}),SS=sum(dd),v=SS/n,sd=Math.sqrt(v),uv=SS/(n-1);
 var sq=sum(d.map(function(x){return x*x}));
 var cnt={},mx=0;s.forEach(function(x){var k=String(x);cnt[k]=(cnt[k]||0)+1;if(cnt[k]>mx)mx=cnt[k]});
 var mode=mx>1?Object.keys(cnt).filter(function(k){return cnt[k]===mx}).map(Number).sort(function(u,v){return u-v}):[];
 var lf=q1-1.5*iqr,uf=q3+1.5*iqr,out=s.filter(function(x){return x<lf-1e-12||x>uf+1e-12});
 var h='<div class="res"><div>平均値<b>'+f(m)+'</b></div><div>中央値（Q2）<b>'+f(q2)+'</b></div><div>分散<b>'+f(v)+'</b></div><div>標準偏差<b>'+f(sd)+'</b></div><div>第1四分位数 Q1<b>'+f(q1)+'</b></div><div>第3四分位数 Q3<b>'+f(q3)+'</b></div><div>四分位範囲<b>'+f(iqr)+'</b></div><div>範囲（最大−最小）<b>'+f(s[n-1]-s[0])+'</b></div></div>';
 h+=box(s,q1,q2,q3,m,lf,uf);
 var st='小さい順：'+s.map(f).join(', ')+'（'+n+' 個）';
 st+='<br>平均値 ＝ 合計 '+f(S)+' ÷ '+n+eq(m)+f(m);
 st+='<br>中央値 Q2 ＝ '+medTxt(s);
 st+='<br>下半分 '+lo.map(f).join(', ')+(n%2?'（中央値は入れない）':'')+' の中央値 → Q1 ＝ '+f(q1);
 st+='<br>上半分 '+hi.map(f).join(', ')+' の中央値 → Q3 ＝ '+f(q3);
 st+='<br>四分位範囲 ＝ Q3 − Q1 ＝ '+f(q3)+' − '+fp(q1)+' ＝ '+f(iqr)+'、四分位偏差 ＝ '+f(iqr)+' ÷ 2 ＝ '+f(iqr/2);
 st+='<br>最小値 '+f(s[0])+'、最大値 '+f(s[n-1])+'、最頻値 '+(mode.length?(mode.length>8?mode.slice(0,8).map(f).join(', ')+' ほか':mode.map(f).join(', '))+'（'+mx+' 個ずつ）':'なし（どの値も1個）');
 st+='<br>外れ値の目安：Q1−1.5×'+f(iqr)+' ＝ '+f(lf)+' より小さい、または Q3＋1.5×'+f(iqr)+' ＝ '+f(uf)+' より大きい値 → '+(out.length?out.map(f).join(', '):'なし');
 st+='<br>分散 ＝ 偏差の2乗の和 '+f(SS)+' ÷ '+n+eq(v)+f(v)+'（別の求め方：2乗の平均 '+f(sq/n)+' − 平均の2乗 '+f(m*m)+'）';
 st+='<br>標準偏差 ＝ √'+f(v)+eq(sd)+f(sd);
 st+='<br>（参考）不偏分散 ＝ '+f(SS)+' ÷ '+(n-1)+eq(uv)+f(uv)+'、その平方根 '+f(Math.sqrt(uv));
 h+='<div class="steps">'+st+'</div>';
 if(n<=60){h+='<div class="scroll"><table class="h"><tr><th>番号</th><th class="r">x</th><th class="r">偏差 x−平均</th><th class="r">偏差の2乗</th></tr>'+d.map(function(x,i){return '<tr><td>'+(i+1)+'</td><td class="r">'+f(x)+'</td><td class="r">'+f(dev[i])+'</td><td class="r">'+f(dd[i])+'</td></tr>'}).join('')+'<tr><th>合計</th><th class="r">'+f(S)+'</th><th class="r">'+f(sum(dev))+'</th><th class="r">'+f(SS)+'</th></tr></table></div>'}
 $('r1').innerHTML=h;ev('ichi',{n:n})}
function box(s,q1,q2,q3,m,lf,uf){var n=s.length,W=640,H=150,L=30,R=610;
 var inl=s.filter(function(x){return x>=lf-1e-12&&x<=uf+1e-12}),wl=inl[0],wh=inl[inl.length-1];
 var t=nice(s[0],s[n-1]);function X(v){return L+(v-t.a)/(t.b-t.a)*(R-L)}
 var g='<svg class="bx" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="箱ひげ図">';
 for(var v=t.a;v<=t.b+t.st/2;v+=t.st){var x=X(v);g+='<line x1="'+x+'" y1="20" x2="'+x+'" y2="110" stroke="#eef1f6"/><text x="'+x+'" y="132" font-size="18" text-anchor="middle" fill="#666">'+f(v)+'</text>'}
 var y=65;g+='<line x1="'+X(wl)+'" y1="'+y+'" x2="'+X(q1)+'" y2="'+y+'" stroke="#222" stroke-width="2"/><line x1="'+X(q3)+'" y1="'+y+'" x2="'+X(wh)+'" y2="'+y+'" stroke="#222" stroke-width="2"/>';
 g+='<line x1="'+X(wl)+'" y1="'+(y-14)+'" x2="'+X(wl)+'" y2="'+(y+14)+'" stroke="#222" stroke-width="2"/><line x1="'+X(wh)+'" y1="'+(y-14)+'" x2="'+X(wh)+'" y2="'+(y+14)+'" stroke="#222" stroke-width="2"/>';
 g+='<rect x="'+X(q1)+'" y="'+(y-26)+'" width="'+Math.max(1,X(q3)-X(q1))+'" height="52" fill="#dbe4ff" stroke="#3b5bdb" stroke-width="2"/><line x1="'+X(q2)+'" y1="'+(y-26)+'" x2="'+X(q2)+'" y2="'+(y+26)+'" stroke="#3b5bdb" stroke-width="3"/>';
 g+='<text x="'+X(m)+'" y="'+(y+6)+'" font-size="18" text-anchor="middle" fill="#c92a2a">+</text>';
 s.forEach(function(x){if(x<lf-1e-12||x>uf+1e-12)g+='<circle cx="'+X(x)+'" cy="'+y+'" r="4" fill="none" stroke="#c92a2a" stroke-width="2"/>'});
 g+='</svg><p class="note">箱の左右が Q1・Q3、箱の中の線が中央値、赤い＋が平均値。ひげは外れ値をのぞいた最小値・最大値まで'+(inl.length<n?'（赤い○が外れ値）':'')+'。</p>';return g}
// 2. 2変量
function run2(){var x=parse($('dx').value),y=parse($('dy').value);$('w2').textContent='';$('r2').innerHTML='';
 if(x===null||y===null){$('w2').textContent='x と y に数をスペース・カンマ・改行で区切って入れてください。';return}
 if(x.length!==y.length){$('w2').textContent='x と y の個数がちがいます（x '+x.length+' 個・y '+y.length+' 個）。';return}
 var n=x.length;if(n<2||n>1000){$('w2').textContent='データは 2〜1000 組にしてください。';return}
 var mx=sum(x)/n,my=sum(y)/n,dx=x.map(function(v){return v-mx}),dy=y.map(function(v){return v-my});
 var sxx=sum(dx.map(function(v){return v*v})),syy=sum(dy.map(function(v){return v*v})),sxy=0;for(var i=0;i<n;i++)sxy+=dx[i]*dy[i];
 var vx=sxx/n,vy=syy/n,cv=sxy/n,sx=Math.sqrt(vx),sy=Math.sqrt(vy);
 var h='',st='x の平均 ＝ '+f(sum(x))+' ÷ '+n+eq(mx)+f(mx)+'、y の平均 ＝ '+f(sum(y))+' ÷ '+n+eq(my)+f(my);
 st+='<br>x の分散 ＝ '+f(sxx)+' ÷ '+n+eq(vx)+f(vx)+'、標準偏差 '+f(sx);
 st+='<br>y の分散 ＝ '+f(syy)+' ÷ '+n+eq(vy)+f(vy)+'、標準偏差 '+f(sy);
 st+='<br>共分散 ＝ (x の偏差)×(y の偏差) の和 '+f(sxy)+' ÷ '+n+eq(cv)+f(cv);
 if(sx<1e-12||sy<1e-12){$('w2').textContent='x か y の値がすべて同じなので、相関係数は求められません（標準偏差が 0）。';h='<div class="steps">'+st+'</div>';$('r2').innerHTML=h;return}
 var r=cv/(sx*sy);if(r>1)r=1;if(r<-1)r=-1;var a=cv/vx,b=my-a*mx;
 var ar=Math.abs(r),word=ar>=0.7?'強い':(ar>=0.4?'やや強い':(ar>=0.2?'弱い':''));word=word?(r>0?word+'正の相関':word+'負の相関'):'ほとんど相関がない';
 st+='<br>相関係数 r ＝ 共分散 ÷ (x の標準偏差 × y の標準偏差) ＝ '+f(cv)+' ÷ ('+f(sx)+' × '+f(sy)+')'+eq(r)+f(r)+' → '+word+'（目安）';
 st+='<br>回帰直線：傾き ＝ 共分散 ÷ x の分散 ＝ '+f(cv)+' ÷ '+f(vx)+eq(a)+f(a)+'、切片 ＝ '+f(my)+' − '+fp(a)+' × '+fp(mx)+eq(b)+f(b);
 h='<div class="res"><div>相関係数 r<b>'+f(r)+'</b></div><div>共分散<b>'+f(cv)+'</b></div><div>回帰直線<b style="font-size:16px">y ＝ '+f(a)+'x '+(r4(b)<0?'− '+f(-b):'＋ '+f(b))+'</b></div><div>決定係数 r²<b>'+f(r*r)+'</b></div></div>';
 h+=scat(x,y,a,b)+'<div class="steps">'+st+'</div>';
 if(n<=60){h+='<div class="scroll"><table class="h"><tr><th class="r">x</th><th class="r">y</th><th class="r">x の偏差</th><th class="r">y の偏差</th><th class="r">偏差の積</th></tr>'+x.map(function(v,i){return '<tr><td class="r">'+f(v)+'</td><td class="r">'+f(y[i])+'</td><td class="r">'+f(dx[i])+'</td><td class="r">'+f(dy[i])+'</td><td class="r">'+f(dx[i]*dy[i])+'</td></tr>'}).join('')+'<tr><th class="r">'+f(sum(x))+'</th><th class="r">'+f(sum(y))+'</th><th class="r">2乗の和 '+f(sxx)+'</th><th class="r">2乗の和 '+f(syy)+'</th><th class="r">'+f(sxy)+'</th></tr></table></div>'}
 $('r2').innerHTML=h;ev('ni',{n:n})}
function scat(x,y,a,b){var W=640,H=400,L=50,R=620,T=15,B=360;
 var tx=nice(Math.min.apply(null,x),Math.max.apply(null,x)),ty=nice(Math.min.apply(null,y),Math.max.apply(null,y));
 function X(v){return L+(v-tx.a)/(tx.b-tx.a)*(R-L)}function Y(v){return B-(v-ty.a)/(ty.b-ty.a)*(B-T)}
 var g='<svg class="bx" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="散布図と回帰直線"><defs><clipPath id="cl"><rect x="'+L+'" y="'+T+'" width="'+(R-L)+'" height="'+(B-T)+'"/></clipPath></defs>';
 for(var v=tx.a;v<=tx.b+tx.st/2;v+=tx.st)g+='<line x1="'+X(v)+'" y1="'+T+'" x2="'+X(v)+'" y2="'+B+'" stroke="#eef1f6"/><text x="'+X(v)+'" y="'+(B+20)+'" font-size="18" text-anchor="middle" fill="#666">'+f(v)+'</text>';
 for(v=ty.a;v<=ty.b+ty.st/2;v+=ty.st)g+='<line x1="'+L+'" y1="'+Y(v)+'" x2="'+R+'" y2="'+Y(v)+'" stroke="#eef1f6"/><text x="'+(L-6)+'" y="'+(Y(v)+4)+'" font-size="18" text-anchor="end" fill="#666">'+f(v)+'</text>';
 g+='<text x="'+R+'" y="'+(B+36)+'" font-size="18" text-anchor="end" fill="#444">x</text><text x="'+(L-30)+'" y="'+(T+4)+'" font-size="18" fill="#444">y</text>';
 g+='<line clip-path="url(#cl)" x1="'+X(tx.a)+'" y1="'+Y(a*tx.a+b)+'" x2="'+X(tx.b)+'" y2="'+Y(a*tx.b+b)+'" stroke="#c92a2a" stroke-width="2"/>';
 x.forEach(function(v,i){g+='<circle cx="'+X(v)+'" cy="'+Y(y[i])+'" r="4.5" fill="#3b5bdb" fill-opacity=".75"/>'});
 return g+'</svg><p class="note">青い点が散布図、赤い線が回帰直線です。</p>'}
// 3. 変換
function run3(){var m=num('tm'),s=num('ts'),a=num('ta'),b=num('tb');$('w3').textContent='';$('r3').innerHTML='';
 if(m===null||s===null||a===null||b===null){$('w3').textContent='4つとも数を入れてください。';return}
 if(s<0){$('w3').textContent='標準偏差は 0 以上の値です。';return}
 var ym=a*m+b,ys=Math.abs(a)*s,yv=a*a*s*s;
 $('r3').innerHTML='<div class="res"><div>y の平均<b>'+f(ym)+'</b></div><div>y の標準偏差<b>'+f(ys)+'</b></div><div>y の分散<b>'+f(yv)+'</b></div><div>x の分散<b>'+f(s*s)+'</b></div></div><div class="steps">y の平均 ＝ a × (x の平均) ＋ b ＝ '+fp(a)+' × '+fp(m)+' ＋ '+fp(b)+' ＝ '+f(ym)+'<br>y の標準偏差 ＝ |a| × (x の標準偏差) ＝ '+f(Math.abs(a))+' × '+f(s)+' ＝ '+f(ys)+'<br>y の分散 ＝ a² × (x の分散) ＝ '+f(a*a)+' × '+f(s*s)+' ＝ '+f(yv)+'<br>（b を足しても散らばりは変わらないので、分散・標準偏差に b は入りません）</div>';ev('henkan',{})}
var IDS=['d1','dx','dy','tm','ts','ta','tb'];
(function(){var u=new URLSearchParams(location.search);IDS.forEach(function(i){var v=u.get(i);if(v!==null&&v.length<6000)$(i).value=v});
 $('go1').onclick=run1;$('go2').onclick=run2;$('go3').onclick=run3;
 [['tm',run3],['ts',run3],['ta',run3],['tb',run3]].forEach(function(p){$(p[0]).addEventListener('keydown',function(e){if(e.key==='Enter')p[1]()})});
 $('cp').onclick=function(){var t=location.origin+location.pathname+'?'+IDS.map(function(i){return i+'='+encodeURIComponent($(i).value.trim())}).join('&');try{navigator.clipboard.writeText(t);$('cp').textContent='コピーしました'}catch(e){prompt('URL',t)}};
 run1();run2();run3()})();
})();
