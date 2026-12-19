// Raster proof from production medallions and actual route labels, not a browser screenshot.
const sharp=require('sharp'),path=require('node:path'),fs=require('node:fs/promises');
(async()=>{
const {routeMedal}=await import('../route-art.mjs');
const {LEVELS}=await import('../levels.mjs');
const mods=Array.from({length:LEVELS.length+1},(_,i)=>routeMedal(i,i===LEVELS.length?'locked':'clear'));
const sheet='<svg xmlns="http://www.w3.org/2000/svg" width="686" height="120" viewBox="0 0 686 120"><title>골목 지도 에셋 모음</title><rect width="686" height="120" rx="12" fill="#28213c"/>'+mods.map((a,i)=>a.replace('<svg ','<svg x="'+(15+i*47)+'" y="25" width="43" height="43" ')).join('')+mods.map((_,i)=>'<text x="'+(36.5+i*47)+'" y="85" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#e7cbb5">'+(i===LEVELS.length?'?':i+1)+'</text>').join('')+'</svg>';
await fs.writeFile(path.join(__dirname,'../assets/route-medallions.svg'),sheet);
const panels=[];
for(const [j,w,current] of [[0,320,5],[1,360,10]]){
 const h=77+LEVELS.length*56+13,layer=[];
 const survey=await sharp(path.join(__dirname,'../assets/route-survey.svg')).resize(w-24,LEVELS.length*56,{fit:'fill'}).png().toBuffer();
 layer.push({input:survey,left:12,top:77});
 let rowArt='';
 LEVELS.forEach((l,i)=>{
  const x=i%2?w-186:26,y=82+i*55,st=i===current?'current':i<current?'clear':'locked',name=st==='locked'?'아직 열리지 않은 골목':l.title;
  rowArt+=routeMedal(i,st).replace('<svg ','<svg x="'+x+'" y="'+y+'" width="44" height="44" ')+'<rect x="'+(x+47)+'" y="'+(y+7)+'" width="'+(st==='locked'?109:104)+'" height="31" rx="7" fill="#281f3b"/>'+
    '<text x="'+(x+51)+'" y="'+(y+20)+'" fill="'+(st==='current'?'#ffdda3':'#e6d5df')+'" font-family="Noto Sans CJK KR, sans-serif" font-weight="700" font-size="11">'+String(i+1).padStart(2,'0')+' '+name+'</text>'+
    '<text x="'+(x+51)+'" y="'+(y+32)+'" fill="#ddc3d5" font-family="Noto Sans CJK KR, sans-serif" font-size="8.6">'+({current:'이어서',clear:'다시 하기',locked:'잠김'}[st])+'</text>';
 });
 const zig=LEVELS.map((_,i)=>(i?'L':'M')+(w/2+(i%2?26:-26))+' '+(104+i*55)).join(' ');
 const layerSvg='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'"><text x="'+w/2+'" y="39" text-anchor="middle" fill="#ffe0b4" font-family="Noto Sans CJK KR, sans-serif" font-weight="700" font-size="24">골목 지도</text><text x="'+w/2+'" y="62" text-anchor="middle" fill="#dfc0cb" font-family="Noto Sans CJK KR, sans-serif" font-size="11">'+w+'px · '+current+' / 12 점등</text><path d="'+zig+'" fill="none" stroke="#c8a2b5" stroke-opacity=".69" stroke-dasharray="2 5"/>'+rowArt+'</svg>';
 layer.push({input:Buffer.from(layerSvg),left:0,top:0});
 const panel=await sharp({create:{width:w,height:h,channels:3,background:'#21192f'}}).composite(layer).png().toBuffer();
 panels.push({input:panel,left:j?328:0,top:0});
}
await sharp({create:{width:688,height:77+LEVELS.length*56+13,channels:3,background:'#1a1428'}}).composite(panels).webp({quality:92}).toFile(path.join(__dirname,'../../AlleyLights-v0.21-route.webp'));
})().catch(e=>{console.error(e);process.exitCode=1});
