/* xwmore.js（r472，使用者 12/30 選的 新2、新4、新7）酒類／巧克力首頁共用，接在 xwlist.js 後面。
   新2 給客人看：全螢幕大字，英日韓中；只有照片、品名、價格、折扣、口味、容量、度數、產地。獎勵、話術、內部備註一律不進來。
   新4 可以帶幾瓶：各國免稅酒額度（只有酒類站）。規定改了改 LIM，查證日期 LIMD 也要改。
   新7 這支沒貨：同類、口味像、價格接近的 3 支，自動算。
   對照表（TAG 口味、REG 產地）沒有的字就不顯示，不猜翻譯。 */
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

/* ── 新2 給客人看 ── */
var LG=[['en','English'],['ja','日本語'],['ko','한국어'],['zh','中文']],lang='en';try{lang=localStorage.getItem('xwg_lang')||'en'}catch(e){}
var W={see:['Please see the price tag','価格は店頭の表示をご確認ください','가격은 매장 가격표를 확인해 주세요','價格請看現場標價'],
 each:['each','1点あたり','1개당','每件'],eachb:['each','1本あたり','1병당','每瓶'],
 vol:['Volume','容量','용량','容量'],size:['Size','内容量','용량','規格'],abv:['Alcohol','アルコール度数','알코올 도수','酒精度'],reg:['Origin','産地','원산지','產地'],type:['Type','種類','종류','種類'],
 off1:['{p}% off','{p}%OFF','{p}% 할인','單件 {z} 折'],offn:['Any {n} selected items: {p}% off','対象商品{n}点で{p}%OFF','대상 상품 {n}개 구매 시 {p}% 할인','指定商品任 {n} 件 {z} 折'],offb:['Any {n} selected bottles: {p}% off','対象商品{n}本で{p}%OFF','대상 상품 {n}병 구매 시 {p}% 할인','指定酒款任 {n} 瓶 {z} 折'],
 same:['Buy {n} of the same bottle: {p}% off','同じ商品{n}本で{p}%OFF','같은 상품 {n}병 구매 시 {p}% 할인','同一款買 {n} 瓶 {z} 折'],cut:['Buy {n} or more of the same bottle: NT${c} off each','同じ商品{n}本以上で1本につきNT${c}引き','같은 상품 {n}병 이상 구매 시 1병당 NT${c} 할인','同一款買 {n} 瓶以上，每瓶折 NT${c}'],
 sp:['Special price','特別価格','특가','促銷價'],nat:['Japan, Korea, Hong Kong and Macau passport holders: {a}% off 1 bottle, {b}% off 2 bottles','日本・韓国・香港・マカオのパスポートをお持ちの方：1本{a}%OFF、2本{b}%OFF','일본·한국·홍콩·마카오 여권 소지자: 1병 {a}% 할인, 2병 {b}% 할인','日、韓、港、澳護照：1 瓶 {x} 折，2 瓶 {y} 折'],
 alg:['Contains or may contain allergens. Please check the package.','アレルギー物質はパッケージの表示をご確認ください。','알레르기 유발 물질은 포장 표시를 확인해 주세요.','過敏原請看包裝標示。'],fin:['Final price is confirmed at the cashier.','最終価格はレジにてご確認ください。','최종 가격은 계산대에서 확인됩니다.','實際價格以結帳為準。'],x:['Close','閉じる','닫기','關閉']};
