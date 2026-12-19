import {LEVELS} from './levels.mjs';
import {beginChapter, createSession, dispatch} from './engine.mjs';

export const createTrail=()=>({story:createSession(),replay:null,map:false,cleared:[]});
export const getGame=t=>t.replay??t.story;
function record(t,session){
 return session.result.solved&&!t.cleared.includes(session.stage)?[...t.cleared,session.stage].sort((a,b)=>a-b):t.cleared;
}
export function sendTrail(t,a){
 if(a.kind==='map-open')return t.map?t:{...t,map:true};
 if(a.kind==='map-close')return t.map?{...t,map:false}:t;
 if(a.kind==='map-main')return t.map||t.replay?{...t,map:false,replay:null}:t;
 if(a.kind==='route-pick'){
  if(!t.map||!Number.isInteger(a.index)||a.index<0||a.index>=LEVELS.length)return t;
  if(!t.story.ending&&a.index===t.story.stage)return {...t,map:false,replay:null};
  if(!t.cleared.includes(a.index))return t;
  if(t.replay?.stage===a.index)return {...t,map:false};
  return {...t,replay:beginChapter(a.index),map:false};
 }
 if(t.map)return t;
 if(a.kind==='restart')return {...t,story:createSession(),replay:null};
 const current=getGame(t);
 if(t.replay&&a.kind==='next'&&current.result.solved)return {...t,replay:null,map:true};
 const game=dispatch(current,a);
 if(game===current)return t;
 return {...t,cleared:record(t,game),[t.replay?'replay':'story']:game};
}
