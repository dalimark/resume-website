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
 reel:['作品精选 · Showreel','精选','00:33','梁铭健 · JUMK','城市影像、角色动画、访谈、动态图形与游戏视觉。','sails'],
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
 tunnel:['40L 竞速 · 动效卡','独立开发','00:04','游戏视觉 · 循环动效','用 AE 制作速度感与纵深感，配合竞速玩法的模式入口。','tunnel'],
 tsd:['TSD 专项训练 · 动效卡','独立开发','00:04','游戏视觉 · 循环动效','将发光材质、方块运动与背景光轨组合成训练模式的循环动画。','tsd']
};
const library = Object.keys(films).filter(k=>!['reel','tunnel','tsd'].includes(k));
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
 ]]
};
const chapter = [[0,'sea'],[6.5,'girl'],[10,'mom'],[11.5,'baby'],[14,'yang'],[15.5,'zhang'],[17,'yang'],[18,'yin'],[19.5,'vaccine'],[21,'lung'],[22.5,'dance'],[26,'tunnel'],[27.5,'tsd'],[28.5,'sea']];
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
const frames=[['guitu','guitu_s12'],['sea','sails'],['pgc','pgc_01'],['baby','baby'],['guitu','guitu_scene'],['dance','dance'],['vaccine','vaccine'],['pgc','pgc_04'],['game','tsd'],['girl','night'],['yang','yang'],['mom','mom'],['sea','zhuhai_yunu'],['girl','girl'],['dance','magic'],['zhang','zhang']];
const frameHTML=frames.map(([id,cover],i)=>{
 const isAlbum=id==='guitu'||id==='pgc';
 const title=id==='guitu'?'归途 · 场景设定':id==='pgc'?(cover==='pgc_01'?'LPL 夏季赛 · 直播 KV':'剑荡八荒 · 解说席包装'):films[id][0];
 return '<button class="frame" type="button" data-slot="'+i+'" tabindex="-1" aria-label="'+title+'"><img fetchpriority="'+(i<7?'auto':'low')+'" draggable="false" src="'+url(cover)+'" alt=""><span class="frame-label">'+icon(isAlbum?'stack':'play')+title+'</span></button>';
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
function move(time){
 if(!loop||!inView||hovered||drag||viewer.open||strip.querySelector(':focus-visible')){anim=0;return}
 offset+=Math.min(45,time-lastTime)*.022;lastTime=time;place();anim=requestAnimationFrame(move);
}
function run(){
 if(anim||!loop||!inView||hovered||drag||viewer.open)return;
 lastTime=performance.now();anim=requestAnimationFrame(move);
}
function motionLabel(){
 moving.title=loop?'暂停作品滚动':'自动滚动作品';
 moving.setAttribute('aria-label',moving.title);moving.innerHTML=icon(loop?'pause':'play');
}
moving.onclick=()=>{loop=!loop;motionLabel();run()};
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
 drag=null;filmWindow.classList.remove('dragging');run();
}
window.addEventListener('pointerup',stopDrag);
window.addEventListener('pointercancel',stopDrag);
strip.onclick=e=>{
 const b=e.target.closest('.frame');if(!b||(press&&e.detail))return;
 const [id,cover]=frames[Number(b.dataset.slot)];
 if(id==='guitu'||id==='pgc')showAlbum(id,albums[id][1].findIndex(a=>a[0]===cover));
 else playFilm(id,library);
};
filmWindow.addEventListener('wheel',e=>{
 if(Math.abs(e.deltaX)>Math.abs(e.deltaY)&&!e.ctrlKey){e.preventDefault();offset+=e.deltaX;place()}
},{passive:false});
// Works
const catalog=$('#catalog'), filters=$('.filters'), more=$('#allWorks');
const groups=['全部','AI 影像','科普访谈','MG 动画','直播统筹','独立开发'];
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
  const start={sea:.25,baby:93,yang:31,vaccine:14,dance:17,game:5,girl:5,zhang:56,mom:44,flu:23,yin:82,lung:170}[key]||0;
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
// Cinema. The solo reel links to the full film matching its current time.
const viewer=$('#viewer'),display=$('.display'),related=$('#related');
let playlist=[], position=0, album='', lastTrigger;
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
  lastTrigger=document.activeElement;viewer.showModal();
  document.body.classList.add('lock');syncMusic();
 }
 viewer.scrollTop=0;
}
function linkButton(name,fn,ico='play'){
 const b=document.createElement('button');b.type='button';b.innerHTML=icon(ico)+name;b.onclick=fn;related.append(b);return b;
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
 if(id==='reel'){
  let now='sea';
  const b=linkButton('观看《珠海来信》',()=>playFilm(now,gameSet.includes(now)?gameSet:library));
  v.ontimeupdate=()=>{
   const current=chapter.filter(p=>v.currentTime>=p[0]).pop();
   if(current&&current[1]!==now){now=current[1];b.innerHTML=icon('play')+'观看《'+films[now][0]+'》'}
  };
 }
 if(albums[id])linkButton(id==='sea'?'查看分镜':'角色与场景',()=>showAlbum(id),'stack');
 if(gameSet.includes(id)&&queue!==gameSet)linkButton('浏览游戏动效',()=>playFilm('tunnel',gameSet),'stack');
 if(gameSet.includes(id))v.loop=id!=='game';
 if(id!=='reel')linkButton('播放 33 秒选集',()=>playFilm('reel'));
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
 if(films[id]&&id!=='pgc')linkButton('播放作品',()=>playFilm(id,library));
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
 clearMedia();document.body.classList.remove('lock');syncMusic();
 const lv=$('#labScreen video');if(lv)lv.play().catch(()=>{});
 lastTrigger?.focus({preventScroll:true});run();
};
$$('[data-film]').forEach(b=>b.onclick=()=>playFilm(b.dataset.film));
new IntersectionObserver(entries=>{inView=entries[0].isIntersecting;run()}).observe(line);
// Behind the scenes — Upgraded Editorial AI Lab
const pipelineData=[
 ['01','前沿模型实测','紧跟前沿模型，第一时间甄别真实边界','不轻信“一句话出片”营销噱头：针对 Astra 6.3 等最新模型快速上手实测，结合 15 年导演审美经三轮结构与镜头重构，将前沿能力落地为高艺术水准商用成片。','避免追新抽卡踩坑，用最快速度把新模型转化为团队产能','新模型能力评估 / 商用级城市艺术宣传片'],
 ['02','资产定妆库','正侧背三视图 · 场景编号 · 声纹参考','开拍前先搭建可复用资产库：批量输出角色正/侧/背三视图、室内外换装、按地点与时段编号的场景库（S01–S13）以及角色声纹参考音频，跨集直接调用。','彻底锁死角色五官、服装与光影，跨集连载不跑偏','10+ 角色三视图 / 12+ 编号场景库 / 声纹参考'],
 ['03','双轨分镜 SOP','导演读戏脚本 × 逐镜 AI 提示词表','一份《导演分镜脚本》管戏剧任务、表演调度、声音与 9:16 竖屏构图；一份《AI 分镜提示词表》逐镜精确映射图生/视频指令，打通传统影视与 AI 生产的翻译链路。','把导演脑海里的镜头语言转化为可批量执行的标准指令','111 镜导演脚本 / 54 任务标准化分镜 Excel'],
 ['04','多模型动态生成','按镜头难度调度模型 · 音画同步合成','根据镜头运动幅度与表演复杂度灵活搭配开源及商用模型，配合角色声纹配音、环境底噪与节奏音效合成，严控口型与微表情自然度。','告别单一模型死磕抽卡，兼顾画面质感与制作成本','全部分镜动态素材 / 分轨人声与环境音效'],
 ['05','AE 精修与质检','15 年后期功底兜底 · 逐帧质检交付','用 AE 与达芬奇做最终品控：消除文字变形与局部穿帮、统一全片调色与动态包装、逐帧质检并按横/竖屏多规格导出，达到正式商用发布标准。','把 AI 的 80 分半成品打磨成 100 分可交付商用成片','多规格发布成片 / 逐帧质检归档工程']
];
const pipeEl=$('#labPipeline');
function renderPipeline(idx=0){
 const [num,,title,sop,pain,out]=pipelineData[idx];
 pipeEl.innerHTML='<div class="pipe-steps" role="group" aria-label="AIGC 五步标准管线">'+pipelineData.map(([n,short],i)=>'<button type="button" class="pipe-step" aria-pressed="'+(i===idx)+'"><span>STEP '+n+'</span><b>'+short+'</b></button>').join('')+'</div><div class="pipe-body"><div class="pipe-sop"><strong>'+num+' · '+title+'</strong><p>'+sop+'</p></div><div class="pipe-meta"><div><small>解决痛点</small><span>'+pain+'</span></div><div><small>标准产出</small><span>'+out+'</span></div></div></div>';
 $$('.pipe-step',pipeEl).forEach((b,i)=>b.onclick=()=>renderPipeline(i));
}
renderPipeline(0);

