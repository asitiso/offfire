import test from 'node:test';
import assert from 'node:assert/strict';
import {LEVELS} from '../levels.mjs';
import {createInitialState, applyAction, traceLight, evaluateGoals, createSession, dispatch} from '../engine.mjs';
const dirs=['N','E','S','W'];
const states=[4,8,32,64,128,8,32,128,8,16,64,32,128,1024];
const solutions=[{directions:['E'],closed:[]},{directions:['E'],closed:[true]},{directions:['E','S'],closed:[true]},{directions:['E','S'],closed:[false,true]},{directions:['E','S','W'],closed:[true]},{directions:['E'],closed:[],mirrorSlants:['back']},{directions:['N'],closed:[false],mirrorSlants:['slash','back']},{directions:['E','W'],closed:[false],mirrorSlants:['slash','back']},{directions:['E'],closed:[false]},{directions:['E'],closed:[false],mirrorSlants:['slash']},{directions:['E','W'],closed:[false],mirrorSlants:['slash']},{directions:['E','S'],closed:[false]},{directions:['E','E'],closed:[false,true],mirrorSlants:['slash']},{directions:['E','N','E'],closed:[false,true],mirrorSlants:['slash','slash']}];
for(const [i,l] of LEVELS.entries()){
 test('stage '+(i+1)+': initial incomplete; unique exact answer out of '+states[i],()=>{
  assert.equal(evaluateGoals(l,createInitialState(l)).solved,false);
  const combos=(n,values)=>n?combos(n-1,values).flatMap(a=>values.map(v=>[...a,v])):[[]];
  const all=combos(l.lamps.length,dirs).flatMap(directions=>combos(l.awnings.length,[false,true]).flatMap(closed=>l.mirrors?.length?combos(l.mirrors.length,['slash','back']).map(mirrorSlants=>({directions,closed,mirrorSlants})):[{directions,closed}]));
  assert.equal(all.length,states[i]);
  assert.deepEqual(all.filter(s=>evaluateGoals(l,s).solved),[solutions[i]]);
 });
}
test('rotates once and immutably, including W→N',()=>{
 const l=LEVELS[0], s=createInitialState(l);
 let t=s;for(const d of ['E','S','W','N']){t=applyAction(l,t,{kind:'lamp',index:0});assert.equal(t.directions[0],d)}
 assert.deepEqual(s.directions,['N']);assert.equal(applyAction(l,s,{kind:'lamp',index:4}),s);
});
test('open awning lets light through; closed awning excludes its own tile and tiles behind it',()=>{
 const l=LEVELS[1], s=createInitialState(l);
 assert.deepEqual([...traceLight(l,s)],['3,2','3,3','3,4','3,5']);
 assert.deepEqual([...traceLight(l,applyAction(l,s,{kind:'awning',index:0}))],['3,2','3,3']);
});
test('crossed beams continue, overlap counts once; no stale light after rotation',()=>{
 const l=LEVELS[2], a=traceLight(l,solutions[2]);
 assert.equal(a.has('3,3'),true);assert.equal(a.has('5,3'),true);
 assert.equal(a.size,5);
 assert.equal(a.has('1,5'),false);assert.equal(a.has('3,5'),false);
});
test('undo hides clear, invalid advance is a no-op, reset clears history, final restarts',()=>{
 let s=createSession();const go=(kind,index=0)=>s=dispatch(s,{kind,index});
 assert.equal(dispatch(s,{kind:'next'}),s);
 go('lamp');assert.equal(s.result.solved,true);go('undo');assert.equal(s.result.solved,false);
 go('lamp');go('reset');assert.equal(s.history.length,0);assert.equal(s.result.solved,false);
 go('lamp');go('next');assert.equal(s.stage,1);assert.equal(s.history.length,0);
 go('awning');go('next');assert.equal(s.stage,2);
 go('lamp');go('lamp',1);go('awning');assert.equal(s.result.solved,true);
 go('next');assert.equal(s.stage,3);
 go('lamp');go('lamp',1);go('awning');go('awning',1);assert.equal(s.result.solved,true);
 go('next');assert.equal(s.stage,4);
 go('lamp');go('lamp',1);go('lamp',2);go('awning');assert.equal(s.result.solved,true);
 go('next');assert.equal(s.stage,5);go('lamp');go('mirror');assert.equal(s.result.solved,true);
 go('next');assert.equal(s.stage,6);go('mirror');go('mirror',1);go('awning');assert.equal(s.result.solved,true);
 go('next');assert.equal(s.stage,7);
 go('lamp');go('lamp',1);go('lamp',1);go('lamp',1);go('mirror');go('mirror',1);go('awning');
 assert.equal(s.result.solved,true);
 go('next');assert.equal(s.stage,8);go('lamp');go('awning');assert.equal(s.result.solved,true);
 go('next');assert.equal(s.stage,9);go('lamp');go('mirror');go('awning');assert.equal(s.result.solved,true);
 go('next');assert.equal(s.stage,10);go('lamp');go('lamp',1);go('lamp',1);go('mirror');go('awning');assert.equal(s.result.solved,true);
 go('next');assert.equal(s.stage,11);go('lamp');go('lamp',1);go('awning');assert.equal(s.result.solved,true);
 go('next');assert.equal(s.stage,12);go('lamp');go('lamp',1);go('awning');go('awning',1);go('mirror');assert.equal(s.result.solved,true);
 go('next');assert.equal(s.stage,13);go('lamp');go('lamp',1);go('lamp',2);go('awning');go('awning',1);go('mirror');go('mirror',1);assert.equal(s.result.solved,true);
 go('next');assert.equal(s.ending,true);go('restart');assert.equal(s.stage,0);assert.equal(s.ending,false);
});
test('shutter impact distinguishes a blocked beam from a shutter simply closed in darkness',async()=>{
 const {traceInterceptions}=await import('../engine.mjs');
 assert.deepEqual(traceInterceptions(LEVELS[1],createInitialState(LEVELS[1])),[[]]);
 assert.deepEqual(traceInterceptions(LEVELS[1],solutions[1]),[['E']]);
 assert.deepEqual(traceInterceptions(LEVELS[1],{directions:['N'],closed:[true]}),[[]]);
 assert.deepEqual(traceInterceptions(LEVELS[2],solutions[2]),[['E']]);
 const adjacent={...LEVELS[1],lamps:[{row:3,col:3,direction:'E'}]};
 assert.deepEqual(traceInterceptions(adjacent,solutions[1]),[['E']]);
});

