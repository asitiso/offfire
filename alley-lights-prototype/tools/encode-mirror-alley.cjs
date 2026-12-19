// Convert the full colour render to the exact game asset and leave the original intact.
const sharp=require('sharp'), path=require('node:path');
const dir=path.join(__dirname,'../assets');
sharp(path.join(dir,'mirror-alley-stage-render.png')).webp({quality:90}).toFile(path.join(dir,'mirror-alley-stage.webp')).catch(e=>{console.error(e);process.exitCode=1});
