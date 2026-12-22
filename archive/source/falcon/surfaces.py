# Original, tileable deck and bulkhead textures in linear architectural panels
from PIL import Image,ImageDraw,ImageFont,ImageFilter
import numpy as np,random
rng=np.random.default_rng(921)
random.seed(141)
N=1024
def noise(k):
 return np.array(Image.fromarray(rng.normal(0,1,(k,k)).astype('f')).resize((N,N),Image.Resampling.BICUBIC))
def finish(im,name):
 x=np.array(im,dtype=float)
 q=noise(7)*6+noise(34)*6+noise(150)*3+noise(1024)*9
 x+=q[:,:,None]
 Image.fromarray(x.clip(0,255).astype('uint8')).save('app/falcon/'+name+'.jpg',quality=93)
font=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf',17)
for style in ['grating','alloy','lining']:
 im=Image.new('RGB',(N,N),'#16191c')
 d=ImageDraw.Draw(im)
 for i in range(4):
  for j in range(2):
   x,y=i*256,j*512
   base=random.choice(['#716f66','#84837e','#706e68']) if style=='grating' else random.choice(['#b4aa98','#c2b8a6','#a89e8a','#aaa89f'])
   d.rounded_rectangle((x+3,y+3,x+253,y+509),11,base,'#46423e',4)
   d.line((x+12,y+9,x+244,y+9),'#c4c1b9',3)
   for a in (x+17,x+239):
    for b in (y+17,y+495,y+256):
     d.ellipse((a-6,b-6,a+6,b+6),'#373638');d.ellipse((a-4,b-3,a+4,b+4),'#86827c');d.line((a-2,b-2,a+2,b+2),'#383737',1)
   if style=='grating':
    for l in range(19):
     for k in range(3):
      u=x+27+69*k;v=y+30+l*24
      d.rounded_rectangle((u,v,u+64,v+17),6,'#a09d98')
      d.rounded_rectangle((u,v,u+64,v+13),5,'#1b1f20')
      d.line((u+4,v+10,u+60,v+10),'#454747',2)
   if style=='lining':
    for k in range(4):
     v=y+19+k*119
     d.rounded_rectangle((x+27,v,x+229,v+114),12,'#918778','#5c554a',4)
     d.rounded_rectangle((x+32,v+5,x+223,v+106),11,'#c3b7a1','#d1c6b1',3)
   if style=='alloy':
    d.rectangle((x+31,y+38,x+224,y+310),outline='#555149',width=3)
    d.rectangle((x+36,y+43,x+219,y+305),outline='#dfd4c0',width=2)
    for k in range(7):d.line((x+55,y+78+k*16,x+201,y+78+k*16),'#473f32',6)
    d.text((x+52,y+216),'YT   /   0'+str(i+3*j),font=font,fill='#554f47')
    for k in range(4):d.rectangle((x+44+k*27,y+341,x+60+k*27,y+357),'#753d28')
    d.rectangle((x+72,y+407,x+180,y+442),fill='#665f54',outline='#c9c4ba',width=3)
    d.rectangle((x+80,y+419,x+172,y+430),'#242421')
 for k in range(2700):
  u=random.randrange(N);v=random.randrange(N);d.line((u,v,u+random.randint(-5,5),v+random.randint(1,13)),random.choice(['#b6a792','#726c64']),1)
 finish(im,style)