test('two beams can stop at different edges of the same awning',async()=>{
 const {traceInterceptions}=await import('../engine.mjs');
 assert.deepEqual(traceInterceptions(LEVELS[4],solutions[4]),[['E','S']]);
});

test('mirror turns light without lighting a diagonal shortcut',async()=>{
 const {traceSegments}=await import('../engine.mjs');
 assert.deepEqual([...traceLight(LEVELS[5],solutions[5])],['3,2','3,3','4,3','5,3']);
 assert.deepEqual(traceSegments(LEVELS[5],solutions[5])[0].map(({direction,end,atMirror})=>[direction,end,atMirror]),[['E',[3,3],true],['S',[5,3],false]]);
});
test('four mirrors in a loop terminate after visiting each directional cell once',()=>{
 const l={lamps:[{row:1,col:2,direction:'E'}],awnings:[],mirrors:[{row:1,col:3,slant:'back'},{row:3,col:3,slant:'slash'},{row:3,col:1,slant:'back'},{row:1,col:1,slant:'slash'}]};
 const tiles=traceLight(l,createInitialState(l));assert.equal(tiles.size,8);assert.equal(tiles.has('2,2'),false);
});

test('greenhouse route reaches three targets but no protected plants or windows',async()=>{
 const {traceSegments}=await import('../engine.mjs');
 const l=LEVELS[7],s=solutions[7];
 assert.deepEqual(traceSegments(l,s)[0].map(o=>o.direction),['E','N','W']);
 const result=evaluateGoals(l,s);assert.deepEqual(result.signs,[true,true,true]);assert.deepEqual(result.dark,[true,true]);
});

test('fixed splitter continues straight and branches right, independently of a blocked branch',async()=>{
 const {traceSegments,traceInterceptions}=await import('../engine.mjs');
 const l=LEVELS[8], closed={directions:['E'],closed:[true]}, open=solutions[8];
 assert.deepEqual([...traceLight(l,closed)],['3,2','3,3','3,4','3,5']);
 assert.deepEqual(traceInterceptions(l,closed),[['S']]);assert.equal(evaluateGoals(l,closed).solved,false);
 assert.deepEqual(traceSegments(l,open)[0].map(o=>o.direction).sort(),['E','E','S']);
 assert.equal(traceLight(l,open).has('5,3'),true);assert.equal(traceLight(l,open).has('4,4'),false);
});
test('splitters in a closed mirror circuit terminate per cell and direction',async()=>{
 const {traceSegments}=await import('../engine.mjs');
 const l={lamps:[{row:1,col:2,direction:'E'}],awnings:[],splitters:[{row:1,col:4}],mirrors:[{row:1,col:5,slant:'back'},{row:5,col:5,slant:'slash'},{row:5,col:1,slant:'back'},{row:1,col:1,slant:'slash'}]};
 const s=createInitialState(l),tiles=traceLight(l,s);
 assert.equal(tiles.has('4,4'),true);assert.equal(tiles.has('3,3'),false);
 assert.ok(traceSegments(l,s)[0].length<14);
});

