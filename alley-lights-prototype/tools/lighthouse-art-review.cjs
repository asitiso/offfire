// Standalone artwork proof, not a browser screenshot. Sharp is only a review dependency.
const sharp=require('sharp'),path=require('node:path');
(async()=>{
const {illustration}=await import('../art.mjs');
const {LEVELS}=await import('../levels.mjs');
const {evaluateGoals,traceSegments,traceInterceptions,createInitialState}=await import('../engine.mjs');
const l=LEVELS[12];
const coords=[[320,620],[360,680]];
const states=[createInitialState(l),{directions:["E","E"],closed:[false,true],mirrorSlants:["slash"]}];
const panels=[];
for(let i=0;i<2;i++){
 const [width,height]=coords[i],s=states[i],n=width-28;
 const bg=await sharp(path.join(__dirname,'../assets/fog-lighthouse.svg')).resize(width,height,{fit:'cover'}).png().toBuffer();
 const layer=await sharp(Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="500" height="500" viewBox="0 0 500 500">'+illustration(l,s,evaluateGoals(l,s),traceSegments(l,s),traceInterceptions(l,s))+'</svg>')).resize(n,n).png().toBuffer();
 const label=Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="'+width+'" height="100"><text x="'+width/2+'" y="48" font-family="Noto Sans CJK KR, sans-serif" text-anchor="middle" fill="#ffdfb2" font-size="25" font-weight="700">안개 등대</text><text x="'+width/2+'" y="76" font-family="Noto Sans CJK KR, sans-serif" text-anchor="middle" fill="#e3bac5" font-size="12">'+width+'px · '+(i?'점등 후':'시작 상태')+'</text></svg>');
 const panel=await sharp(bg).composite([{input:layer,top:Math.round((height-n)/2)+20,left:14},{input:label,top:0,left:0}]).png().toBuffer();
 panels.push({input:panel,left:i?328:0,top:0});
}
await sharp({create:{width:688,height:680,channels:3,background:'#1b172a'}}).composite(panels).webp({quality:91}).toFile(path.join(__dirname,'../../AlleyLights-v0.17-lighthouse.webp'));
})().catch(e=>{console.error(e);process.exitCode=1});