var TAG={'甜潤':['Sweet','甘い','달콤함'],'無煙燻':['Not smoky','スモーキーさなし','훈연 향 없음'],'果香':['Fruity','フルーティー','과일 향'],'辛香料':['Spicy','スパイシー','향신료'],'雪莉果乾':['Sherry & dried fruit','シェリー・ドライフルーツ','셰리·말린 과일'],'厚重濃郁':['Rich & full-bodied','濃厚・フルボディ','진하고 묵직함'],'香草奶油':['Vanilla & cream','バニラ・クリーム','바닐라·크림'],'輕盈好入口':['Light & easy to drink','軽やかで飲みやすい','가볍고 마시기 편함'],'溫和低酒感':['Mild','まろやか','부드러움'],'柑橘清爽':['Citrus & fresh','柑橘・さわやか','시트러스·상쾌함'],'巧克力咖啡':['Chocolate & coffee','チョコレート・コーヒー','초콜릿·커피'],'花香':['Floral','フローラル','꽃향기'],'煙燻泥煤':['Smoky & peaty','スモーキー・ピート','훈연·피트'],'堅果':['Nutty','ナッツ','견과류'],'熱帶水果':['Tropical fruit','トロピカルフルーツ','열대 과일'],'高酒感':['Strong','アルコール感が強い','강한 알코올감'],'木質檀香':['Oak & sandalwood','オーク・白檀','오크·백단향'],'海鹽礦石':['Sea salt & mineral','海塩・ミネラル','바다 소금·미네랄'],'麥芽穀物':['Malty','モルト・穀物','몰트·곡물'],'莓果':['Berries','ベリー','베리류']};
/* 產地：由細到粗，各取第一個對到的 */
var SUB=[[/斯貝賽|斯佩賽|Speyside/i,'Speyside','スペイサイド','스페이사이드','斯貝賽'],[/艾雷島|Islay/i,'Islay','アイラ','아일라','艾雷島'],[/低地|Lowland/i,'Lowlands','ローランド','로우랜드','低地'],[/斯凱|Skye/i,'Isle of Skye','スカイ島','스카이섬','斯凱島'],[/奧克尼|Orkney/i,'Orkney','オークニー','오크니','奧克尼'],[/高地|Highland/i,'Highlands','ハイランド','하이랜드','高地'],[/坎培爾|Campbel/i,'Campbeltown','キャンベルタウン','캠벨타운','坎培爾鎮'],
 [/干邑|Cognac/i,'Cognac','コニャック','코냑','干邑'],[/香檳區|Champagne/i,'Champagne','シャンパーニュ','샹파뉴','香檳區'],[/波爾多|Bordeaux|梅多克|聖愛美濃|玻美侯/i,'Bordeaux','ボルドー','보르도','波爾多'],[/夏布利|Chablis/i,'Chablis, Burgundy','ブルゴーニュ・シャブリ','부르고뉴 샤블리','勃根地 夏布利'],[/勃根地|Bourgogne|Burgundy/i,'Burgundy','ブルゴーニュ','부르고뉴','勃根地'],[/隆河|Rh[oô]ne/i,'Rhône','ローヌ','론','隆河'],[/阿爾薩斯|Alsace/i,'Alsace','アルザス','알자스','阿爾薩斯'],
 [/托斯卡|Tosc|Tuscan/i,'Tuscany','トスカーナ','토스카나','托斯卡尼'],[/皮蒙|Piem|Piedm/i,'Piedmont','ピエモンテ','피에몬테','皮蒙'],[/納帕|Napa/i,'Napa Valley, California','カリフォルニア・ナパバレー','캘리포니아 나파밸리','加州 納帕谷'],[/加州|California/i,'California','カリフォルニア','캘리포니아','加州'],[/田納西|Tennessee/i,'Tennessee','テネシー','테네시','田納西'],[/肯塔基|Kentucky/i,'Kentucky','ケンタッキー','켄터키','肯塔基'],
 [/南澳|South Australia|Barossa|庫納瓦拉/i,'South Australia','南オーストラリア','사우스오스트레일리아','南澳'],[/馬爾堡|Marlborough/i,'Marlborough','マールボロ','말버러','馬爾堡'],[/中奧塔哥|Central Otago/i,'Central Otago','セントラル・オタゴ','센트럴 오타고','中奧塔哥'],[/尼亞加拉|尼加拉|Niagara/i,'Niagara, Ontario','オンタリオ州ナイアガラ','온타리오 나이아가라','安大略 尼加拉'],[/金門|Kinmen/i,'Kinmen','金門','진먼','金門'],[/宜蘭|Yilan/i,'Yilan','宜蘭','이란','宜蘭'],[/南投|Nantou/i,'Nantou','南投','난터우','南投'],[/新潟|Niigata/i,'Niigata','新潟','니가타','新潟'],[/山形|Yamagata/i,'Yamagata','山形','야마가타','山形'],[/山口|Yamaguchi/i,'Yamaguchi','山口','야마구치','山口'],[/夏威夷|Hawaii/i,'Hawaii','ハワイ','하와이','夏威夷']];
