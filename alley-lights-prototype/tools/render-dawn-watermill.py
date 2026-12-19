# blender -b -t 5 -P tools/render-dawn-watermill.py
import bpy, math, random, runpy
from mathutils import Vector
from pathlib import Path
shared=runpy.run_path(str(Path(__file__).with_name('render-mirror-alley.py')))
material,apply,box,ball,flat,light,setup,save=(shared[x] for x in ('material','apply','box','ball','flat','light','setup','save'))
R=random.Random(3349)
stone=[material('Wet stone %d'%i,(.07+i*.008,.075+i*.010,.075+i*.012),(.16+i*.028,.168+i*.020,.17+i*.02),.59,scale=9) for i in range(5)]
wood=material('Soot-dark oak',(.061,.028,.018),(.27,.136,.065),.61,scale=9)
trim=material('Beaten copper',(.13,.058,.031),(.48,.265,.107),.33,.69,scale=18)
roof=material('Mossy slate',(.063,.095,.089),(.19,.255,.205),.74,scale=10)
plaster=material('Sanded ivory plaster',(.24,.152,.092),(.52,.374,.208),.87,scale=4)
sack=material('Hemp canvas',(.19,.11,.054),(.52,.34,.18),.92,scale=19)
glass=material('Unlit deep glass',(.035,.060,.068),(.107,.164,.188),.41,.15,scale=11)
amber=material('Amber pane',(.45,.23,.063),(.99,.65,.24),.32,.03,.32,scale=12)
leaf=material('Reeds and moss',(.066,.106,.053),(.217,.28,.117),.88,scale=12)
water=material('Shallow mill stream',(.065,.12,.137),(.16,.26,.22),.25,.22,scale=6)
foam=material('Broken pale water',(.22,.36,.36),(.42,.52,.45),.49,scale=7)
gold=material('Gold buffed wheel rim',(.30,.102,.031),(.98,.60,.20),.33,.50,.20,scale=12)
egg=material('Pale eggshell',(.31,.29,.19),(.63,.57,.41),.81,scale=17)
def bar(a,b,w,mat,name='Crossbeam'):
 a,b=Vector(a),Vector(b)
 o=box(name,(a+b)/2,(w,w,(b-a).length),mat,w*.14);o.rotation_euler=(b-a).to_track_quat('Z','Y').to_euler()
 return o
def portal(v,w,h,bright):
 x,y,z=v
 box('Window outer frame',(x,y,z),(w+.14,.17,h+.14),wood)
 box('Window pane',(x,y-.102,z),(w,.085,h),amber if bright else glass)
 for dx in (-.34,0,.34):box('Window vertical lattice',(x+w*dx,y-.155,z),(.039,.065,h),trim,.01)
 box('Window horizontal lattice',(x,y-.155,z),(w,.061,.044),trim,.01)
