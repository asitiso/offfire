import {routeMedal} from './route-art.mjs';
import {goalsFor,goalBadge,goalSpot} from './goal-art.mjs';
import {createSound,cueForMove} from './sound.mjs';
import {LEVELS} from './levels.mjs';
import {traceSegments,traceInterceptions} from './engine.mjs';
import {getGame,sendTrail} from './trail.mjs';
import {openSave,writeSave} from './save.mjs';
import {at,illustration} from './art.mjs';
const saveSlot=openSave();
let trail=saveSlot.trail;
let selectedGoal=null;
let bookmarkStatus=saveSlot.status;
function updateBookmark(map){
 const slot=get('bookmark');
 const visible=map||bookmarkStatus==='loaded'||bookmarkStatus==='invalid'||bookmarkStatus==='failed';
 slot.hidden=!visible;
 if(!visible){slot.innerHTML='';return}
 const warn=['invalid','blocked','failed'].includes(bookmarkStatus);
 const title={loaded:'이어서 진행 중',empty:'밤 골목 일지',saved:'이 기기에 저장됨',invalid:'저장본을 열 수 없어요',blocked:'이 브라우저는 저장이 제한돼요',failed:'저장하지 못했어요'}[bookmarkStatus];
 const sub=warn?(bookmarkStatus==='invalid'?'기존 기록은 덮어쓰지 않았어요.':'게임은 계속할 수 있어요.'):(bookmarkStatus==='empty'?'진행하면 이 기기에 저장돼요.':'본편 조작과 되돌리기를 기억해요.');
 slot.innerHTML='<div class="bookmark-paper" role="status"><img aria-hidden="true" alt="" src="./assets/journal-bookmark.svg"><div><b>'+title+'</b><small>'+sub+'</small></div></div>';
}
const get=id=>document.getElementById(id);
const soundtrack=createSound();
function showSound(){
 const b=get('sound-toggle');
 if(!b)return;
 const playing=soundtrack.enabled&&soundtrack.available;
 const label=!soundtrack.available?'효과음을 지원하지 않는 브라우저':playing?'효과음 끄기':'효과음 켜기';
 b.innerHTML='<img src="'+(playing?'./assets/sound-on.svg':'./assets/sound-off.svg')+'" alt="" aria-hidden="true">';
 b.disabled=!soundtrack.available;
 b.setAttribute('aria-pressed',String(playing));
 b.setAttribute('aria-label',label);
 b.title=label;
}

