// Hand-drawn railway sprites. Lit/dark silhouettes share geometry, not just a CSS filter.
const footing='<ellipse cy="30" rx="39" ry="9" fill="#182035" opacity=".79"/>';
const pool=lit=>lit?'<ellipse cy="9" rx="54" ry="49" fill="url(#pool)"/>':'';
const medal=(name,lit,y)=>'<rect x="-31" y="'+(y-10)+'" width="62" height="14" rx="5" fill="'+(lit?'#f7d4a0':'#35425b')+'"/><text y="'+y+'" text-anchor="middle" font-family="sans-serif" font-weight="750" font-size="9.7" fill="'+(lit?'#493447':'#e5e0e6')+'">'+name+'</text>';
export function stationSprite(kind,lit){
 const rim=lit?'#efc698':'#8193a4', beam=lit?'#f6da9b':'#718093';
 let body='';
 if(kind==='station-clock'){
  let ticks='';for(let n=0;n<12;n++)ticks+='<path d="M0-26v'+(n%3===0?'4':'2.5')+'" transform="rotate('+(n*30)+')" stroke="'+(lit?'#72536a':'#d1c9c4')+'" stroke-width="1.5" stroke-linecap="round"/>';
  body='<g data-platform-clock="'+(lit?'on':'off')+'">'+pool(lit)+footing+
   '<path d="M-28 31v-61q28-17 56 0v61" fill="none" stroke="#7d7d91" stroke-width="4"/><path d="M-19 30v-63m38 63v-63" stroke="#998ba0" stroke-width="1" opacity=".58"/>'+
   '<circle cy="-1" r="31" fill="#4a465f" stroke="'+rim+'" stroke-width="2.7"/><circle cy="-1" r="27" fill="'+(lit?'#ffe4ad':'#59667d')+'" stroke="#a99aa7" stroke-width="1.5"/>'+
   '<g transform="translate(0,-1)">'+ticks+'<path d="M0 1v-14M0 1l-10 7" stroke="'+(lit?'#4f3d56':'#d1ced0')+'" stroke-width="2.8" stroke-linecap="round"/><circle r="3" fill="'+(lit?'#6b4564':'#e8d6c4')+'"/></g>'+
   medal('승강장 시계',lit,34)+'</g>';
 }else if(kind==='signal-box'){
  body='<g data-signal-box="'+(lit?'on':'off')+'">'+pool(lit)+footing+
   '<path d="M-35-12-24-31h46l15 19v42h-72z" fill="#776781" stroke="'+rim+'" stroke-width="1.5"/><path d="M-42-12-25-33h49l18 21Z" fill="#475674" stroke="#a2a3af" stroke-width="1.5"/>'+
   '<path d="M-29-8h58v30h-58Z" fill="'+(lit?'#e9bc87':'#424e6b')+'" stroke="'+beam+'" stroke-width="1.4"/><path d="M-10-8v30m20-30v30m-39-16h58" stroke="#776079" stroke-width="2"/>'+
   '<path d="M-34 24h68m-64 5h60" stroke="#b89394" stroke-width="2"/>'+
   (lit?'<path d="M-36-6q-9 7-14 15m87-15q9 6 14 15" stroke="#ffd598" opacity=".55" stroke-width="1.7" fill="none" stroke-linecap="round"/>':'')+
   medal('신호소',lit,34)+'</g>';
 }else if(kind==='rail-car'){
  body='<g data-rail-car="'+(lit?'on':'off')+'">'+pool(lit)+
   '<path d="M-44 26h88m-88 8h88M-35 23v15m15-15v15m15-15v15m15-15v15m15-15v15m15-15v15" stroke="#8990a1" stroke-opacity=".65" stroke-width="1.6"/>'+
   '<path d="M-40-15q3-9 14-9h53q10 0 13 9v38h-80Z" fill="#73596f" stroke="'+rim+'" stroke-width="1.5"/><path d="M-39 13h78M-35 17h70" stroke="#c4999f" stroke-width="1.3"/>'+
   '<rect x="-30" y="-12" width="60" height="19" rx="4" fill="'+(lit?'#ffcc8d':'#414d6d')+'" stroke="'+beam+'" stroke-width="1.2"/><path d="M-12-12v19m24-19v19" stroke="#7c667f" stroke-width="2"/>'+
   '<path d="M-28-9q11 1 14 13m29 0q2-12 13-13" stroke="#ad8190" stroke-width="2" fill="none"/><circle cx="-26" cy="26" r="4" fill="#24283d"/><circle cx="26" cy="26" r="4" fill="#24283d"/>'+
   (lit?'<path d="M35-20v-6m5 8 4-4" stroke="#f9d59c" stroke-width="1.4" stroke-linecap="round"/>':'<path d="M29-32h6l-6 6h6" stroke="#d4c0c8" stroke-width="1.3" fill="none"/>')+'</g>';
 }else{
  body=pool(lit)+footing+'<path d="M-34-19-19-35h38l15 16v50h-68Z" fill="#6d6f84" stroke="'+rim+'" stroke-width="1.6"/>'+
  '<path d="M-27 24v-33q27-24 54 0v33Z" fill="'+(lit?'#f2bf86':'#3d4d69')+'" stroke="'+beam+'" stroke-width="1.5"/>'+
  '<path d="M0-20v44M-26 2h52" stroke="#938099" stroke-width="2"/><path d="M-26-7q11 4 10 28h-10zm52 0Q15-3 16 21h10z" fill="#987795" opacity=".78"/><path d="M-36 28h72v6h-72z" fill="#8a7b8e"/>';
 }
 return body;
}
