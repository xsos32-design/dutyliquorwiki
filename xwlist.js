/* xwlist.js（r470 改版，使用者 12/30 逐項選的）酒類／巧克力首頁共用。
   4 首頁順序：搜尋、四個按鈕、快結束的活動、本月折扣、分類、學習入口；知識庫、查詢工具、練習、今日精選收進「學習」（#learn）
   7 商品清單：一列一支（小圖、品名、價格、折扣、獎勵），點了才打開整張卡
   8 商品卡第一個畫面：商品照、品名、價格；海報移到按鈕列下面
   10 折扣和獎勵跟價格同一框
   13 電腦版（1100px 以上）：左邊清單、右邊商品卡
   資料全部讀頁面上的 P（折扣已由 deals.js 換成當月）；活動讀 promotion/calendar.html。改版面改這支，不要另外加補丁。 */
(function(){'use strict';
if(window.__xwl)return;
var D=document,H=D.documentElement,CH=/\/chocolatewiki\//.test(location.pathname),U=CH?'項':'支',$=function(i){return D.getElementById(i)};
var L=$('list');if(!L||!window.P||!window.apply||!window.rowsNow){H.classList.remove('xwl');return;}
window.__xwl=1;H.classList.add('xwl');
var ORI='https://xsos32-design.github.io/',N=40,shown=N,rows=[],tag='',backY=0,NOW=new Date();
try{var q0=/[?&]now=(\d{4})-(\d{2})-(\d{2})/.exec(location.search);if(q0)NOW=new Date(+q0[1],+q0[2]-1,+q0[3],12);}catch(e){}
var JAN=NOW>=new Date(2027,0,1),LK='xwl_last_'+(CH?'c':'w'),last=null;
try{last=localStorage.getItem(LK);localStorage.removeItem('xw_last_card_'+(CH?'choc':'liq'));}catch(e){}
var IX={};P.forEach(function(p){IX[p.id]=p;});
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function txt(s){return String(s==null?'':s).replace(/<[^>]+>/g,'')}
function nt(n){return 'NT$'+Math.floor(n+.5+1e-9).toLocaleString('en-US')}
function wide(){return innerWidth>=1100}
function solo(){return L.classList.contains('xwsolo')}

/* ── 折扣、獎勵 ── */
function deal(p){var a=p.promo||[];for(var i=0;i<a.length;i++)if(!/滿額贈|箱購/.test(a[i].k||''))return a[i];return null}
function dname(x){return x.t.replace(/單一促銷價 NT\$.*/,'單一促銷價').replace(/（.*?）/g,'').replace(/^大摩 Portfolio 系列 /,'').replace(/\u3000.*/,'')}
/* 回傳 [[說明, 每件價格]…]；算不出來就回空的，不猜 */
function prices(p,x){if(!x)return [];var m,o=[],re=/(\d) 件 NT\$([\d,]+)/g,s=x.sub||'';
 if(m=/(?:單一促銷價|紅標特價) NT\$([\d,]+)/.exec(x.t))return [['',+m[1].replace(/,/g,'')]];
 if(CH){while(m=re.exec(s))o.push([m[1]+' 件',+m[2].replace(/,/g,'')]);return o;}
 if(!p.pv||/籍/.test(x.t))return [];
 if(m=/單瓶 (\d+) 折/.exec(x.t))return [['',p.pv*m[1]/(m[1].length>1?100:10)]];
 if(m=/2 瓶 (\d+) 折/.exec(x.t))return [['2 瓶',p.pv*m[1]/(m[1].length>1?100:10)]];
 if(m=/每瓶折 (\d+) 元/.exec(x.t))return [['2 瓶',p.pv-m[1]]];return [];}
function rwt(p){var t=JAN&&p.rwn||p.rw;if(!t||(CH&&JAN&&!p.rwn))return '';var m;t=txt(t);
 if(m=/每銷售 (\d+) 盒.*?\$(\d+)/.exec(t))return '每 '+m[1]+' 盒 $'+m[2]+' 禮券';
 if(m=/滿 \$([\d,]+)，可獲得獎勵金 ([\d,]+) 元/.exec(t))return '滿 $'+m[1]+' 得 $'+m[2];
 if(m=/獎金 ([\d,]+) 元/.exec(t))return '獎金 $'+m[1];if(m=/可得 (.+?) \d 瓶/.exec(t))return '送 '+m[1];return '有獎勵'}
function img(p){return p.card2||p.photo||''}
function meta(p){return (CH?[p.spec]:[p.vol,p.abv]).filter(function(x){return x&&String(x).length<18&&!/為準/.test(x)}).join('　')}
function row(p){var x=deal(p),pr=prices(p,x),r=rwt(p),h;
 h='<a class="xlr" href="#'+esc(p.id)+'" data-xl="'+esc(p.id)+'"><span class="xli">'+(img(p)?'<img loading="lazy" decoding="async" alt="" src="'+esc(img(p))+'">':'')+'</span><span class="xln"><b>'+esc(txt(p.nameZh))+'</b><i>'+esc(meta(p))+'</i>'+(x||r?'<span class="xlt">'+(x?'<em>'+esc(dname(x))+'</em>':'')+(r?'<em class="r">'+esc(r)+'</em>':'')+'</span>':'')+'</span><span class="xlp">';
 if(pr.length)h+=pr.map(function(a){return '<b>'+(a[0]?'<small>'+a[0]+'</small>':'')+nt(a[1])+'</b>'}).join('')+(p.pv?'<s>'+nt(p.pv)+'</s>':'');else h+=p.pv?'<b class="n">'+nt(p.pv)+'</b>':'<span class="xlz">看現場標價</span>';
 return h+'</span></a>'}

/* ── 清單 ── */
var box=D.createElement('section');box.id='xwrows';box.setAttribute('aria-label','商品清單');box.setAttribute('data-xwns','1');
box.innerHTML='<div class="xlh"><div class="xlc" role="group" aria-label="類別"></div><div class="xls"><b class="xlk"></b><button type="button" data-xf="promo">有折扣</button><button type="button" data-xf="rw">有獎勵</button><button type="button" class="r59fo">篩選</button></div><div class="xlg"></div></div><div class="xlb"></div>';
L.parentNode.insertBefore(box,L);
var B=box.querySelector('.xlb'),C=box.querySelector('.xlc');
var CAT=[];P.forEach(function(p){if(CAT.indexOf(p.cat)<0)CAT.push(p.cat)});
CAT.sort(function(a,b){return P.filter(function(p){return p.cat===b}).length-P.filter(function(p){return p.cat===a}).length});
C.innerHTML='<button type="button" data-xc="">全部</button>'+CAT.map(function(c){return '<button type="button" data-xc="'+esc(c)+'">'+esc(c)+'</button>'}).join('');
function curCat(){var l=CAT.filter(function(c){return !(window.EX&&EX.cat[c])});return l.length===1?l[0]:l.length===CAT.length?'':null}
function setCat(c){EX.cat={};if(c)CAT.forEach(function(x){if(x!==c)EX.cat[x]=1});try{buildExcl()}catch(e){}apply();sync()}
function sync(){try{window.__syncDock&&window.__syncDock()}catch(e){}}
function draw(){var c=curCat(),f=window.filters||{};
 [].forEach.call(C.children,function(b){b.setAttribute('aria-pressed',b.getAttribute('data-xc')===c)});
 [].forEach.call(box.querySelectorAll('[data-xf]'),function(b){b.setAttribute('aria-pressed',!!f[b.getAttribute('data-xf')])});
 box.querySelector('.xlk').textContent=rows.length+' '+U;
 var q=$('q'),g=[];if(tag)g.push(['tag',tag]);if(q&&q.value.trim())g.push(['q','搜尋：'+q.value.trim()]);
 Object.keys(f).forEach(function(k){if(f[k]&&k!=='promo'&&k!=='rw'){var s=D.querySelector('#ptog span[data-pf="'+k+'"]');g.push(['f:'+k,s?s.textContent.replace(/[^\u4e00-\u9fffA-Za-z0-9・+–≤ ]/g,'').trim():'其他條件'])}});
 ['group','brand'].forEach(function(k){var n=Object.keys(window.EX&&EX[k]||{}).length;if(n)g.push(['x:'+k,k==='brand'?'只看部分品牌':'只看部分集團'])});
 if(last&&IX[last]&&!g.length&&!c&&!solo())g.push(['last','上次看：'+txt(IX[last].nameZh)]);
 box.querySelector('.xlg').innerHTML=g.map(function(a){return '<button type="button" data-xg="'+esc(a[0])+'">'+esc(a[1])+(a[0]==='last'?' ›':' ×')+'</button>'}).join('');
 var m=$('sfbmsg'),t=m&&m.style.display!=='none'?m.textContent:'';
 B.innerHTML=(t?'<p class="xle">'+esc(t)+'</p>':'')+(rows.length?rows.slice(0,shown).map(row).join('')+(rows.length>shown?'<button type="button" class="xlm">再看 '+Math.min(N,rows.length-shown)+' '+U+'</button>':''):'<p class="xle">找不到符合的品項，試試品牌英文名、品號或條碼。</p>');mark()}
function mark(){var id=(L.querySelector('.card.xwtarget')||{}).id,on=solo();[].forEach.call(B.querySelectorAll('.xlr'),function(a){a.classList.toggle('on',on&&a.getAttribute('data-xl')===id)})}
var _r=window.rowsNow;window.rowsNow=function(){var r=_r.apply(this,arguments);return tag?r.filter(function(p){var x=deal(p);return x&&dname(x)===tag}):r};
var _v=window.applyVis;window.applyVis=function(r){_v(r);rows=r;shown=N;draw();if(wide())box.scrollTop=0};
window.xwNeed=function(){return !!window.__xwBuildAll&&H.classList.contains('xwfind')};
window.__goCard=function(id){id=String(id).replace(/^c:/,'');if(!IX[id])return;D.body.classList.remove('open');if(location.hash==='#'+id)dispatchEvent(new Event('hashchange'));else location.hash=id};window.__goCard.__xwh=1;
function toRows(){if(!wide())scrollTo(0,box.getBoundingClientRect().top+scrollY-(($('xwbar')||{}).offsetHeight||0)-6)}
box.addEventListener('click',function(e){var b=e.target.closest('button,a');if(!b)return;
 if(b.classList.contains('xlr')){backY=scrollY;return}
 if(b.hasAttribute('data-xc')){tag='';setCat(b.getAttribute('data-xc'));toRows();return}
 var f=b.getAttribute('data-xf');if(f){var fb=D.querySelector('.fbtn[data-f="'+f+'"]');filters[f]=!filters[f];if(fb)fb.classList.toggle('on',filters[f]);apply();sync();return}
 if(b.classList.contains('xlm')){shown+=N;draw();return}
 var g=b.getAttribute('data-xg');if(g){if(g==='last'){backY=scrollY;__goCard(last);return}
  if(g==='tag')tag='';else if(g==='q'){$('q').value='';var pq=$('pq');if(pq)pq.value=''}else if(g.slice(0,2)==='f:'){var k=g.slice(2),s=D.querySelector('#ptog span[data-pf="'+k+'"]');if(s){s.click();return}filters[k]=false}else if(g.slice(0,2)==='x:'){EX[g.slice(2)]={};try{buildExcl()}catch(x){}}
  apply();sync()}});
/* 首頁分類、目錄抽屜原本會捲到第一張卡，改捲到清單 */
D.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('#r16home .cat,#r20home .cat');if(!b)return;e.stopPropagation();e.preventDefault();tag='';setCat(b.getAttribute('data-cat'));toRows()},true);

