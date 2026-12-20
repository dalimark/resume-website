'use strict';
(() => {
const $ = (q,root=document) => root.querySelector(q);
const $$ = (q,root=document) => [...root.querySelectorAll(q)];
const icon = key => '<svg class="icon" aria-hidden="true"><use href="#'+key+'"/></svg>';
const url = (id,ext='jpg') => 'https://jumk-1455880023.cos.ap-guangzhou.myqcloud.com/jumk-studio-v1/'+id+'.'+ext;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const pointer = matchMedia('(hover: hover) and (pointer: fine)');
const phone = matchMedia('(max-width:760px)');
const pad = n=>String(n).padStart(2,'0');
const films = {
 sea:['珠海来信','AI 影像','00:30','城市艺术宣传片 · 破弧版','以一封信串起渔女、情侣路和日月贝。用 Astra 6.3 经过三轮分镜与转场调整，让海浪、折扇和邮票接力换景。','sea'],
 baby:['宝贝日常 · 忘带手表','AI 影像','01:42','3D 连载动画 · 第 1 集','四集原创动画中的第一集。用角色三视图、场景编号和声纹参考，让森森一家在不同时间、不同地点保持一致。','baby'],
 yang:['南山科普说','科普访谈','01:16','杨子峰访谈 · 拍摄与后期','负责现场布景、拍摄和后期制作，结合示意动画、动态字幕条与调色，交付访谈成片。','yang'],
 vaccine:['疫苗的前世今生','MG 动画','01:55','科普动画 · 信息可视化','把历史资料、时间线和角色动画放在同一个故事里，独立完成分层设计、关键帧动画与转场。','vaccine'],
 pgc:['大型赛事、PGC 节目与政务联播','直播统筹','19 图','虎牙直播 · 演播厅与大型活动视觉包装','统筹 LPL 夏季赛/季后赛观赛场、2020 MSC 季中杯、英雄联盟手游战神杯、云顶之弈设计师专访及 2021 国家网络安全宣传周政务联播等十余档重磅直播视觉。','pgc_01'],
 game:['俄罗斯方块竞技训练','独立开发','00:58','iOS 真机回放 · 独立开发','一人完成玩法策划、界面动效和回放系统，迭代超过 100 次。内含 12 种玩法、224 关课程，视频记录了 53.27 秒完成 40 行的过程。','tunnel','sprint'],
 dance:['萌鸡 What a Day','AI 影像','00:33','音乐动画 · 创意二创','围绕音乐节拍编排群舞，用不同光线和场景衔接同一组角色的动作。','dance'],
 girl:['小花的故事','AI 影像','00:27','医学科普 · 动画短片','从家人的视角讲小花的就医故事。统一人物与病房场景，完成分镜、动态生成和后期精修。','girl'],
 zhang:['睿呼吸早行动','科普访谈','01:02','张文宏访谈 · 剪辑与包装','围绕流感主题剪辑访谈，结合主持人提问、专家解读和时间线图形，梳理节目节奏。','zhang'],
 mom:['妈妈的守护','AI 影像','03:12','医学科普 · 微电影','从脚本拆解与角色定妆开始，生成分镜画面，再用 After Effects 修复画面中的文字和细节。','mom'],
 flu:['感冒流感分不清','MG 动画','03:09','系列科普 · 角色动效','通过家庭情景与角色对话引出主题，用分层工程和可复用转场统一系列动画的视觉风格。','flu'],
 yin:['疫去安来','科普访谈','02:37','印根权访谈 · 节目制作','将生活场景、演播室对谈与图形讲解串联起来，完成剪辑、字幕校对、调色和包装。','yin'],
 lung:['慢阻肺早筛新武器','MG 动画','03:04','产品演示 · 动态图形','为便携式肺功能仪设计演示画面，结合人物动效、数据图表和实拍素材完成信息编排。','lung'],
 esport_calabiyau:['卡拉彼丘嘉年华 · 主 KV 包装','电竞包装','00:10','全国高校赛 · 动态主 KV','为《卡拉彼丘嘉年华全国高校赛》打造的动态主视觉包装，融合角色立绘分层动效、海浪光影与赛事主标题动画。','esport_calabiyau'],
 esport_kog:['王者荣耀全国赛 · 舞美大屏包装','电竞包装','00:17','天美电竞 · 舞台多屏联动视觉','覆盖主舞台 LED 巨幕、选手立柱屏与对战 KV 的多屏联动包装，以霓虹光轨强化线下总决赛现场氛围。','esport_kog'],
 esport_coa:['晶核全民冠军赛 · 赛事转场','电竞包装','00:03','COC 赛事 · 高能动态转场','高冲击力红蓝撞色波点图形与赛事徽标动态转场，适配导播台直播画面高速切换。','esport_coa'],
 esport_dota2:['DOTA2 · WPC 世界职业精英赛','电竞包装','00:56','WPC-ACE · 赛事宣传与包装','世界电子竞技职业精英赛（WPC）赛事包装与宣传短片，结合选手特写剪辑、粗粝字效动效与赛事品牌落版。','esport_dota2'],
 promo_kepu:['南山呼吸健康论坛 · 科普大会宣传片','宣传片','02:12','权威峰会 · 科技视觉与实拍剪辑','融合城市航拍三维科技线框包装、院士及专家多形态科普成果展示与大会实拍，完成大气严谨的峰会宣传片。','promo_kepu'],
 promo_shanhai:['山海胶连 · 青岛研学宣传片','宣传片','00:32','行业峰会 · 动态图形与宣传快剪','广东省定制家居协会 × 正和岛企业领袖青岛研学之旅宣传片，结合城市航拍、动感字效转场与水墨粒子落版。','promo_shanhai'],
 promo_xianhu:['仙湖植物园 · 英文纪录片','宣传片','07:22','国际科普 · 全景宽银幕纪录片','深圳市中国科学院仙湖植物园英文科普纪录片，融合古植物侏罗纪 CG 场景、航拍生态与中英双语叙事剪辑，适配展馆宽幅银幕放映。','promo_xianhu'],
 tunnel:['40L 竞速 · 动效卡','独立开发','00:04','游戏视觉 · 循环动效','用 AE 制作速度感与纵深感，配合竞速玩法的模式入口。','tunnel'],
 tsd:['TSD 专项训练 · 动效卡','独立开发','00:04','游戏视觉 · 循环动效','将发光材质、方块运动与背景光轨组合成训练模式的循环动画。','tsd']
};
const library = Object.keys(films).filter(k=>!['tunnel','tsd'].includes(k));
const gameSet=['game','tunnel','tsd'];
const albums = {
 sea:['珠海来信 · 分镜',[['zhuhai_yunu','渔女捧起晨光'],['zhuhai_12frames','全片十二帧分镜总览']]],
 baby:['宝贝日常 · 角色与场景',[['baby_scene','室内乐园全景'],['baby_sensen','森森的角色三视图'],['baby_cat','小猫豆丁'],['baby_char','妈妈的服装与造型'],['baby_dad','爸爸的角色三视图'],['baby_dining','清晨的家庭餐厅'],['baby_room','夜灯下的儿童房'],['baby_beach','第四集的海边外景']]],
 guitu:['归途 · 短剧筹备',[['guitu_scene','剪辑工位与调色台'],['guitu_char','阿远的面部与全身设定'],['guitu_chen','陈主任的职场造型'],['guitu_lin','林慧的角色三视图'],['guitu_s01','开场的谈话室'],['guitu_s04','主任办公室'],['guitu_s12','访谈演播棚'],['guitu_s10','日光下的街道']]],
 pgc:['大型赛事、PGC 节目与政务联播',[
  ['pgc_01','2021 LPL 夏季赛《登场破万象》· 演播主 KV'],
  ['pgc_02','2021 国家网络安全宣传周（番禺网信办 / 公安分局 × 虎牙）政务联播 KV'],
  ['pgc_03','英雄联盟手游《战神杯》先锋邀请赛 · 赛事主 KV'],
  ['pgc_04','《天涯明月刀手游·剑荡八荒》演播厅解说席视觉包装'],
  ['pgc_05','2020 LPL / LCK 季中杯（MSC）· 赛事循环 KV'],
  ['pgc_06','LPL 季后赛《虎牙观赛场》· 官方观赛场主 KV'],
  ['pgc_07','《云顶之弈·光明与黑暗》首席设计师（Riot Mort）独家解读直播 KV'],
  ['pgc_08','云顶之弈《神棋之战·第五季》光明与黑暗传说对决 KV'],
  ['pgc_09','虎牙竞速月《QQ 飞车平台挑战赛》· 赛事主 KV'],
  ['pgc_10','火影忍者手游《超影之巅·大师赛》虎牙联赛总决赛主 KV'],
  ['pgc_11','火影忍者手游《超影之巅·大师赛》直播循环纯净版 KV'],
  ['pgc_12','首届虎牙王者荣耀 SOLO 赛《诸神争霸》· 赛事主 KV'],
  ['pgc_13','MDNF《虎牙武尊杯》· 赛事直播间主 KV'],
  ['pgc_14','《联盟键盘侠》PGC 栏目演播厅等待画面包装'],
  ['pgc_15','《黎明觉醒》超级游戏人策划面对面 · 直播专题 KV'],
  ['pgc_16','狼人杀《红狼杯》主播对抗赛 · 赛事主 KV'],
  ['pgc_17','《街头霸王》格斗赛事专题 · 直播主 KV'],
  ['pgc_18','《数码宝贝：新世纪》官方直播专题 KV'],
  ['pgc_collage','15 档 PGC 电竞栏目与自办赛事 Logo 合集']
 ]],
 girl:['小花的故事 · 角色与场景',[
  ['girl_wf_01','小花正/侧/背三视图、6 种表情与精确色卡'],
  ['girl_wf_02','全员角色身高与造型定妆表（小花/妈妈/爸爸/奶奶/医生）'],
  ['girl_wf_03','家庭场景 · 温馨客厅定妆'],
  ['girl_wf_04','家庭场景 · 女婴房间定妆'],
  ['girl_wf_05','医疗场景 · 医院就诊室定妆'],
  ['girl_wf_06','医疗场景 · 儿科病房定妆']
 ]],
 mom:['妈妈的守护 · 角色与场景',[
  ['mom_wf_01','全员 9 形态等身定妆表（含豆豆 3个月至 4岁 成长跨度）'],
  ['mom_wf_02','主角 · 李医生标准角色参考图'],
  ['mom_wf_03','成长跨度角色 · 豆豆 2 岁全身设定'],
  ['mom_wf_04','医疗场景 · 儿科候诊走廊与科普海报'],
  ['mom_wf_05','医疗场景 · 儿科诊室（AE 精修疫苗接种对照表）'],
  ['mom_wf_06','家庭场景 · 亲子客厅空间定妆']
 ]],
 dance:['萌鸡 What a Day · 角色、道具与群舞构图',[
  ['dance_wf_01','主角 · 宝贝正/侧/背三视图'],
  ['dance_wf_02','联动角色 · 萌鸡小队与双松鼠 6 角色群像'],
  ['dance_wf_07','定制道具 · 正确（✓）/ 错误（✕）举牌（用于替换原片不适宜儿童的抽烟镜头）'],
  ['dance_wf_08','场景二创意替换 · 萌鸡与宝贝举牌演绎（健康正向替代原抽烟画面）'],
  ['dance_wf_03','基础场景 · 萌鸡大树洞森林空镜'],
  ['dance_wf_04','开场定帧 · 路灯长椅独舞构图'],
  ['dance_wf_05','场景三定帧 · 大树洞 7 人同步森林齐舞'],
  ['dance_wf_06','终场定帧 · 复古红墙棋盘格舞台大合舞']
 ]]
};
const header=$('#header'), nav=$('#nav'), menu=$('#menu');
function toggleMenu(open){
 nav.classList.toggle('open',open);
 menu.setAttribute('aria-expanded',String(open));
 menu.setAttribute('aria-label',open?'收起导航':'打开导航');
}
menu.onclick=()=>toggleMenu(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target)) toggleMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggleMenu(false);menu.focus()}});
phone.addEventListener('change',()=>toggleMenu(false));
const sections=$$('nav a').map(a=>[a,$(a.hash)]);
function highlight(){
 header.classList.toggle('pinned',scrollY>10);
 const active=sections.filter(pair=>pair[1].getBoundingClientRect().top<=header.offsetHeight+90).pop()||sections[0];
 for(const pair of sections) {
  if(pair===active) pair[0].setAttribute('aria-current','location');
  else pair[0].removeAttribute('aria-current');
 }
}
addEventListener('scroll',highlight,{passive:true});
highlight();
const art=$('.art');
$('#home').addEventListener('pointermove',e=>{
 if(!pointer.matches||reduced.matches)return;
 art.style.setProperty('--x',((e.clientX/innerWidth-.5)*19)+'px');
 art.style.setProperty('--y',((e.clientY/innerHeight-.5)*16)+'px');
});
$('#home').onpointerleave=()=>{art.style.removeProperty('--x');art.style.removeProperty('--y')};
// Editorial magnetic constellation canvas in Hero whitespace
(() => {
 const canvas=$('#heroNet'), home=$('#home'), vw=$('#viewer'), wm=$('#wfModal');
 if(!canvas||!home)return;
 const ctx=canvas.getContext('2d');
 if(!ctx)return;
 let W=0, H=0, dpr=1, pts=[], ripples=[], visible=true, raf=0;
 const mouse={x:-9999,y:-9999,active:false};

 function initPts(){
  const area=W*H;
  const count=Math.max(26,Math.min(68,Math.round(area/15500)));
  pts=Array.from({length:count},(_,i)=>({
   x:Math.random()*W,
   y:Math.random()*H,
   vx:(Math.random()-.5)*.46,
   vy:(Math.random()-.5)*.46,
   r:i%5===0?2.8:1.9+Math.random()*1.1,
   accent:i%5===0
  }));
 }
 function resize(){
  const r=canvas.getBoundingClientRect();
  if(!r.width||!r.height)return;
  dpr=Math.min(window.devicePixelRatio||1,2);
  W=r.width; H=r.height;
  canvas.width=Math.round(W*dpr);
  canvas.height=Math.round(H*dpr);
  ctx.setTransform(dpr,0,0,dpr,0,0);
  if(!pts.length)initPts();
  else pts.forEach(p=>{p.x=Math.min(W,Math.max(0,p.x));p.y=Math.min(H,Math.max(0,p.y))});
  if(reduced.matches)draw(false);
 }
 function draw(step=true){
  ctx.clearRect(0,0,W,H);
  const linkDist=Math.min(148,Math.max(105,W*.105));
  const grabDist=Math.min(220,Math.max(150,W*.155));
  const softRing=36;

  if(step){
   for(const p of pts){
    if(mouse.active){
     const dx=mouse.x-p.x, dy=mouse.y-p.y, d=Math.hypot(dx,dy);
     if(d>softRing&&d<grabDist){
      const pull=(1-d/grabDist)*.055;
      p.vx+=(dx/d)*pull;
      p.vy+=(dy/d)*pull;
     }else if(d>0&&d<=softRing){
      const push=(1-d/softRing)*.032;
      p.vx-=(dx/d)*push;
      p.vy-=(dy/d)*push;
     }
    }
    p.vx*=.986; p.vy*=.986;
    const sp=Math.hypot(p.vx,p.vy);
    if(sp<.14){p.vx+=(Math.random()-.5)*.06;p.vy+=(Math.random()-.5)*.06}
    else if(sp>2.4){p.vx=p.vx/sp*2.4;p.vy=p.vy/sp*2.4}
    p.x+=p.vx; p.y+=p.vy;
    if(p.x<8){p.x=8;p.vx=Math.abs(p.vx)}
    else if(p.x>W-8){p.x=W-8;p.vx=-Math.abs(p.vx)}
    if(p.y<8){p.y=8;p.vy=Math.abs(p.vy)}
    else if(p.y>H-8){p.y=H-8;p.vy=-Math.abs(p.vy)}
   }
  }

  // Node-to-node warm ink hairlines
  ctx.lineWidth=1;
  for(let i=0;i<pts.length;i++){
   const a=pts[i];
   for(let j=i+1;j<pts.length;j++){
    const b=pts[j];
    const d=Math.hypot(a.x-b.x,a.y-b.y);
    if(d<linkDist){
     const alpha=(1-d/linkDist)*(a.accent||b.accent?.22:.16);
     ctx.strokeStyle=a.accent&&b.accent?'rgba(255,96,38,'+(alpha*1.35).toFixed(3)+')':'rgba(25,25,23,'+alpha.toFixed(3)+')';
     ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();
    }
   }
  }

  // Magnetic mouse web lines + glow
  let snapped=0;
  if(mouse.active){
   for(const p of pts){
    const d=Math.hypot(mouse.x-p.x,mouse.y-p.y);
    if(d<grabDist){
     snapped++;
     const t=1-d/grabDist;
     ctx.strokeStyle='rgba(255,96,38,'+(t*.62).toFixed(3)+')';
     ctx.lineWidth=1+t*.9;
     ctx.beginPath();ctx.moveTo(mouse.x,mouse.y);ctx.lineTo(p.x,p.y);ctx.stroke();
    }
   }
   if(snapped){
    ctx.strokeStyle='rgba(255,96,38,.78)';
    ctx.lineWidth=1.5;
    ctx.beginPath();ctx.arc(mouse.x,mouse.y,4.6,0,Math.PI*2);ctx.stroke();
    ctx.fillStyle='rgba(255,96,38,.14)';
    ctx.beginPath();ctx.arc(mouse.x,mouse.y,13,0,Math.PI*2);ctx.fill();
   }
  }

  // Click ripples
  for(let i=ripples.length-1;i>=0;i--){
   const rp=ripples[i];
   rp.r+=4.4; rp.a*=.93;
   if(rp.a<.02){ripples.splice(i,1);continue}
   ctx.strokeStyle='rgba(255,96,38,'+rp.a.toFixed(3)+')';
   ctx.lineWidth=1.4;
   ctx.beginPath();ctx.arc(rp.x,rp.y,rp.r,0,Math.PI*2);ctx.stroke();
  }

  // Draw nodes
  for(const p of pts){
   const near=mouse.active&&Math.hypot(mouse.x-p.x,mouse.y-p.y)<grabDist;
   ctx.fillStyle=near?'rgba(255,96,38,.92)':p.accent?'rgba(255,96,38,.56)':'rgba(25,25,23,.28)';
   ctx.beginPath();ctx.arc(p.x,p.y,near?p.r+1.1:p.r,0,Math.PI*2);ctx.fill();
  }
 }

 function loopNet(){
  if(!visible||reduced.matches||document.hidden||vw?.open||wm?.open){raf=0;return}
  draw(true);
  raf=requestAnimationFrame(loopNet);
 }
 function startNet(){
  if(!raf&&visible&&!reduced.matches&&!document.hidden&&!vw?.open&&!wm?.open)raf=requestAnimationFrame(loopNet);
 }

 home.addEventListener('pointermove',e=>{
  if(!pointer.matches&&e.pointerType==='mouse')return;
  const r=canvas.getBoundingClientRect();
  const x=e.clientX-r.left, y=e.clientY-r.top;
  if(y>=0&&y<=r.height&&x>=0&&x<=r.width){mouse.x=x;mouse.y=y;mouse.active=true;startNet()}
  else mouse.active=false;
 },{passive:true});
 home.addEventListener('pointerleave',()=>{mouse.active=false});
 home.addEventListener('pointerdown',e=>{
  if(e.target.closest('button,a,.timeline'))return;
  const r=canvas.getBoundingClientRect();
  const x=e.clientX-r.left, y=e.clientY-r.top;
  if(y<0||y>r.height)return;
  ripples.push({x,y,r:6,a:.55});
  for(const p of pts){
   const dx=p.x-x, dy=p.y-y, d=Math.hypot(dx,dy);
   if(d>1&&d<220){const f=(1-d/220)*2.8;p.vx+=(dx/d)*f;p.vy+=(dy/d)*f}
  }
  startNet();
 });

 resize();
 new ResizeObserver(resize).observe(canvas);
 new IntersectionObserver(en=>{visible=en[0].isIntersecting;if(visible)startNet()}).observe(home);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)startNet()});
 reduced.addEventListener('change',()=>{if(reduced.matches)draw(false);else startNet()});
 vw?.addEventListener('close',startNet);
 wm?.addEventListener('close',startNet);
 startNet();
})();
let timer;
function toast(s){
 clearTimeout(timer);$('#toast').textContent=s;$('#toast').classList.add('show');
 timer=setTimeout(()=>$('#toast').classList.remove('show'),2400);
}
$$('[data-copy]').forEach(button=>button.onclick=async()=>{
 const val=button.dataset.copy;
 try{await navigator.clipboard.writeText(val)}
 catch{
  const el=document.createElement('textarea');el.value=val;el.style.cssText='position:fixed;opacity:0;top:0;left:0';
  document.body.append(el);el.select();let ok=false;
  try{ok=document.execCommand('copy')}catch{}
  el.remove();button.focus({preventScroll:true});
  if(!ok){window.prompt('请复制以下联系方式',val);return}
 }
 toast(val.includes('@')?'邮箱已复制':'电话 / 微信号已复制');
});
const track=$('#track'), sound=$('#sound');
let music=false;
track.volume=.32;
function soundLabel(){
 sound.title=music?'暂停背景音乐':'播放背景音乐';
 sound.setAttribute('aria-label',sound.title);sound.setAttribute('aria-pressed',String(music));
}
function syncMusic(){
 if(music&&!viewer.open&&!document.hidden) track.play().catch(err=>{if(err.name!=='AbortError'){music=false;soundLabel();toast('音乐未能播放，请重试')}});
 else track.pause();
 soundLabel();
}
sound.onclick=()=>{music=!music;syncMusic()};
document.addEventListener('visibilitychange',syncMusic);
// The editing timeline is one long strip. Dragging the strip and scrubbing the ruler both work.
const line=$('.timeline'), strip=$('.strip'), filmWindow=$('.film-window'), ticks=$('.ticks'), moving=$('#moving');
const frames=[['guitu','guitu_s12'],['sea','sails'],['pgc','pgc_01'],['baby','baby'],['esport_kog','esport_kog'],['guitu','guitu_scene'],['dance','dance'],['vaccine','vaccine'],['promo_kepu','promo_kepu'],['pgc','pgc_04'],['game','sprint'],['girl','night'],['yang','yang'],['mom','mom'],['sea','zhuhai_yunu'],['girl','girl'],['dance','magic'],['zhang','zhang'],['flu','flu'],['yin','yin'],['lung','lung']];
const frameHTML=frames.map(([id,cover],i)=>{
 const isWf=id==='guitu';
 const isAlbum=id==='pgc';
 const ico=isWf?'nodes':isAlbum?'stack':'play';
 const title=id==='guitu'?'归途 · 完整工作流':id==='pgc'?(cover==='pgc_01'?'LPL 夏季赛 · 直播 KV':'剑荡八荒 · 解说席包装'):films[id][0];
 return '<button class="frame" type="button" data-slot="'+i+'" tabindex="-1" aria-label="'+title+'"><img fetchpriority="'+(i<7?'auto':'low')+'" draggable="false" src="'+url(cover)+'" alt=""><span class="frame-type" aria-hidden="true">'+icon(ico)+'</span><span class="frame-label">'+icon(ico)+title+'</span></button>';
}).join('');
strip.innerHTML=frameHTML.repeat(3);
ticks.innerHTML=Array.from({length:24},(_,i)=>'<div><span>00:'+pad(Math.floor(i*3/60))+':'+pad(i*3%60)+'</span></div>').join('');
const frameButtons=$$('.frame');
let unit=1,period=1,offset=0,drag=null,press=false,inView=true,hovered=false,loop=!reduced.matches,anim=0,lastTime=0,activeOffset=-1;
function place(){
 offset=((offset%period)+period)%period;
 strip.style.transform='translate3d('+(-period-offset)+'px,0,0)';
 const first=Math.floor(offset/unit);
 if(first!==activeOffset){
  activeOffset=first;
  frameButtons.forEach((b,i)=>{
   const x=i-frames.length-first;
   const visible=x>=0&&x<=Math.ceil(filmWindow.clientWidth/unit);
   b.tabIndex=visible?0:-1;
   if(visible)b.removeAttribute('aria-hidden');
   else b.setAttribute('aria-hidden','true');
  });
 }
}
function measure(){
 const pos=unit===1 ? .5 : offset/unit;
 unit=frameButtons[0].getBoundingClientRect().width;
 period=unit*frames.length;offset=pos*unit;activeOffset=-1;place();
}
measure();new ResizeObserver(measure).observe(filmWindow);
// Give visitors time to find the same frame after dragging or closing a project.
let resumeTimer=0;
function holdStrip(){
 cancelAnimationFrame(anim);anim=0;
 clearTimeout(resumeTimer);
 resumeTimer=setTimeout(()=>{resumeTimer=0;run()},2800);
}
function move(time){
 if(!loop||!inView||hovered||drag||viewer.open||$('#wfModal')?.open||strip.querySelector(':focus-visible')){anim=0;return}
 offset+=Math.min(45,time-lastTime)*.022;lastTime=time;place();anim=requestAnimationFrame(move);
}
function run(){
 if(anim||resumeTimer||!loop||!inView||hovered||drag||viewer.open||$('#wfModal')?.open)return;
 lastTime=performance.now();anim=requestAnimationFrame(move);
}
function motionLabel(){
 moving.title=loop?'暂停作品滚动':'自动滚动作品';
 moving.setAttribute('aria-label',moving.title);moving.innerHTML=icon(loop?'pause':'play');
}
moving.onclick=()=>{clearTimeout(resumeTimer);resumeTimer=0;loop=!loop;motionLabel();run()};
reduced.addEventListener('change',()=>{loop=!reduced.matches;motionLabel();run()});
motionLabel();
filmWindow.onpointerenter=e=>{if(e.pointerType==='mouse')hovered=true};
filmWindow.onpointerleave=()=>{hovered=false;run()};
strip.onfocusout=()=>requestAnimationFrame(run);
strip.onfocusin=e=>{
 if(!e.target.matches(':focus-visible'))return;
 const b=e.target.getBoundingClientRect(),v=filmWindow.getBoundingClientRect();
 if(b.left<v.left)offset+=b.left-v.left;
 else if(b.right>v.right)offset+=b.right-v.right;
 place();
};
line.addEventListener('pointerdown',e=>{
 if(e.target.closest('#moving')||e.button!==0||!e.isPrimary)return;
 press=false;
 const ruler=!!e.target.closest('.ruler');
 drag={x:e.clientX,start:offset,id:e.pointerId,ruler};
 if(ruler)setNeedle(e.clientX);
});
function setNeedle(x){$('.needle').style.left=Math.max(49,Math.min(line.clientWidth-8,x-line.getBoundingClientRect().left))+'px'}
line.onpointermove=e=>{
 if(!drag||drag.id!==e.pointerId)return;
 const dx=e.clientX-drag.x;
 if(!press&&Math.abs(dx)<5)return;
 press=true;
 if(!line.hasPointerCapture(e.pointerId))line.setPointerCapture(e.pointerId);
 if(drag.ruler){setNeedle(e.clientX);return}
 filmWindow.classList.add('dragging');offset=drag.start-dx;place();
};
function stopDrag(e){
 if(!drag||drag.id!==e.pointerId)return;
 if(drag.ruler&&e.type==='pointerup'){
  const rect=filmWindow.getBoundingClientRect();
  offset+=Math.min(rect.width,Math.max(0,e.clientX-rect.left))-rect.width/2;
  $('.needle').style.left='50%';place();
 }
 if(drag.ruler)$('.needle').style.left='50%';
 if(press&&strip.contains(document.activeElement))document.activeElement.blur();
 if(press||drag.ruler)holdStrip();
 drag=null;filmWindow.classList.remove('dragging');run();
}
window.addEventListener('pointerup',stopDrag);
window.addEventListener('pointercancel',stopDrag);
strip.onclick=e=>{
 const b=e.target.closest('.frame');if(!b||(press&&e.detail))return;
 timelineTrigger=b;
 const [id,cover]=frames[Number(b.dataset.slot)];
 if(id==='guitu')openWorkflow('guitu');
 else if(id==='pgc')showAlbum(id,albums[id][1].findIndex(a=>a[0]===cover));
 else playFilm(id);
};
filmWindow.addEventListener('wheel',e=>{
 if(Math.abs(e.deltaX)>Math.abs(e.deltaY)&&!e.ctrlKey){e.preventDefault();holdStrip();offset+=e.deltaX;place()}
},{passive:false});
// Works
const catalog=$('#catalog'), filters=$('.filters'), more=$('#allWorks');
const groups=['全部','AI 影像','科普访谈','MG 动画','电竞包装','宣传片','直播统筹','独立开发'];
let selected='全部',full=false,currentWorks=library,previewTimer,previewCard=null;
const inGroup=key=>library.filter(id=>key==='全部'||films[id][1]===key);
filters.innerHTML=groups.map(g=>'<button type="button" data-group="'+g+'">'+g+'<sup>'+inGroup(g).length+'</sup></button>').join('');
function noPreview(){
 clearTimeout(previewTimer);
 if(!previewCard)return;
 const v=$('video',previewCard);if(v){v.pause();v.removeAttribute('src');v.load();v.remove()}
 previewCard=null;
}
function startPreview(card){
 if(reduced.matches||!pointer.matches||navigator.connection?.saveData||card.dataset.work==='pgc'||viewer.open)return;
 noPreview();previewCard=card;
 previewTimer=setTimeout(()=>{
  const key=card.dataset.work, v=document.createElement('video');
  v.muted=true;v.playsInline=true;v.className='preview';v.setAttribute('aria-hidden','true');
  v.src=url(films[key][6]||key,'mp4');
  const start={sea:.25,baby:93,yang:31,vaccine:14,dance:17,game:5,girl:5,zhang:56,mom:44,flu:23,yin:82,lung:170,esport_calabiyau:2,esport_kog:5,esport_coa:.4,esport_dota2:22,promo_kepu:6,promo_shanhai:8,promo_xianhu:150}[key]||0;
  v.onloadedmetadata=()=>{v.currentTime=start};
  v.ontimeupdate=()=>{if(v.currentTime>start+4||v.ended)v.currentTime=start};
  v.onplaying=()=>v.classList.add('ready');
  $('.cover',card).append(v);v.play().catch(()=>{});
 },280);
}
function renderWorks(){
 noPreview();currentWorks=inGroup(selected);
 const limit=full||selected!=='全部'?currentWorks.length:6;
 $$('.filters button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.group===selected)));
 catalog.innerHTML=currentWorks.slice(0,limit).map((id,i)=>{
  const [title,type,time,desc,,cover]=films[id];
  const extra=desc.split(' · ')[0];
  return '<button type="button" class="project" data-work="'+id+'" style="animation-delay:'+Math.min(i*35,180)+'ms"><span class="cover"><img loading="lazy" src="'+url(cover)+'" alt=""><span class="duration">'+time+'</span><span class="play-icon">'+icon(id==='pgc'?'stack':'play')+'</span></span><span class="work-copy"><b>'+title+'</b><small>'+type+' &nbsp;/&nbsp; '+extra+'</small></span>'+(catalog.classList.contains('list')?'<svg class="icon end"><use href="#'+(id==='pgc'?'stack':'play')+'"/></svg>':'')+'</button>';
 }).join('');
 $$('.project',catalog).forEach(card=>{
  card.onpointerenter=e=>{if(e.pointerType==='mouse')startPreview(card)};
  card.onpointerleave=noPreview;
  card.onclick=()=>playFilm(card.dataset.work,currentWorks);
 });
 more.hidden=selected!=='全部';
 more.innerHTML=(full?'收起作品':'查看全部 '+library.length+' 个项目')+icon(full?'close':'plus');
 more.setAttribute('aria-expanded',String(full));
}
filters.onclick=e=>{
 const b=e.target.closest('button');if(!b||selected===b.dataset.group)return;
 selected=b.dataset.group;full=false;renderWorks();

};
more.onclick=()=>{
 full=!full;renderWorks();
 if(!full)$('#works').scrollIntoView();
 else if(more.matches(':focus-visible'))$$('.project')[6].focus();
};
$$('[data-view]').forEach(b=>b.onclick=()=>{
 $$('[data-view]').forEach(btn=>btn.setAttribute('aria-pressed',String(btn===b)));
 catalog.classList.toggle('list',b.dataset.view==='list');renderWorks();
});
renderWorks();
// Cinema and project galleries
const viewer=$('#viewer'),display=$('.display'),related=$('#related');
let playlist=[], position=0, album='', lastTrigger, timelineTrigger=null;
function clearMedia(){
 const v=$('video',display);
 if(v){v.onended=v.onerror=v.ontimeupdate=null;v.pause();v.removeAttribute('src');v.load()}
 display.replaceChildren();related.replaceChildren();
}
function openViewer(title,sub,desc){
 noPreview();clearMedia();$('#filmTitle').textContent=title;
 $('.note strong').textContent=sub;$('.note p').textContent=desc;
 $('.note p').hidden=!desc;
 const len=album?albums[album][1].length:playlist.length;
 $('.switch').hidden=len<2;$('#count').textContent=pad(position+1)+' / '+pad(len);
 if(!viewer.open){
  const lv=$('#labScreen video');if(lv)lv.pause();
  lastTrigger=timelineTrigger||document.activeElement;
  viewer.classList.toggle('from-strip',!!timelineTrigger);
  $('#dismiss span').hidden=!timelineTrigger;
  $('#dismiss').setAttribute('aria-label',timelineTrigger?'返回时间线':'关闭');
  viewer.showModal();
  document.body.classList.add('lock');syncMusic();
 }
 viewer.scrollTop=0;
}
const filmToWf={sea:'sea',baby:'baby',dance:'dance',girl:'girl',mom:'mom',game:'game',tunnel:'game',tsd:'game',yang:'edit',zhang:'edit'};
function linkButton(name,fn,ico='play',primary=false){
 const b=document.createElement('button');b.type='button';if(primary)b.className='primary-act';b.innerHTML=icon(ico)+name;b.onclick=fn;related.append(b);return b;
}
function playFilm(id,queue){
 if(id==='pgc'){showAlbum('pgc',0);return}
 album='';playlist=queue?.includes(id)?queue:[id];position=playlist.indexOf(id);
 const [title,,,sub,text,cover,media]=films[id];
 openViewer(title,sub,text);
 const v=document.createElement('video');
 v.controls=true;v.playsInline=true;v.setAttribute('aria-label',title);
 v.poster=url(cover);
 if(id==='baby')v.classList.add('vertical');
 v.src=url(media||id,'mp4');
 v.setAttribute('playsinline','');
 v.onerror=()=>{
  const a=document.createElement('a');a.href=v.src;a.textContent='视频未能加载，打开 MP4 文件';a.target='_blank';a.rel='noopener';related.append(a);
 };
 display.append(v);v.play().catch(()=>{});
 const wfKey=filmToWf[id];
 if(wfKey&&!$('#wfModal')?.open){
  linkButton('查看完整工作流',()=>{
   const keepStrip=timelineTrigger;
   timelineTrigger=null;
   viewer.close();
   timelineTrigger=keepStrip;
   openWorkflow(wfKey);
  },'nodes',true);
 }
 if(albums[id])linkButton(id==='sea'?'查看分镜':'角色与场景',()=>showAlbum(id),'stack');
 if(gameSet.includes(id)&&queue!==gameSet)linkButton('浏览游戏动效',()=>playFilm('tunnel',gameSet),'stack');
 if(gameSet.includes(id))v.loop=id!=='game';
 if(id==='esport_coa'||id==='esport_calabiyau')v.loop=true;
}
function showPicture(id,caption){
 const b=document.createElement('button');b.setAttribute('aria-label','放大图片');b.className='zoom';b.type='button';
 const img=new Image();img.alt=caption;img.src=url(id);
 b.append(img);
 b.onclick=()=>{
  const val=img.classList.toggle('zoomed');b.setAttribute('aria-label',val?'还原图片':'放大图片');
  if(val){b.scrollLeft=(b.scrollWidth-b.clientWidth)/2;b.scrollTop=(b.scrollHeight-b.clientHeight)/2}
 };
 display.append(b);
}
function showAlbum(id,index=0){
 album=id;position=Math.max(0,index);
 const [title,items]=albums[id];const [img,caption]=items[position];
 const hint=id==='pgc'?'点击画面可放大查看细节，支持键盘左右方向键或下方箭头切换全部 '+items.length+' 张直播与赛事视觉。':'';
 openViewer(title,caption,hint);showPicture(img,caption);
 if(films[id]&&id!=='pgc')linkButton('播放作品',()=>playFilm(id,timelineTrigger ? [id] : library));
}
function navigate(step){
 if(album){const size=albums[album][1].length;if(size>1)showAlbum(album,(position+size+step)%size)}
 else if(playlist.length>1)playFilm(playlist[(position+playlist.length+step)%playlist.length],playlist);
}
viewer.addEventListener('keydown',e=>{
 if(e.target.tagName==='VIDEO'||$('.zoomed',display))return;
 if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();navigate(e.key==='ArrowLeft'?-1:1)}
});
let touch=null;
display.addEventListener('touchstart',e=>{touch=e.touches.length===1&&album&&!$('.zoomed',display)?e.touches[0]:null},{passive:true});
display.addEventListener('touchend',e=>{
 if(!touch)return;
 const x=e.changedTouches[0].clientX-touch.clientX;const y=e.changedTouches[0].clientY-touch.clientY;
 if(Math.abs(x)>60&&Math.abs(y)<Math.abs(x)*.6)navigate(x<0?1:-1);touch=null;
},{passive:true});
$('.previous').onclick=()=>navigate(-1);$('.next').onclick=()=>navigate(1);
$('#dismiss').onclick=()=>viewer.close();
viewer.onclick=e=>{
 if(e.target!==viewer)return;
 const r=viewer.getBoundingClientRect();
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)viewer.close();
};
viewer.onclose=()=>{
 clearMedia();
 if(!$('#wfModal')?.open){
  document.body.classList.remove('lock');syncMusic();
  const lv=$('#labScreen video');if(lv)lv.play().catch(()=>{});
 }
 if(timelineTrigger){holdStrip();timelineTrigger=null}
 lastTrigger?.focus({preventScroll:true});run();
};
new IntersectionObserver(entries=>{inView=entries[0].isIntersecting;run()}).observe(line);
// Behind the scenes — Upgraded Editorial AI Lab
const pipelineData=[
 ['01','前沿模型实测','快速上手 Astra 6.3 等前沿新模型，甄别能力边界，经多轮导演级重构落地商用。','能力评估 / 商用样片'],
 ['02','资产定妆库','开拍前先沉淀角色正/侧/背三视图、编号场景库与声纹参考，跨集人物光影不跑偏。','角色三视图 / 场景与声纹库'],
 ['03','双轨分镜 SOP','导演读戏脚本管表演与构图，AI 提示词表逐镜精确映射，打通传统影视与 AI 指令。','导演脚本 × 提示词 Excel'],
 ['04','多模型动态生成','按镜头难度灵活调度开源与商用模型，同步合成角色配音、环境底噪与节奏音效。','动态分镜 / 分轨音画素材'],
 ['05','AE 精修与质检','15 年后期功底兜底：消除文字变形与局部穿帮、统一调色包装并逐帧质检交付。','多规格商用成片 / 归档工程']
];
$('#labPipeline').innerHTML='<ol class="pipe-flow">'+pipelineData.map(([num,title,desc,out])=>'<li class="pipe-card"><div class="pipe-card-top"><span class="pipe-num">'+num+'</span><b>'+title+'</b></div><p>'+desc+'</p><div class="pipe-out">产出：<em>'+out+'</em></div></li>').join('')+'</ol>';

