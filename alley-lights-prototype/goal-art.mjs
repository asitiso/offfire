import {at} from './art.mjs';
const icon={light:'./assets/goal-sun.svg',shadow:'./assets/goal-moon.svg'};
const marker={light:'./assets/goal-light-pin.svg',shadow:'./assets/goal-shadow-pin.svg'};
export function goalsFor(level,result){
 return [...level.signs.map((o,i)=>({...o,kind:'light',met:result.signs[i]})),
  ...level.dark.map((o,i)=>({...o,kind:'shadow',met:result.dark[i]}))];
}
export function goalBadge(g,index,selected){
 const verb=g.kind==='light'?'밝히기':'어둡게 유지',met=g.met?'완료':'미완료';
 return '<li><button type="button" class="goal" data-met="'+g.met+'" data-action="goal-find" data-index="'+index+'" aria-pressed="'+selected+'" aria-label="'+g.name+' '+verb+', '+met+'. 위치 표시"><img src="'+icon[g.kind]+'" alt="" aria-hidden="true"><span>'+g.name+'</span><span class="mark" aria-hidden="true">'+(g.met?'✓':'○')+'</span></button></li>';
}
export function goalSpot(g){
 if(!g)return '';
 const [x,y]=at(g.row,g.col);
 return '<image data-goal-spot="'+g.kind+'" data-row="'+g.row+'" data-col="'+g.col+'" href="'+marker[g.kind]+'" x="'+(x-46)+'" y="'+(y-46)+'" width="92" height="92" pointer-events="none" aria-hidden="true"/>';
}
