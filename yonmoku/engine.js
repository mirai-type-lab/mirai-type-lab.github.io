(function(root){
var W=7,H=6,ORD=[3,2,4,1,5,0,6];
function make(){return {g:new Array(W*H).fill(0),h:new Array(W).fill(0),n:0}}
function can(s,c){return s.h[c]<H}
function play(s,c,p){var i=s.h[c]*W+c;s.g[i]=p;s.h[c]++;s.n++;return i}
function undo(s,c){s.h[c]--;s.g[s.h[c]*W+c]=0;s.n--}
var DIRS=[[1,0],[0,1],[1,1],[1,-1]];
function winLine(s,i){var p=s.g[i];if(!p)return null;var r=Math.floor(i/W),c=i%W;
 for(var d=0;d<4;d++){var dc=DIRS[d][0],dr=DIRS[d][1],line=[i];
  for(var k=1;k<4;k++){var rr=r+dr*k,cc=c+dc*k;if(rr<0||rr>=H||cc<0||cc>=W||s.g[rr*W+cc]!==p)break;line.push(rr*W+cc)}
  for(k=1;k<4;k++){rr=r-dr*k;cc=c-dc*k;if(rr<0||rr>=H||cc<0||cc>=W||s.g[rr*W+cc]!==p)break;line.push(rr*W+cc)}
  if(line.length>=4)return line}return null}
function winsAt(s,c,p){if(!can(s,c))return false;var i=play(s,c,p);var w=!!winLine(s,i);undo(s,c);return w}
var WIN=[];(function(){for(var r=0;r<H;r++)for(var c=0;c<W;c++)for(var d=0;d<4;d++){var dc=DIRS[d][0],dr=DIRS[d][1],er=r+dr*3,ec=c+dc*3;if(er<0||er>=H||ec<0||ec>=W)continue;var L=[];for(var k=0;k<4;k++)L.push((r+dr*k)*W+c+dc*k);WIN.push(L)}})();
function evalS(s,p){var o=3-p,sc=0;
 for(var r=0;r<H;r++){if(s.g[r*W+3]===p)sc+=3;else if(s.g[r*W+3]===o)sc-=3}
 for(var i=0;i<WIN.length;i++){var L=WIN[i],a=0,b=0;for(var k=0;k<4;k++){var v=s.g[L[k]];if(v===p)a++;else if(v===o)b++}
  if(a&&!b)sc+=a===3?50:a===2?5:0;else if(b&&!a)sc-=b===3?50:b===2?5:0}return sc}
function nega(s,p,d,al,be){
 if(s.n===W*H)return 0;
 for(var j=0;j<W;j++){var c=ORD[j];if(winsAt(s,c,p))return 100000-s.n}
 if(d===0)return evalS(s,p);
 var best=-1e9;
 for(j=0;j<W;j++){c=ORD[j];if(!can(s,c))continue;play(s,c,p);var v=-nega(s,3-p,d-1,-be,-al);undo(s,c);
  if(v>best)best=v;if(v>al)al=v;if(al>=be)break}
 return best}
function ai(s,p,lv,rnd){rnd=rnd||Math.random;var o=3-p,j,c,ok=[];
 for(j=0;j<W;j++)if(can(s,j))ok.push(j);
 for(j=0;j<W;j++){c=ORD[j];if(winsAt(s,c,p))return c}
 for(j=0;j<W;j++){c=ORD[j];if(winsAt(s,c,o))return c}
 if(lv===1)return ok[Math.floor(rnd()*ok.length)];
 var depth=lv===2?3:7,best=-1e9,cand=[];
 for(j=0;j<W;j++){c=ORD[j];if(!can(s,c))continue;play(s,c,p);var v=-nega(s,o,depth,-1e9,1e9);undo(s,c);
  if(v>best+0.5){best=v;cand=[c]}else if(Math.abs(v-best)<=0.5)cand.push(c)}
 if(lv===2&&cand.length>1)return cand[Math.floor(rnd()*cand.length)];
 return cand[0]}
root.C4={W:W,H:H,make:make,can:can,play:play,undo:undo,winLine:winLine,ai:ai};
if(typeof module!=='undefined')module.exports=root.C4;
})(typeof window!=='undefined'?window:globalThis);
