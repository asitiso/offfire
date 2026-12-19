from pathlib import Path
import re,base64
p=Path(__file__).resolve().parent.parent
svg=lambda name: 'data:image/svg+xml;base64,'+base64.b64encode((p/'assets'/name).read_bytes()).decode()
h=(p/'index.html').read_text()
h=re.sub(r'<link rel="manifest"[^>]+>', '',h)
h=h.replace('./assets/icon.svg',svg('icon.svg'))
css=(p/'styles.css').read_text().replace('./assets/alley.svg',svg('alley.svg')).replace('./assets/glasshouse-night.svg',svg('glasshouse-night.svg')).replace('./assets/harbor-night.svg',svg('harbor-night.svg'))
h=h.replace('<link rel="stylesheet" href="./styles.css">','<style>'+css+'</style>')
modules=[]
for name in ['levels.mjs','engine.mjs','garden-art.mjs','harbor-art.mjs','station-art.mjs','market-art.mjs','rooftop-art.mjs','lighthouse-art.mjs','art.mjs','goal-art.mjs','route-art.mjs','trail.mjs','save.mjs','sound.mjs','app.mjs']:
 mod=(p/name).read_text()
 mod=re.sub(r'^import .*;\n','',mod,flags=re.M)
 mod=re.sub(r'^export ','',mod,flags=re.M)
 for extra in ('goal-sun.svg','goal-moon.svg','goal-light-pin.svg','goal-shadow-pin.svg','bakery-lane-night.svg','market-night.svg','post-office-rain.svg','theatre-before-dawn.svg','rooftop-first-light.svg','route-survey.svg','fog-lighthouse.svg'):
  mod=mod.replace('./assets/'+extra,svg(extra))
 for prop in ('lamp','awning-open','awning-closed','mirror-rest','mirror-bright','mirror-shop-off','mirror-shop-on','telescope-off','telescope-on','mill-wheel-off','mill-wheel-on','mill-post-off','mill-post-on','mill-grain-off','mill-grain-on','mill-landing-off','mill-landing-on','mill-cabin-off','mill-cabin-on','mill-nest-off','mill-nest-on','bakery-front-off','bakery-front-on','bakery-cat-alert','bakery-cat-asleep'):
  rel='props/'+prop+'.png'
  if './assets/'+rel in mod:
   mod=mod.replace('./assets/'+rel,'data:image/png;base64,'+base64.b64encode((p/'assets'/rel).read_bytes()).decode())
 for webp in ('mirror-alley-stage.webp','starlight-viewpoint.webp','dawn-watermill.webp','bakery-opening.webp'):
  if './assets/'+webp in mod:
   mod=mod.replace('./assets/'+webp,'data:image/webp;base64,'+base64.b64encode((p/'assets'/webp).read_bytes()).decode())
 modules.append(mod.replace('./assets/station-dawn.svg',svg('station-dawn.svg')).replace('./assets/nightfall.svg',svg('nightfall.svg')).replace('./assets/journal-bookmark.svg',svg('journal-bookmark.svg')).replace('./assets/sound-on.svg',svg('sound-on.svg')).replace('./assets/sound-off.svg',svg('sound-off.svg')))
h=h.replace('<script type="module" src="./app.mjs"></script>','<script type="module">\n'+'\n'.join(modules)+'\n</script>')
(p.parent/'AlleyLights-v0.22.html').write_text(h)

