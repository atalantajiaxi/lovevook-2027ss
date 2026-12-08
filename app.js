const products=[
 {id:'6913',tier:'image',tierName:'品牌形象款',name:'The Everyday Poise Tote',image:'assets/6913_设计稿.png',line:'柔和大地色，与一天的节奏同行。',intro:'电脑手提包。大地色和柔和弧线，适合通勤、工位与短途场景；本次承担松弛而精致的职业形象。',focus:'30–45 岁职场通勤女性；重视品质、职业形象和日常多场景适用性。',instagram:'Reel 以早晨通勤、办公室和下班路上串起同一只包；Carousel 拆解配色、上身比例和设计细节。',tiktok:'真人上身与通勤记录；用真实动作证明工作日也能保持松弛感。',creator:'Mid 1、Micro 2、Nano 2 个 IG 内容席位；筛选职业穿搭与轻差旅创作者，重点看 30–45 岁美国女性受众。',pr:'优先向时尚配饰和品质工作包编辑提出“长期使用的通勤包”选题；准备量产实物与工艺事实卡。',crm:'高互动老客优先预览；邮件讲职业衣橱升级，会员提供非折价礼遇。',site:'系列页展示真人上身、轮廓与细节，和 6922 做工作场合对比；电脑适配和材质以实测确认。'},
 {id:'6922',tier:'image',tierName:'品牌形象款',name:'The Modern Heritage Tote',image:'assets/6922_设计稿.png',line:'为重要的工作场合，留下从容的轮廓。',intro:'电脑手提包。复古配色、曲线翻盖与更正式的包型，适合会议、客户拜访和商务通勤。',focus:'30–45 岁职场通勤女性；偏好正式、精致且可以解释品质溢价的包袋。',instagram:'客户会议穿搭、翻盖和五金细节；先近景展示做工，再给上身比例与办公室场景。',tiktok:'通勤到客户会议的 10–20 秒转场；以真实动作呈现职业形象。',creator:'Mid 1、Micro 2、Nano 2 个 IG 内容席位；职业女性、商务差旅与精致衣橱创作者。',pr:'时尚与职场生活方式媒体，角度为高品质工作包和职业衣橱；不使用竞品名称作公开比较。',crm:'高价值老客与高互动订阅者预约预览，邮件解释设计细节与使用场景。',site:'展示尺寸、材质、结构、保养和真实会议装载；与 6913 区分正式度。'},
 {id:'6905',tier:'brand',tierName:'品牌形象款',name:'The Pocketed Fashion Tote',image:'assets/6905_配色.png',line:'好看，也让常用物品触手可及。',intro:'倒梯形托特，前幅多口袋与撞色设计。外部收纳是它区别于普通工作托特的视觉和功能入口。',focus:'30–45 岁职场通勤女性；关注工作日穿搭与快捷取物。',instagram:'一只包三套办公室穿搭；Reel 演示前袋分别放手机、卡包与钥匙。',tiktok:'“不再翻找钥匙”取物测试；前 2 秒直接展示外袋用途。',creator:'Micro 3、Nano 3 个 IG 内容席位；成熟职场穿搭与收纳型创作者。',pr:'配饰趋势、实用时尚和职场衣橱选题；材质名称需技术确认。',crm:'颜色投票和通勤造型邮件；会员优先选色。',site:'首屏给正面口袋和上身，次屏说明口袋尺寸、内装与材质；避免未经确认的真皮/真麂皮表述。'},
 {id:'6908',tier:'brand',tierName:'品牌形象款',name:'The Convertible Everyday Bag',image:'assets/6908_配色.png',line:'从办公室走到晚餐，不必换包。',intro:'小巧软质单肩包，可腋下背或加长肩带斜挎。重点是轻便与上班后的背法切换。',focus:'30–45 岁职场通勤女性；需要办公室到下班社交的灵活穿搭。',instagram:'“9 to 9, same bag”：肩背到斜挎的动作演示；Carousel 展示身高比例和可装物。',tiktok:'15 秒背法切换，清楚演示更换肩带。',creator:'Micro 3、Nano 3 个 IG 内容席位；职场穿搭和城市生活创作者。',pr:'轻便日常包与职业礼物清单。',crm:'向浏览小包或购买过大托特的职场会员介绍互补搭配。',site:'展示两种背法、上身比例、可装物和不能装的尺寸边界；长肩带是否随包附送需核实。'},
 {id:'6915',tier:'brand',tierName:'品牌形象款',name:'The Spring Detail Handbag',image:'assets/6915_配色.png',line:'让春夏的细节，进入工作日。',intro:'编织肩带与花朵挂饰构成鲜明的季节语言。主场景仍是通勤与办公室，周末和度假为延展。',focus:'30–45 岁职场通勤女性；希望职业穿搭兼有春夏色彩和柔和细节。',instagram:'白衬衫、西装、针织三套通勤穿搭；编织与花饰近景。',tiktok:'一处配饰改变基础通勤装的快速转场。',creator:'Micro 2、Nano 3 个 IG 内容席位；职场春夏衣橱与短途旅行创作者。',pr:'职场春夏配饰与季节造型选题。',crm:'首发颜色预览、会员选色投票。',site:'明确花饰是否可拆、长肩带是否附送、真实可装物和不同背法。'},
 {id:'6320',tier:'brand',tierName:'品牌形象款',name:'The Soft Academy Shoulder Bag',image:'assets/6320_配色.png',line:'复古而柔和的工作日肩包。',intro:'枕头包轮廓、自然褶皱、轻便软质包体与爱心镜子细节。以成熟的复古职场风格传播。',focus:'30–45 岁职场通勤女性；偏好柔和复古风格与轻便肩背。',instagram:'黑白棕职场造型、褶皱质感和上身比例；一周工作装穿搭。',tiktok:'西装与周末休闲装双场景对比，仍以工作日为主。',creator:'Micro 2、Nano 3 个 IG 内容席位；成熟职场与复古穿搭创作者。',pr:'办公室衣橱和时尚生活方式栏目，不走校园或初职场角度。',crm:'按通勤风格偏好推选色邮件和会员搭配内容。',site:'先展示包型和上身，再给装载边界与爱心镜子细节；不把局部皮革描述推断为整包真皮。'},
 {id:'6316',tier:'business',tierName:'品牌形象款',name:'The Expandable Work Tote',image:'assets/6316_配色.png',line:'装得下一个忙碌工作日。',intro:'可拓展侧围、行李箱织带、隐藏插袋与水杯收纳的电脑手提包。以真实装载为核心。',focus:'30–45 岁职场通勤女性；高频携带电脑、文件和水杯的移动办公者。',instagram:'完整工作日装包：电脑、文件、水杯、随身物；展示扩容前后。',tiktok:'前 2 秒先给扩容结果，再连续演示装载，不靠剪辑夸大容量。',creator:'Micro 4、Nano 4 个 IG 内容席位；职场工作包评测与商务差旅创作者。',pr:'实用工作包和商务差旅装备榜单；电脑尺寸和防护性能先实测。',crm:'按电脑包浏览行为发功能邮件；会员提供换购或积分内容。',site:'必须提供尺寸表、重量、电脑/水杯实装、扩容与行李箱场景；按贡献毛利和退货率决定放量。'},
 {id:'6328',tier:'business',tierName:'品牌形象款',name:'The Floral Accent Laptop Tote',image:'assets/6328_配色.png',line:'看起来精致，工作容量也清楚。',intro:'低饱和撞色、弧线轮廓、花卉挂饰和可自立侧围；PLM 标注可放 15.6 英寸电脑。',focus:'30–45 岁职场通勤女性；希望工作包兼顾穿搭感与容量。',instagram:'先展示职场穿搭，再连续实装电脑与水杯，最后呈现桌面自立。',tiktok:'“看起来不像电脑包”的办公室使用视频；尺寸须样品验证。',creator:'Micro 4、Nano 4 个 IG 内容席位；职业穿搭和电脑包评测创作者。',pr:'工作包、商务差旅与职业礼物选题。',crm:'针对看过电脑包未购买的人群，邮件解释风格和容量；会员做配色偏好调查。',site:'展示电脑型号示例、侧围、挂饰和自立效果；PLM 与设计附件对花型称呼不一致，对外暂称“花卉挂饰”。'}
];

