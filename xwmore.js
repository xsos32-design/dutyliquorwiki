/* xwmore.js（r472，使用者 12/30 選的 新4、新7；新2「給客人看」1/2 使用者要求刪除）酒類／巧克力首頁共用，接在 xwlist.js 後面。
   新4 可以帶幾瓶：各國免稅酒額度（只有酒類站）。規定改了改 LIM，查證日期 LIMD 也要改。
   新7 這支沒貨：同類、口味像、價格接近的 3 支，自動算。
 */
(function(){'use strict';
var X=window.__xwlAPI,D=document;if(!X||window.__xwmore)return;window.__xwmore=1;
var CH=X.CH,IX=X.IX,esc=X.esc,nt=X.nt,txt=X.txt;
/* ── 全螢幕面板：返回鍵由 xwback.js 的 xwp 那一層管，這裡不碰歷史紀錄 ── */
var box=null,back=null;
function open(cls,html,label){if(!box){box=D.createElement('div');box.id='xwp';box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.setAttribute('data-xwns','1');box.tabIndex=-1;D.body.appendChild(box);
  box.addEventListener('click',function(e){var a=e.target.closest('a[href^="#"]');if(e.target.closest('.xpx')){close()}else if(a){e.preventDefault();var id=decodeURIComponent(a.getAttribute('href').slice(1));shut();setTimeout(function(){window.__goCard(id)},30)}})}
 if(!box.classList.contains('on'))back=D.activeElement;
 box.className='on '+cls;box.setAttribute('aria-label',label);box.innerHTML='<div class="xpw">'+html+'</div>';box.scrollTop=0;D.documentElement.classList.add('xwpon');box.focus()}
function shut(){if(!box||!box.classList.contains('on'))return;box.className='';box.innerHTML='';D.documentElement.classList.remove('xwpon');if(back&&back.focus)try{back.focus({preventScroll:true})}catch(x){}}
function close(){shut()}window.__xwpClose=shut;
addEventListener('keydown',function(e){if(e.key==='Escape'&&box&&box.classList.contains('on'))close()});

/* ── 新4 可以帶幾瓶（2026/12/30 逐國查證） ── */
var LIMD='2026/12/30',LIM=[
 ['tw','台灣',1500,'1.5 公升','不限瓶數，只看總容量。滿 18 歲。','700ml 兩瓶剛好可以，三瓶就要走紅線檯申報補稅。','沒有開放進口的大陸酒另外限 1 公升。',[['臺中關 2026/12/29','https://web.customs.gov.tw/taichung/singlehtml/62f659940021491b93b2ab37406f6ed7']]],
 ['jp','日本',2280,'3 瓶（以 760ml 換算）','每 760ml 算一瓶，總共 2.28 公升。滿 20 歲。','700ml 可以帶三瓶；1L 裝最多兩瓶，三瓶就超過了。','',[['日本稅關 7105','https://www.customs.go.jp/tetsuzuki/c-answer/keitaibetsuso/7105_jr.htm']]],
 ['kr','韓國',2000,'2 公升，400 美元以內','2025/3/21 起不限瓶數。滿 19 歲。','容量和金額兩個都要符合，貴的酒常常是金額先超過。','',[['韓國政策新聞','https://www.korea.kr/news/policyNewsView.do?newsId=148940039'],['關稅廳答覆轉載','https://albup.co.kr/page/interpretation_detail.php?com_idx=18773'],['星宇免稅','https://beshopping.jx-starlux.com/cms/rule']]],
 ['cn','中國大陸',1500,'1.5 公升（超過 12 度的酒）','從香港、澳門進去只有 0.75 公升。','700ml 兩瓶剛好可以。','15 天內進出超過一次的客人不適用，請先問海關。自用物品另有人民幣 5,000 元的上限（從港澳 12,000 元）。',[['人民日報海外版 海關答疑 2025/10/18','http://paper.people.com.cn/rmrbhwb/pc/content/202510/18/content_30110106.html']]],
 ['hk','香港',1000,'1 公升（超過 30 度的酒）','30 度以下的酒不受這個限制，例如葡萄酒、清酒。滿 18 歲。','威士忌、白蘭地就是一瓶。','拿香港身分證的客人，要離開香港滿 24 小時才有。',[['香港海關','https://www.customs.gov.hk/en/service-enforcement-information/passenger-clearance/duty-free-concessions/index.html'],['星宇免稅','https://beshopping.jx-starlux.com/cms/rule']]],
 ['mo','澳門',1000,'1 公升（超過 30 度的酒）','','威士忌、白蘭地就是一瓶。','',[['澳門國際機場','https://www.macau-airport.com/en/passenger-guide/arrival']]],
 ['vn','越南',1500,'1.5 公升（20 度以上）','20 度以下 2 公升，啤酒 3 公升，三種選一種。滿 18 歲。','威士忌 700ml 可以帶兩瓶。','',[['越南觀光網 2026/10/3','https://www.vietnamtourism.com/en/duty-free-alcohol-in-vietnam-allowances-prices-and-what-to-buy'],['星宇免稅','https://beshopping.jx-starlux.com/cms/rule']]],
 ['th','泰國',1000,'1 公升','','700ml 或 1L 都只能帶一瓶。','',[['泰國政府網','https://thailand.go.th/event-detail/002_016'],['泰國民航局','https://aip.caat.or.th/2024-03-21-AIRAC/html/eAIP/VT-GEN-1.3-en-GB.html']]]],cty='jp';
try{cty=localStorage.getItem('xwg_cty')||'jp'}catch(e){}
function ml(p){if(!p)return 0;var d=p.x41df,m;if(d&&d[0]){m=/([\d.]+)\s*(m?)L/i.exec(d[1]);if(m)return Math.round(m[1]*(m[2]?1:1000)/d[0])}m=/^\s*([\d.,]+)\s*(ml|l|cl)\b(?!\s*[×x])/i.exec(p.vol||'');return m?Math.round(m[1].replace(',','')*(/ml/i.test(m[2])?1:/cl/i.test(m[2])?10:1000)):0}
function limit(p){var c=LIM.filter(function(x){return x[0]===cty})[0]||LIM[1],v=ml(p),ab=p&&parseFloat(p.abv)||0,cap=c[2],free=0;
 if(p&&ab){if(c[0]==='vn'&&ab<20)cap=2000;if((c[0]==='hk'||c[0]==='mo')&&ab<=30)free=1;if(c[0]==='cn'&&ab<=12)free=1}
 var h='<div class="xpt"><h1>可以帶幾瓶</h1><button type="button" class="xpx">關閉</button></div><p class="xlq">客人要帶回哪裡？</p><div class="xpl" role="group" aria-label="目的地">'+LIM.map(function(x){return '<button type="button" data-ct="'+x[0]+'" aria-pressed="'+(x===c)+'">'+x[1]+'</button>'}).join('')+'</div>';
 h+='<div class="xla"><b>'+c[3]+'</b>'+(c[4]?'<p>'+c[4]+'</p>':'')+'</div>';
 if(p&&v){var n=Math.floor(cap/v);h+='<div class="xlt2">'+(X.img(p)?'<img alt="" src="'+esc(X.img(p))+'">':'')+'<p>這支 '+(v>=1000?v/1000+'L':v+'ml')+'<b>'+(free?(c[0]==='hk'?'不受 1 公升限制':'不在這條規定裡，請問當地海關'):n?'最多 '+n+' 瓶':'一瓶就超過，要申報')+'</b>'+(c[0]==='kr'&&n?'<i>總金額也要在 400 美元以內</i>':'')+'</p></div>'}
 h+='<h2>跟客人這樣說</h2><p class="xls2">'+c[5]+'</p>'+(c[6]?'<h2>要注意</h2><p>'+c[6]+'</p>':'')+'<p class="xgf">'+LIMD+' 查證，規定會改，以當地海關為準。來源：'+c[7].map(function(s){return '<a target="_blank" rel="noopener" href="'+s[1]+'">'+s[0]+'</a>'}).join('、')+'</p>';
 open('xpm',h,'可以帶幾瓶');[].forEach.call(box.querySelectorAll('[data-ct]'),function(b){b.onclick=function(){cty=b.getAttribute('data-ct');try{localStorage.setItem('xwg_cty',cty)}catch(e){}limit(p);var f=box.querySelector('[data-ct="'+cty+'"]');if(f)f.focus()}})}

/* ── 新7 這支沒貨 ── */
var KW=['牛奶','黑巧','白巧','榛果','開心果','杏仁','夏威夷豆','焦糖','海鹽','草莓','藍莓','橙','薄荷','抹茶','咖啡','酒','椰','花生','太妃','威化','餅乾','軟糖','棒棒糖','禮盒','鐵盒','松露','夾心','冷凍','洋芋片','拉麵','海苔'];
function feat(p){if(!CH)return (p.taste||[]).slice();var s=txt(p.nameZh)+' '+txt(p.pos||'');return KW.filter(function(k){return s.indexOf(k)>=0})}
function sub(p){return CH?p.cat:p.cat==='葡萄酒'?(/白酒|白葡萄/.test(p.type+p.nameZh+p.region)?'白':/粉紅|Ros[eé]/i.test(p.nameZh+p.nameEn)?'粉':'紅'):p.cat==='調酒利口酒'?(/琴酒|gin/i.test(p.type+p.nameZh+p.nameEn)?'琴':/伏特加|vodka/i.test(p.type+p.nameZh+p.nameEn)?'伏':/龍舌蘭|tequila/i.test(p.type+p.nameZh+p.nameEn)?'龍':/蘭姆|rum\b/i.test(p.type+p.nameZh+p.nameEn)?'蘭':'利'):p.cat==='清酒梅酒'?(/梅/.test(p.type+p.nameZh)?'梅':'清'):p.cat==='威士忌'?(/調和(?!麥芽)|Blended Scotch/i.test(p.type+p.region)?'調':'麥'):''}
/* 先找口味像、價差三成五內；不夠 3 支再放寬成同類、價差六成內，並照實寫理由 */
function top3(p){var f=feat(p),sb=sub(p),pe=!CH&&f.indexOf('煙燻泥煤')>=0,L=[];P.forEach(function(x){if(x===p||x.cat!==p.cat||sub(x)!==sb||p.pv&&!x.pv)return;if(!CH&&((x.taste||[]).indexOf('煙燻泥煤')>=0)!==pe)return;
  var r=p.pv?Math.abs(x.pv-p.pv)/p.pv:0;if(r>.6)return;var c=feat(x).filter(function(k){return f.indexOf(k)>=0});L.push({p:x,c:c,k:c.length&&r<=.35?0:r<=.35?1:2,s:c.length*2-r*6+(X.deal(x)?.5:0)})});
 L.sort(function(a,b){return a.k-b.k||b.s-a.s});var o=[],n={};[1,3].forEach(function(m){L.forEach(function(x){var b=x.p.brand;if(o.length<3&&o.indexOf(x)<0&&(n[b]||0)<m&&(m===3||x.k===0)){o.push(x);n[b]=(n[b]||0)+1}})});return o}
function altHTML(p){var a=top3(p);if(!a.length)return '<p class="xlz">找不到口味和價格都接近的，請看清單挑。</p>';
 return a.map(function(o){var x=o.p,d=p.pv&&x.pv?x.pv-p.pv:0;return '<a class="xlr" href="#'+esc(x.id)+'"><span class="xli"><img alt="" loading="lazy" src="'+esc(X.img(x))+'"></span><span class="xln"><b>'+esc(txt(x.nameZh))+'</b><i>'+(o.c.length?'都有：'+esc(o.c.slice(0,4).join('、')):'同樣是'+esc(p.cat))+'</i></span><span class="xlp">'+(x.pv?'<b class="n">'+nt(x.pv)+'</b>':'<span class="xlz">看現場標價</span>')+(p.pv&&x.pv?'<i class="xad">'+(d?(d>0?'貴 ':'便宜 ')+nt(Math.abs(d)):'同價')+'</i>':'')+'</span></a>'}).join('')+'<p class="xlz">照同類、口味、價格自動挑；現場有沒有貨要自己確認。</p>'}

/* ── 放進商品卡、首頁 ── */
window.__xwmoreCard=function(c,m){var p=IX[c.id];if(!p)return;
 if(!m.querySelector('.xlalt')){var w=D.createElement('div');w.className='xlalt';var n3=top3(p).length;w.innerHTML='<button type="button" class="xlpob xab" aria-expanded="false"'+(n3?'':' hidden')+'><b>'+(CH?'這項':'這支')+'沒貨，改推這 '+n3+' '+(CH?'項':'支')+'</b><em>⌄</em></button><div hidden></div>'+(CH?'':'<button type="button" class="xlpob xlb0"><b>可以帶幾瓶回國</b><em>›</em></button>');m.appendChild(w);
  w.firstChild.addEventListener('click',function(){var d=this.nextSibling,o=d.hidden;if(o&&!d.innerHTML)d.innerHTML=altHTML(p);d.hidden=!o;this.setAttribute('aria-expanded',o);w.classList.toggle('on',o)});
  var l=w.querySelector('.xlb0');if(l)l.addEventListener('click',function(){limit(p)})}};
window.__xwLimit=function(){limit(null)};
window.__xwMoreTest={top3:top3,limit:limit,ml:ml};
})();
