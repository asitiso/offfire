# Usage: blender -b -t 4 -P tools/render-controls.py
import bpy, math
from mathutils import Vector
from pathlib import Path
out=Path(__file__).resolve().parents[1]/'assets'/'props'
out.mkdir(exist_ok=True)
def material(name, colour, variation, metallic, roughness, scale=18, em=0):
 m=bpy.data.materials.new(name);m.use_nodes=True
 n=m.node_tree.nodes;l=m.node_tree.links
 bs=n.get('Principled BSDF');bs.inputs['Metallic'].default_value=metallic;bs.inputs['Roughness'].default_value=roughness
 tex=n.new('ShaderNodeTexNoise');tex.inputs['Scale'].default_value=scale;tex.inputs['Detail'].default_value=3
 mix=n.new('ShaderNodeValToRGB');mix.color_ramp.elements[0].position=.24;mix.color_ramp.elements[0].color=(*colour,1);mix.color_ramp.elements[1].position=.76;mix.color_ramp.elements[1].color=(*variation,1)
 l.new(tex.outputs['Fac'],mix.inputs[0]);l.new(mix.outputs[0],bs.inputs['Base Color'])
 bump=n.new('ShaderNodeBump');bump.inputs['Strength'].default_value=.22;bump.inputs['Distance'].default_value=.025
 l.new(tex.outputs['Fac'],bump.inputs['Height']);l.new(bump.outputs[0],bs.inputs['Normal'])
 if em: l.new(mix.outputs[0],bs.inputs['Emission Color']);bs.inputs['Emission Strength'].default_value=em
 return m
def apply(obj,mat, bevel=0):
 obj.data.materials.append(mat)
 if bevel:
  b=obj.modifiers.new('Soft machined edges','BEVEL');b.width=bevel;b.segments=3
  n=obj.modifiers.new('Flat faces with soft edges','WEIGHTED_NORMAL');n.keep_sharp=True
 return obj
def block(name,loc,size,mat,r=.05):
 bpy.ops.mesh.primitive_cube_add(size=1,location=loc);o=bpy.context.object;o.name=name;o.dimensions=size
 bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
 return apply(o,mat,r)
def disc(loc,r,depth,mat,xy=(1,1),count=64,bevel=.03):
 bpy.ops.mesh.primitive_cylinder_add(vertices=count,radius=r,depth=depth,location=loc);o=bpy.context.object;o.scale=(xy[0],xy[1],1)
 bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
 return apply(o,mat,bevel)
def sphere(loc,size,mat):
 bpy.ops.mesh.primitive_uv_sphere_add(segments=24,ring_count=12,location=loc);o=bpy.context.object;o.scale=size
 for f in o.data.polygons:f.use_smooth=True
 return apply(o,mat)
def ring(r,t,z,mat):
 bpy.ops.mesh.primitive_torus_add(major_segments=64,minor_segments=12,location=(0,0,z),major_radius=r,minor_radius=t)
 o=bpy.context.object
 for f in o.data.polygons:f.use_smooth=True
 return apply(o,mat)
