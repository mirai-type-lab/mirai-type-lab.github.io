// ライツアウトの計算（GF(2)で最少手数の押し方を求める）
var LO=(function(){
function press(b,n,i){var r=Math.floor(i/n),c=i%n;var d=[[0,0],[1,0],[-1,0],[0,1],[0,-1]];for(var k=0;k<5;k++){var rr=r+d[k][0],cc=c+d[k][1];if(rr>=0&&rr<n&&cc>=0&&cc<n)b[rr*n+cc]^=1;}}
// b: 0/1の配列。全部消す押し方のうち押す数が最少のもの（無ければnull）
function solve(b,n){var N=n*n,rows=[],i,j;
 for(i=0;i<N;i++){var row=new Uint8Array(N+1);var r=Math.floor(i/n),c=i%n;row[i]=1;if(r>0)row[i-n]=1;if(r<n-1)row[i+n]=1;if(c>0)row[i-1]=1;if(c<n-1)row[i+1]=1;row[N]=b[i]?1:0;rows.push(row);}
 var piv=[],pr=0,isP=new Uint8Array(N);
 for(j=0;j<N&&pr<N;j++){var s=-1;for(i=pr;i<N;i++)if(rows[i][j]){s=i;break;}if(s<0)continue;var t=rows[s];rows[s]=rows[pr];rows[pr]=t;
  for(i=0;i<N;i++)if(i!==pr&&rows[i][j]){var a=rows[i],p=rows[pr];for(var k=j;k<=N;k++)a[k]^=p[k];}
  piv.push(j);isP[j]=1;pr++;}
 for(i=pr;i<N;i++)if(rows[i][N])return null;
 var free=[];for(j=0;j<N;j++)if(!isP[j])free.push(j);
 var best=null,bw=1e9,F=free.length;
 for(var m=0;m<(1<<F);m++){var x=new Uint8Array(N);for(var f=0;f<F;f++)if(m>>f&1)x[free[f]]=1;
  for(var q=0;q<piv.length;q++){var row2=rows[q],v=row2[N];for(f=0;f<F;f++)if(x[free[f]]&&row2[free[f]])v^=1;x[piv[q]]=v;}
  var w=0;for(i=0;i<N;i++)w+=x[i];if(w<bw){bw=w;best=x;}}
 return best;}
function make(n,rnd){rnd=rnd||Math.random;var N=n*n,b,s;
 for(var tries=0;tries<50;tries++){b=new Uint8Array(N);var k=Math.max(3,Math.floor(N*0.3)+Math.floor(rnd()*N*0.3));
  for(var t=0;t<k;t++)press(b,n,Math.floor(rnd()*N));s=solve(b,n);var w=0;for(var i=0;i<N;i++)w+=s[i];
  if(w>=Math.min(N-1,Math.max(3,Math.floor(N*0.25))))return b;}
 return b;}
return {press:press,solve:solve,make:make};})();
if(typeof module!=='undefined')module.exports=LO;
