import test from 'node:test';
import assert from 'node:assert/strict';
import {LEVELS} from '../levels.mjs';
import {illustration} from '../art.mjs';
import {evaluateGoals,traceSegments,traceInterceptions} from '../engine.mjs';
const l=LEVELS[12];
const draw=s=>illustration(l,s,evaluateGoals(l,s),traceSegments(l,s),traceInterceptions(l,s));
test('polished standalone control art uses distinct local bitmap files for game states',()=>{
 const start=draw({directions:['N','N'],closed:[true,false],mirrorSlants:['back']});
 const done=draw({directions:['E','E'],closed:[false,true],mirrorSlants:['slash']});
 for(const c of ['lamp.png','awning-open.png','awning-closed.png'])assert.match(start,new RegExp('<image[^>]*props/'+c));
 assert.match(start,/props\/mirror-rest.png/);assert.doesNotMatch(start,/props\/mirror-bright.png/);
 assert.match(done,/props\/mirror-bright.png/);assert.match(done,/data-lamp-direction="E"/);
 assert.match(start,/data-awning-state="closed"/);assert.match(done,/data-light-stop="E"/);
});
