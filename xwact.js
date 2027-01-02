/* xwact.js（r470）兩個活動速查頁共用。
   11 折扣清單：商品圖放大、折扣價靠右對齊放大、巧克力活動編號收到商品卡（樣式在 xwlay.css「r470」段）；酒類沒有價格，讀 search.json 的定價（跟商品卡同步）照折扣算
   12 銷售獎勵：第四個按鈕，資料讀 rewards.html 的 #RW（獎勵工具照舊只改那裡）；#rewards 直接打開 */
(function(){'use strict';
if(window.__xwact)return;window.__xwact=1;
var D=document,$=function(i){return D.getElementById(i)},V=$('views');if(!V||!$('view-sheet'))return;
var CH=/chocolatepromo/.test(location.pathname),W='/dutyliquorwiki/',NOW=new Date();try{var q0=/[?&]now=(\d{4})-(\d{2})-(\d{2})/.exec(location.search);if(q0)NOW=new Date(+q0[1],+q0[2]-1,+q0[3],12)}catch(e){}
var J1=NOW>=new Date(2027,0,1)||/jan\.html/.test(location.pathname);
function E(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function nt(n){return 'NT$'+Math.floor(n+.5+1e-9).toLocaleString('en-US')}
function pct(s){return s/(String(s).length>1?100:10)}
/* ── 酒類折後價 ── */
function off(t){var m;if(/籍/.test(t))return null;if(m=/單瓶 (\d+) 折/.exec(t))return ['',function(p){return p*pct(m[1])}];if(m=/2 瓶 (\d+) 折/.exec(t))return ['2 瓶',function(p){return p*pct(m[1])}];if(m=/每瓶折 (\d+) 元/.exec(t))return ['2 瓶',function(p){return p-m[1]}];return null}
if(!CH){fetch(W+'search.json').then(function(r){return r.json()}).then(function(j){var M={};(Array.isArray(j)?j:Object.keys(j).map(function(k){return j[k]}).filter(Array.isArray)[0]||[]).forEach(function(x){if(x.s==='w')M[x.i]=x.p});
 var T=$('tiles'),busy=0;function go(){busy=0;[].forEach.call(T.querySelectorAll('.tile'),function(t){var h=t.querySelector('.tile-h'),f=off(h?h.textContent:'');[].forEach.call(t.querySelectorAll('li.galrow>.line'),function(l){if(l.querySelector('.xap'))return;
  var n=l.querySelector('a.wlk'),ids=[];var k=n&&(n.title||'').replace(/^開啟商品完整檔案：/,'');try{ids=[].concat(WIKILINK[k]||[])}catch(e){}if(!ids.length&&n){var a=/#(.+)$/.exec(n.href);if(a)ids=[decodeURIComponent(a[1])]}
  var ps=ids.map(function(i){return M[i]}).filter(Boolean),e=D.createElement('em');e.className='pr r15p xap';if(!ps.length)e.innerHTML='<i>看現場標價</i>';else{var lo=Math.min.apply(0,ps),z=lo!==Math.max.apply(0,ps)?' 起':'';e.innerHTML='<b>'+nt(lo)+z+'</b>'+(f?'<span>'+f[0]+(f[0]?' ':'')+nt(f[1](lo))+z+'</span>':'')}l.appendChild(e)})})}
 go();new MutationObserver(function(){if(!busy){busy=1;setTimeout(go,50)}}).observe(T,{childList:true,subtree:true})})['catch'](function(){})}
/* 巧克力單一促銷價「原價 → 促銷價」拆成兩行，和其他折扣同一種排法 */
else{var T2=$('tiles'),b2=0,fx=function(){b2=0;[].forEach.call(T2.querySelectorAll('em.pr>b:only-child'),function(x){var m=/^(NT\$[\d,]+) → (NT\$[\d,]+)$/.exec(x.textContent.trim());if(m)x.parentNode.innerHTML='<b>'+m[1]+'</b><span>'+m[2]+'</span>'})};fx();new MutationObserver(function(){if(!b2){b2=1;setTimeout(fx,50)}}).observe(T2,{childList:true,subtree:true})}
/* ── 銷售獎勵 ── */
var b=D.createElement('button');b.setAttribute('role','tab');b.setAttribute('aria-selected','false');b.setAttribute('data-v','rw');b.innerHTML='銷售獎勵<small>獎金、贈酒、禮券</small>';V.appendChild(b);V.classList.add('xv4');
var S=D.createElement('section');S.id='view-rw';S.hidden=true;var w=$('view-wall');w.parentNode.insertBefore(S,w.nextSibling);
var RW=null,st={s:CH?'c':'w',m:J1?'1':'12',o:'v',q:''};
V.addEventListener('click',function(e){var x=e.target.closest('button[data-v]');if(!x)return;var on=x===b;S.hidden=!on;D.body.classList.toggle('xvrw',on);if(on)load();try{if(on)history.replaceState(null,'','#rewards');else if(location.hash==='#rewards')history.replaceState(null,'',location.pathname+location.search)}catch(z){}});
function load(){if(window.__xwRW)return window.__xwRW(S);/*r511 獎勵改由 xwdock.js 畫*/if(RW)return draw();S.innerHTML='<p class="xrn">讀取中…</p>';fetch(W+'rewards.html').then(function(r){return r.text()}).then(function(h){RW=JSON.parse(/<script id="RW"[^>]*>([\s\S]*?)<\/script>/.exec(h)[1]);draw()})['catch'](function(){S.innerHTML='<p class="xrn">讀不到獎勵資料，<a href="'+W+'rewards.html">改開銷售獎勵圖牆</a></p>'})}
function deal(x){var m,o=[],d=(x.d||[]).join('／');if(!x.p)return '';if(m=/單瓶 (\d+) 折/.exec(d))o.push(['',x.p*pct(m[1])]);var re=/(\d) 件 (\d+) 折/g;while(m=re.exec(d))o.push([m[1]+(x.s==='c'?' 件 ':' 瓶 '),x.p*pct(m[2])]);return o.map(function(a){return '<span>'+a[0]+nt(a[1])+'</span>'}).join('')}
function draw(){if(S.__rw)return;var M=RW.m,I=RW.it.filter(function(x){return x.s==='w'}),C=st.m==='1'?RW.c2:RW.it.filter(function(x){return x.s==='c'}),L=st.s==='w'?I:C,k=st.q.trim().toLowerCase(),jw=st.s==='w'&&NOW>=new Date(2027,1,1);
 L=L.filter(function(x){return !k||(x.n+' '+x.t+' '+x.b+' '+x.code).toLowerCase().indexOf(k)>=0}).slice().sort(st.o==='v'?function(a,b){return b.v-a.v}:st.o==='p'?function(a,b){return b.p-a.p}:function(a,b){return a.b.localeCompare(b.b)||b.v-a.v});
 if(!S.querySelector('.xrh')){S.innerHTML='<div class="xrh"><div class="xrc" role="group" aria-label="類別"><button type="button" data-s="w">酒類</button><button type="button" data-s="c">巧克力</button></div><div class="xrc xrm" role="group" aria-label="月份"><button type="button" data-m="12">12 月</button><button type="button" data-m="1">1 月</button></div><div class="xrs"><input type="search" placeholder="搜尋品名、品號" aria-label="搜尋獎勵品項"><select aria-label="排序"><option value="v">獎勵高的在前</option><option value="p">價格高的在前</option><option value="b">依品牌</option></select></div><p class="xrn"></p></div><div class="xrl"></div>';
  S.querySelector('.xrh').addEventListener('click',function(e){var x=e.target.closest('button');if(!x)return;if(x.dataset.s)st.s=x.dataset.s;if(x.dataset.m)st.m=x.dataset.m;draw()});S.querySelector('input').addEventListener('input',function(){st.q=this.value;draw()});S.querySelector('select').addEventListener('change',function(){st.o=this.value;draw()})}
 [].forEach.call(S.querySelectorAll('.xrc button'),function(x){x.setAttribute('aria-pressed',x.dataset.s?x.dataset.s===st.s:x.dataset.m===st.m)});S.querySelector('.xrm').hidden=st.s==='w';
 S.querySelector('.xrn').textContent=L.length+' 項　期間 '+(st.s==='w'?(J1&&M.wp2||M.wp):(st.m==='1'?M.cp2:M.cp))+(jw?'　2 月酒類折扣還沒公告':'');
 S.querySelector('.xrl').innerHTML=L.map(function(x){var g=!x.g?'':/^https?:/.test(x.g)?x.g:(x.s==='c'?'/chocolatewiki/':W)+x.g,nw=J1&&x.s==='w'?x.new1:x.new,d=jw?'':deal(x);
  return '<a class="xrr" href="'+(x.i?(x.s==='c'?'/chocolatewiki/':W)+'#'+encodeURIComponent(x.i):W+'rewards.html')+'"><span class="xri">'+(g?'<img loading="lazy" alt="" src="'+E(g)+'">':'')+'</span><span class="xrt">'+(nw?'<em>新增</em>':'')+'<b>'+E(x.n)+'</b><i>'+E(x.b)+(x.code?'　'+E(x.code):'')+'</i><strong>'+E(x.r)+'</strong></span><span class="xrp">'+(x.p?'<b>'+nt(x.p)+'</b>':'<i>看現場標價</i>')+d+'</span></a>'}).join('')||'<p class="xrn">找不到符合的品項。</p>'}
function hash(){if(location.hash==='#rewards')b.click()}addEventListener('hashchange',hash);hash();
/* ── r485 新增／有改／取消：頁面最上面先看清單，每一項前面用整條色帶標出來、直接寫差在哪（1 月頁，資料讀頁面裡的 DATA，換月不用改） ── */
(function(){var DT;try{DT=DATA}catch(e){return}if(!/jan\.html|feb\.html|mar\.html/.test(location.pathname))return;
var MO=DT.month||(/feb/.test(location.pathname)?2:/mar/.test(location.pathname)?3:1),PM=MO===1?12:MO-1,LB={n:MO+' 月新增',c:MO+' 月有改',x:MO+' 月取消'};
function dg(o){var t=o.tlabel||'';return o.tier==='FIX'?'促銷價 '+nt(o.sale):t.replace(/(\d)件/g,'$1 件 ').replace(/(\d)折/g,'$1 折').replace('/','、')||'沒有折扣'}
function od(o){var t=o.a_tlabel||'';return o.a_tier==='FIX'?'促銷價 '+nt(o.a_sale):t.replace(/(\d)件/g,'$1 件 ').replace(/(\d)折/g,'$1 折').replace('/','、')||'沒有折扣'}
function band(k,t){return '<b>'+LB[k]+'</b>'+(t?'<span>'+t+'</span>':'')}
/* 最上面的清單 */
function box(host,G,none){var tot=G.reduce(function(a,g){return a+g.L.length},0),s=D.createElement('section');s.className='xcb';s.setAttribute('aria-label','和 '+PM+' 月不一樣的地方');
 s.innerHTML='<h2>和 '+PM+' 月差在哪</h2>'+(tot?'<div class="xcb-t">'+G.map(function(g,i){return '<button type="button" class="'+g.k+'" data-i="'+i+'" aria-expanded="false"'+(g.L.length?'':' disabled')+'><b>'+g.L.length+'</b>'+({n:'新增',c:'有改',x:'取消',dn:'降價',up:'漲價'})[g.k]+'</button>'}).join('')+'</div><div class="xcb-l"></div>':'')+(none?'<p>'+none+'</p>':'');
 host.insertBefore(s,host.firstChild);var L=s.querySelector('.xcb-l');if(!L)return;
 function show(i){var g=G[i];[].forEach.call(s.querySelectorAll('.xcb-t button'),function(b,n){b.setAttribute('aria-expanded',n===i)});L.className='xcb-l '+(g?g.k:'');L.innerHTML=g?g.L.map(function(x,n){return '<'+(x.go?'button type="button"':'div')+' class="xcr" data-n="'+n+'">'+(x.g?'<img loading="lazy" alt="" src="'+E(x.g)+'">':'')+'<span><b>'+E(x.t)+'</b><i>'+x.s+'</i></span></'+(x.go?'button':'div')+'>'}).join(''):''}
 s.addEventListener('click',function(e){var b=e.target.closest('.xcb-t button');if(b){show(b.getAttribute('aria-expanded')==='true'?-1:+b.dataset.i);return}var r=e.target.closest('button.xcr');if(!r)return;var i=[].findIndex.call(s.querySelectorAll('.xcb-t button'),function(b){return b.getAttribute('aria-expanded')==='true'}),t=G[i].L[+r.dataset.n].go();if(!t)return;t.classList.remove('folded');var p=t.closest('.tile');if(p)p.classList.remove('folded');t.scrollIntoView({block:'center'});if(t.offsetHeight>innerHeight*.7)scrollTo(0,t.getBoundingClientRect().top+scrollY-120);t.classList.remove('xcf');void t.offsetWidth;t.classList.add('xcf')});
 for(var i=0;i<G.length;i++)if(G[i].L.length){show(i);break}}
var T=$('tiles');
if(CH){var N={},C={};DT.new.forEach(function(o){N[o.code]=1});DT.tchg.concat(DT.pchg).forEach(function(o){C[o.code]=o});
 function df(o){var a=od(o),b=dg(o),t=a!==b?PM+' 月 <s>'+a+'</s> → '+b:'';if(o.a_price&&o.a_price!==o.price)t+=(t?'；':'')+'原價 <s>'+nt(o.a_price)+'</s> → '+nt(o.price);return t}
 var all=function(){try{if(state.onlyShot){var c=D.querySelector('#only-shot,#onlyshot,input[id*=shot]');if(c&&c.checked)c.click();else{state.onlyShot=false;renderSheet()}}if(state.tier!=='all'||state.q){state.tier='all';state.q='';var q=$('q-disc')||$('q');if(q)q.value='';renderSheet()}}catch(e){}var f=D.querySelector('.r379 button[data-f=""],#dfl button[data-f=""]');if(f&&!f.classList.contains('on'))f.click()},
 find=function(c){return function(){var a=T.querySelector('a.wlk[href$="#c'+c+'"]');if(!a||a.offsetParent===null){all();a=T.querySelector('a.wlk[href$="#c'+c+'"]')}return a&&a.closest('li')}},
 row=function(o,s){return {t:o.name,s:s,g:o.img,go:s===null?null:find(o.code)}};
 box($('view-sheet'),[{k:'n',L:DT.new.map(function(o){return row(o,dg(o))})},{k:'c',L:DT.tchg.concat(DT.pchg).map(function(o){return row(o,df(o))})},{k:'x',L:DT.gone.map(function(o){return {t:o.name,s:E(o.brand)+'　'+PM+' 月 <s>'+dg(o)+'</s>'}})}]);
 /* r507 漲降：同一件數的每件價格和上個月比 */
 function u3(p,sl,lb){if(sl)return [sl,sl,sl];var r=[1,1,1],m,re=/(\d)件(\d+)折/g;lb=lb||'';while(m=re.exec(lb)){var q=m[2]/(m[2].length>1?100:10);for(var i=m[1]-1;i<3;i++)r[i]=q}return r.map(function(q){return Math.floor(p*q+.5+1e-9)})}
 function mv(x,y){var o=[];for(var i=0;i<3;i++)if(x[i]!==y[i])o.push([i+1,x[i],y[i]]);if(o.length===3&&o.every(function(a){return a[1]===o[0][1]&&a[2]===o[0][2]}))o=[[0,o[0][1],o[0][2]]];return o}
 function mvt(o){return o.map(function(a){var d=a[2]-a[1];return '<span class="xmv '+(d>0?'up':'dn')+'"><b>'+(d>0?'漲 ':'降 ')+nt(Math.abs(d))+'</b>'+(a[0]?'買 '+a[0]+' 件，每件 ':'每件 ')+nt(a[1])+' → '+nt(a[2])+'</span>'}).join('')}
 var MV={};DT.new.forEach(function(o){MV[o.code]=mv([o.price,o.price,o.price],u3(o.price,o.sale,o.tlabel))});DT.tchg.concat(DT.pchg).forEach(function(o){MV[o.code]=mv(u3(o.a_price||o.price,o.a_sale,o.a_tlabel),u3(o.price,o.sale,o.tlabel))});
 var GX=DT.gone.map(function(o){return [o,mv(u3(o.price,o.sale,o.tlabel),[o.price,o.price,o.price])]});
 (function(){var dn=[],up=[],sm=0;function put(o,m,go,pre){var t={v:Math.max.apply(null,m.map(function(a){return Math.abs(a[2]-a[1])})),t:o.name,s:(pre||'')+mvt(m),g:o.img,go:go};(m.some(function(a){return a[2]>a[1]})?up:dn).push(t)}
  DT.new.forEach(function(o){if(MV[o.code].length)put(o,MV[o.code],find(o.code),PM+' 月沒有折扣，'+MO+' 月新上')});DT.tchg.concat(DT.pchg).forEach(function(o){if(MV[o.code].length)put(o,MV[o.code],find(o.code));else sm++});GX.forEach(function(x){if(x[1].length)put(x[0],x[1],null,PM+' 月的折扣沒了，回原價')});
  sm+=DT.same.length;[dn,up].forEach(function(L){L.sort(function(a,b){return b.v-a.v})});box($('view-sheet'),[{k:'dn',L:dn},{k:'up',L:up}],'其他 '+sm+' 項跟 '+PM+' 月一樣，沒漲沒降。');var s=$('view-sheet').firstChild;s.classList.add('xcm');s.querySelector('h2').textContent='和 '+PM+' 月比，漲還是降'})();
 var mark=function(){[].forEach.call(T.querySelectorAll('li.galrow:not([data-xc])'),function(l){l.setAttribute('data-xc','1');var a=l.querySelector('a.wlk'),c=a&&(/#c(.+)$/.exec(a.href)||[])[1],k=N[c]?'n':C[c]?'c':'';if(!k)return;l.classList.add('xc-'+k);var d=D.createElement('div');d.className='xch '+k;d.innerHTML=band(k,k==='c'?df(C[c]):'')+(MV[c]&&MV[c].length?'<div class="xmvs">'+mvt(MV[c])+'</div>':'');l.insertBefore(d,l.firstChild)})};
 mark();new MutationObserver(mark).observe(T,{childList:true,subtree:true});return}
/* 酒類 */
var X=DT.diff||{},nw=[],ch=[];
[].forEach.call(T.querySelectorAll('.tile'),function(t){var h=t.querySelector('.tile-h h3'),nm=h?h.textContent.replace(/^\s*\d+\s*/,'').replace(/複製.*$/,'').trim():'';[].forEach.call(t.querySelectorAll('li.galrow'),function(l){var g=l.querySelector('.tag.n')?'n':l.querySelector('.tag.c')?'c':'';if(!g)return;var a=l.querySelector('.line>span:not(.r15th)'),n=(a?a.textContent:'').replace('↗','').trim(),d=X.disc&&X.disc[stripBrand(n)]||{},im=l.querySelector('.gal img');
 l.classList.add('xc-'+g);var b=D.createElement('div');b.className='xch '+g;b.innerHTML=band(g,g==='c'&&d.old?PM+' 月 <s>'+E(d.old)+'</s>':'');l.insertBefore(b,l.firstChild);(g==='n'?nw:ch).push({t:n,s:nm,g:im&&im.getAttribute('src'),go:function(){D.querySelectorAll('#view-sheet .gfl button[data-f=""],#view-sheet button[data-f=""]').forEach(function(x){x.click()});return l}})})});
var dx=(DT.discExpired||[]).reduce(function(a,e){return /任6件/.test(e.act)?a:a.concat(e.items.map(function(i){return {t:i,s:PM+' 月 <s>'+E(e.act)+'</s>'}}))},[]),all0=DT.tiles.reduce(function(a,t){return a+t.items.length},0);
box($('view-sheet'),[{k:'n',L:nw},{k:'c',L:ch},{k:'x',L:dx}],'其他 '+(all0-nw.length-ch.length)+' 項折扣都跟 '+PM+' 月一樣。');
/* 滿額贈：逐條比門檻＋贈品 */
function ex(L){var b='',s='';return L.map(function(l){var t=gTh(l.th);if(t[0]){b=t[0];s=t[1]}else if(t[1])s=t[1];return {th:[b,s].filter(Boolean).join(' ').replace('或送','送'),g:window.gzG?gzG(l.gift):String(l.gift||'').replace(/^GWP[\s-]+/,'')}})}
function cmp(o,n){var A=ex(o),B=ex(n),has=function(L,x){return L.some(function(y){return y.th===x.th&&y.g===x.g})},r=A.filter(function(x){return !has(B,x)}),a=B.filter(function(x){return !has(A,x)}),out=[];
 a.forEach(function(x){var i=r.findIndex(function(y){return y.g===x.g});if(i>=0){out.push('門檻改了：'+E(x.g)+'　<s>'+E(r[i].th)+'</s> → '+E(x.th));r.splice(i,1)}else out.push('多了：'+E(x.th)+(x.th?'　':'')+E(x.g))});r.forEach(function(x){out.push('拿掉：<s>'+E(x.th)+(x.th?'　':'')+E(x.g)+'</s>')});return out}
var GS=[].slice.call($('gifts').querySelectorAll('.tile.gift')),gn=[],gc=[];
DT.gifts.forEach(function(b,i){if(!b.flag||!GS[i])return;var t=GS[i],k=b.flag==='新'?'n':'c',d=X.gift&&X.gift[b.name]||{old:[]},L=k==='n'?[]:cmp(d.old||[],b.lines);if(d.scope)L=L.concat(d.scope.map(E));if(k==='c'&&!L.length)L=['公告標「調整」，門檻和贈品都跟 '+PM+' 月一樣'];
 t.classList.add('xc-'+k);var e=D.createElement('div');e.className='xch '+k;e.innerHTML='<b>'+LB[k]+'</b>'+(L.length?'<ul>'+L.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul>':'');t.insertBefore(e,t.firstChild);
 (k==='n'?gn:gc).push({t:window.gzN?gzN(b.name):b.name,s:k==='n'?ex(b.lines).map(function(x){return E(x.th+'　'+x.g)}).join('<br>'):L.join('<br>'),g:(t.querySelector('.gpi img')||{getAttribute:function(){return ''}}).getAttribute('src'),go:function(){var f=D.querySelector('#gfl button[data-f=""]');if(f)f.click();return t}})});
box($('view-gift'),[{k:'n',L:gn},{k:'c',L:gc},{k:'x',L:(DT.giftExpired||[]).map(function(e){return {t:window.gzN?gzN(e.name):e.name,s:e.lines.length?ex(e.lines).map(function(x){return '<s>'+E((x.th+'　'+x.g).trim())+'</s>'}).join('<br>'):E(e.why||'')}})}]);
})();
})();