const experiments=[
 ['sea','AI 城市宣传片 · 前沿模型实测','《珠海来信（破弧版）》· Astra 6.3 三轮精修',
  '当行业都在鼓吹新模型 Astra 6.3“一句话直接出宣传片”时，我第一时间深度实测：看穿单轮抽卡的局限，用折扇、信封与海浪弧线重构分镜节奏，历经三轮导演级打磨交付 30 秒高艺术水准城市宣传片。',
  '体现了在 AI 模型百花齐放时代持续追踪前沿动态、快速吃透新模型并落地商用交付的核心能力。',
  ['Astra 6.3 前沿实测','三轮导演级精修','30 秒商用艺术成片']],
 ['guitu','9:16 真人短剧 · 双轨分镜','《归途》工业化筹备与双轨分镜',
  '规划 8 分钟竖屏真人写实短剧，拆解为 111 个镜头、54 个视频生成任务。建立“导演读戏脚本（景别/调度/声音/竖屏构图）× 逐镜 AI 提示词表”双轨 SOP，让单人也能按影视工业标准推进长片筹备。',
  '目前已完成 10 套真人三视图角色设定卡与 12 套写实场景定妆，左侧可切换浏览核心角色与 5 处电影级场景。',
  ['8 分钟 · 111 镜头','10 套真人三视图','12 套写实场景 · 双轨 SOP']],
 ['baby','3D 连载动画 · 资产复用','《宝贝日常》系列化角色与场景资产库',
  '以真实生活为题材独立完结 4 集原创 3D AI 动画。沉淀“三回合平行重复”固定开场叙事公式，提前建立一家人正/侧/背三视图、室内外换装与声纹参考，确保跨集角色与音色高度统一。',
  '13+ 处居家、幼儿园、乐园与海边场景按地点与时段编号复用，最后在 AE 中统一精修细节交付。',
  ['4 集完整交付','三回合开场公式','角色 / 场景 / 声纹复用']],
 ['edit','后期 AI Agent · 提效工具','医学字幕校对 v3 与长视频智能拆条',
  '把 15 年一线后期最耗人力的审校与粗剪 SOP 编码为可跨机复用的 AI 工具：字幕校对 Agent 全离线防幻觉、保留专家原口语，经 300 条滑窗三轮质检，存疑项生成待确认 Excel 交人工裁决，生效词条自动回流唯一知识库越用越准。',
  '短视频拆条 Agent 联动 Python 分段脚本，输入长访谈 SRT 一键产出 9 大标准剪辑交付表（标题、节拍、无跳点整句删减、空镜卡点、分级花字、特效与 9:16 竖屏版式），大幅压缩审校与粗剪耗时。',
  ['离线三轮质检','Excel 知识库自进化','1 份 SRT → 9 大交付表']],
 ['game','独立开发 · 一人全能闭环','俄罗斯方块竞技训练游戏（iOS 真机）',
  '起初为自己打造专业训练工具，随后越打磨越完整：结合 AI 独立推进 100+ 次构建迭代并打包在 iOS 真机稳定运行，内置 12 种玩法、224 关交互教学课程与自研按键回放内录系统。',
  '一人身兼项目经理（PM）、策划、美术与后期多职，统筹整理海量图片、视频、动画与音频素材，用 AE / PS 精修 10+ 套循环动态视觉卡与定制音效，验证「一人打通创意策划、视听包装到软件/游戏独立开发」的复合能力。',
  ['100+ 迭代 · iOS 真机','12 玩法 · 224 关','40L 53.27s 真机回放','一人全能闭环']]
];

