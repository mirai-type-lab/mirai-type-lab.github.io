#!/usr/bin/env python3
"""ネタぴよニュースを作る。画像は無い時だけ作る（作れない機械では、ひよこの絵で代わりにする）。
news/data.json を読み、一覧・記事ページ・画像・RSS・サイトマップ・llms.txt を作る。
使い方：mirai-type-lab.github.io の中で  python3 news/build.py"""
import json, os, html, datetime
try:
    from PIL import Image, ImageDraw, ImageFont
except Exception:
    Image=None
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE='https://mirai-type-lab.github.io'
SITE='ネタぴよニュース'
D=json.load(open(os.path.join(ROOT,'news','data.json'),encoding='utf-8'))
D=[n for _,n in sorted(enumerate(D),key=lambda x:(x[1]['published'],x[0]),reverse=True)]  # 新しい日付→後から足した記事が上
e=html.escape
GA='''<script>(function(){try{var q=new URLSearchParams(location.search).get('me');if(q==='1')localStorage.setItem('mirai-me','1');if(q==='0')localStorage.removeItem('mirai-me');if(localStorage.getItem('mirai-me')==='1')window['ga-disable-G-PSHZSB36VV']=true;}catch(e){}})();</script>
<script async src="https://www.googletagmanager.com/gtag/js?id=G-PSHZSB36VV"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-PSHZSB36VV',{allow_google_signals:false,allow_ad_personalization_signals:false});</script>'''
ORG={"@type":"Organization","name":SITE,"url":BASE+"/news/","logo":{"@type":"ImageObject","url":BASE+"/share/netapiyo/chick.png"}}
def head(title,desc,url,img,ld,depth):
    up='../'*depth
    return f'''<!DOCTYPE html>
<html lang="ja">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(title)}</title>
<meta name="description" content="{e(desc)}">
<link rel="canonical" href="{url}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="{SITE}">
<meta property="og:title" content="{e(title)}">
<meta property="og:description" content="{e(desc)}">
<meta property="og:url" content="{url}">
<meta property="og:image" content="{img}">
<meta name="twitter:card" content="summary_large_image">
<link rel="alternate" type="application/rss+xml" title="{SITE}" href="{BASE}/news/feed.xml">
<link rel="stylesheet" href="{up}news/style.css">
<script type="application/ld+json">{json.dumps(ld,ensure_ascii=False)}</script>
{GA}
</head>
<body><div class="wrap">
<header class="site"><a href="{up}news/"><img src="{up}share/netapiyo/chick.png" alt="ネタぴよ" width="72" height="72"><span class="name">{SITE}</span></a><p class="lead">毎日の気になるニュースを、やさしく1分で。はい・いいえで「今やること」がわかる。</p></header>
'''
FOOT='''<div class="card cta"><h2>ついでに、未来の自分もチェック</h2><p>ふだんのクセから、これからのあなたのタイプと行動のクセがわかる無料の診断（50問）。</p><a class="btn" href="https://mirai-type-lab.github.io/?utm_source=news&amp;utm_medium=site&amp;utm_campaign=yesno">未来タイプ診断をやってみる</a></div>
<div class="card cta"><h2>12問・1分のあそび診断</h2><p>はい・いいえで、自分のクセが6タイプでわかる。結果ごとに「今やること」を1つ。</p><a class="btn" href="https://mirai-type-lab.github.io/shindan/love/?utm_source=news&amp;utm_medium=site&amp;utm_campaign=shindan3">恋愛のクセ</a> <a class="btn" href="https://mirai-type-lab.github.io/shindan/work/?utm_source=news&amp;utm_medium=site&amp;utm_campaign=shindan3">仕事のクセ</a> <a class="btn" href="https://mirai-type-lab.github.io/shindan/money/?utm_source=news&amp;utm_medium=site&amp;utm_campaign=shindan3">お金のクセ</a></div>
<div class="card cta"><h2>次の手続き、あと何日？</h2><p>確定申告・自動車税・ふるさと納税・年賀状などの「いつまでに」を、今日から近い順に。1年じゅう使えます。</p><a class="btn" href="https://mirai-type-lab.github.io/tetsuzuki/?utm_source=news&amp;utm_medium=site&amp;utm_campaign=tetsuzuki">くらしの手続きカレンダー</a></div>
<div class="card cta"><h2>停電・断水・大雪、家のそなえはいくつ？</h2><p>水は1人1日3リットル×3日分など、公式の備えの項目をチェックしながら確かめられます。</p><a class="btn" href="https://mirai-type-lab.github.io/sonae/?utm_source=news&amp;utm_medium=site&amp;utm_campaign=sonae">家のそなえチェック</a></div>
<div class="card cta"><h2>何年生まれは今年何歳？</h2><p>生まれ年から年齢・和暦・干支がひと目で。生年月日を入れると入学・卒業の年もわかります。</p><a class="btn" href="https://mirai-type-lab.github.io/nenrei/?utm_source=news&amp;utm_medium=site&amp;utm_campaign=nenrei">年齢早見表</a><a href="https://mirai-type-lab.github.io/hirosa/?utm_source=news&amp;utm_medium=site&amp;utm_campaign=hirosa">広さ換算（坪・畳・㎡）</a><a href="https://mirai-type-lab.github.io/jisa/?utm_source=news&amp;utm_medium=site&amp;utm_campaign=jisa">時差計算（世界の今の時刻）</a><a href="https://mirai-type-lab.github.io/keiryo/?utm_source=news&amp;utm_medium=site&amp;utm_campaign=keiryo">計量換算（大さじ⇔グラム）</a><a href="https://mirai-type-lab.github.io/mojisu/?utm_source=news&amp;utm_medium=site&amp;utm_campaign=mojisu">文字数カウント</a></div>
<div class="card cta"><h2>この服、何と合わせる？</h2><p>服を1枚撮るだけで、その服が主役の全身コーデをスケッチで提案。合わせる服の探し先もいっしょに出ます（無料）。</p><a class="btn" href="https://coord.vansboffice.workers.dev/?utm_source=news&amp;utm_medium=site&amp;utm_campaign=coord">1枚コーデを試す</a></div>
<div class="card cta"><h2>近くの人の「今日のひとこと」</h2><p>近くですれ違った人の今日の意気込みが、名前なし・30分おくれで見られる。距離や方角は出ず、その日のうちに消えます。</p><a class="btn" href="https://surechigai.vansboffice.workers.dev/?utm_source=news&amp;utm_medium=site&amp;utm_campaign=surechigai">すれ違い意気込みを見る</a></div>
<footer>ここにあるのは一般的な情報です。困った時は、書いてある公的な窓口に相談してね。<br>運営：ネタぴよ（未来タイプ診断ラボ）／記事は出どころの記事・公的な発表を確かめて書いています。</footer>
</div>'''
B='/usr/share/fonts/opentype/noto/NotoSansCJK-Black.ttc'
def ogp(n,out):
    W,H=1200,630; im=Image.new('RGB',(W,H),'#FFF6E0'); d=ImageDraw.Draw(im)
    d.rounded_rectangle((30,30,W-30,H-30),40,fill='white',outline='#3A2A1A',width=8)
    f1=ImageFont.truetype(B,40,index=0); f2=ImageFont.truetype(B,64,index=0)
    d.rounded_rectangle((80,80,80+d.textlength(n['tag'],font=f1)+56,146),33,fill='#E5484D'); d.text((108,86),n['tag'],font=f1,fill='white')
    y=190; line=''
    lines=[]
    for ch in n['title']:
        if d.textlength(line+ch,font=f2)>W-420: lines.append(line); line=ch
        else: line+=ch
    lines.append(line)
    for l in lines[:4]: d.text((80,y),l,font=f2,fill='#3A2A1A'); y+=86
    d.text((80,H-110),SITE+'　はい・いいえで今やることがわかる',font=ImageFont.truetype(B,30,index=0),fill='#FF9A2E')
    ic=Image.open(os.path.join(ROOT,'share','netapiyo','chick.png')).convert('RGBA').resize((300,300)); im.paste(ic,(W-350,H-360),ic)
    im.save(out)