/* ── 上一支／下一支：照清單的順序 ── */
D.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('#pnPrev,#pnNext');if(!b||!solo())return;var t=L.querySelector('.card.xwtarget');if(!t)return;e.stopImmediatePropagation();e.preventDefault();
 var i=-1;rows.some(function(p,k){if(p.id===t.id){i=k;return true}});var n=rows[i+(b.id==='pnNext'?1:-1)]||rows[b.id==='pnNext'?0:rows.length-1];if(!n)return;
 try{history.replaceState(null,'','#'+n.id)}catch(x){}dispatchEvent(new Event('hashchange'))},true);

/* ── 打開／關掉一張卡 ── */
function state(){var on=solo();H.classList.toggle('xwone',on);if(on){[0,280,930].forEach(function(t){setTimeout(function(){if(solo()&&scrollY<160)scrollTo(0,0)},t)});var c=L.querySelector('.card.xwtarget');if(c){last=c.id;try{localStorage.setItem(LK,c.id)}catch(e){}tune(c)}bar()}else{D.body.classList.toggle('xwlstudy',location.hash==='#learn')}mark()}
var was=false;new MutationObserver(function(){var on=solo();state();if(was&&!on){var y=backY;[0,60,200].forEach(function(t){setTimeout(function(){if(!solo()&&!wide())scrollTo(0,y)},t)});draw()}was=on}).observe(L,{attributes:true,attributeFilter:['class']});
function bar(){var b=$('xwsolobar');if(!b)return;b.setAttribute('data-r21','1');if(b.querySelector('.xlback'))return;b.innerHTML='<button type="button" class="xlback">‹ 回商品清單</button>';}
D.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.xlback');if(!b)return;e.stopPropagation();try{history.pushState(null,'',location.pathname+location.search)}catch(x){}if(window.xwExitSolo)xwExitSolo()},true);