function control(action,label,icon,disabled=false,extra=''){
 return '<button type="button" class="control '+extra+'" data-action="'+action+'" '+(disabled?'disabled':'')+'>'+(icon?'<b aria-hidden="true">'+icon+'</b>':'')+label+'</button>';
}
function hot(kind,o,i,label,highlight=false,recent=false){
 const [x,y]=at(o.row,o.col);
 const pulse=recent?'<i class="tap-pulse '+kind+'" aria-hidden="true"></i>':'';
 const guide=highlight?'<span aria-hidden="true" class="tap-guide '+kind+'" data-guide="'+kind+'">'+(({lamp:'조명 돌리기',awning:'차양 내리기',mirror:'거울 돌리기'})[kind])+'</span>':'';
 return '<button type="button" class="hotspot '+(highlight?'hinting':'')+'" data-action="'+kind+'" data-index="'+i+'" aria-label="'+label+'" title="'+label+'" style="left:'+x/5+'%;top:'+y/5+'%">'+guide+pulse+'</button>';
}
const sceneBackgrounds={rain:'./assets/post-office-rain.svg',theatre:'./assets/theatre-before-dawn.svg',mirror:'./assets/mirror-alley-stage.webp',stars:'./assets/starlight-viewpoint.webp',watermill:'./assets/dawn-watermill.webp',station:'./assets/station-dawn.svg',market:'./assets/market-night.svg',rooftop:'./assets/rooftop-first-light.svg',lighthouse:'./assets/fog-lighthouse.svg'};
const names={N:'위',E:'오른쪽',S:'아래',W:'왼쪽'};
function render({focus,tapped}={}){
 const {stage,state,result,ending,history}=getGame(trail),l=LEVELS[stage];
 get('page').textContent=trail.map?trail.cleared.length+' / '+LEVELS.length+' 점등':ending?'완성':String(stage+1).padStart(2,'0')+' / '+String(LEVELS.length).padStart(2,'0');
 get('title').textContent=trail.map?'골목 지도':'불 꺼진 골목';
 get('chapter').textContent=trail.map?'불을 켠 곳으로 다시 돌아갈 수 있어요.':ending?'새벽이 오기 전에':(trail.replay?'연습 · ':'')+l.title;
 get('map-toggle').hidden=trail.map;
 updateBookmark(trail.map);
 const sceneArt=get('scene-art');
 if(sceneArt){
  const art=trail.map||ending?'':(sceneBackgrounds[l.mood]||(stage===0?'./assets/bakery-opening.webp':''));
  sceneArt.hidden=!art;
  if(art&&sceneArt.getAttribute('src')!==art)sceneArt.src=art;
 }
 get('controls').classList?.toggle('finish',ending||trail.map);
 if(get('game').dataset) get('game').dataset.mood=trail.map?'route':ending?'dawn':(l.mood||'alley');
 if(trail.map){
  const midpoints=LEVELS.map((_,i)=>[i%2?219:141,30+i*60]);
  const path=midpoints.map(([x,y],i)=>(i?'L':'M')+x+' '+y).join(' ');
  const footsteps='<svg aria-hidden="true" class="route-path" viewBox="0 0 360 '+(60*LEVELS.length)+'" preserveAspectRatio="none"><path d="'+path+'" fill="none" stroke="#d5b0a3" stroke-width="2" stroke-dasharray="2 6" stroke-linecap="round"/>'+midpoints.map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="9" fill="#b98177" opacity=".28"/>').join('')+'</svg>';
  const pins=LEVELS.map((level,i)=>{
   const current=i===trail.story.stage&&!trail.story.ending,clear=trail.cleared.includes(i),valid=current||clear;
   const state=current?'current':clear?'clear':'locked',status=current?'이어서':clear?'다시 하기':'잠김';
   const number=String(i+1).padStart(2,'0'),label=valid?level.title:'아직 열리지 않은 골목';
   return '<li><button class="route-pin" type="button" data-action="route-pick" data-index="'+i+'" data-route-state="'+state+'"'+(current?' aria-current="step"':'')+(valid?'':' disabled')+'>'+routeMedal(i,state)+'<span class="route-label"><b><span class="route-index">'+number+'</span> '+label+'</b><small>'+status+'</small></span></button></li>';
  }).join('');
  const routeScene=get('scene');
  routeScene.innerHTML='<section class="route-map" aria-label="골목 지도" style="--route-count:'+LEVELS.length+'"><img class="route-survey" aria-hidden="true" alt="" src="./assets/route-survey.svg">'+footsteps+'<ol>'+pins+'</ol></section>';
  const scroller=routeScene.querySelector?.('.route-map');
  const anchor=scroller?.querySelector('[aria-current=step]')??Array.from(scroller?.querySelectorAll('[data-route-state=clear]')??[]).at(-1);
  if(anchor){
   const origin=scroller.getBoundingClientRect(),row=anchor.getBoundingClientRect();
   if(row.bottom>origin.bottom||row.top<origin.top)scroller.scrollTop+=row.top-origin.top-(scroller.clientHeight-row.height)/2;
  }
  get('controls').innerHTML=control('map-close',trail.replay?'연습 계속':'돌아가기','',false,'next')+(trail.replay?control('map-main','본편으로','↶'):'');
  get('live').textContent='지도. '+trail.cleared.length+'개 골목에 불을 켰어요.';
 }else if(ending){
  get('scene').innerHTML='<section class="ending"><img alt="가게들에 불이 들어온 밤 골목과 잠든 고양이" src="./assets/nightfall.svg"><h2>골목에 불이 돌아왔어요</h2><p>가게는 환하게, 고양이는 조용히.</p></section>';
  get('controls').innerHTML=control('restart','처음부터 다시','↻',false,'next');
  get('live').textContent=LEVELS.length+'개 골목을 모두 완성했어요.';
 }else{
  const goals=goalsFor(l,result),currentGoal=goals[selectedGoal];
  const stars=goals.map((g,i)=>goalBadge(g,i,i===selectedGoal)).join('');
  const beam=traceSegments(l,state), stops=traceInterceptions(l,state);
  let buttons='';
  l.lamps.forEach((o,i)=>buttons+=hot('lamp',o,i,'조명 '+(i+1)+' · 현재 '+names[state.directions[i]]+' · 회전',!history.length&&(stage===0||stage===5||stage===8),tapped?.kind==='lamp'&&tapped.index===i));
  l.awnings.forEach((o,i)=>buttons+=hot('awning',o,i,'차양 '+(i+1)+' · '+(state.closed[i]?'닫힘 · 열기':'열림 · 닫기'),!history.length&&stage===1,tapped?.kind==='awning'&&tapped.index===i));
  (l.mirrors||[]).forEach((o,i)=>buttons+=hot('mirror',o,i,'거울 '+(i+1)+' · '+(state.mirrorSlants[i]==='slash'?'오른쪽 위로 기울어짐':'오른쪽 아래로 기울어짐')+' · 뒤집기',stage===5&&i===0&&!result.solved&&state.directions[0]==='E'&&state.mirrorSlants[i]==='slash',tapped?.kind==='mirror'&&tapped.index===i));
  const exposed=l.dark.filter((_,i)=>!result.dark[i]).map(o=>o.name);
  const hint=result.solved?(stops.some(o=>o.length)?'✦ 빛은 차양에서 멈추고, 골목은 밝아졌어요.':'✦ 골목에 불이 들어왔어요.'):history.length&&exposed.length?(exposed.length>1?exposed.join(' · ')+'에 빛이 닿아요.':exposed[0]+(exposed[0]==='고양이'?'에게':'에')+' 빛이 닿아요.'):l.hint;
  get('scene').innerHTML='<ul class="goalrow" aria-label="목표: 누르면 위치 표시" style="--goal-cols:'+Math.min(goals.length,3)+'">'+stars+'</ul><div class="board" aria-label="골목 퍼즐"><svg viewBox="0 0 500 500" aria-hidden="true">'+illustration(l,state,result,beam,stops)+goalSpot(currentGoal)+'</svg>'+buttons+'</div><p class="hint">'+hint+'</p>';
  get('controls').innerHTML=control('undo','되돌리기','↶',!history.length)+control('reset','다시 시작','↻')+control('next',trail.replay?'지도로':stage===LEVELS.length-1?'야경 보기':'다음 골목','',!result.solved,'next');
  get('live').textContent=currentGoal?currentGoal.name+' 위치를 표시했어요.':hint;
 }
 if(focus){
  const [a,i]=focus;
  let target=document.querySelector('[data-action="'+a+'"]'+(i==null?'':'[data-index="'+i+'"]'));
  if(!target||target.disabled||target.hidden)target=document.querySelector(trail.map?'[aria-current=step], [data-action=map-close]':'.hotspot, [data-action=restart]');
  target?.focus({preventScroll:true});
 }
}
get('game').addEventListener('click',e=>{
 const b=e.target.closest('button[data-action]');if(!b||b.disabled)return;
 const kind=b.dataset.action,i=b.dataset.index,trusted=e.isTrusted===true;
 if(kind==='sound-toggle'){
  if(trusted)void soundtrack.toggle(trusted).then(()=>{showSound();get('live').textContent=soundtrack.enabled?'효과음 켜짐':'효과음 꺼짐';});
  return;
 }
 if(kind==='goal-find'){
  const {stage,result,ending}=getGame(trail),ind=Number(i);
  if(trail.map||ending||!Number.isInteger(ind)||ind<0||ind>=goalsFor(LEVELS[stage],result).length)return;
  selectedGoal=selectedGoal===ind?null:ind;
  render({focus:e.detail===0?['goal-find',i]:undefined});
  return;
 }
 const prior=getGame(trail),effect=sendTrail(trail,{kind,index:Number(i)});
 if(effect===trail)return;
 const keyboard=e.detail===0&&b.matches(':focus-visible');
 const changed=effect.story!==trail.story||effect.cleared!==trail.cleared;
 if(['map-open','map-close','map-main','route-pick','reset','restart','next'].includes(kind))selectedGoal=null;
 trail=effect;
 if(changed&&saveSlot.storage&&bookmarkStatus!=='failed')bookmarkStatus=writeSave(saveSlot,trail)?'saved':'failed';
 const cue=cueForMove(kind,prior,getGame(trail));
 if(cue)void soundtrack.play(cue,trusted).then(()=>{if(!soundtrack.available)showSound()});
 render({focus:keyboard?[kind,i]:undefined,tapped:cue?{kind,index:Number(i)}:undefined});
});
get('game').addEventListener('keydown',e=>{if(e.key==='Escape'&&trail.map){selectedGoal=null;trail=sendTrail(trail,{kind:'map-close'});render({focus:['map-open']});}});
showSound();
render();
if(location.protocol.startsWith('http')&&'serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(()=>{});

