import {LEVELS} from './levels.mjs';
import {evaluateGoals} from './engine.mjs';
import {createTrail} from './trail.mjs';

export const SAVE_KEY='alley-lights-campaign-v1';
const VERSION=1, LIMIT=128;
const validArray=(a,n,ok)=>Array.isArray(a)&&a.length===n&&a.every(ok);
function parseState(l,s){
 if(!s||!validArray(s.directions,l.lamps.length,x=>['N','E','S','W'].includes(x))||
    !validArray(s.closed,l.awnings.length,x=>typeof x==='boolean'))return null;
 const n=l.mirrors?.length||0;
 if(n&&!validArray(s.mirrorSlants,n,x=>x==='slash'||x==='back'))return null;
 return {directions:[...s.directions],closed:[...s.closed],...(n?{mirrorSlants:[...s.mirrorSlants]}:{})};
}
export function encodeTrail(t){
 const {stage,state,history,ending}=t.story;
 return JSON.stringify({v:VERSION,story:{stage,state,history:history.slice(-LIMIT),ending},cleared:t.cleared});
}
export function decodeTrail(bytes){
 if(typeof bytes!=='string'||bytes.length>65536)return null;
 try{
  const x=JSON.parse(bytes), s=x?.story;
  if(x?.v!==VERSION||!s||!Number.isInteger(s.stage)||s.stage<0||s.stage>=LEVELS.length||
     typeof s.ending!=='boolean'||!Array.isArray(s.history)||s.history.length>LIMIT||
     !Array.isArray(x.cleared)||x.cleared.length>LEVELS.length||
     !x.cleared.every((n,i)=>n===i)||x.cleared.length<s.stage)return null;
  const l=LEVELS[s.stage],state=parseState(l,s.state),history=s.history.map(h=>parseState(l,h));
  if(!state||history.some(h=>!h))return null;
  const result=evaluateGoals(l,state);
  if((result.solved||s.ending)&&x.cleared.length<s.stage+1)return null;
  if(s.ending&&!result.solved)return null;
  return {story:{stage:s.stage,state,history,ending:s.ending&&s.stage===LEVELS.length-1,result},
   cleared:[...x.cleared],map:false,replay:null};
 }catch{return null;}
}
export function openSave(readStorage=()=>globalThis.localStorage){
 try{
  const storage=readStorage();
  if(!storage||typeof storage.getItem!=='function'||typeof storage.setItem!=='function')
   return {status:'blocked',trail:createTrail(),storage:null};
  const raw=storage.getItem(SAVE_KEY);
  if(raw===null)return {status:'empty',trail:createTrail(),storage};
  const t=decodeTrail(raw);
  return t?{status:'loaded',trail:t,storage}:{status:'invalid',trail:createTrail(),storage:null};
 }catch{return {status:'blocked',trail:createTrail(),storage:null};}
}
export function writeSave(slot,t){
 if(!slot.storage)return false;
 try{slot.storage.setItem(SAVE_KEY,encodeTrail(t));return true;}catch{return false;}
}