def cloth(name,width,open,red,lite):
 nx=90;ny=10;v=[];f=[]
 for j in range(ny+1):
  t=j/ny
  for i in range(nx+1):
   u=i/nx;x=(u-.5)*width;period=u*9*2*math.pi
   y=.94-t*(.31 if open else 1.72)+.09*math.cos(period)*(t**5)
   z=.42+math.sin(period)*(.055 if open else .086)*(.5+.5*t)-.07*t
   v.append((x,y,z))
 for j in range(ny):
  for i in range(nx):
   k=j*(nx+1)+i;f.append((k,k+1,k+nx+2,k+nx+1))
 mesh=bpy.data.meshes.new(name);mesh.from_pydata(v,[],f);mesh.update()
 o=bpy.data.objects.new(name,mesh);bpy.context.collection.objects.link(o)
 for m in (red,lite):o.data.materials.append(m)
 for i,p in enumerate(o.data.polygons):p.material_index=((i%nx)//10)%2;p.use_smooth=True
 s=o.modifiers.new('Double faced woven canvas','SOLIDIFY');s.thickness=.025
def light(loc,power,colour,size):
 d=bpy.data.lights.new('Studio softbox','AREA');d.energy=power;d.shape='DISK';d.size=size;d.color=colour
 o=bpy.data.objects.new('Studio softbox',d);bpy.context.collection.objects.link(o);o.location=loc;o.rotation_euler=(-o.location).to_track_quat('-Z','Y').to_euler()
def screen(kind):
 bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
 sc=bpy.context.scene;sc.render.engine='CYCLES';sc.cycles.samples=42;sc.cycles.use_denoising=False;sc.render.film_transparent=True
 sc.render.resolution_x=240;sc.render.resolution_y=240;sc.render.resolution_percentage=100
 sc.render.image_settings.file_format='PNG';sc.render.image_settings.color_mode='RGBA';sc.render.image_settings.compression=65
 sc.view_settings.view_transform='AgX'
 data=bpy.data.cameras.new('Prop orthographic');obj=bpy.data.objects.new('Prop orthographic',data);bpy.context.collection.objects.link(obj)
 obj.location=(0,-1.35,11.5);obj.rotation_euler=(-obj.location).to_track_quat('-Z','Y').to_euler();data.type='ORTHO';data.ortho_scale=3.18;sc.camera=obj
 if sc.world:sc.world.color=(.13,.13,.13)
 light((-3,4,6),680,(1,.77,.56),4)
 light((3,-2,5),360,(.52,.72,1),3)
 light((0,5,2),180,(1,.65,.28),2.5)
 if kind=='lamp':
  disc((0,0,0),1.06,.33,iron)
  disc((0,0,.15),1.00,.25,bronze)
  ring(.85,.075,.31,bronze);ring(.64,.057,.36,steel)
  disc((0,0,.28),.66,.15,iron);sphere((0,0,.385),(.512,.512,.17),honey)
  ring(.48,.023,.474,bronze)
  for i in range(8):
   a=i*math.tau/8;q=(.909*math.cos(a),.909*math.sin(a),.275)
   disc(q,.075,.10,steel,count=8,bevel=.014)
   o=block('Screw slit',(q[0],q[1],.33),(.09,.018,.013),iron,.003);o.rotation_euler.z=a
  for y in (-.22,0,.22):block('Lens cage ribs',(0,y,.51),(math.sqrt(.48**2-y*y)*2,.035,.045),bronze,.012)
 elif kind.startswith('mirror'):
  on=kind.endswith('bright')
  disc((0,0,.13),1.24,.25,iron,(1,.49))
  disc((0,0,.27),1.17,.24,bronze,(1,.48))
  disc((0,0,.37),1.04,.15,silver if not on else gold,(1,.46))
  sphere((0,0,.41),(.93,.358,.076),glass if not on else honey)
  for i in (-1,1):
   for j in (-1,1):sphere((i*.77,j*.344,.398),(.062,.062,.042),steel)
  for i in (-1,1):
   disc((i*1.17,0,.27),.095,.16,steel,count=12)
 else:
  open=kind.endswith('open')
  for x in (-1.16,1.16):
   block('Oak upright',(x,-.08,.03),(.16,2.32,.23),wood,.035)
   block('Copper footing',(x,-1.18,.10),(.27,.20,.28),iron,.037)
   block('Bronze roof bracket',(x,.94,.13),(.23,.26,.29),bronze,.03)
  block('Cross rail',(0,.96,.1),(2.51,.20,.20),wood)
  cloth('Striped linen awning',2.23,open,coral,linen)
  if open:
   roll=disc((0,.95,.32),.16,2.28,coral,bevel=.025);roll.rotation_euler.y=math.pi/2
   for x in (-.61,.61):block('Tied leather band',(x,.91,.47),(.075,.28,.05),bronze,.016)
   block('Pull cord',(0,.30,.23),(.038,.63,.045),linen,.01);sphere((0,-.02,.24),(.08,.10,.05),bronze)
  else:
   for i in range(6):sphere((-.94+i*.376,-.85,.33),(.12,.085,.053),coral if i%2 else linen)
 sc.render.filepath=str(out/(kind+'.png'));bpy.ops.render.render(write_still=True)
iron=material('Gunmetal enamel',(.035,.031,.047),(.12,.086,.103),.66,.36,34)
bronze=material('Hammered bronze',(.18,.074,.035),(.69,.35,.12),.74,.38,26)
steel=material('Blued rim',(.17,.18,.22),(.51,.52,.57),.78,.28,46)
honey=material('Warm ribbed lens',(.71,.25,.055),(1,.72,.27),.08,.34,28,.58)
silver=material('Pewter frame',(.23,.27,.38),(.56,.64,.80),.72,.29,40)
glass=material('Brushed blue mirror',(.19,.25,.43),(.65,.72,.91),.48,.32,12,.09)
gold=material('Warm reflected frame',(.71,.32,.082),(.99,.79,.37),.53,.27,13,.2)
wood=material('Worn reddish oak',(.11,.047,.04),(.35,.17,.107),.02,.61,25)
coral=material('Dusty coral woven fabric',(.28,.053,.08),(.65,.24,.27),.0,.83,90)
linen=material('Natural canvas',(.56,.31,.24),(.95,.74,.58),.0,.84,92)
for prop in ('lamp','mirror-rest','mirror-bright','awning-open','awning-closed'):screen(prop)
