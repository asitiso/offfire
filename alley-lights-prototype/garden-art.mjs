// Hand-drawn, board-scale vector sprites. Keep large silhouettes readable at phone width.
const petals=(x,y,color)=>'<g transform="translate('+x+' '+y+')"><path d="M0 0c-11-2-12-9-10-14C-2-13 0-8 0 0c0-7 4-11 10-13 2 6-1 11-10 13Z" fill="'+color+'"/><path d="M0 6v-13" stroke="#517466" stroke-width="1.3" fill="none"/></g>';
export function gardenSign(style,lit){
 if(style==='seedlings'){
  const pot=lit?'#efb77b':'#885d70', leaf=lit?'#a9be86':'#588278';
  return (lit?'<ellipse rx="48" ry="36" fill="url(#pool)"/>':'')+
   '<ellipse cy="28" rx="39" ry="10" fill="#191f32" opacity=".7"/><path d="M-40 9h80v8h-80Zm6 8v14m68-14v14" fill="#84576d" stroke="#eabda1" stroke-width="2"/>'+
   [[-24,-1],[-1,-3],[22,0]].map(([x,y])=>'<path d="M'+(x-8)+' '+(y-2)+'h16l-2 12h-12z" fill="'+pot+'" stroke="#392d4b"/>'+petals(x,y,leaf)).join('')+
   '<rect x="-25" y="-23" width="50" height="14" rx="5" fill="'+(lit?'#f8d397':'#3a3a55')+'"/><text y="-13" text-anchor="middle" font-size="9" font-family="sans-serif" font-weight="750" fill="'+(lit?'#54364b':'#f0d8d2')+'">모종 선반</text>';
 }
 if(style==='fountain'){
  const surface=lit?'#8ad8cd':'#507884', brass=lit?'#f8c383':'#956f78';
  return (lit?'<ellipse rx="54" ry="47" fill="url(#pool)"/>':'')+
   '<ellipse cy="26" rx="39" ry="11" fill="#202136" opacity=".78"/><ellipse cy="17" rx="37" ry="14" fill="'+brass+'" stroke="#53415d" stroke-width="2"/><ellipse cy="13" rx="30" ry="9" fill="'+surface+'" stroke="#e3b497" stroke-width="1.2"/><ellipse cy="13" rx="20" ry="6" fill="none" stroke="#e2f5de" stroke-opacity=".64"/><path d="M-5 13 0-7l5 20Z" fill="'+brass+'"/><path d="M0-3q-8-19-17-3m17 3q6-19 17-3M-9 10q-7-13-14-7m32 7q7-13 14-7" stroke="'+surface+'" stroke-width="2.3" fill="none" stroke-linecap="round"/><circle cy="-11" r="2" fill="'+surface+'"/><rect x="-27" y="-33" width="54" height="13" rx="5" fill="'+(lit?'#f7d199':'#3a3a55')+'"/><text y="-23" text-anchor="middle" font-size="9" font-family="sans-serif" font-weight="750" fill="'+(lit?'#533549':'#f0d8d2')+'">물빛 분수</text>';
 }
 const glass=lit?'#a4bdb0':'#345164', ridge=lit?'#ffe2ae':'#8dbcb4', iron=lit?'#c59e80':'#31556b', pane=lit?'#ffe1ac':'#34536a';
 return '<g data-glasshouse="'+(lit?'on':'off')+'">'+
  (lit?'<ellipse cy="11" rx="60" ry="50" fill="url(#pool)"/><path d="M-41 31h82l12 15H-53Z" fill="#f5c78b" opacity=".22"/>':'')+
  '<ellipse cy="30" rx="44" ry="12" fill="#172438" opacity=".84"/><path d="M-43 6V-9L0-40 43-9V31h-86Z" fill="'+glass+'" stroke="'+ridge+'" stroke-width="2.4" stroke-linejoin="round"/><path d="M-40-7h80v33h-80z" fill="'+pane+'" opacity="'+(lit?'.9':'.29')+'"/>'+
  '<path d="M-40-8 0-36 40-8Z" fill="'+pane+'" opacity="'+(lit?'.45':'.65')+'"/>'+
  [[-30,15],[-15,10],[17,9],[33,14]].map(([x,y],i)=>petals(x,y,lit?['#689381','#80966f','#709480','#5a876f'][i]:'#326c65')).join('')+
  '<path d="M-43-9h86M0-39v30m-21-15v15m42-15v15M-28-8v36m56-36v36M-43 13h86M-43 28h86" fill="none" stroke="'+iron+'" stroke-width="1.7"/><path d="M-11 29v-20q11-14 22 0v20Z" fill="'+(lit?'#ffd399':'#284356')+'" stroke="'+ridge+'" stroke-width="1.8"/>'+
  '<path d="M0 4v25" stroke="'+iron+'" stroke-width="1.2"/><circle cx="5" cy="17" r="1.5" fill="'+(lit?'#805755':'#cfb99c')+'"/><path d="M-31-9l14-10m19 3 10-8" stroke="#f6fff0" stroke-opacity=".7" stroke-width="1.4" stroke-linecap="round"/>'+
  '<path d="M-46 28h92l-3 7h-86Z" fill="'+iron+'"/><rect x="-26" y="-4" width="52" height="12" rx="4" fill="'+(lit?'#ffe2a9':'#253b55')+'"/><text y="5" text-anchor="middle" font-size="10.5" font-family="sans-serif" font-weight="800" fill="'+(lit?'#583749':'#edeee0')+'">유리 온실</text></g>';
}
export function gardenLamp(dir){
 const a={N:0,E:90,S:180,W:270}[dir];
 return '<ellipse cy="29" rx="25" ry="9" fill="#152438" opacity=".76"/><path d="M0 8v23m-12 0h24" stroke="#9c8c86" stroke-width="3" stroke-linecap="round"/>'+
 '<circle r="29" fill="#304b5c" stroke="#d9af91" stroke-width="2"/><circle r="22" fill="#29384d" stroke="#93aba4" stroke-width="1.4"/>'+
 '<g transform="rotate('+a+')"><path d="m0-32 8 11h-16Z" fill="#ffd395" stroke="#385467"/><path d="M-12-8-7-14H7l5 6v16l-4 5H-8l-4-5Z" fill="#ffe2a3" stroke="#ac8778" stroke-width="2"/><path d="M-6-6V9m0-13h12m0-2V9" stroke="#b08778" stroke-width="1.3"/><path d="M-11 13h22" stroke="#deba99" stroke-width="2.4"/></g>';
}
