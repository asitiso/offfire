# blender -b -t 4 -P tools/render-mirror-alley.py
import bpy, math, random
from mathutils import Vector
from pathlib import Path
P=Path(__file__).resolve().parents[1];R=random.Random(715)
def material(name, a, b, rough=.65, metal=0, power=0, scale=6):
 m=bpy.data.materials.new(name);m.use_nodes=True
 n=m.node_tree.nodes;l=m.node_tree.links;s=n.get('Principled BSDF')
 s.inputs['Roughness'].default_value=rough;s.inputs['Metallic'].default_value=metal
 c=n.new('ShaderNodeTexCoord');noise=n.new('ShaderNodeTexNoise');noise.inputs['Scale'].default_value=scale;noise.inputs['Detail'].default_value=3
 l.new(c.outputs['Object'],noise.inputs['Vector'])
 ramp=n.new('ShaderNodeValToRGB');ramp.color_ramp.elements[0].position=.2;ramp.color_ramp.elements[0].color=(*a,1);ramp.color_ramp.elements[1].position=.81;ramp.color_ramp.elements[1].color=(*b,1)
 l.new(noise.outputs['Fac'],ramp.inputs[0]);l.new(ramp.outputs[0],s.inputs['Base Color'])
 bump=n.new('ShaderNodeBump');bump.inputs['Strength'].default_value=.22;bump.inputs['Distance'].default_value=.065
 l.new(noise.outputs['Fac'],bump.inputs['Height']);l.new(bump.outputs[0],s.inputs['Normal'])
 if power:l.new(ramp.outputs[0],s.inputs['Emission Color']);s.inputs['Emission Strength'].default_value=power
 return m
stone=[material('Road slate %d'%i,(.045+i*.011,.046+i*.008,.07+i*.008),(.13+i*.022,.115+i*.015,.15+i*.022),.72,scale=6) for i in range(5)]
plaster=material('Worn mauve lime plaster',(.086,.049,.083),(.24,.145,.181),.81,scale=2.7)
plaster2=material('Plum limewash',(.072,.043,.068),(.155,.105,.14),.83,scale=3.6)
wood=material('Old reddish oak',(.05,.024,.031),(.22,.072,.062),.68,scale=10)
iron=material('Battered blue iron',(.038,.041,.074),(.17,.158,.22),.5,.49,scale=14)
copper=material('Oxidised copper',(.12,.046,.035),(.48,.227,.10),.36,.67,scale=9)
glass=material('Cold mottled mirror',(.15,.21,.36),(.56,.63,.78),.23,.56,scale=12)
darkGlass=material('Dark smoke glass',(.026,.036,.063),(.105,.117,.186),.35,.24,scale=12)
amber=material('Old amber shop glass',(.43,.16,.072),(.95,.47,.19),.4,0,.44,scale=9)
paper=material('Faded parchment',(.29,.16,.10),(.64,.37,.20),.82,scale=11)
leaf=material('Midnight ivy',(.039,.102,.09),(.128,.24,.15),.83,scale=19)
moon=material('Moon haze',(.39,.47,.75),(.56,.68,.9),.45,0,1.6,scale=2)
def apply(o,m,bev=0):
 o.data.materials.append(m)
 if bev:
  b=o.modifiers.new('Soft corners','BEVEL');b.width=bev;b.segments=2
  w=o.modifiers.new('Weighted faces','WEIGHTED_NORMAL')
 return o
def box(name,v,d,m,b=.04):
 x,y,z=(q/2 for q in d)
 vertices=[(-x,-y,-z),(x,-y,-z),(x,y,-z),(-x,y,-z),(-x,-y,z),(x,-y,z),(x,y,z),(-x,y,z)]
 faces=[(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)]
 mesh=bpy.data.meshes.new(name);mesh.from_pydata(vertices,[],faces);mesh.update()
 o=bpy.data.objects.new(name,mesh);bpy.context.collection.objects.link(o);o.location=v
 return apply(o,m,b)
def ball(name,v,d,m):
 nu,nv=20,10
 pts=[(d[0]*math.sin(math.pi*j/nv)*math.cos(math.tau*i/nu),d[1]*math.sin(math.pi*j/nv)*math.sin(math.tau*i/nu),d[2]*math.cos(math.pi*j/nv)) for j in range(nv+1) for i in range(nu)]
 polys=[(j*nu+i,(j+1)*nu+i,(j+1)*nu+(i+1)%nu,j*nu+(i+1)%nu) for j in range(nv) for i in range(nu)]
 mesh=bpy.data.meshes.new(name);mesh.from_pydata(pts,[],polys);mesh.update()
 o=bpy.data.objects.new(name,mesh);bpy.context.collection.objects.link(o);o.location=v
 for f in o.data.polygons:f.use_smooth=True
 return apply(o,m)
