# blender -b -t 5 -P tools/render-bakery-opening.py
import bpy, math, random, runpy
from mathutils import Vector
from pathlib import Path
h=runpy.run_path(str(Path(__file__).with_name('render-mirror-alley.py')))
material,apply,box,ball,flat,light,setup,save=(h[k] for k in ('material','apply','box','ball','flat','light','setup','save'))
R=random.Random(426)
stones=[material('Damp cobble '+str(i),(.06+i*.01,.055+i*.009,.075+i*.008),(.17+i*.022,.15+i*.019,.18+i*.022),.67,scale=8) for i in range(5)]
oak=material('Bakery dark oak',(.070,.034,.026),(.24,.108,.065),.58,scale=12)
plum=material('Plum weatherboards',(.087,.036,.066),(.26,.117,.15),.63,scale=6)
chalk=material('Old buttery lime render',(.19,.122,.079),(.43,.283,.17),.81,scale=5)
copper=material('Worn brass frame',(.181,.075,.032),(.71,.37,.15),.34,.67,scale=9)
purple=material('Blue-brown tile roof',(.051,.047,.079),(.15,.127,.184),.68,scale=9)
amber=material('Shop window light',(.38,.12,.026),(.98,.51,.16),.36,0,.78,scale=11)
smoke=material('Blue shop glazing',(.034,.055,.098),(.111,.157,.236),.31,.24,scale=12)
bread=material('Bread crust and toasted seams',(.236,.085,.025),(.62,.321,.093),.64,scale=13)
flour=material('Pale crust scoring',(.59,.393,.208),(.82,.69,.49),.84,scale=15)
canvas=material('Rose-striped awning',(.216,.055,.085),(.55,.207,.23),.87,scale=16)
linen=material('Natural linen',(.47,.272,.195),(.86,.65,.47),.80,scale=16)
leaves=material('Dusk laurels',(.034,.071,.052),(.135,.205,.126),.82,scale=12)
terracotta=material('Terracotta planter',(.16,.062,.052),(.38,.181,.128),.77,scale=9)
catFur=material('Ginger plush fur',(.45,.17,.047),(.81,.427,.155),.82,scale=18)
catStripe=material('Ginger tabby stripes',(.25,.073,.031),(.43,.165,.057),.79,scale=19)
catCream=material('Cream plush muzzle',(.57,.363,.203),(.85,.67,.455),.82,scale=17)
catNose=material('Warm rose nose and ears',(.32,.102,.095),(.55,.24,.2),.76)
pupil=material('Deep amber eyes',(.07,.032,.026),(.192,.077,.027),.31)
def tube(name,pts,r,mat):
 d=bpy.data.curves.new(name,'CURVE');d.dimensions='3D';d.resolution_u=12;d.bevel_depth=r;d.bevel_resolution=3
 sp=d.splines.new('BEZIER');sp.bezier_points.add(len(pts)-1)
 for point,v in zip(sp.bezier_points,pts):
  point.co=v;point.handle_left_type='AUTO';point.handle_right_type='AUTO'
 o=bpy.data.objects.new(name,d);bpy.context.collection.objects.link(o);d.materials.append(mat);return o
def bar(a,b,w,mat,name='Trim'):
 a,b=Vector(a),Vector(b);o=box(name,(a+b)*.5,(w,w,(b-a).length),mat,w*.13)
 o.rotation_euler=(b-a).to_track_quat('Z','Y').to_euler();return o
def loaf(x,y,z,m,angle=0):
 o=ball('Baked loaf',(x,y,z),(.205*m,.105*m,.108*m),bread);o.rotation_euler.z=angle
 for i in (-1,0,1):
  ball('Flour dust on loaf',(x+i*.08*m,y+.011*m,z+.091*m),(.041*m,.066*m,.014*m),flour)
