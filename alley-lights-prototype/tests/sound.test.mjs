import test from 'node:test';
import assert from 'node:assert/strict';
import {createSound, cueForMove, SOUND_KEY} from '../sound.mjs';
const storage=(value=null)=>({value,getItem(k){assert.equal(k,SOUND_KEY);return this.value},setItem(k,v){assert.equal(k,SOUND_KEY);this.value=v}});
function rig({reject=false}={}){
 const events=[];
 const gain={value:0,setValueAtTime(v){this.value=v;events.push(['gain',v])},exponentialRampToValueAtTime(v){events.push(['envelope',v])}};
 const context={state:'suspended',currentTime:7,destination:{},async resume(){if(reject)throw Error('gesture denied');this.state='running'},
 createGain(){return {gain:Object.create(gain),connect(){},disconnect(){}}},
 createOscillator(){return {frequency:{setValueAtTime(v){events.push(['frequency',v])},exponentialRampToValueAtTime(){}},connect(){},disconnect(){},start(t){events.push(['start',t])},stop(t){events.push(['stop',t])}}}};
 return {events,context};
}
test('fresh defaults silent and does not create a context without explicit real input',async()=>{
 const s=storage();let calls=0;
 const audio=createSound({getStorage:()=>s,makeContext:()=>{calls++;return rig().context}});
 assert.equal(audio.enabled,false);assert.equal(await audio.play('lamp',true),false);assert.equal(await audio.toggle(false),false);
 assert.equal(calls,0);assert.equal(s.value,null);
});
test('explicit switch enables soft distinct cues; turning off cancels sound and persists preference',async()=>{
 const s=storage(),{context,events}=rig();
 const audio=createSound({getStorage:()=>s,makeContext:()=>context});
 assert.equal(await audio.toggle(true),true);assert.equal(s.value,'on');
 for(const k of ['lamp','mirror','awning','clear'])assert.equal(await audio.play(k,true),true);
 assert.deepEqual([...new Set(events.filter(e=>e[0]==='frequency').map(e=>e[1]))].length>6,true);
 assert.equal(await audio.toggle(true),false);assert.equal(s.value,'off');assert.equal(await audio.play('clear',true),false);
 assert.equal(events.at(-1)[0]==='stop'||events.at(-1)[0]==='gain',true);
});
test('stored on preference is lazy until a trusted gesture; unsupported and rejected contexts are safe',async()=>{
 const s=storage('on');let calls=0;
 const audio=createSound({getStorage:()=>s,makeContext:()=>{calls++;return rig().context}});
 assert.equal(audio.enabled,true);assert.equal(calls,0);assert.equal(await audio.play('lamp',false),false);
 assert.equal(await audio.play('lamp',true),true);assert.equal(calls,1);
 const missing=createSound({getStorage:()=>storage(),makeContext:()=>null});
 assert.equal(await missing.toggle(true),false);assert.equal(missing.available,false);
 const blocked=createSound({getStorage:()=>storage(),makeContext:()=>rig({reject:true}).context});
 assert.equal(await blocked.toggle(true),false);assert.equal(blocked.enabled,false);
});
test('success uses one clear cue; state-preserving navigation and reset have no sound',()=>{
 const a={result:{solved:false}}, b={result:{solved:true}};
 assert.equal(cueForMove('lamp',a,b),'clear');assert.equal(cueForMove('mirror',a,{result:{solved:false}}),'mirror');
 assert.equal(cueForMove('awning',a,a),null);assert.equal(cueForMove('next',a,b),null);assert.equal(cueForMove('reset',a,b),null);
});