def flat(v,r,d,mat,face=(0,-1,0),scale=(1,1),corners=28):
 pts=[(r*scale[0]*math.cos(i*math.tau/corners),r*scale[1]*math.sin(i*math.tau/corners),z) for z in (-d/2,d/2) for i in range(corners)]
 polys=[tuple(reversed(range(corners))),tuple(range(corners,corners*2))]+[(i,(i+1)%corners,(i+1)%corners+corners,i+corners) for i in range(corners)]
 mesh=bpy.data.meshes.new('Framed glass');mesh.from_pydata(pts,[],polys);mesh.update()
 o=bpy.data.objects.new('Framed glass',mesh);bpy.context.collection.objects.link(o);o.location=v
 o.rotation_euler=Vector(face).to_track_quat('Z','Y').to_euler()
 return apply(o,mat,.018)
def light(name,v,energy,c,size=1,target=None):
 d=bpy.data.lights.new(name,'AREA' if target else 'POINT');d.energy=energy;d.color=c
 if target:d.shape='DISK';d.size=size
 else:d.shadow_soft_size=size
 o=bpy.data.objects.new(name,d);bpy.context.collection.objects.link(o);o.location=v
 if target:o.rotation_euler=(Vector(target)-o.location).to_track_quat('-Z','Y').to_euler()
def setup(v,look,res,alpha,lens=39,scale=None):
 bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
 s=bpy.context.scene;s.render.engine='CYCLES';s.cycles.samples=42;s.cycles.use_denoising=False
 s.render.resolution_x,s.render.resolution_y=res;s.render.resolution_percentage=100
 s.render.film_transparent=alpha;s.render.image_settings.file_format='PNG';s.render.image_settings.color_mode='RGBA' if alpha else 'RGB'
 s.view_settings.view_transform='AgX'
 if not s.world:s.world=bpy.data.worlds.new('Night city')
 s.world.use_nodes=True
 b=s.world.node_tree.nodes.get('Background');b.inputs[0].default_value=(.13,.20,.39,1);b.inputs[1].default_value=.36
 d=bpy.data.cameras.new('Artwork camera');d.lens=lens
 if scale:d.type='ORTHO';d.ortho_scale=scale
 o=bpy.data.objects.new('Artwork camera',d);bpy.context.collection.objects.link(o);o.location=v;o.rotation_euler=(Vector(look)-o.location).to_track_quat('-Z','Y').to_euler();s.camera=o
 return s
def save(s,n):
 s.render.filepath=str(P/'assets'/n);bpy.ops.render.render(write_still=True)
def tiled_path():
 box('Under street',(0,9,-.26),(20,45,.34),stone[0],0)
 # Linked beveled stones keep the render cheap; narrow grout and shifts break the grid.
 models=[]
 for i in range(5):
  src=box('Cobbled block', (0,-150,-5),(.65,.49,.14),stone[i],.065)
  models.append(src)
 for row in range(55):
  for j in range(11):
   o=models[R.randrange(5)].copy();bpy.context.collection.objects.link(o)
   o.location=((j-5)*.692+(row%2)*.32+R.uniform(-.027,.027),-5+row*.51,R.uniform(-.014,.022))
   o.rotation_euler.z=R.uniform(-.045,.045)
def side_window(side,x,y,z,w,h,warm=False):
 p=lambda d:x-side*d
 box('Inset frame',(p(.08),y,z),(.15,w+.14,h+.17),stone[3])
 box('Glazed window',(p(.16),y,z),(.075,w,h),amber if warm else darkGlass)
 for a in (-.43,-.16,.16,.43):
  box('Iron mullions',(p(.22),y+a*w,z),(.09,.042,h),iron,.014)
 for a in (-.48,-.08,.48):
  box('Window iron rail',(p(.22),y,z+a*h),(.09,w,.048),iron,.011)
 box('Slate window ledge',(p(.25),y,z-h*.55),(.34,w+.35,.13),stone[4])
