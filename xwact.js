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
function load(){if(RW)return draw();S.innerHTML='<p class="xrn">讀取中…</p>';fetch(W+'rewards.html').then(function(r){return r.text()}).then(function(h){RW=JSON.parse(/<script id="RW"[^>]*>([\s\S]*?)<\/script>/.exec(h)[1]);draw()})['catch'](function(){S.innerHTML='<p class="xrn">讀不到獎勵資料，<a href="'+W+'rewards.html">改開銷售獎勵圖牆</a></p>'})}
function deal(x){var m,o=[],d=(x.d||[]).join('／');if(!x.p)return '';if(m=/單瓶 (\d+) 折/.exec(d))o.push(['',x.p*pct(m[1])]);var re=/(\d) 件 (\d+) 折/g;while(m=re.exec(d))o.push([m[1]+(x.s==='c'?' 件 ':' 瓶 '),x.p*pct(m[2])]);return o.map(function(a){return '<span>'+a[0]+nt(a[1])+'</span>'}).join('')}
function draw(){var M=RW.m,I=RW.it.filter(function(x){return x.s==='w'}),C=st.m==='1'?RW.c2:RW.it.filter(function(x){return x.s==='c'}),L=st.s==='w'?I:C,k=st.q.trim().toLowerCase(),jw=st.s==='w'&&NOW>=new Date(2027,1,1);
 L=L.filter(function(x){return !k||(x.n+' '+x.t+' '+x.b+' '+x.code).toLowerCase().indexOf(k)>=0}).slice().sort(st.o==='v'?function(a,b){return b.v-a.v}:st.o==='p'?function(a,b){return b.p-a.p}:function(a,b){return a.b.localeCompare(b.b)||b.v-a.v});
 if(!S.querySelector('.xrh')){S.innerHTML='<div class="xrh"><div class="xrc" role="group" aria-label="類別"><button type="button" data-s="w">酒類</button><button type="button" data-s="c">巧克力</button></div><div class="xrc xrm" role="group" aria-label="月份"><button type="button" data-m="12">12 月</button><button type="button" data-m="1">1 月</button></div><div class="xrs"><input type="search" placeholder="搜尋品名、品號" aria-label="搜尋獎勵品項"><select aria-label="排序"><option value="v">獎勵高的在前</option><option value="p">價格高的在前</option><option value="b">依品牌</option></select></div><p class="xrn"></p></div><div class="xrl"></div>';
  S.querySelector('.xrh').addEventListener('click',function(e){var x=e.target.closest('button');if(!x)return;if(x.dataset.s)st.s=x.dataset.s;if(x.dataset.m)st.m=x.dataset.m;draw()});S.querySelector('input').addEventListener('input',function(){st.q=this.value;draw()});S.querySelector('select').addEventListener('change',function(){st.o=this.value;draw()})}
 [].forEach.call(S.querySelectorAll('.xrc button'),function(x){x.setAttribute('aria-pressed',x.dataset.s?x.dataset.s===st.s:x.dataset.m===st.m)});S.querySelector('.xrm').hidden=st.s==='w';
 S.querySelector('.xrn').textContent=L.length+' 項　期間 '+(st.s==='w'?(J1&&M.wp2||M.wp):(st.m==='1'?M.cp2:M.cp))+(jw?'　2 月酒類折扣還沒公告':'');
 S.querySelector('.xrl').innerHTML=L.map(function(x){var g=!x.g?'':/^https?:/.test(x.g)?x.g:(x.s==='c'?'/chocolatewiki/':W)+x.g,nw=J1&&x.s==='w'?x.new1:x.new,d=jw?'':deal(x);
  return '<a class="xrr" href="'+(x.i?(x.s==='c'?'/chocolatewiki/':W)+'#'+encodeURIComponent(x.i):W+'rewards.html')+'"><span class="xri">'+(g?'<img loading="lazy" alt="" src="'+E(g)+'">':'')+'</span><span class="xrt">'+(nw?'<em>新增</em>':'')+'<b>'+E(x.n)+'</b><i>'+E(x.b)+(x.code?'　'+E(x.code):'')+'</i><strong>'+E(x.r)+'</strong></span><span class="xrp">'+(x.p?'<b>'+nt(x.p)+'</b>':'<i>看現場標價</i>')+d+'</span></a>'}).join('')||'<p class="xrn">找不到符合的品項。</p>'}
function hash(){if(location.hash==='#rewards')b.click()}addEventListener('hashchange',hash);hash();
})();
