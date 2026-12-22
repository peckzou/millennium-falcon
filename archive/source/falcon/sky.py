import numpy as np
from scipy.ndimage import map_coordinates
from PIL import Image
rng=np.random.default_rng(745)
h,w=1024,2048
y,x=np.mgrid[0:h,0:w].astype('f')/h
def noise(s):
 return map_coordinates(rng.normal(size=(s,2*s)).astype('f'),(y*s,x*s),mode='grid-wrap',order=1)
n=sum(noise(i)*(.73**j) for j,i in enumerate([6,12,24,48,96,192,384,768]))
f=sum(noise(i)*(.76**j) for j,i in enumerate([14,28,56,112,224,448,896]))
band=np.exp(-((y-.475-.122*np.sin(x*6.283)-.033*n)/.092)**2)
a=band*np.exp(.41*f-.13*n)
t=(np.sin(x*12+y*7+f*.2)*.5+.5)[:,:,None]
img=[3,7,17]+a[:,:,None]*(t*[20,47,76]+(1-t)*[68,42,31])+np.maximum(0,a-2.1)[:,:,None]*[19,14,12]+rng.normal(0,1.55,(h,w,1))
Image.fromarray(img.clip(0,255).astype('uint8')).save('app/falcon/sky.jpg',quality=93)
b=noise(7)*.5+noise(17)*.33+noise(34)*.26+noise(85)*.15+noise(190)*.1+noise(480)*.065+noise(880)*.054
ocean=np.clip(b+.14,0,1)[:,:,None]
c=np.clip((f+n*.23-.56)*.6,0,1)[:,:,None]
world=([16,57,99]+ocean*[129,80,24])*(1-c)+c*[216,224,223]
Image.fromarray(world.astype('uint8')).save('app/falcon/world.jpg',quality=92)
v=(214+noise(17)*7+noise(72)*7+noise(450)*12+noise(950)*13)[:512,:512]
Image.fromarray(v.clip(0,255).astype('uint8')).save('app/falcon/metal.jpg',quality=93)