/* ── 商品卡 ── */
var ob=null;
function tune(c){if(ob)ob.disconnect();var n=0;function go(){one(c)}go();ob=new MutationObserver(function(){if(n)return;n=1;setTimeout(function(){n=0;go()},60)});ob.observe(c,{childList:true,subtree:true})}
function one(c){var m=c.querySelector('.chead .meta'),s=c.querySelector('.shots');if(!m||!s)return;
 var k=s.querySelector(':scope>.shot.r61kv');
 if(k&&s.querySelector(':scope>.shot:not(.r61kv):not(.dead)')){var w=m.querySelector('.xlpo');if(!w){w=D.createElement('div');w.className='xlpo';w.innerHTML='<button type="button" class="xlpob"><span></span><b>看商品海報</b></button>';m.appendChild(w);
   w.firstChild.addEventListener('click',function(){var o=w.classList.toggle('on');w.querySelector('b').textContent=o?'收起商品海報':'看商品海報'})}
  var i=k.querySelector('img');w.appendChild(k);if(i){i.removeAttribute('style');var t=D.createElement('img');t.alt='';t.loading='lazy';t.src=i.getAttribute('src');w.querySelector('.xlpob span').appendChild(t)}
  s.scrollLeft=0;try{s.dispatchEvent(new Event('error'))}catch(e){}}
 var x=m.querySelector('.xtpt'),f=x&&x.querySelector('.xtptd');if(!f||x.querySelector('.xld'))return;
 var p=IX[c.id],d=m.querySelector('.prombar'),r=m.querySelectorAll('.rwbar'),h='',dl=p&&deal(p);
 if(d){var pr=p?prices(p,dl):[];h+='<div class="xtptr xld"><span class="xtptk">折扣</span><span class="xtptv">'+(pr.length?'<span class="xldp">'+pr.map(function(a){return '<b>'+(a[0]?'<small>'+a[0]+'，每'+(CH?'件':'瓶')+'</small>':'<small>'+(/單一|紅標/.test(dl.t)?'促銷價':'折後')+'</small>')+nt(a[1])+'</b>'}).join('')+'</span>':'')+[].map.call(d.querySelectorAll('.pm'),function(z){return '<span class="xldt">'+(pr.length?z.innerHTML.replace(/(?:\d 件 NT\$[\d,]+[\s\u3000]*)+/,''):z.innerHTML)+'</span>'}).join('')+'</span></div>';d.classList.add('xlhide')}
 if(r.length){h+='<div class="xtptr xld xldr"><span class="xtptk">獎勵</span><span class="xtptv">'+[].map.call(r,function(z){z.classList.add('xlhide');return '<span class="xldt">'+z.innerHTML+'</span>'}).join('')+'</span></div>'}
 if(h)f.insertAdjacentHTML('afterend',h);else f.insertAdjacentHTML('afterend','<i class="xld" hidden></i>')}