/* 卡片首图统一使用设计图（p.image）；上身/实物图仅在弹窗 gallery 中作为可切换的第二/第三张。
   注意：只有 6913 / 6922 拥有用户提供的样包上身与实物照片，其余六款目前只有配色设计图。
   这些样包照片经过 AI 修整，非量产实物；对外物料须保留此标注。 */
const productMedia={
 '6913':{gallery:[['assets/6913_设计稿.png','PLM 设计图 · 非量产实拍'],['assets/6913-real-retouched.png','样包上身照片（AI 调色修整）']]},
 '6922':{gallery:[['assets/6922_设计稿.png','PLM 设计图 · 非量产实拍'],['assets/6922-real-retouched.png','样包正面（AI 背景修整）'],['assets/6922-real-worn.jpg','样包上身原图']]}
};
const productDetails={
 '6913':{shape:'柔和的宽口托特轮廓，肩带与两侧系带形成松弛的外观；大地色适合通勤与周末切换。',material:'样包呈哑光细纹表面与撞色肩带；主料、辅料、里料和五金成分仍待技术资料确认。',function:'电脑手提包定位。实物需确认开口、内部分区、肩带长度与电脑适配尺寸。',concept:'以低饱和色、曲线与侧边系带回应「花色人生」，让职业包更柔和。'},
 '6922':{shape:'更挺括的横向托特，前幅弧线翻盖、撞色肩带与侧围细节构成较正式的商务外观。',material:'样包可见细纹表面、撞色拼接与明线；不据此判断真皮。主辅料和金属件规格待确认。',function:'面向会议与商务通勤的电脑手提包；需实测电脑尺寸、空包重量、开口和肩背舒适度。',concept:'把系列的柔和弧线收束在更利落的包型中，作为职业衣橱里的正式款。'},
 '6905':{shape:'倒梯形托特，前幅多口袋与撞色拼接是识别点。',material:'PLM 描述有皮革与麂皮撞色，但这不等于已确认真皮或真麂皮；主辅料与吊牌口径待核。',function:'外袋为手机、卡包和钥匙提供快捷取用位置；各袋口的实际尺寸需样品验证。',concept:'把收纳直接变成外观语言，让工作包的功能也参与穿搭。'},
 '6908':{shape:'小巧的软质单肩包，线条自然下垂，适合更轻的工作日装载。',material:'PLM 仅写「皮质柔软」，具体材质、内里与肩带成分尚未确认。',function:'主打腋下背与加长肩带斜挎切换；长肩带是否随包附送、可装物边界待实物核实。',concept:'从办公室延伸到下班后的城市生活，以背法变化表达一包多场景。'},
 '6915':{shape:'编织肩带与花卉挂饰构成春夏辨识度，包身保持简洁。',material:'编织部件、包身与挂饰的材质尚未确认；不得将外观推断为特定纤维或皮革。',function:'需确认花饰能否拆卸、长肩带配置、开口与真实容量。',concept:'把系列花卉意象落在可见的细节上，同时保持工作日穿搭的克制。'},
 '6320':{shape:'枕头包轮廓与自然褶皱，软质包体形成复古而轻松的肩背比例。',material:'PLM 提及爱心元素皮革镜子，但不能推断整包为真皮；包体与里料成分待确认。',function:'适合日常轻装；需核对肩带长度、开口、配件及可装物。',concept:'以柔软褶皱和小巧细节，呈现工作日更轻松的一面。'},
 '6316':{shape:'结构清晰的工作托特，侧围可拓展，强调装载前后可见的变化。',material:'面料、里料、五金与防护性能均待量产样品和技术资料确认。',function:'PLM 提及行李箱织带、隐藏插袋和水杯收纳；需实测电脑、水杯与文件的同时装载。',concept:'把繁忙工作日的物品有序带走，让每个功能都能被真实演示。'},
 '6328':{shape:'低饱和撞色、前幅斜线与花卉挂饰，柔和外观下保留挺立侧围。',material:'PLM 写有「棕色皮质侧围」，不据此宣称真皮；包身、侧围、里料及挂饰材质待确认。',function:'PLM 标注可放 15.6 英寸电脑，需以实物电脑型号和厚度验证；桌面自立也需样品实测。',concept:'把春夏花卉细节与工作容量放在同一只托特里。'}
};