def jp(dt): y,m,dd=dt.split('-'); return f'{int(y)}年{int(m)}月{int(dd)}日'
os.makedirs(os.path.join(ROOT,'share','news'),exist_ok=True)
for n in D:
    url=f"{BASE}/news/{n['id']}/"; img=f"{BASE}/share/news/{n['id']}.png"
    out=os.path.join(ROOT,'share','news',n['id']+'.png')
    if not os.path.exists(out):
        try: ogp(n,out)
        except Exception as ex: print('画像は作れなかった（文字の形が無い等）:',n['id'],ex)
    if not os.path.exists(out): img=f"{BASE}/share/netapiyo/chick.png"
    desc=n['sum'][:110]
    faq=[{"@type":"Question","name":q['q'],"acceptedAnswer":{"@type":"Answer","text":"答えによって、次のどれかになります："+" ／ ".join(a['t'] for a in n['as'])}} for q in n['qs']]
    faq+=[{"@type":"Question","name":f"{n['title']}、今やることは？（{a['t']}）","acceptedAnswer":{"@type":"Answer","text":a['b']}} for a in n['as']]
    ld=[{"@context":"https://schema.org","@type":"NewsArticle","headline":n['title'],"description":desc,"image":[img],"datePublished":n['published'],"dateModified":n.get('modified',n['published']),"inLanguage":"ja","author":ORG,"publisher":ORG,"mainEntityOfPage":url,"isBasedOn":[s[1] for s in n['src']],"keywords":n.get('keywords',[])},
        {"@context":"https://schema.org","@type":"FAQPage","mainEntity":faq},
        {"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":SITE,"item":BASE+"/news/"},{"@type":"ListItem","position":2,"name":n['title'],"item":url}]}]
    pts=''.join(f'<li>{e(p)}</li>' for p in n.get('points',[]))
    src='／'.join(f'<a href="{e(s[1])}" target="_blank" rel="noopener">{e(s[0])}</a>' for s in n['src'])
    allqa=''.join(f'<dt>Q{i+1}. {e(q["q"])}</dt>' for i,q in enumerate(n['qs']))+''.join(f'<dt>答え：{e(a["t"])}</dt><dd>{e(a["b"])}</dd>' for a in n['as'])
    body=head(f"{n['title']}｜はい・いいえで今やること｜{SITE}",desc,url,img,ld,2)+f'''<nav class="crumb"><a href="../">{SITE}</a> ＞ {e(n['title'])}</nav>
<article class="card"><span class="tag">{e(n['tag'])}</span><time class="date" datetime="{n['published']}">{jp(n['published'])}</time>
<h1>{e(n['title'])}</h1><p class="sum">{e(n['sum'])}</p>
{('<h2 style="margin-top:14px">ポイント</h2><ul class="points">'+pts+'</ul>') if pts else ''}
<p class="src">出どころ：{src}</p></article>
<section class="card" id="yesno"><noscript><p>はい・いいえの質問は、下の「質問と答えの一覧」で読めます。</p></noscript></section>
<section class="card"><details><summary>質問と答えの一覧</summary><dl class="all">{allqa}</dl></details></section>
<script type="application/json" id="news-data">{json.dumps(n,ensure_ascii=False).replace("</","<\\/")}</script>
<script src="../app.js"></script>
{FOOT}</body></html>'''
    os.makedirs(os.path.join(ROOT,'news',n['id']),exist_ok=True)
    open(os.path.join(ROOT,'news',n['id'],'index.html'),'w',encoding='utf-8').write(body)
# カテゴリ（記事の cat。無い時は「くらし」）
CATS=[('bousai','天気・防災'),('chui','注意・詐欺'),('kurashi','くらし・健康'),('keizai','経済・お金'),('seiji','政治'),('odekake','おでかけ・旅行'),('kagaku','科学・宇宙'),('kenkyu','論文をやさしく')]
CN=dict(CATS)
for n in D: n['cat']=n.get('cat') if n.get('cat') in CN else 'kurashi'
def chips(cur,depth):
    pre='../'*depth
    a=[f'<a class="chip{" on" if cur=="" else ""}" href="{pre}">すべて</a>']
    for k,v in CATS:
        if any(n['cat']==k for n in D): a.append(f'<a class="chip{" on" if cur==k else ""}" href="{pre}c/{k}/">{e(v)}</a>')
    return '<nav class="chips" aria-label="カテゴリ">'+''.join(a)+'</nav>'
def card(n,depth):
    pre='../'*depth
    return f'''<article class="card" data-cat="{n['cat']}"><span class="tag">{e(CN[n['cat']])}</span><time class="date" datetime="{n['published']}">{jp(n['published'])}</time><h2><a href="{pre}{n['id']}/">{e(n['title'])}</a></h2><p class="sum">{e(n['sum'])}</p><a class="go" href="{pre}{n['id']}/">はい・いいえで今やることを見る</a></article>'''
