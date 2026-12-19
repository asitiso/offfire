# blender -b -t 5 -P tools/render-starlight-viewpoint.py
from pathlib import Path
import bpy, math, random, sys
from mathutils import Vector
sys.path.insert(0,str(Path(__file__).resolve().parent))
import runpy
shared=runpy.run_path(str(Path(__file__).with_name('render-mirror-alley.py')))
material,apply,box,ball,flat,light,setup,save=(shared[x] for x in ('material','apply','box','ball','flat','light','setup','save'))
R=random.Random(2711)
granite=[material('Granite %d'%i,(.073+i*.009,.072+i*.008,.103+i*.007),(.18+i*.022,.16+i*.016,.22+i*.018),.86,scale=8) for i in range(5)]
mortar=material('Ash grout',(.032,.039,.062),(.087,.088,.112),.93,scale=6)
copper=material('Oxidised brass',(.14,.062,.022),(.62,.37,.13),.29,.73,scale=12)
bronzeDark=material('Tarnished mounting',(.06,.057,.086),(.17,.126,.139),.54,.65,scale=13)
scopeGlass=material('Cobalt lens',(.05,.143,.25),(.22,.46,.67),.23,.45,scale=14)
scopeLit=material('Gold-lit lens',(.56,.23,.034),(.98,.73,.34),.22,.31,.35,scale=14)
wood=material('Dusk oak tripod',(.052,.032,.04),(.20,.10,.084),.68,scale=17)
moss=material('Dark hillside moss',(.042,.071,.066),(.14,.21,.16),.92,scale=9)
warm=material('Valley lantern',(.49,.16,.038),(.88,.58,.25),.40,0,.32)
def emission(name,colour,strength=1.0):
 m=bpy.data.materials.new(name);m.use_nodes=True;n=m.node_tree.nodes;l=m.node_tree.links
 e=n.new('ShaderNodeEmission');e.inputs[0].default_value=(*colour,1);e.inputs[1].default_value=strength
 l.new(e.outputs[0],n.get('Material Output').inputs[0]);return m
def ridge(ys,heights,w,color,seed):
 rr=random.Random(seed);v=[]
 for i,h in enumerate(heights):v.append((-w/2+i*w/(len(heights)-1),ys,h))
 bottom=[(x,y,-8) for x,y,_ in v];count=len(v)
 mesh=bpy.data.meshes.new('Ridgeline')
 mesh.from_pydata(v+bottom,[],[(i,i+count,i+1+count,i+1) for i in range(count-1)]);mesh.update()
 o=bpy.data.objects.new('Distant layered ridge',mesh);bpy.context.collection.objects.link(o);apply(o,color)
 o.visible_shadow=False;o.visible_glossy=False;o.visible_diffuse=False
def bar(a,b,w,mat,name='Support'):
 a,b=Vector(a),Vector(b);m=(a+b)*.5;o=box(name,m,(w,w,(b-a).length),mat,w*.18)
 o.rotation_euler=(b-a).to_track_quat('Z','Y').to_euler()
 return o
def telescope(center,on,base=1,sc=1):
 c=Vector(center);axis=Vector((.70,.32,.63)).normalized()
 def p(off):return c+Vector(off)*sc
 for off in ((-.58,-.48,0),(.58,-.45,0),(.04,.64,0)):
  foot=p(off);foot.z=base+.12*sc
  bar(p((0,0,-.20)),foot,.125*sc,wood,'Tripod leg')
  flat(foot,.105*sc,.10*sc,bronzeDark,face=(0,0,1),corners=10)
 flat(p((0,0,-.18)),.23*sc,.15*sc,bronzeDark,face=(0,0,1),corners=24)
 # Broad patinated tube, two brass collars and visibly distinct front lens.
 flat(c,.244*sc,1.66*sc,copper,face=axis,corners=32)
 flat(c+axis*.57*sc,.283*sc,.22*sc,bronzeDark,face=axis,corners=32)
 flat(c+axis*.76*sc,.286*sc,.21*sc,copper,face=axis,corners=32)
 flat(c+axis*.871*sc,.212*sc,.045*sc,scopeLit if on else scopeGlass,face=axis,corners=32)
 flat(c-axis*.84*sc,.142*sc,.29*sc,bronzeDark,face=axis,corners=22)
 flat(c-axis*.996*sc,.122*sc,.081*sc,copper,face=axis,corners=16)
 bar(p((-.05,-.06,-.06)),p((-.20,-.56,-.32)),.049*sc,bronzeDark,'Adjustment arm')
 ball('Focus screw',p((-.20,-.56,-.34)),(.079*sc,.080*sc,.068*sc),copper)
