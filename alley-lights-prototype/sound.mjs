export const SOUND_KEY='alley-lights-sound-v1';
// Original short envelopes, specified in seconds and Hz, synthesized locally.
const cues={
 lamp:[['triangle',420,300,0,.075,.07],['sine',660,520,.012,.08,.035]],
 mirror:[['sine',724,698,0,.12,.080],['sine',1090,1044,.009,.14,.038]],
 awning:[['triangle',224,156,0,.075,.053],['sine',368,205,.023,.10,.045]],
 clear:[['sine',523,523,0,.17,.086],['triangle',659,659,.07,.16,.062],['sine',784,784,.13,.22,.056]],
 preview:[['triangle',440,440,0,.095,.068],['sine',659,659,.042,.13,.045]]
};
export function cueForMove(kind,prior,next){
 if(prior===next||!['lamp','mirror','awning'].includes(kind))return null;
 return !prior.result.solved&&next.result.solved?'clear':kind;
}
export function createSound({getStorage=()=>globalThis.localStorage,makeContext=()=>{
 const Audio=globalThis.AudioContext||globalThis.webkitAudioContext;
 return typeof Audio==='function'?new Audio():null;
}}={}){
 let store,enabled=false,available=true,context,master,arming=false,version=0;
 const active=new Set();
 try{store=getStorage();enabled=store?.getItem(SOUND_KEY)==='on';}catch{store=null;}
 const persist=()=>{try{store?.setItem(SOUND_KEY,enabled?'on':'off')}catch{}};
 function silence(){
  if(master&&context){try{master.gain.setValueAtTime(0,context.currentTime)}catch{}}
  for(const voice of active){try{voice.stop()}catch{}}
  active.clear();
 }
 async function arm(){
  if(arming||!available)return false;
  arming=true;
  try{
   context??=makeContext();
   if(!context){available=false;return false}
   if(context.state!=='running')await context.resume();
   if(context.state!=='running')return false;
   if(!master){master=context.createGain();master.connect(context.destination);}
   return true;
  }catch{return false;}
  finally{arming=false;}
 }
 function notes(kind){
  if(!enabled||!context||!master||!cues[kind]||context.state!=='running')return false;
  try{
   const now=context.currentTime;
   master.gain.setValueAtTime(.37,now);
   for(const [type,from,to,wait,length,volume] of cues[kind]){
    if(active.size>=16)break;
    const start=now+wait,stop=start+length,osc=context.createOscillator(),envelope=context.createGain();
    osc.type=type;osc.frequency.setValueAtTime(from,start);
    if(from!==to)osc.frequency.exponentialRampToValueAtTime(to,stop);
    envelope.gain.setValueAtTime(.0001,start);
    envelope.gain.exponentialRampToValueAtTime(volume,start+.009);
    envelope.gain.exponentialRampToValueAtTime(.0001,stop);
    osc.connect(envelope);envelope.connect(master);active.add(osc);
    osc.onended=()=>{active.delete(osc);try{osc.disconnect();envelope.disconnect()}catch{}};
    osc.start(start);osc.stop(stop+.005);
   }
   return true;
  }catch{silence();return false;}
 }
 return {
  get enabled(){return enabled;},
  get available(){return available;},
  async toggle(trusted){
   if(!trusted||arming)return enabled;
   const ticket=++version;
   if(enabled){enabled=false;silence();persist();return false}
   const ok=await arm();if(ticket!==version||!ok)return false;
   enabled=true;persist();notes('preview');return true;
  },
  async play(kind,trusted){
   if(!enabled||!trusted||!cues[kind])return false;
   const ticket=version;
   if((!context||!master||context.state!=='running')&&!(await arm()))return false;
   return ticket===version&&enabled&&notes(kind);
  }
 };
}