const editViews=[
 {tab:'字幕校对 Agent v3',caption:'离线防幻觉三轮质检闭环 · 保留专家真实口语 + 唯一 Excel 知识库自进化',type:'agent-sub'},
 {tab:'智能拆条 Agent v1.0',caption:'Python 自动分段脚本联动 · 输入 1 份 SRT 一键生成 9 大标准剪辑施工表',type:'agent-cut'},
 {tab:'医学访谈实战成片',caption:'已应用于《南山科普说》《睿呼吸早行动》等权威医学专家访谈后期流程',type:'video',cover:'yang',movie:'yang'}
];
const gameViews=[
 {tab:'40L 53.27s 真机回放',badge:'40L 53.27s · 真机实录',caption:'自研游戏内录与回放系统：读取手机 53.27 秒 40L 纪录回放，支持倍速与果冻特效精确复现',poster:'sprint',video:'sprint',movie:'game'},
 {tab:'40L 竞速 · 循环卡',badge:'AE LOOP · 60FPS',caption:'AI 生成底图 + AE 动效精修循环视觉卡，集成至游戏内 GPU 圆角视频组件',poster:'tunnel',video:'tunnel',movie:'tunnel'},
 {tab:'TSD 专项 · 循环卡',badge:'AE LOOP · Y2K 包装',caption:'Y2K 发光材质、方块运动与激光消行光轨合成的训练模式循环动画',poster:'tsd',video:'tsd',movie:'tsd'}
];