/* ── 首頁 ── */
function home(){var R=D.querySelector('#r16home .row,#r20home .row');if(!R)return false;if($('xllearn'))return true;
 var q=$('xlqk'),kb=R.querySelector('.r59kb'),le=R.querySelector('.r59learn'),mo=R.querySelector('.r59month'),dy=R.querySelector('.r24day'),ca=R.querySelector('.cats'),hd=R.querySelector('.r59cath')||(ca&&ca.previousElementSibling);
 if(!q||!kb||!mo||!ca)return false;
 /* 用 div：首頁舊樣式把 section 裡的連結都當成圓鈕 */var s=D.createElement('div');s.id='xllearn';s.innerHTML='<div class="xllh"><button type="button" class="xlhome">‹ 回首頁</button><h1>學習</h1></div>';
 var d=D.createElement('div');d.id='xldeal';d.setAttribute('data-xwns','1');q.parentNode.insertBefore(d,q.nextSibling);
 var g=D.createElement('a');g.id='xlgo';g.href='#learn';g.innerHTML='<span><b>學習</b><i>知識庫、查詢工具、看圖練習、今日精選</i></span><em>›</em>';
 R.insertBefore(hd,null);R.insertBefore(ca,null);R.appendChild(g);R.appendChild(s);[kb,le,mo,dy].forEach(function(e){if(e)s.appendChild(e)});
 deals();events();return true}