CHIPCSS='<style>.chips{display:flex;gap:8px;overflow-x:auto;padding:4px 2px 12px;margin-bottom:4px;-webkit-overflow-scrolling:touch}.chip{flex:0 0 auto;border:2px solid #3A2A1A;background:#fff;color:#3A2A1A;border-radius:999px;padding:7px 14px;font-weight:700;font-size:14px;text-decoration:none}.chip.on{background:#3A2A1A;color:#fff}</style>'
# カテゴリごとのページ
for k,v in CATS:
    L=[n for n in D if n['cat']==k]
    if not L: continue
    os.makedirs(os.path.join(ROOT,'news','c',k),exist_ok=True)
    cl=[{"@context":"https://schema.org","@type":"CollectionPage","name":f"{v}のニュース｜{SITE}","url":f"{BASE}/news/c/{k}/","inLanguage":"ja","publisher":ORG},
        {"@context":"https://schema.org","@type":"ItemList","itemListElement":[{"@type":"ListItem","position":i+1,"url":f"{BASE}/news/{n['id']}/","name":n['title']} for i,n in enumerate(L)]}]
    open(os.path.join(ROOT,'news','c',k,'index.html'),'w',encoding='utf-8').write(head(f"{v}のニュース｜{SITE}",f"{v}の気になるニュースを、ひよこのネタぴよがやさしく紹介。はい・いいえで答えると、今やることがわかります。",f"{BASE}/news/c/{k}/",f"{BASE}/share/news/{L[0]['id']}.png",cl,3)+CHIPCSS+'<main>'+chips(k,2)+''.join(card(n,2) for n in L)+'</main>'+FOOT+'</body></html>')

RECJS="""<div id="rec"></div><div id="ob" class="ob" hidden><div class="obi"><p class="obh">どのニュースが気になる？</p><p class="obs">えらんだ話題を「あなたへのおすすめ」で上に出すよ（いくつでもOK・このスマホの中だけに保存）</p><div class="obc">"""+''.join(f'<button type="button" class="chip" data-k="{k}">{e(v)}</button>' for k,v in CATS)+"""</div><button type="button" class="obok">これで決定</button><button type="button" class="obno">あとで</button></div></div>
<script>(function(){
var K='np-likes',C='np-clicks';function get(k,d){try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}}function set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function ev(n,p){try{gtag('event',n,p||{})}catch(e){}}
var NAMES="""+json.dumps(CN,ensure_ascii=False)+""";
var cards=[].slice.call(document.querySelectorAll('main .card[data-cat]'));
// 記事を開いたらそのカテゴリを1点（好みを少しずつ覚える）
cards.forEach(function(c){c.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){var x=get(C,{});x[c.dataset.cat]=(x[c.dataset.cat]||0)+1;set(C,x)})})});
function score(cat){var l=get(K,null)||[],x=get(C,{});return (l.indexOf(cat)>=0?10:0)+(x[cat]||0)}
function draw(){
 var box=document.getElementById('rec');var l=get(K,null);box.innerHTML='';if(!l||!l.length&&!Object.keys(get(C,{})).length)return;
 var pick=cards.filter(function(c){return score(c.dataset.cat)>0}).sort(function(a,b){return score(b.dataset.cat)-score(a.dataset.cat)}).slice(0,4);
 if(!pick.length)return;
 var h=document.createElement('div');h.className='rech';h.innerHTML='<b>🐣 あなたへのおすすめ</b><button type="button" class="recedit">好みを変える</button>';box.appendChild(h);
 pick.forEach(function(c){var k=c.cloneNode(true);k.classList.add('recc');k.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){ev('np_rec_click',{cat:c.dataset.cat})})});box.appendChild(k)});
 var t=document.createElement('p');t.className='rech';t.innerHTML='<b>📰 新しい順</b>';box.appendChild(t);
 h.querySelector('.recedit').onclick=open;
}
function open(){var ob=document.getElementById('ob'),l=get(K,[])||[];ob.hidden=false;ob.querySelectorAll('.obc .chip').forEach(function(b){b.classList.toggle('on',l.indexOf(b.dataset.k)>=0);b.onclick=function(){b.classList.toggle('on')}});
 ob.querySelector('.obok').onclick=function(){var v=[].slice.call(ob.querySelectorAll('.obc .chip.on')).map(function(b){return b.dataset.k});set(K,v);ob.hidden=true;ev('np_interest',{cats:v.map(function(k){return NAMES[k]}).join(',')});draw();window.scrollTo(0,0)};
 ob.querySelector('.obno').onclick=function(){set(K,[]);ob.hidden=true;draw()}}
var main=document.querySelector('main');main.insertBefore(document.getElementById('rec'),main.querySelector('.card'));
if(get(K,null)===null)open();draw();
})();</script>
<style>.ob{position:fixed;inset:0;background:rgba(58,42,26,.55);display:flex;align-items:flex-end;justify-content:center;z-index:20}.ob[hidden]{display:none}.obi{background:#FFF8E7;border:3px solid #3A2A1A;border-radius:24px 24px 0 0;padding:22px 18px 28px;width:100%;max-width:560px}.obh{font-weight:900;font-size:19px;margin-bottom:6px}.obs{font-size:13px;color:#6b5a48;margin-bottom:14px;line-height:1.6}.obc{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:16px}.obok{display:block;width:100%;background:#FFC83D;border:3px solid #3A2A1A;border-radius:999px;padding:13px;font-weight:900;font-size:16px;margin-bottom:8px}.obno{display:block;width:100%;background:none;border:0;color:#6b5a48;font-size:14px;padding:6px}.rech{display:flex;justify-content:space-between;align-items:center;margin:6px 2px 10px;font-size:16px}.recedit{background:#fff;border:2px solid #3A2A1A;border-radius:999px;padding:4px 12px;font-size:12px;font-weight:700}.recc{border-color:#E5484D}</style>"""
# 一覧
ld=[{"@context":"https://schema.org","@type":"CollectionPage","name":SITE,"url":BASE+"/news/","inLanguage":"ja","publisher":ORG},
    {"@context":"https://schema.org","@type":"ItemList","itemListElement":[{"@type":"ListItem","position":i+1,"url":f"{BASE}/news/{n['id']}/","name":n['title']} for i,n in enumerate(D)]}]