function agentBoardHTML(kind){
 if(kind==='agent-sub'){
  return '<div class="agent-board"><div class="agent-head"><b>医学访谈字幕校对 Agent（v3）</b><span>OFFLINE · 零幻觉防润色</span></div><div class="agent-flow"><div class="agent-step"><small>STEP 01 · 输入校验</small><strong>读取 SRT + 大纲 + 知识库</strong><p>全离线运行禁止联网臆造；自动提取当期疾病、药名、专家与机构临时术语表。</p></div><div class="agent-step"><small>STEP 02 · 三轮质检</small><strong>300 条滑窗分块核对</strong><p>① 医学术语/剂量/同音错字<br>② 字幕无标点空格规范<br>③ 去无实义语气词（保留原口语）</p></div><div class="agent-step"><small>STEP 03 · 两版闭环</small><strong>人工裁决 + 知识库回流</strong><p>存疑项强制写入待确认 Excel 绝不跳过；确认后生成最终版 SRT，词条自动沉淀。</p></div></div><div class="agent-foot"><span>输入：访谈 SRT + 脚本大纲</span><strong>产出：-已修正.srt / 待确认清单.xlsx / -最终版.srt</strong></div></div>';
 }
 return '<div class="agent-board"><div class="agent-head"><b>长视频智能拆条 Agent（v1.0 可移植版）</b><span>PYTHON + 9 DELIVERABLES</span></div><div class="agent-grid9"><div class="agent-cell"><small>01</small><b>爆款封面标题</b><span>主推封面 + 竖版常驻</span></div><div class="agent-cell"><small>02</small><b>内容节拍拆解</b><span>3–6 拍信息逻辑表</span></div><div class="agent-cell"><small>03</small><b>整句删减清单</b><span>严禁句中剪防跳点</span></div><div class="agent-cell"><small>04</small><b>串联审读文案</b><span>剪前一键通顺校审</span></div><div class="agent-cell"><small>05</small><b>空镜素材卡点</b><span>联动本地空镜素材库</span></div><div class="agent-cell"><small>06</small><b>需新找素材表</b><span>明确具体镜头需求</span></div><div class="agent-cell"><small>07</small><b>分级花字文案</b><span>必做 / 推荐 / 可选</span></div><div class="agent-cell"><small>08</small><b>3 类画面特效</b><span>渐进放大/圆罩/主题卡</span></div><div class="agent-cell"><small>09</small><b>9:16 竖屏版式</b><span>主画面模糊延展填充</span></div></div><div class="agent-foot"><span>脚本：srt_segments.py 按静默间隔自动切段</span><strong>跨机即拷即用 · 团队可复制</strong></div></div>';
}

const screenArea=$('#labScreen'), expArea=$('#experiments');
function labPreview(id,index=0){
 const pos=screenArea.dataset.project===id?($('.frame-row',screenArea)?.scrollLeft||0):0;
 screenArea.dataset.project=id;
 if(id==='edit'){
  const v=editViews[index]||editViews[0];
  const stageHTML=v.type==='video'
   ?'<div class="lab-poster"><img loading="lazy" src="'+url(v.cover)+'" alt="'+v.caption+'"><span class="stage-badge"><i></i>实战业务验证</span></div>'
   :agentBoardHTML(v.type);
  screenArea.innerHTML=stageHTML+'<div class="frame-row pills">'+editViews.map((it,n)=>'<button type="button" aria-pressed="'+(index===n)+'">'+pad(n+1)+' · '+it.tab+'</button>').join('')+'</div><div class="stage-bar"><p class="stage-caption">'+v.caption+'</p></div>';
  $$('.frame-row button',screenArea).forEach((b,n)=>b.onclick=()=>labPreview(id,n));
  return;
 }
 if(id==='game'){
  const v=gameViews[index]||gameViews[0];
  const mediaHTML=reduced.matches
   ?'<img loading="lazy" src="'+url(v.poster)+'" alt="'+v.caption+'">'
   :'<video src="'+url(v.video,'mp4')+'" poster="'+url(v.poster)+'" autoplay muted loop playsinline webkit-playsinline preload="metadata"></video>';
  screenArea.innerHTML='<div class="lab-poster">'+mediaHTML+'<span class="stage-badge"><i></i>'+v.badge+'</span><span class="stage-count">'+pad(index+1)+' / '+pad(gameViews.length)+'</span></div><div class="frame-row pills">'+gameViews.map((it,n)=>'<button type="button" aria-pressed="'+(index===n)+'">'+it.tab+'</button>').join('')+'</div><div class="stage-bar"><p class="stage-caption">'+v.caption+'</p><div class="stage-arrows"><button type="button" class="prev" aria-label="上一个">'+icon('chev')+'</button><button type="button" class="next" aria-label="下一个">'+icon('chev')+'</button></div></div>';
  const vid=$('video',screenArea);if(vid)vid.play().catch(()=>{});
  $$('.frame-row button',screenArea).forEach((b,n)=>b.onclick=()=>labPreview(id,n));
  $('.stage-arrows .prev',screenArea).onclick=()=>labPreview(id,(index+gameViews.length-1)%gameViews.length);
  $('.stage-arrows .next',screenArea).onclick=()=>labPreview(id,(index+1)%gameViews.length);
  return;
 }
 const items=albums[id][1], [src,caption]=items[index]||items[0];
 const showArrows=items.length>1;
 screenArea.innerHTML='<div class="lab-poster"><img loading="lazy" src="'+url(src)+'" alt="'+caption+'"><span class="stage-count">'+pad(index+1)+' / '+pad(items.length)+'</span></div><div class="frame-row">'+items.map(([key,c],n)=>'<button type="button" aria-label="'+c+'" aria-pressed="'+(index===n)+'"><img loading="lazy" src="'+url(key)+'" alt=""></button>').join('')+'</div><div class="stage-bar"><p class="stage-caption">'+caption+'</p>'+(showArrows?'<div class="stage-arrows"><button type="button" class="prev" aria-label="上一张">'+icon('chev')+'</button><button type="button" class="next" aria-label="下一张">'+icon('chev')+'</button></div>':'')+'</div>';
 const bar=$('.frame-row',screenArea);bar.scrollLeft=pos;
 $$('.frame-row button',screenArea).forEach((b,n)=>b.onclick=()=>{
  const focus=b.matches(':focus-visible');labPreview(id,n);
  const nextBar=$('.frame-row',screenArea),next=nextBar.children[n];
  if(focus)next.focus({preventScroll:true});
  if(nextBar.scrollWidth>nextBar.clientWidth)nextBar.scrollLeft=next.offsetLeft-nextBar.offsetLeft-nextBar.clientWidth/2+next.clientWidth/2;
 });
 if(showArrows){
  $('.stage-arrows .prev',screenArea).onclick=()=>labPreview(id,(index+items.length-1)%items.length);
  $('.stage-arrows .next',screenArea).onclick=()=>labPreview(id,(index+1)%items.length);
 }
}

expArea.innerHTML=experiments.map(([id,tag,title,p1,p2,specs])=>'<div class="lab-row"><button type="button" aria-controls="lab-'+id+'" aria-expanded="false"><span class="lab-title-wrap"><span class="lab-tag">'+tag+'</span><span>'+title+'</span></span>'+icon('plus')+'</button><div class="details" id="lab-'+id+'" hidden><p>'+p1+'</p><p>'+p2+'</p><div class="lab-specs">'+specs.map(s=>'<span>'+s+'</span>').join('')+'</div><div class="controls"></div></div></div>').join('');

