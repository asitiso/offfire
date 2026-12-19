// Props are separate from the watercolor-like coastline SVG. All coordinates are cell-relative.
export function lighthouseSprite(kind,on){
 const edge=on?'#ffdda5':'#a8afb9',flame=on?'#ffd58e':'#5b637c',metal=on?'#cb9982':'#777b92';
 const names={'fog-tower':'안개 등대','fog-gauge':'조위 눈금','fog-bell':'안개 종','fog-cabin':'잠든 쉼터','fog-bird':'잠든 바닷새'};
 if(!names[kind])return '';
 const glow=on?'<ellipse cy="1" rx="46" ry="42" fill="url(#pool)"/>':'';
 const foot='<ellipse cy="25" rx="38" ry="8" fill="#252b40" opacity=".82"/>';
 let paint='';
 if(kind==='fog-tower'){
  paint='<path d="M-27 24h54l-8-7h-38Z" fill="#718497" stroke="'+edge+'"/><path d="M-17 17-12-13h24l5 30Z" fill="'+metal+'" stroke="'+edge+'" stroke-width="1.6"/>'+
  '<path d="M-14 1h28l1 7h-30Z" fill="#96667c"/><rect x="-5" y="8" width="10" height="10" rx="1.5" fill="#555572"/>'+
  '<rect x="-13" y="-27" width="26" height="15" rx="2" fill="'+flame+'" stroke="'+edge+'" stroke-width="1.7"/><path d="M0-26v14M-16-12h32M-17-27 0-38l17 11Z" fill="none" stroke="'+edge+'" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>'+
  (on?'<path d="M-19-21l-15-4m53 4 15-4m-52 7-10 4m45-4 10 4" stroke="#ffe2a5" stroke-width="1.5" stroke-linecap="round"/>':'');
 }else if(kind==='fog-gauge'){
  paint='<path d="M-36 16q9-7 18 0 9 7 18 0 9-7 18 0 9 7 18 0v8h-72Z" fill="#617e91" stroke="'+edge+'"/><path d="M-22 16v-43h44v43" fill="none" stroke="'+metal+'" stroke-width="3"/>'+
  '<rect x="-11" y="-31" width="22" height="53" rx="3" fill="'+flame+'" stroke="'+edge+'" stroke-width="1.6"/>'+
  '<path d="M-7-23H4m-11 7h7m-7 7H4m-11 7h7m-7 7H4m-11 7h7" stroke="'+(on?'#795b6b':'#d5c3c6')+'" stroke-width="1.55"/><path d="M6-5h29l-6 6H6z" fill="#ae7c82" stroke="'+edge+'"/>';
 }else if(kind==='fog-bell'){
  paint='<path d="M-29 25v-47q29-17 58 0v47m-63 0h13m43 0h13" fill="none" stroke="'+edge+'" stroke-width="2.2"/><path d="M0-27v7m-18 29q7-8 7-18 0-10 11-10 11 0 11 10 0 10 7 18Z" stroke="'+edge+'" stroke-width="1.5" fill="'+metal+'"/><path d="M-18 9q18 7 36 0M0 14v5" stroke="'+edge+'" stroke-width="2" fill="none"/><circle cy="20" r="2.5" fill="'+flame+'"/>'+
  (on?'<path d="M-22 2q-6 6-6 13m50-13q6 6 6 13" fill="none" stroke="#ffe2a5" stroke-width="1.4" stroke-linecap="round"/>':'');
 }else if(kind==='fog-cabin'){
  paint='<path d="M-34-9-18-28h36l16 19v34h-68Z" fill="'+metal+'" stroke="'+edge+'" stroke-width="1.6"/><path d="M-37-9-19-30h38L37-9Z" fill="#555d74" stroke="'+edge+'" stroke-width="1.4"/><path d="M-28-13h56m-48-7h39m-33-6h29" stroke="#a3a4af" stroke-opacity=".69"/><rect x="-20" y="-3" width="40" height="17" rx="3" fill="'+flame+'" stroke="'+edge+'"/><path d="M0-3v17M-20 5h40m-50 14h60" stroke="#76677c" stroke-width="1.5"/>';
 }else{
  paint='<path d="M-32 12-21 6l19 4 20-9 13 15-4 7h-50Z" fill="#647587" stroke="'+edge+'"/><path d="M-22 8q5-20 27-9 0-16 12-13 8 1 11 8l9 4-10 4Q20 15-7 15q-12-1-15-7Z" fill="'+(on?'#f2d8b3':'#c3b6ba')+'" stroke="#4b4563" stroke-width="1.8"/><path d="M-16 4q15-10 21 1Q-5 13-16 4Z" fill="#818ba1"/>'+
  (on?'<circle cx="20" cy="-5" r="1.8" fill="#372d4e"/><path d="M35-10v-5m3 9 4-3" stroke="#f1ce9f" fill="none" stroke-width="1.3"/>':'<path d="M18-5q2 3 5 0m7-17h6l-6 6h6" stroke="#655671" fill="none" stroke-width="1.2"/>');
 }
 const label='<rect x="-29" y="27" width="58" height="12" rx="5" fill="'+(on?'#ffe3aa':'#3b405b')+'"/><text y="35.8" text-anchor="middle" font-family="sans-serif" font-size="9" font-weight="750" fill="'+(on?'#503545':'#e9e4ec')+'">'+names[kind]+'</text>';
 return '<g data-'+kind+'="'+(on?'on':'off')+'">'+glow+foot+paint+label+'</g>';
}