cards=chips('',0)+''.join(card(n,0) for n in D)
open(os.path.join(ROOT,'news','index.html'),'w',encoding='utf-8').write(head(f"{SITE}｜はい・いいえで「今やること」がわかるニュースサイト","毎日の気になるニュースを、ひよこのネタぴよがやさしく紹介。記事ごとに、はい・いいえで答えると、あなたが今やることがわかります。",BASE+"/news/",f"{BASE}/share/news/{D[0]['id']}.png",ld,1)+CHIPCSS+'<script>(function(){var n=new URLSearchParams(location.search).get("n");if(n&&/^[a-z0-9-]+$/.test(n))location.replace(n+"/"+location.search.replace(/([?&])n=[^&]*&?/,"$1").replace(/[?&]$/,""))})();</script><main>'+cards+'</main>'+RECJS+FOOT+'</body></html>')
# RSS
now=datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=9))).strftime('%a, %d %b %Y %H:%M:%S +0900')
items=''.join(f"<item><title>{e(n['title'])}</title><link>{BASE}/news/{n['id']}/</link><guid>{BASE}/news/{n['id']}/</guid><pubDate>{datetime.datetime.strptime(n['published'],'%Y-%m-%d').strftime('%a, %d %b %Y 09:00:00 +0900')}</pubDate><description>{e(n['sum'])}</description></item>" for n in D)
open(os.path.join(ROOT,'news','feed.xml'),'w',encoding='utf-8').write(f'<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>{SITE}</title><link>{BASE}/news/</link><description>はい・いいえで今やることがわかるニュース</description><language>ja</language><lastBuildDate>{now}</lastBuildDate>{items}</channel></rss>')
# サイトマップ
urls=[(BASE+'/','2026-11-23'),(BASE+'/shindan/love/','2026-11-23'),(BASE+'/shindan/work/','2026-11-24'),(BASE+'/shindan/money/','2026-11-24'),(BASE+'/tetsuzuki/','2026-11-25'),(BASE+'/sonae/','2026-11-25'),(BASE+'/nenrei/','2026-11-25'),(BASE+'/nissu/','2026-11-25'),(BASE+'/hirosa/','2026-11-25'),(BASE+'/jisa/','2026-11-25'),(BASE+'/keiryo/','2026-11-25'),(BASE+'/mojisu/','2026-11-25'),(BASE+'/zeikomi/','2026-11-25'),(BASE+'/warikan/','2026-11-25'),(BASE+'/wariai/','2026-11-25'),(BASE+'/denkidai/','2026-11-26'),(BASE+'/tani/','2026-11-26'),(BASE+'/kuji/','2026-11-26'),(BASE+'/jikan/','2026-11-26'),(BASE+'/nenpi/','2026-11-26'),(BASE+'/loan/','2026-11-26'),(BASE+'/chokin/','2026-11-26'),(BASE+'/henkan/','2026-11-29'),(BASE+'/password/','2026-11-29'),(BASE+'/timer/','2026-11-29'),(BASE+'/hiwari/','2026-11-29'),(BASE+'/jikyu/','2026-11-29'),(BASE+'/pace/','2026-11-29'),(BASE+'/heikin/','2026-11-29'),(BASE+'/kansuji/','2026-11-29'),(BASE+'/romaji/','2026-11-29'),(BASE+'/calendar/','2026-11-29'),(BASE+'/shinsu/','2026-11-29'),(BASE+'/gazou/','2026-11-29'),(BASE+'/bmi/','2026-11-29'),(BASE+'/gyou/','2026-11-29'),(BASE+'/kishaku/','2026-11-29'),(BASE+'/hi/','2026-11-29'),(BASE+'/fukuri/','2026-11-30'),(BASE+'/iro/','2026-11-30'),(BASE+'/menseki/','2026-11-30'),(BASE+'/sosu/','2026-11-30'),(BASE+'/bunsu/','2026-11-30'),(BASE+'/hoteishiki/','2026-11-30'),(BASE+'/baai/','2026-11-30'),(BASE+'/sankaku/','2026-11-30'),(BASE+'/ruto/','2026-11-30'),(BASE+'/encode/','2026-11-30'),(BASE+'/json/','2026-11-30'),(BASE+'/diff/','2026-11-30'),(BASE+'/seiki/','2026-11-30'),(BASE+'/hash/','2026-11-30'),(BASE+'/unix/','2026-11-30'),(BASE+'/cron/','2026-11-30'),(BASE+'/hayasa/','2026-11-30'),(BASE+'/yoryo/','2026-11-30'),(BASE+'/waribiki/','2026-11-30'),(BASE+'/hasu/','2026-11-30'),(BASE+'/kakuritsu/','2026-11-30'),(BASE+'/wareki/','2026-11-30'),(BASE+'/genka/','2026-11-30'),(BASE+'/hensachi/','2026-12-01'),(BASE+'/inshi/','2026-12-01'),(BASE+'/retsu/','2026-12-01'),(BASE+'/gensen/','2026-12-01'),(BASE+'/size/','2026-12-01'),(BASE+'/morse/','2026-12-01'),(BASE+'/hyou/','2026-12-01'),(BASE+'/qr/','2026-12-01'),(BASE+'/dentaku/','2026-12-01'),(BASE+'/amida/','2026-12-01'),(BASE+'/roulette/','2026-12-01'),(BASE+'/tategaki/','2026-12-01'),(BASE+'/bingo/','2026-12-01'),(BASE+'/seki/','2026-12-01'),(BASE+'/saikoro/','2026-12-01'),(BASE+'/about/','2026-11-25'),(BASE+'/contact/','2026-11-25'),(BASE+'/privacy/','2026-11-25'),(BASE+'/news/',D[0]['published'])]+[(f"{BASE}/news/c/{k}/",[n for n in D if n['cat']==k][0]['published']) for k,_ in CATS if any(n['cat']==k for n in D)]+[(f"{BASE}/news/{n['id']}/",n.get('modified',n['published'])) for n in D]
# 手で足した道具ページも消さない（build.py の一覧に無い最上位フォルダを自動で足す）
import glob,re as _re,subprocess as _sp
_have={u for u,_ in urls}
_extra=[]
for _f in sorted(glob.glob(os.path.join(ROOT,'*','index.html'))):
    _d=os.path.basename(os.path.dirname(_f))
    if _d in ('news','share') or _d.startswith('.'): continue
    _u=f"{BASE}/{_d}/"
    if _u in _have: continue
    _hh=open(_f,encoding='utf-8').read()
    if 'http-equiv="refresh"' in _hh or 'noindex' in _hh: continue
    try: _m=_sp.run(['git','-C',ROOT,'log','-1','--format=%cs','--',f'{_d}/index.html'],capture_output=True,text=True).stdout.strip() or datetime.date.today().isoformat()
    except Exception: _m=datetime.date.today().isoformat()
    urls.append((_u,_m)); _extra.append((_d,_u,_f))
