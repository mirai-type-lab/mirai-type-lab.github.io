// お絵かきロジック（ノノグラム）の問題づくりと線の推理
var NG=(function(){
function clue(line){var r=[],c=0;for(var i=0;i<line.length;i++){if(line[i]){c++}else if(c){r.push(c);c=0}}if(c)r.push(c);return r}
// line: 配列 -1不明 0白 1黒。clueに合う置き方をすべて重ねて、確定するマスを返す（矛盾ならnull）
function solveLine(cl,line){var n=line.length,k=cl.length;
 if(k===0){for(var i=0;i<n;i++)if(line[i]===1)return null;return line.map(function(){return 0})}
 // canB[j][p]: ブロックj以降を位置p以降に置けるか（pは前の白を含まない開始可能位置）
 var memo={};var can1=new Array(n).fill(false),can0=new Array(n).fill(false);
 function ok(j,p){var key=j*(n+2)+p;if(key in memo)return memo[key];var res=false;
  if(j===k){res=true;for(var i=p;i<n;i++)if(line[i]===1){res=false;break}memo[key]=res;return res}
  var L=cl[j];
  for(var s=p;s+L<=n;s++){
   // p..s-1 は白
   if(s>p&&line[s-1]===1)break;
   var fit=true;for(var t=s;t<s+L;t++)if(line[t]===0){fit=false;break}
   if(!fit)continue;
   if(s+L<n&&line[s+L]===1)continue;
   var nx=s+L+1;
   if(ok(j+1,Math.min(nx,n))){res=true}
  }
  memo[key]=res;return res}
 if(!ok(0,0))return null;
 // 塗れる置き方を走査して印をつける
 var seen={};
 function mark(j,p){var key=j*(n+2)+p;if(seen[key])return;seen[key]=1;
  if(j===k){for(var i=p;i<n;i++)can0[i]=true;return}
  var L=cl[j];
  for(var s=p;s+L<=n;s++){
   if(s>p&&line[s-1]===1)break;
   var fit=true;for(var t=s;t<s+L;t++)if(line[t]===0){fit=false;break}
   if(!fit)continue;if(s+L<n&&line[s+L]===1)continue;
   var nx=Math.min(s+L+1,n);
   if(!ok(j+1,nx))continue;
   for(var i=p;i<s;i++)can0[i]=true;
   for(var t2=s;t2<s+L;t2++)can1[t2]=true;
   if(s+L<n)can0[s+L]=true;
   mark(j+1,nx)}
 }
 mark(0,0);
 var out=[];for(var i2=0;i2<n;i2++){out.push(can1[i2]&&!can0[i2]?1:(can0[i2]&&!can1[i2]?0:-1))}
 return out}
// 線の推理だけで全部決まるか（決まれば答えはひとつ）
function solve(rc,cc){var R=rc.length,C=cc.length,g=[];for(var r=0;r<R;r++){g.push(new Array(C).fill(-1))}
 var changed=true,guard=0;
 while(changed&&guard<200){changed=false;guard++;
  for(var r1=0;r1<R;r1++){var o=solveLine(rc[r1],g[r1]);if(!o)return null;for(var c=0;c<C;c++)if(g[r1][c]!==o[c]&&o[c]!==-1){g[r1][c]=o[c];changed=true}}
  for(var c1=0;c1<C;c1++){var col=[];for(var r2=0;r2<R;r2++)col.push(g[r2][c1]);var o2=solveLine(cc[c1],col);if(!o2)return null;for(var r3=0;r3<R;r3++)if(g[r3][c1]!==o2[r3]&&o2[r3]!==-1){g[r3][c1]=o2[r3];changed=true}}
 }
 for(var a=0;a<R;a++)for(var b=0;b<C;b++)if(g[a][b]===-1)return {grid:g,done:false};
 return {grid:g,done:true}}
function clues(g){var R=g.length,C=g[0].length,rc=[],cc=[];for(var r=0;r<R;r++)rc.push(clue(g[r]));for(var c=0;c<C;c++){var col=[];for(var r2=0;r2<R;r2++)col.push(g[r2][c]);cc.push(clue(col))}return {rc:rc,cc:cc}}
function make(n,rnd){rnd=rnd||Math.random;var dens=n<=5?0.6:(n<=10?0.58:0.6);
 for(var tries=0;tries<400;tries++){var g=[];
  for(var r=0;r<n;r++){var row=[];for(var c=0;c<n;c++)row.push(rnd()<dens?1:0);g.push(row)}
  // 白だけの行・列はさけない（0は手がかり「0」）が、全部白の盤はさける
  var cnt=0;g.forEach(function(row){row.forEach(function(v){cnt+=v})});if(cnt===0)continue;
  var cl=clues(g);var s=solve(cl.rc,cl.cc);
  if(s&&s.done)return {sol:g,rc:cl.rc,cc:cl.cc,tries:tries+1}}
 return null}
return {clue:clue,solveLine:solveLine,solve:solve,clues:clues,make:make}})();
if(typeof module!=='undefined')module.exports=NG;