def side_shops():
 for side in (-1,1):
  x=side*3.27
  for j,y in enumerate((1.2,5.65,10.1,14.6,19.1,23.6)):
   w=4.37;h=R.uniform(4.45,6.6)
   box('Limewashed facade',(x+side*.7,y,h/2),(1.45,w,h),plaster if (j+side)%2 else plaster2,.09)
   for z in (.23,.43,2.45,h-.35,h):
    box('Layered wall cornice',(x-side*.06,y,z),(.28,w+.05,.13),stone[(j+1)%5],.038)
   for kk in (-1,1):
    box('Corner pilaster',(x-side*.09,y+kk*w*.47,h/2),(.26,.19,h+.13),stone[2],.05)
   for off in (-1.02,1.02):side_window(side,x,y+off,3.52,.83,1.18,warm=(j+side==2 and off<0))
   for j2 in range(6):
    z=.59+j2*.19
    for yy in (-1.62,-1.19,-.76,1.14,1.56):
     box('Revealed masonry',(x-side*.08,y+yy+(.14 if j2%2 else 0),z),(.09,.4,.155),stone[(j+j2)%5],.02)
   if j not in (1,2):
    side_window(side,x,y,1.38,1.6,1.55,warm=(j==0 and side==-1))
    continue
   side_window(side,x,y,.99,2.18,1.31,warm=(side==-1 and j==1))
   box('Store sign bar',(x-side*.25,y,2.16),(.19,2.36,.31),wood,.042)
   for yy in (-.96,.96):box('Copper sign tip',(x-side*.36,y+yy,2.16),(.07,.1,.12),copper,.018)
   for z in (.67,1.3):
    box('Mirror shelf',(x-side*.48,y,z),(.51,2.25,.097),wood,.025)
    for k in range(4):
     yy=y-.83+k*.53;rr=R.uniform(.12,.23)
     flat((x-side*.58,yy,z+.22),rr,.07,copper,face=(-side,0,0),scale=(1,1.22 if k%2 else .92),corners=24 if k%2 else 8)
     flat((x-side*.635,yy,z+.22),rr*.79,.028,darkGlass if k!=1 else glass,face=(-side,0,0),scale=(1,1.22 if k%2 else .92),corners=24 if k%2 else 8)
   box('Shallow awning',(x-side*.49,y,2.01),(.71,2.4,.11),wood,.033)
  for y in (0,5,12):
   for z in (.6,1.2,1.8,2.4,3.0):
    box('Copper downspout',(x-side*.18,y,z),(.15,.16,.64),iron,.05)
 for x,y in ((-2.83,-.6),(2.86,1.9),(-2.76,8.3),(2.81,10.8)):
  box('Old planter box',(x,y,.22),(.64,.86,.44),wood,.072)
  for k in range(12):
   ball('Ivy leaf',(x+R.uniform(-.27,.27),y+R.uniform(-.44,.44),R.uniform(.44,.74)),(.13,.055,.032),leaf)