test('station capstone needs both the mirror turn and the open awning',()=>{
 const l=LEVELS[9],s=solutions[9];
 assert.deepEqual(evaluateGoals(l,s).signs,[true,true]);assert.deepEqual(evaluateGoals(l,s).dark,[true,true]);
 const wrongMirror=evaluateGoals(l,{...s,mirrorSlants:['back']});
 assert.deepEqual(wrongMirror.signs,[false,true]);assert.deepEqual(wrongMirror.dark,[true,false]);
 const shut=evaluateGoals(l,{...s,closed:[true]});
 assert.deepEqual(shut.signs,[true,false]);assert.equal(shut.solved,false);
});

test('night market routes two beams independently and has one solution',()=>{
 const l=LEVELS[10];
 assert.equal(l?.title,'등불 밤시장');
 const options=dirs.flatMap(a=>dirs.flatMap(b=>[false,true].flatMap(closed=>['slash','back'].map(slant=>({directions:[a,b],closed:[closed],mirrorSlants:[slant]})))));
 const s={directions:['E','W'],closed:[false],mirrorSlants:['slash']};
 assert.equal(options.length,64);
 assert.deepEqual(options.filter(q=>evaluateGoals(l,q).solved),[s]);
 assert.deepEqual(evaluateGoals(l,{...s,closed:[true]}).signs,[true,false,true]);
 assert.deepEqual(evaluateGoals(l,{...s,mirrorSlants:['back']}).signs,[true,true,false]);
 assert.deepEqual(evaluateGoals(l,s).dark,[true,true]);
});

test('rooftop activates the second splitter, then reaches the first from the east',async()=>{
 const l=LEVELS[11];assert.equal(l?.title,'첫빛 옥상정원');
 const s={directions:['E','S'],closed:[false]};
 const {traceSegments}=await import('../engine.mjs');
 const beams=traceSegments(l,s);
 for(const [i,expected] of [[0,[['E','3,3'],['E','3,5']]],[1,[['S','3,5'],['W','3,3']]]]){
  assert.deepEqual(beams[i].filter(b=>b.atMirror).map(b=>[b.direction,b.end.join(',')]),expected);
 }
 assert.deepEqual(evaluateGoals(l,s).signs,[true,true,true]);
 assert.deepEqual(evaluateGoals(l,s).dark,[true,true]);
 assert.deepEqual(evaluateGoals(l,{...s,closed:[true]}).signs,[true,false,true]);
 assert.deepEqual(evaluateGoals(l,{...s,directions:['E','E']}).signs,[true,true,false]);
});

test('lighthouse has two opposing awning requirements and a unique mirror turn',()=>{
 const l=LEVELS[12];assert.equal(l?.title,'안개 등대');
 const s={directions:['E','E'],closed:[false,true],mirrorSlants:['slash']};
 assert.deepEqual(evaluateGoals(l,s).signs,[true,true,true]);
 assert.deepEqual(evaluateGoals(l,s).dark,[true,true]);
 const bothClosed=evaluateGoals(l,{...s,closed:[true,true]});
 assert.deepEqual(bothClosed.signs,[true,false,true]);assert.equal(bothClosed.solved,false);
 const bothOpen=evaluateGoals(l,{...s,closed:[false,false]});
 assert.deepEqual(bothOpen.dark,[true,false]);assert.equal(bothOpen.solved,false);
 const wrong=evaluateGoals(l,{...s,mirrorSlants:['back']});
 assert.deepEqual(wrong.dark,[false,true]);assert.deepEqual(wrong.signs,[false,true,true]);
});

test('watermill uses two successive reflections, a branch, and a shielded third lamp',()=>{
 const l=LEVELS[13];assert.equal(l?.title,'새벽 물레방앗간');
 const q={directions:['E','N','E'],closed:[false,true],mirrorSlants:['slash','slash']};
 assert.deepEqual(evaluateGoals(l,q).signs,[true,true,true,true]);assert.deepEqual(evaluateGoals(l,q).dark,[true,true]);
 const change=(k,v)=>evaluateGoals(l,{...q,[k]:v});
 assert.deepEqual(change('mirrorSlants',['slash','back']).signs,[false,true,true,true]);
 assert.deepEqual(change('closed',[true,true]).signs,[true,true,false,true]);
 assert.deepEqual(change('closed',[false,false]).dark,[false,true]);
 assert.deepEqual(change('directions',['E','N','N']).signs,[true,true,true,false]);
});
