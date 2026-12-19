const sharp=require('sharp'),fs=require('node:fs'),path=require('node:path');
(async()=>{
 const base=path.resolve(__dirname,'..'),{LEVELS}=await import('../levels.mjs');
 const {illustration}=await import('../art.mjs'),{createInitialState,evaluateGoals,traceSegments,traceInterceptions}=await import('../engine.mjs');
 const l=LEVELS[13],cases=[createInitialState(l),{directions:['E','N','E'],closed:[false,true],mirrorSlants:['slash','slash']}],layers=[];
 const top=Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="688" height="134"><rect width="688" height="134" fill="#241e34"/><g text-anchor="middle" font-family="Noto Sans CJK KR" font-size="13" fill="#e7d1c2"><text x="160" y="120">물레방아 · 불 꺼짐</text><text x="508" y="120">물레방아 · 점등</text></g></svg>');
 layers.push({input:top,left:0,top:0});
 for(const [i,w,h,left] of [[0,320,600,0],[1,360,660,328]]){
  const s=cases[i],n=w-28;
  const asset=path.join(base,'assets/props/mill-wheel-'+(i?'on':'off')+'.png');
  const sprite=await sharp(asset).resize(105,105).png().toBuffer();
  layers.push({input:sprite,left:left+Math.round((w-105)/2),top:4});
  let board=illustration(l,s,evaluateGoals(l,s),traceSegments(l,s),traceInterceptions(l,s));
  board=board.replace(/href="\.\/assets\/props\/([^"]+)"/g,(_,f)=>'href="data:image/png;base64,'+fs.readFileSync(path.join(base,'assets','props',f)).toString('base64')+'"');
  const layer=await sharp(Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="500" height="500" viewBox="0 0 500 500">'+board+'</svg>')).resize(n,n).png().toBuffer();
  const goals=[...l.signs,...l.dark].map((x,j)=>{
   const cell=(w-26)/3,k=14+(j%3)*cell,y=90+Math.floor(j/3)*42;
   return '<rect x="'+k+'" y="'+y+'" width="'+(cell-4)+'" height="38" rx="7" fill="#29233d" opacity=".9"/><text x="'+(k+7)+'" y="'+(y+23)+'" fill="'+(j<4?'#ffdb9c':'#d5c9e1')+'" font-family="Noto Sans CJK KR" font-size="11">'+(j<4?'✦ ':'☾ ')+x.name+'</text>';
  }).join('');
  const label=Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="176"><defs><linearGradient id="title-fade" x2="0%" y2="100%"><stop stop-color="#21182e" stop-opacity=".72"/><stop offset="1" stop-color="#21182e" stop-opacity="0"/></linearGradient></defs><rect width="'+w+'" height="90" fill="url(#title-fade)"/><g text-anchor="middle" font-family="Noto Sans CJK KR"><text x="'+w/2+'" y="45" font-size="25" font-weight="700" fill="#ffdeab">새벽 물레방앗간</text><text x="'+w/2+'" y="70" font-size="12" fill="#ecd1db">'+w+'px · '+(i?'점등 후':'시작 상태')+'</text></g>'+goals+'</svg>');
  const panel=await sharp(path.join(base,'assets/dawn-watermill.webp')).resize(w,h,{fit:'cover'}).composite([{input:layer,left:14,top:Math.round((h-n)/2)+48},{input:label,left:0,top:0}]).png().toBuffer();
  layers.push({input:panel,left,top:138});
 }
 await sharp({create:{width:688,height:798,channels:3,background:'#191426'}}).composite(layers).webp({quality:92}).toFile(path.join(base,'..','AlleyLights-v0.21-dawn-watermill.webp'));
})().catch(e=>{console.error(e);process.exitCode=1});
