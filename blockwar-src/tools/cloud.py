# 立体の雲の絵：3次元のもや（ノイズ）を光で照らして、横長の空の絵にする。R=明るさ G=厚み（透け具合）
import numpy as np, time
from PIL import Image
rs=np.random.RandomState(4); N=96
def layer(f):
    g=rs.rand(f,f,f); t=np.arange(N)/N*f; i=t.astype(int); u=t-i; u=u*u*(3-2*u); j=(i+1)%f
    a=g[i]*(1-u)[:,None,None]+g[j]*u[:,None,None]; a=a[:,i]*(1-u)[None,:,None]+a[:,j]*u[None,:,None]; return a[:,:,i]*(1-u)+a[:,:,j]*u
fb=sum(layer(f)*a for f,a in((4,.5),(8,.27),(16,.14),(32,.09))).astype(np.float32); lo,hi=np.percentile(fb,[1,99]); fb=(fb-lo)/(hi-lo)
det=sum(layer(f)*a for f,a in((8,.45),(16,.3),(32,.25))).astype(np.float32); det=(det-det.min())/(det.max()-det.min())
def samp(T,x,y,z):
    x,y,z=[np.mod(v,1)*N for v in(x,y,z)]; i,j,k=x.astype(np.int32),y.astype(np.int32),z.astype(np.int32); a,b,c=x-i,y-j,z-k; I,J,K=(i+1)%N,(j+1)%N,(k+1)%N; i%=N;j%=N;k%=N
    return ((T[i,j,k]*(1-a)+T[I,j,k]*a)*(1-b)+(T[i,J,k]*(1-a)+T[I,J,k]*a)*b)*(1-c)+((T[i,j,K]*(1-a)+T[I,j,K]*a)*(1-b)+(T[i,J,K]*(1-a)+T[I,J,K]*a)*b)*c
B,TP=1.25,2.0 # 雲の底と頂上 (km)
W,H=2048,512; MAXE=1.15
sun=np.array([-.66,.44,.46]); sun/=np.linalg.norm(sun)
def dens(x,y,z):
    h=(y-B)/(TP-B); cov=samp(fb,x*.105+.21,0*x+.3,z*.105+.6); big=samp(fb,x*.27,y*.36,z*.27); d=samp(det,x*.8,y*.8,z*.8); d2=samp(det,x*2.9,y*2.9,z*2.9)
    shape=np.clip(h/.10,0,1)*np.clip((1-h)/.55,0,1)
    v=big*.62+cov*.72-.885-.05*np.clip((np.hypot(x,z)-6)/9,0,1.6)-.26*np.clip(h-.15,0,1)
    v=v-(1-np.clip(v*4,0,1))*.0-(d*.30+d2*.13-.16)*.62
    return np.clip(v*5.5,0,1)*shape*(np.abs(h-.5)<=.5)
out=np.zeros((H,W,2),np.float32); t0=time.time()
for r0 in range(0,H,32):
    v=(np.arange(r0,r0+32)+.5)/H; e=(v**1.35)*MAXE+.012; az=(np.arange(W)+.5)/W*2*np.pi-np.pi
    e,az=np.meshgrid(e,az,indexing='ij'); d=np.stack([np.cos(e)*np.cos(az),np.sin(e),np.cos(e)*np.sin(az)],-1).astype(np.float32)
    Re=600.; s1=lambda h:-Re*d[...,1]+np.sqrt((Re*d[...,1])**2+2*Re*h+h*h)
    a,b=s1(B),np.minimum(s1(TP),s1(B)+9); n=76; dt=(b-a)/n; T=np.ones_like(a); L=np.zeros_like(a); jit=rs.rand(*a.shape)
    mu=(d*sun).sum(-1); ph=.62+.55*np.clip(mu,0,1)**6
    for i in range(n):
        s=a+(i+jit)*dt; x,z=d[...,0]*s,d[...,2]*s; y=np.sqrt((Re+0)**2+s*s+2*Re*s*d[...,1])-Re; m=T>.02
        if not m.any(): break
        rho=np.zeros_like(a); rho[m]=dens(x[m],y[m],z[m]); q=rho>.01
        if q.any():
            od=0
            for k in(.06,.14,.28,.5): od=od+dens(x[q]+sun[0]*k,y[q]+sun[1]*k,z[q]+sun[2]*k)*k*1.1
            li=np.exp(-od*4.2)*.62+np.exp(-od*1.0)*.28; pw=1-.55*np.exp(-rho[q]*5); hh=np.clip((y[q]-B)/(TP-B),0,1); amb=.44+.26*hh
            c=np.clip(li*pw*1.25*ph[q]+amb,0,1.6); A=1-np.exp(-rho[q]*dt[q]*15); L[q]+=T[q]*A*c; T[q]*=1-A
    A=1-T; out[r0:r0+32,:,1]=A; out[r0:r0+32,:,0]=np.where(A>.004,L/np.maximum(A,.004),.8)
    print(r0,round(time.time()-t0),flush=True)
np.save('cloud.npy',out)
