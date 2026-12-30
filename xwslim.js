/* xwslim.js（r349 網站整理第三步「商品卡變短」）：第一屏＝海報上半部＋品名重點＋一句話＋話術；
   一眼記住、規格與風味輪、小知識、銷售包收成一行標題（點了展開）；近期話題只先顯示「點名本款」；
   跳轉列「喝起來／背景故事」、「全部規格」、卡內找字命中時自動展開。產生器：site_tools/cardslim/build.py */
(function(){
 if(window.__xwSlim)return;window.__xwSlim=1;
 if(!/\/(dutyliquorwiki|chocolatewiki)\/(index\.html)?$/.test(location.pathname))return;
 var st=document.createElement('style');st.id='xslcss';st.textContent=
 '.xsl:not(.xslo)>*:not(.xslh){display:none!important}'+
 '.xsl:not(.xslo){padding-top:0!important;padding-bottom:0!important}'+
 '.xslh{display:flex;align-items:center;gap:10px;width:100%;min-height:50px;padding:12px 4px;background:none;border:0;color:inherit;font:inherit;text-align:left;cursor:pointer;-webkit-tap-highlight-color:transparent}'+
 '.xslh b{font-size:15.5px;color:#E8CD8A;flex:none}.xslh span{flex:1;min-width:0;font-size:13px;color:#A89F8C;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'+
 '.xslh em{font-style:normal;color:#C9A45C;font-size:18px;transition:transform .2s}.xslo>.xslh em,.xslbz.xslo>.xslmore em{transform:rotate(90deg)}'+
 '.xslbz:not(.xslo)>.bzit:not(.xslhit){display:none!important}'+
 '.xslcard .shot.xslp{position:relative}.xslcard .shot.xslp:after{content:"點圖看完整海報";position:absolute;left:50%;top:calc(56vh - 40px);transform:translateX(-50%);padding:5px 12px;border-radius:999px;background:rgba(14,12,10,.78);border:1px solid rgba(201,164,92,.6);color:#E8CD8A;font-size:12.5px;pointer-events:none;white-space:nowrap}'+
 'html[data-xwmode=light] .xslh b{color:#8A6420}html[data-xwmode=light] .xslh span{color:#7A6E5A}';
 (document.head||document.documentElement).appendChild(st);
 function T(s,q){var e=s&&s.querySelector(q);return e?e.textContent.replace(/\s+/g,' ').trim():'';}
 function hdr(sec,title,sum,cls){var h=document.createElement('button');h.type='button';h.className='xslh'+(cls?' '+cls:'');
  h.innerHTML='<b></b><span></span><em>›</em>';h.querySelector('b').textContent=title;h.querySelector('span').textContent=sum||'';
  h.addEventListener('click',function(){sec.classList.toggle('xslo');});return h;}
 function fold(sec,title,sum){if(!sec)return;var h=sec.querySelector(':scope>.xslh');
  if(!h){h=hdr(sec,title,sum);sec.insertBefore(h,sec.firstChild);}else if(sum&&h.querySelector('span').textContent!==sum)h.querySelector('span').textContent=sum;
  sec.classList.add('xsl');}
 function setI(im,a){a.forEach(function(x){if(im.style.getPropertyValue(x[0])!==x[1])im.style.setProperty(x[0],x[1],'important');});}
 /* r470 手機商品照縮小，價格才進得了第一個畫面 */var HH=innerWidth<=900?'30vh':'56vh';
 function slim(card){
  if(!card.classList.contains('xslcard'))card.classList.add('xslcard');
  var shs=card.querySelector('.shots');
  if(shs){[].forEach.call(shs.querySelectorAll(':scope>.shot'),function(sh){var im=sh.querySelector('img');if(!im)return;
    if(sh.classList.contains('r61kv')){sh.classList.add('xslp');setI(im,[['width','100%'],['height','56vh'],['max-height','56vh'],['object-fit','cover'],['object-position','top']]);}
    else setI(im,[['height',HH],['max-height',HH],['object-fit','contain']]);});
   setI(shs,[['height','auto'],['max-height','calc('+(shs.querySelector(':scope>.r61kv')?'56vh':HH)+' + 90px)']]);}
  var mm=card.querySelector('.mmsec');if(mm)fold(mm,'一眼記住',T(mm,'.mmmn').replace(/^記憶口訣\s*/,''));
  var sp=card.querySelector('.xtspec');if(sp)fold(sp,'規格與風味輪','容量・度數・產區・木桶・風味輪');
  var tv=card.querySelector('.triv');if(tv)fold(tv,'小知識',tv.querySelectorAll('li').length+' 則・跟客人聊這個');
  var bz=card.querySelector('.bzsec');
  if(bz){var its=bz.querySelectorAll(':scope>.bzit'),hit=0;
   [].forEach.call(its,function(i){var h=!!i.querySelector('.bzhit');if(h){hit++;i.classList.add('xslhit');}});
   if(hit&&hit<its.length){bz.classList.add('xslbz');if(!bz.querySelector(':scope>.xslmore')){var m=hdr(bz,'看全部話題',T(bz,'.bzn'),'xslmore');bz.appendChild(m);}}
   else if(!hit)fold(bz,'近期話題',T(bz,'.bzn'));}
 }
 function openIn(card,sel){[].forEach.call(card.querySelectorAll(sel),function(s){s.classList.add('xslo');});}
 document.addEventListener('click',function(e){var t=e.target;if(!t.closest)return;var card=t.closest('.card');if(!card)return;
  if(t.closest('.xtsumgo'))openIn(card,'.xtspec.xsl');
  var b=t.closest('.xwtabs button');if(b){var x=b.textContent;if(/喝起來|吃起來|口味|風味/.test(x))openIn(card,'.xsl[data-xt="taste"]');if(/背景/.test(x))openIn(card,'.xsl[data-xt="story"]');}
 },true);
 var q=0,dirty=[];
 function run(){q=0;var cs=dirty.length?dirty:document.querySelectorAll('#list .card');dirty=[];
  for(var i=0;i<cs.length;i++){var c=cs[i];if(!c.isConnected||!c.querySelector('.body'))continue;try{slim(c);}catch(e){}}
  [].forEach.call(document.querySelectorAll('.xsl:not(.xslo) mark.hl,.xslbz:not(.xslo) mark.hl'),function(mk){var s=mk.closest('.xsl,.xslbz');if(s)s.classList.add('xslo');});}
 function kick(c){if(c&&dirty.indexOf(c)<0)dirty.push(c);if(!q){q=1;setTimeout(run,180);}}
 function start(){var L=document.getElementById('list');if(!L){setTimeout(start,500);return;}
  new MutationObserver(function(ms){for(var i=0;i<ms.length;i++){var n=ms[i].target;var c=n.closest?n.closest('.card'):null;
    if(c)kick(c);else if(n===L){kick(null);dirty=[];}
    if(ms[i].addedNodes)for(var j=0;j<ms[i].addedNodes.length;j++){var a=ms[i].addedNodes[j];if(a.nodeType===1&&a.tagName==='MARK'){if(!q){q=1;setTimeout(run,180);}}}}})
   .observe(L,{childList:true,subtree:true});
  kick(null);dirty=[];setTimeout(run,800);setTimeout(run,3000);}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
