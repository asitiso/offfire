import {LEVELS} from './levels.mjs';
import {lighthouseSprite} from './lighthouse-art.mjs';
import {rooftopSprite} from './rooftop-art.mjs';
import {marketSprite} from './market-art.mjs';
import {stationSprite} from './station-art.mjs';
import {harborObject,splitterArt} from './harbor-art.mjs';
import {gardenSign} from './garden-art.mjs';
export const at=(row,col)=>[62+(col-1)*94,62+(row-1)*94];
const wrap=(row,col,s)=>{const [x,y]=at(row,col);return '<g transform="translate('+x+' '+y+')">'+s+'</g>'};
const defs='<defs><linearGradient id="stones" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#4b3b59"/><stop offset="1" stop-color="#302941"/></linearGradient><radialGradient id="pool"><stop stop-color="#ffd078" stop-opacity=".52"/><stop offset="1" stop-color="#ffb768" stop-opacity="0"/></radialGradient><pattern id="brick" width="43" height="21" patternUnits="userSpaceOnUse"><path d="M0 1h42M0 12h42M12 1v11m16 0v9" stroke="#d5a9ba" opacity=".13" fill="none"/></pattern><radialGradient id="blend"><stop offset=".58" stop-color="white"/><stop offset="1" stop-color="white" stop-opacity="0"/></radialGradient><mask id="street-edge"><rect width="500" height="500" fill="url(#blend)"/></mask></defs>';
const setDressing={
 mirror:'<path d="M28 14h13v17H28z" fill="#d3d9ea" stroke="#795c7b" stroke-width="1.4"/><path d="m30 28 9-10m-7 11 7-7" stroke="#f6edff" stroke-width="1.4"/>',
 stars:'<path d="M30 16l11-5 3 5-11 5zm7 2-3 11m4-10 5 8" fill="none" stroke="#e6cca4" stroke-width="2" stroke-linecap="round"/>',
 post:'<rect x="31" y="13" width="13" height="19" rx="3" fill="#a65d73" stroke="#42324d"/><path d="M34 19h7m-7 5h7m-9 8v4m11-4v4" stroke="#edd0b6" stroke-width="1.2"/>',
 tea:'<path d="M28 21h12v6q-6 8-12 0zM40 22q8 2 0 5m-11-10q-3-4 1-7m5 6q-2-3 1-6" fill="none" stroke="#d5d5a8" stroke-width="1.5"/>',
 cinema:'<path d="M-33-13h-6v13h5m1-13h66m2 13h4v-13h-6" fill="none" stroke="#f1b478" stroke-dasharray="1 3" stroke-linecap="round" stroke-width="2"/><circle cx="32" cy="27" r="5" fill="none" stroke="#dab592"/><path d="m30 25 4 2-4 2z" fill="#dab592"/>',
 bakery:'<path d="M-37 21h6v11h-6z" fill="#5e5146"/><path d="M-36 22q-10-12-2-15 7 5 4 15m1-3q4-14 10-10-2 9-10 10" fill="#94a58b"/><path d="M-23 22q3-4 7 0" fill="none" stroke="#ffcf9d" stroke-width="2"/>',
 book:'<path d="M26 15h11l5 18H22Z" fill="#392e45" stroke="#ba8f83"/><path d="M28 22h7m-8 4h8" stroke="#d9d2b1" stroke-width="1"/><path d="M-23 19v9m4-9v9m4-9v9" stroke="#e4a59a" stroke-width="1.4"/>',
 flower:'<path d="M-42 23h10l-1 10h-8Z" fill="#8f6b6b"/><path d="M-37 23v-12m0 12-5-9m5 7 5-10" stroke="#99ad8e" stroke-width="1.5"/><circle cx="-37" cy="11" r="3" fill="#eea3ab"/><circle cx="-31" cy="11" r="2.5" fill="#ffd392"/>'
};
function building(style,label,on){
 const ca={mirror:['#a27c99','#47344f','#c898b3'],stars:['#7775a0','#33314d','#a1a8ca'],post:['#737e9f','#28324f','#a1a9cb'],tea:['#83946e','#384233','#aec492'],cinema:['#a67a54','#4b303e','#d4a474'],bakery:['#bc756e','#511e38','#e78c76'],book:['#658986','#1e424a','#80afa2'],flower:['#a66a90','#4d294f','#cb89a2']}[style];
 const ink=on?'#ffdc9a':'#b6a0b2', win=on?'#f6ae64':'#40354c';
 const name={bakery:'달빵집',book:'별책방',flower:'꽃그늘',mirror:'달빛 거울점',stars:'별빛 전망대',post:'빗소리 우체국',tea:'달찻집',cinema:'새벽 극장'}[style];
 return (on?'<ellipse cy="22" rx="63" ry="55" fill="url(#pool)"/>':'')+
 '<ellipse cy="34" rx="43" ry="10" fill="#1b172c" opacity=".55"/><path d="M-38-17-29-34h57l13 17v45h-79Z" fill="'+ca[0]+'" stroke="#1e182d" stroke-width="3"/><path d="M-44-16-32-35h60l17 19Z" fill="'+ca[1]+'" stroke="#d29b98" stroke-width="1.6"/><rect x="-31" y="-16" width="62" height="18" rx="5" fill="'+(on?'#ffcd80':ca[1])+'"/><text x="0" y="-3" text-anchor="middle" font-size="10" font-family="sans-serif" font-weight="750" fill="'+(on?'#452736':ink)+'">'+name+'</text><path d="M-34 3h68l6 11h-80z" fill="'+ca[2]+'"/><path d="M-30 4h10l-3 10h-11zm19 0h10v10h-12zm20 0h12l3 10H10zm20 0h5l6 10h-8z" fill="#ffe5ba" opacity=".72"/><path d="M-27 17h31v13h-31zM11 17h14v15H11z" fill="'+win+'" stroke="'+ca[1]+'" stroke-width="2"/><path d="M-15 17v13m-12-6H4" stroke="'+ca[1]+'" stroke-width="1.4"/><path d="M-41 32h82l-5 4h-72z" fill="#876272"/>';
}
function cat(on){
 return '<ellipse cy="20" rx="37" ry="15" fill="#242037" opacity=".88"/><path d="M23 12Q43-11 47 3q3 11-18 16" fill="none" stroke="#c78871" stroke-width="6" stroke-linecap="round"/><ellipse cx="4" cy="8" rx="27" ry="15" fill="#ca8f78" stroke="#362337" stroke-width="2"/><path d="M-24 11q-16-9-8-23l-1-11 11 6 11-6 1 13q6 14-7 22Z" fill="#dfaa8a" stroke="#40283e" stroke-width="2"/><path d="M-4 1q6 7 3 17m10-17q6 7 3 16m8-13q5 6 2 12" fill="none" stroke="#9d665f" stroke-width="2.5"/>'+
 (on?'<circle cx="-24" cy="-3" r="2" fill="#3f2a3a"/><circle cx="-14" cy="-2" r="2" fill="#3f2a3a"/><path d="M26-20v9m0 5v1" stroke="#ffe3a1" stroke-width="2.4" stroke-linecap="round"/>':'<path d="M-27-3q3 4 6 0m4 1q3 4 6 0" fill="none" stroke="#533044" stroke-width="1.8" stroke-linecap="round"/><path d="M14-19h7l-7 7h7m6-17h6l-6 5h6" fill="none" stroke="#f2d1a9" stroke-width="1.5" stroke-linecap="round"/>');
}
function windowArt(on){
 return '<path d="M-33-34h66v69h-66z" fill="#62526a" stroke="#281e36" stroke-width="3"/><path d="M-27-28h54v52h-54z" rx="6" fill="'+(on?'#f5c68a':'#2d2847')+'"/><path d="M0-28v52M-27-2h54" stroke="#9d7584" stroke-width="2"/><path d="M-26-27q21 0 17 37l-17 4zm52 0q-21 0-17 37l17 4z" fill="#aa6e83" opacity=".75"/><path d="M-35 26h70v7h-70z" fill="#9b766f"/><path d="M-12 28q-4-12-12-12m6 12q10-9 16-9" fill="none" stroke="#97aa96" stroke-width="2"/>';
}
const propPNGs={
 bakeryOff:'./assets/props/bakery-front-off.png',bakeryOn:'./assets/props/bakery-front-on.png',
 catAlert:'./assets/props/bakery-cat-alert.png',catAsleep:'./assets/props/bakery-cat-asleep.png',

 'mill-wheel-off':'./assets/props/mill-wheel-off.png',
 'mill-wheel-on':'./assets/props/mill-wheel-on.png',
 'mill-post-off':'./assets/props/mill-post-off.png',
 'mill-post-on':'./assets/props/mill-post-on.png',
 'mill-grain-off':'./assets/props/mill-grain-off.png',
 'mill-grain-on':'./assets/props/mill-grain-on.png',
 'mill-landing-off':'./assets/props/mill-landing-off.png',
 'mill-landing-on':'./assets/props/mill-landing-on.png',
 'mill-cabin-off':'./assets/props/mill-cabin-off.png',
 'mill-cabin-on':'./assets/props/mill-cabin-on.png',
 'mill-nest-off':'./assets/props/mill-nest-off.png',
 'mill-nest-on':'./assets/props/mill-nest-on.png',

 lamp:'./assets/props/lamp.png',
 shopOff:'./assets/props/mirror-shop-off.png',shopOn:'./assets/props/mirror-shop-on.png',
 scopeOff:'./assets/props/telescope-off.png',scopeOn:'./assets/props/telescope-on.png',
 open:'./assets/props/awning-open.png',closed:'./assets/props/awning-closed.png',
 ready:'./assets/props/mirror-rest.png',reflecting:'./assets/props/mirror-bright.png'
};
function controlProp(name,size,x=-size/2,y=-size/2){
 return '<image x="'+x+'" y="'+y+'" width="'+size+'" height="'+size+'" href="'+propPNGs[name]+'"/>';
}
function mirrorShop(on){
 return (on?'<ellipse cy="6" rx="44" ry="38" fill="url(#pool)"/>':'')+
 '<g data-mirror-shop="'+(on?'on':'off')+'">'+controlProp(on?'shopOn':'shopOff',96,-48,-51)+
 '<rect x="-29" y="28" width="58" height="12" rx="5" fill="'+(on?'#ffdc9c':'#494058')+'"/>'+
 '<text y="36.5" text-anchor="middle" font-family="sans-serif" font-size="9" fill="'+(on?'#4e384a':'#f0e1e5')+'">달빛 거울점</text></g>';
}
function viewpointScope(on){
 return (on?'<ellipse cy="6" rx="43" ry="38" fill="url(#pool)"/>':'')+
 '<g data-viewpoint-scope="'+(on?'on':'off')+'">'+controlProp(on?'scopeOn':'scopeOff',108,-54,-59)+
 '<rect x="-31" y="28" width="62" height="12" rx="5" fill="'+(on?'#ffdc9c':'#41425b')+'"/>'+
 '<text y="36.5" text-anchor="middle" font-family="sans-serif" font-size="9" fill="'+(on?'#4e384a':'#f0e1e5')+'">별빛 전망대</text></g>';
}
const millNames={'mill-wheel':'물레방아','mill-post':'제방 등롱','mill-grain':'곡물 창고','mill-landing':'나룻터','mill-cabin':'잠든 초소','mill-nest':'새 둥지'};
function millProp(kind,on){
 const state=on?'on':'off';
 return (on?'<ellipse cy="4" rx="47" ry="40" fill="url(#pool)"/>':'')+
 '<g data-'+kind+'="'+state+'">'+controlProp(kind+'-'+state,96,-48,-52)+
 '<rect x="-30" y="27" width="60" height="12" rx="5" fill="'+(on?'#ffdfa6':'#414250')+'"/>'+
 '<text y="35.5" text-anchor="middle" font-family="sans-serif" font-size="9" fill="'+(on?'#493244':'#ece1e6')+'">'+millNames[kind]+'</text></g>';
}
function openingBakery(on){
 return (on?'<ellipse cy="5" rx="47" ry="42" fill="url(#pool)"/>':'')+
 '<g data-bakery-front="'+(on?'on':'off')+'">'+controlProp(on?'bakeryOn':'bakeryOff',106,-53,-57)+
 '<rect x="-33" y="28" width="66" height="12" rx="5" fill="'+(on?'#ffdfa0':'#4a3c55')+'"/>'+
 '<text y="36.5" text-anchor="middle" font-family="sans-serif" font-size="9" fill="'+(on?'#4b3445':'#f0e5e9')+'">달보드레 빵집</text></g>';
}
function openingCat(exposed){
 return '<g data-bakery-cat="'+(exposed?'alert':'asleep')+'">'+controlProp(exposed?'catAlert':'catAsleep',91,-45.5,-42)+
 (exposed?'<path d="M29-23v8m0 5v1" stroke="#ffe0a2" stroke-width="2.3" stroke-linecap="round"/>':'<path d="M28-21h7l-7 7h7m4-12h5l-5 5h5" stroke="#f4dab1" stroke-width="1.5" fill="none"/>')+'</g>';
}
function awning(closed){
 const state=closed?'closed':'open';
 return '<g data-awning-state="'+state+'"><ellipse cy="30" rx="37" ry="7" fill="#201829" opacity=".66"/>'+controlProp(state,95,-47.5,-43)+'</g>';
}
function lamp(dir){
 const angle={N:0,E:90,S:180,W:270}[dir];
 return '<g data-lamp-direction="'+dir+'"><ellipse cy="26" rx="22" ry="7" fill="#201829" opacity=".68"/><ellipse rx="40" ry="38" fill="url(#pool)"/>'+controlProp('lamp',80)+
 '<path transform="rotate('+angle+')" d="m0-36 8 11-8-2-8 2Z" fill="#ffe4aa" stroke="#56394e" stroke-width="1.5" stroke-linejoin="round"/></g>';
}
function impact(directions){
 const rotations={E:0,S:90,W:180,N:270};
 return directions.map(dir=>'<g data-light-stop="'+dir+'" transform="rotate('+rotations[dir]+')"><path d="M-44-28v56" fill="none" stroke="#eeb069" stroke-width="7" opacity=".25" stroke-linecap="round"/><path d="M-44-23v46" fill="none" stroke="#ffde9f" stroke-width="2.8" stroke-linecap="round"/><circle cx="-46" cy="-29" r="2" fill="#ffe6ac"/><circle cx="-46" cy="29" r="2" fill="#ffe6ac"/></g>').join('');
}
function mirrorSprite(slant,lit){
 const angle=slant==='slash'?-45:45;
 return '<g data-reflected="'+lit+'" data-mirror-slant="'+slant+'"><ellipse cy="23" rx="29" ry="8" fill="#20182d" opacity=".59"/>'+
 (lit?'<ellipse rx="44" ry="38" fill="url(#pool)" opacity=".78"/>':'')+
 '<path d="M-20 9v10l-9 8m49-18v10l9 8M-17 23h34" fill="none" stroke="#9b8998" stroke-width="3" stroke-linecap="round"/>'+
 '<g transform="rotate('+angle+')">'+controlProp(lit?'reflecting':'ready',84)+'</g></g>';
}
export function illustration(l,s,r,segments,stops=l.awnings.map(()=>[])){
 let out=defs+'<g mask="url(#street-edge)"'+(l===LEVELS[0]||l.mood==='stars'||l.mood==='watermill'?' opacity=".68"':'')+'><rect width="500" height="500" fill="url(#stones)"/><rect width="500" height="500" fill="url(#brick)"/><path d="M-40 378Q115 351 246 362T541 337m-581 52q155-25 286-16t295-25" fill="none" stroke="#c6a0a8" stroke-opacity=".20" stroke-width="1.5"/>';
 for(let y=0;y<5;y++)for(let x=0;x<5;x++){
  if((x+y)%2===0)out+='<rect x="'+(16+x*94)+'" y="'+(16+y*94)+'" width="92" height="92" rx="11" fill="#ad85a2" opacity=".045"/>';
 }
 out+='<path d="M16 54Q168 88 250 51T485 75M16 438q149-32 234 2t235-8" fill="none" stroke="#bc8fa6" stroke-opacity=".23" stroke-width="2"/>';
 const herbs=[[12,33],[478,164],[22,451],[466,476],[22,294],[470,48],[15,80]];
 herbs.forEach(([x,y],i)=>{out+='<g transform="translate('+x+' '+y+')"><path d="M0 9Q-12-8-19-4q7 13 19 13Q4-6 13-12q-1 18-13 21" fill="'+(i%2?'#637e74':'#826279')+'" opacity=".72"/><path d="m-2 0 2 14 9-3" fill="none" stroke="#987f8a" opacity=".65"/></g>'});
 if(l.mood==='rain') out+='<g fill="none" stroke="#a9c9e2" stroke-opacity=".38"><path d="M58 188l-11 15m161 2-9 13m135 185-7 10m84-334-12 18m-28-53-10 16M125 384l-8 12M271 107l-10 14"/><ellipse cx="123" cy="126" rx="22" ry="4"/><ellipse cx="401" cy="369" rx="24" ry="4"/><ellipse cx="280" cy="465" rx="29" ry="4"/></g>';
 if(l.mood==='theatre') out+='<path d="M0 28q122 50 249 23t251 12" fill="none" stroke="#362439" stroke-width="2"/><g fill="#e9ae6f" opacity=".55"><circle cx="47" cy="41" r="2.5"/><circle cx="110" cy="55" r="2.5"/><circle cx="175" cy="59" r="2.5"/><circle cx="247" cy="51" r="2.5"/><circle cx="311" cy="44" r="2.5"/><circle cx="387" cy="45" r="2.5"/><circle cx="453" cy="55" r="2.5"/></g>';
 if(l.mood==='glasshouse')out+='<g fill="none" stroke="#7db9a9" stroke-width="2" stroke-opacity=".38"><path d="M4 107q37-21 78-8t58-20M394 450q42-35 105-28m-29-56q-27 1-52 24M5 417q49 14 52-23"/><path d="M15 103q16-4 16 14m15-20q17-18 27-10m360 345q7-17 22-16m-15 17q9 12 20 10"/></g><g fill="#c6eeb8" opacity=".51"><circle cx="82" cy="100" r="2.2"/><circle cx="438" cy="428" r="2.2"/><circle cx="208" cy="465" r="1.7"/><circle cx="390" cy="307" r="1.8"/></g>';
 if(l.mood==='harbor')out+='<g fill="none" stroke="#94cad2" stroke-opacity=".42" stroke-width="1.5"><path d="M16 111q54 9 101-1t92 0m140 320q46-14 93-7t38-2M31 331q52 6 112-4m210-83q68 10 118-3M111 14q87 9 140 1"/><path d="M59 138q35 3 57-3m17 288q31 9 78 5m150-327q53 6 94 0" stroke-opacity=".24"/></g>';
 if(l.mood==='station')out+='<path d="M0 107h500M0 393h500" fill="none" stroke="#dfc4aa" stroke-opacity=".3" stroke-width="1.4" stroke-dasharray="7 8"/><g fill="#d4bcc1" opacity=".38"><circle cx="26" cy="127" r="2"/><circle cx="211" cy="401" r="2.2"/><circle cx="465" cy="386" r="1.7"/></g>';
 out+='</g>';
 segments.forEach((path,i)=>path.forEach((b,j)=>{
  const start=at(...b.start),end=at(...b.end);
  const dx=Math.sign(end[0]-start[0]),dy=Math.sign(end[1]-start[1]),offset=b.first?19:0,tail=b.atMirror?0:46;
  const x0=start[0]+dx*offset,y0=start[1]+dy*offset,x1=end[0]+dx*tail,y1=end[1]+dy*tail,w=b.atMirror?12:36;
  const id='beam-fade-'+i+'-'+j;
  out+='<defs><linearGradient id="'+id+'" gradientUnits="userSpaceOnUse" x1="'+x0+'" y1="'+y0+'" x2="'+x1+'" y2="'+y1+'"><stop stop-color="#ffcd89" stop-opacity=".43"/><stop offset=".64" stop-color="#f8b973" stop-opacity=".28"/><stop offset="1" stop-color="#f8b973" stop-opacity="'+(b.cutoff||b.atMirror?'.25':'0')+'"/></linearGradient></defs><path d="M'+[x0-dy*8,y0+dx*8].join(' ')+'L'+[x1-dy*w,y1+dx*w].join(' ')+'L'+[x1+dy*w,y1-dx*w].join(' ')+'L'+[x0+dy*8,y0-dx*8].join(' ')+'Z" fill="url(#'+id+')"/><path d="M'+x0+' '+y0+'L'+x1+' '+y1+'" stroke="url(#'+id+')" stroke-width="4" stroke-dasharray="2 8" stroke-linecap="round"/>';
 }));
 l.signs.forEach((o,i)=>out+=wrap(o.row,o.col,l===LEVELS[0]?openingBakery(r.signs[i]):l.mood==='watermill'?millProp(o.style,r.signs[i]):l.mood==='stars'&&o.style==='stars'?viewpointScope(r.signs[i]):l.mood==='mirror'&&o.style==='mirror'?mirrorShop(r.signs[i]):l.mood==='glasshouse'?gardenSign(o.style,r.signs[i]):l.mood==='harbor'?harborObject(o.style,r.signs[i]):l.mood==='station'?stationSprite(o.style,r.signs[i]):l.mood==='market'?marketSprite(o.style,r.signs[i]):l.mood==='rooftop'?rooftopSprite(o.style,r.signs[i]):l.mood==='lighthouse'?lighthouseSprite(o.style,r.signs[i]):building(o.style,o.name,r.signs[i])+setDressing[o.style]));
 l.dark.forEach((o,i)=>out+=wrap(o.row,o.col,l===LEVELS[0]?openingCat(!r.dark[i]):l.mood==='watermill'?millProp(o.style,!r.dark[i]):l.mood==='station'?stationSprite(o.style,!r.dark[i]):o.style==='market-shutter'?marketSprite(o.style,!r.dark[i]):o.style==='roof-roost'?rooftopSprite(o.style,!r.dark[i]):l.mood==='lighthouse'?lighthouseSprite(o.style,!r.dark[i]):o.style==='ship'?harborObject('ship',!r.dark[i]):o.style==='cat'?cat(!r.dark[i]):windowArt(!r.dark[i])));
 l.awnings.forEach((o,i)=>out+=wrap(o.row,o.col,awning(s.closed[i])+impact(stops[i])));
 (l.mirrors||[]).forEach((o,i)=>out+=wrap(o.row,o.col,mirrorSprite(s.mirrorSlants[i],r.lit.has(o.row+','+o.col))));
 for(const o of l.splitters||[]){
  const lit=r.lit.has(o.row+','+o.col);
  const incoming=segments.flat().filter(b=>b.atMirror&&b.end[0]===o.row&&b.end[1]===o.col).map(b=>b.direction);
  out+=wrap(o.row,o.col,splitterArt(lit,incoming));
 }
 l.lamps.forEach((o,i)=>out+=wrap(o.row,o.col,lamp(s.directions[i])));
 return out;
}
