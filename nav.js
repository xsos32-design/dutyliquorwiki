/* ===========================================================
   小韋 · 免稅賣場工具組 共用連結列
   六站共用：改這一支，所有網頁同時更新
   https://xsos32-design.github.io/dutyliquorwiki/nav.js
   =========================================================== */
(function(){
 if(window.__xwNavLoaded) return; window.__xwNavLoaded=true;
 /*xwerr*/try{if(!window.__xwErr){window.__xwErr=1;(function(){var K='xw_errlog';function add(m){try{var a=JSON.parse(localStorage.getItem(K)||'[]');a.push({t:Date.now(),p:location.pathname.replace(/^\/[^\/]*?$/,'')||'/',m:String(m).slice(0,300)});if(a.length>20)a=a.slice(-20);localStorage.setItem(K,JSON.stringify(a));}catch(e){}}window.__xwErrAdd=add;window.addEventListener('error',function(e){var t=e.target;if(t&&t!==window&&t.tagName){if(/^(SCRIPT|LINK)$/.test(t.tagName))add('\u8f09\u5165\u5931\u6557 '+t.tagName+' '+String(t.src||t.href).split('?')[0].split('/').slice(-2).join('/'));return;}add((e.message||'\u932f\u8aa4')+' @'+String(e.filename||'').split('?')[0].split('/').pop()+':'+(e.lineno||0)+':'+(e.colno||0));},true);window.addEventListener('unhandledrejection',function(e){var r=e.reason;add('promise '+(r&&(r.message||r.name)||r));});})();}}catch(e){}
 /*xwperf*/(function(){try{var st=document.createElement('style');st.id='xwperf';st.textContent='@media (hover:none),(pointer:coarse){*,*::before,*::after{-webkit-backdrop-filter:none!important;backdrop-filter:none!important}}'+'#xwveil:not(.on){visibility:hidden!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}#xwveil:not(.on) *{animation:none!important}';(document.head||document.documentElement).appendChild(st);}catch(e){}})();
 /*xwtheme*/(function(){try{var s=document.createElement('script');s.src='https://xsos32-design.github.io/dutyliquorwiki/xwtheme.js?v=5cfc37b9';(document.head||document.documentElement).appendChild(s);}catch(e){}})();
 /*xwwhy*/(function(){try{var s=document.createElement('script');s.src='https://xsos32-design.github.io/dutyliquorwiki/xwwhy.js?v=fbdf30fd';(document.head||document.documentElement).appendChild(s);}catch(e){}})();
/*xwvid*/(function(){try{if(!/\/(dutyliquorwiki|chocolatewiki)\/(index\.html)?$/.test(location.pathname))return;var s=document.createElement('script');s.src='https://xsos32-design.github.io/dutyliquorwiki/xwvid.js?v=fb1e0e42';(document.head||document.documentElement).appendChild(s);}catch(e){}})();
/*xwslim*/(function(){try{if(!/\/(dutyliquorwiki|chocolatewiki)\/(index\.html)?$/.test(location.pathname))return;var s=document.createElement('script');s.src='https://xsos32-design.github.io/dutyliquorwiki/xwslim.js?v=4b3c471a';(document.head||document.documentElement).appendChild(s);}catch(e){}})();
/*xwtabs*/(function(){try{if(!/\/(dutyliquorwiki|chocolatewiki)\/(index\.html)?$/.test(location.pathname))return;var s=document.createElement('script');s.src='https://xsos32-design.github.io/dutyliquorwiki/xwtabs.js?v=430c1ec5';(document.head||document.documentElement).appendChild(s);}catch(e){}})();
/*xwbace*/(function(){try{if(!/\/(dutyliquorwiki|chocolatewiki)\/(index\.html)?$/.test(location.pathname))return;var s=document.createElement('script');s.src='https://xsos32-design.github.io/dutyliquorwiki/xwbace.js?v=1a0ae4c9';(document.head||document.documentElement).appendChild(s);}catch(e){}})();
/*xwwine*/(function(){try{if(!/\/dutyliquorwiki\/(index\.html)?$/.test(location.pathname))return;var s=document.createElement('script');s.src='https://xsos32-design.github.io/dutyliquorwiki/xwwine.js?v=a6193e3f';(document.head||document.documentElement).appendChild(s);}catch(e){}})();
 /*xwsay*/(function(){try{if(!/\/(dutyliquorwiki|chocolatewiki)\/(index\.html)?$/.test(location.pathname))return;var s=document.createElement('script');s.src='https://xsos32-design.github.io/dutyliquorwiki/xwsay.js?v=b68ddd8e';(document.head||document.documentElement).appendChild(s);}catch(e){}})();
 /*xwlook*/(function(){try{var s=document.createElement('script');s.src='https://xsos32-design.github.io/dutyliquorwiki/xwlook.js?v=3b7546e3';(document.head||document.documentElement).appendChild(s);}catch(e){}})();
 /*xwmemo*/(function(){try{var s=document.createElement('script');s.src='https://xsos32-design.github.io/dutyliquorwiki/xwmemo.js?v=e3e84090';(document.head||document.documentElement).appendChild(s);}catch(e){}})();
 /*xwbuzz*/(function(){try{if(!/\/(dutyliquorwiki|chocolatewiki)\/(index\.html)?$/.test(location.pathname))return;window.__xwBuzzV='41e71a73';var s=document.createElement('script');s.src='https://xsos32-design.github.io/dutyliquorwiki/xwbuzz.js?v=49427ea7';(document.head||document.documentElement).appendChild(s);}catch(e){}})();
 /*xwdock*/(function(){try{var s=document.createElement('script');s.src='https://xsos32-design.github.io/dutyliquorwiki/xwdock.js?v=c97d44d3';(document.head||document.documentElement).appendChild(s);}catch(e){}})();
 /*xwback*/(function(){try{var s=document.createElement('script');s.src='https://xsos32-design.github.io/dutyliquorwiki/xwback.js?v=1c979fdc';(document.head||document.documentElement).appendChild(s);}catch(e){}})();

 var N_W=864, N_C=330;   /* 商品數：build_search.py 每次重建搜尋資料時自動改寫 */
 var GROUPS=[
  {g:'總入口', items:[
   {k:'tonight', t:'今晚', s:'站位・屆期條碼・業績・活動・全部工具', ico:'log', u:'https://xsos32-design.github.io/tonight/'}
  ]},
  {g:'查商品', items:[
   {k:'wiki',  t:'酒類速讀檔案', s:N_W+' 支・話術／規格／圖片', ico:'wiki', u:'https://xsos32-design.github.io/dutyliquorwiki/'},
   {k:'choc',  t:'巧克力速讀檔案', s:N_C+' 項・10 大類・話術／商訓', ico:'choc', u:'https://xsos32-design.github.io/chocolatewiki/'},
   {k:'shelf', t:'我的架上', s:'本月目標・獎勵・抽考', ico:'shelf', two:[['酒','shelf','https://xsos32-design.github.io/dutyliquorwiki/#shelf'],['巧克力','cshelf','https://xsos32-design.github.io/chocolatewiki/#shelf']]},
   {k:'pick', t:'推薦挑選', s:'酒＝預算・口味・場合；巧克力＝送給誰', ico:'gift', two:[['酒','pick','https://xsos32-design.github.io/dutyliquorwiki/pick.html'],['巧克力','cpick','https://xsos32-design.github.io/chocolatewiki/pick.html']]}
  ]},
  {g:'本月活動', items:[
   {k:'cal',   t:'活動月曆', s:'酒＋巧克力・幾號到幾號', ico:'cal', u:'https://xsos32-design.github.io/promotion/calendar.html'},
   {k:'promo', t:'活動比較卡', s:'檔期異動・上下月比較', ico:'promo', two:[['酒','promo','https://xsos32-design.github.io/promotion/'],['巧克力','cpromo','https://xsos32-design.github.io/chocolatepromo/']]},
   {k:'card',  t:'折扣小卡', s:'現場快查・折扣一覽', ico:'card', two:[['酒','card','https://xsos32-design.github.io/promotion/card.html'],['巧克力','ccard','https://xsos32-design.github.io/chocolatepromo/card.html']]},
   {k:'owner', t:'負責人折扣圖', s:'巧克力・管貨分配表＋本月折扣', ico:'layers', u:'https://xsos32-design.github.io/promotion/owner.html'},
   {k:'rwall', t:'銷售獎勵圖牆', s:'酒＋巧克力・獎金／贈酒／Push Money', ico:'shelf', u:'https://xsos32-design.github.io/'+(/\/choco/.test(location.pathname)?'chocolatepromo':'promotion')+'/#rewards'},
   {k:'buzz',  t:'近期話題商品', s:'代言・聯名・得獎・國內外兩年內', ico:'buzz', u:'https://xsos32-design.github.io/dutyliquorwiki/buzz.html'}
  ]},
  {g:'學習', items:[
   {k:'lsn', t:'從第 1 課開始', s:'第一次用看這個，照順序、每課幾分鐘', big:1, ico:'book', two:[['酒','lsn','https://xsos32-design.github.io/dutyliquorwiki/#learn'],['巧克力','lsnc','https://xsos32-design.github.io/chocolatewiki/#learn']]},
   {k:'kbw', t:'全部講義', s:'商訓知識庫・產區、製程、品牌講義', ico:'book', two:[['酒','kbw','https://xsos32-design.github.io/dutyliquorwiki/#kb'],['巧克力','kbc','https://xsos32-design.github.io/chocolatewiki/#kb']]},
   {k:'video', t:'影片教室', s:'用看的學・酒廠故事、一分鐘短片', ico:'memo', u:'https://xsos32-design.github.io/dutyliquorwiki/video.html'},
   {k:'memo', t:'看圖記憶練習', s:'背品名用・看圖猜商品、記憶口訣', ico:'memo', u:'https://xsos32-design.github.io/dutyliquorwiki/memo.html'}
  ]},
  {g:'查百科', items:[
   {k:'ask', t:'不知道查哪個？', s:'照客人問的問題找，直接帶你去', big:1, ico:'book', two:[['酒','ask','https://xsos32-design.github.io/dutyliquorwiki/#learn-find'],['巧克力','askc','https://xsos32-design.github.io/chocolatewiki/#learn-find']]},
   {k:'types', t:'酒類圖鑑', s:'這是什麼酒、怎麼做的・16 種', ico:'book', u:'https://xsos32-design.github.io/dutyliquorwiki/types.html'},
   {k:'cmp', t:'比較百科', s:'這兩支差在哪、怎麼選', ico:'book', u:'https://xsos32-design.github.io/dutyliquorwiki/compare.html'},
   {k:'brands', t:'品牌故事', s:'這個牌子哪一國、有什麼故事・155 個', ico:'brand', u:'https://xsos32-design.github.io/dutyliquorwiki/brands.html'},
   {k:'regions', t:'產區與桶型', s:'產在哪裡、用什麼木桶', ico:'map', u:'https://xsos32-design.github.io/dutyliquorwiki/regions.html'},
   {k:'wkit', also:['wines'], t:'葡萄酒專區', s:'紅酒白酒怎麼介紹、配什麼菜', ico:'book', u:'https://xsos32-design.github.io/dutyliquorwiki/winekit.html'},
   {k:'why', t:'為什麼百科', s:'為什麼有煙燻味、為什麼貴・50 題', ico:'book', u:'https://xsos32-design.github.io/dutyliquorwiki/why.html', two:[['酒','why','https://xsos32-design.github.io/dutyliquorwiki/why.html?s=w'],['巧克力','cwhy','https://xsos32-design.github.io/dutyliquorwiki/why.html?s=c']]}
  ]},
  {g:'網站資訊', small:1, items:[
   {k:'log', t:'更新日誌', u:'https://xsos32-design.github.io/dutyliquorwiki/changelog.html'},
   {k:'chk', t:'網站檢查（打不開時用）', u:'https://xsos32-design.github.io/dutyliquorwiki/check.html'}
  ]}
 ];
 var OWNER='小韋';

 function here(){
  var p=location.pathname.toLowerCase();
  if(/changelog\.html$/.test(p)) return 'log';
  if(/check\.html$/.test(p)) return 'chk';
  if(/rewards\.html$/.test(p)) return 'rwall';
  if(/buzz\.html$/.test(p)) return 'buzz';
  if(/owner\.html$/.test(p)) return 'owner';
  if(/memo\.html$/.test(p)) return 'memo';
  if(/video\.html$/.test(p)) return 'video';
  if(/why\.html$/.test(p)) return 'why';
  if(/winekit\.html$/.test(p)) return 'wkit';
  if(/types\.html$/.test(p)) return 'types';
  if(/wines\.html$/.test(p)) return 'wines';
  if(/chocolatepromo/.test(p)) return /card(_\w+)?\.html$/.test(p)?'ccard':'cpromo';
  if(/chocolatewiki/.test(p))  return 'choc';
  if(/dutyliquorwiki/.test(p)) return 'wiki';
  if(/calendar\.html$/.test(p)) return 'cal';
  if(/card(_\w+)?\.html$/.test(p)) return 'card';
  if(/promotion/.test(p))      return 'promo';
  return '';
 }
 /* 商訓知識庫：#kb 直接打開知識庫 */
 function xwOpenKB(){var d=document.getElementById('dkb');if(!d)return false;if(!document.body.classList.contains('kbon'))d.click();window.scrollTo({top:0,behavior:'smooth'});return true;}
 function xwKBHash(){if(location.hash==='#kb'){var t=0;(function tryo(){if(xwOpenKB()||++t>20)return;setTimeout(tryo,250);})();}}
 window.addEventListener('hashchange',xwKBHash); if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(xwKBHash,300);});else setTimeout(xwKBHash,300);
 var CUR=here(), CHOC=(CUR==='choc'||CUR==='cpromo'||CUR==='ccard');
 /* r215：同一頁裡切到「我的架上」或「商訓知識庫」時，選單標示與上方名稱跟著換 */
 function view(){ var b=document.body; if(!b) return CUR;
  if(CUR==='wiki'||CUR==='choc'){ var c=CUR==='choc';
   if(b.classList.contains('shon')) return c?'cshelf':'shelf';
   if(b.classList.contains('kbon')) return c?'kbc':'kbw'; }
  if(CUR==='cal'&&/^#r124/.test(location.hash)) return 'owner';
  return CUR; }

 /* 2026/10 起酒、巧克力同一套深藍金 */
 var T = {bar:'rgba(17,15,12,.94)',  line:'rgba(201,164,92,.42)',  edge:'rgba(201,164,92,.32)',
     hov:'rgba(201,164,92,.75)',  on1:'rgba(201,164,92,.30)',  on2:'rgba(201,164,92,.13)',
     onb:'rgba(201,164,92,.95)',  ink:'#D8CDB4', ink2:'#FBF1DC', dim:'#ADA69A',
     foot:'#171411', footink:'#CAC6BE', gold:'#E8CD8A'};

 var css=''
 +'#xwbar{position:fixed;left:0;right:0;top:0;z-index:2147483000;display:flex;align-items:center;gap:8px;'
 +'padding:6px 10px;background:'+T.bar+';border-bottom:1px solid '+T.line+';'
 +'backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);'
 +'font-family:"Noto Sans TC",-apple-system,"PingFang TC",sans-serif;overflow-x:auto;scrollbar-width:none}'
 +'#xwbar::-webkit-scrollbar{display:none}'
 +'#xwbar .xwg{display:inline-flex;align-items:center;gap:7px;white-space:nowrap}'
 +'#xwbar .xwgl{font-size:10px;letter-spacing:2px;color:'+T.dim+';padding:0 1px}'
 +'#xwbar .xwsep{flex:0 0 1px;align-self:stretch;margin:3px 3px;background:'+T.edge+'}'
 +'#xwbar .xwa{display:inline-flex;align-items:center;gap:6px;white-space:nowrap;text-decoration:none;'
 +'font-size:12.5px;line-height:1.2;padding:7px 12px;border-radius:999px;border:1px solid '+T.edge+';'
 +'color:'+T.ink+';background:rgba(255,255,255,.03);transition:all .13s}'
 +'#xwbar .xwa:hover{border-color:'+T.hov+';color:'+T.gold+'}'
 +'#xwbar .xwa:focus-visible{outline:2px solid '+T.gold+';outline-offset:2px}'
 +'#xwbar .xwa.on{background:linear-gradient(180deg,'+T.on1+','+T.on2+');'
 +'border-color:'+T.onb+';color:'+T.ink2+';font-weight:600}'
 +'#xwbar .xwa small{font-size:10px;opacity:.62;font-weight:400}'
 +'#xwbar .xwa.xcal{border-color:'+T.onb+';color:'+T.ink2+';font-weight:600}'
 +'#xwbar .xwown{margin-left:auto;white-space:nowrap;font-size:11px;letter-spacing:.5px;color:'+T.dim+';padding-right:4px}'
 +'#xwbar .xwown b{color:'+T.gold+';font-weight:600}'
 +'#xwbar .xwown i{font-style:normal;color:#FFB4B4}'
 +'body{padding-top:var(--xwh,46px)!important}'
 +'#xwfoot{margin:26px 0 0;padding:16px 14px calc(18px + env(safe-area-inset-bottom));'
 +'border-top:1px solid '+T.line+';text-align:center;'
 +'font-family:"Noto Sans TC",-apple-system,"PingFang TC",sans-serif;'
 +'font-size:11.5px;line-height:1.9;color:'+T.footink+';background:'+T.foot+'}'
 +'#xwfoot b{color:'+T.gold+'}'
 +'#xwfoot .xwwarn{display:inline-block;margin-top:6px;padding:7px 14px;border-radius:8px;'
 +'border:1px solid rgba(233,90,90,.5);background:rgba(233,90,90,.09);color:#FFC2C2;font-size:11.5px;line-height:1.8}'
 +'@media(max-width:700px){#xwbar{gap:6px;padding:6px 8px}#xwbar .xwa{font-size:12px;padding:7px 10px}'
 +'#xwbar .xwa small{display:none}#xwbar .xwgl{display:none}#xwbar .xwown{font-size:10px}}'

 +'#xwbar .xwi{width:15px;height:15px;flex:0 0 auto}'
 +'#xwbar .xwsb{flex:0 0 auto;display:inline-flex;align-items:center;gap:6px;height:32px;padding:0 13px;border-radius:999px;border:1px solid '+T.onb+';background:linear-gradient(180deg,'+T.on1+','+T.on2+');color:'+T.ink2+';font:600 12.5px "Noto Sans TC",-apple-system,"PingFang TC",sans-serif;cursor:pointer}'
 +'#xws{position:fixed;inset:0;z-index:2147483500;background:#0B0A07;display:none;overflow:auto;-webkit-overflow-scrolling:touch;padding:max(12px,env(safe-area-inset-top)) 12px 24px;font-family:"Noto Sans TC",-apple-system,"PingFang TC",sans-serif}'
 +'#xws.on{display:block}#xws .xwbx{max-width:680px;margin:0 auto}'
 +'#xws .xwrow{display:flex;gap:8px}'
 +'#xws input{flex:1;min-width:0;box-sizing:border-box;height:48px;border-radius:12px;border:1px solid #C9A45C;background:#1F1B16;color:#F3E9D2;font-size:16px;padding:0 14px;outline:none;font-family:inherit}'
 +'#xws .xwx{flex:0 0 48px;height:48px;border-radius:12px;border:1px solid #504A40;background:#1F1B16;color:#CAC6BE;font:600 14px inherit;cursor:pointer}'
 +'#xws .xwseg{display:flex;gap:6px;margin:10px 0 2px;background:none;border:0;padding:0}'
 +'#xws .xwseg button{height:32px;padding:0 13px;border-radius:999px;border:1px solid #504A40;background:transparent;color:#CAC6BE;font:500 13px inherit;cursor:pointer}'
 +'#xws .xwseg button.on{border-color:#C9A45C;background:rgba(201,164,92,.18);color:#F3E9D2}'
 +'#xws .xwhint{color:#ADA69A;font-size:12.5px;margin:8px 2px 10px;line-height:1.6}'
 +'#xws .xwr{display:grid;grid-template-columns:56px 1fr;gap:12px;align-items:center;padding:10px;border-radius:12px;background:#1F1B16;border:1px solid #39342D;margin-bottom:8px;text-decoration:none;color:#EDE6D6}'
 +'#xws .xwr:focus-visible{outline:2px solid #E8CD8A}'
 +'#xws .xwph{width:56px;height:56px;border-radius:8px;background:#fff center/contain no-repeat}'
 +'#xws .xwph.no{background:#28231C}'
 +'#xws .xwr b{color:#F3E9D2;display:block;font-size:14.5px;line-height:1.4;font-weight:700}'
 +'#xws .xwr span{display:block;font-size:12.5px;line-height:1.5;color:#ADA69A}'
 +'#xws .xwtg{display:inline-block;font-size:11px;font-weight:700;padding:2px 7px;border-radius:999px;margin-right:6px;vertical-align:1px;font-style:normal}'
 +'#xws .xwtg.w{background:rgba(201,164,92,.2);color:#E8CD8A;border:1px solid rgba(201,164,92,.5)}'
 +'#xws .xwtg.c{background:rgba(233,180,138,.14);color:#E9B48A;border:1px solid rgba(233,180,138,.45)}'
 +'#xws .xwpm{color:#7FD1B5!important;font-weight:700}'+'/*r261rowc*/#xwmenu .xwm2{cursor:pointer;-webkit-tap-highlight-color:transparent}#xwmenu .xwm2:hover,#xwmenu .xwm2:active{background:rgba(201,164,92,.16)}#xwmenu .xwm2:active b{color:#F2D89A}'+'/*r486*/#xwmenu .xwmi.xwt.xwtb{grid-column:1/-1;display:grid;grid-template-columns:26px minmax(0,1fr);gap:0 12px;justify-content:start;text-align:left;padding:10px 14px;background:#E8CD8A;border-color:#E8CD8A;color:#17120B}#xwmenu .xwmi.xwt.xwtb .xwi{grid-row:1/span 2;align-self:center;width:24px;height:24px;color:#17120B}#xwmenu .xwmi.xwt.xwtb b{font-size:15.5px;font-weight:800;color:#17120B}#xwmenu .xwmi.xwt.xwtb small{font-size:12.5px;opacity:1;color:#3B2F18}'+'/*r391only*/#xwmenu .xwonly{display:block;font-style:normal;font-size:11px;letter-spacing:.5px;color:#C9A45C;opacity:.85;margin-top:2px;font-weight:400}'+'/*r367c*/#xwmenu.x367{width:min(360px,calc(100vw - 16px));min-width:0;padding:8px 8px 6px}#xwmenu .xwsw{display:flex;gap:4px;padding:3px;margin:0 0 4px;border-radius:999px;background:rgba(255,255,255,.05);border:1px solid rgba(201,164,92,.3)}#xwmenu .xwsw button{flex:1;padding:7px 0;border:0;border-radius:999px;background:none;color:#C9BFA8;font:inherit;font-size:13.5px;font-weight:700;cursor:pointer}#xwmenu .xwsw button.on{background:#C9A45C;color:#17120B}#xwmenu.x367 .xwmg{padding:10px 4px 5px}#xwmenu .xwgr{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}#xwmenu .xwmi.xwt{flex-direction:column;justify-content:center;gap:5px;min-height:62px;padding:9px 4px 8px;text-align:center;background:rgba(255,255,255,.035);border:1px solid rgba(255,255,255,.06)}#xwmenu .xwmi.xwt .xwi{width:20px;height:20px;flex:none;color:#C9A45C}#xwmenu .xwmi.xwt b{font-size:12.5px;font-weight:600;line-height:1.25}#xwmenu .xwmi.xwt.on{background:rgba(201,164,92,.22);border-color:rgba(201,164,92,.6);color:#F2D89A}#xwmenu.x367 .xwmft{margin-top:10px}'+'/*r348m*/#xwmenu .xwmft{display:flex;gap:18px;justify-content:center;flex-wrap:wrap;padding:10px 8px 4px;margin-top:8px;border-top:1px solid rgba(201,164,92,.22)}#xwmenu .xwmft a.xwmi{display:inline;padding:4px 2px;font-size:12px;color:#A89F8C;text-decoration:underline;background:none}#xwmenu .xwmft a.xwmi.on{color:#E8CD8A}'+'/*r259m*/#xwmenu .xwm2{display:flex;gap:10px;align-items:center;padding:7px 8px 7px 10px;border-radius:10px;color:#EDE6D6}#xwmenu .xwm2.on{background:rgba(201,164,92,.10)}#xwmenu .xwm2>span:not(.xwm2b){flex:1;min-width:0}#xwmenu .xwm2 b{display:block;font-size:13.5px;font-weight:600}#xwmenu .xwm2 small{display:block;font-size:11px;opacity:.65;margin-top:1px}#xwmenu .xwm2b{display:flex;gap:6px;flex:none}#xwmenu .xwmi.xwmi2{display:inline-flex;padding:7px 11px;border:1px solid rgba(201,164,92,.45);border-radius:999px;font-size:13px;font-weight:700;color:#E8CD8A;white-space:nowrap}#xwmenu .xwmi.xwmi2.on{background:#C9A45C;color:#17120B;border-color:#C9A45C}'+'#xws .xwr .xwone{color:#D9CBAE;font-size:12.5px;line-height:1.45;margin-top:2px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}'
 +'#xws .xwmd{color:#CFC4AE!important}'
 +'#xws .xwseg{flex-wrap:wrap}#xws .xwseg em{font-style:normal;opacity:.7;font-size:11.5px;margin-left:2px}'
 +'#xws .xwtg.a{background:rgba(127,209,181,.14);color:#7FD1B5;border:1px solid rgba(127,209,181,.45)}'
 +'#xws .xwtg.b,#xws .xwtg.r{background:rgba(160,180,230,.13);color:#B8C7EE;border:1px solid rgba(160,180,230,.42)}'
 +'#xws .xwtg.g{background:rgba(255,255,255,.08);color:#EDE6D6;border:1px solid rgba(255,255,255,.28)}'
 +'#xws .xwph.no{display:flex;align-items:center;justify-content:center;color:#C9A45C}#xws .xwph.no .xwi{width:24px;height:24px}'
 +'#xws .xwgrp{color:#ADA69A;font-size:12px;letter-spacing:2px;margin:14px 2px 8px}'
 +'#xws .xwchips{display:flex;flex-wrap:wrap;gap:8px}#xws .xwchip{height:34px;padding:0 14px;border-radius:999px;border:1px solid rgba(201,164,92,.45);background:#1F1B16;color:#EDE6D6;font:500 13.5px inherit;cursor:pointer}'
 +'#xwbar #xwsb{position:sticky;left:0;z-index:3;box-shadow:10px 0 14px -8px rgba(0,0,0,.85)}'
 +'details.bd[id],article.rg[id],section.tile,section.promo,section[id]{scroll-margin-top:76px}'
 +'body.xws-on{overflow:hidden}'
 +'#xwbar .xwdd{cursor:pointer;font-family:inherit}#xwbar .xwcar{font-size:10px;opacity:.7;margin-left:2px}'
 +'#xwmenu{position:fixed;z-index:2147483001;min-width:250px;max-width:calc(100vw - 16px);padding:6px;border-radius:14px;background:#17140f;border:1px solid rgba(201,164,92,.45);box-shadow:0 14px 34px rgba(0,0,0,.6)}'
 +'#xwmenu[hidden]{display:none}#xwmenu .xwmi{display:flex;gap:10px;align-items:center;padding:9px 10px;border-radius:10px;color:#EDE6D6;text-decoration:none}'
 +'#xwmenu .xwmi:hover,#xwmenu .xwmi.on{background:rgba(201,164,92,.16);color:#F2D89A}#xwmenu .xwi{width:18px;height:18px;flex:0 0 18px}'
 +'#xwmenu .xwmi b{display:block;font-size:13.5px;font-weight:600}#xwmenu .xwmi small{display:block;font-size:11px;opacity:.65;margin-top:1px}'
 +'#xwbar{padding-top:calc(6px + env(safe-area-inset-top,0px))!important;padding-left:max(8px,env(safe-area-inset-left,0px))!important;padding-right:max(8px,env(safe-area-inset-right,0px))!important}'
 +'/*r58own*/@media(max-width:520px){#xwbar .xwown{display:none!important}}'

 +'/*r59*/#xwbar{overflow:hidden!important;gap:8px!important;-webkit-mask-image:none!important;mask-image:none!important}'
 +'#xwbar .xwsite{flex:0 1 auto;min-width:0;display:inline-flex;align-items:center;gap:6px;height:36px;padding:0 10px;border-radius:10px;border:0;background:transparent;color:'+T.gold+';font:700 15px "Noto Sans TC",-apple-system,"PingFang TC",sans-serif;cursor:pointer;-webkit-tap-highlight-color:transparent}'
 +'#xwbar .xwsite:hover,#xwbar .xwsite[aria-expanded=true]{background:rgba(201,164,92,.14)}'
 +'#xwbar .xwsite .xwsn{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}'
 +'#xwbar .xwsite .xwcar{font-size:11px;opacity:.8;flex:none}'
 +'#xwbar .xwsite .xwi{flex:none}'
 +'#xwbar #xwsb{margin-left:auto;position:static!important;box-shadow:none!important;height:36px;flex:none}'
 +'#xwbar #mb,#xwbar #fsz{flex:none;position:static;display:inline-flex;align-items:center;justify-content:center;gap:5px;height:36px;min-width:44px;margin:0;padding:0 11px;border-radius:999px;border:1px solid '+T.edge+';background:rgba(255,255,255,.03);color:'+T.ink+';font:600 13px "Noto Sans TC",-apple-system,"PingFang TC",sans-serif;cursor:pointer;box-sizing:border-box}'
 +'@media(min-width:901px){#xwbar #mb{display:none!important}}'
 +'@media(max-width:374px){#xwbar{gap:6px!important}#xwbar #mb{font-size:0;padding:0;width:40px;min-width:40px}#xwbar #mb i{font-size:17px;margin:0}#xwbar .xwsite{padding:0 6px;font-size:14px}#xwbar .xwsite>.xwi{display:none}#xwbar #xwsb{padding:0 10px}#xwbar #fsz{min-width:40px;padding:0 8px}}'
 +'html.xw1 body #menu{display:none!important}html.xw1{--mnh:0px!important}'
 +'#xwmenu .xwmg{font-size:11px;letter-spacing:2px;color:'+T.dim+';padding:8px 10px 3px}#xwmenu .xwmg:first-child{padding-top:3px}'
 +'#xwmenu{overflow:auto;-webkit-overflow-scrolling:touch}'
 +'#xws .xwmode{display:none;margin:10px 0 0;border:1px solid #504A40;border-radius:12px;overflow:hidden}'
 +'#xws.xwhasf .xwmode{display:flex}'
 +'#xws .xwmode button{flex:1;height:40px;border:0;background:transparent;color:#CAC6BE;font:600 14px "Noto Sans TC",-apple-system,"PingFang TC",sans-serif;cursor:pointer}'
 +'#xws .xwmode button.on{background:linear-gradient(180deg,rgba(201,164,92,.34),rgba(201,164,92,.18));color:#F3E9D2}'
 +'#xws.xwfind .xwseg,#xws.xwfind #xwsr{display:none}'
 +'#xws .xwfgo{display:none;width:100%;height:48px;margin-top:4px;border-radius:12px;border:1px solid #C9A45C;background:linear-gradient(180deg,rgba(201,164,92,.34),rgba(201,164,92,.18));color:#F3E9D2;font:700 15px "Noto Sans TC",-apple-system,"PingFang TC",sans-serif;cursor:pointer}'
 +'#xws.xwfind .xwfgo{display:block}#xws .xwfgo:disabled{opacity:.45;cursor:default}'
 +'/*r60toc*/#xwbar .xwtb{flex:none;display:inline-flex;align-items:center;justify-content:center;gap:5px;height:36px;min-width:44px;margin:0;padding:0 11px;border-radius:999px;border:1px solid '+T.edge+';background:rgba(255,255,255,.03);color:'+T.ink+';font:600 13px "Noto Sans TC",-apple-system,"PingFang TC",sans-serif;cursor:pointer;box-sizing:border-box;-webkit-tap-highlight-color:transparent}'
 +'#xwbar .xwtb .xwi{width:15px;height:15px}#xwbar .xwtb[aria-expanded=true]{border-color:'+T.onb+';color:'+T.ink2+'}'
 +'@media(max-width:374px){#xwbar #xwtoc{width:40px;min-width:40px;padding:0}#xwbar #xwtoc span{display:none}#xwbar #xwfsz{min-width:40px;padding:0 8px}}'
 +'#xwtocm{position:fixed;inset:0;z-index:2147482990;background:rgba(9,8,6,.55);display:none}#xwtocm.on{display:block}'
 +'#xwtocp{position:fixed;left:0;top:var(--xwh,49px);bottom:0;z-index:2147482995;width:min(330px,86vw);box-sizing:border-box;overflow:auto;-webkit-overflow-scrolling:touch;background:#12100C;border-right:1px solid rgba(201,164,92,.35);transform:translateX(-102%);transition:transform .2s ease;font-family:"Noto Sans TC",-apple-system,"PingFang TC",sans-serif;padding:0 0 calc(24px + env(safe-area-inset-bottom))}'
 +'#xwtocp.on{transform:none}'
 +'#xwtocp .xth{position:sticky;top:0;z-index:2;display:flex;align-items:center;height:54px;padding:0 16px;background:#12100C;border-bottom:1px solid rgba(201,164,92,.2);color:#F2D89A;font-weight:700;letter-spacing:2px;font-size:15px}'
 +'#xwtocp .xth small{margin-left:8px;font-weight:400;letter-spacing:0;font-size:12px;color:#ADA69A}'
 +'#xwtocp .xtg{padding:12px 16px 4px;font-size:11.5px;letter-spacing:2px;color:#ADA69A}'
 +'#xwtocp a{display:block;padding:10px 16px;color:#EDE6D6;text-decoration:none;font-size:14px;line-height:1.45;border-left:3px solid transparent}'
 +'#xwtocp a.sub{padding-left:28px;font-size:13px;color:#CFC4AE}'
 +'#xwtocp a.on{border-left-color:#E8CD8A;background:rgba(201,164,92,.12);color:#F2D89A;font-weight:700}'
 +'#xwtocp a:hover{background:rgba(201,164,92,.08)}'
 +'#xwtocp .xte{padding:16px;color:#ADA69A;font-size:13px;line-height:1.7}'
 +'.xwflash2{outline:3px solid #E8CD8A!important;outline-offset:3px;transition:outline-color 1.6s}'
 +'html.fsbig body>.xwzz{zoom:1.15}'
 +'html.xwsd2 body #xwsd{width:calc(var(--w)/2)}'
 +'html.xwsd2 body #ftop#ftop{left:calc(var(--l) + var(--w)/2)!important;width:calc(var(--w)/2)!important;border-left:1px solid rgba(201,164,92,.2)!important}'
 +'/*r79*/#xwbar .xwsite{border:1px solid rgba(232,205,138,.62)!important;border-radius:999px!important;background:linear-gradient(180deg,rgba(201,164,92,.26),rgba(201,164,92,.10))!important;padding:0 12px 0 11px!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.08),0 2px 8px rgba(0,0,0,.35)!important;box-sizing:border-box}'
 +'#xwbar .xwsite:hover,#xwbar .xwsite[aria-expanded=true]{background:linear-gradient(180deg,rgba(201,164,92,.40),rgba(201,164,92,.18))!important;border-color:#E8CD8A!important}'
 +'#xwbar .xwsite:active{transform:scale(.97)}'
 +'#xwbar .xwsite .xwcar{opacity:1!important;margin-left:2px}'
 +'@media(max-width:374px){#xwbar .xwsite{padding:0 9px!important}}'
 +'@media print{#xwbar,#xwfoot,#xws,#xwmenu,#xwtocp,#xwtocm{display:none!important}body{padding-top:0!important}html.fsbig body>.xwzz{zoom:1}}';

 var SVG={"memo": "<rect x=\"3\" y=\"5\" width=\"13\" height=\"16\" rx=\"2\"/><path d=\"M8 3h11a2 2 0 0 1 2 2v13\"/><path d=\"M7 11h5M7 15h3\"/>", "buzz": "<path d=\"m3 11 15-6v14L3 13z\"/><path d=\"M18 9.5a3 3 0 0 1 0 5\"/><path d=\"M7 13.5V18a2 2 0 0 0 4 0v-3\"/>", "log": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3 2\"/>", "book": "<path d=\"M4 19.5A2.5 2.5 0 0 1 6.5 17H20\"/><path d=\"M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z\"/><path d=\"M9 7h7M9 11h5\"/>", "cal": "<rect x=\"3\" y=\"5\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M16 3v4M8 3v4M3 10h18\"/>", "wiki": "<path d=\"M10 2h4v4l2 3v12a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V9l2-3z\"/><path d=\"M8 13h8\"/>", "promo": "<path d=\"M21 12a9 9 0 0 1-15.5 6.2L3 16\"/><path d=\"M3 12a9 9 0 0 1 15.5-6.2L21 8\"/><path d=\"M21 3v5h-5M3 21v-5h5\"/>", "card": "<path d=\"M12.6 2.6 21.4 11.4a2 2 0 0 1 0 2.8l-7.2 7.2a2 2 0 0 1-2.8 0L2.6 12.6A2 2 0 0 1 2 11.2V4a2 2 0 0 1 2-2h7.2a2 2 0 0 1 1.4.6z\"/><circle cx=\"7.5\" cy=\"7.5\" r=\"1.5\"/>", "shelf": "<path d=\"M3 9 4.5 4h15L21 9\"/><path d=\"M4 9v11h16V9\"/><path d=\"M3 9h18M9 20v-6h6v6\"/>", "choc": "<rect x=\"5\" y=\"3\" width=\"14\" height=\"18\" rx=\"2\"/><path d=\"M5 9h14M5 15h14M12 3v18\"/>", "search": "<circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"m20 20-3.5-3.5\"/>", "map": "<path d=\"M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2z\"/><path d=\"M9 4v14M15 6v14\"/>", "page": "<path d=\"M6 2h9l5 5v15H6z\"/><path d=\"M14 2v6h6\"/>", "layers": "<path d=\"m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z\"/><path d=\"m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65\"/><path d=\"m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65\"/>", "brand": "<path d=\"M4 19.5V5a2 2 0 0 1 2-2h13v16H6.5A2.5 2.5 0 0 0 4 21.5v-2\"/><path d=\"M8 7h7M8 11h5\"/>", "gift": "<rect x=\"3\" y=\"8\" width=\"18\" height=\"13\" rx=\"1.5\"/><path d=\"M12 8v13M3 12h18M12 8S10.5 3 7.8 4.2C5.6 5.2 7.5 8 12 8zm0 0s1.5-5 4.2-3.8C18.4 5.2 16.5 8 12 8z\"/>", "play": "<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"/><path d=\"m10 9 5 3-5 3z\"/>", "coin": "<circle cx=\"12\" cy=\"12\" r=\"8.5\"/><path d=\"M12 7v10M9 10h5.5M9 14h5.5\"/>", "wine": "<path d=\"M8 3h8l-.8 6a3.2 3.2 0 0 1-6.4 0z\"/><path d=\"M12 12.5V20M8.5 21h7\"/>", "help": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M9.6 9.4a2.5 2.5 0 1 1 3.4 2.4c-.6.3-1 .8-1 1.5v.6\"/><path d=\"M12 17h.01\"/>"};
 function ic(k){return '<svg class="xwi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(SVG[k]||'')+'</svg>';}
/*r367m*/var MSIDE=null,MV=null;/*r391only*/var ONLY={video:'w',types:'w',brands:'w',regions:'w',wkit:'w',owner:'c'};var MSH={wiki:'速讀檔案',shelf:'我的架上',pick:'推薦挑選',cal:'活動月曆',promo:'比較卡',card:'折扣小卡',owner:'負責人折扣',rwall:'銷售獎勵',buzz:'近期話題',kbw:'商訓知識庫',video:'影片教室',memo:'記憶練習',types:'酒類圖鑑',brands:'品牌故事',regions:'產區桶型',wkit:'葡萄酒',why:'為什麼百科'};var MIC={owner:'page',rwall:'coin',video:'play',types:'layers',wkit:'wine',why:'help'};function xwMenu(V){var pp=location.pathname.toLowerCase();if(/pick\.html$/.test(pp))V=/chocolate/.test(pp)?'cpick':'pick';else if(/brands\.html$/.test(pp))V='brands';else if(/regions\.html$/.test(pp))V='regions';MV=V;if(MSIDE===null)MSIDE=(/chocolate/i.test(location.pathname)||/[?&]s=c\b/.test(location.search))?1:0;var sw='<div class="xwsw" role="group" aria-label="切換酒或巧克力">'+['酒','巧克力'].map(function(t,j){return '<button type="button" data-sd="'+j+'"'+(MSIDE===j?' class="on" aria-pressed="true"':' aria-pressed="false"')+'>'+t+'</button>';}).join('')+'</div>';var h=sw;GROUPS.forEach(function(G){if(G.small){h+='<div class="xwmft">'+G.items.map(function(s){return '<a class="xwmi'+(s.k===V?' on':'')+'" href="'+s.u+'">'+s.t+'</a>';}).join('')+'</div>';return;}var its=[];G.items.forEach(function(s){if(s.k==='choc')return;if(s.k==='wiki'){var c=G.items.filter(function(x){return x.k==='choc';})[0];s={k:'wiki',t:s.t,s:s.s+'；巧克力 '+(c?c.s:''),ico:MSIDE?'choc':'wiki',two:[['酒','wiki',s.u],['巧克力','choc',c?c.u:s.u]]};}its.push(s);});h+='<div class="xwmg">'+G.g+'</div><div class="xwgr">'+its.map(function(s){var u=s.u,on=s.k===V,ks=[s.k];if(s.two){var x=s.two[Math.min(MSIDE,s.two.length-1)];u=x[2];s.two.forEach(function(y){ks.push(y[1]);});on=ks.indexOf(V)>=0;}var tt=(s.t+(s.s?'：'+s.s:'')).replace(/"/g,'&quot;');return '<a class="xwmi xwt'+(s.big?' xwtb':'')+(on?' on':'')+'" href="'+u+'" title="'+tt+'"'+(on?' aria-current="page"':'')+'>'+ic(MIC[s.k]||s.ico)+'<b>'+(MSH[s.k]||s.t)+'</b>'+(s.big?'<small>'+s.s+'</small>':'')+(ONLY[s.k]&&ONLY[s.k]!==(MSIDE?'c':'w')?'<i class="xwonly">'+(ONLY[s.k]==='w'?'只有酒類':'只有巧克力')+'</i>':'')+'</a>';}).join('')+'</div>';});return h;}
 function build(){
  if(document.getElementById('xwbar')) return;
  var st=document.createElement('style'); st.id='xwcss'; st.textContent=css;
  document.head.appendChild(st);

  var bar=document.createElement('nav'); bar.id='xwbar';
  bar.setAttribute('aria-label','工具組導覽');
  /*r49dd*//*r59bar*/var NAMES={wiki:'酒類速讀檔案',choc:'巧克力速讀檔案',cal:'活動月曆',promo:'酒類活動比較卡',card:'酒類折扣小卡',cpromo:'巧克力活動比較卡',ccard:'巧克力折扣小卡',
   shelf:'酒・我的架上',cshelf:'巧克力・我的架上',kbw:'酒類商訓知識庫',kbc:'巧克力商訓知識庫',wines:'葡萄酒產區分類',rwall:'銷售獎勵圖牆',buzz:'近期話題商品',memo:'看圖記憶練習',log:'更新日誌',owner:'負責人折扣圖'};
  var ICO={wiki:'wiki',choc:'choc',cal:'cal',promo:'promo',card:'card',cpromo:'promo',ccard:'card',shelf:'shelf',cshelf:'shelf',kbw:'book',kbc:'book',wines:'book',rwall:'shelf',buzz:'buzz',memo:'memo',log:'log',chk:'log',owner:'layers'};
  /* 同一站的子頁（品牌、產區、選酒…）：上方名稱用頁名，選單仍標示所屬的站 */
  var SUBN=(function(p){ p=p.toLowerCase();
   if(/compare\.html$/.test(p)) return '比較百科'; if(/brands\.html$/.test(p)) return '品牌故事'; if(/regions\.html$/.test(p)) return '產區與桶型';
   if(/wines\.html$/.test(p)) return '葡萄酒產區'; if(/video\.html$/.test(p)) return '影片教室'; if(/why\.html$/.test(p)) return '為什麼百科'; if(/winekit\.html$/.test(p)) return '葡萄酒專區'; if(/types\.html$/.test(p)) return '酒類圖鑑'; if(/dutyliquorwiki\/pick\.html$/.test(p)) return '選酒推薦';
   if(/chocolatewiki\/pick\.html$/.test(p)) return '送禮推薦';
   if(/promotion\/oct\.html$/.test(p)) return '酒類 10 月比較卡'; if(/promotion\/card_oct\.html$/.test(p)) return '酒類 10 月折扣卡'; if(/chocolatepromo\/card_oct\.html$/.test(p)) return '巧克力 10 月折扣卡'; if(/chocolatepromo\/oct\.html$/.test(p)) return '巧克力 10 月比較卡';
   return ''; })(location.pathname);
  if(SUBN) NAMES[CUR+'_sub']=SUBN;
  var VC=view(), CI=ICO[VC]||'page';
  var h='<button type="button" class="xwsite xwdd" id="xwsite" aria-haspopup="true" aria-expanded="false" title="切換網站">'+ic(CI)+'<span class="xwsn">'+((VC===CUR&&SUBN)||NAMES[VC]||'小韋工具組')+'</span><span class="xwcar">▾</span></button>'
   +'<button type="button" class="xwsb" id="xwsb" aria-label="搜尋：酒、巧克力、活動、品牌，或在卡片裡找字">'+ic('search')+'搜尋</button>';
  bar.innerHTML=h;
  document.body.insertBefore(bar,document.body.firstChild);
  (function(){ function upd(){ var v=view(); if(v===VC) return; VC=v; var b=document.getElementById('xwsite'); if(!b) return;
    var n=b.querySelector('.xwsn'); if(n) n.textContent=(v===CUR&&SUBN)||NAMES[v]||'小韋工具組'; var i=b.querySelector('svg'); if(i){ var t=document.createElement('span'); t.innerHTML=ic(ICO[v]||'page'); var ni=t.firstElementChild; if(ni) i.parentNode.replaceChild(ni,i); } }
   try{ new MutationObserver(upd).observe(document.body,{attributes:true,attributeFilter:['class']}); }catch(e){}
   window.addEventListener('hashchange',upd); })();
  (function(){var MN=document.getElementById('menu'),MB=document.getElementById('mb'),FS=document.getElementById('fsz');
   if(MN&&MB){bar.insertBefore(MB,bar.firstChild);if(!MB.getAttribute('aria-label'))MB.setAttribute('aria-label','目錄');if(FS)bar.appendChild(FS);document.documentElement.classList.add('xw1');}})();
  var mn=document.createElement('div'); mn.id='xwmenu'; mn.hidden=true; document.body.appendChild(mn);/*r367sw*/mn.addEventListener('click',function(e){var b=e.target.closest?e.target.closest('.xwsw button'):null;if(!b)return;e.preventDefault();e.stopPropagation();MSIDE=+b.getAttribute('data-sd');mn.innerHTML=xwMenu(MV);try{window.dispatchEvent(new CustomEvent('xwside',{detail:MSIDE}));}catch(_){}},true);/*r261row*/mn.addEventListener('click',function(e){var r=e.target.closest?e.target.closest('.xwm2'):null;if(!r||e.target.closest('a.xwmi'))return;var ps=r.querySelectorAll('a.xwmi2');if(!ps.length)return;var c=/chocolate/i.test(location.pathname)?1:0;var a=ps[Math.min(c,ps.length-1)];e.preventDefault();e.stopPropagation();a.click();},true);/*r156*/mn.addEventListener('click',function(e){var a=e.target.closest?e.target.closest('a.xwmi'):null;if(!a)return;closeM();var t=document.getElementById('r124');if(t&&/#r124$/.test(a.getAttribute('href'))){e.preventDefault();t.scrollIntoView({behavior:'smooth',block:'start'});try{history.replaceState(null,'','#r124');}catch(_){}}});
  var openB=null;
  function closeM(){mn.hidden=true; if(openB){openB.setAttribute('aria-expanded','false');openB=null;}}
  bar.addEventListener('click',function(e){
   var b=e.target.closest?e.target.closest('button.xwdd'):null; if(!b)return;
   e.preventDefault(); if(openB===b){closeM();return;}
   var V=view(); GROUPS.forEach(function(G){G.items.forEach(function(s){if(s.also&&s.also.indexOf(V)>=0)V=s.k;});}); mn.innerHTML=xwMenu(V);mn.className='x367';
   var r=b.getBoundingClientRect(); mn.hidden=false;
   mn.style.maxHeight=Math.max(200,window.innerHeight-r.bottom-14)+'px';
   var w=mn.offsetWidth; mn.style.left=Math.max(8,Math.min(r.left,window.innerWidth-w-8))+'px'; mn.style.top=(r.bottom+6)+'px';
   if(openB)openB.setAttribute('aria-expanded','false'); openB=b; b.setAttribute('aria-expanded','true');
  });
  document.addEventListener('click',function(e){if(!openB)return; if(e.target.closest&&(e.target.closest('#xwmenu')||e.target.closest('button.xwdd')))return; closeM();});
  window.addEventListener('resize',closeM); bar.addEventListener('scroll',closeM); window.addEventListener('scroll',function(){if(!openB)return;var b=openB.getBoundingClientRect();if(b.bottom<0||b.top>window.innerHeight)closeM();},{passive:true});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')closeM();});
  mn.addEventListener('click',function(e){
   var a=e.target.closest?e.target.closest('a.xwmi'):null; if(!a)return;
   if(/#shelf$/.test(a.getAttribute('href'))){
    var same=(CUR==='wiki'&&/dutyliquorwiki/.test(a.href))||(CUR==='choc'&&/chocolatewiki/.test(a.href));
    var d=document.getElementById('dsh');
    if(same&&d){ e.preventDefault(); closeM(); if(!document.body.classList.contains('shon'))d.click(); window.scrollTo({top:0,behavior:'smooth'}); }
   }
   if(/#kb$/.test(a.getAttribute('href'))){
    var same2=(CUR==='wiki'&&/dutyliquorwiki/.test(a.href))||(CUR==='choc'&&/chocolatewiki/.test(a.href));
    if(same2&&xwOpenKB()){ e.preventDefault(); closeM(); }
   }
   /* 在架上／知識庫畫面按同一站的「速讀檔案」：關掉架上／知識庫回到商品清單（不重新載入） */
   var mainU=(CUR==='wiki'&&/\/dutyliquorwiki\/$/.test(a.href))||(CUR==='choc'&&/\/chocolatewiki\/$/.test(a.href));
   if(mainU){ e.preventDefault(); closeM(); var bd=document.body;
    if(bd.classList.contains('shon')){ var d1=document.getElementById('dsh'); if(d1) d1.click(); }
    if(bd.classList.contains('kbon')){ var d2=document.getElementById('dkb'); if(d2) d2.click(); }
    window.scrollTo({top:0,behavior:'smooth'}); }
  });
  bar.addEventListener('click',function(e){
   var a=e.target.closest?e.target.closest('a.xwa'):null; if(!a)return;
   if(!/#shelf$/.test(a.getAttribute('href')))return;
   var same=(CUR==='wiki'&&/dutyliquorwiki/.test(a.href))||(CUR==='choc'&&/chocolatewiki/.test(a.href));
   var d=document.getElementById('dsh');
   if(same&&d){ e.preventDefault(); if(!document.body.classList.contains('shon'))d.click(); window.scrollTo({top:0,behavior:'smooth'}); }
  });

  /*r60toc*/(function(){
   if(document.getElementById('mb')) return;
   var de=document.documentElement;
   var tb=document.createElement('button'); tb.type='button'; tb.id='xwtoc'; tb.className='xwtb'; tb.setAttribute('aria-label','本頁目錄'); tb.setAttribute('aria-expanded','false'); tb.innerHTML=ic('layers')+'<span>目錄</span>';
   bar.insertBefore(tb,bar.firstChild);
   var fz=document.createElement('button'); fz.type='button'; fz.id='xwfsz'; fz.className='xwtb'; fz.setAttribute('aria-label','字體放大／還原'); bar.appendChild(fz);
   var K='xw_font_big';
   function setBig(on){de.classList.toggle('fsbig',on);fz.textContent=on?'A−':'A+';fz.setAttribute('aria-pressed',on?'true':'false');
    [].forEach.call(document.body.children,function(c){if(/^(SCRIPT|STYLE|LINK)$/.test(c.tagName)||/^(xwbar|xwfoot|xwmenu|xwveil|xws|xwtocp|xwtocm|xwsd|xwlb)$/.test(c.id))return;var p=getComputedStyle(c).position;if(p==='fixed'||p==='sticky')return;c.classList.add('xwzz');});
    try{localStorage.setItem(K,on?'1':'0');}catch(e){}}
   var big=false;try{big=localStorage.getItem(K)==='1';}catch(e){}
   setBig(big);
   fz.addEventListener('click',function(){var y=window.pageYOffset/Math.max(1,document.documentElement.scrollHeight);setBig(!de.classList.contains('fsbig'));window.scrollTo(0,y*document.documentElement.scrollHeight);});
   var mk=document.createElement('div'); mk.id='xwtocm'; document.body.appendChild(mk);
   var pn=document.createElement('nav'); pn.id='xwtocp'; pn.setAttribute('aria-label','本頁目錄'); document.body.appendChild(pn);
   function vis(e){return !!(e&&e.getClientRects().length)&&getComputedStyle(e).visibility!=='hidden';}
   function chrome(e){return !!(e.closest&&e.closest('#xwbar,#xwfoot,#xwtocp,#xws,#xwmenu,footer'));}
   function clean(e){var c=e.cloneNode(true);[].forEach.call(c.querySelectorAll('.tile-n,button,.tag,svg,.n,.cnt,small'),function(z){z.parentNode.removeChild(z);});var ps=[];[].forEach.call(c.childNodes,function(n){var t=n.textContent.replace(/\s+/g,' ').trim();if(t)ps.push(t);});return ps.join(' ');}
   var ITEMS=[];
   function collect(){
    var it=[], p=location.pathname;
    var views=document.querySelectorAll('#views button,#views [role=tab]');
    if(views.length){it.push({g:'切換分頁'});[].forEach.call(views,function(v){var t=clean(v);it.push({t:t,el:v,view:1,on:v.getAttribute('aria-selected')==='true'||v.classList.contains('on')});});it.push({g:'這個分頁裡'});}
    if(/brands\.html$/.test(p)){var gs={};[].forEach.call(document.querySelectorAll('details.bd[id]'),function(d){if(!vis(d))return;var g=d.getAttribute('data-c')||'';var nb=d.querySelector('summary .nm b'),ni=d.querySelector('summary .nm i');var t=nb?(nb.textContent.trim()+(ni?' '+ni.textContent.trim():'')):d.id;if(gs[g]!==1){gs[g]=1;it.push({g:g||'品牌'});}it.push({t:t.slice(0,40),el:d,brand:1});});}
    else if(document.getElementById('cal-legend')){var cg=document.getElementById('cal-grid');if(cg)it.push({t:'月曆（日期色條）',el:document.querySelector('.cal-nav')||cg});
     [].forEach.call(document.querySelectorAll('#cal-legend > li'),function(li){if(!vis(li))return;if(li.classList.contains('cal-gh'))it.push({g:li.textContent.replace(/\s+/g,' ').trim()});else{var bb=li.querySelector('b'),ct=li.querySelector('.ct'),rg=li.querySelector('.rg');var tt=bb?bb.textContent:li.textContent;if(ct)tt=tt.replace(ct.textContent,'');tt=(ct?'〔'+ct.textContent.trim()+'〕':'')+tt.replace(/\s+/g,' ').trim()+(rg?'　'+rg.textContent.replace(/\s+/g,'').trim():'');it.push({t:tt.slice(0,60),el:li,sub:1});}});}
    else if(document.querySelector('section.card li.h')){it.push({g:'折扣分類'});[].forEach.call(document.querySelectorAll('section.card li.h'),function(li){it.push({t:li.textContent.replace(/\s+/g,' ').trim(),el:li});});}
    else{[].forEach.call(document.querySelectorAll('h2,h3'),function(h){if(!vis(h)||chrome(h))return;var t=clean(h);if(!t)return;it.push({t:t.slice(0,46),el:h,sub:h.tagName==='H3'});});}
    return it;}
   function paint(){ITEMS=collect();var h1=document.querySelector('h1');var h='<div class="xth">本頁目錄<small>'+esc((h1&&clean(h1))||NAMES[CUR]||document.title||'')+'</small></div>';var n=0;
    ITEMS.forEach(function(x,i){if(x.g!==undefined){h+='<div class="xtg">'+esc(x.g)+'</div>';return;}n++;h+='<a href="#" data-i="'+i+'" class="'+(x.sub?'sub':'')+(x.on?' on':'')+'">'+esc(x.t)+'</a>';});
    if(!n)h+='<div class="xte">這一頁內容只有一段，往下捲就能看完。</div>';
    pn.innerHTML=h;}
   function open(v){if(v)paint();pn.classList.toggle('on',v);mk.classList.toggle('on',v);tb.setAttribute('aria-expanded',v?'true':'false');}
   function isOpen(){return pn.classList.contains('on');}
   tb.addEventListener('click',function(e){e.preventDefault();open(!isOpen());});
   mk.addEventListener('click',function(){open(false);});
   document.addEventListener('keydown',function(e){if(e.key==='Escape'&&isOpen())open(false);});
   pn.addEventListener('click',function(e){var a=e.target.closest('a[data-i]');if(!a)return;e.preventDefault();var x=ITEMS[+a.getAttribute('data-i')];if(!x||!x.el)return;open(false);
    if(x.view){x.el.click();setTimeout(function(){window.scrollTo({top:0});},60);return;}
    var el=x.el;if(x.brand&&el.tagName==='DETAILS')el.open=true;
    var y=el.getBoundingClientRect().top+window.pageYOffset-bar.offsetHeight-12;
    try{window.scrollTo({top:Math.max(0,y),behavior:'instant'});}catch(_){window.scrollTo(0,Math.max(0,y));}
    el.classList.add('xwflash2');setTimeout(function(){el.classList.remove('xwflash2');},1800);});
  })();
  function h2(){document.documentElement.style.setProperty('--xwh',bar.offsetHeight+'px');}
  h2(); window.addEventListener('resize',h2); setTimeout(h2,300);
  /*r56veil*/(function(){
   var st=document.createElement('style');
   st.textContent='#xwveil{position:fixed;inset:0;z-index:2147483646;display:flex;align-items:center;justify-content:center;background:rgba(11,10,9,.72);-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);opacity:0;transition:opacity .12s;pointer-events:none}'
    +'#xwveil.on{opacity:1;pointer-events:auto}#xwveil div{display:flex;align-items:center;gap:10px;padding:12px 18px;border-radius:14px;background:#1B1914;border:1px solid rgba(201,164,92,.5);color:#F2D89A;font:600 14px "Noto Sans TC",-apple-system,"PingFang TC",sans-serif}'
    +'#xwveil i{width:16px;height:16px;border-radius:50%;border:2px solid rgba(242,216,154,.3);border-top-color:#F2D89A;animation:xwsp .7s linear infinite}@keyframes xwsp{to{transform:rotate(360deg)}}';
   document.head.appendChild(st);
   var v=document.createElement('div');v.id='xwveil';v.innerHTML='<div><i></i><span></span></div>';document.body.appendChild(v);
   var tm=null;
   function hide(){v.classList.remove('on');clearTimeout(tm);}
   document.addEventListener('click',function(e){
    if(e.defaultPrevented||e.button>0||e.metaKey||e.ctrlKey||e.shiftKey)return;
    var a=e.target.closest?e.target.closest('#xwbar a.xwa,#xwmenu a.xwmi'):null;if(!a||a.target==='_blank')return;
    var u;try{u=new URL(a.href,location.href);}catch(x){return;}
    if(u.origin===location.origin&&u.pathname===location.pathname)return;
    var t=(a.querySelector('b')||a).textContent.trim();
    v.querySelector('span').textContent='正在開啟「'+t+'」…';v.classList.add('on');
    clearTimeout(tm);tm=setTimeout(hide,9000);
   });
   window.addEventListener('pageshow',hide);
  })();
  /*r50sd*/(function(){
   var ft=document.getElementById('ftop'); if(!ft) return;
   var st=document.createElement('style'); st.id='xwsdcss';
   st.textContent='html body #xwsd{position:fixed;display:none;flex-direction:column;align-items:center;justify-content:center;gap:2px;z-index:57;padding:0;margin:0;cursor:pointer;'
    +'--w:min(calc(100vw - 32px),440px);--l:calc(50% - var(--w)/2);height:60px;bottom:calc(14px + env(safe-area-inset-bottom));left:var(--l);'
    +'background:#1B1914;border:1px solid rgba(201,164,92,.45);border-right:0;border-radius:20px 0 0 20px;box-shadow:0 14px 30px -14px rgba(0,0,0,.95);'
    +'color:#E8CD8A;font:600 10.5px/1 "Microsoft JhengHei",system-ui,-apple-system,"PingFang TC","Noto Sans TC",sans-serif;letter-spacing:.5px;transition:opacity .35s ease;-webkit-tap-highlight-color:transparent}'
    +'html body #xwsd span{display:block;white-space:nowrap}html body #xwsd svg{width:18px;height:18px}'
    +'html.xwsd5 body #xwsd{width:calc(var(--w)/5)}'
    +'html.xwsd5 body #fback#fback{left:calc(var(--l) + var(--w)/5)!important;width:calc(var(--w)/5)!important;border-radius:0!important;border-left:1px solid rgba(201,164,92,.2)!important}'
    +'html.xwsd5 body #pnwrap#pnwrap{left:calc(var(--l) + var(--w)*2/5)!important;width:calc(var(--w)*2/5)!important}'
    +'html.xwsd5 body #ftop#ftop{left:calc(var(--l) + var(--w)*4/5)!important;width:calc(var(--w)/5)!important}'
    +'html.xwsd4 body #xwsd{width:calc(var(--w)/4)}'
    +'html.xwsd4 body #pnwrap#pnwrap{left:calc(var(--l) + var(--w)/4)!important;width:calc(var(--w)/2)!important;border-radius:0!important;border-left:1px solid rgba(201,164,92,.2)!important}'
    +'html.xwsd4 body #ftop#ftop{left:calc(var(--l) + var(--w)*3/4)!important;width:calc(var(--w)/4)!important}'
    +'@media print{html body #xwsd{display:none!important}}';
   document.head.appendChild(st);
   var b=document.createElement('button'); b.type='button'; b.id='xwsd'; b.setAttribute('aria-label','全站搜尋');
   b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/></svg><span>搜尋</span>';
   document.body.appendChild(b);
   b.addEventListener('click',function(e){ e.preventDefault(); var t=document.getElementById('xwsb'); if(t) t.click(); });
   var root=document.documentElement, fb=document.getElementById('fback'), pn=document.getElementById('pnwrap');
   function sync(){
    var cf=getComputedStyle(ft), on=cf.display!=='none' && cf.visibility!=='hidden';
    var five=fb && getComputedStyle(fb).display!=='none';
    var four=!five && pn && getComputedStyle(pn).display!=='none';
    root.classList.toggle('xwsd5',on&&!!five); root.classList.toggle('xwsd4',on&&!!four); root.classList.toggle('xwsd2',on&&!five&&!four);
    b.style.display=on?'flex':'none';
    b.style.opacity=cf.opacity;
   }
   sync(); setInterval(sync,400); var _sy=0; window.addEventListener('scroll',function(){ if(_sy) return; _sy=setTimeout(function(){ _sy=0; requestAnimationFrame(sync); },150); },{passive:true});
  })();

  var basis = CHOC ? '現場 POP 與包裝標示' : '現場公告與酒標';
  var ft=document.createElement('footer'); ft.id='xwfoot';
  ft.innerHTML='本檔案由 <b>'+OWNER+'</b> 製作整理　·　僅供昇恆昌內部同仁工作參考'
   +'<br><span class="xwwarn">未經 '+OWNER+' 同意，不得轉載、複製、修改、外流或作任何商業用途；'
   +'亦不得提供予非公司同仁。內容如有異動以'+basis+'為準。</span>';
  document.body.appendChild(ft);
 }

 /* ── 全站搜尋：酒＋巧克力，一次搜完 ── */
 var XS=(function(){
 var T="妝晉齒滿齋漣駐輸穩敗織臟別順稜蘋興擷廳繾賀澀徵帳聖價絢峽際將識鵝窯觀鉅噴連濁隊薑蹟報廠瓊項請蠔畝歡紋畫膩裡籠華鋪遺綿證貓崙啟奪頌丟屬縷銀毀壇錐給鍵悅導殼撲養縈繪儲龜圍擾壘師郵這蔭減醞礦澤鑞蕩錢討東錯慶褲數閃濱銷熾鎖趙療巒藍筆叢瓏譽盡還僅職劑勝侖滯齡嗆強響買轉貿與蝕祕執淵橫籃唸單業併櫟禪變沒鮋灘慮韻衝學圓鑽摺灑爾譯紀輒攤鴉槍財潤視倖換趕灣見閘嶺暫卻專鑄宮暈莊鑑夢産碼稱營親機歷線羅牆嬰騎擇錦棲甕幟滾講頭彙農擠諾緣煙獺績繡檔榲鷹納璽電喚軋夠藪擬繽膽辭擱雞塵勵細逕媽飽殘籌勻計動頁賴誕竄莖饗舊嶇對紐騰歸饒雋糧鵲課檢陳頃為餞驟磚遜訊係臺誦優攝簽關悶禮罌蘚窮屢暉觸茲週棟跡軸鱷較澆兒烏鄰運盃曠捲瀧膚瑪麥頒載則盧賃側鋼適窩術釀權蓽隻銘極腦豔蘇癒鹹鐘銜滷駒誠懸侶級佔濾鑰倉貢湧嚇蓋鋸漬續寶凍曉兩違掃餵傑軒歲盪蘆隸爭蒼嘗託麴臘雖鳴錄癮愛蘭瀨鍾諮額詩斂謐資遷純質霧棗種衛統針選韋拋銅備競帶渦掛岡認獎顛馴獲經綴餅雲發綺謎覓緑監誌夾議輩顆處眾訪臨薩欄雙擁馬銳盤說締覽纖讚揚緒覺偽輔網欖內輝艦纏詞鍍紛巔訓類鄧磯護節險乾睞陽鮪漸喬燦薔談寬園獨饞傳魚鴻搶聽隨醬鹽緩雜涼轟戲嶼堊紮鏽島蟲爛諺製緋鳥漲鎊醫繞鐸渾從韃倫該於緻湯馭貯嚀邏葉凱潔韓約龍紅迴無偉嚕蘊餓綁團漢場號譜彌潑販壯徑規勳麯畢輯務準鴨實話孫結爐檜構攪韌產甦進幹間誰領購嚨棄環難懇評龐賢壺靈麼緯皺揮憶廈鎮鍋陸飯當總慣貨櫸頂腳訝驥驅贏繼標豐寫審災醃調壽堅車廢損籤傷闢麵擋緊後溫鉛疊嚴捨貼組義脫訂會鳳艷飛軟驕賽樓塊殺齊獸穀廚冊們鋒稅誤彿綠蝦鏈餾狀夥燉辦絕裊榮長達謹斷絨廣劇曬擊鑿註濕蔔飾歐軍遞劍裝莢貧張麗嚥靂隴蒔呂檸勢鄉搖願庫國戰參鱘餡髮魷滲駁協櫃過語萬燒鮮綻澱圖鏃禦邁琺獵鷗璉維濃補藥屆擔覲勛諧婦舉攜糾塢聯開頓輪層隱飆貝鮭駿懷邊爍蘿剛漿離紳聲徹飢稈顏壓橋敘撐緞輕練崗亞訣穫遠駕勞塗閉題燻樹許紡書謝個幫篩濟億謬決貴淪擺躍鏡須檻詢厲幣臍應樸體嬌鯖藝顯靜飲潛瀰儂燈礎昇習鮑釋錠膠鋁貫輾範況罈壞確驗陣襯闆讀繩瀾撫綢復淺鉤蔘燼貳驤湊積噸鈷聳閒彈繚紙賦礫聞紹閣編時縮讓楓負鱸熱鏟曆顧撻鈴點魯楊員刪飴鬱寧濤瑩軀樑豬羈櫚萊創滸測訴餘階亂賜薦奧試頗鍛驚預館氣複費嗎厭檳錫櫻嶄謂傾飄賞腸條奮綜鈔暢遊氈鶴並誘猶獻踐尋蠟賣脈樂風嘆窺沖陰絲麩樣儀設鍊鷺詳蔥據雛鑒現記勁襲淨採匯蓮煉幾憑儷論彎賓鈦鶯恆誼問贈廟艱黃態簡燙劃虛縣艙頸濫責區贊終築擴鹼門戶摻異鬆鳶鯛篤兌縱繹嚐菸飼綣來鐵詮脹劉吳墊惡慾檯淚瀏爺獄獅盜竇緹繳蛻襪訶諸賈賠蹤鈺鉗鎚閱馳鬧鴣鵬鷓黴",S="妆晋齿满斋涟驻输稳败织脏别顺棱苹兴撷厅缱贺涩征帐圣价绚峡际将识鹅窑观巨喷连浊队姜迹报厂琼项请蚝亩欢纹画腻里笼华铺遗绵证猫仑启夺颂丢属缕银毁坛锥给键悦导壳扑养萦绘储龟围扰垒师邮这荫减酝矿泽镴荡钱讨东错庆裤数闪滨销炽锁赵疗峦蓝笔丛珑誉尽还仅职剂胜仑滞龄呛强响买转贸与蚀秘执渊横篮念单业并栎禅变没鲉滩虑韵冲学圆钻折洒尔译纪辄摊鸦枪财润视幸换赶湾见闸岭暂却专铸宫晕庄鉴梦产码称营亲机历线罗墙婴骑择锦栖瓮帜滚讲头汇农挤诺缘烟獭绩绣档榅鹰纳玺电唤轧够薮拟缤胆辞搁鸡尘励细迳妈饱残筹匀计动页赖诞窜茎飨旧岖对纽腾归饶隽粮鹊课检陈顷为饯骤砖逊讯系台诵优摄签关闷礼罂藓穷屡晖触兹周栋迹轴鳄较浇儿乌邻运杯旷卷泷肤玛麦颁载则卢赁侧钢适窝术酿权荜只铭极脑艳苏愈咸钟衔卤驹诚悬侣级占滤钥仓贡涌吓盖锯渍续宝冻晓两违扫喂杰轩岁荡芦隶争苍尝托曲腊虽鸣录瘾爱兰濑钟咨额诗敛谧资迁纯质雾枣种卫统针选韦抛铜备竞带涡挂冈认奖颠驯获经缀饼云发绮谜觅绿监志夹议辈颗处众访临萨栏双拥马锐盘说缔览纤赞扬绪觉伪辅网榄内辉舰缠词镀纷巅训类邓矶护节险干睐阳鲔渐乔灿蔷谈宽园独馋传鱼鸿抢听随酱盐缓杂凉轰戏屿垩扎锈岛虫烂谚制绯鸟涨镑医绕铎浑从鞑伦该于致汤驭贮咛逻叶凯洁韩约龙红回无伟噜蕴饿绑团汉场号谱弥泼贩壮径规勋曲毕辑务准鸭实话孙结炉桧构搅韧产苏进干间谁领购咙弃环难恳评庞贤壶灵么纬皱挥忆厦镇锅陆饭当总惯货榉顶脚讶骥驱赢继标丰写审灾腌调寿坚车废损签伤辟面挡紧后温铅叠严舍贴组义脱订会凤艳飞软骄赛楼块杀齐兽谷厨册们锋税误佛绿虾链馏状伙炖办绝袅荣长达谨断绒广剧晒击凿注湿卜饰欧军递剑装荚贫张丽咽雳陇莳吕柠势乡摇愿库国战参鲟馅发鱿渗驳协柜过语万烧鲜绽淀图镞御迈珐猎鸥琏维浓补药届担觐勋谐妇举携纠坞联开顿轮层隐飙贝鲑骏怀边烁萝刚浆离绅声彻饥秆颜压桥叙撑缎轻练岗亚诀获远驾劳涂闭题熏树许纺书谢个帮筛济亿谬决贵沦摆跃镜须槛询厉币脐应朴体娇鲭艺显静饮潜弥侬灯础升习鲍释锭胶铝贯辗范况坛坏确验阵衬板读绳澜抚绸复浅钩参烬贰骧凑积吨钴耸闲弹缭纸赋砾闻绍阁编时缩让枫负鲈热铲历顾挞铃点鲁杨员删饴郁宁涛莹躯梁猪羁榈莱创浒测诉余阶乱赐荐奥试颇锻惊预馆气复费吗厌槟锡樱崭谓倾飘赏肠条奋综钞畅游毡鹤并诱犹献践寻蜡卖脉乐风叹窥冲阴丝麸样仪设炼鹭详葱据雏鉴现记劲袭净采汇莲炼几凭俪论弯宾钛莺恒谊问赠庙艰黄态简烫划虚县舱颈滥责区赞终筑扩碱门户掺异松鸢鲷笃兑纵绎尝烟饲绻来铁诠胀刘吴垫恶欲台泪浏爷狱狮盗窦缇缴蜕袜诃诸贾赔踪钰钳锤阅驰闹鸪鹏鹧霉",M={};for(var i=0;i<T.length;i++)M[T.charAt(i)]=S.charAt(i);
 var AB={"rs": ["皇家礼炮", "royalsalute"], "gf": ["格兰菲迪", "glenfiddich"], "tgl": ["格兰利威", "glenlivet"], "hp": ["高原骑士", "highlandpark"], "kvl": ["噶玛兰", "kavalan"], "kkl": ["金门高粱", "金酒"], "jw": ["约翰走路", "johnniewalker"], "hsy": ["轩尼诗", "hennessy"], "bld": ["bruichladdich", "octomore"], "gn": ["格兰杰", "glenmorangie"], "vcp": ["凯歌", "veuveclicquot"], "dp": ["香槟王", "domperignon"], "mc": ["酩悦", "moet"], "adb": ["黑桃", "armanddebrignac"], "balv": ["百富", "balvenie"], "dal": ["大摩", "dalmore"], "cb": ["云雾之湾", "cloudybay"], "jb": ["金宾", "jimbeam"], "gdronach": ["格兰多纳", "glendronach"], "lt": ["路易十三", "louisxiii"], "xiii": ["路易十三", "louisxiii"], "圣诞节": ["圣诞", "耶诞", "christmas", "xmas"], "圣诞": ["圣诞", "耶诞", "christmas", "xmas"], "耶诞": ["圣诞", "耶诞", "christmas", "xmas"], "耶诞节": ["圣诞", "耶诞", "christmas", "xmas"], "christmas": ["圣诞", "耶诞", "christmas", "xmas"], "xmas": ["圣诞", "耶诞", "christmas", "xmas"], "圣诞礼盒": ["圣诞", "耶诞", "christmas", "xmas"], "耶诞礼盒": ["圣诞", "耶诞", "christmas", "xmas"], "圣诞新品": ["圣诞", "耶诞", "christmas", "xmas"], "新品": ["新品", "新上市", "新款"], "新上市": ["新品", "新上市", "新款"], "新款": ["新品", "新上市", "新款"], "麦卡兰": ["麦卡伦", "macallan"], "路易亚都": ["jadot", "路易佳铎"], "金酒": ["金酒", "金门", "kkl", "kinmen", "琴酒"], "金车": ["金车", "噶玛兰", "kavalan"], "皇家礼砲": ["皇家礼炮", "royalsalute"], "格兰菲迪克": ["格兰菲迪", "glenfiddich"], "轩尼斯": ["轩尼诗", "hennessy"], "格兰威特": ["格兰利威", "glenlivet"], "格兰利维": ["格兰利威", "glenlivet"], "阿贝": ["雅柏", "ardbeg"], "雅伯": ["雅柏", "ardbeg"], "尊尼获加": ["约翰走路", "johnniewalker"], "俏雅": ["蝶矢", "choya"], "欧玛": ["omar"], "奥玛": ["omar"], "黑桃a": ["黑桃", "armanddebrignac"], "黑桃王": ["黑桃", "armanddebrignac"], "aceofspades": ["黑桃", "armanddebrignac"], "黑桃": ["黑桃", "armanddebrignac"], "芝华士": ["起瓦士", "chivas"], "莎普蒂尔": ["夏伯帝", "chapoutier"], "拉佛格": ["拉弗格", "laphroaig"], "欧肯特轩": ["欧肯", "auchentoshan"], "贝灵哲": ["贝林格", "beringer"], "一甲": ["日果", "nikka"], "百利甜": ["贝礼诗", "baileys"], "百利": ["贝礼诗", "baileys"], "蒙大维": ["mondavi"], "唐培里侬": ["香槟王", "domperignon"], "慧纳": ["瑞纳特", "ruinart"], "添加利": ["坦奎利", "tanqueray"], "甘露": ["甘露", "卡鲁哇", "kahlua"], "奥纳亚": ["欧尼拉雅", "ornellaia"], "班瑞克": ["班瑞克", "benriach"], "歌帝梵": ["godiva"], "巴特勒": ["butlers"], "费列罗": ["ferrero", "金莎"], "金莎": ["金莎", "ferrero", "rocher"], "闻绮": ["venchi"], "珍宝珠": ["加倍佳", "chupachups"], "加倍佳": ["加倍佳", "chupachups"], "好时": ["hershey"], "贺喜": ["hershey"], "雀巢": ["雀巢", "nestle"], "吉利莲": ["guylian", "吉利莲"], "妙卡": ["milka", "妙卡"], "哈瑞宝": ["haribo", "哈瑞宝"], "悠哈": ["uha", "味觉糖"], "味觉糖": ["uha", "味觉糖"], "奥利奥": ["oreo"], "阿华田": ["ovomaltine", "阿华田"], "瑞士三角": ["toblerone", "瑞士三角"], "三角巧克力": ["toblerone", "瑞士三角"], "吉百利": ["cadbury"], "玛氏": ["mars"], "瑞士莲": ["瑞士莲", "lindt"], "健达": ["健达", "kinder"], "奇巧": ["奇巧", "kitkat"], "士力架": ["士力架", "snickers"], "彩虹糖": ["彩虹糖", "skittles"], "金门高粱": ["金门高粱", "金门酒厂", "kkl"], "台湾烟酒": ["台湾烟酒", "台酒"], "台酒": ["台湾烟酒", "台酒"], "公卖局": ["台湾烟酒", "台酒"], "麦卡伦": ["麦卡伦", "macallan"], "kinmen": ["kinmen", "金门", "kkl"], "南投酒厂": ["南投", "omar"], "斯贝塞": ["斯贝塞", "斯贝赛", "斯佩赛", "speyside"], "斯佩塞": ["斯佩塞", "斯贝赛", "斯佩赛", "speyside"], "斯佩赛": ["斯佩赛", "斯贝赛", "speyside"], "斯贝赛": ["斯贝赛", "斯佩赛", "speyside"], "斯贝": ["斯贝", "斯贝赛", "斯佩赛", "speyside"], "speyside": ["speyside", "斯贝赛", "斯佩赛"], "艾莱岛": ["艾莱岛", "艾雷", "艾莱", "islay"], "艾莱": ["艾莱", "艾雷", "islay"], "艾雷": ["艾雷", "艾莱", "islay"], "islay": ["islay", "艾雷", "艾莱"], "伴手礼": ["伴手礼", "送礼"], "雪莉桶": ["雪莉桶", "雪莉", "sherry"], "雪梨桶": ["雪梨桶", "雪莉", "sherry"], "雪梨": ["雪梨", "雪莉", "sherry"], "sherry": ["sherry", "雪莉"], "波本桶": ["波本桶", "波本", "bourbon"]},VOL={"700": ["700ml", "07l", "70cl"], "700ml": ["700ml", "07l", "70cl"], "07": ["700ml", "07l", "70cl"], "07l": ["700ml", "07l", "70cl"], "70cl": ["700ml", "07l", "70cl"], "1l": ["1l", "1000ml", "1公升", "1升"], "1000ml": ["1l", "1000ml", "1公升", "1升"], "1公升": ["1l", "1000ml", "1公升", "1升"], "1升": ["1l", "1000ml", "1公升", "1升"], "1000": ["1l", "1000ml", "1公升", "1升"], "750": ["750ml", "075l", "75cl"], "750ml": ["750ml", "075l", "75cl"], "075": ["750ml", "075l", "75cl"], "075l": ["750ml", "075l", "75cl"], "75cl": ["750ml", "075l", "75cl"], "500ml": ["500ml", "05l", "50cl"], "05l": ["500ml", "05l", "50cl"], "50cl": ["500ml", "05l", "50cl"]};
 function sc(s){var o='';for(var i=0;i<s.length;i++){var c=s.charAt(i);o+=M[c]||c;}return o;}
 function key(t){t=String(t==null?'':t).toLowerCase();try{t=t.normalize('NFD').replace(/[̀-ͯ]/g,'');}catch(e){}
  return sc(t.replace(/[\s'’·・\-–—_.,，。()（）]/g,''));}
 var CNN={'零':0,'一':1,'二':2,'两':2,'三':3,'四':4,'五':5,'六':6,'七':7,'八':8,'九':9};
 function cnum(x){if(!/^[零一二两三四五六七八九十]{1,3}$/.test(x))return null;var t=x.indexOf('十');if(t<0)return x.length===1?CNN[x]:null;
  if(t>1||x.length-t>2)return null;return (t===0?1:CNN[x.charAt(0)])*10+(t===x.length-1?0:CNN[x.charAt(t+1)]);}
 function alts(tok){var b=key(tok);if(!b)return [];
  var b0=b,c=/^([零一二两三四五六七八九十]{1,3})(年|度)$/.exec(b);if(c){var v=cnum(c[1]);if(v!=null)b=v+c[2];}
  var a=[b];if(AB[b])a=(b.length<=2?[]:a).concat(AB[b]);
  var m=/^(\d{1,2})(y|yo|yr|yrs|year|years|年)$/.exec(b);if(m){var n=m[1];a=[n+'年',n+'year',n+'yo',n+'y'];}
  var d=/^(\d{1,4})(度|%)$/.exec(b);if(d)a=a.concat([d[1]+'%',d[1]+'度']);
  if(VOL[b])a=a.concat(VOL[b]);if(b0!==b)a.push(b0);return a;}
 function words(q){return String(q||'').split(/\s+/).filter(Boolean);}
 function tokm(t,k){var a=alts(t);for(var i=0;i<a.length;i++)if(k.indexOf(a[i])>=0)return true;return false;}
 function parts(t){return key(t).replace(/([㐀-鿿])(?=[a-z0-9])/g,'$1 ').replace(/([a-z])(?=[㐀-鿿])/g,'$1 ').replace(/([^\s零一二两三四五六七八九十])([零一二两三四五六七八九十]{1,3}[年度])/g,'$1 $2').replace(/(\d)(?=[㐀-鿿])(?![年度公升颗入片支瓶盒包克毫粒件份])/g,'$1 ').split(' ').filter(Boolean);}
 function match(q,k){var w=words(q);return w.every(function(t){if(!key(t))return true;if(tokm(t,k))return true;var p=parts(t);return p.length>1&&p.every(function(x){return tokm(x,k);});});}
 function lev(a,b){if(Math.abs(a.length-b.length)>2)return 9;var p=[],i,j;for(j=0;j<=b.length;j++)p[j]=j;
  for(i=1;i<=a.length;i++){var c=[i];for(j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a.charAt(i-1)===b.charAt(j-1)?0:1));p=c;}return p[b.length];}
 function fix(tok,vocab){var b=key(tok);if(!/^[a-z]{4,}$/.test(b))return null;var lim=b.length<=6?1:2,best=null,bd=9;
  for(var w in vocab){if(w===b)return null;var d=lev(b,w);if(d<bd||(d===bd&&vocab[w]>vocab[best])){bd=d;best=w;}}
  return bd<=lim?best:null;}
 return {key:key,alts:alts,match:match,words:words,fix:fix};
})();
 try{window.XS=window.XS||XS;}catch(e){}
 /*r114*/function r114m(items,a1){var now=new Date();try{var q=/[?&]now=(\d{4})-(\d{2})-(\d{2})/.exec(location.search);if(q)now=new Date(+q[1],+q[2]-1,+q[3],12);}catch(e){}var L={"octomore-151":"日、韓、港、澳籍顧客限定　單瓶 95 折／2 瓶 9 折","octomore":"日、韓、港、澳籍顧客限定　單瓶 95 折／2 瓶 9 折","caperdonich-25y":"","caperdonich-30y":"","glenkeith-25y":"","glenlivet-groundbreaker-ch1":"任 2 瓶 85 折","dalmore-19y":"","craigellachie-13y":"任 2 瓶 85 折","jadot-pommard-commaraine-2017":"","jadot-pouilly-fuisse-2024":"","jadot-chablis-2025":"","jadot-couvent-jacobins-2023":"","vcp-lgd-2015":"任 2 瓶 每瓶折 300 元"},C={"c2732702000950":"單一促銷價 NT$320","c2732702001180":"單一促銷價 NT$320","c2732702111350":"單一促銷價 NT$320","c2732702111720":"單一促銷價 NT$320","c2734708100030":"單一促銷價 NT$320","c2734708100080":"單一促銷價 NT$320","c2734708100020":"單一促銷價 NT$320","c2734708100010":"單一促銷價 NT$230","c2734708100120":"單一促銷價 NT$230","c2734708100050":"單一促銷價 NT$230","c2734708100100":"單一促銷價 NT$230","c2732705000360":"滿$1,200 贈送乙個 GWP Kinder Mix G144 Koala 絨毛玩偶（2792705000330）","c2732705000690":"滿$1,200 贈送乙個 GWP Kinder Mix G144 Koala 絨毛玩偶（2792705000330）","c2732705000710":"滿$1,200 贈送乙個 GWP Kinder Mix G144 Koala 絨毛玩偶（2792705000330）","c2732705000470":"滿$1,200 贈送乙個 GWP Kinder Mix G144 Koala 絨毛玩偶（2792705000330）","c2732705000510":"滿$1,200 贈送乙個 GWP Kinder Mix G144 Koala 絨毛玩偶（2792705000330）","c2732705000720":"滿$1,200 贈送乙個 GWP Kinder Mix G144 Koala 絨毛玩偶（2792705000330）","c2732705000490":"滿$1,200 贈送乙個 GWP Kinder Mix G144 Koala 絨毛玩偶（2792705000330）","c2732705000750":"滿$1,200 贈送乙個 GWP Kinder Mix G144 Koala 絨毛玩偶（2792705000330）","c2732705000800":"滿$1,200 贈送乙個 GWP Kinder Mix G144 Koala 絨毛玩偶（2792705000330）","c2732705000810":"滿$1,200 贈送乙個 GWP Kinder Mix G144 Koala 絨毛玩偶（2792705000330）","c2732705000820":"滿$1,200 贈送乙個 GWP Kinder Mix G144 Koala 絨毛玩偶（2792705000330）","c2732705000020":"","c2732705000430":"滿$1,200 贈送乙個 GWP Kinder Mix G144 Koala 絨毛玩偶（2792705000330）","c2734708200050":"任 2 件 85 折／任 3 件 8 折","c2732767000340":"任 2 件 85 折／任 3 件 8 折","c2732707600120":"單一促銷價 NT$320","c2732707600130":"單一促銷價 NT$320","c2732707600140":"","c2732702111450":"單一促銷價 NT$280","c2732702111630":"單一促銷價 NT$280","c2732713001220":"任 2 件 7 折／任 3 件 65 折","c2735713000010":"","c2735713000020":"","c2735713000030":"","c2732713001120":"","c2732713001130":"","c2732753000830":"任 2 件 7 折／任 3 件 65 折","c2734753000020":"任 2 件 7 折／任 3 件 65 折","c2732753000880":"任 2 件 7 折／任 3 件 65 折","c2732753001020":"任 2 件 7 折／任 3 件 65 折","c2732753001030":"任 2 件 7 折／任 3 件 65 折","c2732753001050":"任 2 件 7 折／任 3 件 65 折","c2734753000040":"任 2 件 7 折／任 3 件 65 折","c2732709200020":"任 2 件 85 折／任 3 件 75 折","c2732709200040":"任 2 件 85 折／任 3 件 75 折","c2732709100010":"","c2732709200030":"任 2 件 85 折／任 3 件 75 折","c2732709200010":"任 2 件 85 折／任 3 件 75 折","c2732895000940":"","c2732895000350":"","c2732895000910":"","c2732895000920":"任 2 件 85 折／任 3 件 75 折","c2732895000980":"任 2 件 85 折／任 3 件 75 折","c2732895001020":"","c2732767000360":"","c2732895001000":"任 2 件 85 折／任 3 件 75 折","c2732895001010":"任 2 件 85 折／任 3 件 75 折","c2735705000030":"滿$1,200 贈送乙個 GWP Kinder Mix G144 Koala 絨毛玩偶（2792705000330）","c2735705000040":"滿$1,200 贈送乙個 GWP Kinder Mix G144 Koala 絨毛玩偶（2792705000330）","c2735705000050":"滿$1,200 贈送乙個 GWP Kinder Mix G144 Koala 絨毛玩偶（2792705000330）","c2732702111980":"單一促銷價 NT$320","c2731710200050":"單一促銷價 NT$85","c2731702000090":"滿$600 贈送乙個 GWP HR-HARDCASE SLING BAG（2792707600030）／滿$1,200 贈送乙個 GWP HR-14-INCH SUITCASE（2792707600040）或 HR-HERSHEY'S BEACH TOWEL（2792707600050）","c2731702000100":"滿$600 贈送乙個 GWP HR-HARDCASE SLING BAG（2792707600030）／滿$1,200 贈送乙個 GWP HR-14-INCH SUITCASE（2792707600040）或 HR-HERSHEY'S BEACH TOWEL（2792707600050）"};var DD={"c2732708400100": "任 2 件 85 折", "c2732708400070": "任 2 件 85 折", "c2732702111600": "任 2 件 85 折", "c2732702111610": "任 2 件 85 折", "c2732708400090": "任 2 件 85 折", "c2732702000950": "單一促銷價 NT$320", "c2732702001180": "單一促銷價 NT$320", "c2732702111350": "單一促銷價 NT$320", "c2732702111720": "單一促銷價 NT$320", "c2732707300280": "任 2 件 7 折／任 3 件 65 折", "c2732707300270": "任 2 件 7 折／任 3 件 65 折", "c2732707300190": "任 2 件 85 折／任 3 件 8 折", "c2732707300200": "任 2 件 85 折／任 3 件 8 折", "c2732707300090": "任 2 件 85 折／任 3 件 75 折", "c2732707300140": "任 2 件 85 折／任 3 件 75 折", "c2732707300060": "任 2 件 85 折／任 3 件 75 折", "c2732707300070": "任 2 件 85 折／任 3 件 75 折", "c2732707300210": "任 2 件 85 折／任 3 件 75 折", "c2732707300120": "任 2 件 85 折／任 3 件 75 折", "c2732707300130": "任 2 件 85 折／任 3 件 75 折", "c2732707300150": "任 2 件 85 折／任 3 件 75 折", "c2732707300160": "任 2 件 85 折／任 3 件 75 折", "c2732707300170": "任 2 件 85 折／任 3 件 75 折", "c2732744100020": "任 2 件 85 折／任 3 件 75 折", "c2732744100030": "任 2 件 85 折／任 3 件 75 折", "c2731702000170": "單一促銷價 NT$530", "c2734708100090": "單一促銷價 NT$460", "c2731702000190": "單一促銷價 NT$370", "c2734708100140": "單一促銷價 NT$370", "c2734708100070": "單一促銷價 NT$400", "c2734708100030": "單一促銷價 NT$320", "c2734708100080": "單一促銷價 NT$320", "c2734708100020": "單一促銷價 NT$320", "c2734708100010": "單一促銷價 NT$230", "c2734708100120": "單一促銷價 NT$230", "c2734708100050": "單一促銷價 NT$230", "c2734708100100": "單一促銷價 NT$230", "c2734735000010": "任 2 件 85 折／任 3 件 8 折", "c2734735000020": "任 2 件 85 折／任 3 件 8 折", "c2732705000360": "滿$1,200 贈送乙個 GWP Kinder Mix G144 Koala 絨毛玩偶（2792705000330）", "c2732705000690": "滿$1,200 贈送乙個 GWP Kinder Mix G144 Koala 絨毛玩偶（2792705000330）", "c2732705000710": "滿$1,200 贈送乙個 GWP Kinder Mix G144 Koala 絨毛玩偶（2792705000330）", "c2732705000470": "滿$1,200 贈送乙個 GWP Kinder Mix G144 Koala 絨毛玩偶（2792705000330）", "c2732705000510": "滿$1,200 贈送乙個 GWP Kinder Mix G144 Koala 絨毛玩偶（2792705000330）", "c2732705000720": "滿$1,200 贈送乙個 GWP Kinder Mix G144 Koala 絨毛玩偶（2792705000330）", "c2732705000490": "滿$1,200 贈送乙個 GWP Kinder Mix G144 Koala 絨毛玩偶（2792705000330）", "c2732705000750": "滿$1,200 贈送乙個 GWP Kinder Mix G144 Koala 絨毛玩偶（2792705000330）", "c2732705000800": "滿$1,200 贈送乙個 GWP Kinder Mix G144 Koala 絨毛玩偶（2792705000330）", "c2732705000810": "滿$1,200 贈送乙個 GWP Kinder Mix G144 Koala 絨毛玩偶（2792705000330）", "c2732705000820": "滿$1,200 贈送乙個 GWP Kinder Mix G144 Koala 絨毛玩偶（2792705000330）", "c2732705000020": "單一促銷價 NT$340", "c2732705000430": "滿$1,200 贈送乙個 GWP Kinder Mix G144 Koala 絨毛玩偶（2792705000330）", "c2732706011490": "滿$2,200 贈送乙個 GWP Godiva Keychain Blind Box（隨機，2792760009530）或 GWP XMAS 6PCS TIN（2792706009710）", "c2732706011480": "滿$2,200 贈送乙個 GWP Godiva Keychain Blind Box（隨機，2792760009530）或 GWP XMAS 6PCS TIN（2792706009710）", "c2732706011740": "滿$2,200 贈送乙個 GWP Godiva Keychain Blind Box（隨機，2792760009530）或 GWP XMAS 6PCS TIN（2792706009710）", "c2732706011960": "滿$2,200 贈送乙個 GWP Godiva Keychain Blind Box（隨機，2792760009530）或 GWP XMAS 6PCS TIN（2792706009710）", "c2732706011660": "滿$2,200 贈送乙個 GWP Godiva Keychain Blind Box（隨機，2792760009530）或 GWP XMAS 6PCS TIN（2792706009710）", "c2732706012010": "滿$2,200 贈送乙個 GWP Godiva Keychain Blind Box（隨機，2792760009530）或 GWP XMAS 6PCS TIN（2792706009710）", "c2732706012020": "滿$2,200 贈送乙個 GWP Godiva Keychain Blind Box（隨機，2792760009530）或 GWP XMAS 6PCS TIN（2792706009710）", "c2732706012000": "滿$2,200 贈送乙個 GWP Godiva Keychain Blind Box（隨機，2792760009530）或 GWP XMAS 6PCS TIN（2792706009710）", "c2732706011990": "滿$2,200 贈送乙個 GWP Godiva Keychain Blind Box（隨機，2792760009530）或 GWP XMAS 6PCS TIN（2792706009710）", "c2732706009980": "任 2 件 85 折", "c2732706011650": "任 2 件 85 折", "c2732706011670": "任 2 件 85 折", "c2732706011680": "任 2 件 85 折", "c2732706011730": "任 2 件 85 折", "c2732706009960": "任 2 件 85 折", "c2732706009970": "任 2 件 85 折", "c2732706011890": "任 2 件 85 折", "c2732706011640": "任 2 件 85 折", "c2732706010270": "任 2 件 85 折", "c2732706011900": "任 2 件 85 折", "c2732706011910": "任 2 件 85 折", "c2732706010250": "任 2 件 85 折", "c2732706010260": "任 2 件 85 折", "c2732706011920": "任 2 件 85 折", "c2732706011290": "任 2 件 85 折", "c2732706011870": "單一促銷價 NT$660", "c2732708000040": "", "c2732708000640": "任 2 件 85 折", "c2731702000120": "單一促銷價 NT$480", "c2734708200020": "單一促銷價 NT$480", "c2734708200030": "單一促銷價 NT$480", "c2734708200050": "任 2 件 85 折／任 3 件 8 折", "c2732767000330": "任 2 件 85 折／任 3 件 8 折", "c2732767000340": "任 2 件 85 折／任 3 件 8 折", "c2732707600150": "單一促銷價 NT$520", "c2732707600160": "單一促銷價 NT$520", "c2732707600120": "單一促銷價 NT$320", "c2732707600130": "單一促銷價 NT$320", "c2732707600140": "", "c2732702111450": "單一促銷價 NT$280", "c2732702111630": "單一促銷價 NT$280", "c2732713000040": "任 2 件 85 折／任 3 件 75 折", "c2732713001260": "任 2 件 85 折／任 3 件 75 折", "c2732713001220": "任 2 件 7 折／任 3 件 65 折", "c2732713000190": "任 2 件 85 折／任 3 件 75 折", "c2732713000820": "任 2 件 85 折／任 3 件 75 折", "c2732713001190": "任 2 件 85 折／任 3 件 75 折", "c2732713000330": "任 2 件 85 折／任 3 件 75 折", "c2732713001230": "任 2 件 85 折／任 3 件 75 折", "c2732713001330": "任 2 件 85 折／任 3 件 75 折", "c2732713001090": "任 2 件 85 折／任 3 件 8 折", "c2732713001100": "任 2 件 85 折／任 3 件 8 折", "c2735713000010": "任 2 件 85 折", "c2735713000020": "任 2 件 85 折", "c2735713000030": "任 2 件 85 折", "c2732713000010": "任 2 件 85 折／任 3 件 8 折", "c2732713000020": "任 2 件 85 折／任 3 件 8 折", "c2732713001310": "", "c2732713001320": "", "c2732713001340": "", "c2732713000790": "", "c2732713000800": "", "c2732713001120": "", "c2732713001130": "", "c2732702001000": "任 2 件 85 折", "c2732702001010": "任 2 件 85 折", "c2732702001020": "任 2 件 85 折", "c2732702111310": "任 2 件 85 折", "c2732702111870": "", "c2735702000030": "任 2 件 85 折／任 3 件 75 折", "c2735702000020": "任 2 件 85 折／任 3 件 75 折", "c2732753001010": "", "c2732753000830": "任 2 件 85 折／任 3 件 75 折", "c2734753000020": "任 2 件 85 折／任 3 件 75 折", "c2732753000880": "任 2 件 85 折／任 3 件 75 折", "c2732753001020": "任 2 件 85 折／任 3 件 75 折", "c2732753001030": "", "c2732753001050": "任 2 件 85 折／任 3 件 75 折", "c2734753000040": "任 2 件 85 折／任 3 件 75 折", "c2732702111910": "任 2 件 7 折／任 3 件 65 折", "c2732702111920": "任 2 件 7 折／任 3 件 65 折", "c2732702111930": "任 2 件 7 折／任 3 件 65 折", "c2735702000010": "任 2 件 85 折／任 3 件 75 折", "c2732715006510": "任 2 件 85 折／任 3 件 75 折", "c2732715006520": "任 2 件 85 折／任 3 件 75 折", "c2735715000030": "任 2 件 7 折／任 3 件 65 折", "c2735715000040": "任 2 件 7 折／任 3 件 65 折", "c2732715000730": "任 2 件 85 折／任 3 件 75 折", "c2732715006560": "滿$500 贈送乙個 GWP NE-KITKAT DUFFLE BAG（2792715000290）", "c2732715006570": "滿$500 贈送乙個 GWP NE-KITKAT DUFFLE BAG（2792715000290）", "c2735702000090": "任 2 件 7 折／任 3 件 65 折", "c2735702000080": "任 2 件 85 折／任 3 件 75 折", "c2735702000100": "任 2 件 85 折／任 3 件 75 折", "c2732702111780": "任 2 件 85 折／任 3 件 8 折", "c2732702111790": "任 2 件 85 折／任 3 件 8 折", "c2732702111800": "任 2 件 85 折／任 3 件 8 折", "c2735707800010": "任 2 件 7 折／任 3 件 65 折", "c2735707800020": "任 2 件 7 折／任 3 件 65 折", "c2735707800030": "任 2 件 7 折／任 3 件 65 折", "c2735707800040": "任 2 件 7 折／任 3 件 65 折", "c2732707900020": "任 2 件 85 折／任 3 件 75 折", "c2732709700010": "任 2 件 85 折／任 3 件 75 折", "c2732709200020": "任 2 件 85 折／任 3 件 75 折", "c2732709200040": "", "c2732709100010": "", "c2734709200010": "任 2 件 85 折／任 3 件 75 折", "c2732709200030": "任 2 件 85 折／任 3 件 75 折", "c2732709200010": "任 2 件 85 折／任 3 件 75 折", "c2733709200010": "任 2 件 85 折／任 3 件 8 折", "c2733709200030": "任 2 件 85 折／任 3 件 8 折", "c2732702111940": "任 2 件 7 折／任 3 件 65 折", "c2731710200020": "單一促銷價 NT$85", "c2731710200030": "單一促銷價 NT$85", "c2731710200040": "單一促銷價 NT$85", "c197310": "", "c2732895001110": "", "c2732895001100": "", "c2732895000360": "", "c2732895000710": "", "c2732895000540": "", "c2732895000940": "", "c2732895000370": "", "c2732895000660": "", "c2732895000350": "", "c2732895000910": "", "c2732895000920": "任 2 件 85 折／任 3 件 75 折", "c2732895000980": "任 2 件 85 折／任 3 件 75 折", "c2732895001020": "", "c2732953000380": "", "c2732710600140": "單一促銷價 NT$115", "c2732710600010": "單一促銷價 NT$115", "c2732710600060": "單一促銷價 NT$115", "c2732710600090": "單一促銷價 NT$115", "c2735708500010": "", "c2732706009760": "滿$2,200 贈送乙個 GWP Godiva Keychain Blind Box（隨機，2792760009530）或 GWP XMAS 6PCS TIN（2792706009710）", "c2732706011710": "滿$2,200 贈送乙個 GWP Godiva Keychain Blind Box（隨機，2792760009530）或 GWP XMAS 6PCS TIN（2792706009710）", "c2732702111950": "", "c2732702111960": "", "c2732744100010": "單一促銷價 NT$700", "c2732713001250": "", "c2732713001270": "", "c2732713001290": "", "c2732713001300": "", "c2732708000560": "任 2 件 7 折／任 3 件 65 折", "c2732708000590": "任 2 件 7 折／任 3 件 65 折", "c2732708000610": "任 2 件 7 折／任 3 件 65 折", "c2735702000110": "任 2 件 85 折／任 3 件 75 折", "c2732713001080": "", "c2733482100010": "任 2 件 85 折／任 3 件 8 折", "c2733482100020": "任 2 件 85 折／任 3 件 8 折", "c2732707300300": "任 2 件 85 折／任 3 件 75 折", "c2732707300310": "任 2 件 85 折／任 3 件 75 折", "c2732767000360": "", "c2732895000930": "任 2 件 85 折", "c2732895000970": "任 2 件 85 折", "c2732895000990": "任 2 件 85 折", "c2732895001000": "任 2 件 85 折／任 3 件 75 折", "c2732895001010": "任 2 件 85 折／任 3 件 75 折", "c2735705000030": "滿$1,200 贈送乙個 GWP Kinder Mix G144 Koala 絨毛玩偶（2792705000330）", "c2735705000040": "滿$1,200 贈送乙個 GWP Kinder Mix G144 Koala 絨毛玩偶（2792705000330）", "c2735705000050": "滿$1,200 贈送乙個 GWP Kinder Mix G144 Koala 絨毛玩偶（2792705000330）", "c2732702111980": "單一促銷價 NT$320", "c2731710200050": "單一促銷價 NT$85", "c2731702000090": "滿$600 贈送乙個 GWP HR-HARDCASE SLING BAG（2792707600030）／滿$1,200 贈送乙個 GWP HR-14-INCH SUITCASE（2792707600040）或 HR-HERSHEY'S BEACH TOWEL（2792707600050）", "c2731702000100": "滿$600 贈送乙個 GWP HR-HARDCASE SLING BAG（2792707600030）／滿$1,200 贈送乙個 GWP HR-14-INCH SUITCASE（2792707600040）或 HR-HERSHEY'S BEACH TOWEL（2792707600050）", "c2732704200000": "", "c2732704200010": "", "c2732704200020": "", "c2732704200030": "", "c2732704200040": "", "c2732704200050": "", "c2732704200060": "", "c2732711000000": "", "c2732711000040": "", "c2732711000230": "", "c2732713001070": "任 2 件 85 折", "c2724730100230": "單一促銷價 NT$330", "c2735730100410": "單一促銷價 NT$330"};var JJ={"c2724730100230": "單一促銷價 NT$350", "c2735730100410": "單一促銷價 NT$350", "c2732708400100": "任 2 件 85 折", "c2732708400070": "任 2 件 85 折", "c2732702111600": "任 2 件 85 折", "c2732702111610": "任 2 件 85 折", "c2732708400090": "任 2 件 85 折", "c2732702000950": "單一促銷價 NT$320", "c2732702001180": "單一促銷價 NT$320", "c2732702111350": "單一促銷價 NT$320", "c2732702111720": "單一促銷價 NT$320", "c2732707300280": "任 2 件 7 折／任 3 件 65 折", "c2732707300270": "任 2 件 7 折／任 3 件 65 折", "c2732707300190": "任 2 件 85 折／任 3 件 8 折", "c2732707300200": "任 2 件 85 折／任 3 件 8 折", "c2732707300090": "任 2 件 85 折／任 3 件 8 折", "c2732707300140": "任 2 件 85 折／任 3 件 8 折", "c2732707300060": "任 2 件 85 折／任 3 件 8 折", "c2732707300070": "任 2 件 85 折／任 3 件 8 折", "c2732707300210": "任 2 件 85 折／任 3 件 8 折", "c2732707300120": "任 2 件 85 折／任 3 件 8 折", "c2732707300130": "任 2 件 85 折／任 3 件 8 折", "c2732707300150": "任 2 件 85 折／任 3 件 8 折", "c2732707300160": "任 2 件 85 折／任 3 件 8 折", "c2732707300170": "任 2 件 85 折／任 3 件 8 折", "c2732744100020": "任 2 件 85 折／任 3 件 75 折", "c2732744100030": "任 2 件 85 折／任 3 件 75 折", "c2731702000170": "單一促銷價 NT$520", "c2734708100090": "單一促銷價 NT$450", "c2731702000190": "單一促銷價 NT$360", "c2734708100140": "單一促銷價 NT$360", "c2734708100030": "單一促銷價 NT$320", "c2734708100080": "單一促銷價 NT$320", "c2734708100020": "單一促銷價 NT$320", "c2734708100010": "單一促銷價 NT$230", "c2734708100120": "單一促銷價 NT$230", "c2734708100050": "單一促銷價 NT$230", "c2734708100100": "單一促銷價 NT$230", "c2734735000010": "任 2 件 85 折／任 3 件 8 折", "c2734735000020": "任 2 件 85 折／任 3 件 8 折", "c2732705000360": "滿$1,200 贈送乙個 GWP Kinder Mix G144 Koala 絨毛玩偶", "c2732705000690": "滿$1,200 贈送乙個 GWP Kinder Mix G144 Koala 絨毛玩偶", "c2732705000710": "滿$1,200 贈送乙個 GWP Kinder Mix G144 Koala 絨毛玩偶", "c2732705000470": "滿$1,200 贈送乙個 GWP Kinder Mix G144 Koala 絨毛玩偶", "c2732705000510": "滿$1,200 贈送乙個 GWP Kinder Mix G144 Koala 絨毛玩偶", "c2732705000720": "滿$1,200 贈送乙個 GWP Kinder Mix G144 Koala 絨毛玩偶", "c2732705000490": "滿$1,200 贈送乙個 GWP Kinder Mix G144 Koala 絨毛玩偶", "c2732705000750": "滿$1,200 贈送乙個 GWP Kinder Mix G144 Koala 絨毛玩偶", "c2732705000800": "滿$1,200 贈送乙個 GWP Kinder Mix G144 Koala 絨毛玩偶", "c2732705000810": "滿$1,200 贈送乙個 GWP Kinder Mix G144 Koala 絨毛玩偶", "c2732705000820": "滿$1,200 贈送乙個 GWP Kinder Mix G144 Koala 絨毛玩偶", "c2732705000020": "單一促銷價 NT$340", "c2732705000430": "滿$1,200 贈送乙個 GWP Kinder Mix G144 Koala 絨毛玩偶", "c2732706011660": "滿$2,200 贈送乙個 GWP XMAS 6PCS TIN（聖誕 6 顆鐵盒）或 CN27 PWP TIN BOX MASTERPIECES 8PCS（新春 8 顆鐵盒）", "c2732706011960": "任 2 件 85 折", "c2732706011740": "任 2 件 85 折", "c2732706011480": "滿$2,200 贈送乙個 GWP XMAS 6PCS TIN（聖誕 6 顆鐵盒）或 CN27 PWP TIN BOX MASTERPIECES 8PCS（新春 8 顆鐵盒）", "c2732706011490": "滿$2,200 贈送乙個 GWP XMAS 6PCS TIN（聖誕 6 顆鐵盒）或 CN27 PWP TIN BOX MASTERPIECES 8PCS（新春 8 顆鐵盒）", "c2732706012010": "滿$2,200 贈送乙個 GWP XMAS 6PCS TIN（聖誕 6 顆鐵盒）或 CN27 PWP TIN BOX MASTERPIECES 8PCS（新春 8 顆鐵盒）", "c2732706012020": "滿$2,200 贈送乙個 GWP XMAS 6PCS TIN（聖誕 6 顆鐵盒）或 CN27 PWP TIN BOX MASTERPIECES 8PCS（新春 8 顆鐵盒）", "c2732706012000": "滿$2,200 贈送乙個 GWP XMAS 6PCS TIN（聖誕 6 顆鐵盒）或 CN27 PWP TIN BOX MASTERPIECES 8PCS（新春 8 顆鐵盒）", "c2732706011990": "滿$2,200 贈送乙個 GWP XMAS 6PCS TIN（聖誕 6 顆鐵盒）或 CN27 PWP TIN BOX MASTERPIECES 8PCS（新春 8 顆鐵盒）", "c2732706009980": "任 2 件 85 折", "c2732706011650": "任 2 件 85 折", "c2732706011670": "任 2 件 85 折", "c2732706011680": "任 2 件 85 折", "c2732706011730": "任 2 件 85 折", "c2732706009960": "任 2 件 85 折", "c2732706009970": "任 2 件 85 折", "c2732706011890": "任 2 件 85 折", "c2732706011640": "任 2 件 85 折", "c2732706010270": "滿$2,200 贈送乙個 GWP XMAS 6PCS TIN（聖誕 6 顆鐵盒）或 CN27 PWP TIN BOX MASTERPIECES 8PCS（新春 8 顆鐵盒）", "c2732706011900": "任 2 件 85 折", "c2732706011910": "任 2 件 85 折", "c2732706010250": "滿$2,200 贈送乙個 GWP XMAS 6PCS TIN（聖誕 6 顆鐵盒）或 CN27 PWP TIN BOX MASTERPIECES 8PCS（新春 8 顆鐵盒）", "c2732706010260": "滿$2,200 贈送乙個 GWP XMAS 6PCS TIN（聖誕 6 顆鐵盒）或 CN27 PWP TIN BOX MASTERPIECES 8PCS（新春 8 顆鐵盒）", "c2732706011920": "任 2 件 85 折", "c2732706011290": "滿$2,200 贈送乙個 GWP XMAS 6PCS TIN（聖誕 6 顆鐵盒）或 CN27 PWP TIN BOX MASTERPIECES 8PCS（新春 8 顆鐵盒）", "c2732706011870": "單一促銷價 NT$660", "c2732708000040": "任 2 件 85 折／任 3 件 8 折", "c2732708000640": "任 2 件 85 折", "c2731702000120": "單一促銷價 NT$480", "c2734708200020": "單一促銷價 NT$480", "c2734708200030": "單一促銷價 NT$480", "c2734708200050": "任 2 件 85 折／任 3 件 8 折", "c2732767000330": "任 2 件 85 折／任 3 件 8 折", "c2732767000340": "任 2 件 85 折／任 3 件 8 折", "c2732707600150": "單一促銷價 NT$520", "c2732707600160": "單一促銷價 NT$520", "c2732707600120": "單一促銷價 NT$320", "c2732707600130": "單一促銷價 NT$320", "c2732702111450": "單一促銷價 NT$280", "c2732702111630": "單一促銷價 NT$280", "c2732713001070": "任 2 件 85 折／任 3 件 75 折", "c2732713000040": "任 2 件 85 折／任 3 件 75 折", "c2732713001260": "任 2 件 85 折／任 3 件 75 折", "c2732713001220": "任 2 件 7 折／任 3 件 65 折", "c2732713000190": "任 2 件 85 折／任 3 件 75 折", "c2732713000820": "任 2 件 85 折／任 3 件 75 折", "c2732713001190": "任 2 件 85 折／任 3 件 75 折", "c2732713000330": "任 2 件 85 折／任 3 件 75 折", "c2732713001230": "任 2 件 85 折／任 3 件 75 折", "c2732713001330": "任 2 件 85 折／任 3 件 75 折", "c2732713001090": "任 2 件 85 折／任 3 件 8 折", "c2732713001100": "任 2 件 85 折／任 3 件 8 折", "c2735713000010": "任 2 件 85 折／任 3 件 8 折", "c2735713000020": "任 2 件 85 折／任 3 件 8 折", "c2735713000030": "任 2 件 85 折／任 3 件 8 折", "c2732713000010": "任 2 件 85 折／任 3 件 8 折", "c2732713000020": "任 2 件 85 折／任 3 件 8 折", "c2732713001340": "任 2 件 85 折", "c2732713000790": "任 2 件 85 折", "c2732713000800": "任 2 件 85 折", "c2732713001130": "任 2 件 85 折", "c2732702001000": "任 2 件 85 折", "c2732702001010": "單一促銷價 NT$145", "c2732702001020": "單一促銷價 NT$145", "c2732702111310": "單一促銷價 NT$145", "c2735702000030": "任 2 件 85 折／任 3 件 75 折", "c2735702000020": "任 2 件 85 折／任 3 件 75 折", "c2732753000830": "任 2 件 85 折／任 3 件 75 折", "c2734753000020": "任 2 件 85 折／任 3 件 75 折", "c2732753000880": "任 2 件 85 折／任 3 件 75 折", "c2732753001020": "任 2 件 85 折／任 3 件 75 折", "c2732753001050": "任 2 件 85 折／任 3 件 75 折", "c2734753000040": "任 2 件 85 折／任 3 件 75 折", "c2732702111910": "任 2 件 7 折／任 3 件 65 折", "c2732702111920": "任 2 件 7 折／任 3 件 65 折", "c2732702111930": "任 2 件 7 折／任 3 件 65 折", "c2735702000010": "任 2 件 85 折／任 3 件 75 折", "c2732715006510": "任 2 件 85 折／任 3 件 75 折", "c2732715006520": "任 2 件 85 折／任 3 件 75 折", "c2735702000090": "任 2 件 7 折／任 3 件 65 折", "c2735702000080": "任 2 件 85 折／任 3 件 75 折", "c2735702000100": "任 2 件 85 折／任 3 件 75 折", "c2732702111780": "任 2 件 85 折／任 3 件 8 折", "c2732702111790": "任 2 件 85 折／任 3 件 8 折", "c2732702111800": "任 2 件 85 折／任 3 件 8 折", "c2732707900020": "任 2 件 85 折／任 3 件 75 折", "c2732709700010": "任 2 件 85 折／任 3 件 75 折", "c2732709200020": "任 2 件 85 折／任 3 件 75 折", "c2734709200010": "任 2 件 85 折／任 3 件 75 折", "c2732709200030": "任 2 件 85 折／任 3 件 75 折", "c2732709200010": "任 2 件 85 折／任 3 件 75 折", "c2733709200010": "任 2 件 85 折／任 3 件 8 折", "c2733709200030": "任 2 件 85 折／任 3 件 8 折", "c2732702111940": "任 2 件 7 折／任 3 件 65 折", "c2731710200020": "單一促銷價 NT$85", "c2731710200030": "單一促銷價 NT$85", "c2731710200040": "單一促銷價 NT$85", "c2732895001110": "單一促銷價 NT$1,240", "c2732895001100": "單一促銷價 NT$650", "c2732895000920": "任 2 件 85 折／任 3 件 75 折", "c2732895000980": "任 2 件 85 折／任 3 件 75 折", "c2732710600140": "單一促銷價 NT$110", "c2732710600010": "單一促銷價 NT$110", "c2732710600060": "單一促銷價 NT$110", "c2732710600090": "單一促銷價 NT$110", "c2732706009760": "滿$2,200 贈送乙個 GWP XMAS 6PCS TIN（聖誕 6 顆鐵盒）或 CN27 PWP TIN BOX MASTERPIECES 8PCS（新春 8 顆鐵盒）", "c2732706011710": "任 2 件 85 折", "c2732744100010": "單一促銷價 NT$700", "c2735702000110": "任 2 件 85 折／任 3 件 75 折", "c2733482100010": "任 2 件 7 折／任 3 件 65 折", "c2733482100020": "任 2 件 7 折／任 3 件 65 折", "c2732895000930": "任 2 件 85 折", "c2732895000990": "任 2 件 85 折", "c2732895001000": "任 2 件 85 折／任 3 件 75 折", "c2732895001010": "任 2 件 85 折／任 3 件 75 折", "c2735705000030": "滿$1,200 贈送乙個 GWP Kinder Mix G144 Koala 絨毛玩偶", "c2735705000040": "滿$1,200 贈送乙個 GWP Kinder Mix G144 Koala 絨毛玩偶", "c2735705000050": "滿$1,200 贈送乙個 GWP Kinder Mix G144 Koala 絨毛玩偶", "c2732702111980": "單一促銷價 NT$320", "c2731710200050": "單一促銷價 NT$85", "c2731702000090": "滿$600 贈送乙個 GWP HR-HARDCASE SLING BAG／滿$1,200 贈送乙個 GWP HR-14-INCH SUITCASE或 HR-HERSHEY'S BEACH TOWEL", "c2731702000100": "滿$600 贈送乙個 GWP HR-HARDCASE SLING BAG／滿$1,200 贈送乙個 GWP HR-14-INCH SUITCASE或 HR-HERSHEY'S BEACH TOWEL", "c2732733000230": "滿$800 贈送乙個 GWP Cona's 覆膜提袋", "c2732733000180": "滿$800 贈送乙個 GWP Cona's 覆膜提袋", "c2732733000190": "滿$800 贈送乙個 GWP Cona's 覆膜提袋", "c2732733000200": "滿$800 贈送乙個 GWP Cona's 覆膜提袋", "c2732733000210": "滿$800 贈送乙個 GWP Cona's 覆膜提袋", "c2732733000220": "滿$800 贈送乙個 GWP Cona's 覆膜提袋", "c2732733000290": "滿$800 贈送乙個 GWP Cona's 覆膜提袋", "c2732733000300": "滿$800 贈送乙個 GWP Cona's 覆膜提袋", "c2735733000040": "滿$800 贈送乙個 GWP Cona's 覆膜提袋", "c2732706011820": "滿$2,200 贈送乙個 GWP XMAS 6PCS TIN（聖誕 6 顆鐵盒）或 CN27 PWP TIN BOX MASTERPIECES 8PCS（新春 8 顆鐵盒）", "c2732706011830": "滿$2,200 贈送乙個 GWP XMAS 6PCS TIN（聖誕 6 顆鐵盒）或 CN27 PWP TIN BOX MASTERPIECES 8PCS（新春 8 顆鐵盒）", "c2732706011840": "滿$2,200 贈送乙個 GWP XMAS 6PCS TIN（聖誕 6 顆鐵盒）或 CN27 PWP TIN BOX MASTERPIECES 8PCS（新春 8 顆鐵盒）", "c2732706011850": "滿$2,200 贈送乙個 GWP XMAS 6PCS TIN（聖誕 6 顆鐵盒）或 CN27 PWP TIN BOX MASTERPIECES 8PCS（新春 8 顆鐵盒）", "c2732706011860": "滿$2,200 贈送乙個 GWP XMAS 6PCS TIN（聖誕 6 顆鐵盒）或 CN27 PWP TIN BOX MASTERPIECES 8PCS（新春 8 顆鐵盒）", "c2732706011880": "滿$2,200 贈送乙個 GWP XMAS 6PCS TIN（聖誕 6 顆鐵盒）或 CN27 PWP TIN BOX MASTERPIECES 8PCS（新春 8 顆鐵盒）", "c2732706011980": "滿$2,200 贈送乙個 GWP XMAS 6PCS TIN（聖誕 6 顆鐵盒）或 CN27 PWP TIN BOX MASTERPIECES 8PCS（新春 8 顆鐵盒）", "c2732706011590": "滿$2,200 贈送乙個 GWP XMAS 6PCS TIN（聖誕 6 顆鐵盒）或 CN27 PWP TIN BOX MASTERPIECES 8PCS（新春 8 顆鐵盒）", "c2724706000150": "滿$2,200 贈送乙個 GWP XMAS 6PCS TIN（聖誕 6 顆鐵盒）或 CN27 PWP TIN BOX MASTERPIECES 8PCS（新春 8 顆鐵盒）", "c2724706000170": "滿$2,200 贈送乙個 GWP XMAS 6PCS TIN（聖誕 6 顆鐵盒）或 CN27 PWP TIN BOX MASTERPIECES 8PCS（新春 8 顆鐵盒）", "c2724706000160": "滿$2,200 贈送乙個 GWP XMAS 6PCS TIN（聖誕 6 顆鐵盒）或 CN27 PWP TIN BOX MASTERPIECES 8PCS（新春 8 顆鐵盒）", "c2732753001060": "任 2 件 85 折／任 3 件 75 折", "c2732753001070": "任 2 件 85 折／任 3 件 75 折", "c2732708000630": "任 2 件 85 折／任 3 件 8 折"};/*r448*/var pre=now<new Date(2026,10,1),nov=!pre&&now<new Date(2026,11,1),dec=now>=new Date(2026,11,1)&&now<new Date(2027,0,1);if(a1&&now>=new Date(2027,0,1)&&now<new Date(2027,1,1))items=items.filter(function(x){return !(x.s==="a"&&/^[cw]:/.test(x.i));}).concat(a1);items.forEach(function(x){/*r481*/if(now>=new Date(2027,0,1)&&now<new Date(2027,1,1)&&x.s==="w"&&({"glenmorangie-12y-original-1l": "任 2 瓶 85 折", "kavalan-vinho-1l-goat-2027": "日、韓、港、澳籍顧客限定　單瓶 95 折／2 瓶 9 折"})[x.i])x.m=({"glenmorangie-12y-original-1l": "任 2 瓶 85 折", "kavalan-vinho-1l-goat-2027": "日、韓、港、澳籍顧客限定　單瓶 95 折／2 瓶 9 折"})[x.i];/*/r481*/if(now>=new Date(2027,1,1)&&x.s==="w"&&x.m&&!/紅標/.test(x.m))x.m="";if(pre&&x.s==="w"&&x.i in L)x.m=L[x.i];if(nov&&x.s==="c"&&x.i in C)x.m=C[x.i];if(dec&&x.s==="c"&&x.i in DD)x.m=DD[x.i];if(now>=new Date(2027,0,1)&&x.s==="c")x.m=now<new Date(2027,1,1)?JJ[x.i]||"":"";});return items;}/*/r114*/
 var SIDX=null, SLOAD=null, SCAT='all', SVOC=null, SN=null;
 var SURL='https://xsos32-design.github.io/dutyliquorwiki/search.json';
 /* r36 全站統一搜尋：酒、巧克力、活動、品牌、產區桶型、頁面工具 */
 var TYPN={w:'酒',c:'巧克力',a:'活動',b:'品牌',r:'產區',g:'頁面'}, TYPO={w:0,c:0,b:1,r:1,a:2,g:3};
 var CATS=[['all','全部'],['w','酒'],['c','巧克力'],['a','活動'],['br','品牌・產區'],['g','頁面']];
 var QUICK=['麥卡倫','Godiva','滿額贈','任 2 件','雪莉桶','艾雷島','送禮'];
 function norm(t){ return XS.key(t); }
 function loadIdx(){
  if(SIDX) return Promise.resolve(SIDX);
  if(!SLOAD) SLOAD=fetch(SURL,{cache:'no-cache'}).then(function(r){return r.json();}).then(function(j){
    SN=j.n||null;
    SIDX=r114m(j.items,j.a1).map(function(x){ x.k=norm([x.u||'',x.n,x.e,x.c,x.q,x.s==='w'||x.s==='c'?'':x.m,(x.s==='w'?x.i:'')].join(' ')); x.kn=norm((x.n||'')+' '+(x.e||'')); return x; }); return SIDX; });
  return SLOAD;
 }
 function esc(t){ return String(t==null?'':t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];}); }
 function hintTxt(){ return SN?('酒類 '+N_W+' 支・巧克力 '+N_C+' 項・活動 '+SN.a+'・品牌 '+SN.b+'・產區桶型 '+SN.r+'・頁面 '+SN.g+'。打字就出現，按 Enter 直接開第一筆。')
   :('酒類 '+N_W+' 支＋巧克力 '+N_C+' 項，也找得到活動、品牌、產區與頁面。打字就出現，按 Enter 直接開第一筆。'); }
 function recent(){ try{ return JSON.parse(localStorage.getItem('xwsRecent')||'[]'); }catch(e){ return []; } }
 function remember(t){ t=String(t||'').trim(); if(!t) return; try{ var r=recent().filter(function(x){return x!==t;}); r.unshift(t); localStorage.setItem('xwsRecent',JSON.stringify(r.slice(0,8))); }catch(e){} }
 function inCat(x,c){ c=c||SCAT; if(c==='all') return true; if(c==='br') return x.s==='b'||x.s==='r'; return x.s===c; }
 function sbuild(){
  var o=document.getElementById('xws'); if(o) return o;
  o=document.createElement('div'); o.id='xws'; o.setAttribute('role','dialog'); o.setAttribute('aria-label','全站搜尋');
  o.innerHTML='<div class="xwbx"><div class="xwrow"><input id="xwsq" type="search" enterkeyhint="search" autocomplete="off" placeholder="搜酒、巧克力、活動、品牌、產區…"><button type="button" class="xwx" aria-label="關閉搜尋">關閉</button></div>'
   +'<div class="xwmode" role="tablist"><button type="button" data-m="all" class="on" role="tab">找商品・品牌・活動</button><button type="button" data-m="find" role="tab">在卡片裡找字</button></div>'
   +'<div class="xwseg">'+CATS.map(function(c,i){return '<button type="button" data-c="'+c[0]+'"'+(i?'':' class="on"')+'>'+c[1]+'<em></em></button>';}).join('')+'</div>'
   +'<div class="xwhint" id="xwsh"></div><button type="button" class="xwfgo" id="xwfgo" disabled>先打字，再按這裡</button><div id="xwsr"></div></div>';
  document.body.appendChild(o);
  var q=o.querySelector('#xwsq');
  var _st=0;function srunL(){clearTimeout(_st);_st=0;srun();}
  q.addEventListener('input',function(e){ if(e.isComposing) return; clearTimeout(_st); _st=setTimeout(srunL,90); });
  q.addEventListener('compositionend',function(){ clearTimeout(_st); _st=setTimeout(srunL,30); });
  q.addEventListener('keydown',function(e){ if(e.key==='Enter'&&_st){ srunL(); } if(e.key==='Enter'){ if(SMODE==='find'){ e.preventDefault(); sfind(); return; } var f=o.querySelector('#xwsr a.xwr'); if(f){ e.preventDefault(); f.click(); } } });
  [].forEach.call(o.querySelectorAll('.xwmode button'),function(b){ b.addEventListener('click',function(){ smode(b.getAttribute('data-m')); q.focus(); }); });
  o.querySelector('#xwfgo').addEventListener('click',sfind);
  o.querySelector('.xwx').addEventListener('click',sclose);
  o.addEventListener('click',function(e){ if(e.target===o) sclose(); });
  [].forEach.call(o.querySelectorAll('.xwseg button'),function(b){ b.addEventListener('click',function(){
   SCAT=b.getAttribute('data-c'); [].forEach.call(o.querySelectorAll('.xwseg button'),function(x){x.classList.toggle('on',x===b);}); srun(); }); });
  /*r498fn*/function hjump(h){ /* 搜尋視窗自己佔的那一筆歷史，直接換成要去的地方：不用先退一步再往前 */
  var s=history.state; if(!(s&&s.xwb&&s.p&&s.L&&s.L[s.L.length-1]==='search'))return false;
  try{history.replaceState(null,'',location.pathname+location.search+h);}catch(e){return false;}
  var ev;try{ev=new HashChangeEvent('hashchange');}catch(x){ev=document.createEvent('Event');ev.initEvent('hashchange',true,true);}window.dispatchEvent(ev);return true; }
  o.addEventListener('click',function(e){
   var ch=e.target.closest?e.target.closest('.xwchip'):null;
   if(ch){ e.preventDefault(); q.value=ch.getAttribute('data-q'); srun(); q.focus(); return; }
   var a=e.target.closest?e.target.closest('a.xwr'):null; if(!a) return;
   remember(q.value);
   var id=a.getAttribute('data-id'), site=a.getAttribute('data-s');
   var here=(site==='w'&&CUR==='wiki')||(site==='c'&&CUR==='choc')||(site==='b'&&/^c:/.test(id)&&CUR==='choc');
   if(here && window.__goCard && document.getElementById(id.replace(/^c:/,''))){ e.preventDefault(); e.stopPropagation(); /*r498go*/var cid=id.replace(/^c:/,''); sclose(); if(!hjump('#'+cid))window.__goCard(cid); setTimeout(function(){var c=document.getElementById(cid);if(c&&c.offsetParent!==null&&window.__xwPin)window.__xwPin(c);},150); return; }
   /*r345hash*/try{ var U=new URL(a.href); if(U.pathname===location.pathname && U.hash){ e.preventDefault(); e.stopPropagation(); sclose(); /*r498hash*/var hh=U.hash,dn2=0;var go2=function(){if(dn2)return;dn2=1;if(hjump(hh)||location.hash===hh){try{window.dispatchEvent(new HashChangeEvent('hashchange'));}catch(er){var ev=document.createEvent('Event');ev.initEvent('hashchange',true,true);window.dispatchEvent(ev);}var t=document.getElementById(decodeURIComponent(hh.slice(1)));if(t){if(t.tagName==='DETAILS'){t.hidden=false;t.open=true;}setTimeout(function(){t.scrollIntoView({block:'start'});},60);}}else{location.hash=hh;}setTimeout(function(){if(location.hash!==hh){location.hash=hh;return;}var t2=document.getElementById(decodeURIComponent(hh.slice(1)));if(t2){var r=t2.getBoundingClientRect();if(r.top<0||r.top>innerHeight*0.6)t2.scrollIntoView({block:'start'});}},600);};go2(); } }catch(err){}
  });
  return o;
 }
 function emptyView(o){
  var R=o.querySelector('#xwsr'), r=recent();
  var h='';
  if(r.length) h+='<div class="xwgrp">最近搜尋</div><div class="xwchips">'+r.map(function(t){return '<button type="button" class="xwchip" data-q="'+esc(t)+'">'+esc(t)+'</button>';}).join('')+'</div>';
  h+='<div class="xwgrp">常用</div><div class="xwchips">'+QUICK.map(function(t){return '<button type="button" class="xwchip" data-q="'+esc(t)+'">'+esc(t)+'</button>';}).join('')+'</div>';
  R.innerHTML=h;
  [].forEach.call(o.querySelectorAll('.xwseg em'),function(e){e.textContent='';});
 }
 function srun(){
  var o=sbuild(), raw=o.querySelector('#xwsq').value, q=norm(raw), R=o.querySelector('#xwsr'), H=o.querySelector('#xwsh');
  if(SMODE==='find'){ var t0=raw.trim(), fb=o.querySelector('#xwfgo'); fb.disabled=!t0; fb.textContent=t0?'在商品卡裡找「'+t0+'」':'先打字，再按這裡';
   H.textContent='學習用：在這一頁所有商品卡的內文裡找這個字'+(window.__xwFindEx?'（例如'+window.__xwFindEx+'）':'')+'，只留下有這個字的卡，字會標亮，下方用 ‹ › 一個一個看。'; return; }
  if(!q){ H.textContent=hintTxt(); emptyView(o); return; }
  if(!SIDX){ H.textContent='載入中…'; loadIdx().then(srun).catch(function(){ H.textContent='搜尋資料載入失敗，請確認網路後再試一次。'; }); return; }
  var words=raw.split(/\s+/).map(norm).filter(Boolean), out=[], n=0, cnt={all:0,w:0,c:0,a:0,br:0,g:0};/*r259sr*/var TK=[];words.forEach(function(w){(w.match(/[0-9]+|[a-z]+|[^0-9a-z]+/g)||[]).forEach(function(t){TK.push(t);});});
  for(var i=0;i<SIDX.length;i++){ var x=SIDX[i];
   if(!XS.match(raw,x.k)) continue;
   cnt.all++; cnt[(x.s==='b'||x.s==='r')?'br':x.s]++;
   if(!inCat(x)) continue;
   var kn=x.kn, sc=(x.u&&norm(x.u)===q)?-1:(kn===q||norm(x.n)===q||(x.e&&norm(x.e)===q))?0:(kn.indexOf(q)===0?1:((TK.length&&TK.every(function(t){return kn.indexOf(t)>=0;}))?2:(kn.indexOf(words[0]||q)>=0?3:(x.k.indexOf(q)>=0?4:5))));
   n++; out.push([sc*10+(TYPO[x.s]||0),x]); }
  [].forEach.call(o.querySelectorAll('.xwseg button'),function(b){ var c=b.getAttribute('data-c'), e=b.querySelector('em'); if(e) e.textContent=cnt[c]?' '+cnt[c]:''; });
  if(!cnt.all&&!srun.fz){ if(!SVOC){SVOC={};SIDX.forEach(function(x){String(x.e||'').toLowerCase().split(/[^a-z]+/).forEach(function(w){if(w.length>=4)SVOC[w]=(SVOC[w]||0)+1;});});}
   var ch=0,fx=raw.split(/\s+/).filter(Boolean).map(function(w){var f=XS.fix(w,SVOC);if(f){ch=1;return f;}return w;});
   if(ch){var inp=o.querySelector('#xwsq'),keep=inp.value;inp.value=fx.join(' ');srun.fz=1;try{srun();}finally{srun.fz=0;inp.value=keep;}
    var H2=o.querySelector('#xwsh');if(o.querySelector('#xwsr').children.length){H2.textContent='找不到「'+raw.trim()+'」，以下是「'+fx.join(' ')+'」的結果（'+H2.textContent+'）';return;}}}
  /*r268cjk*/if(!cnt.all&&!srun.fz&&/[\u4e00-\u9fff]{4,}/.test(raw)){var sp=raw.replace(/[\u4e00-\u9fff]{4,}/g,function(m){return m.match(/.{1,2}/g).join(' ');});
   if(sp!==raw){var inp3=o.querySelector('#xwsq'),keep3=inp3.value;inp3.value=sp;srun.fz=1;try{srun();}finally{srun.fz=0;inp3.value=keep3;}
    var H4=o.querySelector('#xwsh');if(o.querySelector('#xwsr').children.length){H4.textContent='沒有完全符合「'+raw.trim()+'」，以下是同時含「'+sp.trim().split(/\s+/).join('」「')+'」的結果（'+H4.textContent+'）';return;}}}
  if(!cnt.all&&!srun.fz){var tk2=raw.split(/\s+/).filter(Boolean),kp=tk2.filter(function(t){for(var j=0;j<SIDX.length;j++)if(XS.match(t,SIDX[j].k))return true;return false;});
   if(kp.length&&kp.length<tk2.length){var inp2=o.querySelector('#xwsq'),keep2=inp2.value;inp2.value=kp.join(' ');srun.fz=1;try{srun();}finally{srun.fz=0;inp2.value=keep2;}
    var H3=o.querySelector('#xwsh');H3.textContent='沒有完全符合「'+raw.trim()+'」的品項（本店可能沒有這款），先列出「'+kp.join(' ')+'」的結果（'+H3.textContent+'）';return;}}
  out.sort(function(a,b){return a[0]-b[0];}); out=out.slice(0,150).map(function(a){return a[1];});
  H.textContent=n?('找到 '+n+' 筆'+(n>150?'，先列前 150 筆，再多打幾個字可以縮小範圍':'')+'。按 Enter 開第一筆。'):(cnt.all?'這個分類沒有結果，切到「全部」看看（共 '+cnt.all+' 筆）':'找不到，換個關鍵字試試（例如品牌英文名、品號或條碼）');
  R.innerHTML=out.map(function(x){
   var w=x.s==='w', c=x.s==='c';
   var u=(!w&&!c&&x.u)||((w?'https://xsos32-design.github.io/dutyliquorwiki/#':'https://xsos32-design.github.io/chocolatewiki/#')+encodeURIComponent(x.i));
   var gl={a:'card',b:(/^c:/.test(x.i)?'choc':'wiki'),r:'map',g:'page'}[x.s];
   var line2=(w||c)?[x.c,x.a,x.p?'NT$'+Number(x.p).toLocaleString():''].filter(Boolean).join('・'):[x.e,x.c].filter(Boolean).join('・');
   return '<a class="xwr t'+x.s+'" href="'+esc(u)+'" data-id="'+esc(x.i)+'" data-s="'+x.s+'">'
    +(x.g?'<span class="xwph" style="background-image:url(\''+esc(x.g)+'\')"></span>':'<span class="xwph no">'+(gl?ic(gl):'')+'</span>')
    +'<span><b><i class="xwtg '+x.s+'">'+TYPN[x.s]+'</i>'+esc(x.n)+'</b>'
    +'<span>'+esc(line2)+'</span>'
    +(x.o?'<span class="xwone">'+esc(x.o)+'</span>':'')
    +(x.m?'<span class="'+((w||c)?'xwpm':'xwmd')+'">'+esc(x.m)+'</span>':'')+'</span></a>';
  }).join('');
 }
 var SMODE='all';
 function smode(m){ var o=sbuild(); SMODE=(m==='find'&&window.__xwFind)?'find':'all'; o.classList.toggle('xwfind',SMODE==='find');
  [].forEach.call(o.querySelectorAll('.xwmode button'),function(b){ var on=b.getAttribute('data-m')===SMODE; b.classList.toggle('on',on); b.setAttribute('aria-selected',on?'true':'false'); });
  var q=o.querySelector('#xwsq'); q.placeholder=SMODE==='find'?'要在商品卡裡找的字':'搜酒、巧克力、活動、品牌、產區…'; srun(); }
 function sfind(){ var q=document.getElementById('xwsq'), t=(q&&q.value||'').trim(); if(!t||!window.__xwFind) return; remember(t); sclose(); window.__xwFind(t); }
 function sopen(){ var o=sbuild(); o.classList.toggle('xwhasf',!!window.__xwFind); smode('all'); o.classList.add('on'); document.body.classList.add('xws-on'); var q=o.querySelector('#xwsq'); q.focus(); loadIdx().then(function(){ if(!q.value){ o.querySelector('#xwsh').textContent=hintTxt(); } }).catch(function(){}); srun(); }
 function sclose(){ var o=document.getElementById('xws'); if(o) o.classList.remove('on'); document.body.classList.remove('xws-on'); }
 window.__xwSearch=function(t,m){ sopen(); smode(m==='find'?'find':'all'); var q=document.getElementById('xwsq'); q.value=t||''; srun(); };
 document.addEventListener('keydown',function(e){ if(e.key==='Escape') sclose();
  if(e.key==='/' && !e.ctrlKey && !e.metaKey && !/^(INPUT|TEXTAREA|SELECT)$/.test((e.target&&e.target.tagName)||'') && !(e.target&&e.target.isContentEditable)){ e.preventDefault(); sopen(); } });
 document.addEventListener('click',function(e){ var b=e.target.closest?e.target.closest('#xwsb'):null; if(b){ e.preventDefault(); sopen(); } });
 /* r36 活動頁深連結：#xs:sheet:標題 或 #xs:gift:標題 → 切到該分頁並捲到那一組 */
 function xsGo(){
  var h=''; try{ h=decodeURIComponent(location.hash||''); }catch(e){ h=location.hash||''; }
  var m=/^#xs:(\w+):(.+)$/.exec(h);
  if(!m){ var d=h&&h.length>1?document.getElementById(h.slice(1)):null; if(d&&d.tagName==='DETAILS') d.open=true; return; }
  var v=m[1], t=XS.key(m[2]), tries=0;
  (function go(){
   var tab=document.querySelector('#views [data-v="'+v+'"]');
   if(tab && tab.getAttribute('aria-selected')!=='true') tab.click();
   var el=null;
   [].some.call(document.querySelectorAll('section.tile h3, section.promo h2'),function(hd){
    var c=hd.cloneNode(true); [].forEach.call(c.querySelectorAll('.tile-n,button,.tag'),function(z){ z.parentNode.removeChild(z); });
    if(XS.key(c.textContent)===t){ el=hd.closest('section'); return true; } return false; });
   if(!el||!el.offsetParent){ if(++tries<24) setTimeout(go,250); return; }
   var bar=document.getElementById('xwbar');
   var y=el.getBoundingClientRect().top+window.pageYOffset-((bar&&bar.offsetHeight)||0)-14;
   try{ window.scrollTo({top:Math.max(0,y),behavior:'instant'}); }catch(e){ window.scrollTo(0,Math.max(0,y)); }
   el.style.outline='3px solid #E8CD8A'; el.style.outlineOffset='3px';
   setTimeout(function(){ el.style.outline=''; el.style.outlineOffset=''; },2400);
  })();
 }
 window.addEventListener('hashchange',xsGo);
 if(document.readyState==='complete') setTimeout(xsGo,400); else window.addEventListener('load',function(){ setTimeout(xsGo,400); });

 if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',build);
 else build();
})();

/* ===== 2026/09/29 導覽修正 =====
   1) 目錄點商品：一次就跳到位（先關目錄、立即定位，圖片載入造成位移時自動再校正）
   2) 站內連結（活動頁 → 百科）改成同一個分頁開，手機「上一頁」才回得去
   3) 圖片連結改成頁內放大檢視，不另開分頁 */
(function(){
 function headH(){ var xw=document.getElementById('xwbar');
  return (window.innerWidth<=900&&!document.documentElement.classList.contains('xw1')?64:0)+(xw?xw.offsetHeight:0)+12; }
 function to(y){ try{ window.scrollTo({top:y,behavior:'instant'}); }catch(e){ window.scrollTo(0,y); } }
 var run=0;
 window.__goCard=function(id){
  document.body.classList.remove('open');
  var L=document.getElementById('list');
  if(L && L.classList.contains('xwsolo') && window.xwExitSolo) window.xwExitSolo();
  var el=document.getElementById(id);
  if(!el || !el.classList || !el.classList.contains('card')){ location.hash=id; return; }
  var my=++run, t0=Date.now(), stop=false;
  function place(){
   if(my!==run || stop) return;
   var y=Math.max(0,Math.round(window.pageYOffset+el.getBoundingClientRect().top-headH()));
   if(Math.abs(window.pageYOffset-y)>3) to(y);
  }
  function cancel(){ if(Date.now()-t0>400) stop=true; }
  window.addEventListener('touchmove',cancel,{passive:true});
  window.addEventListener('wheel',cancel,{passive:true});
  place(); requestAnimationFrame(place);
  [60,160,320,560,900,1400,2100,3000].forEach(function(ms){ setTimeout(place,ms); });
  setTimeout(function(){ window.removeEventListener('touchmove',cancel); window.removeEventListener('wheel',cancel); },3100);
  el.classList.add('xwflash'); setTimeout(function(){ el.classList.remove('xwflash'); },1800);
 };


 var IMG=/\.(jpe?g|png|webp|gif)$/i;
 function lightbox(src){
  var o=document.getElementById('xwlb');
  if(!o){
   var st=document.createElement('style');
   st.textContent='#xwlb{position:fixed;inset:0;z-index:2147483600;background:rgba(0,0,0,.88);display:none;align-items:center;justify-content:center;padding:16px}'
    +'#xwlb.on{display:flex}#xwlb img{max-width:100%;max-height:100%;object-fit:contain;border-radius:8px}'
    +'#xwlb button{position:absolute;top:max(12px,env(safe-area-inset-top));right:12px;width:42px;height:42px;border-radius:50%;border:0;background:#fff;color:#111;font-size:18px;cursor:pointer}'
    +'.card.xwflash{outline:3px solid #E8CD8A;outline-offset:2px;transition:outline-color 1.6s}';
   document.head.appendChild(st);
   o=document.createElement('div'); o.id='xwlb';
   o.innerHTML='<img alt=""><button type="button" aria-label="關閉"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button>';
   document.body.appendChild(o);
   o.addEventListener('click',function(){ o.classList.remove('on'); o.querySelector('img').removeAttribute('src'); });
  }
  o.querySelector('img').src=src; o.classList.add('on');
 }
 document.addEventListener('keydown',function(e){ var o=document.getElementById('xwlb'); if(e.key==='Escape'&&o) o.classList.remove('on'); });
 document.addEventListener('click',function(e){
  if(e.defaultPrevented || e.button>0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
  var a=e.target && e.target.closest ? e.target.closest('a[target="_blank"]') : null; if(!a) return;
  var u; try{ u=new URL(a.getAttribute('href')||'',location.href); }catch(x){ return; }
  if(IMG.test(u.pathname)){ e.preventDefault(); lightbox(u.href); return; }
  if(u.host===location.host || /(^|\.)xsos32-design\.github\.io$/.test(u.host)) a.removeAttribute('target');
 });
 /* 預先把站內連結的 target 拿掉（長按「在新分頁開啟」仍可用） */
 function strip(){ [].forEach.call(document.querySelectorAll('a[target="_blank"][href*="xsos32-design.github.io"]'),function(a){ a.removeAttribute('target'); }); }
 if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',strip); else strip();
 setTimeout(strip,1500);
})();

/* 頁首主視覺：job/kv.js 決定哪幾頁要放 */
(function(){if(window.__xwKVL)return;window.__xwKVL=1;var s=document.createElement("script");s.src="https://xsos32-design.github.io/job/kv.js";s.defer=true;document.head.appendChild(s);})();