let showing='sea';
const stacked=matchMedia('(max-width:940px)');
function moveStage(){
 const selected=$('#lab-'+showing);
 if(stacked.matches)selected.prepend(screenArea);
 else $('.lab-layout').prepend(screenArea);
}
stacked.addEventListener('change',moveStage);
function openLab(n){
 const [id]=experiments[n];
 showing=id;
 $$('.lab-row').forEach((row,i)=>{
  $('button',row).setAttribute('aria-expanded',String(i===n));$('.details',row).hidden=i!==n;
 });
 moveStage();labPreview(id,0);
}
$$('.lab-row').forEach((row,i)=>{
 const [id]=experiments[i], trigger=$('button',row), controls=$('.controls',row);
 trigger.onclick=()=>{
  if(trigger.getAttribute('aria-expanded')==='true'){
   trigger.setAttribute('aria-expanded','false');$('.details',row).hidden=true;
   if(!stacked.matches)labPreview(id,0);
  }else{
   openLab(i);
   if(stacked.matches&&trigger.getBoundingClientRect().top<header.offsetHeight)row.scrollIntoView({block:'start'});
  }
 };
 function add(text,func,symbol,primary=false){
  const b=document.createElement('button');b.type='button';if(primary)b.className='primary-act';b.innerHTML=icon(symbol)+text;b.onclick=func;controls.append(b);
 }
 if(id==='sea'){add('播放 30 秒成片',()=>playFilm('sea',library),'play',true);add('观看完整工作流',()=>openWorkflow('sea'),'nodes')}
 if(id==='guitu')add('观看完整工作流',()=>openWorkflow('guitu'),'nodes',true);
 if(id==='baby'){add('播放第 1 集成片',()=>playFilm('baby',library),'play',true);add('观看完整工作流',()=>openWorkflow('baby'),'nodes')}
 if(id==='edit'){add('观看完整工作流',()=>openWorkflow('edit'),'nodes',true);add('看落地访谈作品',()=>playFilm('yang',inGroup('科普访谈')),'play')}
 if(id==='game'){add('全屏看 53 秒真机回放',()=>playFilm('game',gameSet),'play',true);add('观看完整工作流',()=>openWorkflow('game'),'nodes')}
});
moveStage();labPreview('sea',0);
// Interactive LibTV-style Node Workflow Viewer (8 projects)
const wfModal=$('#wfModal'), wfViewport=$('#wfViewport'), wfStage=$('#wfStage'), wfWires=$('#wfWires'), wfNodes=$('#wfNodes'), wfZoomVal=$('#wfZoomVal');
const wfApps={
 ae:['app-ae','Ae','AE 精修'],
 pr:['app-pr','Pr','Pr 剪辑'],
 ps:['app-ps','Ps','Ps 修图'],
 dr:['app-dr','<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="7.2" r="4.1" fill="#4aa8ff"/><circle cx="7.6" cy="15.2" r="4.1" fill="#ff5d5d"/><circle cx="16.4" cy="15.2" r="4.1" fill="#52e078"/><circle cx="12" cy="12.5" r="2.2" fill="#181a24"/></svg>','达芬奇'],
 c4d:['app-c4d','C4D','C4D 三维'],
 jy:['app-jy','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 7.5 19 16.5M5 16.5 19 7.5"/><rect x="3.5" y="5.5" width="17" height="13" rx="3" stroke-opacity=".4"/></svg>','剪映'],
 py:['app-py','Py','Python'],
 xls:['app-xls','X','Excel'],
 gd:['app-gd','G4','Godot']
};
const workflows={
 sea:{
  tab:'珠海来信',
  title:'《珠海来信（破弧版）》· Astra 6.3 三轮精修工作流',
  summary:'<strong>核心链路：</strong>创意命题与首轮诊断 → 主视觉与 12 帧重构 → Astra 6.3 动态生成 + AE / DaVinci 精修 → 30 秒商用成片',
  cols:['01 · 命题与诊断','02 · 视觉与分镜定调','03 · 动态生成与精修','04 · 商用成片'],
  nodes:[
   {id:'p1',col:0,kind:'prompt',badge:'PROMPT',title:'创意命题指令',prompt:'“以一封寄给珠海的信串联渔女、情侣路与日月贝，青绿金箔电影质感，拒绝单轮抽卡拼贴。”',chips:['城市宣传片','视觉锚点']},
   {id:'p2',col:0,kind:'prompt',badge:'DIAGNOSIS',title:'首轮实测与破弧诊断',prompt:'“Astra 6.3 一句话直出节奏松散 → 拆解出『折扇 / 信封 / 海浪』破弧接力转场，启动三轮导演级打磨。”',chips:['Astra 6.3 实测','三轮重构']},
   {id:'m1',col:1,kind:'scene',badge:'KEY VISUAL',title:'主视觉 · 渔女捧起晨光',img:'zhuhai_yunu',action:()=>showAlbum('sea',0),cta:'放大主视觉'},
   {id:'m2',col:1,kind:'scene',badge:'STORYBOARD',title:'全片 12 帧分镜总览',img:'zhuhai_12frames',action:()=>showAlbum('sea',1),cta:'放大 12 帧'},
   {id:'pr1',col:2,kind:'process',badge:'GENERATE',title:'Astra 6.3 逐镜动态生成',desc:'按 12 帧分镜精确控制运镜速度、海浪弧线与折扇/邮票接力转场节奏。',chips:['运镜控速','转场接力']},
   {id:'pr2',col:2,kind:'process',badge:'POST SOP',title:'AE + DaVinci 后期精修',desc:'统一全片青绿胶片色温、消除文字局部变形、音效与字幕节奏卡点。',chips:['AE 精修','达芬奇调色']},
   {id:'sw',col:2,kind:'tools',badge:'SOFTWARE',title:'精修与剪辑软件接入',apps:['ae','dr','pr','ps']},
   {id:'out',col:3,kind:'output',badge:'VIDEO',title:'成片 · 珠海来信（破弧版）',img:'sails',isVideo:true,action:()=>playFilm('sea',library),cta:'播放 00:30 成片',desc:'三轮打磨交付的高艺术水准城市艺术宣传片。'}
  ],
  edges:[['p1','m1'],['p1','m2'],['p2','m2'],['m1','pr1'],['m2','pr1'],['m1','pr2'],['m2','pr2'],['sw','pr2'],['pr1','out'],['pr2','out']]
 },
 guitu:{
  tab:'归途短剧',
  title:'《归途》· 9:16 真人短剧双轨分镜与资产流',
  summary:'<strong>核心链路：</strong>角色与场景 Prompt → 角色三视图卡 + 编号写实场景卡 → 双轨分镜 SOP 汇流 → 54 项视频生成管线',
  cols:['01 · 提示词输入','02 · 角色卡 & 场景卡','03 · 双轨分镜 SOP','04 · 资产库总览'],
  nodes:[
   {id:'pc',col:0,kind:'prompt',badge:'CHAR',title:'角色定妆 Prompt（10 套）',prompt:'“30 岁资深剪辑师阿远，写实电影光影与皮肤纹理；正/侧/背三视图锁死五官、发型与职场着装一致性。”',chips:['三视图锁脸','10 套角色卡']},
   {id:'ps',col:0,kind:'prompt',badge:'SCENE',title:'场景编号 Prompt（S01–S12）',prompt:'“现实主义实拍布光，9:16 竖屏构图安全区规范；按剪辑台、谈话室、办公室、演播棚与街景编号复用。”',chips:['9:16 构图','12 套写实场景']},
   {id:'c1',col:1,kind:'char',badge:'CHARACTER',title:'主角 · 阿远三视图',img:'guitu_char',action:()=>showAlbum('guitu',1),cta:'放大三视图'},
   {id:'c2',col:1,kind:'char',badge:'CHARACTERS',title:'配角 · 陈主任 & 林慧',pair:[['guitu_chen','陈主任',()=>showAlbum('guitu',2)],['guitu_lin','林慧',()=>showAlbum('guitu',3)]]},
   {id:'s1',col:1,kind:'scene',badge:'SCENES A',title:'S00 剪辑台 & S01 谈话室',pair:[['guitu_scene','剪辑工位',()=>showAlbum('guitu',0)],['guitu_s01','谈话室',()=>showAlbum('guitu',4)]]},
   {id:'s2',col:1,kind:'scene',badge:'SCENES B',title:'S04 办公室 & S10 街景',pair:[['guitu_s04','办公室',()=>showAlbum('guitu',5)],['guitu_s10','日光街道',()=>showAlbum('guitu',7)]]},
   {id:'sop1',col:2,kind:'process',badge:'DIRECTOR',title:'导演读戏脚本（111 镜）',desc:'逐镜定义景别、演员调度、声音设计与 9:16 竖屏构图安全区，对齐影视工业拍片标准。',chips:['8 分钟全片','111 镜头']},
   {id:'sop2',col:2,kind:'process',badge:'AI SHEET',title:'AI 提示词 Excel（54 任务）',desc:'把角色卡编号与场景卡编号精确映射到 54 个视频生成任务，避免抽卡跑偏。',chips:['54 视频任务','资产编号映射']},
   {id:'sw',col:2,kind:'tools',badge:'SOFTWARE',title:'筹备与后期软件接入',apps:['xls','ps','pr','ae']},
   {id:'out',col:3,kind:'output',badge:'DELIVERY',title:'筹备交付 · 演播棚定妆',img:'guitu_s12',action:()=>showAlbum('guitu',0),cta:'全屏浏览全部 8 张资产',desc:'已完成核心角色定妆、12 处场景定妆与完整双轨分镜表，进入动态生成阶段。'}
  ],
  edges:[['pc','c1'],['pc','c2'],['ps','s1'],['ps','s2'],['c1','sop1'],['c2','sop1'],['c1','sop2'],['c2','sop2'],['s1','sop1'],['s2','sop1'],['s1','sop2'],['s2','sop2'],['sw','sop2'],['sop1','out'],['sop2','out']]
 },
 baby:{
  tab:'宝贝日常',
  title:'《宝贝日常》· 4 集 3D 连载动画资产复用流',
  summary:'<strong>核心链路：</strong>角色与场景 Prompt + 声纹锁 → 角色三视图 & 编号场景卡 → 多图参考生视频 + AE 精修 → 4 集成片交付',
  cols:['01 · 设定与提示词','02 · 角色卡 & 场景卡','03 · 动态生成与精修','04 · 连载成片'],
  nodes:[
   {id:'pc',col:0,kind:'prompt',badge:'VOICE',title:'角色 Prompt + 声纹锁',prompt:'“温润 3D 绘本渲染质感，固定『三回合平行重复』开场公式，一家四口提前绑定专属声纹参考音频。”',chips:['三回合公式','声纹克隆']},
   {id:'ps',col:0,kind:'prompt',badge:'SCENE SPEC',title:'13+ 处编号场景规范',prompt:'“按居家、乐园、幼儿园、海边与早/晚时段统一色温光影，跨 4 集直接调用，人物光影不跑偏。”',chips:['跨集复用','色温统一']},
   {id:'c1',col:1,kind:'char',badge:'HERO CHAR',title:'主角 · 森森 & 萌宠豆丁',pair:[['baby_sensen','森森三视图',()=>showAlbum('baby',1)],['baby_cat','小猫豆丁',()=>showAlbum('baby',2)]]},
   {id:'c2',col:1,kind:'char',badge:'FAMILY',title:'家庭 · 妈妈 & 爸爸三视图',pair:[['baby_char','妈妈造型',()=>showAlbum('baby',3)],['baby_dad','爸爸三视图',()=>showAlbum('baby',4)]]},
   {id:'s1',col:1,kind:'scene',badge:'SCENES A',title:'室内乐园 & 海边外景',pair:[['baby_scene','室内乐园',()=>showAlbum('baby',0)],['baby_beach','海边外景',()=>showAlbum('baby',7)]]},
   {id:'s2',col:1,kind:'scene',badge:'SCENES B',title:'清晨餐厅 & 夜灯儿童房',pair:[['baby_dining','清晨餐厅',()=>showAlbum('baby',5)],['baby_room','儿童房',()=>showAlbum('baby',6)]]},
   {id:'pr1',col:2,kind:'process',badge:'MULTI-REF',title:'多图参考动态分镜生成',desc:'将对应角色三视图与场景卡共同连线输入视频模型，确保不同集数下五官、着装与光影高度一致。',chips:['人物+场景锁死','4 集连载']},
   {id:'pr2',col:2,kind:'process',badge:'AE POLISH',title:'声纹配音 + AE 逐帧精修',desc:'合成角色声纹对白与环境音效，在 AE 中修复局部穿帮与文字细节，统一全片调色交付。',chips:['声纹同步','AE 质检']},
   {id:'sw',col:2,kind:'tools',badge:'SOFTWARE',title:'精修与剪辑软件接入',apps:['ae','pr','ps','jy']},
   {id:'out',col:3,kind:'output',badge:'EP01 VIDEO',title:'成片 · 宝贝日常 第 1 集',img:'baby',isVideo:true,action:()=>playFilm('baby',library),cta:'播放 01:42 成片',desc:'以真实家庭日常为蓝本独立完结 4 集 3D 连载动画。'}
  ],
  edges:[['pc','c1'],['pc','c2'],['ps','s1'],['ps','s2'],['c1','pr1'],['c2','pr1'],['s1','pr1'],['s2','pr1'],['c1','pr2'],['s1','pr2'],['sw','pr2'],['pr1','out'],['pr2','out']]
 },
 edit:{
  tab:'后期 Agent',
  title:'后期剪辑 AI Agent · 医学字幕校对 v3 & 智能拆条流',
  summary:'<strong>核心链路：</strong>原始访谈 SRT 双轨输入 → 离线三轮防幻觉质检 + Python 自动切段拆条 → 知识库沉淀与 9 大施工表 → 权威访谈成片',
  cols:['01 · 原稿输入','02 · Agent 核心引擎','03 · 标准化交付物','04 · 实战成片'],
  nodes:[
   {id:'i1',col:0,kind:'prompt',badge:'INPUT A',title:'访谈原始 SRT + 医学大纲',prompt:'“导入专家口播粗转字幕与当期疾病/药名/机构清单；全离线运行，禁止联网臆造医学结论。”',chips:['全离线防幻觉','医学术语表']},
   {id:'i2',col:0,kind:'prompt',badge:'INPUT B',title:'长访谈 SRT + Python 切段',prompt:'“srt_segments.py 按静默间隔自动切分语义段落，免去一线后期人工逐行听记找切点。”',chips:['Python 切段','跨机可移植']},
   {id:'a1',col:1,kind:'process',badge:'AGENT V3',title:'字幕校对 Agent（三轮）',desc:'300 条滑窗逐轮核对：① 术语/剂量/同音错字 ② 无标点空格规范 ③ 去无实义语气词保留专家原口语。',chips:['300 条滑窗','保留原口语']},
   {id:'a2',col:1,kind:'process',badge:'AGENT V1.0',title:'长视频智能拆条 Agent',desc:'按短视频叙事逻辑提炼高光卖点，严禁句中剪防画面跳点，并自动联动本地空镜素材库。',chips:['整句删减','空镜库联动']},
   {id:'d1',col:2,kind:'scene',badge:'EXCEL KB',title:'人工裁决 + 知识库回流',desc:'存疑词条强制写入待确认表绝不跳过；人工裁决后输出最终版 SRT，生效词条自动沉淀进唯一知识库越用越准。',chips:['待确认.xlsx','知识库自进化']},
   {id:'d2',col:2,kind:'scene',badge:'9 SHEETS',title:'一键生成 9 大施工表',desc:'封面标题 / 节拍拆解 / 整句删减 / 串联审读 / 空镜卡点 / 新找素材 / 分级花字 / 3 类特效 / 9:16 竖屏版式。',chips:['9 大交付表','粗剪大提速']},
   {id:'sw',col:2,kind:'tools',badge:'SOFTWARE',title:'脚本与后期软件接入',apps:['py','xls','pr','jy']},
   {id:'out',col:3,kind:'output',badge:'VIDEO',title:'实战交付 · 权威医学访谈',img:'yang',isVideo:true,action:()=>playFilm('yang',inGroup('科普访谈')),cta:'播放《南山科普说》',desc:'已稳定应用于《南山科普说》《睿呼吸早行动》常态化制作。'}
  ],
  edges:[['i1','a1'],['a1','d1'],['i2','a2'],['a2','d2'],['sw','d2'],['d1','out'],['d2','out']]
 },
 game:{
  tab:'俄罗斯方块',
  title:'俄罗斯方块竞技训练游戏 · 一人全能开发工作流',
  summary:'<strong>核心链路：</strong>PM 策划与 AI 资产统筹 → AE 循环动效卡 + 自研按键内录引擎 → Godot 4.6 跨平台集成 → iOS 真机 40L 实录',
  cols:['01 · PM 与资产策划','02 · 动效与核心模块','03 · 集成与真机部署','04 · 真机实录'],
  nodes:[
   {id:'p1',col:0,kind:'prompt',badge:'PM SPEC',title:'产品规格与 224 关架构',prompt:'“为自己打造的竞技训练工具逐步演进为完整产品：12 种模式、224 关交互课程，AI 协同推进 100+ 次构建迭代。”',chips:['12 玩法','224 关课程','100+ 迭代']},
   {id:'p2',col:0,kind:'prompt',badge:'ASSETS',title:'AI 底图 × PS/AE 资产统筹',prompt:'“一人兼任美术、后期与音效：统筹海量图/视/动/音素材，AI 生成赛博底图后经 AE/PS 精修 Y2K 发光动效。”',chips:['一人多职','海量资产统筹']},
   {id:'m1',col:1,kind:'scene',badge:'AE LOOP',title:'40L 竞速 · 循环动效卡',img:'tunnel',isVideo:true,action:()=>playFilm('tunnel',gameSet),cta:'播放动效卡'},
   {id:'m2',col:1,kind:'scene',badge:'AE LOOP',title:'TSD 专项 · 发光动效卡',img:'tsd',isVideo:true,action:()=>playFilm('tsd',gameSet),cta:'播放动效卡'},
   {id:'m3',col:1,kind:'process',badge:'ENGINE',title:'自研按键回放与内录系统',desc:'精确记录每帧按键输入序列，支持倍速回放与果冻消行特效还原，一键导出高帧率战绩视频。',chips:['逐帧回放','果冻特效']},
   {id:'pkg',col:2,kind:'process',badge:'BUILD',title:'Godot 4.6 集成 + iOS 真机',desc:'将 10+ 套循环视频组件、定制音效与 224 关课程打包至 iOS 真机稳定运行，验证一人打通软硬件/游戏独立开发闭环。',chips:['GPU 视频组件','iOS 真机']},
   {id:'sw',col:2,kind:'tools',badge:'SOFTWARE',title:'设计与开发软件接入',apps:['ae','ps','c4d','gd']},
   {id:'out',col:3,kind:'output',badge:'40L RECORD',title:'真机实录 · 40L 53.27 秒',img:'sprint',isVideo:true,action:()=>playFilm('game',gameSet),cta:'播放 53 秒真机回放',desc:'读取手机真实 40L 53.27 秒纪录直接渲染输出。'}
  ],
  edges:[['p1','m3'],['p2','m1'],['p2','m2'],['m1','pkg'],['m2','pkg'],['m3','pkg'],['sw','pkg'],['pkg','out']]
 },
 girl:{
  tab:'小花的故事',
  title:'《小花的故事》· 医学科普 AI 动画短片工作流',
  summary:'<strong>核心链路：</strong>就医科普脚本与色卡 Prompt → 小花三视图 + 5 人身高表 + 7 处居家/医院场景 → 10 镜分镜生视频与 AE 精修 → 27 秒成片',
  cols:['01 · 提示词与设定','02 · 角色卡 & 场景卡','03 · 分镜与后期精修','04 · 科普成片'],
  nodes:[
   {id:'pc',col:0,kind:'prompt',badge:'CHAR SPEC',title:'角色与表情色卡 Prompt',prompt:'“2D 暖色绘本风格，输出女婴小花正/侧/背三视图、6 种病程微表情（自然/咳嗽/哭泣/睡觉）及精确 HEX 色卡。”',chips:['6 种微表情','HEX 色卡锁死']},
   {id:'ps',col:0,kind:'prompt',badge:'SCENE SPEC',title:'居家 + 医院 7 场景规范',prompt:'“以真实就医动线搭建居民楼、客厅、婴儿房、医院外景、走廊、就诊室与儿科病房，保持暖色调绘本笔触统一。”',chips:['7 处连贯场景','真实就医动线']},
   {id:'c1',col:1,kind:'char',badge:'HERO SHEET',title:'主角 · 小花三视图与表情卡',img:'girl_wf_01',action:()=>showAlbum('girl',0),cta:'放大三视图'},
   {id:'c2',col:1,kind:'char',badge:'CAST',title:'全员身高比例定妆表（5 人）',img:'girl_wf_02',action:()=>showAlbum('girl',1),cta:'放大全员表'},
   {id:'s1',col:1,kind:'scene',badge:'HOME',title:'家庭场景 · 客厅 & 女婴房',pair:[['girl_wf_03','客厅',()=>showAlbum('girl',2)],['girl_wf_04','女婴房间',()=>showAlbum('girl',3)]]},
   {id:'s2',col:1,kind:'scene',badge:'HOSPITAL',title:'医疗场景 · 就诊室 & 病房',pair:[['girl_wf_05','就诊室',()=>showAlbum('girl',4)],['girl_wf_06','儿科病房',()=>showAlbum('girl',5)]]},
   {id:'pr1',col:2,kind:'process',badge:'10 SHOTS',title:'逐镜分镜定帧 → AI 生视频',desc:'组合对应角色卡与场景卡输出镜头 0–8 共 10 套定帧图与动态视频片段，确保跨镜五官与粉红连体衣零偏移。',chips:['10 镜定帧','人物/场景锁死']},
   {id:'pr2',col:2,kind:'process',badge:'AE POLISH',title:'配音剪辑 + AE 细节精修',desc:'从家人视角串联就医情绪节奏，完成医学细节核查、调色统一与多格式成片封装。',chips:['医学科普严谨','AE 精修']},
   {id:'sw',col:2,kind:'tools',badge:'SOFTWARE',title:'精修与剪辑软件接入',apps:['ae','ps','pr','jy']},
   {id:'out',col:3,kind:'output',badge:'VIDEO',title:'成片 · 《小花的故事》',img:'girl',isVideo:true,action:()=>playFilm('girl',library),cta:'播放 00:27 成片',desc:'《南山科普说》配套原创医学科普 AI 动画短片。'}
  ],
  edges:[['pc','c1'],['pc','c2'],['ps','s1'],['ps','s2'],['c1','pr1'],['c2','pr1'],['s1','pr1'],['s2','pr1'],['c1','pr2'],['s2','pr2'],['sw','pr2'],['pr1','out'],['pr2','out']]
 },
 mom:{
  tab:'妈妈的守护',
  title:'《妈妈的守护》· 3 分钟医学科普 AI 微电影工业化工作流',
  summary:'<strong>核心链路：</strong>全片剧本与 18 套角色/场景 Prompt → 9 形态成长等身表 + 18 处医疗/居家场景 → 111 镜/137 片段生成 + AE 文字修复 → 03:12 微电影成片',
  cols:['01 · 剧本与资产规范','02 · 角色卡 & 场景卡','03 · 批量生成与文字修复','04 · 微电影成片'],
  nodes:[
   {id:'pc',col:0,kind:'prompt',badge:'18 CHARS',title:'多角色 & 成长跨度 Prompt',prompt:'“搭建 18 张角色标准图：年轻妈妈、李医生、丈夫、护士，以及主角豆豆从新生儿/3月/1岁/2岁到 4 岁的完整成长跨度。”',chips:['18 张角色图','跨年龄一致性']},
   {id:'ps',col:0,kind:'prompt',badge:'18 SCENES',title:'18 处医疗与居家场景规范',prompt:'“覆盖儿科候诊走廊、疫苗科普诊室、注射室与温馨居家客厅，提前规划海报与接种对照表信息留白区。”',chips:['18 处精细场景','医疗空间严谨']},
   {id:'c1',col:1,kind:'char',badge:'CAST SCALE',title:'全员 9 形态等身比例定妆表',img:'mom_wf_01',action:()=>showAlbum('mom',0),cta:'放大等身表'},
   {id:'c2',col:1,kind:'char',badge:'KEY CAST',title:'主角 · 李医生 & 豆豆 2 岁',pair:[['mom_wf_02','李医生',()=>showAlbum('mom',1)],['mom_wf_03','豆豆 2 岁',()=>showAlbum('mom',2)]]},
   {id:'s1',col:1,kind:'scene',badge:'CLINIC',title:'儿科候诊走廊 & 科普诊室',pair:[['mom_wf_04','候诊走廊',()=>showAlbum('mom',3)],['mom_wf_05','疫苗诊室',()=>showAlbum('mom',4)]]},
   {id:'s2',col:1,kind:'scene',badge:'HOME',title:'家庭场景 · 亲子客厅空间',img:'mom_wf_06',action:()=>showAlbum('mom',5),cta:'放大客厅场景'},
   {id:'pr1',col:2,kind:'process',badge:'111 SHOTS',title:'111 分镜图 × 137 视频片段',desc:'基于角色卡与场景卡批量生成 111 张定帧与 137 条动态视频，叠加 65 条分轨旁白与婴儿/注射环境音效。',chips:['137 视频片段','65 条分轨音画']},
   {id:'pr2',col:2,kind:'process',badge:'AE FIX SOP',title:'AE 医学文字精修与质检',desc:'重点攻克 AI 生成文字变形痛点：在 AE 中逐镜重绘疫苗接种对照表与科普展板文字，确保零错别字、符合学会严谨标准。',chips:['文字零变形','逐帧质检']},
   {id:'sw',col:2,kind:'tools',badge:'SOFTWARE',title:'文字精修与调色软件接入',apps:['ae','ps','pr','dr']},
   {id:'out',col:3,kind:'output',badge:'MICRO FILM',title:'成片 · 《妈妈的守护》',img:'mom',isVideo:true,action:()=>playFilm('mom',library),cta:'播放 03:12 微电影',desc:'《疫去安来》系列原创医学科普 AI 微电影第 1 期。'}
  ],
  edges:[['pc','c1'],['pc','c2'],['ps','s1'],['ps','s2'],['c1','pr1'],['c2','pr1'],['s1','pr1'],['s2','pr1'],['s1','pr2'],['s2','pr2'],['sw','pr2'],['pr1','out'],['pr2','out']]
 },
 dance:{
  tab:'萌鸡 What a Day',
  title:'《萌鸡 What a Day》· 儿童向二创改编与动作迁移工作流',
  summary:'<strong>核心链路：</strong>主角 3D 化 + 儿童向内容把关（定制 ✓/✕ 举牌替换原抽烟镜头）→ 角色/道具/群舞定帧 → 动作迁移与 AE 踩点 → 00:33 成片',
  cols:['01 · 设定与内容把关','02 · 角色、道具与定帧','03 · 动作迁移与合成','04 · 音乐动画成片'],
  nodes:[
   {id:'pc',col:0,kind:'prompt',badge:'CHAR UNIFY',title:'主角转 3D + IP 群像融合',prompt:'“将真实宝宝转化为 3D 动画主角，统一毛发与柔和漫反射质感，无缝融入《萌鸡小队》与双松鼠 6 角色群像世界。”',chips:['宝宝 3D 三视图','跨 IP 材质统一']},
   {id:'pm',col:0,kind:'prompt',badge:'KID-SAFE',title:'儿童向改编 + 动捕去背景',prompt:'“主动替换原 MV 中不适宜儿童的抽烟画面，定制『正确 ✓ / 错误 ✕』举牌道具正向二创；同时对 4 段舞步参考视频做背景模糊去干扰。”',chips:['替换抽烟镜头','正向创意把关','去背景动捕']},
   {id:'c1',col:1,kind:'char',badge:'CAST',title:'主角三视图 & 萌鸡 6 角色',pair:[['dance_wf_01','宝贝三视图',()=>showAlbum('dance',0)],['dance_wf_02','萌鸡群像',()=>showAlbum('dance',1)]]},
   {id:'prop',col:1,kind:'char',badge:'PROP FIX',title:'对错举牌道具 → 替代抽烟镜头',pair:[['dance_wf_07','✓/✕ 举牌道具',()=>showAlbum('dance',2)],['dance_wf_08','替换后实景',()=>showAlbum('dance',3)]],desc:'给小孩的二创坚决规避成人抽烟镜头，以趣味对错举牌完成儿童友好改编。',chips:['内容安全把关','道具定向注入']},
   {id:'s1',col:1,kind:'scene',badge:'SCENES 1-2',title:'树洞空镜 & 路灯独舞定帧',pair:[['dance_wf_03','树洞空镜',()=>showAlbum('dance',4)],['dance_wf_04','路灯独舞',()=>showAlbum('dance',5)]]},
   {id:'s2',col:1,kind:'scene',badge:'SCENES 3-4',title:'森林齐舞 & 红墙棋盘格舞台',pair:[['dance_wf_05','森林齐舞',()=>showAlbum('dance',6)],['dance_wf_06','红墙舞台',()=>showAlbum('dance',7)]]},
   {id:'pr1',col:2,kind:'process',badge:'MOTION AI',title:'定帧 + 道具注入 + 动作迁移',desc:'将角色卡、对错举牌替换镜头与模糊去背景动作参考视频联动输入，批量生成整齐划一的 7 人同步群舞片段。',chips:['7 人同步齐舞','动作精准迁移']},
   {id:'pr2',col:2,kind:'process',badge:'AE EDIT',title:'AE 踩点剪辑与光影换景',desc:'在 AE 工程中按 Jumpstyle 鼓点精确卡拍，实现夜灯独舞、举牌互动、阳光森林到复古红墙舞台的丝滑动作接力。',chips:['AE 踩点工程','动作接力换景']},
   {id:'sw',col:2,kind:'tools',badge:'SOFTWARE',title:'踩点合成与精修软件接入',apps:['ae','pr','ps']},
   {id:'out',col:3,kind:'output',badge:'VIDEO',title:'成片 · 《萌鸡 What a Day》',img:'dance',isVideo:true,action:()=>playFilm('dance',library),cta:'播放 00:33 成片',desc:'兼顾儿童内容安全与高燃节奏卡点的创意二创成片。'}
  ],
  edges:[['pc','c1'],['pc','prop'],['pm','prop'],['pm','s1'],['pm','s2'],['c1','pr1'],['prop','pr1'],['s1','pr1'],['s2','pr1'],['prop','pr2'],['s2','pr2'],['sw','pr2'],['pr1','out'],['pr2','out']]
 }
};

