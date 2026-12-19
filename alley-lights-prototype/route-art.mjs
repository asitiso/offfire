// Map illustrations in 48 × 48 coordinates. Each drawing is independently reusable.
const routeMotifs=[
 // Bakery, awning and book, flower-lane arch.
 ['#ac6971','<path d="M8 25 14 16h20l6 9v12H8Z"/><path d="M7 26h34m-29 4h6v5m12-3v5"/><path d="M17 19q7-10 14 0-7 7-14 0Z" fill="#ecc591"/><path d="m21 16 2 2m1-4 2 2m1 0 2 2"/>'],
 ['#a6657d','<path d="M9 22h30v14H9Z"/><path d="M9 22q3 7 7 0 4 7 8 0 4 7 8 0 4 7 7 0v-7H9Z" fill="#ca8d8e"/><path d="M15 30q4-3 9 1 5-4 9-1v8q-4-2-9 1-5-3-9-1Z" fill="#e1bcac"/><path d="M24 31v8"/>'],
 ['#84769a','<path d="M9 35V24q0-11 15-16 15 5 15 16v11"/><path d="M14 35v-8q0-10 10-12 10 2 10 12v8"/><path d="M13 37h22m-20 3h18"/><path d="M24 31q-10-3-6-7 3-1 6 5 4-6 7-5 3 4-7 7Z" fill="#d78e94"/>'],
 // Post, cinema, mirror.
 ['#6c879a','<path d="M9 36V19l7-8h16l7 8v17Z"/><rect x="14" y="20" width="21" height="13" rx="2" fill="#dbac9b"/><path d="m14 21 10 7 10-7m-20 11 6-6m14 6-6-6"/><path d="M10 17q-2 3-3 5m34-9-3 5"/>'],
 ['#8f596f','<path d="M10 37V18h28v19M7 21h34v7H7Z"/><path d="M15 18V9h18v9"/><path d="M22 10q-5 0-4 5 4 4 8-1 2-3-4-4Z" fill="#e4a890"/><path d="M12 24h24" stroke-dasharray="1 4"/><path d="M20 37V31h8v6"/>'],
 ['#7b779d','<ellipse cx="24" cy="23" rx="12" ry="14" fill="#918da9"/><ellipse cx="24" cy="23" rx="8" ry="11" fill="#c3b7cc"/><path d="M18 26 29 15m-10 15 9-9M24 37v4m-7 0h14"/><path d="M11 9v6m-3-3h6m22 20v7m-3-3.5h6"/>'],
 // Observatory, conservatory, harbor.
 ['#5d7299','<path d="M8 37h32M12 36v-5q12-15 24 0v5Z"/><path d="M24 28v-8m-5-1 11-5 3 4-10 6Z" fill="#aac1cf"/><path d="M14 12v8m-4-4h8m18-9v6m-3-3h6m-4 15h4"/>'],
 ['#618880','<path d="M8 36V23l16-12 16 12v13Z" fill="#8da298"/><path d="M8 23h32m-16-12v25m-9-13v13m18-13v13"/><path d="M24 34q-10-3-10-9 7 0 10 8 0-7 8-9-1 8-8 10Z" fill="#c9cb9b"/>'],
 ['#688d9f','<path d="M19 11h11v25H19Z"/><path d="M15 17q9-15 19 0Z" fill="#d2a187"/><path d="M14 19 7 22m28-3 7 3m-24 8h13"/><path d="M7 37q4-4 8 0 4 4 9 0 4-4 9 0 4 4 9 0"/>'],
 // Station, lantern market, rooftop.
 ['#827489','<path d="M9 35V20l6-7h18l6 7v15Z"/><path d="M7 20h34M13 35v4m22-4v4"/><circle cx="24" cy="25" r="8" fill="#e0b48f"/><path d="M24 20v5l-4 2"/>'],
 ['#a3676f','<path d="M6 14q18 7 36 0M24 13v6m-13-3v4m26-4v4"/><path d="M20 18h8q8 6 0 15h-8q-8-9 0-15Z" fill="#e5ae82"/><path d="M9 20h4q5 4 0 10H9q-5-6 0-10Zm26 0h4q5 4 0 10h-4q-5-6 0-10Z" fill="#bd8493"/><path d="M24 20v11m0 3v6"/>'],
 ['#7f817f','<path d="M7 33h34v6H7Zm0 3h34m-9-3v6m-15-6v6"/><path d="M25 25a8 8 0 0 1 16 0" fill="#edaf89"/><path d="M15 32V15m0 4q-8 0-9-8 8 0 9 8m0 3q1-8 9-9 0 7-9 9Z" fill="#a6b798"/><path d="M25 29h16"/>']
 ,['#778fa2','<path d="M16 35l3-17h10l3 17m-14-8h12M17 18v-6h14v6M15 12l9-7 9 7Zm-10 9 10-4m18 0 10 4M7 38q4-4 8 0 5 5 10 0 5-4 9 0 4 4 8 0"/><path d="M24 13v4m-8 18h17" stroke="#f3bd89"/>']
 ,['#948561','<circle cx="24" cy="22" r="13" fill="#8c6d5c"/><circle cx="24" cy="22" r="10" fill="none"/><path d="M24 10v25M11 22h26m-22-8 18 18m0-18L15 32M7 38q4-4 8 0 5 4 9 0 5-4 9 0 4 4 8 0"/><circle cx="24" cy="22" r="3" fill="#d7b98a"/>']
];
export function routeMedal(index,state){
 const m=state==='locked'?null:routeMotifs[index],bg=m?.[0]??'#56516a';
 const frame=state==='current'?'<circle cx="24" cy="24" r="22.5" fill="none" stroke="#ffdda3" stroke-width="2"/><path d="M24 0v4m0 40v4M0 24h4m40 0h4" stroke="#f8dda7" stroke-width="1.4"/>':state==='clear'?'<circle cx="24" cy="24" r="22.5" fill="none" stroke="#9eb4aa" stroke-width="1.2"/>':'<circle cx="24" cy="24" r="22.2" fill="none" stroke="#9989a7" stroke-width="1" stroke-dasharray="2 2"/>';
 const mist='<path d="M7 29q4-5 8-2 6-12 13-5 6-5 13 4M8 34q6-4 12-1 5 2 11-1 5-3 10-1M14 38h20" stroke="#b6a8bd" fill="none"/><path d="M32 13a6 6 0 1 0 4 9 6 6 0 0 1-4-9Z" stroke="none" fill="#c3b1c3"/>';
 return '<svg class="route-medal" data-route-medal="'+(m?index:'mist')+'" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><circle cx="24" cy="24" r="21" fill="#252039"/><circle cx="24" cy="24" r="19" fill="'+bg+'" opacity=".56"/>'+frame+'<g fill="#61546f" stroke="#f0d2ad" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round">'+(m?.[1]??mist)+'</g></svg>';
}
