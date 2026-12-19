const sharp=require('sharp'),fs=require('node:fs'),path=require('node:path');
const {pathToFileURL}=require('node:url');
(async()=>{
 const base=path.resolve(__dirname,'..');
 const previous=process.argv[2]?path.resolve(process.argv[2]):null;
 const modules=async dir=>Promise.all(['levels','art','engine'].map(n=>import(pathToFileURL(path.join(dir,n+'.mjs')).href)));
 const images=['bakery-front-off','bakery-front-on','bakery-cat-alert','bakery-cat-asleep'];
 const labels=['빵집 · 불 꺼짐','빵집 · 점등','고양이 · 깸','고양이 · 잠'];
 const layers=[],strip='<svg xmlns="http://www.w3.org/2000/svg" width="688" height="132"><rect width="688" height="132" fill="#272036"/>'+labels.map((x,i)=>'<text x="'+(86+172*i)+'" y="117" text-anchor="middle" font-size="13" fill="#f5dccf" font-family="Noto Sans CJK KR">'+x+'</text>').join('')+'</svg>';
 layers.push({input:Buffer.from(strip),left:0,top:0});
 for(let i=0;i<images.length;i++){
  layers.push({input:await sharp(path.join(base,'assets/props/'+images[i]+'.png')).resize(105,105).png().toBuffer(),left:34+i*172,top:0});
 }
 for(const [i,w,height,left] of [[0,320,635,0],[1,360,680,328]]){
  const dir=i===0&&previous?previous:base;
  const [{LEVELS},{illustration},{createInitialState,evaluateGoals,traceSegments,traceInterceptions}]=await modules(dir);
  const n=w-28,l=LEVELS[0],s=createInitialState(l);
  const raw=illustration(l,s,evaluateGoals(l,s),traceSegments(l,s),traceInterceptions(l,s)).replace(/href="\.\/assets\/props\/([^"]+)"/g,(_,f)=>'href="data:image/png;base64,'+fs.readFileSync(path.join(dir,'assets','props',f)).toString('base64')+'"');
  const board=await sharp(Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="500" height="500" viewBox="0 0 500 500">'+raw+'</svg>')).resize(n,n).png().toBuffer();
  const x=14+n*.312,y=Math.round((height-n)/2)+22,guideY=y+n*.505+31;
  const guide='<g><path d="M'+x+' '+(guideY-9)+'v-10" stroke="#e5ba9c" stroke-width="1.2"/><rect x="'+(x-39)+'" y="'+(guideY-9)+'" width="78" height="22" rx="9" fill="#47324c" stroke="#e4bf9a"/><text x="'+x+'" y="'+(guideY+6)+'" text-anchor="middle" font-family="Noto Sans CJK KR" font-size="11" fill="#ffe3bb">조명 돌리기</text></g>';
  const mark=i?'v0.22 · 입체 배경':'v0.21 · 이전 배경';
  const text=Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+height+'"><defs><linearGradient id="top" x2="0%" y2="100%"><stop stop-color="#21182b" stop-opacity=".78"/><stop offset="1" stop-color="#21182b" stop-opacity="0"/></linearGradient></defs><rect width="'+w+'" height="100" fill="url(#top)"/><g text-anchor="middle" font-family="Noto Sans CJK KR"><text x="'+w/2+'" y="40" font-size="23" font-weight="700" fill="#ffe1b1">빵집과 고양이</text><text x="'+w/2+'" y="66" font-size="12" fill="#efcbd4">'+w+'px · '+(previous?mark:'v0.22')+'</text></g>'+guide+'</svg>');
  const bg=i===0&&previous?'bakery-lane-night.svg':'bakery-opening.webp';
  const frame=await sharp(path.join(dir,'assets',bg)).resize(w,height,{fit:'cover'}).composite([{input:board,left:14,top:y},{input:text,left:0,top:0}]).png().toBuffer();
  layers.push({input:frame,left,top:136});
 }
 await sharp({create:{width:688,height:816,channels:3,background:'#1c162d'}}).composite(layers).webp({quality:92}).toFile(path.join(base,'../AlleyLights-v0.22-bakery-opening.webp'));
})().catch(e=>{console.error(e);process.exitCode=1});