function deals(){var d=$('xldeal');if(!d)return;var T={},O=[];P.forEach(function(p){var x=deal(p);if(!x||/紅標/.test(x.t))return;var n=dname(x);if(!T[n]){T[n]=[];O.push(n)}T[n].push(p)});
 O.sort(function(a,b){return T[b].length-T[a].length});var h='<div class="xlev"></div>';
 if(O.length)h+='<div class="xlhd"><h2>本月折扣</h2><a href="'+ORI+(CH?'chocolatepromo':'promotion')+'/">看全部活動 ›</a></div><div class="xldg">'+O.slice(0,6).map(function(n){return '<button type="button" data-xd="'+esc(n)+'"><b>'+esc(n).replace('／','<br>')+'</b><i>'+T[n].length+' '+U+'</i><span>'+T[n].slice(0,3).map(function(p){return img(p)?'<img loading="lazy" alt="" src="'+esc(img(p))+'">':''}).join('')+'</span></button>'}).join('')+'</div>';
 d.innerHTML=h;d.onclick=function(e){var b=e.target.closest('[data-xd]');if(!b)return;tag=b.getAttribute('data-xd');setCat('');toRows()}}
function events(){var K='xwl_cal',c=null;try{c=JSON.parse(localStorage.getItem(K)||'null')}catch(e){}
 function show(a){var e=D.querySelector('.xlev');if(!e||!a)return;var T0=new Date(NOW.getFullYear(),NOW.getMonth(),NOW.getDate()),o=[];
  a.forEach(function(v){if(v.cat!=='both'&&v.cat!==(CH?'choc':'wine'))return;(v.r||[]).forEach(function(r){var s=dt(r[0]),t=dt(r[1]),n=Math.round((t-T0)/864e5);if(s<=T0&&n>=0&&n<=14)o.push([n,v.short,v.s||'',r[1]])})});
  o.sort(function(a,b){return a[0]-b[0]});if(!o.length){e.innerHTML='';return}
  e.innerHTML='<div class="xlhd"><h2>快結束的活動</h2><a href="'+ORI+'promotion/calendar.html">活動月曆 ›</a></div><div class="xlel">'+o.slice(0,4).map(function(v){return '<a href="'+ORI+'promotion/calendar.html"><span class="xlday">'+(v[0]?'<b>'+v[0]+'</b>天':'<b>今天</b>')+'</span><span><b>'+esc(v[1])+'</b><i>到 '+(+v[3].slice(5,7))+'/'+(+v[3].slice(8))+'</i></span></a>'}).join('')+'</div>'}
 function dt(s){var p=s.split('-');return new Date(+p[0],p[1]-1,+p[2])}
 if(c&&c.d)show(c.d);if(c&&Date.now()-c.at<36e5)return;
 fetch(ORI+'promotion/calendar.html').then(function(r){return r.text()}).then(function(h){var i=h.indexOf('var CAL=[');if(i<0)return;i+=8;var j=i,n=0,s=0,x;for(;j<h.length;j++){x=h[j];if(s){if(x==='\\')j++;else if(x==='"')s=0}else if(x==='"')s=1;else if(x==='[')n++;else if(x===']'&&!--n)break}
  var a=JSON.parse(h.slice(i,j+1)).map(function(v){return {cat:v.cat,short:v.short,r:v.r}});try{localStorage.setItem(K,JSON.stringify({at:Date.now(),d:a}))}catch(e){}show(a)})['catch'](function(){})}
D.addEventListener('click',function(e){if(!e.target.closest)return;if(e.target.closest('#xlgo')){backY=scrollY}if(e.target.closest('.xlhome')){try{history.pushState(null,'',location.pathname+location.search)}catch(x){}learn()}});
function learn(){var on=location.hash==='#learn';if(on&&solo()&&window.xwExitSolo)xwExitSolo();var w=D.body.classList.contains('xwlstudy');D.body.classList.toggle('xwlstudy',on);if(on)setTimeout(function(){scrollTo(0,0)},30);else if(w&&!solo())setTimeout(function(){scrollTo(0,backY)},30)}
addEventListener('hashchange',learn);addEventListener('popstate',function(){setTimeout(function(){if(!location.hash&&solo()&&window.xwExitSolo)xwExitSolo();learn()},0)});
var t=0;(function w(){if(!home()&&t++<60)setTimeout(w,150);else learn()})();