const grid=document.querySelector('#productGrid');
grid.innerHTML=products.map((p,i)=>`<button class="product-card reveal" type="button" data-id="${p.id}" data-tier="${p.tier}" aria-label="查看 ${p.id} 产品详情"><div class="card-image"><img src="${p.image}" alt="${p.id} 产品设计图" loading="lazy">${productMedia[p.id]?'<span class="card-viewhint">点进看上身 / 实物 ↗</span>':''}</div><div class="card-meta"><span>LOVEVOOK / ${p.id}</span><span class="card-tier">${p.tierName}</span></div><h3>${p.id}</h3><p>${p.line}</p></button>`).join('');

const dialog=document.querySelector('#productDialog');
const dialogContent=document.querySelector('#dialogContent');
const dialogClose=document.querySelector('#dialogClose');
let lastFocus=null;
function openProduct(id){
 const p=products.find(x=>x.id===id); if(!p)return;
 const d=productDetails[id], m=productMedia[id]; lastFocus=document.activeElement;
 const gallery=m?.gallery||[[p.image,'PLM 设计图']];
 dialogContent.innerHTML=`<div class="dialog-layout"><div class="dialog-image"><img id="dialogHero" src="${gallery[0][0]}" alt="${p.id} ${gallery[0][1]}"><span id="dialogImageLabel">${gallery[0][1]}</span><div class="dialog-thumbs">${gallery.map(([src,label],i)=>`<button type="button" data-src="${src}" data-label="${label}" class="${i===0?'selected':''}" aria-label="查看${label}"><img src="${src}" alt=""></button>`).join('')}</div></div><div class="dialog-copy"><span class="dialog-kicker">${p.tierName.toUpperCase()} / STYLE ${p.id}</span><h2 id="dialogTitle">${p.id}</h2><h3>${p.name}</h3><p class="dialog-intro">${p.intro}</p><div class="product-facts"><section><span>01 / 包型与设计</span><p>${d.shape}</p></section><section><span>02 / 材料与质感</span><p>${d.material}</p></section><section><span>03 / 结构与使用</span><p>${d.function}</p></section><section><span>04 / 系列概念</span><p>${d.concept}</p></section></div><p class="dialog-note">样包照片由用户提供，其中标注修整的图像经过 AI 视觉处理，仅用于内部提案；设计图与实物颜色可能不同。英文名为内部工作名。最终材质、颜色、尺寸和功能以量产样品及技术资料为准。</p></div></div>`;
 dialogContent.querySelectorAll('.dialog-thumbs button').forEach(btn=>btn.addEventListener('click',()=>{dialogContent.querySelector('#dialogHero').src=btn.dataset.src;dialogContent.querySelector('#dialogHero').alt=`${p.id} ${btn.dataset.label}`;dialogContent.querySelector('#dialogImageLabel').textContent=btn.dataset.label;dialogContent.querySelectorAll('.dialog-thumbs button').forEach(b=>b.classList.toggle('selected',b===btn))}));
 dialog.showModal(); document.body.classList.add('modal-open'); dialogClose.focus();
}
grid.addEventListener('click',e=>{const card=e.target.closest('.product-card');if(card)openProduct(card.dataset.id)});
dialogClose.addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});dialog.addEventListener('close',()=>{document.body.classList.remove('modal-open');lastFocus?.focus()});

