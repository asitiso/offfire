import test from 'node:test';
import assert from 'node:assert/strict';
import {routeMedal} from '../route-art.mjs';

test('all campaign places have their own shapes while locked medallions stay identical',()=>{
 const badges=Array.from({length:14},(_,i)=>routeMedal(i,'clear'));
 assert.equal(new Set(badges.map(a=>a.replace(/data-route-medal="\d+"/,'id'))).size,14);
 assert.equal(routeMedal(0,'locked'),routeMedal(13,'locked'));
 assert.match(routeMedal(4,'locked'),/data-route-medal="mist"/);
 assert.notEqual(routeMedal(5,'current'),routeMedal(5,'clear'));
});