let wfId='sea', wfScale=1, wfTx=0, wfTy=0, wfStageW=1200, wfStageH=640, wfDrag=null, wfEdgeData=[];

function applyWfTransform(){
 wfStage.style.transform='translate3d('+wfTx.toFixed(1)+'px,'+wfTy.toFixed(1)+'px,0) scale('+wfScale.toFixed(3)+')';
 wfZoomVal.textContent=Math.round(wfScale*100)+'%';
}
function fitWorkflow(){
 const vw=wfViewport.clientWidth||1100, vh=wfViewport.clientHeight||640;
 const pad=28;
 wfScale=Math.max(.42,Math.min(1.04,(vw-pad*2)/wfStageW,(vh-pad*2)/wfStageH));
 wfTx=(vw-wfStageW*wfScale)/2;
 wfTy=(vh-wfStageH*wfScale)/2;
 applyWfTransform();
}
function zoomWorkflow(factor){
 const vw=wfViewport.clientWidth||1100, vh=wfViewport.clientHeight||640;
 const next=Math.max(.42,Math.min(1.5,wfScale*factor));
 const ratio=next/wfScale;
 wfTx=vw/2-(vw/2-wfTx)*ratio;
 wfTy=vh/2-(vh/2-wfTy)*ratio;
 wfScale=next;
 applyWfTransform();
}
function setWfFocus(nodeId){
 if(!nodeId){
  wfStage.classList.remove('has-focus');
  $$('.wf-node,.wf-edge,.wf-edge-flow',wfStage).forEach(el=>el.classList.remove('active'));
  return;
 }
 const activeNodes=new Set([nodeId]);
 const activeEdges=new Set();
 let q=[nodeId];
 while(q.length){
  const cur=q.shift();
  wfEdgeData.forEach((e,i)=>{
   if(e.to===cur){activeEdges.add(i);if(!activeNodes.has(e.from)){activeNodes.add(e.from);q.push(e.from)}}
  });
 }
 q=[nodeId];
 while(q.length){
  const cur=q.shift();
  wfEdgeData.forEach((e,i)=>{
   if(e.from===cur){activeEdges.add(i);if(!activeNodes.has(e.to)){activeNodes.add(e.to);q.push(e.to)}}
  });
 }
 wfStage.classList.add('has-focus');
 $$('.wf-node',wfNodes).forEach(el=>el.classList.toggle('active',activeNodes.has(el.dataset.id)));
 $$('[data-edge]',wfWires).forEach(el=>el.classList.toggle('active',activeEdges.has(Number(el.dataset.edge))));
}