document.querySelectorAll('.filter').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(b=>{b.classList.toggle('active',b===btn);b.setAttribute('aria-pressed',String(b===btn))});const f=btn.dataset.filter;document.querySelectorAll('.product-card').forEach(card=>{card.hidden=f!=='all'&&card.dataset.tier!==f})}));

const tabs=[...document.querySelectorAll('.tab-list button[data-tab]')];
const panels=tabs.map(tab=>document.getElementById('tab-'+tab.dataset.tab));
function setCurrent(index){tabs.forEach((tab,i)=>tab.setAttribute('aria-current',i===index?'step':'false'));document.getElementById('channelProgress').textContent=String(index+1).padStart(2,'0')+' / '+String(tabs.length).padStart(2,'0')}
tabs.forEach((tab,index)=>{tab.addEventListener('click',()=>panels[index].scrollIntoView({behavior:'smooth',block:'start'}));tab.addEventListener('keydown',e=>{if(!['ArrowDown','ArrowUp','ArrowRight','ArrowLeft'].includes(e.key))return;e.preventDefault();const next=Math.max(0,Math.min(tabs.length-1,index+(['ArrowDown','ArrowRight'].includes(e.key)?1:-1)));tabs[next].focus();panels[next].scrollIntoView({behavior:'smooth',block:'start'})})});
const panelObserver=new IntersectionObserver(entries=>{const visible=entries.filter(e=>e.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio)[0];if(visible)setCurrent(panels.indexOf(visible.target))},{threshold:[.2,.4,.6],rootMargin:'-12% 0px -30% 0px'});panels.forEach(p=>panelObserver.observe(p));
const menuButton=document.querySelector('#menuButton'),mobileMenu=document.querySelector('#mobileMenu');menuButton.addEventListener('click',()=>{const open=mobileMenu.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'关闭菜单':'打开菜单')});mobileMenu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{mobileMenu.classList.remove('open');menuButton.setAttribute('aria-expanded','false');menuButton.setAttribute('aria-label','打开菜单')}));

const header=document.querySelector('#siteHeader'),progress=document.querySelector('#scrollProgress');let ticking=false;function onScroll(){if(ticking)return;ticking=true;requestAnimationFrame(()=>{header.classList.toggle('scrolled',window.scrollY>window.innerHeight*.7);const max=document.documentElement.scrollHeight-window.innerHeight;progress.style.width=(max>0?window.scrollY/max*100:0)+'%';ticking=false})}window.addEventListener('scroll',onScroll,{passive:true});onScroll();
const motion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if(motion){document.querySelectorAll('.reveal').forEach(el=>el.classList.add('visible'))}else{const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.08,rootMargin:'0px 0px -35px 0px'});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el))}
window.addEventListener('load',()=>setTimeout(()=>document.querySelector('#loadScreen')?.remove(),2400));
