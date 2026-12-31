/* r487 百科頁（酒類圖鑑、比較、為什麼、品牌、產區桶型、葡萄酒、影片、看圖練習）同一個版型：先選要看什麼 → 一次只看一段。原始檔 site_tools/fix/r487_assets/xwstudy.js */
(function(){
if(window.__xwst)return;window.__xwst=1;
var R=document.documentElement,LP=R.getAttribute('data-lp'),$=function(s,r){return (r||document).querySelector(s);},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s));};
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e;}
function E(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function top0(e){if(!e)return;var y=e.getBoundingClientRect().top+scrollY-64;if(scrollY>y)scrollTo(0,Math.max(0,y));}
/* 分頁：items=[名稱,[元素…]]；一次只顯示一段，捲動時黏在最上面 */
function tabs(items,cur,cb){var n=el('div','xst');n.setAttribute('role','tablist');
 function set(i,user){items.forEach(function(x,j){x[1].forEach(function(e){if(e)e.classList.toggle('xsh',i!==j);});var b=n.children[j];b.classList.toggle('on',i===j);b.setAttribute('aria-selected',i===j?'true':'false');});n.__i=i;if(cb)cb(i);if(user)top0(n);}
 items.forEach(function(x,i){var b=el('button','',E(x[0])+(x[2]?'<i>'+x[2]+'</i>':''));b.type='button';b.setAttribute('role','tab');b.onclick=function(){set(i,1);};n.appendChild(b);});
 n.__set=set;set(cur||0);return n;}
function tile(href,img,t,s,cls){return '<a class="xsp'+(cls?' '+cls:'')+'" data-xwdark href="'+E(href)+'"><img src="'+E(img)+'" alt="" loading="lazy" decoding="async"><span><b>'+E(t)+'</b>'+(s?'<small>'+E(s)+'</small>':'')+'</span></a>';}
function more(list,n,box,sel,label){var L=$$(sel,box);if(L.length<=n+2)return;L.slice(n).forEach(function(e){e.classList.add('xsh');});var b=el('button','xsm',label||'看全部 '+L.length+' 個');b.type='button';b.onclick=function(){L.forEach(function(e){e.classList.remove('xsh');});b.remove();};list.parentNode.insertBefore(b,list.nextSibling);}
/* 每頁最下面：查別的 */
var P=[['types','types.html','img/hero/types.webp','酒類圖鑑','這是什麼酒'],['compare','compare.html','img/hero/compare.webp','比較百科','這兩支差在哪'],['why','why.html','img/why/decant.webp','為什麼百科','50 個為什麼'],['brands','brands.html','img/hero/brands.webp','品牌故事','這牌子哪來的'],['regions','regions.html','img/hero/regions.webp','產區與桶型','產在哪、用什麼桶'],['winekit','winekit.html','img/why/champagne.webp','葡萄酒專區','紅白酒、香檳怎麼推'],['video','video.html','img/hero/video.webp','影片教室','用看的學'],['memo','memo.html','img/hero/memo.webp','看圖記憶練習','背品名']];
function foot(){var m=$('body>main');if(!m||$('.xsmore'))return;var s=el('section','xsmore','<h2>查別的</h2><div class="xsg">'+(LP==='winekit'?tile('wines.html','img/hero/wines_b.webp','葡萄酒產區地圖','三大洲'):'')+(LP==='wines'?tile('winekit.html','img/why/champagne.webp','葡萄酒速成','怎麼推'):'')+P.filter(function(p){return p[0]!==LP&&!(LP==='wines'&&p[0]==='winekit');}).map(function(p){return tile(p[1],p[2],p[3],p[4]);}).join('')+'</div>');m.appendChild(s);}
var F={};
/* 酒類圖鑑：先看 16 張照片選一種 → 四個分頁 */
F.types=function(){var B=document.body,secs=$$('.ty'),nav=$('.tynav'),main=$('main');if(!secs.length||!nav)return;
 var G=[['威士忌',['sm','bl','jp','tw','ww']],['白蘭地、琴酒、其他烈酒',['cg','gin','vod','teq','liq']],['高粱、清酒、梅酒',['kl','sake','ume','misc']],['葡萄酒與香檳',['wine','spk']]],A={};
 $$('a',nav).forEach(function(a){A[a.getAttribute('href').slice(3)]=[a.childNodes[1]?a.childNodes[1].textContent:'',$('img',a).getAttribute('src'),$('i',a).textContent];});
 var land=el('div','xsl');land.innerHTML=G.map(function(g){return '<h2>'+g[0]+'</h2><div class="xsg">'+g[1].filter(function(k){return A[k];}).map(function(k,i){return tile('#t-'+k,A[k][1],A[k][0],'本店 '+A[k][2]+' 支',g[1].length%2&&!i?'w':'');}).join('')+'</div>';}).join('');main.insertBefore(land,main.firstChild);
 secs.forEach(function(s){var h=$('.tyh',s),bx=$$('.bx',s),T={};bx.forEach(function(b){var t=$('h3',b).firstChild.textContent;T[/歷史/.test(t)?'h':/怎麼做/.test(t)?'m':/等級|分類/.test(t)?'g':/優點/.test(t)?'w':/辨認/.test(t)?'r':'x'+Math.random()]=b;});
  var g=$('.grid',s),subs=$$(':scope>.sub',s),shop=subs.filter(function(x){return $('.pts',x);})[0],cmp=subs.filter(function(x){return $('.cmp',x);})[0];
  var a=el('div','xsd'),b=el('div','xsd'),dr=T.w&&$('.dr',T.w);['w','r'].forEach(function(k){if(T[k]){a.appendChild(T[k]);delete T[k];}});if(dr){var d=el('div','bx xsdr');d.innerHTML='<h3>怎麼喝</h3><p>'+dr.innerHTML.replace(/^<b>怎麼喝<\/b>/,'')+'</p>';dr.remove();a.appendChild(d);}
  Object.keys(T).forEach(function(k){b.appendChild(T[k]);});g.parentNode.insertBefore(a,g);g.parentNode.insertBefore(b,g);g.remove();
  var bk=el('a','xsb','‹ 全部酒類');bk.href='#';bk.onclick=function(e){e.preventDefault();location.hash='all';};h.insertBefore(bk,h.firstChild);
  if(cmp)$$('.cr',cmp).forEach(function(c){var n=$('.crn',c),f=$$('.crb>p',c).filter(function(p){return $('.l2',p);})[0];if(!n)return;c.classList.add('xsa');var q=el('p','xs1');q.textContent=f?f.textContent.replace(/^推給誰/,''):'';n.appendChild(q);n.setAttribute('role','button');n.tabIndex=0;function tg(){c.classList.toggle('op');n.setAttribute('aria-expanded',c.classList.contains('op')?'true':'false');}n.setAttribute('aria-expanded','false');n.onclick=tg;n.onkeydown=function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();tg();}};});
  var it=[['先看這個',[a]]];if(cmp)it.push(['選品牌',[cmp],$$('.cr',cmp).length]);it.push(['歷史做法',[b]]);if(shop){it.push(['本店酒款',[shop],$$('.pt',shop).length]);var tc=$('.tycmp',s);if(tc){var l=el('a','xsm','用價格、年數、風味排序看 ›');l.href=tc.getAttribute('href');shop.appendChild(l);}}
  s.__t=tabs(it,0);s.insertBefore(s.__t,h.nextSibling);s.__cmp=1;});
 function sync(){var h=decodeURIComponent(location.hash.slice(1)),m=/^(t|cmp)-([a-z]+)/.exec(h);
  if(!m&&!/^q=/.test(h)){B.classList.add('one','xsland');secs.forEach(function(s){s.classList.remove('cur');});scrollTo(0,0);return;}
  B.classList.remove('xsland');if(m){var s=document.getElementById('t-'+m[2]);if(s&&s.__t)s.__t.__set(m[1]==='cmp'&&s.__cmp?1:0);scrollTo(0,0);setTimeout(function(){scrollTo(0,0);},30);}}
 addEventListener('hashchange',sync);sync();
 var q=$('#tyq');function qq(){var v=!!q.value.trim();B.classList.toggle('xsq',v);if(v)secs.forEach(function(s){if(s.__t)s.__t.__set(1);});else sync();}q.addEventListener('input',function(){setTimeout(qq,130);});if(q.value)qq();};