def shop(v,s,on,display=True):
 x,y,z=v
 def p(c):return tuple(k+s*j for k,j in zip((x,y,z),c))
 def d(q):return tuple(i*s for i in q)
 box('Stone bakery step',p((0,0,.12)),d((3.13,1.98,.24)),stones[2])
 box('Bakery building',p((0,.17,1.24)),d((2.95,1.70,2.23)),chalk)
 box('Old oak fascia',p((0,-.72,1.66)),d((2.94,.21,.28)),oak)
 box('Copper top of fascia',p((0,-.80,1.82)),d((3.0,.29,.09)),copper)
 for sx in (-1,1):
  box('Recessed door post',p((sx*1.365,-.75,1.02)),d((.19,.32,1.33)),plum)
  o=box('Bakery small pitched roof',p((sx*.77,.14,2.45)),d((1.77,2.05,.17)),purple);o.rotation_euler.y=sx*.36
  for i in range(7):bar(p((0,-.81+i*.31,2.74)),p((sx*1.61,-.81+i*.31,2.17)),.045*s,purple,'Roof seam')
 for sx,m in [(-.78,plum),(.77,oak)]:
  box('Display back',p((sx,-.724,1.05)),d((1.05,.12,1.01)),amber if on and sx>0 else smoke)
  for j in (-.50,.50):box('Side window mullion',p((sx+j,-.812,1.04)),d((.09,.12,1.10)),m)
 for yy,zz in [(-.852,.74),(-.881,1.15)]:
  box('Display shelf',p((.75,yy,zz)),d((1.06,.23,.081)),oak)
  if display:
   for ix in range(3):loaf(*p((.44+ix*.29,-.91,zz+.115)),s*.65)
 box('Door kick panel',p((-.82,-.81,.45)),d((.94,.14,.45)),plum)
 ball('Door knob',p((-.41,-.936,.94)),(.047*s,.036*s,.047*s),copper)
 for j in range(13):
  o=box('Awning strip',p((-.0+(j-6)*.217,-.96,1.59)),d((.222,.38,.08)),canvas if j%2==0 else linen,.024);o.rotation_euler.x=.28
  ball('Soft awning scallop',p(((j-6)*.215,-1.14,1.535)),(.112*s,.051*s,.071*s),canvas if j%2==0 else linen)
 for k in (-1,1):bar(p((k*1.41,-.85,1.55)),p((k*1.32,-1.19,1.41)),.069*s,oak,'Awning bracket')
 ball('Bread insignia',p((.04,-.868,1.70)),(.192*s,.036*s,.105*s),bread)
 for i in (-1,0,1):ball('Braided sign seam',p((i*.062,-.911,1.70)),(.028*s,.013*s,.061*s),flour)
def planter(x,y,z,m=.65):
 box('Terra cotta planter',(x,y,z+.20*m),(.68*m,.65*m,.42*m),terracotta,.061)
 for _ in range(13):
  a=R.uniform(0,math.tau);r=R.uniform(.04,.31)*m
  q=(x+r*math.cos(a),y+r*math.sin(a),z+R.uniform(.38,.77)*m)
  o=ball('Rounded laurel leaf',q,(.18*m,.103*m,.055*m),leaves);o.rotation_euler.z=a
def second_floor(side,x,y,h):
 for z in (2.4,3.21,h-.28,h):
  box('Local stone wall band',(x,y,z),(.29,3.27,.15),stones[2])
 for u in (-.85,.88):
  ye=y+u
  box('Upper glazed window',(x-side*.09,ye,3.83),(.15,.71,.85),amber if side>0 and u>0 else smoke)
  for dy in (-.39,0,.39):box('Thin iron lattice',(x-side*.17,ye+dy,3.83),(.065,.051,.89),copper,.011)
  box('Window low sill',(x-side*.20,ye,3.36),(.33,.91,.13),stones[4])
