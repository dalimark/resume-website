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
 dance:['萌鸡 What a Day','AI 影像','00:33','音乐动画 · 创意二创','围绕音乐节拍编排群舞，用不同光线和场景衔接同一组角色的动作。','dance'],
 game:['俄罗斯方块竞技训练','独立开发','00:58','iOS 真机回放 · 独立开发','一人完成玩法策划、界面动效和回放系统，迭代超过 100 次。内含 12 种玩法、224 关课程，视频记录了 53.27 秒完成 40 行的过程。','tunnel','sprint'],
 girl:['小花的故事','AI 影像','00:27','医学科普 · 动画短片','从家人的视角讲小花的就医故事。统一人物与病房场景，完成分镜、动态生成和后期精修。','girl'],
 zhang:['睿呼吸早行动','科普访谈','01:02','张文宏访谈 · 剪辑与包装','围绕流感主题剪辑访谈，结合主持人提问、专家解读和时间线图形，梳理节目节奏。','zhang'],
 mom:['妈妈的守护','AI 影像','03:12','医学科普 · 微电影','从脚本拆解与角色定妆开始，生成分镜画面，再用 After Effects 修复画面中的文字和细节。','mom'],
 flu:['感冒流感分不清','MG 动画','03:09','系列科普 · 角色动效','通过家庭情景与角色对话引出主题，用分层工程和可复用转场统一系列动画的视觉风格。','flu'],
 yin:['疫去安来','科普访谈','02:37','印根权访谈 · 节目制作','将生活场景、演播室对谈与图形讲解串联起来，完成剪辑、字幕校对、调色和包装。','yin'],
 lung:['慢阻肺早筛新武器','MG 动画','03:04','产品演示 · 动态图形','为便携式肺功能仪设计演示画面，结合人物动效、数据图表和实拍素材完成信息编排。','lung'],
 pgc:['电竞赛事与节目','直播统筹','图集','虎牙直播、YY 欢聚时代、星游传媒','参与策划、制作和统筹的 15 档电竞节目与赛事视觉。','pgc_collage'],
 tunnel:['40L 竞速 · 动效卡','独立开发','00:04','游戏视觉 · 循环动效','用 AE 制作速度感与纵深感，配合竞速玩法的模式入口。','tunnel'],
 tsd:['TSD 专项训练 · 动效卡','独立开发','00:04','游戏视觉 · 循环动效','将发光材质、方块运动与背景光轨组合成训练模式的循环动画。','tsd']
};
const library = Object.keys(films).filter(k=>!['reel','tunnel','tsd'].includes(k));
const gameSet=['game','tunnel','tsd'];
const albums = {
 sea:['珠海来信 · 分镜',[['zhuhai_yunu','渔女捧起晨光'],['zhuhai_12frames','全片十二帧分镜总览']]],
 baby:['宝贝日常 · 角色与场景',[['baby_scene','室内乐园全景'],['baby_sensen','森森的角色三视图'],['baby_cat','小猫豆丁'],['baby_char','妈妈的服装与造型'],['baby_dad','爸爸的角色三视图'],['baby_dining','清晨的家庭餐厅'],['baby_room','夜灯下的儿童房'],['baby_beach','第四集的海边外景']]],
 guitu:['归途 · 短剧筹备',[['guitu_scene','剪辑工位与调色台'],['guitu_char','阿远的面部与全身设定'],['guitu_chen','陈主任的职场造型'],['guitu_lin','林慧的角色三视图'],['guitu_s01','开场的谈话室'],['guitu_s04','主任办公室'],['guitu_s12','访谈演播棚'],['guitu_s10','日光下的街道']]],
 pgc:['电竞赛事与节目',[['pgc_collage','15 档电竞节目与赛事视觉']]]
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
const frames=[['guitu','guitu_s12'],['sea','sails'],['baby','baby'],['guitu','guitu_scene'],['dance','dance'],['vaccine','vaccine'],['game','tsd'],['girl','night'],['yang','yang'],['mom','mom'],['sea','zhuhai_yunu'],['girl','girl'],['dance','magic'],['zhang','zhang']];
const frameHTML=frames.map(([id,cover],i)=>{
 const title=id==='guitu'?'归途 · 场景设定':films[id][0];
 return '<button class="frame" type="button" data-slot="'+i+'" tabindex="-1" aria-label="'+title+'"><img fetchpriority="'+(i<7?'auto':'low')+'" draggable="false" src="'+url(cover)+'" alt=""><span class="frame-label">'+icon(id==='guitu'?'stack':'play')+title+'</span></button>';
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
 if(id==='guitu')showAlbum(id,albums[id][1].findIndex(a=>a[0]===cover));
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
  lastTrigger=document.activeElement;viewer.showModal();
  document.body.classList.add('lock');syncMusic();
 }
 viewer.scrollTop=0;
}
function linkButton(name,fn,ico='play'){
 const b=document.createElement('button');b.type='button';b.innerHTML=icon(ico)+name;b.onclick=fn;related.append(b);return b;
}
function playFilm(id,queue){
 album='';playlist=queue?.includes(id)?queue:[id];position=playlist.indexOf(id);
 const [title,,,sub,text,cover,media]=films[id];
 openViewer(title,sub,text);
 if(id==='pgc'){showPicture('pgc_collage',title);return}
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
 openViewer(title,caption,'');showPicture(img,caption);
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
 lastTrigger?.focus({preventScroll:true});run();
};
$$('[data-film]').forEach(b=>b.onclick=()=>playFilm(b.dataset.film));
new IntersectionObserver(entries=>{inView=entries[0].isIntersecting;run()}).observe(line);
// Behind the scenes
const experiments=[
 ['guitu','《归途》短剧筹备','8 分钟的竖屏短剧，我拆成了 111 个镜头。导演脚本记录景别、表演与声音，另一份表把每个镜头对应到生成指令。','目前完成 10 套角色卡和 12 套场景定妆。图集收录了阿远、陈主任、林慧和五处拍摄场景的设定。'],
 ['baby','《宝贝日常》角色设计','四集故事里，森森要从卧室走到幼儿园，再到海边。我先为一家人制作正、侧、背三视图，固定服装、身形和声音参考。','场景按地点与时间编号，每集直接调用，最后在 AE 中修复局部细节。'],
 ['sea','《珠海来信》分镜设计','我把珠海的地标放进一封信里，用扇面、信封与海浪的弧线连接镜头。','经过三轮 Astra 6.3 生成与后期调整，最终把渔女、灯塔和城市天际线剪进 30 秒。'],
 ['edit','医学字幕校对与智能拆条','字幕校对工具离线分段处理，依次核对专业术语、字幕格式和语气词。存疑处单列给人工确认，保留专家的口语表达。','拆条工具从 SRT 字幕生成 9 份剪辑清单，涵盖标题、节拍、整句删减、空镜、花字、特效和竖屏版式。'],
 ['game','独立开发与游戏动效','从训练玩法到界面动效，我和 AI 一起开发了跨平台俄罗斯方块训练游戏，设计了 12 种玩法、224 关交互课程和内录回放功能。','用 AE 和 PS 精修了 10 多套模式动效卡。这里可以查看两套循环动效，以及 40 行竞速的 iOS 真机回放。']
];
const extras={
 edit:[['yang','字幕校对的应用场景 · 南山科普说','yang'],['zhang','访谈拆条的应用场景 · 睿呼吸早行动','zhang'],['yin','医学访谈节目 · 疫去安来','yin']],
 game:[['tunnel','40L 竞速 · 循环动效','tunnel'],['tsd','TSD 专项 · 循环动效','tsd'],['sprint','53.27 秒竞速 · 真机回放','game']]
};
const screenArea=$('#labScreen'), expArea=$('#experiments');
function labPreview(id,index=0){
 const items=extras[id]||albums[id][1], [src,caption,movie]=items[index];
 const pos=screenArea.dataset.project===id?($('.frame-row',screenArea)?.scrollLeft||0):0;
 screenArea.dataset.project=id;
 screenArea.innerHTML='<button type="button" class="lab-poster" aria-label="'+(movie?'播放':'放大')+caption+'"><img loading="lazy" src="'+url(src)+'" alt="'+caption+'"><span class="play-icon">'+icon(movie?'play':'stack')+'</span></button><div class="frame-row">'+items.map(([key,c],n)=>'<button type="button" aria-label="'+c+'" aria-pressed="'+(index===n)+'"><img loading="lazy" src="'+url(key)+'" alt=""></button>').join('')+'</div><p class="stage-caption">'+caption+'</p>';
 $('.lab-poster').onclick=()=>movie?playFilm(movie,id==='game'?gameSet:extras.edit.map(p=>p[2])):showAlbum(id,index);
 const bar=$('.frame-row',screenArea);bar.scrollLeft=pos;
 $$('.frame-row button',screenArea).forEach((b,n)=>b.onclick=()=>{
  const focus=b.matches(':focus-visible');labPreview(id,n);
  const bar=$('.frame-row',screenArea),next=bar.children[n];
  if(focus)next.focus({preventScroll:true});
  if(bar.scrollWidth>bar.clientWidth)bar.scrollLeft=next.offsetLeft-bar.offsetLeft-bar.clientWidth/2+next.clientWidth/2;
 });
}
expArea.innerHTML=experiments.map(([id,title,p1,p2],i)=>'<div class="lab-row"><button type="button" aria-controls="lab-'+id+'" aria-expanded="false">'+title+icon('plus')+'</button><div class="details" id="lab-'+id+'" hidden><p>'+p1+'</p><p>'+p2+'</p><div class="controls"></div></div></div>').join('');
let showing='guitu';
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
 moveStage();labPreview(id);
}
$$('.lab-row').forEach((row,i)=>{
 const [id]=experiments[i], trigger=$('button',row), controls=$('.controls',row);
 trigger.onclick=()=>{
  if(trigger.getAttribute('aria-expanded')==='true'){
   trigger.setAttribute('aria-expanded','false');$('.details',row).hidden=true;
   if(!stacked.matches)labPreview(id);
  }else{
   openLab(i);
   if(stacked.matches&&trigger.getBoundingClientRect().top<header.offsetHeight)row.scrollIntoView({block:'start'});
  }
 };
 function add(text,func,symbol){
  const b=document.createElement('button');b.type='button';b.innerHTML=icon(symbol)+text;b.onclick=func;controls.append(b);
 }
 if(albums[id])add('浏览图集',()=>showAlbum(id),'stack');
 if(id==='baby'||id==='sea')add(id==='baby'?'播放第一集':'播放成片',()=>playFilm(id,library),'play');
 if(id==='game')add('查看真机回放',()=>playFilm('game',gameSet),'play');
 if(id==='edit')add('查看访谈作品',()=>playFilm('yang',inGroup('科普访谈')),'play');
});
openLab(0);
// Résumé
const cv={
 jobs:[
  ['2026.09 — 至今','AIGC 创作与独立开发','独立制作城市宣传片《珠海来信》和四集 3D 动画《宝贝日常》，筹备写实短剧《归途》。','开发医学访谈字幕校对和长视频拆条工具，也独立完成了竞技训练游戏与个人作品集网站。'],
  ['2025.07 — 2026.09','广东省呼吸与健康学会','负责《南山科普说》《疫去安来》《睿呼吸早行动》《岭航行动》等栏目的布景拍摄、剪辑、视觉包装和字幕校对。对接郑劲平、杨子峰、张文宏等专家，参与钟南山院士配套科普影片剪辑。','搭建 MG 动画工程模板和质检流程，独立制作慢阻肺、疫苗、流感与小儿哮喘系列科普内容，尝试用 AI 制作医学微电影。'],
  ['2017.07 — 2022.12','虎牙直播','编导并制作《王者秘笈》《吃鸡切克闹》《云顶之巅》等主播教学栏目，负责访谈、游戏试玩和宣传片制作。','担任直播节目与大型赛事项目经理，从布景拍摄、现场导播到字幕和推流，协调内外团队完成开播。'],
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
