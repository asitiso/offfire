// 5×5 board-scale ink sprites for the wharf. The branched beam uses engine segments, not decorative water ripples.
export function harborObject(style,lit){
 const brass=lit?'#ffd395':'#b98a85',rim=lit?'#fce0a4':'#837a96',ink='#283346';
 const spill=lit?'<ellipse rx="52" ry="43" fill="url(#pool)"/>':'';
 if(style==='ship')return '<g data-ship-lantern="'+(lit?'on':'off')+'">'+spill+
  '<path d="M-40 24q19 7 36 0t42 1M-36 30q16 7 31 0t36 1" fill="none" stroke="#6ca6ac" stroke-width="1.6" stroke-opacity=".76"/>'+
  '<path d="M-38 10h76L24 26h-47Z" fill="#925c69" stroke="#d5a294" stroke-width="1.7"/>'+
  '<path d="M-30 15h59m-54 6h48" stroke="#c48079" stroke-opacity=".76"/>'+
  '<path d="M-7-26v35m0-33 21 25H-7z" fill="#b1bbb8" stroke="#668294" stroke-width="1.5"/><path d="M-7-26q-15 2-22 14l22-2z" fill="#d6b095" opacity=".9"/>'+
  '<path d="M19 2v12" stroke="#b98b86" stroke-width="2.2"/><rect x="15" y="-5" width="9" height="10" rx="2" fill="'+(lit?'#ffe29c':'#4a5573')+'" stroke="'+brass+'" stroke-width="1.4"/>'+
  (lit?'<path d="M20-8v-5m6 8 4-3m-17 3-4-3" stroke="#ffdc99" stroke-width="1.4" stroke-linecap="round"/>':'<path d="M24-17h6l-6 6h6" stroke="#c8c9c6" fill="none" stroke-width="1.2"/>')+'</g>';
 if(style==='jetty')return spill+
  '<path d="M-39 17h78v13h-78z" fill="#8a646b" stroke="#c79c90"/><path d="M-35 21h70m-62-6h52m-46 12h41" stroke="#b89489" stroke-width="1.1"/>'+
  '<path d="M-32 18v-33q0-15 14-20h36q14 5 14 20v33" fill="none" stroke="#6e8594" stroke-width="4"/><path d="M-23 18v-31m46 31v-31" stroke="#bbb2a8" stroke-width="2.5"/>'+
  '<path d="M-38-19h76l-5 20h-66z" fill="'+(lit?'#fbd49a':'#3c4e65')+'" stroke="'+rim+'" stroke-width="1.6"/>'+
  '<text y="-6" text-anchor="middle" font-size="11" font-family="sans-serif" font-weight="750" fill="'+(lit?ink:'#e8ded3')+'">선착장</text>'+
  '<path d="M-31 31v6m62-6v6" stroke="#a77279" stroke-width="3"/><path d="M-45 37q16 4 38 0t48 0" stroke="#69a6ad" stroke-width="1.2" fill="none"/>';
 return spill+
  '<ellipse cy="34" rx="42" ry="8" fill="#1d2940" opacity=".75"/><path d="M-35-15-18-34h40l14 19v47h-71z" fill="#6e647d" stroke="'+rim+'" stroke-width="1.6"/>'+
  '<path d="M-41-13-20-36h42l18 23Z" fill="#435b70" stroke="#9da8a7" stroke-width="1.4"/><path d="M-29-16l12-15m37 1 12 15" stroke="#78929d" stroke-width="1.2"/>'+
  '<path d="M-27 1h54v28h-54Z" fill="'+(lit?'#ebaf7f':'#35485a')+'" stroke="'+brass+'" stroke-width="1.4"/><path d="M-21 20h41l-9 6h-25z" fill="#906777" stroke="#d49993" stroke-width="1.2"/>'+
  '<path d="M-24 5 24 25M24 5l-49 22" stroke="#816373" stroke-width="1.1" stroke-opacity=".66"/><rect x="-29" y="-14" width="58" height="13" rx="4" fill="'+(lit?'#ffdfa7':'#353b54')+'"/>'+
  '<text y="-4" text-anchor="middle" font-size="9.5" font-family="sans-serif" font-weight="750" fill="'+(lit?ink:'#e9ddd8')+'">배 수리소</text>';
}
export function splitterArt(lit,incoming){
 const rotation={E:0,S:90,W:180,N:270};
 const arrowDirs=new Set(incoming.flatMap(d=>[rotation[d],(rotation[d]+90)%360]));
 const arrows=[...arrowDirs].map(a=>'<g transform="rotate('+a+')"><path d="M28-5 36 0l-8 5" stroke="#ffe2ab" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>').join('');
 return '<g data-splitter="'+(lit?'on':'off')+'">'+
 (lit?'<ellipse rx="46" ry="41" fill="url(#pool)"/>':'')+
 '<ellipse cy="25" rx="26" ry="8" fill="#183244" opacity=".75"/><path d="M-10 13v13m20-13v13m-25 0h30" stroke="#abb4b7" stroke-width="2.5" stroke-linecap="round"/>'+
 '<path d="M0-27 24-14v28L0 27-24 14v-28Z" fill="'+(lit?'#524f68':'#303c58')+'" stroke="'+(lit?'#ffcf9c':'#a9abbf')+'" stroke-width="1.8"/>'+
 '<path d="M0-23 20-11v22L0 22-20 11v-22Z" fill="'+(lit?'#b6dbdc':'#627f96')+'" stroke="#e2e1da" stroke-width="1.1"/>'+
 '<path d="M0-22 6-4 20 11 0 22-6 7-19-11z" fill="'+(lit?'#fae2ae':'#99b5c4')+'" opacity=".77"/><path d="M-15-8 0-19 13-11M-7 12l11 4 11-8" fill="none" stroke="#f7f1dd" stroke-width="1.35" stroke-linecap="round"/>'+
 arrows+'</g>';
}