def scene():
 s=setup((-.2,-8.7,5.7),(0,7,1.22),(600,960),False,lens=34);s.cycles.samples=38
 box('Foundation under cobbles',(0,9,-.27),(23,49,.36),stones[0],0)
 blocks=[box('Uneven street cobbles',(0,-141,-5),(.66,.49,.14),k,.055) for k in stones]
 for row in range(53):
  for j in range(12):
   o=blocks[R.randrange(5)].copy();bpy.context.collection.objects.link(o)
   o.location=((j-5.6)*.69+(.30 if row%2 else 0)+R.uniform(-.018,.018),-4.8+row*.515,R.uniform(-.018,.020))
   o.rotation_euler.z=R.uniform(-.024,.024)
 for side in (-1,1):
  x=side*3.30
  for i,y in enumerate((.9,4.3,7.7,11.1,14.5,17.9)):
   height=R.uniform(4.62,5.66)
   box('Gabled rowhouse mass',(x+side*.86,y,height/2),(1.76,3.26,height),chalk if (i+side)%3 else plum,.081)
   second_floor(side,x,y,height)
   box('Sliding ground door',(x-side*.12,y,1.26),(.27,1.63,2.11),plum if i%2 else oak)
   box('Ground door glass',(x-side*.28,y,1.58),(.071,1.34,1.04),amber if side==-1 and i==2 else smoke)
   for dy in (-.37,0,.37):box('Wooden door muntins',(x-side*.32,y+dy,1.60),(.047,.046,1.08),oak,.008)
   roofBlock=box('Tile roof overhang',(x-side*.18,y,height+.027),(.76,3.39,.19),purple)
   roofBlock.rotation_euler.y=.22*side
   for j in range(8):box('Roof tile lip',(x-side*.49,y-1.51+j*.43,height-.071),(.28,.26,.12),purple,.055)
  for i in range(16):box('Shop-side paving curb',(x-side*.55,-1+i*1.10,.05),(.51,1.03,.18),stones[3],.057)
 # The hero storefront is offset far enough that it cannot be mistaken for a control.
 shop((-2.64,5.73,0),1.13,True)
 shop((3.3,8.33,-.04),.95,False,False)
 for (x,y) in [(-2.64,2.03),(-2.68,7.21),(2.75,.02),(2.76,7.35),(2.78,11.19)]:planter(x,y,0,.86)
 for j,y in enumerate((3.2,9.7,16.5)):
  pts=[(-3.32,y,4.42),(0,y,3.72),(3.32,y,4.58)]
  tube('String of bakery lights',pts,.021,oak)
  for i in range(8):
   x=-2.84+i*.81;z=3.73+.60*(x/3)**2+.022*x
   ball('Hanging amber bulb',(x,y,z-.086),(.067,.062,.093),amber)
 # End of the alley and a glimpse of the sky, rather than a black void.
 box('End-of-lane building',(.1,22,1.25),(4.3,.95,2.49),plum)
 for u in (-1.37,0,1.35):
  box('Far panes',(u,21.46,1.56),(.64,.12,.73),amber if u<0 else smoke)
  box('Far sill',(u,21.43,1.18),(.83,.18,.12),stones[2])
 for u in (-1,1):
  o=box('End pitched roof',(u,22,2.71),(2.4,1.35,.18),purple);o.rotation_euler.y=u*.34
 # Stylized moon and a few small stars behind the village silhouettes.
 night=bpy.data.materials.new('Bakery night sky');night.use_nodes=True;n=night.node_tree.nodes;l=night.node_tree.links
 em=n.new('ShaderNodeEmission');tex=n.new('ShaderNodeTexCoord');xyz=n.new('ShaderNodeSeparateXYZ');l.new(tex.outputs['Generated'],xyz.inputs[0])
 r=n.new('ShaderNodeValToRGB');r.color_ramp.elements[0].position=.16;r.color_ramp.elements[0].color=(.128,.123,.229,1);r.color_ramp.elements[1].position=.66;r.color_ramp.elements[1].color=(.026,.035,.103,1)
 l.new(xyz.outputs['Z'],r.inputs[0]);l.new(r.outputs[0],em.inputs[0]);l.new(em.outputs[0],n.get('Material Output').inputs[0])
 wall=box('Indigo celestial backdrop',(0,55,12),(70,.037,28),night,0);wall.visible_shadow=False;wall.visible_diffuse=False;wall.visible_glossy=False
 skyLight=bpy.data.materials.new('Soft creamy moon');skyLight.use_nodes=True;n=skyLight.node_tree.nodes;l=skyLight.node_tree.links
 emit=n.new('ShaderNodeEmission');emit.inputs[0].default_value=(.94,.81,.58,1);emit.inputs[1].default_value=.76;l.new(emit.outputs[0],n.get('Material Output').inputs[0])
 # Parallel arc outlines give the little moon a crescent rather than a bright coin.
 x,y,z=4.84,39.5,9.45
 pts=[(x-.53*math.sin(math.pi*i/24),y,z+.61*math.cos(math.pi*i/24)) for i in range(25)]
 pts+= [(x-.22*math.sin(math.pi*i/24),y,z-.61*math.cos(math.pi*i/24)) for i in range(1,24)]
 mesh=bpy.data.meshes.new('Crescent perimeter');mesh.from_pydata(pts,[],[tuple(range(len(pts)))]);mesh.update()
 moon=bpy.data.objects.new('Bakery crescent moon',mesh);bpy.context.collection.objects.link(moon);apply(moon,skyLight)
 for j in range(34):
  rx=R.uniform(-23,23);rz=R.uniform(6.6,14.8);d=R.uniform(.018,.037)
  ball('Quiet high star',(rx,50,rz),(d,d*.31,d),skyLight)
 light('High night spill',(-4,7,10.2),1180,(.58,.61,1),7,target=(0,7,0))
 light('Lavender soft fill',(5,-4,6),730,(.59,.48,1),6,target=(0,5,0))
 light('Bakery cast warmth',(-2.1,4.8,1.29),117,(1,.49,.21),.53)
 light('Window on the far left',(-2.59,7.8,2),44,(1,.37,.17),.40)
 light('Soft warm falloff at village exit',(0,21,1.8),69,(1,.53,.21),.54)
 save(s,'bakery-opening-render.png')