function renderWorkflow(id){
 wfId=id;
 const wf=workflows[id];
 $('#wfTitle').textContent=wf.title;
 $('#wfSummary').innerHTML=wf.summary;

 wfStage.classList.remove('has-focus');
 wfNodes.innerHTML='';
 wfWires.innerHTML='';

 const colW=280, colGap=84, padX=34, topPad=50, rowGap=20, botPad=30;
 const colCount=wf.cols.length;
 const nodeMap=Object.fromEntries(wf.nodes.map(n=>[n.id,n]));
 const inSet=new Set(), outSet=new Set(), topSet=new Set(), botSet=new Set();
 wf.edges.forEach(([u,v])=>{
  if(nodeMap[u]?.col===nodeMap[v]?.col){topSet.add(u);botSet.add(v)}
  else{outSet.add(u);inSet.add(v)}
 });

 wf.cols.forEach((label,c)=>{
  const h=document.createElement('div');
  h.className='wf-col-label';
  h.style.left=(padX+c*(colW+colGap))+'px';
  h.style.width=colW+'px';
  h.innerHTML='<i></i>'+label;
  wfNodes.append(h);
 });

 const nodeEls={};
 const byCol=Array.from({length:colCount},()=>[]);
 wf.nodes.forEach(n=>{
  const el=document.createElement('article');
  el.className='wf-node kind-'+n.kind;
  el.dataset.id=n.id;
  el.style.width=colW+'px';
  let body='';
  if(n.prompt) body+='<div class="wf-prompt-box">'+n.prompt+'</div>';
  if(n.img){
   const pillCls=n.kind==='output'?'wf-media-pill accent-pill':'wf-media-pill';
   body+='<button type="button" class="wf-media-btn" data-act="single" aria-label="'+(n.cta||n.title)+'"><img src="'+url(n.img)+'" alt="'+n.title+'" draggable="false"><span class="wf-media-cap"><span class="'+pillCls+'">'+icon(n.isVideo?'play':'stack')+(n.cta||'预览')+'</span></span></button>';
  }
  if(n.pair){
   body+='<div class="wf-pair">'+n.pair.map(([imgKey,cap],pi)=>'<button type="button" class="wf-media-btn" data-act="pair" data-pi="'+pi+'" aria-label="查看'+cap+'"><img src="'+url(imgKey)+'" alt="'+cap+'" draggable="false"><span class="wf-media-cap"><span class="wf-media-pill">'+cap+'</span></span></button>').join('')+'</div>';
  }
  if(n.apps){
   const cls=n.apps.length===3?'wf-apps cols-3':'wf-apps';
   body+='<div class="'+cls+'">'+n.apps.map(k=>{const [c,ico,label]=wfApps[k];return '<div class="wf-app-item"><span class="wf-app-ico '+c+'">'+ico+'</span><span class="wf-app-name">'+label+'</span></div>'}).join('')+'</div>';
  }
  if(n.desc) body+='<p class="wf-desc">'+n.desc+'</p>';
  if(n.chips) body+='<div class="wf-chips">'+n.chips.map(c=>'<span>'+c+'</span>').join('')+'</div>';
  const ports=(inSet.has(n.id)?'<i class="wf-port in" aria-hidden="true"></i>':'')+(outSet.has(n.id)?'<i class="wf-port out" aria-hidden="true"></i>':'')+(topSet.has(n.id)?'<i class="wf-port top" aria-hidden="true"></i>':'')+(botSet.has(n.id)?'<i class="wf-port bottom" aria-hidden="true"></i>':'');
  el.innerHTML='<div class="wf-node-head"><span class="wf-node-title">'+n.title+'</span><span class="wf-node-kind">'+n.badge+'</span></div><div class="wf-node-body">'+body+'</div>'+ports;

  if(n.action){
   const btn=$('[data-act="single"]',el);
   if(btn)btn.onclick=e=>{e.stopPropagation();n.action()};
  }
  if(n.pair){
   $$('[data-act="pair"]',el).forEach(btn=>{
    const pi=Number(btn.dataset.pi);
    btn.onclick=e=>{e.stopPropagation();n.pair[pi][2]()};
   });
  }
  el.onpointerenter=()=>{if(pointer.matches)setWfFocus(n.id)};
  el.onpointerleave=()=>{if(pointer.matches)setWfFocus(null)};
  el.onclick=e=>{
   if(e.target.closest('button'))return;
   setWfFocus(el.classList.contains('active')&&wfStage.classList.contains('has-focus')?null:n.id);
  };
  wfNodes.append(el);
  nodeEls[n.id]=el;
  byCol[n.col].push(el);
 });

 const colHeights=byCol.map(list=>list.reduce((sum,el,idx)=>sum+el.offsetHeight+(idx?(el.classList.contains('kind-tools')?32:rowGap):0),0));
 const maxH=Math.max(...colHeights,360);
 wfStageW=padX*2+colCount*colW+(colCount-1)*colGap;
 wfStageH=topPad+maxH+botPad;
 wfStage.style.width=wfStageW+'px';
 wfStage.style.height=wfStageH+'px';
 wfWires.setAttribute('width',wfStageW);
 wfWires.setAttribute('height',wfStageH);
 wfWires.setAttribute('viewBox','0 0 '+wfStageW+' '+wfStageH);

 byCol.forEach((list,c)=>{
  const x=padX+c*(colW+colGap);
  let y=topPad+(maxH-colHeights[c])/2;
  list.forEach((el,idx)=>{
   if(idx) y+=(el.classList.contains('kind-tools')?32:rowGap);
   el.style.left=x+'px';
   el.style.top=Math.round(y)+'px';
   y+=el.offsetHeight;
  });
 });

 const svgNS='http://www.w3.org/2000/svg';
 wfEdgeData=wf.edges.map(([from,to])=>({from,to}));
 wfEdgeData.forEach((edge,i)=>{
  const a=nodeEls[edge.from], b=nodeEls[edge.to];
  if(!a||!b)return;
  const sameCol=Math.abs(a.offsetLeft-b.offsetLeft)<10;
  let d;
  if(sameCol){
   const mx=a.offsetLeft+a.offsetWidth/2;
   const fromBelow=a.offsetTop>b.offsetTop;
   const sy=fromBelow?a.offsetTop:a.offsetTop+a.offsetHeight;
   const ty=fromBelow?b.offsetTop+b.offsetHeight:b.offsetTop;
   d='M '+mx+' '+sy+' L '+mx+' '+ty;
  }else{
   const x1=a.offsetLeft+a.offsetWidth, y1=a.offsetTop+a.offsetHeight/2;
   const x2=b.offsetLeft, y2=b.offsetTop+b.offsetHeight/2;
   const dx=Math.max(46,(x2-x1)*.52);
   d='M '+x1+' '+y1+' C '+(x1+dx)+' '+y1+', '+(x2-dx)+' '+y2+', '+x2+' '+y2;
  }
  const base=document.createElementNS(svgNS,'path');
  base.setAttribute('d',d);base.setAttribute('class','wf-edge');base.dataset.edge=i;
  const flow=document.createElementNS(svgNS,'path');
  flow.setAttribute('d',d);flow.setAttribute('class','wf-edge-flow');flow.dataset.edge=i;
  wfWires.append(base,flow);
 });
 fitWorkflow();
}