def house(v,scale,on,kind='mill'):
 x,y,z=v
 def p(a):return (x+a[0]*scale,y+a[1]*scale,z+a[2]*scale)
 def q(a):return tuple(e*scale for e in a)
 material_body=wood if kind=='granary' else plaster
 box('Mill foundation',p((0,0,.15)),q((3.2,2.45,.32)),stone[2])
 box('Timbered walls',p((0,0,1.43)),q((3.05,2.22,2.45)),material_body)
 for dx in (-1.49,-.88,.86,1.49):box('Oak framing',p((dx,-1.117,1.45)),q((.14,.13,2.36)),wood,.03)
 for dz in (.44,1.12,2.08,2.57):box('Cross timber on the facade',p((0,-1.137,dz)),q((3.13,.14,.13)),wood,.024)
 for a,b in [((-.86,-1.21,.47),(-1.46,-1.22,1.1)),((.86,-1.21,.47),(1.46,-1.22,1.1))]:bar(p(a),p(b),.1*scale,wood)
 box('Oak door',p((0,-1.179,.81)),q((.73,.132,1.38)),wood)
 for dx in (-.25,0,.25):box('Door inlaid iron',p((dx,-1.254,.82)),q((.033,.038,1.21)),trim,.012)
 for dx in (-1.06,.98):portal(p((dx,-1.141,1.61)),.47*scale,.67*scale,on)
 # Roof slopes and closed gables made from polygon faces, not rectangles in CSS.
 for sign in (-1,1):
  o=box('Sloped slate roof',p((sign*.78,0,2.84)),q((1.85,2.66,.18)),roof,.055)
  o.rotation_euler.y=sign*.40
  for n in range(8):
   yy=-1.21+n*.34
   bar(p((0,yy,3.18)),p((sign*1.60,yy,2.54)),.043*scale,stone[2],'Slate roof course')
 for sign in (-1,1):
  pts=[p((-1.5,sign*1.11,2.58)),p((1.5,sign*1.11,2.58)),p((0,sign*1.11,3.14))]
  mesh=bpy.data.meshes.new('Gable');mesh.from_pydata(pts,[],[(0,1,2)]);mesh.update()
  o=bpy.data.objects.new('Filled gable',mesh);bpy.context.collection.objects.link(o);apply(o,wood)
def wheel(v,r,on):
 c=Vector(v)
 for j in range(18):
  a=j*math.tau/18;nx,nz=math.cos(a),math.sin(a)
  p=c+Vector((nx*r,0,nz*r))
  o=box('Broad wheel bucket',p,(.38*r,.38*r,.13*r),wood,.027)
  o.rotation_euler.y=-a+math.pi/2
  q=c+Vector((nx*r*.76,-.015,nz*r*.76))
  bar(c,q,.092*r,gold if on and j%2==0 else wood,'Spokes')
  if j%2==0:flat(tuple(p+Vector((0,-.20*r,0))),.052*r,.038*r,trim,corners=12)
 for side in (-1,1):
  for j in range(18):
   a=j*math.tau/18;b=(j+1)*math.tau/18
   a0=c+Vector((math.cos(a)*r*.88,side*r*.16,math.sin(a)*r*.88))
   a1=c+Vector((math.cos(b)*r*.88,side*r*.16,math.sin(b)*r*.88))
   bar(a0,a1,.105*r,gold if on else wood,'Strapped wooden rim')
 flat(tuple(c+Vector((0,-.19*r,0))),.188*r,.46*r,trim,corners=24)
def lamppost(v,s,on):
 x,y,z=v
 box('Granite post base',(x,y,z+.10*s),(.60*s,.62*s,.22*s),stone[2],.04)
 box('Riveted post',(x,y,z+.81*s),(.15*s,.15*s,1.45*s),wood,.022)
 box('Lantern tray',(x,y,z+1.51*s),(.51*s,.49*s,.10*s),trim,.032)
 box('Lantern tall glazed core',(x,y,z+1.73*s),(.35*s,.35*s,.40*s),amber if on else glass,.045)
 for dx in (-.18,.18):
  for dy in (-.176,.176):box('Cage wire',(x+s*dx,y+s*dy,z+1.73*s),(.053*s,.053*s,.44*s),trim,.012)
 flat((x,y,z+1.99*s),.35*s,.16*s,trim,face=(0,0,1),corners=6)
 ball('Lantern finial',(x,y,z+2.12*s),(.09*s,.09*s,.12*s),trim)