var CTY=[[/台灣|金門|宜蘭|南投|Taiwan/i,'Taiwan','台湾','대만','台灣'],[/日本|Japan/i,'Japan','日本','일본','日本'],[/愛爾蘭|Ireland/i,'Ireland','アイルランド','아일랜드','愛爾蘭'],[/法國|干邑|香檳區|Champagne|France/i,'France','フランス','프랑스','法國'],[/美國|USA/i,'USA','アメリカ','미국','美國'],[/義大利|Italy/i,'Italy','イタリア','이탈리아','義大利'],[/智利|Chile/i,'Chile','チリ','칠레','智利'],[/紐西蘭|New Zealand/i,'New Zealand','ニュージーランド','뉴질랜드','紐西蘭'],[/澳洲|南澳|Australia/i,'Australia','オーストラリア','호주','澳洲'],[/加拿大|Canada/i,'Canada','カナダ','캐나다','加拿大'],[/墨西哥|Mexico/i,'Mexico','メキシコ','멕시코','墨西哥'],[/中國|China/i,'China','中国','중국','中國'],[/西班牙|Spain/i,'Spain','スペイン','스페인','西班牙'],[/蘇格蘭|Scot|斯貝賽|斯佩賽|高地|低地|艾雷島|島嶼|斯凱|奧克尼/i,'Scotland','スコットランド','스코틀랜드','蘇格蘭'],[/英國|UK/i,'United Kingdom','イギリス','영국','英國'],[/丹麥/,'Denmark','デンマーク','덴마크','丹麥'],[/比利時/,'Belgium','ベルギー','벨기에','比利時'],[/芬蘭/,'Finland','フィンランド','핀란드','芬蘭'],[/德國/,'Germany','ドイツ','독일','德國'],[/瑞士/,'Switzerland','スイス','스위스','瑞士'],[/韓國/,'Korea','韓国','한국','韓國']];
var CTN={'分享包・零嘴':['Sharing bag & snacks','シェアパック・お菓子','대용량 스낵'],'堅果・鹹點':['Nuts & savory snacks','ナッツ・塩味スナック','견과류·짭짤한 간식'],'兒童・玩具組':['Kids & toy sets','キッズ・おもちゃ付き','어린이·장난감 세트'],'沖泡飲品':['Drink mix','粉末ドリンク','분말 음료'],'威士忌':['Whisky','ウイスキー','위스키'],'白蘭地':['Brandy','ブランデー','브랜디'],'葡萄酒':['Wine','ワイン','와인'],'香檳氣泡':['Sparkling wine','スパークリングワイン','스파클링 와인'],'高粱白酒':['Baijiu','白酒（パイチュウ）','백주'],'清酒梅酒':['Sake & plum wine','日本酒・梅酒','사케·매실주'],'調酒利口酒':['Spirits & liqueur','スピリッツ・リキュール','스피릿·리큐어'],'精品禮盒':['Gift box','ギフトボックス','선물 세트'],'片裝・排塊':['Chocolate bar','板チョコ','초콜릿 바'],'餅乾・威化':['Cookies & wafers','クッキー・ウエハース','쿠키·웨이퍼'],'軟糖・糖果':['Candy','キャンディー','사탕·젤리'],'松露・夾心球':['Truffles & pralines','トリュフ・プラリネ','트러플·프랄린'],'酒心巧克力':['Chocolate with liquor (contains alcohol)','酒入りチョコレート（アルコール含む）','주류 초콜릿(알코올 함유)']};
function li(){for(var i=0;i<4;i++)if(LG[i][0]===lang)return i;return 0}
function t(k,o){var s=W[k][li()];o=o||{};return s.replace(/\{(\w)\}/g,function(_,c){return o[c]})}
function pick(L,s){for(var i=0;i<L.length;i++)if(L[i][0].test(s))return L[i][li()+1];return ''}
function region(p){var s=CH?String(p.group||''):String(p.region||'');if(CH&&/[／]/.test(s.replace(/（.*/,'')))return '';var a=pick(SUB,s),c=pick(CTY,s);if(!CH&&/跨區|斯貝賽、|高地與|調和/.test(s))a='';if(!c)return '';if(!a)return c;return li()===0?a+', '+c:c+' '+a}
/* 卡上沒有英文名的，給客人看時用這裡的 */
var EN={suntory:'Suntory World Whisky Ao','royalsalute-21y-4':'Royal Salute 21 Years Old','royalsalute-25y':'Royal Salute 25 Years Old','remymartin-05l':'Rémy Martin XO','domperignon-2008y-dom':'Dom Pérignon Plénitude 2 2008',c2731710200020:'UHA Puccho Soft Candy – Fruit',c2731710200030:'UHA Puccho Soft Candy – Soda',c2731710200040:'UHA Puccho Soft Candy – Citrus',c2731710200050:'UHA Puccho Soft Candy – Peach & Grape',c2732953000380:'CHOYA Liqueur Chocolate, 8 pcs',c2732710600140:'Milk Thunder Chocolate, share bag',c2732710600010:'Black Thunder Mini Chocolate, share bag',c2732710600060:'Black Thunder Mini – Hazelnut & Almond',c2732710600090:'Black Thunder Mini – Strawberry'};
function gname(p){var z=txt(p.nameZh),e=EN[p.id]||txt(p.nameEn||'');if(li()===3)return z;var m=/（([A-Za-z][^）]{5,})）/.exec(e);if(CH&&m)e=m[1];e=e.replace(/[（(][^）)]*[\u4e00-\u9fff][^）)]*[）)]/g,'').trim();return /[A-Za-z]{3}/.test(e)?e:z}
function brand(p){var b=String(p.brand||'');if(li()===3)return b;var m=/[A-Za-zÀ-ÿ][^\u4e00-\u9fff（）]*/.exec(b);return m?m[0].trim():''}
function z(n){return n.length>1&&n[1]==='0'?n[0]:n}
/* 折扣翻成客人看得懂的一句話；看不懂的辦法就不顯示 */
function offer(p){var x=X.deal(p),r=[],m,pr=x?X.prices(p,x):[];if(!x)return null;var s=x.t;function pct(n){return 100-n*(n.length>1?1:10)}
 if(/完稅|保稅/.test(s))return null;
 if(m=/單瓶 (\d+) 折／2 瓶 (\d+) 折/.exec(s)){if(/籍/.test(s))return {l:[t('nat',{a:pct(m[1]),b:pct(m[2]),x:m[1],y:m[2]})],p:[]};return null}
 if(/單一促銷價|紅標特價/.test(s))r.push(t('sp'));
 else if(m=/單瓶 (\d+) 折/.exec(s))r.push(t('off1',{p:pct(m[1]),z:m[1]}));
 else if(m=/同品項 (\d) 瓶 (\d+) 折/.exec(s))r.push(t('same',{n:m[1],p:pct(m[2]),z:m[2]}));
 else if(m=/買 (\d) 瓶以上，每瓶折 (\d+) 元/.exec(s))r.push(t('cut',{n:m[1],c:m[2]}));
 else if(CH){var re=/任 (\d) 件 (\d+) 折/g;while(m=re.exec(s))r.push(t('offn',{n:m[1],p:pct(m[2]),z:m[2]}))}
 else if(m=/任 (\d) 瓶 (\d+) 折/.exec(s))r.push(t('offb',{n:m[1],p:pct(m[2]),z:m[2]}));
 return r.length?{l:r,p:pr}:null}
