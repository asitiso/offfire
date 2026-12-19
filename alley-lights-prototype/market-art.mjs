// Reusable illustrated stage props, each in board coordinates centered at 0,0.
const marketFoot='<ellipse cy="26" rx="39" ry="8" fill="#251d33" opacity=".79"/>';
const marketPill=(name,on)=>'<rect x="-30" y="27" width="60" height="13" rx="6" fill="'+(on?'#ffe0a4':'#3f3453')+'"/><text y="36" text-anchor="middle" fill="'+(on?'#513743':'#e5d7df')+'" font-family="sans-serif" font-size="9.2" font-weight="750">'+name+'</text>';
export function marketSprite(kind,on){
 const rim=on?'#fad097':'#ad8d9e', light=on?'#ffd48a':'#544665', wood=on?'#a36d63':'#70526c';
 const pool=on?'<ellipse cy="4" rx="48" ry="48" fill="url(#pool)"/>':'';
 let lines='',name='';
 if(kind==='market-cart'){
  name='먹거리 수레';
  lines='<path d="M-29 19v-41m58 41v-41" stroke="'+rim+'" stroke-width="2.7"/><path d="M-39-17l10-16h56l11 16-5 7-7-3-7 3-6-3-7 3-7-3-7 3-7-3-7 3-7-3-5 3Z" fill="#8c4a63" stroke="'+rim+'" stroke-width="1.4"/>'+
  '<path d="M-18-33l-7 16h8l5-16zm17 0-3 16h8l1-16zm16 0 4 16h8l-6-16z" fill="#e2a179" opacity=".9"/>'+
  '<path d="M-24 4h47v11h-47z" fill="'+light+'" opacity=".58"/><path d="M-19 4q13 11 27 0Z" fill="#b8867a" stroke="'+rim+'" stroke-width="1"/><path d="M11 1q5-7 10 0v4H11zm-27 7q-1-6 5-9m7 0q0-5 4-8" fill="none" stroke="'+light+'" stroke-width="2" stroke-linecap="round"/>'+
  '<path d="M-34 8h68v14h-68Z" fill="'+wood+'" stroke="'+rim+'" stroke-width="1.4"/><path d="M-37 8h74m-68 6h62" stroke="'+rim+'" stroke-width="2"/><circle cx="-21" cy="24" r="7" fill="#2c293d" stroke="'+rim+'"/><circle cx="21" cy="24" r="7" fill="#2c293d" stroke="'+rim+'"/>'+
  '<path d="M-25 24h8m-4-4v8m38-4h8m-4-4v8" stroke="#a58a97" stroke-width="1"/>';
 }else if(kind==='market-craft'){
  name='밤실 공방';
  lines='<path d="M-36-10-21-31h42l15 21v36h-72Z" fill="'+wood+'" stroke="'+rim+'" stroke-width="1.4"/><path d="M-40-11-23-33h46l17 22Z" fill="#426469" stroke="'+rim+'" stroke-width="1.4"/>'+
  '<path d="M-30-13h60m-55-6h51m-46-6h41" stroke="#89a398" opacity=".8"/><rect x="-28" y="-5" width="56" height="22" rx="3" fill="'+light+'" stroke="'+rim+'"/><path d="M-16-4v20M15-4v20M-27 9h54" stroke="#765371" stroke-width="2"/>'+
  '<path d="M-24 3q4-6 8 0v4h-8zm15 0q4-7 8 0v4h-8zm11 0q6-8 11 0v4H2zm17 0q4-6 7 0v4h-7Z" fill="'+(on?'#96617c':'#a17d97')+'"/><path d="M-27 20H27m-29-2v8m-17-8v8m38-8v8" stroke="'+rim+'" stroke-width="1.1"/>';
 }else if(kind==='market-lantern'){
  name='종이등 매대';
  const shades=on?['#ffc781','#fca486','#ffd8a6']:['#88647b','#80536e','#7b6887'];
  const paper=shades.map((c,i)=>'<g transform="translate('+[-20,0,20][i]+' '+[-8,-12,-6][i]+')"><path d="M0-11v6m0 17v6" stroke="'+rim+'" stroke-width="1.2"/><path d="M-5-6h10c6 4 6 14 0 18H-5c-6-4-6-14 0-18Z" fill="'+c+'" stroke="#563957"/><path d="M-2-6Q-7 4-2 12m4-18q5 10 0 18M-6-6H6m-12 18H6" stroke="#80526b" fill="none" stroke-width=".9"/></g>').join('');
  lines='<path d="M-34 25v-48h68v48m-73-48h78" stroke="'+rim+'" stroke-width="2.8" fill="none"/><path d="M-30-20q29 9 60 0" fill="none" stroke="#997a83"/>'+paper+
  '<path d="M-36 16h72v9h-72Z" fill="'+wood+'" stroke="'+rim+'"/><path d="M-33 20h66" stroke="#cf9a8b" opacity=".71"/>';
 }else if(kind==='market-shutter'){
  name='닫은 가게';
  lines='<path d="M-34-15-20-30h40l14 15v41h-68Z" fill="'+wood+'" stroke="'+rim+'" stroke-width="1.5"/><path d="M-38-13-22-31h44l16 18Z" fill="#625075" stroke="'+rim+'" stroke-width="1.1"/>'+
  '<path d="M-26-8h52v30h-52Z" fill="'+light+'" stroke="'+rim+'"/><path d="M-25-2h50m-50 6h50m-50 6h50m-50 6h50" stroke="#806883" stroke-width="1.5"/><rect x="-4" y="4" width="8" height="8" rx="2" fill="#d3b397"/>'+
  (on?'<path d="M34-12v-5m4 9 5-4M-32-13v-5" stroke="#fdbe83" stroke-width="1.4" stroke-linecap="round"/>':'');
 }else return '';
 return '<g data-'+kind+'="'+(on?'on':'off')+'">'+pool+marketFoot+lines+marketPill(name,on)+'</g>';
}