function openWorkflow(id){
 noPreview();
 const lv=$('#labScreen video');if(lv)lv.pause();
 if(!wfModal.open){
  lastTrigger=document.activeElement;
  wfModal.setAttribute('tabindex','-1');
  wfModal.showModal();
  wfModal.focus({preventScroll:true});
  document.body.classList.add('lock');
  syncMusic();
 }
 renderWorkflow(id);
}

wfViewport.addEventListener('pointerdown',e=>{
 if(e.target.closest('button')||e.button!==0||!e.isPrimary)return;
 wfDrag={id:e.pointerId,x:e.clientX,y:e.clientY,tx:wfTx,ty:wfTy,moved:false};
 wfViewport.classList.add('dragging');
 wfViewport.setPointerCapture(e.pointerId);
});
wfViewport.addEventListener('pointermove',e=>{
 if(!wfDrag||wfDrag.id!==e.pointerId)return;
 const dx=e.clientX-wfDrag.x, dy=e.clientY-wfDrag.y;
 if(Math.abs(dx)>3||Math.abs(dy)>3)wfDrag.moved=true;
 wfTx=wfDrag.tx+dx; wfTy=wfDrag.ty+dy;
 applyWfTransform();
});
function stopWfDrag(e){
 if(!wfDrag||wfDrag.id!==e.pointerId)return;
 if(!wfDrag.moved&&!e.target.closest('.wf-node'))setWfFocus(null);
 wfDrag=null;wfViewport.classList.remove('dragging');
}
wfViewport.addEventListener('pointerup',stopWfDrag);
wfViewport.addEventListener('pointercancel',stopWfDrag);
wfViewport.addEventListener('wheel',e=>{
 e.preventDefault();
 zoomWorkflow(e.deltaY<0?1.1:.91);
},{passive:false});
$('#wfIn').onclick=()=>zoomWorkflow(1.16);
$('#wfOut').onclick=()=>zoomWorkflow(.86);
$('#wfFit').onclick=fitWorkflow;
$('#wfClose').onclick=()=>wfModal.close();
wfModal.onclick=e=>{
 if(e.target!==wfModal)return;
 const r=wfModal.getBoundingClientRect();
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)wfModal.close();
};
wfModal.onclose=()=>{
 setWfFocus(null);
 if(!viewer.open){
  document.body.classList.remove('lock');syncMusic();
  const lv=$('#labScreen video');if(lv)lv.play().catch(()=>{});
  if(timelineTrigger){holdStrip();timelineTrigger=null}
 }
 lastTrigger?.focus({preventScroll:true});run();
};
window.addEventListener('resize',()=>{if(wfModal.open)fitWorkflow()});
// Résumé
const cv={
 jobs:[
  [
    "2026 年 9 月 – 至今",
    "AIGC 内容创作与 AI 提效工作流（独立专项实践）",
    "• 1. AIGC 标准化短片与前沿模型实战",
    "紧跟行业最新模型快速落地：深度实测前沿模型 Astra 6.3，拒绝“一句话抽卡”，历经三轮导演级拆解打磨交付高艺术水准城市宣传片《珠海来信（破弧版）》；独立完结 4 集原创 3D AI 连载动画《宝贝日常》（沉淀三视图角色、场景与声纹复用库）；筹备 9:16 真人短剧《归途》（8 分钟 / 111 镜），建立双轨分镜 SOP 并完成 10 套角色卡与 12 套场景定妆。",
    "• 2. 后期剪辑 AI 提效工具落地（SOP 自动化）",
    "针对一线后期最耗人力的环节，搭建「医学访谈字幕校对」与「长视频智能拆条」两套可复用 AI 工作流：前者通过离线三轮质检与术语库自动沉淀降低审校出错率；后者导入字幕即可一键生成标题、删减点、空镜卡点、花字及竖屏版式清单，大幅压缩粗剪与审校耗时。",
    "• 3. AI 协同跨界独立开发（一人全能闭环）",
    "结合 AI 独立开发跨平台俄罗斯方块竞技训练游戏（历经 100+ 次迭代并打包上线 iOS 真机运行，内置 12 种玩法与 224 关交互课程）；一人身兼项目经理（PM）、策划、美术与后期多职，统筹海量图片、视频、动画与音频素材，结合 AI 生成与 AE/PS 二次精修打磨 10+ 套动态视觉卡片、材质特效与定制音效，验证了「一人即可打通创意策划、视听包装到软件/游戏独立开发」的全能落地能力；同期独立开发个人作品集网站 jumkkk.com。"
  ],
  [
    "2025 年 7 月 – 2026 年 9 月",
    "广东省呼吸与健康学会",
    "• 1. 重磅医学专家访谈科普栏目",
    "独立负责医学科普访谈全流程制作，对接郑劲平、杨子峰、张文宏等行业顶尖专家，参与钟南山院士配套科普影片剪辑；覆盖现场布景拍摄、素材粗剪、视觉包装、字幕校对、调色成片全环节，稳定落地《南山科普说》《疫去安来》《睿呼吸早行动》《岭航行动》多档权威栏目常态化上线。",
    "• 2. 医学科普 MG 动画量产制作",
    "独立负责常态化科普资讯 MG 动画全流程生产，建立素材校验、工程搭建、精细动效、镜头转场、逐帧质检与多格式导出标准化 SOP，统一栏目视觉规范；全程独立交付无需外包，持续更新《慢阻肺系列》《疫苗系列》《流感系列》《小儿哮喘系列》等科普动画。",
    "• 3. 医学科普 AI 微电影原创项目",
    "搭建 AI 动画短片 0-成片标准化工作流：依托大模型完成剧本拆解、分镜与提示词工程，批量输出统一规范角色与场景素材锁定画风，生成全部分镜动态画面，最终通过 AE 精修规避文字变形，保障医学科普内容严谨准确。"
  ],
  [
    "2017 年 07 月 – 2022 年 12 月",
    "虎牙直播",
    "• 1. 视频节目编导和制作",
    "主导制作王者荣耀《王者秘笈》、和平精英《吃鸡切克闹》、云顶之弈《云顶之巅》等主播教学系列精品栏目，助力品类完成头部主播孵化与市场份额拓展；统筹部门主播访谈、游戏试玩、MG 信息科普、宣传片等多元视频制作需求。",
    "• 2. 电竞赛事、大型节目与政务直播统筹",
    "担任大型直播节目与自办赛事 PM，统筹策划并交付 2021 LPL 夏季赛/季后赛虎牙观赛场、2020 MSC 季中杯、英雄联盟手游《战神杯》、云顶之弈《神棋之战》及设计师独家专访、天涯明月刀《剑荡八荒》、QQ 飞车平台挑战赛等十余档重磅 PGC 节目与视觉包装，并承接 2021 国家网络安全宣传周政务联播；全程把控布景拍摄、导播字幕、推流执行与跨部门协作，保障大型直播稳定开播与站内拉新转化。"
  ],
  [
    "2016 年 03 月 – 2017 年 03 月",
    "娱加娱乐传媒",
    "• 担任千万粉丝级头部 LOL 主播骚男专属后期，一对一对接内容需求，独立打造教学干货、对局集锦、娱乐整活三大个人视频栏目；负责脚本策划、素材剪辑、创意特效包装与调色成片全流程，视频平均播放量达 80W，搭建专属视觉包装体系强化主播人设与粉丝粘性。"
  ],
  [
    "2014 年 02 月 – 2016 年 03 月",
    "YY 欢聚时代",
    "• 独立全流程制作手游电竞综艺，统筹脚本、现场拍摄、演员协调与后期剪辑；可稳定产出 MG 动画、访谈、资讯等多类视频，具备全套拍摄设备实操与全流程节目制作能力。"
  ],
  [
    "2013 年 03 月 – 2014 年 02 月",
    "星游 SCNTV 传媒",
    "• 主导百期 LOL 游戏资讯 MG 栏目《东周刊》，单期平均播放 100W+；参与 LOL、Dota2 等线下电竞赛事策划，夯实赛事内容策划与直播电竞行业全流程基础。"
  ],
  [
    "2011 年 04 月 – 2013 年 03 月",
    "爱拍网络科技（实习）",
    "• 独立制作 DNF 格斗动画系列短片，多期作品登顶平台播放榜单 TOP5，夯实动画剪辑与短视频内容制作基础。"
  ]
 ],
 skills:[
  [
    "",
    "1、后期剪辑 & MG 动画包装",
    "熟练使用 AE / DaVinci / Pr / 剪映 / PS / C4D 等主流软件；独立完成宣传片、短视频、专家访谈及信息科普 MG 动画全流程制作。擅长搭建标准化制作 SOP（视觉规范统一、分层工程模板、逐帧质检工序），无需外包即可稳定批量出片。"
  ],
  [
    "",
    "2、直播统筹与现场执行",
    "多年直播大厂演播厅及大型线下赛事落地经验，熟练操作 OB 导播台、字幕机、专业摄像机与音控灯光全套设备；具备项目 PM 全流程管理经验，可独立统筹排期、控场流程、对接外部供应商与跨部门协作，适配电商直播、品牌活动与大型栏目直播。"
  ],
  [
    "",
    "3、AI 内容创作与降本增效",
    "紧跟最前沿 AI 模型动态（如 Astra 6.3 等），能快速甄别新模型能力边界并落地实战；打通「脚本拆解 → 角色/场景定妆 → 动态视频生成 → 配音配乐 → 后期精修」标准化创作流程，擅长把后期 SOP 转化为 AI 提效工具（字幕校对、智能拆条），并具备 AI 协同独立开发软件与网站的能力。"
  ],
  [
    "",
    "4、内容策划与项目统筹",
    "具备 PGC 栏目全案策划、节目脚本撰写、嘉宾/主播对接、成片质检标准搭建、内外多方协作沟通以及项目进度与制作成本全链路管控能力，既能单人闭环交付，也能统筹外部团队高效落地。"
  ]
 ],
 education:[
  ['2009.09 — 2012.06','广州工商技术学院','多媒体专业 · 专科'],
  ['2006.09 — 2009.06','北京师范大学（珠海）附属高级中学','高中']
 ]
};
function renderCV(name){
 $$('.tabs button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.cv===name)));
 const pages=$('#cvPages');
 pages.replaceChildren();
 cv[name].forEach(([time,title,...paragraphs],i)=>{
  const open=i===0||name==='education';
  const row=document.createElement('div');
  row.className='row';
  row.innerHTML='<button type="button" class="row-summary" aria-expanded="'+open+'" aria-controls="detail-'+i+'">'+(time?'<time></time>':'')+'<strong></strong>'+icon('plus')+'</button><div class="cv-detail" id="detail-'+i+'"></div>';
  if(time)$('time',row).textContent=time;
  $('strong',row).textContent=title;
  const detail=$('.cv-detail',row);
  detail.hidden=!open;
  for(const text of paragraphs){
   const heading=/^• [0-9]+[.] /.test(text);
   const node=document.createElement(heading?'h4':'p');
   node.textContent=text;
   detail.append(node);
  }
  pages.append(row);
 });
 $$('.row-summary').forEach(b=>b.onclick=()=>{
  const expanded=b.getAttribute('aria-expanded')==='true';
  b.setAttribute('aria-expanded',String(!expanded));b.nextElementSibling.hidden=expanded;
 });
}
$$('.tabs button').forEach(b=>b.onclick=()=>renderCV(b.dataset.cv));
renderCV('jobs');
})();
