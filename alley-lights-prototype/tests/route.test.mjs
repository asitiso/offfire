import test from 'node:test';
import assert from 'node:assert/strict';
import {createTrail, getGame, sendTrail} from '../trail.mjs';
const move=(s,kind,index=0)=>sendTrail(s,{kind,index});
test('opening and closing map preserves the current puzzle reference and undo history',()=>{
 let s=createTrail();
 s=move(s,'lamp'); const story=getGame(s);
 s=move(s,'map-open'); assert.equal(s.map,true);
 assert.equal(move(s,'reset'),s);
 s=move(s,'map-close'); assert.equal(getGame(s),story);
 s=move(s,'undo'); assert.equal(getGame(s).result.solved,false);
 assert.deepEqual(s.cleared,[0]);
});
test('locked stages cannot be started; replay does not replace the unfinished story',()=>{
 let s=move(createTrail(),'map-open');
 assert.equal(move(s,'route-pick',6),s);
 s=move(s,'map-close'); s=move(s,'lamp');s=move(s,'next');
 const story=getGame(s);assert.equal(story.stage,1);
 s=move(s,'map-open');s=move(s,'route-pick',0);
 assert.equal(getGame(s).stage,0);assert.equal(s.story,story);assert.equal(getGame(s).history.length,0);
 s=move(s,'lamp');s=move(s,'next');
 assert.equal(s.map,true);assert.equal(s.replay,null);
 s=move(s,'map-close');assert.equal(getGame(s),story);
});
test('current chapter on the map resumes rather than restarting; beginning again keeps unlocked map',()=>{
 let s=move(createTrail(),'lamp');s=move(s,'next');s=move(s,'awning');
 const story=getGame(s);
 s=move(s,'map-open');s=move(s,'route-pick',1);assert.equal(getGame(s),story);assert.equal(s.replay,null);
 s=move(s,'restart');assert.equal(getGame(s).stage,0);assert.deepEqual(s.cleared,[0,1]);
});
