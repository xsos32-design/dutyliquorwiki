/* xwsay.js（r452）：商品卡英文名底下的「聽發音」。資料 say.json（名詞、念法、中文、每張卡的名詞順序），聲音 say/<檔名>.mp3；產生器：site_tools/say/ */
(function(){
 if(window.__xwSay)return;window.__xwSay=1;
 if(!/\/(dutyliquorwiki|chocolatewiki)\/(index\.html)?$/.test(location.pathname))return;
 var B='https://xsos32-design.github.io/dutyliquorwiki/',D=null,wait=null,au=null,run=null;
 var SP='<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 9.5v5h3.6L13 19V5L7.6 9.5z" fill="currentColor"/><path d="M16 8.6a5 5 0 0 1 0 6.8M18.6 6a8.6 8.6 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
 var st=document.createElement('style');st.id='xsaycss';st.textContent=
 '#list .card .meta>.xsay{order:2;margin:2px 0 4px}'+
 '.xsay .xsb{display:flex;flex-wrap:wrap;gap:8px;align-items:center}'+
 '.xsay button{font:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}'+
 '.xsay .xsa{display:inline-flex;align-items:center;gap:7px;min-height:44px;padding:0 16px;border-radius:999px;border:1px solid rgba(201,164,92,.75);background:rgba(201,164,92,.14);color:#E8CD8A;font-size:15px;font-weight:700}'+
 '.xsay .xss{min-height:44px;padding:0 14px;border-radius:999px;border:1px solid rgba(201,164,92,.35);background:none;color:#CDBf9c;font-size:14px}'+
 '.xsay .xse{min-height:44px;padding:0 6px;border:0;background:none;color:#D9BC7A;font-size:14px}.xsay .xse em{display:inline-block;font-style:normal;margin-left:5px;transition:transform .2s}.xsay .xse[aria-expanded=true] em{transform:rotate(90deg)}.xsay .xsc[hidden]{display:none}'+
 '.xsay .xsc{display:flex;flex-wrap:wrap;gap:8px;margin-top:9px}'+
 '.xsay .xst{display:block;text-align:left;min-height:44px;padding:6px 12px;border-radius:10px;border:1px solid rgba(201,164,92,.28);background:rgba(255,255,255,.03);color:inherit;max-width:100%}'+
 '.xsay .xst b{display:block;font-size:14px;line-height:1.35;color:#EFE7D6;font-weight:700}'+
 '.xsay .xst i{display:block;font-style:normal;font-size:13px;line-height:1.35;color:#D9BC7A}'+
 '.xsay .xst u{display:block;text-decoration:none;font-size:12.5px;line-height:1.35;color:#A89F8C}'+
 '.xsay .on{border-color:#E8CD8A!important;background:rgba(201,164,92,.3)!important}'+
 '.xsay .xsh[hidden]{display:none}.xsay .xsh,.xsay .xsm{margin-top:6px;font-size:13px;line-height:1.5;color:#A89F8C}.xsay .xsm:empty{display:none}'+
 '.xsay button:focus-visible{outline:2px solid #E8CD8A;outline-offset:2px}'+
 'html[data-xwmode=light] .xsay .xsa{color:#6E4E14;background:rgba(201,164,92,.2);border-color:#A97E35}html[data-xwmode=light] .xsay .xse{color:#7A5718}html[data-xwmode=light] .xsay .xss{color:#6B5A3A;border-color:rgba(138,100,32,.5)}'+
 'html[data-xwmode=light] .xsay .xst{background:#FFFDF8;border-color:rgba(138,100,32,.35)}html[data-xwmode=light] .xsay .xst b{color:#2B241A}html[data-xwmode=light] .xsay .xst i{color:#7A5718}html[data-xwmode=light] .xsay .xst u,html[data-xwmode=light] .xsay .xsh,html[data-xwmode=light] .xsay .xsm{color:#6F6452}'+
 'html[data-xwmode=light] .xsay .on{background:rgba(201,164,92,.38)!important;border-color:#8A6420!important}';
 (document.head||document.documentElement).appendChild(st);
 function data(cb){if(D)return cb();if(wait)return wait.push(cb);wait=[cb];
  fetch(B+'say.json?v=ac901cae').then(function(r){if(!r.ok)throw 0;return r.json();}).then(function(j){D=j;var w=wait;wait=null;w.forEach(function(f){f();});}).catch(function(){wait=null;});}
 function url(k){return B+'say/'+D.t[k][0]+'.mp3';}
 /* <audio> 被瀏覽器或 App 擋住時，改用 WebAudio 播 */
 var ac=null,src=null,bad=0;
 function bytes(k){return fetch(url(k)).then(function(x){if(!x.ok)throw 0;return x.arrayBuffer();});}
 function wa(r,n){var no=function(){if(run!==r)return;stop();r.box.querySelector('.xsm').textContent='播放失敗，請確認網路後再按一次。';};
  if(!ac)return no();
  bytes(r.ks[n]).then(function(b){return new Promise(function(ok,er){ac.decodeAudioData(b,ok,er);});}).then(function(b){if(run!==r)return;src=ac.createBufferSource();src.buffer=b;src.playbackRate.value=r.slow?.8:1;src.connect(ac.destination);src.onended=function(){if(run===r){run.i++;step();}};src.start();}).catch(no);}
 function stop(){if(src){src.onended=null;try{src.stop();}catch(e){}src=null;}if(run){run.b.forEach(function(x){x.classList.remove('on');});run.main.classList.remove('on');run=null;}if(au)try{au.pause();}catch(e){}}
 function step(){if(!run)return;var r=run;r.b.forEach(function(x){x.classList.remove('on');});
  if(r.i>=r.q.length){stop();return;}
  var n=r.q[r.i];r.b[n].classList.add('on');au.src=url(r.ks[n]);au.preservesPitch=au.webkitPreservesPitch=au.mozPreservesPitch=true;au.defaultPlaybackRate=au.playbackRate=r.slow?.65:1;
  if(bad){wa(r,n);return;}
  var p=au.play();if(p&&p.catch)p.catch(function(e){if(run===r&&e&&e.name!=='AbortError'){bad=1;wa(r,n);}});}
 function play(box,ks,bs,q,main,slow){var same=run&&run.main===main;stop();if(same)return;
  if(!ac)try{ac=new (window.AudioContext||window.webkitAudioContext)();}catch(e){}
  if(ac&&ac.state!=='running')try{ac.resume();}catch(e){}
  if(!au){au=new Audio();au.preload='auto';au.addEventListener('ended',function(){if(run){run.i++;step();}});}
  box.querySelector('.xsm').textContent='';run={box:box,ks:ks,b:bs,q:q,i:0,main:main,slow:slow};main.classList.add('on');step();
  q.slice(1).forEach(function(n){try{fetch(url(ks[n]));}catch(e){}});}
 function mk(card){if(card._xsay)return;card._xsay=1;data(function(){
  var ks=D.p[card.id],en=card.querySelector('.meta>.en');if(!ks||!en||card.querySelector('.xsay'))return;
  var d=document.createElement('div');d.className='xsay';d.setAttribute('role','group');d.setAttribute('aria-label','英文名發音');
  d.innerHTML='<div class="xsb"><button type="button" class="xsa">'+SP+'聽發音</button><button type="button" class="xss">慢速</button><button type="button" class="xse" aria-expanded="false">逐字念法<em>›</em></button></div><div class="xsc" hidden></div><div class="xsh" hidden>點一個字聽一個字；大寫的音節念重一點。</div><div class="xsm" role="status"></div>';
  var c=d.querySelector('.xsc'),bs=ks.map(function(k){var t=D.t[k],b=document.createElement('button');b.type='button';b.className='xst';b.setAttribute('aria-label','念 '+t[1]);
   b.innerHTML='<b></b><i></i><u></u>';b.children[0].textContent=t[1];b.children[1].textContent=t[2];b.children[2].textContent=t[3];if(!t[2])b.children[1].remove();c.appendChild(b);return b;});
  var all=ks.map(function(_,i){return i;}),a=d.querySelector('.xsa'),s=d.querySelector('.xss');
  var x=d.querySelector('.xse');function open(o,k){c.hidden=!o;d.querySelector('.xsh').hidden=!o;x.setAttribute('aria-expanded',o?'true':'false');if(k)try{localStorage.setItem('xw_say_open',o?'1':'0');}catch(e){}}
  try{if(localStorage.getItem('xw_say_open')==='1')open(1);}catch(e){}
  x.addEventListener('click',function(e){e.stopPropagation();open(c.hidden,1);});
  a.addEventListener('click',function(e){e.stopPropagation();open(1);play(d,ks,bs,all,a,0);});
  s.addEventListener('click',function(e){e.stopPropagation();open(1);play(d,ks,bs,all,s,1);});
  bs.forEach(function(b,i){b.addEventListener('click',function(e){e.stopPropagation();play(d,ks,bs,[i],b,0);var k=ks[i];if(D.n&&D.n[k])d.querySelector('.xsm').textContent=D.n[k];});});
  en.parentNode.insertBefore(d,en.nextSibling);});}
 var io=('IntersectionObserver' in window)?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){io.unobserve(e.target);mk(e.target);}});},{rootMargin:'800px 0px'}):null;
 function scan(){[].forEach.call(document.querySelectorAll('#list .card[id]'),function(c){if(c._xsayo)return;c._xsayo=1;if(io)io.observe(c);else mk(c);});}
 window.addEventListener('popstate',stop);window.addEventListener('hashchange',stop);window.addEventListener('pagehide',stop);
 var t=null;function later(){clearTimeout(t);t=setTimeout(scan,80);}
 function go(){scan();try{new MutationObserver(later).observe(document.getElementById('list')||document.body,{childList:true,subtree:true});}catch(e){}}
 if(document.readyState!=='loading')go();else document.addEventListener('DOMContentLoaded',go);
})();
