import numpy as np, random
from PIL import Image,ImageDraw,ImageFilter,ImageFont
from scipy.ndimage import zoom
random.seed(24);np.random.seed(234)
N=384
def noise(a,b=None):
 b=b or a
 return zoom(np.random.randn(a,b),(N/a,N/b),order=1)
atlas=Image.new('RGB',(8*N,8*N))
Y,X=np.mgrid[:N,:N]
D=np.minimum.reduce([X,Y,N-1-X,N-1-Y])
for i in range(64):
 cloud=noise(7)*9+noise(21)*6+noise(48)*5+noise(137)*6+noise(N)*11
 grime=noise(5,128)*5
 edge=np.exp(-D/17)
 scorch=np.zeros_like(X,dtype=float)
 for j in range(random.randrange(1,6)):
  x=random.randrange(N);w=random.randrange(3,36)
  scorch+=random.uniform(17,85)*np.exp(-((X-x)/w)**2-Y/random.randrange(25,193))
 a=225+cloud+grime-65*edge-90*np.exp(-D/2.4)+22*np.exp(-((D-5)/1.5)**2)-scorch
 rust=np.maximum(0,noise(12)+noise(50)*.65+edge*2-1.75)
 im=Image.fromarray(np.stack([a+2,a-rust*12,a-3-rust*26],axis=-1).clip(0,255).astype('uint8'))
 d=ImageDraw.Draw(im)
 for x in [14,N-15]:
  for y in [15,N-15,127,253]:
   d.ellipse((x-3,y-3,x+3,y+3),'#65605b');d.ellipse((x-2,y-1,x+2,y+3),'#bab6ac')
 for j in range(random.randrange(1,5)):
  x=random.randint(28,310);y=random.choice([5,353,random.randint(25,325)])
  w=random.randint(14,45)
  d.rectangle((x,y,x+w,y+19),'#746e66')
  d.rectangle((x+2,y+2,x+w-2,y+15),'#c1bdb6')
  d.line((x+3,y+3,x+w-3,y+3),'#eeebe1',2)
 if i%4==0:
  for j in range(7):d.rectangle((30,35+j*7,87,38+j*7),'#4d4946')
 if i%3==0:
  d.rectangle((250,301,349,322),'#a5a19b',width=2)
  d.text((255,304),'L-%04d  //  '%(1094+i),'#3a3b3c')
 for j in range(110):
  x=random.randint(0,N);y=random.randint(0,N)
  d.line((x,y,x+random.randint(-3,4),y+random.randint(1,15)),random.choice(['#f6f5e7','#9e968b','#c4baae']),1)
 atlas.paste(im,(i%8*N,i//8*N))
atlas.save('app/falcon/armor.jpg',quality=92)