def shop_media(on):
 s=setup((3.04,-9.2,4.15),(0,0,1.12),(235,235),True,scale=3.74);s.cycles.samples=32
 shop((0,0,0),.92,on)
 light('Warm bread key',(-3,-4,5),560,(1,.73,.56),3.1,target=(0,0,1))
 light('Moon edge',(3,1,3.8),330,(.46,.59,1),2.8,target=(0,0,1))
 if on:light('Light in the oven display',(.68,-1.2,1.06),60,(1,.45,.15),.42)
 save(s,'props/bakery-front-'+('on' if on else 'off')+'.png')
def ear(x,y,z,rot):
 o=flat((x,y,z),.202,.45,catFur,face=(0,0,1),scale=(1,.61),corners=3)
 o.rotation_euler.z=rot
 # Raised triangular ears: use an actual tapered mesh oriented up.
 pts=[(x-.19,y-.13,z-.08),(x+.19,y-.13,z-.08),(x+.15*rot,y-.04,z+.37),
      (x-.16,y+.13,z-.08),(x+.16,y+.13,z-.08),(x+.15*rot,y+.06,z+.34)]
 mesh=bpy.data.meshes.new('Triangular plush ear');mesh.from_pydata(pts,[],[(0,1,2),(5,4,3),(1,4,5,2),(3,0,2,5),(4,1,0,3)]);mesh.update()
 o=bpy.data.objects.new('Tapered triangular ear',mesh);bpy.context.collection.objects.link(o);apply(o,catFur,.055)
 mesh2=bpy.data.meshes.new('Rose ear liner')
 mesh2.from_pydata([(x-.107,y-.144,z+.02),(x+.104,y-.144,z+.02),(x+.12*rot,y-.086,z+.26)],[],[(0,1,2)]);mesh2.update()
 o=bpy.data.objects.new('Pale inner ear',mesh2);bpy.context.collection.objects.link(o);apply(o,catNose)
def kitty(awake):
 s=setup((1.75,-9.5,4.23),(0,0,.66),(235,235),True,scale=3.08);s.cycles.samples=32
 base=ball('Soft wool mat',(0,0,.067),(1.26,.74,.07),plum)
 ball('Curled up plush body',(.28,.14,.47),(.74,.50,.402),catFur)
 ball('Round head',(-.40,-.22,.66 if awake else .55),(.46,.36,.355),catFur)
 head=.66 if awake else .55
 ear(-.67,-.23,head+.23,-.33);ear(-.17,-.21,head+.23,.33)
 for x in (-.57,-.23):ball('Cream cheek',(x,-.491,head-.13),(.202,.118,.143),catCream)
 ball('Tiny rose nose',(-.41,-.606,head-.065),(.084,.039,.057),catNose)
 for x in (-.58,-.24):
  if awake:
   ball('Open watchful eye',(x,-.544,head+.034),(.084,.040,.093),pupil)
   ball('Eye glint',(x-.013,-.584,head+.065),(.022,.013,.022),flour)
  else:
   tube('Curved sleeping eyelid',[(x-.084,-.551,head+.02),(x,-.568,head-.02),(x+.078,-.552,head+.016)],.017,pupil)
 for y in (-.43,-.21):ball('Folded paws',(.08,y,.17),(.29,.173,.136),catCream)
 tube('Swept curled fluffy tail',[(.8,.34,.41),(1.10,.08,.36),(1.02,-.47,.19),(.47,-.64,.15),(.13,-.60,.19)],.118,catFur)
 for x in (.10,.38,.64):
  tube('Tabby on the curved back',[(x,.30,.774),(x+.065,.08,.85),(x+.11,-.19,.76)],.029,catStripe)
 for sx in (-1,1):
  for j in range(2):tube('Soft whiskers',[(-.41+sx*.20,-.594,head-.14+j*.050),(-.41+sx*.39,-.609,head-.13+j*.081)],.009,catCream)
 light('Kitten warm key',(-2.8,-4,5),575,(1,.72,.52),3,target=(0,0,0))
 light('Kitten moon edge',(3,1.2,4.1),290,(.47,.58,1),2.5,target=(0,0,0))
 save(s,'props/bakery-cat-'+('alert' if awake else 'asleep')+'.png')
scene()
shop_media(False);shop_media(True)
kitty(False);kitty(True)
