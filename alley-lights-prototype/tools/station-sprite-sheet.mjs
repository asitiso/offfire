import {writeFile} from 'node:fs/promises';
import {stationSprite} from '../station-art.mjs';
const styles=[['station-clock','Clock'],['signal-box','Signal box'],['station-window','Office'],['rail-car','Carriage']];
const cases=styles.flatMap(([style,name],i)=>[false,true].map((lit,j)=>
 '<g transform="translate('+(62+i*113)+' '+(66+j*126)+')">'+stationSprite(style,lit)+
 '<text y="55" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#f4dfce">'+name+' '+(lit?'lit':'dark')+'</text></g>'));
const sheet='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 464 260" width="464" height="260"><defs><radialGradient id="pool"><stop stop-color="#ffd078" stop-opacity=".52"/><stop offset="1" stop-color="#ffb768" stop-opacity="0"/></radialGradient></defs><rect width="464" height="260" fill="#252239"/>'+cases.join('')+'</svg>';
await writeFile(new URL('../assets/station-sprites.svg',import.meta.url),sheet);