/* ── 樣式（黑金不變） ── */
var S='html.xwl:not(#_a):not(#_b):not(#_c):not(#_d) ',st=D.createElement('style');st.id='xwlcss';st.textContent=[
'html.xwl{--g:#E8CD8A;--gl:rgba(201,164,92,.26);--dl:#FFB08A;--rw:#8FD9BC;--mu:#B9B0A0;--ik:#F3EAD7;--pn:#15120E;--sel:rgba(201,164,92,.16)}html.xwl[data-xwmode=light]{--g:#7A5718;--gl:rgba(122,87,24,.26);--dl:#B3340E;--rw:#0F6B50;--mu:#5E5444;--ik:#2A2118;--pn:#FBF8F1;--sel:rgba(201,164,92,.2)}',
S+'#list:not(.xwsolo){display:none!important}',S+'#xwrows *,'+S+'#xldeal *,'+S+'#xlgo *,'+S+'#xllearn .xllh *{box-sizing:border-box}',
S+'#xwrows{color:var(--ik);margin:10px 0 24px;scroll-margin-top:60px}'+S+'.xlc{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;padding:6px 0 8px}'+S+'.xlc::-webkit-scrollbar{display:none}',
S+'#xwrows button{font:500 15px/1.3 "Noto Sans TC","Microsoft JhengHei","PingFang TC",sans-serif;color:var(--ik);background:none;border:1px solid var(--gl);border-radius:22px;min-height:42px;padding:0 14px;cursor:pointer;flex:none;box-shadow:none}'+S+'#xwrows button[aria-pressed=true]{background:#C9A45C;border-color:#C9A45C;color:#17120B;font-weight:700}',
S+'.xls{display:flex;gap:6px;align-items:center;padding-bottom:8px}'+S+'.xlk{margin-right:auto;font-size:15px;font-weight:700}'+S+'.xlg{display:flex;flex-wrap:wrap;gap:6px}'+S+'#xwrows .xlg button{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;margin-bottom:8px;border-style:dashed}',
S+'.xlb{border-top:1px solid var(--gl)}'+S+'.xlr{display:grid;grid-template-columns:66px minmax(0,1fr) auto;gap:12px;align-items:center;padding:10px 2px;border-bottom:1px solid var(--gl);text-decoration:none;color:var(--ik);min-height:88px}'+S+'.xlr.on{background:var(--sel)}',
S+'.xli{width:66px;height:66px;display:flex;align-items:center;justify-content:center}'+S+'.xli img{max-width:100%;max-height:100%;object-fit:contain;display:block}',
S+'.xln>b{display:block;font:700 16px/1.4 "Noto Sans TC","Microsoft JhengHei","PingFang TC",sans-serif}'+S+'.xln>i{display:block;font-style:normal;font-size:13.5px;line-height:1.5;color:var(--mu)}'+S+'.xlt{display:flex;flex-wrap:wrap;gap:0 10px}'+S+'.xlt em{font-style:normal;font-weight:700;font-size:13.5px;line-height:1.55;color:var(--dl)}'+S+'.xlt em.r{color:var(--rw)}',
S+'.xlp{text-align:right;white-space:nowrap}'+S+'.xlp b{display:block;font:700 17px/1.4 Inter,"Noto Sans TC",sans-serif;color:var(--dl);font-variant-numeric:tabular-nums}'+S+'.xlp b.n{color:var(--ik)}'+S+'.xlp small{font-size:13px;font-weight:500;color:var(--mu);margin-right:5px}'+S+'.xlp s{font-size:13px;color:var(--mu);font-variant-numeric:tabular-nums}'+S+'.xlz{font-size:13.5px;color:var(--mu)}',
S+'#xwrows .xlm{display:block;width:100%;margin:14px 0;min-height:50px;font-weight:700}'+S+'.xle{padding:22px 4px;color:var(--mu);font-size:15px}',
/* 首頁 */
S+'#xldeal{margin:4px 0 6px;color:var(--ik)}'+S+'.xlhd{display:flex;justify-content:space-between;align-items:baseline;gap:10px;margin:20px 0 8px}'+S+'.xlhd h2{all:unset;display:block;font:900 20px/1.4 "Noto Sans TC","Microsoft JhengHei",sans-serif;color:var(--ik)}'+S+'.xlhd a{color:var(--g);font-size:14.5px;text-decoration:none;padding:8px 0}',
S+'.xlel{border-top:1px solid var(--gl)}'+S+'.xlel>a{display:grid;grid-template-columns:58px 1fr;gap:12px;align-items:center;padding:11px 0;border-bottom:1px solid var(--gl);text-decoration:none;color:var(--ik);min-height:62px}'+S+'.xlday{text-align:center;font-size:13px;color:var(--mu)}'+S+'.xlday b{font:900 23px/1.1 Inter,"Noto Sans TC",sans-serif;color:var(--dl);margin-right:3px}'+S+'.xlel>a>span:last-child b{display:block;font-size:16px;font-weight:700;line-height:1.45}'+S+'.xlel i{font-style:normal;font-size:13.5px;color:var(--mu)}',
S+'.xldg{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}'+S+'.xldg button{display:grid;gap:2px;align-content:start;text-align:left;padding:13px 13px 11px;border:1px solid var(--gl);border-radius:12px;background:var(--pn);color:var(--ik);cursor:pointer;font-family:inherit;box-shadow:none}'+S+'.xldg b{font:900 17px/1.35 "Noto Sans TC","Microsoft JhengHei",sans-serif;color:var(--dl)}'+S+'.xldg i{font-style:normal;font-size:13.5px;color:var(--mu)}'+S+'.xldg span{display:flex;gap:6px;height:46px;margin-top:6px}'+S+'.xldg img{height:46px;max-width:46px;object-fit:contain}',
S+'#xlgo{display:grid;grid-template-columns:1fr auto;align-items:center;margin:18px 0 8px;padding:14px 16px;border:1px solid var(--gl);border-radius:12px;background:var(--pn);text-decoration:none;color:var(--ik)}'+S+'#xlgo b{display:block;font:900 18px/1.4 "Noto Sans TC","Microsoft JhengHei",sans-serif}'+S+'#xlgo i{font-style:normal;font-size:14px;color:var(--mu)}'+S+'#xlgo em{font-style:normal;font-size:24px;color:var(--g)}',
S+'#xwholdbar{display:none!important}'+S+'#xllearn{display:none;width:100%;min-width:0;max-width:100%}'+S+'body.xwlstudy #xllearn{display:block}'+S+'body.xwlstudy #main{display:block!important;box-sizing:border-box;min-width:0!important}'+S+'body.xwlstudy :is(#r16home,#r20home),'+S+'body.xwlstudy :is(#r16home,#r20home) .row{display:block!important;width:auto!important;max-width:100%!important;min-width:0!important}'+S+'#xllearn>*{min-width:0;max-width:100%;margin-bottom:26px}'+S+'body.xwlstudy :is(#r16home,#r20home) .row>*:not(#xllearn){display:none!important}'+S+'body.xwlstudy :is(#xwrows,#xwkv,#r20exp){display:none!important}'+S+'body.xwlstudy :is(#r16home,#r20home)>.hero{display:none!important}',
S+'.xllh h1{font:900 26px/1.3 "Noto Sans TC","Microsoft JhengHei",sans-serif;color:var(--ik);margin:6px 0 14px}'+S+'.xlhome,'+S+'.xlback{font:700 15px/1.3 "Noto Sans TC","Microsoft JhengHei",sans-serif!important;color:var(--g)!important;background:none!important;border:0!important;padding:0!important;min-height:44px;cursor:pointer;box-shadow:none!important}',
/* 打開一張卡時 */
'html.xwl.xwone:not(#_a):not(#_b):not(#_c):not(#_d) :is(#r16home,#r20home,#xwkv,#xwrows,#r20exp){display:none!important}',
S+'#xwsolobar.show{position:static!important;transform:none!important;margin:0!important;padding:0 2px!important;background:none!important;border:0!important;box-shadow:none!important;max-width:none!important;border-radius:0!important;display:flex!important}',
S+'#list.xwsolo .card.xwtarget{margin-top:0!important}'+S+'#list .card.xwtarget .chead{padding-top:4px!important}',
S+'.xlhide{display:none!important}'+S+'.xlpo{order:8}'+S+'#list .card .meta>.xlpo{order:8!important;margin-top:12px}'+S+'.xlpob{display:flex;align-items:center;gap:12px;width:100%;min-height:64px;padding:8px 12px;border:1px solid var(--gl);border-radius:12px;background:none;color:var(--ik);cursor:pointer;text-align:left;box-shadow:none}'+S+'.xlpob span{width:44px;height:48px;overflow:hidden;border-radius:6px;flex:none}'+S+'.xlpob span img{width:100%;height:100%;object-fit:cover;object-position:top;display:block}'+S+'.xlpob b{font:700 15.5px/1.4 "Noto Sans TC","Microsoft JhengHei",sans-serif}',
S+'.xlpo>.shot{display:none!important}'+S+'.xlpo.on>.shot{display:block!important;position:relative!important;width:100%!important;max-width:560px;height:auto!important;margin:10px auto 0!important;border:0!important;background:none!important;overflow:visible!important}'+S+'.xlpo.on>.shot img{position:static!important;width:100%!important;height:auto!important;max-height:none!important;max-width:none!important;border-radius:10px}'+S+'.xlpo .shot:after{display:none!important}'+S+'.xlpo .lbl{position:static!important;display:flex!important;align-items:center;justify-content:space-between;background:none!important;color:var(--ik)!important;padding:8px 2px!important;height:auto!important}',
S+'#list .card .meta>.zh{font-family:"Noto Sans TC","Microsoft JhengHei","PingFang TC",sans-serif!important;font-weight:900!important}'+S+'#list .card .meta>.xtpt{order:3!important}'+S+'#list .card .meta>.eyebrow{order:4!important;margin-top:12px}'+S+'#list .card .meta>.xr462pos{order:4!important}'+S+'#list .card .meta>.xsay{order:5!important}'+S+'#list .card .meta>.xtsum{order:6!important}'+S+'#list .card .meta>.r15acts{order:7!important}'+S+'#list .card .meta>.pricebar{order:9!important}'+S+'#list .card .meta>:is(.no95,.tastebar,.specs,.r21more,.r24rd,.scbox,.bdbar,.tgbar){order:10!important}',
S+'.xld .xtptk{color:var(--dl)!important}'+S+'.xldr .xtptk{color:var(--rw)!important}'+S+'.xldp{display:flex;flex-wrap:wrap;gap:2px 18px}'+S+'.xldp b{color:var(--dl)!important;font-size:19px!important;line-height:1.35;font-variant-numeric:tabular-nums}'+S+'.xldp small{display:block;margin:0!important;font-size:13px;font-weight:500;color:var(--mu)}'+S+'.xldt{display:block;font-size:14px;line-height:1.55;color:var(--ik)}'+S+'.xldt+.xldt{margin-top:6px}'+S+'.xldt>i:not(.ic){font-style:normal;color:var(--mu);font-size:13px;margin-left:8px}'+S+'.xldt small{display:block;font-size:12.5px!important;color:var(--mu)}'+S+'.xldr .xldt{color:var(--rw)}',
'@media(max-width:1099px){'+S+'body.xwlstudy #main{flex:none!important;width:100%!important;max-width:100vw!important}}','@media(max-width:900px){'+S+'#list .card.xwtarget .chead{display:block!important}'+S+'#list .card.xwtarget .shots.r79c>.shot{min-height:0!important}'+S+'#list .card.xwtarget .meta>.zh{margin-top:10px!important;font-size:23px!important;line-height:1.35!important}'+S+'#list .card.xwtarget .meta>.en{margin-top:4px!important}'+S+'#list .card.xwtarget .meta>.xtpt{margin-top:10px!important}}',
/* 電腦：左清單、右商品卡 */
'@media(min-width:1100px){'+S+'body:not(.kbon):not(.shon) #nav{display:none!important}'+S+'body:not(.kbon):not(.shon) #main{margin-left:430px!important}'+S+'body:not(.kbon):not(.shon) #fpanel{left:430px!important;width:auto!important;right:0!important}'+S+'#xwrows{position:fixed;left:0;top:var(--xwh,49px);bottom:0;width:430px;margin:0;padding:0 16px 30px;overflow-y:auto;border-right:1px solid var(--gl);background:var(--pn);z-index:15;scrollbar-width:thin;scrollbar-color:rgba(201,164,92,.45) transparent}'+S+'.xlh{position:sticky;top:0;background:var(--pn);z-index:2;padding-top:6px}'+S+'.xlc{flex-wrap:wrap;overflow:visible}'+S+'#xwrows .xlc button{min-height:36px;padding:0 11px;font-size:14px}'+S+'.xlr:hover{background:var(--sel)}'+S+'.xlback{display:none!important}'+S+'#xwsolobar.show{display:none!important}',
'html.xwl.xwone:not(#_a):not(#_b):not(#_c):not(#_d) #xwrows{display:block!important}'+S+'body:is(.kbon,.shon) #xwrows{display:none!important}'+S+'body.xwlstudy #xwrows{display:block!important}}',
'@media print{'+S+'#xwrows,'+S+'#xldeal{display:none!important}}'].join('\n');
D.head.appendChild(st);
apply();if(solo())state();
})();
