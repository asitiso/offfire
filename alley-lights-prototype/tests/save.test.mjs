import test from 'node:test';
import assert from 'node:assert/strict';
import {createTrail, getGame, sendTrail} from '../trail.mjs';
import {SAVE_KEY, encodeTrail, decodeTrail, openSave, writeSave} from '../save.mjs';
const play=(s,kind,index=0)=>sendTrail(s,{kind,index});
const atSecond=()=>play(play(createTrail(),'lamp'),'next');
const fake=(start=null)=>({value:start,getItem(k){assert.equal(k,SAVE_KEY);return this.value},setItem(k,v){assert.equal(k,SAVE_KEY);this.value=v}});
test('reload restores current actions and undo history, not map or practice',()=>{
 let t=play(atSecond(),'awning');const story=t.story;
 t=play(play(t,'map-open'),'route-pick',0);t=play(t,'lamp');t=play(t,'map-open');
 const store=fake();assert.equal(writeSave(openSave(()=>store),t),true);
 let next=openSave(()=>store);assert.equal(next.status,'loaded');next=next.trail;
 assert.deepEqual(getGame(next).state,story.state);assert.deepEqual(getGame(next).history,story.history);
 assert.equal(next.map,false);assert.equal(next.replay,null);
 next=play(next,'undo');assert.equal(getGame(next).result.solved,false);assert.deepEqual(next.cleared,[0,1]);
});
test('denied access and quota errors keep game playable without crashing',()=>{
 const blocked=openSave(()=>{throw Error('denied')});assert.equal(blocked.status,'blocked');
 assert.equal(writeSave(blocked,createTrail()),false);assert.ok(play(blocked.trail,'lamp').story.result.solved);
 const store=fake();store.setItem=()=>{throw Error('full')};
 const ready=openSave(()=>store);assert.equal(ready.status,'empty');assert.equal(writeSave(ready,createTrail()),false);
});
test('malformed bytes, unknown versions and invalid state shapes are not replayed or overwritten',()=>{
 for(const raw of ['{broken',JSON.stringify({...JSON.parse(encodeTrail(atSecond())),v:2}),'x'.repeat(65537)]){
  const store=fake(raw), snap=openSave(()=>store);assert.equal(snap.status,'invalid');
  assert.equal(snap.trail.story.stage,0);assert.equal(writeSave(snap,snap.trail),false);assert.equal(store.value,raw);
 }
 const v=JSON.parse(encodeTrail(atSecond()));v.story.state.closed=['false'];
 assert.equal(decodeTrail(JSON.stringify(v)),null);
});
test('save keeps the latest 128 undo steps and validates each snapshot',()=>{
 let s=createTrail();for(let i=0;i<140;i++)s=play(s,'lamp');
 const copy=decodeTrail(encodeTrail(s));assert.equal(copy.story.history.length,128);assert.deepEqual(copy.story.state,s.story.state);
 const bad=JSON.parse(encodeTrail(s));bad.story.history[0].directions=['Q'];
 assert.equal(decodeTrail(JSON.stringify(bad)),null);
});

test('an eight-chapter finished save resumes from the final cleared tile after appending a ninth',()=>{
 const v={v:1,story:{stage:7,state:{directions:['E','W'],closed:[false],mirrorSlants:['slash','back']},history:[],ending:true},cleared:[0,1,2,3,4,5,6,7]};
 const t=decodeTrail(JSON.stringify(v));
 assert.equal(t.story.ending,false);assert.equal(t.story.result.solved,true);
 assert.equal(play(t,'next').story.stage,8);
});

test('a nine-chapter completed save can continue into station chapter ten',()=>{
 const v={v:1,story:{stage:8,state:{directions:['E'],closed:[false]},history:[],ending:true},cleared:[0,1,2,3,4,5,6,7,8]};
 const t=decodeTrail(JSON.stringify(v));assert.ok(t);assert.equal(t.story.ending,false);
 assert.equal(play(t,'next').story.stage,9);
});

test('a completed station save opens the new night market',()=>{
 const old={v:1,story:{stage:9,state:{directions:['E'],closed:[false],mirrorSlants:['slash']},history:[],ending:true},cleared:[0,1,2,3,4,5,6,7,8,9]};
 const t=decodeTrail(JSON.stringify(old));assert.ok(t);
 assert.equal(t.story.ending,false);assert.equal(t.story.result.solved,true);
 const next=sendTrail(t,{kind:'next'});assert.equal(next.story.stage,10);assert.equal(next.story.result.solved,false);
});

test('a finished night market save continues into the rooftop garden',()=>{
 const old={v:1,story:{stage:10,state:{directions:['E','W'],closed:[false],mirrorSlants:['slash']},history:[],ending:true},cleared:Array.from({length:11},(_,i)=>i)};
 const t=decodeTrail(JSON.stringify(old));assert.ok(t);
 assert.equal(t.story.ending,false);
 assert.equal(t.story.result.solved,true);
 const next=sendTrail(t,{kind:'next'});assert.equal(next.story.stage,11);assert.equal(next.story.result.solved,false);
});

test('a finished rooftop save continues into the lighthouse',()=>{
 const old={v:1,story:{stage:11,state:{directions:['E','S'],closed:[false]},history:[],ending:true},cleared:Array.from({length:12},(_,i)=>i)};
 const t=decodeTrail(JSON.stringify(old));assert.ok(t);
 assert.equal(t.story.ending,false);assert.equal(t.story.result.solved,true);
 const next=sendTrail(t,{kind:'next'});assert.equal(next.story.stage,12);assert.equal(next.story.result.solved,false);
});

test('a finished lighthouse save continues into the watermill',()=>{
 const old={v:1,story:{stage:12,state:{directions:['E','E'],closed:[false,true],mirrorSlants:['slash']},history:[],ending:true},cleared:Array.from({length:13},(_,i)=>i)};
 const t=decodeTrail(JSON.stringify(old));assert.ok(t);
 assert.equal(t.story.ending,false);assert.equal(t.story.result.solved,true);
 const next=sendTrail(t,{kind:'next'});assert.equal(next.story.stage,13);assert.equal(next.story.result.solved,false);
});
