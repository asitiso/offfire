const sharp=require('sharp'),fs=require('node:fs'),path=require('node:path');
(async()=>{
 const basedir=path.resolve(__dirname,'..'), {LEVELS}=await import('../levels.mjs');
 const {illustration}=await import('../art.mjs'),{createInitialState,evaluateGoals,traceSegments,traceInterceptions}=await import('../engine.mjs');
 const files=['lamp.png','awning-open.png','awning-closed.png','mirror-rest.png','mirror-bright.png'];
 const images=Object.fromEntries(files.map(f=>[f,fs.readFileSync(path.join(basedir,'assets','props',f))]));
 const l=LEVELS[12],board=[createInitialState(l),{directions:['E','E'],closed:[false,true],mirrorSlants:['slash']}];
 const layout=[[320,588,0],[360,630,328]],layers=[];
 for(let i=0;i<2;i++){
  const [w,h,left]=layout[i],s=board[i],size=w-28;
  let art=illustration(l,s,evaluateGoals(l,s),traceSegments(l,s),traceInterceptions(l,s)).replace(/href="\.\/assets\/props\/([^"]+)"/g,(_,f)=>'href="data:image/png;base64,'+images[f].toString('base64')+'"');
  const pieces=await sharp(Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="500" height="500" viewBox="0 0 500 500">'+art+'</svg>')).resize(size,size).png().toBuffer();
  const title=i?'360px · 점등 후':'320px · 시작 상태';
  const label=Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="92"><text x="'+w/2+'" y="39" text-anchor="middle" font-family="Noto Sans CJK KR" font-size="23" fill="#ffe2b1">안개 등대</text><text x="'+w/2+'" y="65" text-anchor="middle" font-family="Noto Sans CJK KR" font-size="12" fill="#e5c6cf">'+title+'</text></svg>');
  const b=await sharp(path.join(basedir,'assets','fog-lighthouse.svg')).resize(w,h).ensureAlpha().composite([{input:pieces,left:14,top:Math.round((h-size)/2)+18},{input:label,left:0,top:0}]).png().toBuffer();
  layers.push({input:b,left,top:150});
 }
 const names=['황동 조명','차양 열림','차양 닫힘','거울 평상시','거울 점등'];
 const label='<svg xmlns="http://www.w3.org/2000/svg" width="688" height="146"><rect width="688" height="146" fill="#2a2338"/>'+names.map((n,i)=>'<text x="'+(68+i*137)+'" y="131" text-anchor="middle" font-family="Noto Sans CJK KR" font-size="13" fill="#f1dece">'+n+'</text>').join('')+'</svg>';
 layers.unshift({input:Buffer.from(label),top:0,left:0});
 for(let i=0;i<files.length;i++)layers.push({input:await sharp(images[files[i]]).resize(110,110).png().toBuffer(),top:6,left:13+i*137});
 await sharp({create:{width:688,height:780,channels:3,background:'#1b182b'}}).composite(layers).webp({quality:92}).toFile(path.join(basedir,'..','AlleyLights-v0.18-control-art.webp'));
})().catch(e=>{console.error(e);process.exitCode=1});