/* 為什麼百科：先看每類 3 題 */
F.why=function(){var g=$('#grid'),c=$('#cats');if(!g||!c)return;function go(){var on=$('.on',c),all=!on||on.classList.contains('all'),q=$('#q').value.trim();c.classList.toggle('xsh',all&&!q);$$('.sec',g).forEach(function(s){var b=s.nextElementSibling;if(!b||b.__x)return;b.__x=1;var k=[].slice.call(b.children);if(!all||q||k.length<=4)return;k.slice(3).forEach(function(e){e.classList.add('xsh');});var m=el('button','xsm','看全部 '+k.length+' 題');m.type='button';m.onclick=function(){k.forEach(function(e){e.classList.remove('xsh');});m.remove();};b.parentNode.insertBefore(m,b.nextSibling);});}
 new MutationObserver(go).observe(g,{childList:true});go();};
/* 品牌故事：清單先看一句話，打開後分頁 */
F.brands=function(){var L=$$('details.bd');L.forEach(function(d){var nm=$('summary .nm',d),p=$('.in>p.lead',d);if(nm&&p){var t=p.textContent.trim().split(/(?<=[。；])/)[0];var e=el('em','xs1');e.textContent=t;nm.appendChild(e);}});
 function build(d){if(d.__t)return;var box=$('.in',d);if(!box)return;var g={a:[],b:[],c:[],d:[]},k='a';[].slice.call(box.children).forEach(function(e){if(e.tagName==='H3'){var t=e.textContent;k=/本店酒款/.test(t)?'b':/同品牌比較/.test(t)?'c':/商訓/.test(t)?'d':'a';}g[k].push(e);});
  var bx=$('.bxl',box);if(bx){g.a=g.a.filter(function(e){return e!==bx;});box.appendChild(bx);g.a.push(bx);}
  var it=[];if(g.a.length||1)it.push(['認識它',g.a]);if(g.b.length)it.push(['酒款',g.b,$$('.pl li',box).length]);if(g.c.length)it.push(['比較',g.c]);if(g.d.length)it.push(['商訓重點',g.d]);
  d.__t=tabs(it,0,function(i){d.setAttribute('data-xt',i);});var sm=$('summary',d);d.insertBefore(d.__t,sm.nextSibling);new MutationObserver(function(){if(sm.nextElementSibling!==d.__t)d.insertBefore(d.__t,sm.nextSibling);}).observe(d,{childList:true});
  setTimeout(function(){if(!$('.bacebp',d)&&g.a.filter(function(e){return e!==bx;}).length===0)d.__t.__set(1);},1500);}
 var B=document.body,Y=0,bk=el('button','xsb2','‹ 全部品牌');bk.type='button';var ls=$('.list');ls.parentNode.insertBefore(bk,ls);
 function close(){B.classList.remove('xsone');L.forEach(function(x){x.open=false;});scrollTo(0,Y);}
 bk.onclick=function(){if(history.state&&history.state.xsb)history.back();else{history.replaceState(null,'',location.pathname);close();}};
 document.addEventListener('toggle',function(e){var d=e.target;if(!d.classList||!d.classList.contains('bd'))return;if(!d.open){if(B.classList.contains('xsone')&&!L.some(function(x){return x.open;}))d.open=true;return;}
  build(d);var was=B.classList.contains('xsone');if(!was)Y=scrollY;L.forEach(function(x){if(x!==d&&x.open)x.open=false;});B.classList.add('xsone');if(location.hash.slice(1)!==d.id)history.pushState({xsb:1},'','#'+d.id);scrollTo(0,0);setTimeout(function(){scrollTo(0,0);},90);},true);
 function hh(){var h=decodeURIComponent(location.hash.slice(1));if(!h&&B.classList.contains('xsone'))close();else if(h){var d=document.getElementById(h);if(d&&d.classList.contains('bd')&&!d.open)d.open=true;}}
 addEventListener('popstate',hh);addEventListener('hashchange',hh);
 L.forEach(function(d){if(d.open){build(d);B.classList.add('xsone');scrollTo(0,0);setTimeout(function(){scrollTo(0,0);},100);}});
 };