const experiments=[
 ['sea','01 · 前沿模型实测','《珠海来信（破弧版）》· Astra 6.3 三轮精修',
  '当行业都在鼓吹新模型 Astra 6.3“一句话直接出宣传片”时，我第一时间深度实测：看穿单轮抽卡的局限，用折扇、信封与海浪弧线重构分镜节奏，历经三轮导演级打磨交付 30 秒高艺术水准城市宣传片。',
  '体现了在 AI 模型百花齐放时代持续追踪前沿动态、快速吃透新模型并落地商用交付的核心能力。',
  ['Astra 6.3 前沿实测','三轮导演级精修','30 秒商用艺术成片']],
 ['guitu','02 · 9:16 真人短剧','《归途》工业化筹备与双轨分镜',
  '规划 8 分钟竖屏真人写实短剧，拆解为 111 个镜头、54 个视频生成任务。建立“导演读戏脚本（景别/调度/声音/竖屏构图）× 逐镜 AI 提示词表”双轨 SOP，让单人也能按影视工业标准推进长片筹备。',
  '目前已完成 10 套真人三视图角色设定卡与 12 套写实场景定妆，左侧可切换浏览核心角色与 5 处电影级场景。',
  ['8 分钟 · 111 镜头','10 套真人三视图','12 套写实场景 · 双轨 SOP']],
 ['baby','03 · 3D 连载动画','《宝贝日常》系列化角色与场景资产库',
  '以真实生活为题材独立完结 4 集原创 3D AI 动画。沉淀“三回合平行重复”固定开场叙事公式，提前建立一家人正/侧/背三视图、室内外换装与声纹参考，确保跨集角色与音色高度统一。',
  '13+ 处居家、幼儿园、乐园与海边场景按地点与时段编号复用，最后在 AE 中统一精修细节交付。',
  ['4 集完整交付','三回合开场公式','角色 / 场景 / 声纹复用']],
 ['edit','04 · 后期 AI Agent','医学字幕校对 v3 与长视频智能拆条',
  '把 15 年一线后期最耗人力的审校与粗剪 SOP 编码为可跨机复用的 AI 工具：字幕校对 Agent 全离线防幻觉、保留专家原口语，经 300 条滑窗三轮质检，存疑项生成待确认 Excel 交人工裁决，生效词条自动回流唯一知识库越用越准。',
  '短视频拆条 Agent 联动 Python 分段脚本，输入长访谈 SRT 一键产出 9 大标准剪辑交付表（标题、节拍、无跳点整句删减、空镜卡点、分级花字、特效与 9:16 竖屏版式），大幅压缩审校与粗剪耗时。',
  ['离线三轮质检','Excel 知识库自进化','1 份 SRT → 9 大交付表']],
 ['game','05 · 一人全能开发','俄罗斯方块竞技训练游戏（iOS 真机）',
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
   ?'<button type="button" class="lab-poster" aria-label="播放'+v.caption+'"><img loading="lazy" src="'+url(v.cover)+'" alt="'+v.caption+'"><span class="stage-badge"><i></i>实战业务验证</span><span class="play-icon">'+icon('play')+'播放访谈成片</span></button>'
   :agentBoardHTML(v.type);
  screenArea.innerHTML=stageHTML+'<div class="frame-row pills">'+editViews.map((it,n)=>'<button type="button" aria-pressed="'+(index===n)+'">'+pad(n+1)+' · '+it.tab+'</button>').join('')+'</div><div class="stage-bar"><p class="stage-caption">'+v.caption+'</p></div>';
  if(v.type==='video')$('.lab-poster',screenArea).onclick=()=>playFilm(v.movie,inGroup('科普访谈'));
  $$('.frame-row button',screenArea).forEach((b,n)=>b.onclick=()=>labPreview(id,n));
  return;
 }
 if(id==='game'){
  const v=gameViews[index]||gameViews[0];
  const mediaHTML=reduced.matches
   ?'<img loading="lazy" src="'+url(v.poster)+'" alt="'+v.caption+'">'
   :'<video src="'+url(v.video,'mp4')+'" poster="'+url(v.poster)+'" autoplay muted loop playsinline webkit-playsinline preload="metadata"></video>';
  screenArea.innerHTML='<button type="button" class="lab-poster" aria-label="全屏播放'+v.caption+'">'+mediaHTML+'<span class="stage-badge"><i></i>'+v.badge+'</span><span class="stage-count">'+pad(index+1)+' / '+pad(gameViews.length)+'</span><span class="play-icon">'+icon('play')+'全屏观看</span></button><div class="frame-row pills">'+gameViews.map((it,n)=>'<button type="button" aria-pressed="'+(index===n)+'">'+it.tab+'</button>').join('')+'</div><div class="stage-bar"><p class="stage-caption">'+v.caption+'</p><div class="stage-arrows"><button type="button" class="prev" aria-label="上一个">'+icon('chev')+'</button><button type="button" class="next" aria-label="下一个">'+icon('chev')+'</button></div></div>';
  const vid=$('video',screenArea);if(vid)vid.play().catch(()=>{});
  $('.lab-poster',screenArea).onclick=()=>playFilm(v.movie,gameSet);
  $$('.frame-row button',screenArea).forEach((b,n)=>b.onclick=()=>labPreview(id,n));
  $('.stage-arrows .prev',screenArea).onclick=()=>labPreview(id,(index+gameViews.length-1)%gameViews.length);
  $('.stage-arrows .next',screenArea).onclick=()=>labPreview(id,(index+1)%gameViews.length);
  return;
 }
 const items=albums[id][1], [src,caption]=items[index]||items[0];
 const showArrows=items.length>1;
 screenArea.innerHTML='<button type="button" class="lab-poster" aria-label="放大查看'+caption+'"><img loading="lazy" src="'+url(src)+'" alt="'+caption+'"><span class="stage-count">'+pad(index+1)+' / '+pad(items.length)+'</span><span class="play-icon">'+icon('stack')+'点击放大浏览</span></button><div class="frame-row">'+items.map(([key,c],n)=>'<button type="button" aria-label="'+c+'" aria-pressed="'+(index===n)+'"><img loading="lazy" src="'+url(key)+'" alt=""></button>').join('')+'</div><div class="stage-bar"><p class="stage-caption">'+caption+'</p>'+(showArrows?'<div class="stage-arrows"><button type="button" class="prev" aria-label="上一张">'+icon('chev')+'</button><button type="button" class="next" aria-label="下一张">'+icon('chev')+'</button></div>':'')+'</div>';
 $('.lab-poster',screenArea).onclick=()=>showAlbum(id,index);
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
 if(id==='sea'){add('播放 30 秒成片',()=>playFilm('sea',library),'play',true);add('浏览十二帧与主视觉',()=>showAlbum('sea'),'stack')}
 if(id==='guitu')add('全屏浏览全部 8 张资产',()=>showAlbum('guitu'),'stack',true);
 if(id==='baby'){add('播放第 1 集成片',()=>playFilm('baby',library),'play',true);add('全屏浏览全部 8 张资产',()=>showAlbum('baby'),'stack')}
 if(id==='edit'){add('查看字幕校对流程',()=>labPreview('edit',0),'stack',true);add('查看 9 大拆条清单',()=>labPreview('edit',1),'stack');add('看落地访谈作品',()=>playFilm('yang',inGroup('科普访谈')),'play')}
 if(id==='game'){add('全屏看 53 秒真机回放',()=>playFilm('game',gameSet),'play',true);add('切看循环动效卡',()=>labPreview('game',1),'stack')}
});
openLab(0);
// Résumé
const cv={
 jobs:[
  ['2026.09 — 至今','AIGC 创作与独立开发','独立制作城市宣传片《珠海来信》和四集 3D 动画《宝贝日常》，筹备写实短剧《归途》。','开发医学访谈字幕校对和长视频拆条工具，也独立完成了竞技训练游戏与个人作品集网站。'],
  ['2025.07 — 2026.09','广东省呼吸与健康学会','负责《南山科普说》《疫去安来》《睿呼吸早行动》《岭航行动》等栏目的布景拍摄、剪辑、视觉包装和字幕校对。对接郑劲平、杨子峰、张文宏等专家，参与钟南山院士配套科普影片剪辑。','搭建 MG 动画工程模板和质检流程，独立制作慢阻肺、疫苗、流感与小儿哮喘系列科普内容，尝试用 AI 制作医学微电影。'],
  ['2017.07 — 2022.12','虎牙直播','编导并制作王者荣耀《王者秘笈》、和平精英《吃鸡切克闹》、云顶之弈《云顶之巅》等主播教学栏目，统筹主播访谈、游戏试玩与宣传片制作。','担任大型直播节目与自办赛事 PM，统筹 2021 LPL 夏季赛/季后赛虎牙观赛场、2020 MSC 季中杯、英雄联盟手游《战神杯》、云顶之弈《神棋之战》及设计师独家专访、天涯明月刀《剑荡八荒》、QQ 飞车平台挑战赛等十余档 PGC 节目与视觉包装，并承接 2021 国家网络安全宣传周政务联播；全流程把控布景拍摄、现场导播、字幕与推流执行。'],
  ['2016.03 — 2017.03','娱加娱乐传媒','担任千万粉丝主播骚男的专属后期，负责教学、对局集锦和娱乐三类栏目，从脚本策划到特效调色独立完成。视频平均播放量达 80 万。'],
  ['2014.02 — 2016.03','YY 欢聚时代','独立制作手游电竞综艺，撰写脚本、协调演员、组织拍摄和剪辑，同时制作 MG 动画、访谈和游戏资讯。'],
  ['2013.03 — 2014.02','星游 SCNTV 传媒','主导百期游戏资讯 MG 栏目《东周刊》，单期平均播放量超过 100 万。参与英雄联盟与 Dota 2 线下赛事策划。'],
  ['2011.04 — 2013.03','爱拍网络科技 · 实习','独立制作 DNF 格斗动画系列短片，多期作品进入平台播放榜前五。']
 ],
 skills:[
  ['','后期剪辑与 MG 动画','独立完成宣传片、访谈和科普动画的剪辑、动效、调色与多规格输出。通过分层工程模板、统一视觉规范和逐帧质检保持系列风格。'],
  ['','直播统筹与现场执行','熟悉演播厅和线下赛事流程，能操作导播台、字幕机、摄像机及音控灯光设备。负责排期、现场控场、供应商协调和推流。'],
  ['','AI 内容制作与后期工具','从脚本拆解、角色定妆、动态生成到配音与后期精修，按镜头选择模型，并把字幕审校、拆条等重复工作编写成可复用工具。'],
  ['','节目编导与项目管理','策划栏目选题、编写脚本、对接嘉宾和主播，协调拍摄与制作团队，跟踪预算、进度和成片质量。']
 ],
 education:[
  ['2009.09 — 2012.06','广州工商技术学院','多媒体专业 · 专科'],
  ['2006.09 — 2009.06','北京师范大学（珠海）附属高级中学','高中']
 ]
};
function renderCV(name){
 $$('.tabs button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.cv===name)));
 $('#cvPages').innerHTML=cv[name].map(([time,title,...paragraphs],i)=>{
  const open=i===0||name==='education';
  return '<div class="row"><button type="button" class="row-summary" aria-expanded="'+open+'" aria-controls="detail-'+i+'">'+(time?'<time>'+time+'</time>':'')+'<strong>'+title+'</strong>'+icon('plus')+'</button><div class="cv-detail" id="detail-'+i+'" '+(open?'':'hidden')+'>'+paragraphs.map(p=>'<p>'+p+'</p>').join('')+'</div></div>';
 }).join('');
 $$('.row-summary').forEach(b=>b.onclick=()=>{
  const expanded=b.getAttribute('aria-expanded')==='true';
  b.setAttribute('aria-expanded',String(!expanded));b.nextElementSibling.hidden=expanded;
 });
}
$$('.tabs button').forEach(b=>b.onclick=()=>renderCV(b.dataset.cv));
renderCV('jobs');
})();