def water_scene():
 s=setup((-.10,-8.3,6.2),(0,8.2,.69),(600,960),False,lens=35);s.cycles.samples=36
 box('River bed',(1.7,8,-.44),(27,48,.24),stone[0])
 box('Reflection of sky in slow water',(3.68,8.0,-.21),(7.9,48,.13),water,.019)
 for n in range(74):
  y=R.uniform(-3,27);x=R.uniform(2.15,7.7);leng=R.uniform(.12,.79)
  o=box('Foam thread',(x,y,-.133),(leng,.021,.009),foam,.009);o.rotation_euler.z=.12+R.uniform(-.21,.23)
 box('Mill road bank',(-2.30,8,-.25),(7.07,32,.43),stone[1],.063)
 blank=[box('Paving paver',(0,-125,-4),(.68,.60,.14),stone[i],.054) for i in range(5)]
 for j in range(39):
  for i in range(9):
   o=blank[R.randint(0,4)].copy();bpy.context.collection.objects.link(o)
   o.location=(-5.48+i*.73+(j%2)*.23,-4.5+j*.625,.01+R.uniform(-.011,.021))
 for i in range(29):
  y=-4+i*.78
  box('Cut stone at bank edge',(1.07,y,.034),(.49,.72,.24),stone[(i+1)%5],.044)
  if i%3==0:
   for j in range(5):
    x=1.46+R.uniform(-.09,.21);h=R.uniform(.17,.55);yy=y+R.uniform(-.14,.14)
    bar((x,yy,-.15),(x+R.uniform(-.17,.13),yy+.09,h),.024,leaf,'Reed by the water')
 # Low footbridge crosses the stream in mid-distance; each plank has proper volume.
 for i in range(20):
  x=.66+i*.28;z=.57+.27*math.sin(i*math.pi/19)
  box('Bridge deck plank',(x,6.1,z),(.259,1.42,.132),wood,.025)
  if i%4==0:
   for k in (-1,1):
    y=6.1+k*.70;box('Bridge post',(x,y,z+.30),(.13,.13,.71),wood)
    if i<16:bar((x,y,z+.61),(x+1.12,y,.57+.27*math.sin((i+4)*math.pi/19)+.61),.067,wood,'Bridge handrail')
 house((3.69,10.3,.25),1.30,True)
 wheel((2.31,8.76,1.11),1.21,True)
 house((-4.21,5.55,-.02),1.28,False,'granary');house((-3.4,12.0,.28),.89,True)
 house((5.84,14.5,.09),.85,False,'granary')
 for i in range(11):
  x=R.choice([-1,1])*R.uniform(2.8,6.5);y=R.uniform(13,24);z=R.uniform(.6,2.7)
  ball('Soft distant alder tree',(x,y,z),(.45,.54,1.34),leaf);bar((x,y,-.35),(x,y,z),.085,wood,'Alder trunk')
 lamppost((-2.66,1.41,0),.88,True);lamppost((1.03,7.4,.14),.72,True)
 # A warm horizon and two distant soft ridges are modelled behind the water.
 sky=bpy.data.materials.new('Dawn horizon shader');sky.use_nodes=True;n=sky.node_tree.nodes;links=sky.node_tree.links
 em=n.new('ShaderNodeEmission');tex=n.new('ShaderNodeTexCoord');xyz=n.new('ShaderNodeSeparateXYZ');links.new(tex.outputs['Generated'],xyz.inputs[0])
 ramp=n.new('ShaderNodeValToRGB');ramp.color_ramp.elements[0].position=.19;ramp.color_ramp.elements[0].color=(.33,.22,.18,1);ramp.color_ramp.elements[1].position=.7;ramp.color_ramp.elements[1].color=(.064,.094,.149,1)
 links.new(xyz.outputs['Z'],ramp.inputs[0]);links.new(ramp.outputs[0],em.inputs[0]);links.new(em.outputs[0],n.get('Material Output').inputs[0])
 skyplane=box('Dawn skydome card',(0,49,11),(70,.05,25),sky,0);skyplane.visible_shadow=False;skyplane.visible_glossy=False;skyplane.visible_diffuse=False
 for y,col,heights in [(41,(.127,.150,.164),[2,4,2.7,4.2,2.5,3.0,4.1,2.6,4.3,2.4]),(36,(.079,.115,.134),[2.7,2.4,3.2,1.8,2.1,2.9,2.2,3.6,3.1,2.2])]:
  rm=bpy.data.materials.new('Distant low ridge');rm.use_nodes=True
  rN=rm.node_tree.nodes;rL=rm.node_tree.links;e=rN.new('ShaderNodeEmission');e.inputs[0].default_value=(*col,1);rL.new(e.outputs[0],rN.get('Material Output').inputs[0])
  top=[(-24+i*5.33,y,z) for i,z in enumerate(heights)];v=top+[(x,y,-3) for x,y,_ in top];n0=len(top)
  mesh=bpy.data.meshes.new('Soft water valley ridge');mesh.from_pydata(v,[],[(i,i+n0,i+n0+1,i+1) for i in range(n0-1)]);mesh.update()
  o=bpy.data.objects.new('Soft water valley ridge',mesh);bpy.context.collection.objects.link(o);apply(o,rm);o.visible_shadow=False;o.visible_diffuse=False;o.visible_glossy=False
 light('Dawn over the water',(-3,6,11),1660,(1,.76,.61),7,target=(0,8,0))
 light('Cold reflected sky',(4,-4,6.1),780,(.53,.72,1),6,target=(0,5,0))
 light('Mill window light',(2.95,8.8,2.35),94,(1,.56,.24),.42)
 light('Ground lantern',(-2.57,1.30,1.62),35,(1,.54,.28),.21)
 save(s,'dawn-watermill-render.png')