/* 產區與桶型：四個分頁；桶型先選哪一種桶 */
F.regions=function(){var S=['scot','world','cognac','cask'].map(function(i){return document.getElementById(i);}),j=$('nav.jump');if(S.some(function(x){return !x;}))return;if(j)j.classList.add('xsh');
 var main=$('main'),t=tabs([['蘇格蘭',[S[0]]],['其他產地',[S[1]]],['干邑',[S[2]]],['橡木桶',[S[3]]]],0);main.insertBefore(t,S[0]);
 $$('p.intro').forEach(function(p){if($('a,b',p)&&p.children.length>2)return;var w=p.innerHTML.split(/(?<=。)/);if(w.length<2)return;p.innerHTML=w[0]+'<span class="xsh">'+w.slice(1).join('')+'</span>';var b=el('button','xsi','看說明');b.type='button';b.onclick=function(){$('span',p).classList.remove('xsh');b.remove();};p.appendChild(b);});
 $$('#scot article.rg,#world article.rg,#cognac article.rg').forEach(function(a){var h=$('h3',a);if(!h)return;var rest=[].slice.call(a.children).filter(function(x){return x!==h&&!/FIGURE/.test(x.tagName)&&!x.matches('p.ld');});if(rest.length<1)return;});
 var K=S[3],cs=[].slice.call(K.children),g=[],cur=null;cs.forEach(function(e){var id=e.id||'',m=/^(c-sherry|c-winecask|cxsize|g-)/.test(id)?id:($('[id^="g-"]',e)&&!e.matches('.rgs,.cxnav')?$('[id^="g-"]',e).id:'');if(m){cur=[m,[e]];g.push(cur);}else if(cur)cur[1].push(e);});
 var nm={};$$('.cxnav a',K).forEach(function(a){nm[a.getAttribute('href').slice(1)]=a.textContent;});
 if(g.length>5){var KI={'g-us':'w_fbour','g-sherry':'w_fsher','g-fort':'ai_f_fort','g-sweet':'w_botry','g-red':'w_g_cabs','g-white':'w_g_chard','g-spirit':'w_cogc','g-other':'w_sake','g-wood':'ai_k_woods','g-wood2':'w_j_mizu','g-treat':'char','cxsize':'w_sizes','c-sherry':'bodega','c-winecask':'w_barrique'},lead={'c-sherry':'雪莉桶是什麼','c-winecask':'葡萄酒桶是什麼'},box=el('div','xsk'),bk=el('button','xsb2','‹ 全部桶型');bk.type='button';
  var ord=g.slice().sort(function(a,b){var f=function(x){return /^g-/.test(x[0])?0:/^c-/.test(x[0])?1:2;};return f(a)-f(b);});
  box.innerHTML='<h3>先選哪一種桶</h3><div class="xsg">'+ord.map(function(x){var im=KI[x[0]],n=0;x[1].forEach(function(e){n+=$$('article.rg.cx',e).length;});return '<a class="xsp" data-xwdark href="#'+x[0]+'"><img src="'+E('img/kb/'+(im||'w_single')+'.webp')+'" alt="" loading="lazy"><span><b>'+E(lead[x[0]]||nm[x[0]]||x[0])+'</b><small>'+(n?n+' 種':'說明')+'</small></span></a>';}).join('')+'</div>';
  var nv=$('.cxnav',K);nv.parentNode.insertBefore(box,nv);nv.classList.add('xsh');var cb=$('.cxbar',K);if(cb)cb.classList.add('xsh');box.parentNode.insertBefore(bk,box.nextSibling);
  var gs=function(id){var f=null;g.forEach(function(x){var on=x[0]===id;if(on)f=x;x[1].forEach(function(e){e.classList.toggle('xsh',!on);});});box.classList.toggle('xsh',!!f);bk.classList.toggle('xsh',!f);};
  gs('');bk.onclick=function(){history.pushState(null,'',location.pathname+'#cask');gs('');t.__set(3,1);};}
 function go(){var id=decodeURIComponent(location.hash.slice(1)),e=id&&document.getElementById(id);if(!e){if(!id)t.__set(0);return;}S.forEach(function(s,i){if(s===e||s.contains(e))t.__set(i);});
  if(gs){var f=null;g.forEach(function(x){if(x[1].some(function(q){return q===e||q.contains(e);}))f=x[0];});gs(f||'');}
  var y=e.getBoundingClientRect().top+scrollY-(e===S[S.indexOf(e)]||/^g-|^c-sherry$|^c-winecask$|^cxsize$/.test(id)?170:120);setTimeout(function(){scrollTo(0,Math.max(0,e.getBoundingClientRect().top+scrollY-126));},60);}
 addEventListener('hashchange',go);addEventListener('popstate',function(){setTimeout(go,0);});if(location.hash)setTimeout(go,120);};
