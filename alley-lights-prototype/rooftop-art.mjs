// First-light rooftop prop illustrations. Every SVG glyph is centered on a board cell.
export function rooftopSprite(kind,on){
 const edge=on?'#f9cd90':'#a69bb0', glow=on?'#f5c485':'#535673', state=on?'on':'off';
 const pool=on?'<ellipse cy="5" rx="48" ry="45" fill="url(#pool)"/>':'';
 const ground='<ellipse cy="27" rx="39" ry="8" fill="#242237" opacity=".82"/>';
 const tags={'roof-rack':'모종 온실','roof-barrel':'빗물통','roof-vane':'바람개비','roof-roost':'새 쉼터'};
 let body='';
 if(kind==='roof-rack'){
  body='<path d="M-37 24v-34l37-25 37 25v34Z" fill="'+glow+'" stroke="'+edge+'" stroke-width="1.8"/><path d="M-39-10 0-36l39 26M0-35v59m-34-34h68m-68 18h68" fill="none" stroke="'+edge+'" stroke-width="2"/>'+
  '<path d="M-31 18h25l-2 9h-20zm36 0h26l-3 9H8z" fill="#9a6877"/><path d="M-19 19q-13-11-12-16 11 1 12 12Q-17 3-8 0q2 9-11 19m37 0Q4 7 8 2q9 3 10 13Q22 2 32 1q-1 12-14 18" fill="'+(on?'#638367':'#728684')+'"/>';
 }else if(kind==='roof-barrel'){
  body='<path d="M-31-19v39q32 14 62 0v-39Z" fill="'+(on?'#957268':'#665570')+'" stroke="'+edge+'" stroke-width="1.8"/><ellipse cy="-19" rx="31" ry="12" fill="'+glow+'" stroke="'+edge+'" stroke-width="1.8"/><ellipse cy="-19" rx="24" ry="7" fill="'+(on?'#88a8a1':'#3e4b68')+'"/>'+
  '<path d="M-19-9v31m10-29v33m10-32v34m9-34v32m9-34v31m-50-19q31 13 62 0m-62 12q31 13 62 0" stroke="'+edge+'" stroke-opacity=".67" stroke-width="1.2" fill="none"/><path d="M-15-20q6-3 13-2m8 4q7-3 12-2" stroke="#c2cbd0" opacity=".65" fill="none"/>';
 }else if(kind==='roof-vane'){
  body='<path d="M-22 25h44M0 25v-46" stroke="'+edge+'" stroke-width="3.2" fill="none" stroke-linecap="round"/>'+
  '<g transform="rotate(-18)"><path d="M-34-7h68m-8-7 9 7-9 7M-33-12l12 5-12 5" stroke="'+edge+'" stroke-width="2.6" fill="none"/>'+
  '<path d="M0-7Q-24-23-11-31-4-26 0-7q8-23 21-18 2 11-21 18 23 1 25 13-13 7-25-13Q0 15-17 13q-6-14 17-20Z" fill="'+(on?'#d99786':'#846f8e')+'" stroke="'+edge+'"/><circle cy="-7" r="4.7" fill="'+glow+'" stroke="'+edge+'"/></g>';
 }else if(kind==='roof-roost'){
  body='<path d="M-27-9 0-33 27-9v30h-54Z" fill="'+(on?'#a5786d':'#716073')+'" stroke="'+edge+'" stroke-width="1.7"/><path d="M-33-9 0-35 33-9M-17 21v5m34-5v5" fill="none" stroke="'+edge+'" stroke-width="2.8" stroke-linecap="round"/>'+
  '<circle cy="1" r="11" fill="'+glow+'" stroke="'+edge+'" stroke-width="1.1"/><path d="M-11 16h22M0 16v4" stroke="'+edge+'" stroke-width="2" stroke-linecap="round"/>'+
  (on?'<path d="M27-23v-6m3 9 6-4" stroke="#f9c58c" fill="none" stroke-width="1.5"/>':'<path d="M24-30h7l-7 6h7m5-9h5l-5 5h5" stroke="#bda6bb" stroke-width="1.3" fill="none"/>');
 }else return '';
 const label='<rect x="-28" y="28" width="56" height="12" rx="5" fill="'+(on?'#ffe0a7':'#3f3550')+'"/><text y="36.3" text-anchor="middle" font-family="sans-serif" font-size="8.8" font-weight="750" fill="'+(on?'#563746':'#ebe1e7')+'">'+tags[kind]+'</text>';
 return '<g data-'+kind+'="'+state+'">'+pool+ground+body+label+'</g>';
}