def alley():
 s=setup((-.17,-7.6,5.3),(0,7,1.06),(600,960),False,lens=37)
 tiled_path();print("Cobblestone meshes ready",flush=True);side_shops();print("Alley facades ready",flush=True)
 # The alley terminates in a stone arcade, with small gables rather than opaque slabs.
 for side in (-1,1):
  box('Far arch pier',(side*1.65,21.0,.77),(1.0,.68,1.54),stone[2],.08)
  for q in range(5):
   box('Arch pier courses',(side*1.65,20.63,.14+q*.3),(1.03,.17,.23),stone[(q+1)%5],.04)
 for q in range(13):
  a=math.pi*q/12
  o=box('Carved voussoir',(1.65*math.cos(a),20.68,1.49+1.63*math.sin(a)),(.42,.48,.48),stone[2+q%3],.035)
  o.rotation_euler.y=-a
 for q in range(5):box('Steps through the arch',(0,21.5+q*.48,.06+q*.06),(2.82,.56,.13),stone[2+q%3],.055)
 for i,(x,y,w,h) in enumerate([(-5.7,25,3,6),(-3.2,26.8,2.3,5.1),(-1.6,31.2,2.2,4.2),(1.5,31.6,3,4.1),(4.4,26,3.1,6.4),(6.9,29.1,2.8,4.8)]):
  box('Distant masonry house',(x,y,h/2),(w,2.7,h),plaster2)
  rise=w*.244*math.tan(.45)+.30
  for k in (-1,1):
   yy=y+k*1.355
   pts=[(x-w*.50,yy,h-.06),(x+w*.50,yy,h-.06),(x,yy,h+rise)]
   mesh=bpy.data.meshes.new('Filled gable wall');mesh.from_pydata(pts,[],[(0,1,2)]);mesh.update()
   g=bpy.data.objects.new('Filled gable wall',mesh);bpy.context.collection.objects.link(g);apply(g,plaster2)
  for sign in (-1,1):
   o=box('Distant pitched roof',(x+sign*w*.244,y,h+.37),(w*.59,3.02,.19),stone[1],.026)
   o.rotation_euler.y=sign*.45
  for k in (-1,1):
   box('Far window',(x+k*w*.23,y-1.38,h-.91),(.225,.08,.39),amber if i%2==0 and k<0 else darkGlass,.022)
 # Soft blue-purple horizon with faint wisps and a modest moon off the title.
 bgl=bpy.data.materials.new('Distant curved night sky');bgl.use_nodes=True
 n=bgl.node_tree.nodes;lk=bgl.node_tree.links
 out=n.get('Material Output');em=n.new('ShaderNodeEmission')
 tex=n.new('ShaderNodeTexCoord');axis=n.new('ShaderNodeSeparateXYZ');lk.new(tex.outputs['Generated'],axis.inputs[0])
 fade=n.new('ShaderNodeValToRGB');fade.color_ramp.elements[0].position=.17;fade.color_ramp.elements[0].color=(.14,.16,.29,1);fade.color_ramp.elements[1].position=.73;fade.color_ramp.elements[1].color=(.036,.052,.14,1)
 lk.new(axis.outputs['Z'],fade.inputs[0]);lk.new(fade.outputs[0],em.inputs[0]);lk.new(em.outputs[0],out.inputs[0])
 sky=box('Distant indigo painted sky',(0,56,13),(54,.08,29),bgl,0)
 sky.visible_shadow=False;sky.visible_diffuse=False;sky.visible_glossy=False
 ball('Moon',(6.6,34,8.6),(.45,.16,.45),moon)
 for x,z,r in [(-7,10.0,.034),(-4.2,9.6,.025),(-2.4,9.2,.031),(1.3,10,.028),(4.2,9.1,.031),(9.5,9.7,.026)]:
  ball('Small distant star',(x,37,z),(r,r*.36,r),moon)
 light('Cool moon key',(-4,6,10),1400,(.46,.62,1),7,target=(0,5,0))
 light('Lavender fill',(6,-1,6),650,(.67,.47,.91),6,target=(0,4,1))
 light('Honey front shop',(-2.45,3.75,1.85),76,(1,.46,.22),.26)
 light('Amber inside store',(-2.38,5.9,1.50),56,(1,.5,.30),.34)
 light('Shop across the lane',(2.54,8.6,1.92),56,(.44,.68,1),.47)
 light('Far window',(1.6,17.4,2.06),63,(1,.49,.28),.75)
 save(s,'mirror-alley-stage-render.png')
def shop(on):
 s=setup((3.3,-9,5.8),(0,0,1.04),(240,240),True,scale=3.83)
 box('Stone base',(0,0,.09),(2.7,1.7,.18),stone[2])
 box('Storefront body',(0,.2,1.05),(2.42,1.17,2),plaster)
 box('Old fascia',(0,-.53,1.81),(2.71,.24,.26),wood)
 box('Copper cornice',(0,-.51,1.99),(2.78,.31,.11),copper)
 box('Show recess',(0,-.47,1.05),(2.13,.13,1.3),amber if on else darkGlass)
 for x in (-1.13,1.13):box('Carved wood post',(x,-.58,1.12),(.19,.19,1.49),wood)
 for z in (.45,1.02):
  box('Mirror shelf',(0,-.64,z),(2.09,.36,.09),wood)
  for k,x in enumerate((-.67,0,.67)):
   r=.215 if k==1 else .179;n=24 if (k+int(z>.5))%2 else 8
   flat((x,-.67,z+.245),r,.08,copper,scale=(1,1.15),corners=n)
   flat((x,-.725,z+.245),r*.79,.03,amber if on else glass,scale=(1,1.15),corners=n)
 for x in (-.82,.82):flat((x,-.7,1.81),.061,.039,copper,corners=10)
 box('Doorstep',(0,-.72,.18),(2.12,.38,.11),stone[3])
 light('Blue rim',(3,1,4),340,(.44,.62,1),2.4,target=(0,0,1))
 light('Soft product key',(-3,-4,5),520,(1,.73,.52),3,target=(0,0,1))
 if on:light('Lit display',(0,-1.29,1.36),31,(1,.47,.17),.49)
 save(s,'props/mirror-shop-'+('on' if on else 'off')+'.png')
if __name__=='__main__':
 alley()
 shop(False)
 shop(True)
