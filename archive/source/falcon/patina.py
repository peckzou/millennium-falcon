"""Continuous periodic fields for accumulated soil, oil, and scuffs in world space."""
from PIL import Image,ImageDraw
import numpy as np
from scipy.ndimage import map_coordinates
rng=np.random.default_rng(4431)
n=1024
y,x=np.mgrid[:n,:n]/n
def field(h,w=None):
    w=w or h
    return map_coordinates(rng.normal(size=(h,w)),[y*h,x*w],order=1,mode='grid-wrap')
dust=field(6)*.62+field(14)*.47+field(29)*.37+field(53)*.28+field(162)*.33+field(353)*.3+field(n)*.33
oil=field(5,67)*.4+field(8,140)*.31+field(7)*.51+field(15)*.37+field(21,412)*.37+field(96)*.23
scratches=Image.new('L',(n,n),0)
d=ImageDraw.Draw(scratches)
for i in range(4100):
    u,v=rng.integers(1,n-1,2)
    d.line((u,v,u+rng.integers(-5,5),v+rng.integers(-25,25)),int(rng.integers(75,255)),1)
mask=np.asarray(scratches)*np.clip(.48+field(16)*.43,0,1)
m=np.stack([127+dust*42,127+oil*51,mask],axis=-1)
Image.fromarray(m.clip(0,255).astype(np.uint8)).save('app/falcon/patina.jpg',quality=94,subsampling=0)
