import {LEVELS} from './levels.mjs';
const dirs=['N','E','S','W'];
const delta={N:[-1,0],E:[0,1],S:[1,0],W:[0,-1]};
const key=(row,col)=>row+','+col;
const bounce={slash:{N:'E',E:'N',S:'W',W:'S'},back:{N:'W',E:'S',S:'E',W:'N'}};
export const createInitialState=l=>({directions:l.lamps.map(o=>o.direction),closed:l.awnings.map(o=>o.closed),...(l.mirrors?.length?{mirrorSlants:l.mirrors.map(o=>o.slant)}:{})});
export function applyAction(l,s,{kind,index}) {
 if(!Number.isInteger(index)||index<0)return s;
 if(kind==='lamp'&&index<l.lamps.length){
  const directions=[...s.directions];directions[index]=dirs[(dirs.indexOf(directions[index])+1)%4];return {...s,directions};
 }
 if(kind==='awning'&&index<l.awnings.length){
  const closed=[...s.closed];closed[index]=!closed[index];return {...s,closed};
 }
 if(kind==='mirror'&&index<(l.mirrors?.length||0)){
  const mirrorSlants=[...s.mirrorSlants];mirrorSlants[index]=mirrorSlants[index]==='slash'?'back':'slash';return {...s,mirrorSlants};
 }
 return s;
}
function tracePaths(l,s){
 const blocked=new Map(l.awnings.flatMap((o,i)=>s.closed[i]?[[key(o.row,o.col),i]]:[]));
 const mirrors=new Map((l.mirrors||[]).map((o,i)=>[key(o.row,o.col),s.mirrorSlants[i]]));
 const splitters=new Set((l.splitters||[]).map(o=>key(o.row,o.col)));
 return l.lamps.map((o,i)=>{
  const beam=[],segments=[],visited=new Set(),stops=[];
  const queue=[{start:[o.row,o.col],direction:s.directions[i],first:true}];
  for(let head=0;head<queue.length;head++){
   let {start,direction,first}=queue[head],end=start,cutoff=false;
   const save=(atMirror=false)=>{if(start!==end)segments.push({start,end,direction,first,atMirror,cutoff})};
   while(true){
    const [dr,dc]=delta[direction],r=end[0]+dr,c=end[1]+dc;
    if(r<1||r>5||c<1||c>5)break;
    const id=key(r,c),step=id+':'+direction;
    if(visited.has(step))break;
    if(blocked.has(id)){stops.push({index:blocked.get(id),direction});cutoff=true;break}
    visited.add(step);end=[r,c];beam.push(end);
    if(mirrors.has(id)){
     save(true);direction=bounce[mirrors.get(id)][direction];start=end;first=false;
    }else if(splitters.has(id)){
     save(true);
     queue.push({start:end,direction:dirs[(dirs.indexOf(direction)+1)%4],first:false});
     start=end;first=false;
    }
   }
   save();
  }
  return {beam,segments,stops};
 });
}
export const traceSegments=(l,s)=>tracePaths(l,s).map(o=>o.segments);
export const traceBeams=(l,s)=>tracePaths(l,s).map(o=>o.beam);
export function traceInterceptions(l,s){
 const hit=l.awnings.map(()=>[]);
 for(const path of tracePaths(l,s))for(const {index,direction} of path.stops)
  if(!hit[index].includes(direction))hit[index].push(direction);
 return hit;
}
export const traceLight=(l,s)=>new Set(traceBeams(l,s).flatMap(b=>b.map(([r,c])=>key(r,c))));
export function evaluateGoals(l,s){
 const lit=traceLight(l,s);
 const signs=l.signs.map(o=>lit.has(key(o.row,o.col)));
 const dark=l.dark.map(o=>!lit.has(key(o.row,o.col)));
 return {lit,signs,dark,solved:signs.every(Boolean)&&dark.every(Boolean)};
}
export function beginChapter(stage){const state=createInitialState(LEVELS[stage]);return {stage,state,history:[],ending:false,result:evaluateGoals(LEVELS[stage],state)};}
export const createSession=()=>beginChapter(0);
export function dispatch(s,a){
 if(a.kind==='restart')return beginChapter(0);
 if(s.ending)return s;
 if(a.kind==='next')return s.result.solved?(s.stage+1===LEVELS.length?{...s,ending:true}:beginChapter(s.stage+1)):s;
 if(a.kind==='reset')return beginChapter(s.stage);
 const l=LEVELS[s.stage];
 if(a.kind==='undo'){
  if(!s.history.length)return s;
  const state=s.history.at(-1);return {...s,state,history:s.history.slice(0,-1),result:evaluateGoals(l,state)};
 }
 const state=applyAction(l,s.state,a);
 return state===s.state?s:{...s,state,history:[...s.history,s.state],result:evaluateGoals(l,state)};
}