open(os.path.join(ROOT,'sitemap.xml'),'w').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+''.join(f'  <url><loc>{u}</loc><lastmod>{m}</lastmod></url>\n' for u,m in urls)+'</urlset>\n')
open(os.path.join(ROOT,'sitemap.txt'),'w').write(''.join(u+'\n' for u,_ in urls))
# llms.txt（AIに向けたサイトの案内）
lt=f"# 未来タイプ診断ラボ\n\n> 無料の「未来タイプ診断」と、はい・いいえで今やることがわかるニュースサイト「{SITE}」を運営しています。記事は出どころの記事・公的な発表を確かめて書いています。\n\n## 診断\n- [未来タイプ診断]({BASE}/): 50問で、ふだんのクセから未来のタイプと行動のクセがわかる無料の診断\n- [恋愛のクセ診断]({BASE}/shindan/love/): 12問で、恋愛での自分のクセを6タイプで占うあそびの診断（結果ごとに今やること1つ。タイプ：ことば届け人・世話焼き守り人・マイペース自由人・段取りデート職人・じっくり慎重派・ひらめき直感派）\n- [仕事のクセ診断]({BASE}/shindan/work/): 12問で、仕事・働き方での自分のクセを6タイプで占うあそびの診断（結果ごとに今やること1つ。タイプ：即行動スプリンター・段取りナビゲーター・まとめ役キャプテン・こだわり職人・ひらめき発明家・縁の下サポーター）\n- [お金のクセ診断]({BASE}/shindan/money/): 12問で、お金の使い方のクセを6タイプで占うあそびの診断（投資のすすめはなし、結果ごとに今やること1つ。タイプ：コツコツ貯め名人・家計簿ナビゲーター・ごほうびアーティスト・お得ハンター・おすそわけサンタ・思い出コレクター）\n\n## すれ違い意気込み\n- [すれ違い意気込み](https://surechigai.vansboffice.workers.dev/): 近くですれ違った人の「今日の意気込み」が見られる無料サイト。名前なし・登録なし、場所は約100mにぼかし、30分たってから・その日のうちだけ表示（距離や方角は出さない）\n\n## 1枚コーデ\n- [1枚コーデ](https://coord.vansboffice.workers.dev/): 服を1枚撮ると、その服が主役の全身コーデをスケッチで提案する無料サイト\n\n## くらしの手続き\n- [くらしの手続きカレンダー]({BASE}/tetsuzuki/): 確定申告・自動車税・ふるさと納税・ワンストップ特例・年末調整・年賀状の期限を、今日から近い順に残り日数つきで（1年じゅう使える）\n- [家のそなえチェック]({BASE}/sonae/): 停電・断水・大雪の前に家でやることのチェックリスト（首相官邸・国土交通省・消防庁の公式の項目のみ、冬は大雪と車の備えを先に表示）\n- [年齢早見表]({BASE}/nenrei/): 生まれ年から今年の年齢・和暦・干支、生年月日から満年齢・早生まれ・小学校〜大学の入学と卒業の年・年祝い（還暦など）の年。毎年1月1日に自動で次の年の表になる\n- [日数計算]({BASE}/nissu/): 2つの日付の間の日数（初日を含む・含まない）、何日後・何日前、土日祝を除いた営業日、次の祝日まであと何日（振替休日・国民の休日に対応）\n- [広さ換算]({BASE}/hirosa/): 坪・畳・平米（㎡）・アール・ヘクタール・反・エーカーを相互に換算。畳は江戸間・京間・中京間・団地間と不動産広告の1畳＝1.62㎡で比較\n- [時差計算]({BASE}/jisa/): ニューヨーク・ロンドン・ハワイなど世界26都市の今の時刻と日本との時差（サマータイム自動対応、次の切り替え日も）。日本時間⇔現地時間の変換と、両方の昼間が重なる時間帯\n- [計量換算]({BASE}/keiryo/): 大さじ・小さじ・カップ・合とグラムを材料ごとに相互換算（しょうゆ・砂糖・塩・小麦粉・油・バター・米など、公的な重量換算表の目安）\n- [文字数カウント]({BASE}/mojisu/): 貼りつけるだけで文字数（空白・改行を含む／除く）、行数、原稿用紙（400字詰め）の枚数、全角・半角、バイト数、X（旧Twitter）の文字数の目安、指定字数まであと何字。文章は送らない\n- [消費税計算]({BASE}/zeikomi/): 税抜→税込・税込→税抜・消費税の額（10%・8%、端数は切り捨て・四捨五入・切り上げ）、○%オフ・○円引きの割引後の値段、10%と8%が混ざったレシートの合計、税込の早見表。\n- [割り勘計算]({BASE}/warikan/): 合計と人数から1人いくら（1円・10円・100円・500円・1000円単位、切り上げで余り／切り捨てで不足を幹事が）、多め・少なめの傾斜割り勘、払う額の一覧のコピー\n- [パーセント計算]({BASE}/wariai/): AはBの何％、Bの○％はいくつ、○％増し・減らす、前と比べた増加率・減少率、○％増えてCになったときのもとの数、％ポイントの差、歩合（○割○分○厘）の早見表\n- [電気代計算]({BASE}/denkidai/): 家電の消費電力（W）と使う時間から1時間・1日・1か月・1年の電気代（目安単価31円/kWh・税込、自分の単価に変更可）、家電をいくつも足した合計、早見表\n- [単位換算]({BASE}/tani/): インチ・フィート・マイル・ポンド・オンス・華氏・ガロン・ノットと、尺・寸・間・貫・匁・升・合を、cm・m・kg・℃・Lなどと一度に換算。テレビ・モニターの○インチの縦横のcm\n- [くじ引き・抽選ツール]({BASE}/kuji/): 名前を並べて当選者を○人選ぶ・順番決め・均等なチーム分け・1〜100などの数字くじ。暗号用の乱数で、入れた名前は保存しない\n- [時間計算]({BASE}/jikan/): 出勤・退勤・休憩から実働時間（日またぎ・夜勤OK）、時給の給料と深夜・8時間超えの割増の目安、時間の足し算・引き算、○時間○分後は何時、分⇔時間（10進）の早見表\n- [燃費・ガソリン代計算]({BASE}/nenpi/): 走った距離と給油量から燃費（km/L）、距離・燃費・1Lの値段からドライブや通勤のガソリン代と割り勘（高速代込み）、1か月・1年の目安、km/L⇔L/100km⇔mpgの換算、100kmあたりの早見表\n- [ローン返済計算]({BASE}/loan/): 借りる額・年利・期間から毎月の返済額・総返済額・利息の合計（元利均等・元金均等の比べ）、年ごとの返済表、月々の予算から借りられる額の目安、金利ごとの比べ\n- [貯金計算]({BASE}/chokin/): 目標額と期間から毎月・毎週・毎日いくら貯めればいいか、毎月の額から目標まで何か月か（貯まる年月）、このまま続けた半年〜20年後の額、100万・300万・500万円の早見表。ボーナス・今ある貯金に対応、利息なし\n- [全角半角変換]({BASE}/henkan/): 英数字・記号・カタカナ・スペースを全角⇔半角、ひらがな⇔カタカナ、大文字⇔小文字、改行・空白の削除、申込フォーム向けに「英数字は半角・カナは全角」へ1回で整える。文章は送らない\n- [パスワード生成]({BASE}/password/): 長さと使う文字（大文字・小文字・数字・記号）を選んでランダムなパスワードを作る。まぎらわしい字を外す、数字だけの暗証番号（0000・1234などを外す）、覚えやすいローマ字の単語つなぎ、強さの目安つき。暗号用の乱数で、送信・保存なし\n- [日割り計算]({BASE}/hiwari/): 家賃・月額料金・給料の日割り。入居日・退去日・入社日などの期間から、月の日数で割る・30日で割る・年額÷365日の3通りで金額を出す（月またぎ・うるう年対応、端数の切り捨て・四捨五入・切り上げ）。給料は所定労働日・暦日・30日で1日あたりと欠勤控除の目安。月額の早見表つき。登録・送信・保存なし\n- [時給・月給・年収の換算]({BASE}/jikyu/): 時給・日給・月給・年収を1日の時間と週の日数から相互に換算（1年＝約52.14週）。残業代の目安（1.25倍・1.5倍・1.35倍）、時給ごとの早見表。手取りではなく額面の目安。登録・送信・保存なし\n- [ペース計算]({BASE}/pace/): ランニング・ウォーキングの距離とタイムから1kmあたりのペース（キロ何分）・時速・1マイル・400m1周を、ペースからゴールタイムを、タイムとペースから距離を計算。5km・10km・ハーフ・フルのゴールタイム表とペースの早見表。登録・送信・保存なし\n- [平均・偏差値計算]({BASE}/heikin/): 数字を貼るだけで合計・平均値・中央値・最頻値・最大最小・範囲・分散・標準偏差（母集団・標本）。点数と平均点・標準偏差から偏差値と上位何％の目安、偏差値の早見表、重みつきの加重平均。登録・送信・保存なし\n- [漢数字変換]({BASE}/kansuji/): 数字⇔漢数字、大字（壱・弐・参・拾・萬）とすべて大字、一字ずつの漢数字、読み方、ご祝儀袋・領収書の金額の書き方（金参萬円也）、ローマ数字の変換、万・億・兆・京などの単位表。登録・送信・保存なし\n- [ローマ字変換]({BASE}/romaji/): ひらがな・カタカナをローマ字に変換。パスポート（旅券）用のヘボン式（長音を書かない・B/M/Pの前のんはM・CHの前のっはT）、OH表記、長音記号つきヘボン式、訓令式を一度に。姓名の並べ方、ヘボン式と訓令式のちがう字の表。登録・送信・保存なし\n- [タイマー・ストップウォッチ]({BASE}/timer/): 1分・3分・5分などのワンタッチと時・分・秒の指定で使えるタイマー（終わったら音とバイブ）、ラップ付きストップウォッチ、作業・休憩を自分で決められるポモドーロタイマー。?t=180 のように秒で時間を指定して開ける。登録・送信・保存なし\n- [祝日入りカレンダー]({BASE}/calendar/): 日本の祝日・振替休日・国民の休日入りのカレンダー。1か月・1年（12か月）表示、日曜始まり・月曜始まり、そのまま印刷。その年の祝日一覧（あと何日）と三連休などの連休一覧。2007年〜10年先まで、年が変わると自動で今の年になる。送信・保存なし\n- [進数変換]({BASE}/shinsu/): 2進数・8進数・10進数・16進数のどれかに入れると一度に変換。2〜36進数、桁数の制限なし、マイナスの数の2の補数（8〜64ビット）、文字⇔文字コード（UTF-8の16進・Unicode）、0〜255の早見表。登録・送信・保存なし\n- [画像縮小・圧縮]({BASE}/gazou/): 写真・画像を選ぶだけでピクセル数の縮小（長い辺1920・1080pxなど、○％）、容量を○KB以下に自動で圧縮、JPEG・PNG・WebPの変換。何枚でも一度に、位置情報（Exif）も消える。画像は端末の中だけで処理し送信・保存なし\n- [BMI計算]({BASE}/bmi/): 身長と体重でBMIと判定（日本肥満学会の基準）、標準体重（BMI22）、普通体重の範囲、年齢別の目標とするBMIの範囲（厚生労働省の食事摂取基準）までの差。目標BMIから体重、身長別の早見表。18歳以上向け、送信・保存なし\n- [重複削除・行の並べ替え]({BASE}/gyou/): リストや名簿を貼るだけで重複した行を消す（大文字小文字・全角半角を同じとみなせる）、あいうえお順・ABC順・数の順・長さ順・逆順・シャッフルに並べ替え、空行と前後の空白の削除、置換、行番号、前後に文字を足す、カンマ・タブ区切り。重複の一覧と件数。送信・保存なし\n- [希釈計算]({BASE}/kishaku/): 「100倍に薄めて1L作る」なら原液と水が何mLか。○倍・○％・ppmの濃度から原液の量、水の量に足す原液の量、原液と水の量から何倍か・できた濃度。倍率×量（500mL〜10L）の早見表。送信・保存なし\n- [比の計算]({BASE}/hi/): 比例式 a:b＝c:x の x を求める、12:18→2:3のように比を簡単にする（小数・分数・3つ以上の比）、全体を2:3などの比で分ける比例配分（端数のまるめとずれ）、画面・写真の縦横比（16:9・4:3・9:16）と比を保った拡大縮小、よく使う比の表。送信・保存なし\n- [複利計算]({BASE}/fukuri/): はじめの額・毎月の積立・年利・年数から複利で増えたあとの金額と元本・増えた分（年ごとの表、単利とのちがい）、目標額から毎月いくら積み立てればいいか、前後の金額と年数から年利の逆算、72の法則と積立の早見表。税・手数料なしの目安、商品のすすめなし。送信・保存なし\n- [カラーコード変換]({BASE}/iro/): #FF8800・rgb(255,136,0)・hsl(30,100%,50%) を相互に変換（3けたの省略形・全角も可）、色を選ぶだけでHEX・RGB・HSL・HSV・CMYKの目安、文字色と背景色のコントラスト比（WCAG 2 のAA・AAA判定）、明るい色・暗い色の5段階、補色。送信・保存なし\n- [面積・体積計算]({BASE}/menseki/): 正方形・長方形・三角形・台形・平行四辺形・ひし形・円・おうぎ形・だ円の面積と周の長さ、立方体・直方体・円柱・円すい・四角すい・球の体積と表面積を公式つきで計算。mm・cm・m、㎡⇔坪・畳、cm³⇔mL・L。送信・保存なし\n- [素因数分解・最大公約数・最小公倍数]({BASE}/sosu/): 整数を入れるだけで素因数分解（360＝2³×3²×5）、約数の一覧・個数・総和、素数かどうか、いくつかの数の最大公約数・最小公倍数、分数の約分と帯分数、範囲の素数の一覧。1兆までの整数、送信・保存なし\n- [分数の計算]({BASE}/bunsu/): 分数の式（帯分数・小数・かっこも可）を入れるだけで足し算・引き算・かけ算・わり算、約分した分数・帯分数・小数で答えと通分・逆数の途中式。小数⇔分数（循環小数 0.(3)＝1/3 も）、分数の大小くらべ。送信・保存なし\n- [方程式を解く]({BASE}/hoteishiki/): 1次方程式（移項の途中式）、2次方程式（因数分解・解の公式・判別式・平方完成、√の簡単化、実数解なしは虚数も）、連立方程式（2元・3元、加減法の途中式）を分数・小数・かっこOKで解き、検算つき。送信・保存なし\n- [順列・組み合わせ計算]({BASE}/baai/): n と r から順列 nPr・組み合わせ nCr・重複順列・重複組み合わせ nHr・階乗・円順列（じゅず順列）を途中式つきで何けたでも正確に計算。くじ・ガチャで1回以上当たる確率と必要な回数、数字を選ぶくじの組み合わせ数も。送信・保存なし\n- [三角形の計算]({BASE}/sankaku/): 3辺・2辺と間の角・1辺と2角・直角三角形の2つの値から、残りの辺・角度・面積・周・高さ・内接円と外接円の半径を途中式つきで計算（三平方の定理・余弦定理・正弦定理・ヘロンの公式）。度⇔ラジアンとsin・cos・tan。\n- [ルート計算（平方根・累乗・対数）]({BASE}/ruto/): √72＝6√2 のような平方根・n乗根の簡単化と小数、累乗（大きい数も全部のけたを正確に・マイナス乗・分数乗）、対数（log₁₀・ln・log₂・好きな底）、指数表記への変換を途中式つきで。平方根の表つき。\n- [URLエンコード・Base64変換]({BASE}/encode/): URLエンコード・デコード、Base64（日本語はUTF-8、URL用も）、HTMLエスケープ、\\uエスケープ、文字のUTF-8バイト列・コードポイント、URLのパラメータ分解。送信・保存なし。\n- [JSON整形・チェック・CSV変換]({BASE}/json/): JSONの整形・1行に圧縮・文法チェック（まちがいの行と文字の位置、最後のカンマなどを直した版も）、キーの並べ替え、JSON→CSV（入れ子は「親.子」、Excel用BOM付き）、CSV→JSON。送信・保存なし。\n- [テキスト比較（差分チェック）]({BASE}/diff/): 2つの文章の消えた行・足された行・書きかえた文字を色で表示。空白・大文字小文字・全角半角・空行の無視、左右表示、同じ行をたたむ。送信・保存なし。\n- [正規表現チェッカー]({BASE}/seiki/): 正規表現と文章を入れるだけで当たった所を色で表示、件数・何文字目・グループ（$1・名前付き）の一覧、置換のテスト（$1・$<名前>）。郵便番号・電話番号・メール・URL・日付・ひらがな・カタカナなどのパターン集と書き方の早見表。固まる式は2秒で止める。送信・保存なし\n- [ハッシュ値計算・UUID生成]({BASE}/hash/): 文字やファイルのハッシュ値（MD5・SHA-1・SHA-256・SHA-384・SHA-512・CRC32）をその場で計算、配布元の値とくらべて一致を確認、HMAC-SHA256、16進・Base64表示。UUID v4・v7 をまとめて作成。送信・保存なし\n- [Unix時間変換]({BASE}/unix/): Unix時間（UNIXタイムスタンプ・エポック秒）を日本時間・UTC・ISO 8601 に、日時や ISO 8601 の文字からUnix時間に変換。秒・ミリ秒・マイクロ秒・ナノ秒をけた数で自動判定、まとめて変換、今のUnix時間、2038年問題の早見表。送信・保存なし\n- [cron式チェッカー]({BASE}/cron/): cron式（crontab・GitHub Actions・Cloudflare Workers）を入れるだけで日本語の意味と次に動く日時の一覧、日本時間⇔UTCの書きかえ、○分ごと・平日・毎月の式づくり、書き方の早見表。送信・保存なし\n- [速さ・時間・距離の計算（はじき）]({BASE}/hayasa/): 速さ・時間・距離のどれか2つから残りを途中式つきで計算、時速⇔分速⇔秒速・ノット・mphの変換、徒歩○分（不動産の80m＝1分）・自転車・車の所要時間の目安、旅人算（出会う・追いつく）、早見表。送信・保存なし\n- [データ容量・通信速度の計算]({BASE}/yoryo/): B・KB・MB・GB・TB と1024進の KiB・MiB・GiB・ビットの変換、Mbps⇔MB/s、ファイルの大きさと回線速度からダウンロード・アップロード時間、64GBがパソコンで約59.6GBと出る理由の表、保存容量に何個入るか。送信・保存なし\n- [割引計算]({BASE}/waribiki/): ○％オフ・○割引・○円引きの割引後の値段、二重割引（20％オフ＋さらに10％オフ＝28％オフ）、ポイント還元の実質価格と実質割引率、元値と売値から何％引きか、まとめ買いの1個あたりの単価くらべ、割引の早見表。送信・保存なし\n- [四捨五入・切り捨て・切り上げ計算]({BASE}/hasu/): 小数第○位まで・十の位・百の位の四捨五入・切り捨て・切り上げ・偶数丸め（銀行丸め）を一度に表示、マイナスの数の切り捨て2通り、有効数字○桁、まとめて丸める、Excel の ROUND・ROUNDDOWN・ROUNDUP の書き方。送信・保存なし。\n- [確率計算]({BASE}/kakuritsu/): 当たる確率（%・1/○）と回数から、1回以上当たる確率・1回も当たらない確率・50%/90%/99%に届く回数・はじめて当たるまでの平均回数、ちょうどk回・k回以上当たる確率（二項分布）、組み合わせnCr・順列nPr・重複組み合わせ。送信・保存なし\n- [和暦・西暦変換]({BASE}/wareki/): 令和・平成・昭和・大正・明治⇔西暦を変換（R8・H31.4.30 のような略号・全角・漢数字もOK）、生年月日は改元の日付で判定（2019年4月30日までは平成31年）、元号の期間、西暦・和暦・干支・年齢の早見表（毎年自動更新）。送信・保存なし\n- [原価率・利益率計算]({BASE}/genka/): 原価と売価から粗利・利益率・原価率・マークアップ率、利益率○％にする売価（原価÷(1−率)）と「原価に○％乗せる」のちがい、原価率から仕入れの上限、掛け率（6掛け）、税込の売価、早見表。送信・保存なし\n- [偏差値計算]({BASE}/hensachi/): 点数・平均点・標準偏差から偏差値と上位何％・何人中何番くらい、点数をまとめて貼ると平均・標準偏差・一人ずつの偏差値、目標の偏差値に必要な点数、偏差値と上位％の早見表。送信・保存なし\n- [印紙税計算]({BASE}/inshi/): 領収書（5万円以上）・不動産売買契約書・工事請負契約書・金銭消費貸借契約書に貼る収入印紙の額。消費税を分けて書いたときの判定、免税事業者、2027年3月31日までの軽減税率は作成日で自動切りかえ、早見表。国税庁の表どおり。送信・保存なし\n- [Excel列番号変換]({BASE}/retsu/): Excel・Googleスプレッドシートの列のアルファベット（A・AA・XFD）⇔列番号（1・27・16384）、A1形式⇔R1C1形式、A1:C10 のような範囲の列数・行数・セル数、まとめて変換、早見表。送信・保存なし\n- [源泉徴収税額計算]({BASE}/gensen/): フリーランスの報酬・原稿料・デザイン料などの源泉徴収税額（10.21％、100万円超は20.42％）と手取り、消費税を分けた請求書、手取りから請求額の逆算、早見表。送信・保存なし\n- [サイズ換算（靴・指輪・ジーンズ）]({BASE}/size/): 靴のサイズ cm⇔US（メンズ・レディース）・UK・EUの目安と早見表、指輪の号数⇔内周・直径・US・ISO、ひもで測った長さから号数、ジーンズのインチ（W・L）⇔cm。送信・保存なし\n- [モールス信号変換]({BASE}/morse/): 英字・数字・カタカナ・ひらがな⇔モールス符号（欧文・和文）、濁点・半濁点・長音、速さを選んで音で聞く、符号表。送信・保存なし\n- [Markdown表作成]({BASE}/hyou/): Excel・Googleスプレッドシートからコピーした表やCSVを貼るだけでMarkdownの表（テーブル）・HTMLのtable・CSV・TSVに変換。左・中央・右寄せ、列幅そろえ、行と列の入れかえ、Markdownの表から戻す。送信・保存なし\n- [QRコード作成]({BASE}/qr/): URL・文章・Wi-Fi（SSIDとパスワード）・メール・電話・SMSを入れるだけでQRコードを作成。日本語OK、誤り訂正L/M/Q/H、大きさ・色を変えてPNG・SVGで保存。期限なし・登録なし・送信・保存なし\n- [関数電卓]({BASE}/dentaku/): 式をそのまま入れて計算する無料のオンライン電卓。200+10%＝220の％計算、√・累乗・sin・cos・tan（度・ラジアン）・log・ln・階乗、履歴、税込・税抜ボタン、0.1+0.2も0.3と表示。全角・キーボードOK、送信・保存なし\n- [あみだくじ作成]({BASE}/amida/): 名前と結果（当たり・役割・順番・景品など）を入れるだけで横線をランダムに引いたあみだくじを作成。名前を押すと道すじが動いて結果が出る。自分で横線を足す遊び方、全部の結果の一覧とコピー。2〜20人、登録なし・送信・保存なし\n- [ルーレット作成]({BASE}/roulette/): 項目を1行に1つ入れて回すだけのルーレット。止まる場所は暗号用の乱数で決める。当たりやすさの重み（×2）と確率の表、当たった項目を次から外す（順番決め）、1〜100の数字くじ、履歴、項目入りのURLで共有。登録なし・送信・保存なし\n- [縦書き変換]({BASE}/tategaki/): 横書きの文章を貼るだけでX・Instagram・LINEに貼れる縦書きのテキストに（1列の文字数、右から・左から、列のあいだ、ーや句読点・かっこを縦向きに、英数字を全角に）。縦書きの画像（明朝・ゴシック、PNG）、縦書き→横書きに戻す。送信・保存なし\n- [ビンゴマシン＆ビンゴカード作成]({BASE}/bingo/): ボタンで1〜75（最大99）の数字を重ならずに抽選、B・I・N・G・Oの列の文字、出た数字の一覧・読み上げ・ひとつ戻す（閉じても続きから）。印刷用ビンゴカード（カード番号で同じカードを出し直せる、1〜60枚）、スマホのマイカードはリーチ・ビンゴを自動判定。登録なし・送信なし\n- [席替えツール]({BASE}/seki/): 名前（または出席番号）を入れて座席表をランダム作成。縦・横の席の数、使わない席、「＃前」で前の席の希望、となりにしない組（左右・前後・ななめ）、前回と同じ席をなるべく避ける、1人ずつ発表、教卓側から見る向き、表のコピー・印刷。登録なし・送信なし\n- [オンラインサイコロ](https://mirai-type-lab.github.io/saikoro/): ボタンで振るサイコロ。1〜20個、4・6・8・10・12・20・100面と自由な面の数、2d6+3・1d100などのダイスの書き方、合計・最大・最小・ゾロ目、履歴と出た目の回数、6面2個の合計の確率表。暗号用乱数・送信なし。\n\n## {SITE}\n- [記事の一覧]({BASE}/news/): 毎日の気になるニュースと、はい・いいえで出る「今やること」\n- [RSS]({BASE}/news/feed.xml)\n"+''.join(f"- [{v}のニュース]({BASE}/news/c/{k}/)\n" for k,v in CATS if any(n['cat']==k for n in D))+''.join(f"- [{n['title']}]({BASE}/news/{n['id']}/): {n['sum'][:80]}\n" for n in D)
_more=[]
for _d,_u,_f in _extra:
    if _u in lt: continue
    _h=open(_f,encoding='utf-8').read()
    _t=_re.search(r'<title>([^<｜|]*)',_h); _ds=_re.search(r'<meta name="description" content="([^"]*)',_h)
    if _t: _more.append(f"- [{_t.group(1).strip()}]({_u}): {(_ds.group(1) if _ds else '')[:160]}")
if _more: lt=lt.rstrip('\n')+"\n\n## 道具（ほか）\n"+"\n".join(_more)+"\n"
open(os.path.join(ROOT,'llms.txt'),'w',encoding='utf-8').write(lt)
print('built',len(D))