function clean(v){v=String(v||'').trim();return !v||/待確認|為準|看瓶身|說法/.test(v)?'':v.replace(/（.*?）/g,'').trim()}
function guest(p){var o=offer(p),h='<div class="xpt"><div class="xpl" role="group" aria-label="Language">'+LG.map(function(l){return '<button type="button" data-lg="'+l[0]+'" lang="'+l[0]+'" aria-pressed="'+(l[0]===lang)+'">'+l[1]+'</button>'}).join('')+'</div><button type="button" class="xpx">'+t('x')+'</button></div>',i=X.img(p);
 h+='<div class="xgi">'+(i?'<img alt="" src="'+esc(i)+'">':'')+'</div><div class="xgt"><p class="xgb">'+esc(brand(p))+'</p><h1>'+esc(gname(p))+'</h1>';
 var one=o&&o.p.length===1&&!o.p[0][0]?o.p[0][1]:0;
 h+=p.pv?'<p class="xgp">'+(one?nt(one)+' <s>'+nt(p.pv)+'</s>':nt(p.pv))+'</p>':'<p class="xgn">'+t('see')+'</p>';
 if(o){var q=o.p.filter(function(a){return a[0]});h+='<div class="xgo">'+o.l.map(function(l,k){return '<p>'+esc(l)+(q[k]?'<b>'+nt(q[k][1])+' '+t(CH?'each':'eachb')+'</b>':'')+'</p>'}).join('')+'</div>'}
 var tg=(p.taste||[]).map(function(x){return li()===3?(TAG[x]?x:''):(TAG[x]||[])[li()]}).filter(Boolean).slice(0,5);if(tg.length)h+='<p class="xgg">'+tg.map(function(x){return '<span>'+esc(x)+'</span>'}).join('')+'</p>';
 var c=li()===3?p.cat:(CTN[p.cat]||[])[li()],R=[[t('type'),c],[t('reg'),region(p)],CH?[t('size'),/[\u4e00-\u9fff]/.test(p.spec||'')&&li()<3?((String(p.spec).match(/\d+(?:\.\d+)?\s?(?:kg|g)\b/i)||[''])[0]):p.spec]:[t('vol'),clean(p.vol)],CH?null:[t('abv'),clean(p.abv)]].filter(function(a){return a&&a[1]&&(li()===3||!/[\u4e00-\u9fff]/.test(a[1])||li()===1)});
 h+='<dl>'+R.map(function(a){return '<dt>'+esc(a[0])+'</dt><dd>'+esc(a[1])+'</dd>'}).join('')+'</dl>'+(CH?'<p class="xgf">'+t('alg')+'</p>':'')+(o||p.pv?'<p class="xgf">'+t('fin')+'</p>':'')+'</div>';
 open('xpg',h,'給客人看');box.lang=lang==='zh'?'zh-Hant':lang;
 [].forEach.call(box.querySelectorAll('[data-lg]'),function(b){b.onclick=function(){lang=b.getAttribute('data-lg');try{localStorage.setItem('xwg_lang',lang)}catch(e){}guest(p);var f=box.querySelector('[data-lg="'+lang+'"]');if(f)f.focus()}})}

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
 var a=m.querySelector('.r15acts');if(a&&!a.querySelector('.xgb0')){var b=D.createElement('button');b.type='button';b.className='xgb0';b.textContent='給客人看';b.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();guest(p)});a.appendChild(b)}
 if(!m.querySelector('.xlalt')){var w=D.createElement('div');w.className='xlalt';var n3=top3(p).length;w.innerHTML='<button type="button" class="xlpob xab" aria-expanded="false"'+(n3?'':' hidden')+'><b>'+(CH?'這項':'這支')+'沒貨，改推這 '+n3+' '+(CH?'項':'支')+'</b><em>⌄</em></button><div hidden></div>'+(CH?'':'<button type="button" class="xlpob xlb0"><b>可以帶幾瓶回國</b><em>›</em></button>');m.appendChild(w);
  w.firstChild.addEventListener('click',function(){var d=this.nextSibling,o=d.hidden;if(o&&!d.innerHTML)d.innerHTML=altHTML(p);d.hidden=!o;this.setAttribute('aria-expanded',o);w.classList.toggle('on',o)});
  var l=w.querySelector('.xlb0');if(l)l.addEventListener('click',function(){limit(p)})}};
window.__xwLimit=function(){limit(null)};
window.__xwGuestTest={guest:guest,offer:offer,region:region,gname:gname,top3:top3,limit:limit,set:function(l){lang=l},ml:ml};
})();