def background():
 s=setup((-.2,-8,5.3),(0,8.0,.02),(600,960),False,lens=32);s.cycles.samples=38
 box('Terrace foundations',(0,2,-.38),(17,23,.46),mortar,.07)
 # Pavement flagstones and gently stepped approach.
 model=[box('Bevelled flagstone',(0,-110,-10),(.83,.66,.15),granite[i],.046) for i in range(5)]
 for j in range(27):
  for i in range(13):
   o=model[R.randrange(5)].copy();bpy.context.collection.objects.link(o)
   o.location=((i-6)*.857+(j%2)*.31+R.uniform(-.025,.026),-4+j*.695,R.uniform(-.013,.017))
 for k in range(5):
  y=9.1+k*.65
  box('Stepped panorama terrace',(0,y,.19+k*.13),(8.8,.8,.29),granite[2+k%3],.058)
  for i in range(10):box('Individual step coping',(-4.0+i*.88,y-.34,.30+k*.13),(.84,.16,.11),granite[(k+i)%5],.036)
 for side in (-1,1):
  for j in range(16):
   y=-2+j*.91;x=side*(3.18+.17*math.sin(j*.27))
   for k in range(3):
    box('Split retaining wall block',(x,y+(k%2)*.15,.11+k*.26),(.48,.85,.24),granite[R.randrange(5)],.045)
   box('Coping stone',(x,y,.82),(.59,.89,.14),granite[3],.052)
   if j%4==0:
    box('Square masonry pillar',(x,y,.71),(.72,.74,1.48),granite[1],.077)
    box('Pillar plinth',(x,y,1.5),(.84,.84,.15),granite[4],.047)
   if j%3==0:
    for k in range(3):ball('Small ivy at wall foot',(x+side*R.uniform(.05,.38),y+R.uniform(-.18,.18),R.uniform(.14,.26)),(.18,.12,.09),moss)
 for side in (-1,1):
  for i in range(9):
   x=side*R.uniform(3.65,5.9);y=R.uniform(-3,10)
   o=ball('Low rough granite boulder',(x,y,.18),(.41,.29,.23),granite[R.randrange(5)]);o.rotation_euler.z=R.uniform(0,6)
 for x in (-3.04,3.04):
  for y in (-1.9,7.6):
   box('Foot of bronze lantern',(x,y,1.64),(.3,.3,.12),bronzeDark)
   box('Low hooded lantern window',(x,y,1.81),(.19,.19,.20),warm)
   box('Little cast hood',(x,y,1.95),(.32,.32,.07),bronzeDark)
   light('Localized low lantern',(x,y,1.86),19,(1,.54,.28),.3)
 # A large telescope at the far rail is scenery, kept dim and away from the interaction area.
 telescope((4.15,11.35,2.26),False,base=.83,sc=1.11)
 for j in range(8):
  box('Far sandstone rail',(-2.95+j*.73,12.85,.94),(.69,.34,.30),granite[j%4],.049)
 for x in (-3.08,-1.5,0,1.5,3.1):
  box('Far parapet pier',(x,12.85,1.03),(.38,.42,.61),granite[3],.05)
 # Folded silhouette layers separated in distance and value.
 for i,peaks in enumerate([[-.7,2.2,1.7,6.2,3.4,6.7,4.2,2.7,5.6,4.1,1.2],[1.0,3.0,6.0,4.1,7.7,4.6,3.5,6.2,2.6,4.8,1.7],[4.2,2.6,4.0,3.4,1.3,2.5,4.6,5.8,2.2,4.2,3.0]]):
  col=[(.093,.122,.235),(.064,.086,.169),(.035,.054,.102)][i]
  ridge(51-10*i,peaks,65-8*i,emission('Indigo ridge '+str(i),col),i+18)
 # A few humble roofs and scattered window lamps mark the deep valley.
 for x,y,z in [(-8.7,20,-.65),(-10.4,20.7,-.4),(-5.5,23,-.62),(8.2,22,-.37),(10.9,24,-.35),(11.8,25,-.54)]:
  box('Tiny valley dwelling',(x,y,z),(.63,.54,.46),granite[0],.025)
  for sign in (-1,1):
   roof=box('Low valley roof',(x+sign*.15,y,z+.29),(.39,.67,.075),granite[1],.02)
   roof.rotation_euler.y=sign*.42
  box('Far dim warm window',(x,y-.28,z),(.14,.029,.10),warm,.01)
 # Sky is a physical backdrop with a graded shader, behind distant geometry.
 sk=emission('Dusk sky',(0,0,0));n=sk.node_tree.nodes;links=sk.node_tree.links
 xyz=n.new('ShaderNodeSeparateXYZ');coord=n.new('ShaderNodeTexCoord');links.new(coord.outputs['Generated'],xyz.inputs[0])
 ramp=n.new('ShaderNodeValToRGB');ramp.color_ramp.elements[0].position=.10;ramp.color_ramp.elements[0].color=(.065,.091,.187,1);ramp.color_ramp.elements[1].position=.72;ramp.color_ramp.elements[1].color=(.009,.019,.078,1)
 links.new(xyz.outputs['Z'],ramp.inputs[0]);links.new(ramp.outputs[0],next(x for x in n if x.type=='EMISSION').inputs[0])
 plane=box('Night horizon sky',(0,66,19),(91,.03,36),sk,0);plane.visible_shadow=False;plane.visible_glossy=False;plane.visible_diffuse=False
 star=[emission('Starlight '+str(i),(.58+i*.13,.66+i*.1,.94+i*.02),.59+i*.63) for i in range(3)]
 for i in range(90):
  x=R.uniform(-27,27);z=R.uniform(6.5,15);r=R.uniform(.040,.095);ball('Small star',(x,61,z),(r,r*.4,r),star[0 if i%7 else 1])
 for x,z in [(-7,9.0),(-4,8.8),(-2,10.2),(2.3,9.85),(4.5,11.35),(6.2,10.8)]:
  ball('Constellation point',(x,58,z),(.133,.06,.133),star[2])
 light('Blue moon wash',(-3,6,10),1090,(.46,.58,1),7,target=(0,2,0))
 light('Soft dark violet bounce',(5,-4,6),680,(.51,.57,1),6,target=(0,5,1))
 save(s,'starlight-viewpoint-render.png')
def prop(on):
 s=setup((3.5,-8.7,5.15),(0,0,1.13),(240,240),True,scale=3.7)
 flat((0,0,.10),1.13,.25,granite[2],face=(0,0,1),corners=8)
 flat((0,0,.238),1.03,.058,granite[3],face=(0,0,1),corners=8)
 telescope((-.05,0,1.29),on,base=.25,sc=1.15)
 light('Silver side light',(3,-4,5),430,(.47,.68,1),3.5,target=(0,0,1))
 light('Brass grazing key',(-3,2,5),475,(1,.70,.48),3,target=(0,0,1))
 light('Front brighter on reveal',(2,-2,2.8),156 if on else 12,(1,.50,.24) if on else (.45,.58,1),1.25,target=(0,0,1))
 save(s,'props/telescope-'+('on' if on else 'off')+'.png')
background()
prop(False)
prop(True)
