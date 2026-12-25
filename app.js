'use strict';
const $=s=>document.querySelector(s),$$=s=>Array.from(document.querySelectorAll(s)), motion=matchMedia('(prefers-reduced-motion: reduce)'),fine=matchMedia('(hover:hover) and (pointer:fine)'),player=$('#player'),movie=$('#movie'),id=s=>movies.find(v=>v.id===s),fmt=n=>Math.floor(n/60)+':'+String(Math.floor(n%60)).padStart(2,'0');
let en=false,tag=0,shown=[],playlist=[],now,focusBack,hoverVideo,delay;
try{en=localStorage.wlqLang==='en'}catch{}
const t=(z,e)=>en?e:z;
const reel=['film-coast','film-circus','ad-13','thames-house'].map(id),fe=[...reel,id('ad-34')],cats=['全部','个人短片','品牌定制','TikTok 产品广告','旅行网站定制','其他广告'],ec=['All','Short films','Client work','TikTok ads','Travel campaigns','Other ads'];
const name=v=>t(v.title,v.eng),category=v=>t(cats[v.group],ec[v.group]);
const versions=['ad-13','ad-14','ad-17','ad-18','ad-19'];
const kind=v=>versions.includes(v.id)?t('OPPO 定制广告','OPPO campaign'):v.id==='ad-34'?t('影院活动宣传片','Cinema promo'):v.id==='thames-house'?t('海外客户定制样片','Client pitch film'):v.group===3?t('海外 TikTok 广告','TikTok ad'):v.group===4?t('旅行网站定制广告','Travel campaign'):v.group===5?t('商业广告','Commercial'):category(v);
const role=v=>v.group===1?t('编剧 / 导演 / AI 制作 / 剪辑','Writing / Direction / AI production / Edit'):v.group===3?t('脚本 / 分镜 / AI 制作 / 剪辑','Script / Storyboards / AI production / Edit'):v.group===5||versions.slice(2).includes(v.id)?t('AI 画面制作','AI production'):t('创意 / 分镜 / AI 制作 / 剪辑','Concept / Storyboards / AI production / Edit');
const img=v=>v.id==='ad-13'?'frames/ad13-8.7.jpg':v.id==='film-coast'?'frames/coast-open.jpg':v.id==='ad-14'?'frames/ad14-9.6.jpg':v.id==='film-circus'?'frames/film-circus_74.jpg':v.poster;
function tile(v,f=false){
return '<button class="tile '+(v.width>v.height?'wide':'')+'" data-play="'+v.id+'"><div class="still" style="aspect-ratio:'+v.width+'/'+v.height+'"><img loading="lazy" src="'+img(v)+'" alt=""></div><div class="desc"><b>'+name(v)+'</b><time>'+fmt(v.duration)+'</time></div>'+(f?'<small>'+kind(v)+'</small>':'')+'</button>'}
function archive(){
const before=new Map($$('.unit').map(b=>[b.dataset.k,b.getBoundingClientRect()]));

$('#archive').classList.toggle('compact',compact);$('#view').textContent=compact?t('▦　画廊','▦　Grid'):t('☷　列表','☷　List');stopHover();const q=$('#search').value.trim().toLowerCase();
shown=[...fe,...movies.filter(v=>!fe.includes(v))].filter(v=>(!onlySaved||saved.has(v.id))&&(!tag||v.group===tag)&&[v.title,v.id,v.eng,category(v),kind(v),cats[v.group],ec[v.group]].join(' ').toLowerCase().includes(q));
$('#tags').innerHTML=(en?ec:cats).map((c,i)=>'<button data-tag="'+i+'" class="'+(tag===i?'active':'')+'">'+c+'</button>').join('');
$('#tags').insertAdjacentHTML('beforeend','<button id="collection" class="'+(onlySaved?'active':'')+'"></button>');$('#collection').onclick=()=>{onlySaved=!onlySaved;archive()};$('#archive').innerHTML=shown.map(v=>'<div data-k="'+v.id+'" class="unit '+(v.width>v.height?'wide':'')+'">'+tile(v,true)+ribbon(v.id)+'</div>').join('')||'<button id="reset">'+t('无匹配作品，重置筛选','No matches. Clear filters')+'</button>';redrawPins();
if(!motion.matches&&before.size)$$('.unit').forEach(b=>{let r=b.getBoundingClientRect(),old=before.get(b.dataset.k);if(r.top>innerHeight||r.bottom<0)return;b.animate([old?{transform:'translate('+(old.x-r.x)+'px,'+(old.y-r.y)+'px)',opacity:.35}:{opacity:0,transform:'translateY(20px)'},{opacity:1,transform:'none'}],{duration:360,easing:'ease-out'})});
surprise.disabled=!shown.length;$('#count').textContent=shown.length+' / '+movies.length}
let pageNo=0,compact=false;
const book=['c1ba','75','78','79','e148','80','81','58a5','77','76','2b08','276c','3b1a','359e','801b','0db4'];
function turnPage(step=0){
pageNo=(pageNo+step+book.length)%book.length;
const paper=$('#paper'),key=i=>book[(pageNo+i)%book.length];
paper.innerHTML=[2,1,0].map(i=>'<img draggable="false" src="ink/'+key(i)+'.jpg" alt="">').join('');
portrait();$('#folio').textContent=t(['c1ba','58a5'].includes(key(0))?'照片':'手绘',['c1ba','58a5'].includes(key(0))?'Photo':'Drawing')+'　'+String(pageNo+1).padStart(2,'0')+' / '+book.length;
}
function profile(){
$('#bio').innerHTML='<div class="album"><button id="paper" aria-label="'+t('点击翻页','Turn page')+'"></button><div class="leaf"><button id="backward" aria-label="Previous">←</button><span aria-live="polite" id="folio"></span><button id="forward" aria-label="Next">→</button></div><button id="spread">'+t('摊开手绘','See drawings')+' ✳</button></div><div class="resume"><h3>'+t('王恋淇','Wang Lianqi')+'</h3><p>'+t('吉林艺术学院　戏剧影视导演专业大三','Jilin University of Arts · Third-year directing student')+'</p><div class="worklinks">'+[
['film-coast','AI 影像导演','AI film direction','独立短片','Short films','独立编导<b>《海岸》《马戏团》</b>两部 AI 短片。从剧本、分镜到多模型生成与剪辑，逐镜把控人物表演、构图与光影。','Wrote and directed <b>The Coast and The Circus</b>. I handled storyboards, AI generation and editing, directing performances and lighting across shots.'],
['ad-13','商业广告','Commercials','智象未来 · 海外项目','HiDream.ai · Global campaigns','参与 OPPO、固特异等 <b>10 余个品牌</b>的广告制作。独立对接客户，负责创意提案、制作与交付。海外 TikTok 产品广告<b>单日独立交付 6 条以上</b>。','Produced ads for <b>10+ brands</b> including OPPO and Goodyear. Managed briefs through delivery and independently completed <b>6+ TikTok product ads per day</b>.'],
['','漫剧与长剧','Screenwriting','IP 改编 · 剧本创作','IP adaptation · Drama','参与爱奇艺漫剧《踏星》改编，完成<b>10 余集分场剧本</b>。为历史人物传记剧《谢台臣》创作<b>400 余分钟</b>的剧本。','Adapted <b>10+ episodes</b> of Star Odyssey for iQIYI and wrote <b>400+ minutes</b> of the biographical drama Xie Taichen.']
].map(([k,a,b,c,d,e,f])=>'<article><b>'+t(a,b)+'</b><span>'+t(c,d)+'</span><small>'+t(e,f)+'</small>'+(k?'<div>'+ (k==='film-coast'?['film-coast','film-circus']:['ad-13','ad-04','thames-house']).map(s=>'<button data-play="'+s+'">'+({'ad-13':'OPPO','ad-04':'TikTok','thames-house':'Thames House'}[s]||name(id(s)))+' ↗</button>').join('')+'</div>':'')+'</article>').join('')+'</div></div>';
$('#spread').insertAdjacentHTML('afterbegin',icon);$('#spread').onclick=()=>{
let deck=$('.album'),open=deck.classList.toggle('spread');$('#spread').innerHTML=icon+(open?t('收起 ×','Close ×'):t('摊开手绘','See drawings'));
if(!open){$('.fan').remove();return}
let fan=document.createElement('div');fan.className='fan';deck.prepend(fan);
book.forEach((k,i)=>{if(['c1ba','58a5'].includes(k))return;let card=document.createElement('button');card.innerHTML='<img alt="'+t('手绘 ','Drawing ')+i+'" src="ink/'+k+'.jpg">';card.style.setProperty('--i',i);card.onclick=()=>{pageNo=i;turnPage();$('#spread').click();$('#paper').focus({preventScroll:true})};fan.append(card)})};
albumFX();turnPage();$('#backward').onclick=()=>turnPage(-1);$('#forward').onclick=()=>turnPage(1);
let x;$('#paper').onpointerdown=e=>{dragged=false;x=e.clientX;e.currentTarget.setPointerCapture(e.pointerId)};
let dragged=false;
$('#paper').onpointerup=e=>{dragged=Math.abs(e.clientX-x)>35;if(dragged)turnPage(e.clientX>x?-1:1)};
$('#paper').onclick=e=>{if(!dragged||!e.detail)turnPage(1);dragged=false};
}
function localize(){
document.documentElement.lang=en?'en':'zh-CN';$('#language').textContent=en?'中文':'EN';$$('[data-z]').forEach(x=>x.textContent=t(x.dataset.z,x.dataset.e));
$('#nav').setAttribute('aria-label',t('主导航','Main navigation'));$('#nav').innerHTML=['selected','index','about'].map((x,i)=>'<a href="#'+x+'">'+t(['精选放映','全部作品','关于我'][i],['Work','Index','About'][i])+'</a>').join('');

profile();
$('#search').placeholder=t('搜索作品','Search films');archive()}
let mode='home',hi=0,locked=0;
function palette(pair){document.body.style.setProperty('--paper',pair[0]);document.body.style.setProperty('--type',pair[1]);$('meta[name=theme-color]').content=pair[0]}
const hero=$('.hero');
$('.signals').innerHTML=[1,2,3].map(i=>'<button class="star"><svg viewBox="0 0 100 100"><path d="M50 2Q56 44 98 50Q56 56 50 98Q44 56 2 50Q44 44 50 2Z" fill="currentColor" stroke="#14104b" stroke-width="2"/><g fill="#151049"><ellipse cx="46" cy="48" rx="2" ry="6"/><ellipse cx="54" cy="48" rx="2" ry="6"/></g></svg></button>').join('');
const stars=$$('.star'),pathBox=$('.orbit'),icon=stars[0].innerHTML;
pathBox.innerHTML='<svg width="100%" height="100%"><path fill="none" stroke="white" stroke-width="2"/><path fill="none" stroke="#18134b" stroke-width="3" stroke-linecap="round" stroke-dasharray="1 14"/></svg>';
const paths=$$('.orbit path'),trail=paths[0];
let track=[],points=[],drag=null,changed=false,anim=0;
function place(s){
const p=track[Math.round(s.u*500)];if(!p)return;
s.el.style.left=p.x+'px';s.el.style.top=p.y+'px';
s.el.style.setProperty('--mass',s.n);s.el.dataset.mass=s.n;s.el.hidden=!s.n;
}
function fit(){
if(!hero.clientWidth)return;
let w=hero.clientWidth,h=hero.clientHeight-$('.rail').offsetHeight,portrait=h>w;
let coords=portrait?[[14,67],[4,44],[90,63],[88,42],[87,24],[88,17],[86,7]]:[[42,81],[58,91],[98,58],[91,28],[84,-1],[60,2],[49,12]];
let d=coords.map(([x,y],i)=>(i===0?'M':i===1||i===4?'C':' ')+x*w/100+' '+y*h/100).join(' ');
paths.forEach(p=>p.setAttribute('d',d));let len=trail.getTotalLength();
track=Array.from({length:501},(_,i)=>trail.getPointAtLength(i*len/500));
points.forEach(place)
}
function score(){
const n=Math.max(...points.map(s=>s.n),1);hero.dataset.level=n===1?0:n;
$('#score').textContent=n===3?t('灵感满格！点星星拆开','All three! Tap to split'):n===2?t('再合一颗，或点开双星','Merge one more or tap to split'):t('点击或拖动，让星星相遇','Tap or drag to merge');
$('#again').hidden=!changed;
$('.go b').textContent=n===3?t('看《海岸》','Watch The Coast'):t('直接看作品','View films');
points.forEach((s,i)=>s.el.setAttribute('aria-label',s.n>1?t('拆开星星','Split stars'):t('合并星星 ','Merge star ')+(i+1)))
}
function pop(s){
if(motion.matches)return;
for(let i=0;i<14;i++){let b=document.createElement('i'),a=i*2*Math.PI/14;
b.className='spark';b.style.left=s.el.style.left;b.style.top=s.el.style.top;b.style.background=['#ff4597','#fff','#f6ff45','#14104b'][i%4];hero.append(b);
let r=s.el.offsetWidth*(.68+Math.random()*.55);b.animate([{transform:'scale(0)'},{transform:'translate('+Math.cos(a)*r+'px,'+Math.sin(a)*r+'px) rotate(170deg)',opacity:1,offset:.7},{transform:'translate('+Math.cos(a)*r*1.2+'px,'+Math.sin(a)*r*1.2+'px) scale(0)',opacity:0}],{duration:580,easing:'ease-out'}).onfinish=()=>b.remove()}
}
function reset(){
cancelAnimationFrame(anim);anim=0;drag=null;changed=false;
points=stars.map((el,i)=>({el,u:[.97,.54,.02][i],n:1}));fit();score()
}
function slide(list,finish){
let then=performance.now();const from=list.map(([s])=>s.u);
function tick(now){let t=motion.matches?1:Math.min(1,(now-then)/440),k=(1-Math.cos(Math.PI*t))/2;
list.forEach(([s,u],i)=>{s.u=from[i]+(u-from[i])*k;place(s)});
if(t<1)anim=requestAnimationFrame(tick);else{anim=0;finish()}}
tick(then)
}
function join(s,v){
changed=true;slide([[s,v.u]],()=>{v.n+=s.n;s.n=0;place(s);place(v);pop(v);score();v.el.focus({preventScroll:true})})
}
function tap(s){
if(s.n===1){const v=points.filter(x=>x!==s&&x.n).sort((a,b)=>Math.abs(a.u-s.u)-Math.abs(b.u-s.u))[0];if(v)join(s,v);return}
pop(s);let split=points.filter(x=>!x.n).concat(s);split.forEach(x=>{x.n=1;x.u=s.u;place(x)});
let other=points.find(x=>!split.includes(x));let targets=!other?[.02,.54,.97]:other.u>.68?[.02,.39]:other.u<.32?[.61,.98]:[.02,.98];
slide(split.map((x,i)=>[x,targets[i]]),score)
}
stars.forEach((el,i)=>{
el.onpointerdown=e=>{if(anim||drag||e.button!==0)return;el.setPointerCapture(e.pointerId);drag={id:e.pointerId,x:e.clientX,y:e.clientY,s:points[i]};el.classList.add('held')};
el.onpointermove=e=>{if(drag?.id!==e.pointerId)return;
if(!drag.moved&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<6)return;drag.moved=changed=true;
let rect=hero.getBoundingClientRect(),best=Infinity;track.forEach((p,k)=>{let dist=Math.hypot(p.x+rect.left-e.clientX,p.y+rect.top-e.clientY);if(dist<best){best=dist;drag.s.u=k/500}});place(drag.s);
let v=points.find(x=>x.n&&x!==drag.s&&Math.abs(x.u-drag.s.u)<.09);points.forEach(x=>x.el.classList.toggle('magnet',v===x));drag.target=v};
el.onpointerup=e=>{if(drag?.id!==e.pointerId)return;let {s,moved,target}=drag;drag=null;stars.forEach(x=>x.classList.remove('held','magnet'));if(!moved)tap(s);else if(target)join(s,target);else score()};
el.onpointercancel=reset;el.onclick=e=>{if(e.detail===0&&!anim&&!drag)tap(points[i])}
});
// Reserve the actual rotated title block before sizing the portrait.
function fitCover(){
 if(!hero.clientWidth)return;
 const actor=$('.actor'),sun=$('.sun');
 if(!matchMedia('(max-width:800px) and (orientation:portrait)').matches){
  actor.style.removeProperty('max-height');sun.style.removeProperty('top');return;
 }
 const box=hero.getBoundingClientRect();
 const top=Math.ceil($('.letter strong').getBoundingClientRect().bottom-box.top)+10;
 actor.style.maxHeight=Math.max(0,box.height*.98-top)+'px';
 sun.style.top=Math.max(box.height*.71,top+sun.offsetWidth/2-6)+'px';
}
const coverObserver=new ResizeObserver(fitCover);
[hero,$('.letter'),$('.letter strong')].forEach(el=>coverObserver.observe(el));
window.addEventListener('resize',fitCover);
$('#again').onclick=reset;new ResizeObserver(fit).observe(hero);reset();
const surprise=document.createElement('button');surprise.id='surprise';surprise.innerHTML=icon+'<span data-z="随机放映" data-e="Shuffle"></span>';$('#view').before(surprise);
let lastPick;
surprise.onclick=()=>{let list=shown.filter(v=>v!==lastPick);if(!list.length)list=shown;if(!list.length)return;lastPick=list[Math.floor(Math.random()*list.length)];surprise.classList.add('spin');setTimeout(()=>{surprise.classList.remove('spin');if(mode==='index'&&!player.open){$('#archive [data-play="'+lastPick.id+'"]')?.click();focusBack=surprise}},motion.matches?0:380)};
hero.onpointermove=e=>{if(!fine.matches||motion.matches)return;hero.style.setProperty('--x',(e.clientX/innerWidth-.5)*24+'px');hero.style.setProperty('--y',(e.clientY/innerHeight-.5)*16+'px')};
let landscape=false;
function feature(n){hi=(n+4)%4;const v=hi===2&&landscape?id('ad-14'):reel[hi];palette([['#a4f2db','#032e44'],['#ff91ae','#440c26'],['#bbbaff','#20123e'],['#ffbc59','#321658']][hi]);
$('#features').innerHTML='<div class="slidehead">'+reel.map((item,i)=>'<button data-pick="'+i+'" aria-pressed="'+(hi===i)+'">'+(i===2?'OPPO':i===3?'Thames House':name(item))+'</button>').join('')+'</div><div class="cinema"><button class="turn left" aria-label="Previous">←</button><button class="screening '+(v.width<v.height?'vertical':'')+'" data-play="'+v.id+'" aria-label="'+t('播放','Play')+'"><img alt="" src="'+img(v)+'"></button><button class="turn right" aria-label="Next">→</button></div><div class="legend"><span>0'+(hi+1)+' / 04　'+fmt(v.duration)+'</span><button data-play="'+v.id+'">'+t('观看全片','Watch film')+' ↗</button><span>'+kind(v)+' · '+role(v)+'</span></div>';
if(hi===2){
const swap=document.createElement('button');swap.className='swap';swap.textContent=landscape?t('↻ 切换竖屏','↻ Portrait'):t('↻ 切换横屏','↻ Landscape');
swap.onclick=()=>{landscape=!landscape;feature(2);$('.swap').focus({preventScroll:true})};$('.slidehead').append(swap)}
cinemaFX();$('.turn.left').onclick=()=>feature(hi-1);$('.turn.right').onclick=()=>feature(hi+1)}
function sync(){
$('#pause').textContent=movie.paused?t('播放','Play'):t('暂停','Pause');
$('#sound').textContent=movie.muted?t('开声','Unmute'):t('静音','Mute');
$('#seek').value=movie.duration?1000*movie.currentTime/movie.duration:0}
movie.onplay=movie.onpause=movie.ontimeupdate=movie.onvolumechange=sync;
$('#seek').oninput=e=>{if(movie.duration)movie.currentTime=movie.duration*e.target.value/1000};
$('#pause').onclick=movie.onclick=()=>{if(!$('#details').hidden)$('#info').click();else if(movie.paused)movie.play().catch(sync);else movie.pause()};
$('#sound').onclick=()=>movie.muted=!movie.muted;
$('#full').onclick=()=>{if(document.fullscreenElement)document.exitFullscreen();else if($('.screen').requestFullscreen)$('.screen').requestFullscreen().catch(()=>movie.webkitEnterFullscreen?.());else movie.webkitEnterFullscreen?.()};
function route(keep=false){let key=location.hash.slice(1)||'home';key=({film:'selected',collection:'index',writing:'selected',stories:'selected',lab:'selected'})[key]||key;
mode=['selected','index','about'].includes(key)?key:'home';stopHover();document.body.dataset.page=mode;for(const sec of $$('main section'))sec.classList.toggle('live',(sec.id||'home')===mode);for(const a of $$('nav a')){const current=a.hash==='#'+mode;a.classList.toggle('on',current);if(current)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')}
if(mode==='home'){hi=0;palette(['#98b4ff','#17124d']);score()}else if(mode==='selected')feature(hi);else palette(({index:['#beb3ff','#17141d'],about:['#edff32','#18131a']})[mode]);
if(!keep)scrollTo({top:0,behavior:'instant'});locked=Date.now()+780;
if(id(key)&&!player.open){playlist=movies;player.showModal();display(id(key))}}
window.addEventListener('hashchange',()=>route());
window.addEventListener('wheel',e=>{if(player.open||Date.now()<locked||Math.abs(e.deltaY)<15||e.ctrlKey)return;
if(mode==='selected'){verticalStep(Math.sign(e.deltaY));locked=Date.now()+820}
else if(mode==='home'&&e.deltaY>0){location.hash='selected'}},{passive:true});
function verticalStep(delta){
 if(hi+delta>=reel.length)location.hash='index';
 else if(hi+delta<0)location.hash='home';
 else feature(hi+delta);
}
let startXY;
$('main').addEventListener('touchcancel',()=>{startXY=null},{passive:true});
$('main').addEventListener('touchstart',e=>{if(e.touches.length!==1||e.target.closest('.star')){startXY=null;return}let a=e.touches[0];startXY=[a.clientX,a.clientY]},{passive:true});
$('main').addEventListener('touchend',e=>{if(!startXY||player.open)return;const x=e.changedTouches[0].clientX-startXY[0],y=e.changedTouches[0].clientY-startXY[1];if(Math.abs(x)>55&&Math.abs(x)>Math.abs(y)){if(mode==='selected')feature(hi+(x<0?1:-1));else if(mode==='home')location.hash='selected'}else if(Math.abs(y)>75&&mode==='selected')verticalStep(y<0?1:-1);else if(y< -75&&mode==='home')location.hash='selected';startXY=null},{passive:true});
document.addEventListener('keydown',e=>{if(player.open||e.target.tagName==='INPUT')return;if(['ArrowRight','ArrowLeft'].includes(e.key)){if(mode==='selected')feature(hi+(e.key==='ArrowRight'?1:-1));if(mode==='about')turnPage(e.key==='ArrowRight'?1:-1);if(mode==='home')location.hash='selected'}if(e.key==='Escape')location.hash='home'});
function stopHover(){clearTimeout(delay);if(hoverVideo){hoverVideo.pause();hoverVideo.removeAttribute('src');hoverVideo.load();hoverVideo.remove();hoverVideo=null;}}
document.addEventListener('pointerover',e=>{const a=e.target.closest('.tile');if(!a||a.contains(e.relatedTarget)||!fine.matches||motion.matches||player.open)return;stopHover();delay=setTimeout(()=>{const h=hoverVideo=document.createElement('video');h.muted=h.loop=h.playsInline=true;const v=id(a.dataset.play);h.poster=img(v);h.src=v.src;a.querySelector('.still').append(h);h.onloadedmetadata=()=>{h.currentTime=h.duration*(parseFloat(a.querySelector('.still').style.getPropertyValue('--through'))/100||.08)}},240)});
document.addEventListener('pointerout',e=>{const a=e.target.closest('.tile');if(a&&!a.contains(e.relatedTarget)){a.querySelector('time').textContent=fmt(id(a.dataset.play).duration);stopHover()}});
const explain=v=>{
let msg={
'thames-house':t('通过 Upwork 对接伦敦客户，为 Thames House 的商务地址服务制作 33 秒全 AI 竖屏样片。用居家办公与商务前台的反差，说明个人创业者为什么需要独立的公司地址。','A 33-second AI pitch film for a London client on Upwork. Cutting from a home office to a reception desk shows why a founder might want a separate business address.'),
'ad-34':t('为华夏电影中心的乒乓球观赛活动制作 AI 宣传片，用于影院赛事宣发。','An AI promo commissioned by Huaxia Film Center for its table tennis screening.')
}[v.id];
if(versions.includes(v.id))msg=t('在智象未来直接对接 OPPO Reno16 系列广告需求，把机身的星环设计做成从教室进入星空的转场。交付横、竖屏广告各一版，另制作两版品牌片尾和机身特写。','At HiDream.ai, I worked directly with the client on the Reno16 campaign. The phone’s ring design became a transition from a classroom into space. Deliverables included two aspect ratios, two end frames and a product shot.');
if(v.group===4)msg=t('一对一对接旅行预订网站客户，根据推广需求设计'+({'ad-06':'好友邀约的剧情，引出韩国旅行路线。','ad-07':'从酷暑切到海岛的转场，推广夏季避暑目的地。','ad-08':'手机端预订演示，展示从浏览目的地到选择行程的过程。','ad-10':'日本海滨度假广告，突出安静的住宿环境与沿海风景。','ad-11':'街头美食探店路线，用当地小吃介绍旅行目的地。','ad-12':'购物主题短片，把镜头放进手提袋，从袋口看城市街景。'}[v.id]),'A custom ad made directly for a travel booking website, part of a series covering destinations and mobile booking.');
return '<small>'+kind(v)+'　/　'+fmt(v.duration)+'</small><h3>'+name(v)+'</h3><p>'+role(v)+'</p>'+(msg?'<p>'+msg+'</p>':'')+(versions.includes(v.id)?'<div class="related">'+versions.filter(s=>s!==v.id).map(s=>'<button data-version="'+s+'">↗ '+name(id(s))+'</button>').join('')+'</div>':'')};
function display(v,start=0){now=v;$('#details').hidden=true;$('#info').textContent=t('作品信息','Project info');$('#title').textContent=name(v);$('#title').insertAdjacentHTML('beforeend',ribbon(v.id));$('#details').innerHTML=explain(v);$('#position').textContent=(playlist.indexOf(v)+1)+' / '+playlist.length+'　·　'+fmt(v.duration);movie.pause();movie.poster=img(v);movie.src=v.src;movie.currentTime=start;sync();movie.play().catch(sync)}
function navigate(n){display(playlist[(playlist.indexOf(now)+n+playlist.length)%playlist.length])}
$('#next').onclick=()=>navigate(1);$('#prev').onclick=()=>navigate(-1);
$('.close').onclick=()=>player.close();
player.onclose=()=>{if(mode==='selected'&&now?.id==='ad-14'){landscape=true;feature(2)}else if(mode==='selected'&&reel.includes(now)){if(now.id==='ad-13')landscape=false;feature(reel.indexOf(now))}if(document.fullscreenElement)document.exitFullscreen();movie.pause();movie.removeAttribute('src');movie.load();focusBack?.focus({preventScroll:true});};
$('#info').onclick=()=>{let box=$('#details');box.hidden=!box.hidden;if(!box.hidden){movie.pause();box.scrollTop=0}else movie.play().catch(()=>{});$('#info').textContent=box.hidden?t('作品信息','Project info'):t('返回影片','Back to film')};
document.addEventListener('keydown',e=>{if(player.open&&e.code==='Space'&&e.target!==$('#seek')){e.preventDefault();movie.click()}if(player.open&&e.target!==$('#seek')&&['ArrowRight','ArrowLeft'].includes(e.key))navigate(e.key==='ArrowRight'?1:-1)});
document.addEventListener('click',e=>{

let a=e.target.closest('button');if(!a)return;const d=a.dataset;
if(d.pick!=null){feature(+d.pick);return}
if(d.play){stopHover();focusBack=a;playlist=a.closest('#archive')?shown:a.closest('#bio')?['film-coast','film-circus','ad-13','ad-04','thames-house'].map(id):reel;if(d.play==='ad-14'&&mode==='selected')playlist=reel.map(x=>x.id==='ad-13'?id('ad-14'):x);player.showModal();display(id(d.play),Number(d.start||0))}
if(d.version){playlist=versions.map(id);display(id(d.version))}
if(d.tag!=null){tag=+d.tag;$('#search').value='';archive()}
if(a.id==='reset'){onlySaved=false;tag=0;$('#search').value='';archive()}});
$('#view').onclick=()=>{const current=$$('.unit').find(x=>x.getBoundingClientRect().bottom>85);compact=!compact;archive();if(scrollY>120&&current)document.querySelector('[data-k="'+current.dataset.k+'"]').scrollIntoView({block:'center',behavior:'instant'})};$('#search').oninput=archive;
$('#language').onclick=()=>{let anchor=$('.live');let top=anchor?.getBoundingClientRect().top;en=!en;try{localStorage.wlqLang=en?'en':'zh'}catch{}localize();route(true);if(anchor)window.scrollBy({top:anchor.getBoundingClientRect().top-top,behavior:'instant'})};
$('#copy').onclick=async()=>{let email='l2535462692@outlook.com';try{await navigator.clipboard.writeText(email);sendNote()}catch{prompt(t('复制邮箱','Copy email'),email)}};
document.addEventListener('pointermove',e=>{if(motion.matches||!fine.matches||mode==='home'||player.open)return;document.body.style.setProperty('--px',e.clientX+'px');document.body.style.setProperty('--py',e.clientY+'px')});
const saved=new Set();
try{for(let k of JSON.parse(localStorage.wlqSaved||'[]'))if(id(k))saved.add(k)}catch{}
let onlySaved=false;
function ribbon(k){return '<button class="pin" data-save="'+k+'" aria-pressed="'+saved.has(k)+'" aria-label="'+t('收藏','Save')+' '+name(id(k))+'">'+(saved.has(k)?'★':'☆')+'</button>'}
function redrawPins(){
try{localStorage.wlqSaved=JSON.stringify([...saved])}catch{}
$$('[data-save]').forEach(b=>{let on=saved.has(b.dataset.save);b.textContent=on?'★':'☆';b.setAttribute('aria-pressed',on)});
$('#collection').textContent=t('★ 收藏 ','★ Saved ')+saved.size
}
document.addEventListener('click',e=>{
let b=e.target.closest('[data-save]');if(!b)return;
let k=b.dataset.save;saved.has(k)?saved.delete(k):saved.add(k);redrawPins();
if(onlySaved)archive()
});
function cinemaFX(){
const frame=$('.screening'),ret=document.createElement('i');ret.className='finder';frame.append(ret);
frame.onpointermove=e=>{if(motion.matches||!fine.matches)return;let r=frame.getBoundingClientRect();ret.style.left=e.clientX-r.x+'px';ret.style.top=e.clientY-r.y+'px'};
$$('.turn').forEach(b=>{
b.onpointermove=e=>{if(motion.matches||!fine.matches)return;const r=b.getBoundingClientRect();b.style.transform='translate('+((e.clientX-r.x-r.width/2)*.3)+'px,'+((e.clientY-r.y-r.height/2)*.3)+'px) scale(1.12)'};
b.onpointerleave=()=>b.style.transform=''
});
}
let scrubTime=0;
document.addEventListener('pointermove',e=>{
const tile=e.target.closest('.tile');if(!tile||!fine.matches||motion.matches||player.open)return;
let box=tile.querySelector('.still'),r=tile.getBoundingClientRect(),f=Math.min(.996,Math.max(0,(e.clientX-r.left)/r.width));
box.style.setProperty('--through',(f*100)+'%');
if(hoverVideo&&box.contains(hoverVideo)&&hoverVideo.readyState&&performance.now()-scrubTime>70){scrubTime=performance.now();hoverVideo.currentTime=f*hoverVideo.duration;tile.querySelector('time').textContent=fmt(hoverVideo.currentTime)}
});
const pair={c1ba:'75','58a5':'77'};
function portrait(){
let k=book[pageNo],p=$('#paper');p.dataset.key=k;
let match=pair[k];$('#reveal').hidden=!match;
if(match){
const layer=document.createElement('div');layer.className='drawing';layer.style.backgroundImage='url(ink/'+match+'.jpg)';p.append(layer);
$('#wipe').value=0;$('#wipe').oninput=()=>layer.style.setProperty('--reveal',$('#wipe').value+'%');
$('#showArt').onclick=()=>{$('#wipe').value=100;$('#wipe').oninput()};
$('#showPhoto').onclick=()=>{$('#wipe').value=0;$('#wipe').oninput()};
}
if(k==='75'||k==='3b1a'||k==='2b08'){
let lens=document.createElement('i');lens.className='gesture';
let eye=k==='75',shades=k==='3b1a',width=eye?1080:1554;
const layer=eye?'<g class="wink"><rect x="525" y="451" width="219" height="133" fill="white"/><path d="M540 522 Q635 427 729 522 Q635 606 540 522Z" stroke="#3225ff" fill="white" stroke-width="10"/><circle cx="642" cy="522" r="33" fill="#3225ff"/></g>':shades?'<g class="peek"><path fill="#e675a3" d="M1016 268L1251 261L1256 365L1016 366Z"/><path d="M1251 260L1350 215V365H1256Z" fill="#64cb37"/><circle cx="1101" cy="295" r="13"/><circle cx="1205" cy="295" r="13"/><g class="glasses"><path d="M1020 280L1115 353Q1159 387 1159 305L1190 303Q1193 388 1233 342L1315 245L1192 277L1191 295L1159 294L1152 272Z" fill="#0d0d0b" stroke="#0d0d0b" stroke-width="8" stroke-linejoin="round"/></g></g>':'<g class="bloom"><rect x="0" y="533" width="489" height="510" fill="black"/><image href="ink/2b08.jpg" width="1554" height="1080" clip-path="inset(50% 68% 4% 5%)"/></g>';
lens.innerHTML='<svg viewBox="0 0 '+width+' 1080" preserveAspectRatio="xMidYMid meet"><image href="ink/'+k+'.jpg" width="'+width+'" height="1080"/>'+layer+'</svg>';p.append(lens)}
}
function albumFX(){
$('#spread').insertAdjacentHTML('beforebegin','<div id="reveal"><button id="showPhoto">'+t('照片','Photo')+'</button><input type="range" min="0" max="100" id="wipe" aria-label="'+t('照片与手绘','Photo to drawing')+'"><button id="showArt">'+t('手绘','Drawing')+'</button></div>');
let preview=document.createElement('div');preview.id='glimpse';$('.album').append(preview);
$$('.worklinks article').slice(0,2).forEach((a,i)=>{
let token=a.querySelector('small b');let k=i?'ad-13':'film-coast';
token.innerHTML='<button class="highlight" data-play="'+k+'">'+token.textContent+'</button>';
a.querySelectorAll('[data-play]').forEach(b=>{
b.onpointerenter=()=>{if(!fine.matches||$('.spread'))return;let v=id(b.dataset.play);preview.innerHTML='<img alt="" src="'+img(v)+'"><b>'+name(v)+'　'+fmt(v.duration)+'</b>';preview.classList.add('visible')};
b.onpointerleave=()=>preview.classList.remove('visible');b.onclick=b.onpointerleave
})})
}
function sendNote(){
let b=$('#copy');b.innerHTML='<span class="letterfly">✉</span> '+t('已复制','Copied');
if(!motion.matches){let l=b.firstChild;l.animate([{transform:'translateY(0)'},{transform:'translateY(-9px) rotate(-18deg)',offset:.38},{transform:'translate(55px,-60px) rotate(-38deg)',opacity:0}],{duration:860,fill:'forwards'});setTimeout(()=>l.textContent='➤',310)}
setTimeout(()=>b.textContent=t('复制邮箱','Copy email'),1500)
}

localize();route();







