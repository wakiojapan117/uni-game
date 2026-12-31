import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter as gf
clip=np.clip; O='/home/claude/uni-game/blockwar-src/src/maps/'
c=np.load('cloud.npy'); H,W=c.shape[:2]; L,A=c[...,0],c[...,1]; bl=lambda a,s:gf(a,s,mode=('nearest','wrap'))
k=int(H*.32); f=clip(np.arange(H)/k,0,1)[:,None]; Ls,As=bl(L*A,1.3)/(bl(A,1.3)+1e-3),bl(A,1.3); L=L*f+Ls*(1-f); A=A*f+As*(1-f)
La=bl(L*A,6)/(bl(A,6)+1e-3); L=np.where(A>.05,L,La)
im=np.stack([clip(L/1.3,0,1),A,clip(L/1.3,0,1)],-1); Image.fromarray((im[::-1]*255).round().astype('uint8')).save(O+'port2_sky.webp',quality=86,method=6)
e=np.linspace(0,1,H)[:,None]; sky=np.stack([.60-.38*e,.76-.32*e,.90-.18*e],-1)*np.ones((1,W,1)); im=sky*(1-A[...,None])+clip(L,0,1)[...,None]**.8*A[...,None]
Image.fromarray((clip(im[::-1],0,1)*255).astype('uint8')).save('c.jpg',quality=88); print(A.mean())
im=Image.open('/home/claude/bf/tex/leaf.webp').convert('RGBA'); a=np.asarray(im).astype(float); al=a[...,3:]/255; w=gf(al[...,0],12)+1e-3
r=np.stack([gf(a[...,k]*al[...,0],12)/w for k in range(3)],-1); a[...,:3]=np.where(al>.02,a[...,:3],r); Image.fromarray(clip(a,0,255).astype('uint8'),'RGBA').resize((1024,1024),Image.LANCZOS).save(O+'port2_leaf.webp',quality=82,alpha_quality=80,method=6,exact=True)