def prop(kind,on):
 s=setup((3.15,-8.3,4.1),(0,0,1.04),(208,208),True,scale=3.57);s.cycles.samples=26
 box('Small arrangement platform',(0,0,.02),(2.73,1.49,.17),stone[2],.07)
 if kind=='wheel':
  wheel((0,-.13,1.01),1.02,on)
  for x in (-.85,.85):bar((x,.36,.12),(x*.36,.33,1),.14,wood,'Wheel stand')
 elif kind=='post':
  lamppost((0,0,.02),1.0,on)
  for x,y in ((.65,.09),(-.57,.22),(.89,-.20)):
   ball('Stone along the levee',(x,y,.16),(.19,.18,.12),stone[3])
 elif kind in ('grain','cabin'):
  sc=.75 if kind=='grain' else .69
  house((0,.015,.025),sc,on,'granary' if kind=='grain' else 'mill')
  if kind=='grain':
   for x in (-.69,.73):ball('Sack of grain',(x,-.83,.31),(.30,.23,.26),sack)
 elif kind=='landing':
  for n in range(8):
   box('Landing plank',(-.96+n*.28,0,.31),(.261,1.09,.14),wood,.017)
  for x,y in ((-.84,-.49),(.84,-.49),(-.84,.49),(.84,.49)):
   box('Moored boat post',(x,y,.40),(.13,.14,.73),wood,.024)
  lamppost((.63,.51,.70),.54,on)
  box('Cold water beside dock',(0,-.64,.085),(2.65,.30,.07),water,.026)
 elif kind=='nest':
  # Straw curves in overlapping short twigs; warmth appears only if disturbed.
  ball('Twig nest bowl',(0,0,.44),(.82,.61,.29),wood)
  for i in range(24):
   a=i*math.tau/24;b=a+.46;p=((.75+.07*math.sin(i))*math.cos(a),.57*math.sin(a),.64+.05*math.sin(4*a))
   q=(.78*math.cos(b),.59*math.sin(b),.67)
   bar(p,q,.042,sack,'Woven reeds')
  for x,y in ((-.22,-.1),(.22,0),(.02,.22)):
   ball('Small speckled egg',(x,y,.68),(.17,.16,.23),egg)
 light('Cool fill',(3,-1,5),460,(.55,.72,1),3.5,target=(0,0,1))
 light('Long shallow warm key',(-3,-4,5),650,(1,.76,.53),3,target=(0,0,1))
 if on: light('Actual pool of gold',(0,-1.1,2.45),61,(1,.50,.23),.62)
 save(s,'props/mill-'+kind+'-'+('on' if on else 'off')+'.png')
water_scene()
for key in ('wheel','post','grain','landing','cabin','nest'):
 prop(key,False);prop(key,True)
