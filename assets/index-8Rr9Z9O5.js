(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=[{id:`ganganji`,name:`GANGANJI`,animal:`小狗隊長`,color:`#f4a259`,tagline:`害羞外向的隊長，先逗人再臉紅`,detail:`比賽掛帥，輸了才肯承認喜歡你。耳朵一紅就硬撐，尾巴卻先出賣了他。`,sprite:`sprites/ganganji.png`,friendLine:`輸給你我不甘心，下次比賽我一定贏回來！`,confessions:[`剛才數星星我贏了，獎品就罰你牽我手！`,`上次共撐那把小雨傘，我左邊肩膀全濕透啦。`,`操場賽跑故意放水給你，別太感動喔！`,`遊樂園坐雲霄飛車時，你抓我袖子超緊的。`,`冰鎮運動飲料遞給你，下次練跑不准缺席！`,`別笑我耳朵垂下來，這顆漢堡分你吃就是了。`,`河堤邊買的雙倍冰淇淋，以後只准跟我吃！`],dates:{kitchen:[{who:`ganganji`,text:`本隊長打蛋器轉超快，這局蛋糕我贏定了！`},{who:`you`,text:`隊長別光顧著揮打蛋器，鼻尖沾到麵粉囉。`},{who:`ganganji`,text:`少唬人，這是本隊長篩麵粉的勝利勳章！`},{who:`you`,text:`幫你擦掉麵粉吧，不然待會掉進蛋糕糊裡。`},{who:`ganganji`,text:`湊這麼近擦麵粉，想干擾我烤蛋糕嗎？`},{who:`you`,text:`誰叫你臉上麵粉這麼多，像隻小花狗一樣。`},{who:`ganganji`,text:`囉嗦！快顧好你的烤箱，蛋糕輸了不准哭！`},{who:`you`,text:`沒問題，看誰的烤箱先飄出香甜蛋糕味。`}],piano:[{who:`ganganji`,text:`四手聯彈開始，看誰先按錯鋼琴鍵就輸！`},{who:`you`,text:`剛說完規則，你的右手就按出走調琴音囉。`},{who:`ganganji`,text:`那是我故意改編的樂譜，聽起來超帥吧！`},{who:`you`,text:`耳朵都紅透了還硬撐，鋼琴鍵可不會說謊。`},{who:`ganganji`,text:`吵死了！明明是你坐太近害我看歪樂譜！`},{who:`you`,text:`往左挪一點琴凳空間，這下總能看清了吧。`},{who:`ganganji`,text:`坐這麼遠怎麼合奏，快靠過來重彈鋼琴！`},{who:`you`,text:`遵命隊長，這次保證讓每個琴音完美合拍。`}],garden:[{who:`ganganji`,text:`敢不敢比賽誰把鞦韆盪最高？`},{who:`you`,text:`太危險了，你差點撞到旁邊的花朵！`},{who:`ganganji`,text:`本隊長穩得很，這點高度算什麼。`},{who:`you`,text:`明明剛才緊張到連尾巴都僵住了。`},{who:`ganganji`,text:`胡說，我只是想幫你測試鞦韆安不安全！`},{who:`you`,text:`謝謝隊長，快回野餐墊喝杯檸檬水。`},{who:`ganganji`,text:`哼，這份三明治必須讓我先挑口味。`},{who:`you`,text:`全給你挑，連蝴蝶都羨慕你的好胃口。`}]}},{id:`dale`,name:`DAL-E`,animal:`松鼠大姐`,color:`#b08968`,tagline:`安靜穩重的大姐，溫柔記得所有小事`,detail:`話不多，但你的每個小習慣她都記得。心意都藏在手寫小紙條裡。`,sprite:`sprites/dale.png`,friendLine:`以後想吃餅乾，隨時來找我，我都記得你的口味。`,confessions:[`手寫卡片背面那行小字，你回家再慢慢拆開。`,`記得你怕冷，我多織了這條楓葉色圍巾。`,`舊書店角落那本繪本，藏著我們初次見面。`,`烘焙坊烤的橡實餅乾，特地減了三分甜度。`,`夜晚星光有點涼，這杯熱紅茶剛好暖手。`,`望遠鏡對準獵戶座了，就像那天在山頂一樣。`,`收到你送的銀杏書籤，我害羞得整晚睡不著。`],dates:{kitchen:[{who:`dale`,text:`計時器剛響，你的烤箱溫度似乎調高了些。`},{who:`you`,text:`慘了，打開烤箱才發現蛋糕邊緣有點烤焦。`},{who:`dale`,text:`記得你愛吃脆口，微焦的蛋糕邊緣剛好。`},{who:`you`,text:`連這點小習慣都記得，這塊蛋糕救回來了。`},{who:`dale`,text:`抹層厚糖霜蓋住，紙條寫著蛋糕秘訣給你。`},{who:`you`,text:`紙條字跡好溫柔，還畫了迷你打蛋器圖案。`},{who:`dale`,text:`下次看計時器別分心，紙條放進你圍裙了。`},{who:`you`,text:`謝謝大姊照顧，我會好好珍藏這張蛋糕秘笈。`}],piano:[{who:`dale`,text:`這首曲子節奏偏快，我來幫你留意樂譜。`},{who:`you`,text:`雙手都在鋼琴鍵上忙著，真的沒空翻頁。`},{who:`dale`,text:`放心彈吧，我在樂譜折角做了小記號。`},{who:`you`,text:`翻頁時機太準確了，琴音完全沒有中斷。`},{who:`dale`,text:`因為你每次換氣前，腳都會輕點踏板。`},{who:`you`,text:`連這種小動作都發現，樂譜夾裡是什麼？`},{who:`dale`,text:`手寫小紙條，提醒你彈鋼琴別忘記放鬆。`},{who:`you`,text:`字跡好溫暖，我會貼在鋼琴上天天看著。`}],garden:[{who:`dale`,text:`小鳥把你的三明治叼走了。`},{who:`you`,text:`糟糕，我只顧著看花朵上的蝴蝶。`},{who:`dale`,text:`我有多帶一份，放在野餐墊角落。`},{who:`you`,text:`你怎麼連我吃不飽都提前算到了？`},{who:`dale`,text:`你每次都會先挑走斜切的那塊三明治。`},{who:`you`,text:`連這種小習慣你都記得這麼清楚。`},{who:`dale`,text:`檸檬水我也幫你去冰了，慢點喝。`},{who:`you`,text:`坐在你身邊野餐實在太幸福了。`}]}},{id:`naori`,name:`NAORI`,animal:`小雞藝術家`,color:`#f6bd60`,tagline:`跳躍直覺的藝術小雞，比喻奇怪但精準`,detail:`腦袋裡永遠有新點子，比喻歪歪的卻總是一針見血。禮物都是親手做的。`,sprite:`sprites/naori.png`,friendLine:`下次一起畫畫，我要把你畫成花園裡最亮的顏色。`,confessions:[`吃草莓大福時你嘴角沾粉，可愛到最高！`,`調色盤混不出你的顏色，這絕對是運命吧。`,`捏了一整晚的黏土小雞，翅膀歪歪的才特別。`,`拍立得顯影瞬間，心臟突然ドキドキ跳！`,`旋轉音樂盒播完這首，我就把秘密告訴你。`,`畫布上的星空畫歪了，因為我一直偷看你。`,`電影院分食的那包軟糖，黏在一起大好き！`],dates:{kitchen:[{who:`naori`,text:`這些彩色糖霜，好像正在跳舞的彩虹雲朵！`},{who:`you`,text:`形容得好特別，但別把糖霜甩到打蛋器外。`},{who:`naori`,text:`靈感大爆發！看我用糖霜在蛋糕上畫流星雨！`},{who:`you`,text:`結果流星雨全飛歪，沾到我臉上的糖霜了！`},{who:`naori`,text:`哈哈！你現在簡直是長滿白鬍子的蛋糕精靈！`},{who:`you`,text:`敢笑我，這勺糖霜直接點在你鼻頭上！`},{who:`naori`,text:`休戰休戰！送你手捏糖霜小雞當和解禮物！`},{who:`you`,text:`這隻小雞超可愛，我要擺在蛋糕最頂端。`}],piano:[{who:`naori`,text:`聽這串跳躍的琴音，像不像小魚在冒泡？`},{who:`you`,text:`琴音很靈動，不過你跟著哼歌好像走音了。`},{who:`naori`,text:`哎呀，我的嗓子跟鋼琴鍵各自飛去旅行了！`},{who:`you`,text:`走音的旋律也很可愛，完全不照樂譜走。`},{who:`naori`,text:`那就把走音變新歌，快幫我踩響踏板伴奏！`},{who:`you`,text:`配合你即興改彈鋼琴鍵，居然意外地和諧。`},{who:`naori`,text:`送你手折音符書籤，夾在樂譜裡當紀念！`},{who:`you`,text:`謝謝小藝術家，這台鋼琴今天充滿魔法了。`}],garden:[{who:`naori`,text:`哎呀，檸檬水在野餐墊上畫出一片海！`},{who:`you`,text:`快抬起腳，別讓水滴沾到你的羽毛。`},{who:`naori`,text:`陽光折射水漬，像把整座花園裝進去了。`},{who:`you`,text:`打翻檸檬水還能看成風景，真有你的風格。`},{who:`naori`,text:`連路過的蝴蝶都以為這是新開的花朵呢。`},{who:`you`,text:`我幫你擦乾野餐墊，再遞上新檸檬水。`},{who:`naori`,text:`你的貼心就像剛出爐的三明治般溫暖！`},{who:`you`,text:`我們先去鞦韆那邊曬曬太陽等它乾吧。`}]}},{id:`cherry`,name:`CHERRY`,animal:`兔子`,color:`#e56b8c`,tagline:`優雅自信的 Lucky 兔子，只對信任的人孩子氣`,detail:`完美主義者，連蝴蝶結歪一公釐都受不了；但在你面前會撒嬌，因為幸運要分你一半。`,sprite:`sprites/cherry.png`,friendLine:`我的幸運分你一半，我們永遠是最佳拍檔！`,confessions:[`薄荷巧克力融化得太快，剛好證明我超幸運！`,`下午茶架上最後一顆馬卡龍，破例讓給你。`,`排練時對鏡子挑剔百次，見你卻愛撒嬌。`,`蝴蝶結緞帶歪了一公釐，快幫人家重新繫好。`,`煙火施放前剛好放晴，我們簡直天選搭檔！`,`化妝刷掃過臉頰的觸感，比不上你摸我頭頂。`,`草莓塔頂端最甜那顆，非完美主義者莫屬。`],dates:{kitchen:[{who:`cherry`,text:`完美主義者的蛋糕，連計時器秒數都要精準。`},{who:`you`,text:`不過剛才好像忘了按啟動，計時器根本沒走。`},{who:`cherry`,text:`咦咦！計時器竟然沒動，優雅形象差點破功！`},{who:`you`,text:`別慌張，我們現在盯緊烤箱裡蛋糕的顏色。`},{who:`cherry`,text:`沒按計時器反而能靠直覺烤蛋糕，真是幸運！`},{who:`you`,text:`轉念真快，快把薄荷巧克力糖霜準備好吧。`},{who:`cherry`,text:`薄荷巧克力配上剛出爐蛋糕，絕對是冠軍！`},{who:`you`,text:`幸好及時關掉烤箱，這份蛋糕烤得剛剛好。`}],piano:[{who:`cherry`,text:`雙人合奏講究儀態，請先在琴凳旁就位吧。`},{who:`you`,text:`兩個人一起坐上琴凳，好像比想像中擠呢。`},{who:`cherry`,text:`咦，這張琴凳怎麼這麼窄，肩膀都貼住了！`},{who:`you`,text:`要不要再去搬張椅子，免得影響按鋼琴鍵？`},{who:`cherry`,text:`擠在同一張琴凳更有默契，真是太幸運了！`},{who:`you`,text:`你的心態真棒，那我們就照樂譜開始吧。`},{who:`cherry`,text:`彈完這首鋼琴，請我吃薄荷巧克力當獎勵！`},{who:`you`,text:`一言為定，你清亮的琴音值得最大份獎勵。`}],garden:[{who:`cherry`,text:`這頂花圈的配色比例，簡直完美無瑕！`},{who:`you`,text:`每朵花朵的角度都被你調整得超整齊。`},{who:`cherry`,text:`雖然少了一片花瓣，剛好讓蝴蝶停下來！`},{who:`you`,text:`連少片花瓣都能變成好事，太樂觀了。`},{who:`cherry`,text:`人家才沒偷懶，快幫我戴正花圈啦！`},{who:`you`,text:`好好好，稍微往左偏一點點就完美了。`},{who:`cherry`,text:`盪著鞦韆拍張照，今天肯定超幸運！`},{who:`you`,text:`野餐墊上的三明治和檸檬水都在等你。`}]}},{id:`cheez`,name:`CHEEZ`,animal:`電玩宅貓`,color:`#8d99ae`,tagline:`乾式幽默的電玩宅貓，嘴硬心軟`,detail:`說話像在報系統訊息，臉紅卻像番茄。心意全在行動裡：二號手把永遠歸你。`,sprite:`sprites/cheez.png`,friendLine:`二號手把還是你的，下次破關再一起。`,confessions:[`雙人破關紀錄我留著，二號手把永遠歸你。`,`看恐怖電影抓爆米花桶，你比鬼還嚇人。`,`罐頭汽水拉環幫你開好了，別講肉麻台詞。`,`戴同一副耳機聽原聲帶，臉才沒燙成番茄。`,`扭蛋機轉出的稀有貓咪，順手塞進你口袋。`,`貓草茶全推到你面前，這就是我的標準答案。`,`電玩城贏來的巨無霸玩偶，勉強讓你扛回家。`],dates:{kitchen:[{who:`cheez`,text:`打蛋器按鍵連發成功，糖霜應該沒有起泡。`},{who:`you`,text:`甜度不知道夠不夠，我拿湯匙挖點糖霜試吃。`},{who:`cheez`,text:`嘴角沾到糖霜了，系統判定防禦力為零。`},{who:`you`,text:`那這支湯匙的糖霜也分你吃，幫我評評分。`},{who:`cheez`,text:`用同一支湯匙試吃糖霜，這算犯規操作吧。`},{who:`you`,text:`你的耳根紅得像番茄，快說糖霜味道如何？`},{who:`cheez`,text:`少說肉麻話，我幫你把整盤蛋糕切好了。`},{who:`you`,text:`刀工真整齊，整塊蛋糕甜度完全滿分。`}],piano:[{who:`cheez`,text:`左右分工明確，你負責高音區鋼琴鍵即可。`},{who:`you`,text:`收到，低音和弦跟踏板就全交給你控制囉。`},{who:`cheez`,text:`糟糕，鞋底太滑踩空踏板，操作指令延遲。`},{who:`you`,text:`難怪剛才琴音突然斷掉，差點嚇我一跳。`},{who:`cheez`,text:`失誤一次而已，別盯著我踩踏板的腳看。`},{who:`you`,text:`看樂譜別看我，你的臉都紅成小番茄啦。`},{who:`cheez`,text:`別亂講話，我剛調好琴凳角度準備重開局。`},{who:`you`,text:`動作真俐落，這次鋼琴合奏絕對零失誤。`}],garden:[{who:`cheez`,text:`別動，我的鼻尖現在是蝴蝶的停機坪。`},{who:`you`,text:`噗，你鬥雞眼盯著牠的樣子好可愛。`},{who:`cheez`,text:`這不是可愛，是系統進入強制待機模式。`},{who:`you`,text:`那我幫你把檸檬水和三明治移近一點。`},{who:`cheez`,text:`謝了，再笑下去我的臉就要過熱當機。`},{who:`you`,text:`蝴蝶飛走了，快擦擦額頭上的汗吧。`},{who:`cheez`,text:`野餐墊分你一半，不准說肉麻感謝詞。`},{who:`you`,text:`知道啦，我們安靜吃三明治看花朵就好。`}]}},{id:`erange`,name:`ERANG-E`,animal:`小老虎忙內`,color:`#ff8fa3`,tagline:`直球高能量的忙內，不想被當小孩`,detail:`想到就衝，喜歡就大聲說。最怕別人把她當小孩，所以拼命想表現得很成熟。`,sprite:`sprites/erange.png`,friendLine:`雖然這次輸了，但我還是最可靠的小老虎！`,confessions:[`摩天輪升到最高點那秒，我喜歡你聽見沒！`,`切開整顆水蜜桃蛋糕前，先聽我大聲告白！`,`拍貼機裡扮鬼臉不算數，現在超成熟超認真！`,`繫上大人味領結來赴約，別再把我當小孩！`,`烤棉花糖焦掉也不冷戰，因為我最喜歡你！`,`穿著新買運動鞋衝上露台，搶先奪走你目光！`,`許願流星劃過屋頂瞬間，我的願望只有你！`],dates:{kitchen:[{who:`erange`,text:`我戴大烤箱手套握打蛋器，照樣超專業！`},{who:`you`,text:`手套太大了，你揮打蛋器差點掃翻糖霜。`},{who:`erange`,text:`才沒有失手，我剛才只是在幫糖霜熱身！`},{who:`you`,text:`先脫掉烤箱手套吧，不然麵粉全沾滿袖口。`},{who:`erange`,text:`男子漢不怕燙烤箱，偏要戴著做完這蛋糕！`},{who:`you`,text:`聽話摘下來，計時器快響了需要靈活手指。`},{who:`erange`,text:`好吧聽你的，等會兒看我單手轉打蛋器！`},{who:`you`,text:`這才像可靠的大人，快把蛋糕送進烤箱吧。`}],piano:[{who:`erange`,text:`這種快節奏樂譜難不倒我，直接加速彈吧！`},{who:`you`,text:`慢點慢點，我們的手指在鋼琴鍵上撞車了！`},{who:`erange`,text:`哇啊，左右手全纏在一起，鋼琴鍵按錯排！`},{who:`you`,text:`兩隻手差點打成死結，琴音變成了大混戰。`},{who:`erange`,text:`成熟大人懂得看樂譜配合，這次不搶拍了！`},{who:`you`,text:`那我們先深呼吸，重新在琴凳上坐端正。`},{who:`erange`,text:`預備起！聽我用踏板幫這段鋼琴加滿氣勢！`},{who:`you`,text:`默契十足，現在的琴音聽起來熱血又好聽。`}],garden:[{who:`erange`,text:`可惡，那陣怪風竟敢把野餐墊捲上天！`},{who:`you`,text:`它直接掛在鞦韆架上面飄來飄去了！`},{who:`erange`,text:`看我用成熟大人的方式俐落跳高抓回來！`},{who:`you`,text:`小心別踩壞旁邊剛開好的粉色花朵！`},{who:`erange`,text:`輕輕鬆鬆搞定，快誇我表現得很穩重！`},{who:`you`,text:`是是是，多虧你搶救了三明治和檸檬水。`},{who:`erange`,text:`以後花園約會全交給我保護，答應我喔！`},{who:`you`,text:`好，有這麼可靠的小老虎在我就放心了。`}]}}],t={kitchen:{name:`甜點廚房`,sub:`烤蛋糕比賽`,bg:`bg/kitchen.jpg`},piano:{name:`琴房`,sub:`鋼琴二重奏`,bg:`bg/piano.jpg`},garden:{name:`粉紅花園`,sub:`野餐＋盪鞦韆`,bg:`garden`}},n={kitchen:[{label:`幫他把臉上的麵粉輕輕擦掉`,pattern:`in-character`,delta:4,result:`他愣了一下，耳朵紅紅的，蛋糕也忘了顧。`},{label:`搶先挖一口蛋糕，餵到他嘴邊`,pattern:`bold`,delta:6,result:`他嚇了一跳，還是乖乖吃掉了，臉超紅。`},{label:`吐槽他的蛋糕一定烤焦了`,pattern:`landmine`,delta:0,result:`他氣鼓鼓地轉過身，決定一分鐘不理你。`}],piano:[{label:`輕輕幫他翻到下一頁樂譜`,pattern:`in-character`,delta:4,result:`他的手指頓了一下，琴音卻變得更溫柔了。`},{label:`趁他彈錯音，牽住他的手重彈一次`,pattern:`bold`,delta:6,result:`他整個人僵住，然後小小聲說：再彈一次。`},{label:`說他剛才那段彈得超難聽`,pattern:`landmine`,delta:0,result:`他把琴蓋闔上一半，假裝在看窗外的雲。`}],garden:[{label:`遞上冰檸檬水給他解渴`,pattern:`in-character`,delta:4,result:`他接過杯子，笑著說今天的太陽剛剛好。`},{label:`把花圈戴到他頭上，說很好看`,pattern:`bold`,delta:6,result:`他摀住臉，卻從指縫裡偷偷看你。`},{label:`笑他剛才差點被鞦韆甩出去`,pattern:`landmine`,delta:0,result:`他叉著腰抗議，說那是為了測試鞦韆。`}]};function r(t){let n=e.find(e=>e.id===t);if(!n)throw Error(`unknown character `+t);return n}function i(e){let t=[...e];for(let e=t.length-1;e>0;e--){let n=Math.floor(Math.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t}function a(t){return e.filter(e=>e.id!==t).map(e=>e.id)}function o(e){let n=i(a(e)),r=i(Object.keys(t));return[0,1,2].map(e=>({partner:n[e],scene:r[e]}))}var s=null,c=null,l=null,u=!1,d=[523.25,659.25,783.99,1046.5,783.99,659.25,587.33,698.46],f=[130.81,174.61,196,130.81];function p(e,t,n,r,i){if(!s||!c)return;let a=s.createOscillator(),o=s.createGain();a.type=r,a.frequency.value=e,o.gain.setValueAtTime(0,t),o.gain.linearRampToValueAtTime(i,t+.02),o.gain.exponentialRampToValueAtTime(1e-4,t+n),a.connect(o).connect(c),a.start(t),a.stop(t+n+.05)}function m(){return u}function h(){if(u)return;s||(s=new AudioContext,c=s.createGain(),c.gain.value=.5,c.connect(s.destination)),s.resume(),u=!0;let e=0,t=()=>{if(!u||!s)return;let n=s.currentTime+.05;p(d[e%d.length],n,.55,`triangle`,.16),e%2==0&&p(f[e/2%f.length|0],n,.9,`sine`,.1),e+=1,l=window.setTimeout(t,420)};t()}function g(){u=!1,l!==null&&(clearTimeout(l),l=null)}function _(){s&&u&&p(880,s.currentTime,.12,`sine`,.12)}function v(){if(!s||!u)return;let e=s.currentTime;p(1046.5,e,.4,`sine`,.14),p(1318.5,e+.12,.5,`sine`,.12)}var y=`subscribe-minive-v3-save`,b=document.getElementById(`app`),x=S();function S(){return{view:`title`,self:null,hearts:{},plan:[],dateIdx:0,lineIdx:0,confessIdx:0,confessLine:0,lastDelta:0,lastChoiceLabel:``,chosen:null,drawRevealed:!1}}function C(){try{localStorage.setItem(y,JSON.stringify(x))}catch{}}function w(){try{let e=localStorage.getItem(y);if(!e)return null;let t=JSON.parse(e);return t.self?t:null}catch{return null}}function T(){try{localStorage.removeItem(y)}catch{}}function E(e){return x.hearts[e]??0}function D(e){return e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`)}function O(){return`<div class="topbar"><span class="logo">💗 訂閱Minive</span><button class="icon-btn" id="music-btn">${m()?`🔊 音樂開`:`🔇 音樂關`}</button></div>`}function k(){return x.self?`<div class="hearts">${a(x.self).map(e=>{let t=r(e);return`<span class="heart-chip ${E(e)===0?`dim`:``}">💗 ${t.name} <b>${E(e)}</b></span>`}).join(``)}</div>`:``}function A(){let e=document.getElementById(`music-btn`);e&&(e.onclick=()=>{m()?g():h(),M()})}function j(e){x.view=e,C(),M()}function M(){switch(x.view){case`title`:N();break;case`howto`:P();break;case`choose`:I();break;case`draw`:L();break;case`date`:B();break;case`choice`:V();break;case`result`:H();break;case`summary`:U();break;case`confession`:W();break;case`final`:K();break;case`ending`:q()}A()}function N(){let t=w(),n=e.map(e=>`<img src="${e.sprite}" alt="${e.name}" />`).join(``);b.innerHTML=`<div class="stage"><div class="col-main title-wrap">
    ${O()}
    <h1>訂閱Minive</h1>
    <p class="sub">選一隻當你，隨機約會，最後五位輪流告白——你只能選一位 💗</p>
    <div class="sprite-row">${n}</div>
    <div class="title-btns">
      <button class="btn" id="start-btn">開始訂閱 💗</button>
      ${t?`<button class="btn ghost" id="continue-btn">繼續上次的約會</button>`:``}
    </div>
    <p class="hint">試玩版：3 場約會＋最終告白之夜<br/>音樂不會自動播放，點右上角開關才會響</p>
  </div></div>`,document.getElementById(`start-btn`).onclick=()=>{x=S(),x.view=`howto`,C(),M()};let r=document.getElementById(`continue-btn`);r&&t&&(r.onclick=()=>{x=t,M()})}function P(){b.innerHTML=`<div class="stage"><div class="col-main howto">
    ${O()}
    <h2>💗 怎麼玩 💗</h2>
    <div class="step"><span class="num">1</span><p><b>選一隻當你</b>，個性就是牠本人——害羞的隊長、溫柔的大姐、直球忙內，選誰就是誰。</p></div>
    <div class="step"><span class="num">2</span><p><b>系統隨機抽一位跟你約會</b>，地點每次不同：烤蛋糕、彈鋼琴、花園野餐。對話點一下推進一句，結束時選一個回應，心動值會漲。</p></div>
    <div class="step"><span class="num">3</span><p>約會結束後，<b>五位輪流跟你告白</b>，聽完之後——<b>你只能選一位</b>。沒有壞結局，沒選到的也會好好跟你當朋友。</p></div>
    <button class="btn" id="howto-ok">我知道了，開始選自己！</button>
    <p class="hint">上面三點看完再開始，就不會不知道在幹嘛囉 ✨</p>
  </div></div>`,document.getElementById(`howto-ok`).onclick=()=>j(`choose`)}var F=null;function I(){let t=e.map(e=>`
    <button class="pick-card ${F===e.id?`selected`:``}" data-id="${e.id}">
      <img src="${e.sprite}" alt="${e.name}" />
      <div class="pname">${e.name}</div>
      <div class="ptag">${e.animal}・${e.tagline}</div>
    </button>`).join(``),n=F?r(F):null;b.innerHTML=`<div class="stage"><div class="col-main">
    ${O()}
    <h2 class="section-title">💗 選一隻當你 💗</h2>
    <div class="detail-box">${n?`<b>${n.name}</b>（${n.animal}）<br/>${n.detail}`:`點一隻看看牠的個性，選定後你就是牠囉！`}</div>
    <div class="choose-grid">${t}</div>
    <div class="pad"><button class="btn" id="confirm-self" ${n?``:`disabled style="opacity:.45"`}>就是${n?n.name:`……`}了！</button></div>
  </div></div>`,document.querySelectorAll(`.pick-card`).forEach(e=>{e.onclick=()=>{F=e.dataset.id,_(),I()}});let i=document.getElementById(`confirm-self`);i&&n&&(i.onclick=()=>{x.self=n.id,x.plan=o(n.id),x.hearts={},x.dateIdx=0,x.lineIdx=0,x.drawRevealed=!1,v(),j(`draw`)})}function L(){let e=x.plan[x.dateIdx],n=r(e.partner),i=t[e.scene];b.innerHTML=`<div class="stage"><div class="col-main draw-wrap">
    ${O()}
    <h2 class="section-title">第 ${x.dateIdx+1} 場約會・訂閱抽卡</h2>
    ${x.drawRevealed?`
      <div class="draw-card">
        <img src="${n.sprite}" alt="${n.name}" />
        <div class="dc-name">${n.name}</div>
        <div class="dc-scene">📍 ${i.name}・${i.sub}</div>
      </div>
      <p>今天的約會對象是 <b>${n.name}</b>！<br/>地點：<b>${i.name}（${i.sub}）</b></p>
      <button class="btn" id="go-date">出發去約會 💗</button>
    `:`
      <div class="draw-card"><div class="dc-q">？</div><div class="dc-name">今天會抽到誰？</div><div class="dc-scene">點一下開卡</div></div>
      <button class="btn" id="reveal">開卡！</button>
    `}
    ${k()}
    <div class="progress-dots">${[0,1,2].map(e=>`<span class="${e<x.dateIdx?`on`:``}"></span>`).join(``)}</div>
  </div></div>`;let a=document.getElementById(`reveal`);a&&(a.onclick=()=>{x.drawRevealed=!0,v(),C(),M()});let o=document.getElementById(`go-date`);o&&(o.onclick=()=>{x.lineIdx=0,j(`date`)})}function R(e){return e===`garden`?`garden`:``}function z(e){return e===`garden`?`<span class="flower" style="top:12%;left:6%">🌸</span><span class="flower" style="top:20%;right:8%">🌼</span><span class="flower" style="bottom:38%;left:12%">🌷</span><span class="flower" style="top:8%;right:28%">🦋</span>`:``}function B(){let e=x.plan[x.dateIdx],n=r(e.partner),i=t[e.scene],a=n.dates[e.scene],o=a[x.lineIdx],s=r(x.self),c=o.who===`you`?`${s.name}（你）`:n.name,l=i.bg===`garden`?``:`background-image:url('${i.bg}')`;b.innerHTML=`<div class="stage"><div class="col-main" style="display:flex;flex-direction:column;flex:1">
    ${O()}
    ${k()}
    <div class="scene-bg ${R(e.scene)}" style="${l}">
      ${z(e.scene)}
      <span class="label">📍 ${i.name}・${i.sub}（第 ${x.dateIdx+1} / 3 場）</span>
      <img class="sprite you ${o.who===`you`?`speaking`:``}" src="${s.sprite}" alt="${s.name}" />
      <img class="sprite ${o.who===`you`?``:`speaking`}" src="${n.sprite}" alt="${n.name}" />
    </div>
    <div class="dialog" id="dialog">
      <span class="who ${o.who===`you`?`you`:``}">${c}</span>
      <p class="text">${D(o.text)}</p>
      <p class="next">${x.lineIdx<a.length-1?`點一下繼續 ▼`:`點一下選回應 ▼`}</p>
    </div>
  </div></div>`,document.getElementById(`dialog`).onclick=()=>{_(),x.lineIdx<a.length-1?(x.lineIdx+=1,C(),M()):j(`choice`)}}function V(){let e=x.plan[x.dateIdx],i=r(e.partner),a=t[e.scene],o=n[e.scene];b.innerHTML=`<div class="stage"><div class="col-main">
    ${O()}
    <h2 class="section-title">💗 該怎麼回應 ${i.name}？</h2>
    <p class="hint" style="margin-bottom:4px">約會結束了，選一個回應——${a.name}的回憶就停在這一刻。</p>
    <div class="choice-list">
      ${o.map((e,t)=>`<button class="choice-btn" data-i="${t}">${D(e.label)}<br/><span style="font-size:12px;color:var(--ink-soft)">${e.pattern===`in-character`?`照個性回應`:e.pattern===`bold`?`大膽越線`:`踩雷`}</span></button>`).join(``)}
    </div>
    ${k()}
  </div></div>`,document.querySelectorAll(`.choice-btn`).forEach(t=>{t.onclick=()=>{let n=o[Number(t.dataset.i)];x.hearts[e.partner]=E(e.partner)+n.delta,x.lastDelta=n.delta,x.lastChoiceLabel=n.label,v(),j(`result`)}})}function H(){let e=x.plan[x.dateIdx],t=r(e.partner),i=n[e.scene].find(e=>e.label===x.lastChoiceLabel);b.innerHTML=`<div class="stage"><div class="col-main choice-result">
    ${O()}
    <div class="card">
      <h2 style="color:var(--pink-deep)">${t.name} 的心動值</h2>
      <div class="delta">💗 +${x.lastDelta}</div>
      <p style="line-height:1.7">${D(i?i.result:``)}</p>
      <p style="margin-top:10px;color:var(--ink-soft)">現在 ${t.name} 對你的心動值是 <b style="color:var(--pink-deep)">${E(e.partner)}</b></p>
      <br/><button class="btn" id="result-next">繼續 💗</button>
    </div>
  </div></div>`,document.getElementById(`result-next`).onclick=()=>j(`summary`)}function U(){let e=x.plan[x.dateIdx],n=r(e.partner),i=t[e.scene],a=x.dateIdx===2;b.innerHTML=`<div class="stage"><div class="col-main choice-result">
    ${O()}
    <div class="card">
      <img src="${n.sprite}" alt="${n.name}" style="width:120px" />
      <h2 style="color:var(--pink-deep);margin-top:6px">${i.name}・約會結束</h2>
      <p style="line-height:1.7;margin-top:8px">跟 ${n.name} 的${i.sub}結束了。<br/>目前心動值：<b style="color:var(--pink-deep)">${E(e.partner)}</b></p>
      <br/><button class="btn" id="summary-next">${a?`前往告白之夜 🌙`:`抽下一場約會 💗`}</button>
    </div>
    ${k()}
  </div></div>`,document.getElementById(`summary-next`).onclick=()=>{x.dateIdx>=2?(x.confessIdx=0,x.confessLine=0,j(`confession`)):(x.dateIdx+=1,x.drawRevealed=!1,x.lineIdx=0,j(`draw`))}}function W(){let e=a(x.self),t=r(e[x.confessIdx]),n=t.confessions[x.confessLine],i=x.confessLine===t.confessions.length-1,o=e.map((e,t)=>{let n=r(e);return`<img class="${t===x.confessIdx?`active`:``}" src="${n.sprite}" alt="${n.name}" />`}).join(``);b.innerHTML=`<div class="stage"><div class="col-main" style="display:flex;flex-direction:column;flex:1">
    ${O()}
    <div class="confess-row">${o}</div>
    <div class="scene-bg terrace">
      <span class="star" style="top:10%;left:12%">✦</span><span class="star" style="top:16%;right:16%">✦</span><span class="star" style="top:6%;left:46%">✦</span><span class="star" style="top:24%;left:30%">✦</span><span class="star" style="top:20%;right:34%">✦</span>
      <span class="label">🌙 屋頂星空露台・告白之夜（${x.confessIdx+1} / 5）</span>
      <img class="sprite speaking" src="${t.sprite}" alt="${t.name}" style="width:52%;max-width:230px" />
    </div>
    <div class="dialog" id="dialog">
      <span class="who">${t.name} 告白中</span>
      <p class="text">${D(n)}</p>
      <p class="next">點一下繼續 ▼</p>
    </div>
  </div></div>`,document.getElementById(`dialog`).onclick=()=>{_(),i?x.confessIdx<4?(x.confessIdx+=1,x.confessLine=0,v(),C(),M()):j(`final`):(x.confessLine+=1,C(),M())}}var G=null;function K(){let e=a(x.self);b.innerHTML=`<div class="stage"><div class="col-main">
    ${O()}
    <h2 class="section-title">💗 五位都告白完了 💗</h2>
    <p class="hint" style="margin-bottom:12px">現在輪到你了——<b>只能選一位</b>，跟他說出你的心意。<br/>沒選到的四位，也會好好跟你當朋友，不會有壞結局。</p>
    <div class="final-grid">
      ${e.map(e=>{let t=r(e);return`<button class="final-card" data-id="${e}" style="${G===e?`border-color:var(--pink);box-shadow:0 0 0 4px #ffd9e6`:``}">
          <img src="${t.sprite}" alt="${t.name}" />
          <span><span class="fname">${t.name}</span> ${G===e?`💗`:``}<br/><span class="fheart">${t.tagline}<br/>心動值：${E(e)}</span></span>
        </button>`}).join(``)}
    </div>
    <div class="pad"><button class="btn" id="final-confirm" ${G?``:`disabled style="opacity:.45"`}>${G?`就是 ${r(G).name} 了！`:`先選一位……`}</button></div>
  </div></div>`,document.querySelectorAll(`.final-card`).forEach(e=>{e.onclick=()=>{G=e.dataset.id,_(),K()}});let t=document.getElementById(`final-confirm`);t&&G&&(t.onclick=()=>{x.chosen=G,v(),j(`ending`)})}function q(){let e=r(x.self),t=r(x.chosen),n=a(x.self).filter(e=>e!==x.chosen).map(e=>{let t=r(e);return`<div class="friend-line"><img src="${t.sprite}" alt="${t.name}" /><span><b>${t.name}</b>：${t.friendLine}</span></div>`}).join(``);b.innerHTML=`<div class="stage"><div class="col-main">
    ${O()}
    <div class="ending-hero">
      <img src="${t.sprite}" alt="${t.name}" />
      <h2>💗 ${e.name} × ${t.name} 💗</h2>
      <p style="line-height:1.8">「${D(t.confessions[0])}」<br/>你們的心動值：<b style="color:var(--pink-deep)">${E(t.id)}</b><br/>從今天起，你們就是彼此的專屬約會對象了。</p>
    </div>
    <h3 style="text-align:center;color:var(--pink-deep);margin-bottom:10px">其他四位的心意</h3>
    <div class="friend-list">${n}</div>
    <div class="pad">
      <button class="btn" id="replay">再玩一次（換一隻當自己）</button>
      <p class="hint">試玩版結束 💗 謝謝你玩《訂閱Minive》！</p>
    </div>
  </div></div>`,document.getElementById(`replay`).onclick=()=>{T(),x=S(),F=null,G=null,M()}}M();