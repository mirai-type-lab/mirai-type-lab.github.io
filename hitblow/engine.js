(function(g){
function all(d){var r=[];function f(p){if(p.length===d){r.push(p);return}for(var i=0;i<10;i++){var c=String(i);if(p.indexOf(c)<0)f(p+c)}}f('');return r}
function score(a,b){var h=0,bl=0;for(var i=0;i<a.length;i++){if(a[i]===b[i])h++;else if(b.indexOf(a[i])>=0)bl++}return [h,bl]}
function key(a,b){var s=score(a,b);return s[0]*10+s[1]}
function filter(c,g,h,b){var k=h*10+b;return c.filter(function(x){return key(g,x)===k})}
function worst(g,c){var m={},w=0;for(var i=0;i<c.length;i++){var k=key(g,c[i]);m[k]=(m[k]||0)+1;if(m[k]>w)w=m[k]}return w}
function best(c,d,pool){if(c.length<=2)return c[0];var P=c.length>400?c:(pool||all(d));var bg=null,bw=1e9,bin=false;
 var cs={};c.forEach(function(x){cs[x]=1});
 for(var i=0;i<P.length;i++){var w=worst(P[i],c),inC=!!cs[P[i]];if(w<bw||(w===bw&&inC&&!bin)){bw=w;bg=P[i];bin=inC}}return bg}
function first(d){return d===3?'012':'0123'}
g.HB={all:all,score:score,filter:filter,best:best,first:first};
})(typeof window!=='undefined'?window:globalThis);