/* 葡萄酒專區：四個分頁 */
F.winekit=function(){var app=$('#app'),cur=0;if(!app)return;var HI={ask:0,brand:1,sp:1,wine:2,scene:3,faq:3,talk:3,learn:3};var h0=HI[location.hash.slice(1)];if(h0)cur=h0;
 function go(){if($('.xst',app))return;var G=[[],[],[],[]],k=0;[].slice.call(app.children).forEach(function(e){if(e.classList.contains('xsmore'))return;if(e.classList.contains('sec')&&HI[e.id]!=null)k=HI[e.id];G[k].push(e);});
  var bm=$('.brw',app);if(bm){var bh=document.getElementById('brand'),nx=$('#scene',app);app.insertBefore(bh,nx);app.insertBefore(bm,nx);more(bm,2,bm,'a','看全部 '+bm.children.length+' 個香檳品牌');}
  $$('.sec#wine~.row',app).forEach(function(r){more(r,6,r,'a','看全部 '+r.children.length+' 支');});
  $$('.scn .row',app).forEach(function(r){more(r,3,r,'a','看全部 '+r.children.length+' 支');});
  G[1].concat(G[2]).forEach(function(r){if(r.classList.contains('grid'))more(r,4,r,'a.it','看全部 '+r.children.length+' 支');});
  G[1]=[];G[2]=[];k=1;[].slice.call(app.children).forEach(function(e){if(e.classList.contains('xsmore')||G[0].indexOf(e)>=0||G[3].indexOf(e)>=0)return;if(e.id==='wine')k=2;if(e.id==='brand')k=1;G[k].push(e);});
  var t=tabs([['幫客人挑',G[0]],['香檳氣泡',G[1]],['紅酒白酒',G[2]],['話術',G[3]]],cur,function(i){cur=i;});app.insertBefore(t,app.firstChild);var r=$('.res .grid',app);if(r)more(r,6,r,'a.it','看全部 '+$$('a.it',r).length+' 支');foot();}
 new MutationObserver(go).observe(app,{childList:true});go();
 addEventListener('hashchange',function(){var i=HI[location.hash.slice(1)],t=$('.xst',app);if(i!=null&&t){t.__set(i);var e=document.getElementById(location.hash.slice(1));if(e)scrollTo(0,e.getBoundingClientRect().top+scrollY-126);}});};
/* 影片教室：章節收起來、影片改成一格一格 */
F.video=function(){var side=$('#side'),rows=$('#rows');if(!side||!rows)return;
 function s1(){var o=$('ol.chs,ol.steps',side);if(!o||o.parentNode.tagName==='DETAILS')return;var d=el('details','xsch','<summary>看章節（'+o.children.length+' 段）</summary>');o.parentNode.insertBefore(d,o);d.appendChild(o);var c=$(':scope>.chips',side);if(c)side.insertBefore(c,d);}
 function s2(){$$('.row',rows).forEach(function(r){var b=$('.sc',r);if(b.__x)return;b.__x=1;more(b,innerWidth>=900?10:6,b,'.po','看全部 '+b.children.length+' 支');});}
 new MutationObserver(s1).observe(side,{childList:true});new MutationObserver(s2).observe(rows,{childList:true});s1();s2();};
if(F[LP])try{F[LP]();}catch(e){console.error('xwstudy',e);}
window.__xsfoot=function(){var o=$('.xsmore');if(o)o.remove();foot();};if(LP!=='winekit')foot();
R.classList.add('xsok');
})();
