(function(root){
var N=15,DIRS=[[0,1],[1,0],[1,1],[1,-1]];
function winLine(b,p){var c=b[p];if(!c)return null;var r=Math.floor(p/N),q=p%N;
 for(var k=0;k<4;k++){var dr=DIRS[k][0],dc=DIRS[k][1],line=[p];
  for(var s=-1;s<=1;s+=2){var rr=r+dr*s,cc=q+dc*s;while(rr>=0&&rr<N&&cc>=0&&cc<N&&b[rr*N+cc]===c){line.push(rr*N+cc);rr+=dr*s;cc+=dc*s}}
  if(line.length>=5)return line}return null}
function lineStr(b,p,c,dr,dc){var r=Math.floor(p/N),q=p%N,s='';
 for(var i=-5;i<=5;i++){var rr=r+dr*i,cc=q+dc*i;if(i===0){s+='1';continue}
  if(rr<0||rr>=N||cc<0||cc>=N){s+='2';continue}var v=b[rr*N+cc];s+=v===0?'0':v===c?'1':'2'}return s}
function cover(s,re){for(var i=0;i<=s.length;i++){re.lastIndex=i;var m=re.exec(s);if(!m)return false;if(m.index<=5&&m.index+m[0].length>5)return true;i=m.index}return false}
var R5=/11111/g,RO4=/011110/g,RO3=/0011100|001110[02]|[02]011100|010110|011010/g,RO2=/001100|01010|010010/g;
function wins(s,own,emp){var n=0;for(var i=1;i<=5;i++){var w=s.substr(i,5),o=0,e=0,bad=false;for(var j=0;j<5;j++){if(w[j]==='1')o++;else if(w[j]==='0')e++;else bad=true}if(!bad&&o===own&&e===emp)n++}return n}
function shape(s){if(cover(s,R5))return 6;if(cover(s,RO4))return 5;var f=wins(s,4,1);if(f>=2)return 5;if(f===1)return 4;if(cover(s,RO3))return 3;if(wins(s,3,2))return 2;if(cover(s,RO2))return 1;if(wins(s,2,3))return 0.5;return 0}
function score(b,p,c){var cnt={},sum=0;for(var k=0;k<4;k++){var t=shape(lineStr(b,p,c,DIRS[k][0],DIRS[k][1]));cnt[t]=(cnt[t]||0)+1;
  sum+=t===6?0:t===5?0:t===4?3000:t===3?2500:t===2?300:t===1?200:t===0.5?30:0}
 if(cnt[6])return 1e8;if(cnt[5]||(cnt[4]||0)>=2)return 1e6;if(cnt[4]&&cnt[3])return 5e5;if((cnt[3]||0)>=2)return 1e5;return sum}
function cands(b){var out=[],any=false;for(var p=0;p<N*N;p++){if(b[p]){any=true;continue}var r=Math.floor(p/N),q=p%N,near=false;
  for(var dr=-2;dr<=2&&!near;dr++)for(var dc=-2;dc<=2;dc++){var rr=r+dr,cc=q+dc;if(rr>=0&&rr<N&&cc>=0&&cc<N&&b[rr*N+cc]){near=true;break}}if(near)out.push(p)}
 if(!any)out.push(112);return out}
function rank(b,c){var cs=cands(b),o=3-c,res=[];for(var i=0;i<cs.length;i++){var p=cs[i],r=Math.floor(p/N),q=p%N;
  var a=score(b,p,c),d=score(b,p,o),v=a+d*0.9+(14-Math.abs(r-7)-Math.abs(q-7));res.push([p,v,a,d])}
 res.sort(function(x,y){return y[1]-x[1]});return res}
function ai(b,c,lv){var rs=rank(b,c);if(!rs.length){for(var p=0;p<N*N;p++)if(!b[p])return p}
 if(rs[0][2]>=1e8)return rs[0][0];
 if(lv===1){for(var i=0;i<rs.length;i++)if(rs[i][3]>=1e8)return rs[i][0];
  for(i=0;i<rs.length;i++)if(rs[i][3]>=1e6&&Math.random()<0.5)return rs[i][0];
  var top=rs.slice(0,Math.min(rs.length,8));return top[Math.floor(Math.random()*top.length)][0]}
 if(lv===2){var best=rs.filter(function(x){return x[1]>=rs[0][1]*0.97});return best[Math.floor(Math.random()*best.length)][0]}
 for(i=0;i<rs.length;i++)if(rs[i][3]>=1e8)return rs[i][0];
 var top=rs.slice(0,10),bm=top[0][0],bv=-Infinity,o=3-c;
 for(i=0;i<top.length;i++){var m=top[i][0];b[m]=c;var rr=rank(b,o),v;
  if(!rr.length)v=top[i][1];else{var ob=rr[0],oa=0;for(var j=0;j<rr.length;j++)if(rr[j][2]>oa)oa=rr[j][2];
   if(oa>=1e8)v=-1e9;else{
    // my best follow-up after opponent best reply
    b[ob[0]]=o;var mr=rank(b,c);b[ob[0]]=0;var my=mr.length?mr[0][2]:0;
    v=top[i][2]+top[i][3]*0.9-oa*1.1+Math.min(my,1e6)*0.5;
    if(top[i][2]>=1e6)v+=1e7}}
  b[m]=0;if(v>bv){bv=v;bm=m}}
 return bm}
root.GMK={winLine:winLine,ai:ai,N:N,rank:rank,score:score};
})(typeof window!=='undefined'?window:globalThis);
