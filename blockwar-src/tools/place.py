# 港2の植物・旗・舟：置く場所を港町の形から計算して port2.json に書く
import json,math,random,collections
import numpy as np
F=json.load(open('/tmp/faces.json')); D=json.load(open('/home/claude/uni-game/blockwar-src/src/maps/port.json')); R=random.Random(12)
FX,FZ=D['f']; X0,Z0=-56,-34; G=.25; NX,NZ=448,272
lo=collections.defaultdict(list)
for a,c,e,g,y0,y1 in D['col']:
    for i in range(round((a-X0)/G),round((e-X0)/G)):
        for j in range(round((c-Z0)/G),round((g-Z0)/G)):
            if 0<=i<NX and 0<=j<NZ: lo[i,j].append((y0,y1))
inv=np.zeros((NX,NZ),bool)
for a,c,e,g in D['inv']:
    i0,i1,j0,j1=[round(v/G) for v in(a-X0,e-X0,c-Z0,g-Z0)]; inv[max(0,i0):i1,max(0,j0):j1]=1
LV=[0,.9,3.7]
def free(i,j,L,h=1.9): return not any(y0<L+h and y1>L+.12 for y0,y1 in lo[i,j])
def floor(i,j,L): return L==0 or any(abs(y1-L)<.06 for y0,y1 in lo[i,j])
walk={(i,j,L) for i in range(NX) for j in range(NZ) if not inv[i,j] for L in LV if floor(i,j,L) and free(i,j,L)}
print('walk',len(walk))
# walls of the drawn mesh
W=[]; GL=[]
for f in F:
    if f['kind']==2: continue
    v=np.array(f['v']); y0,y1=v[:,1].min(),v[:,1].max(); n=f['n']
    if f['m'] in(10,11): GL.append(v.mean(0)); continue
    if abs(n[1])>.2 or y1-y0<.35 or f['m'] not in(2,3,4,5,6,14,15,8,12): continue
    p=v[:,[0,2]]; a=p[0]; k=max(range(4),key=lambda q:np.hypot(*(p[q]-a))); b=p[k]
    if np.hypot(*(b-a))<.25: continue
    W.append((a[0],a[1],b[0],b[1],y0,y1,n[0],n[2],f['m']))
W=np.array(W); GL=np.array(GL); print('walls',len(W),'glass',len(GL))
def near(x,z,y,mx=.6):
    s=W[(W[:,4]<y)&(W[:,5]>y)&(np.minimum(W[:,0],W[:,2])<x+mx)&(np.maximum(W[:,0],W[:,2])>x-mx)&(np.minimum(W[:,1],W[:,3])<z+mx)&(np.maximum(W[:,1],W[:,3])>z-mx)]
    if not len(s): return None
    d=s[:,2:4]-s[:,0:2]; t=np.clip(((x-s[:,0])*d[:,0]+(z-s[:,1])*d[:,1])/(d**2).sum(1),0,1); q=s[:,0:2]+d*t[:,None]; r=np.hypot(q[:,0]-x,q[:,1]-z); fr=((x-q[:,0])*s[:,6]+(z-q[:,1])*s[:,7])>-.02; r=np.where(fr,r,9); i=r.argmin()
    if r[i]>mx: return None
    n=s[i,6:8]/np.hypot(*s[i,6:8]); return q[i],n,int(s[i,8]),r[i],s[i,5]
# 屋根の下か（大きめの水平な面が頭の上にある）
RF=np.zeros((NX,NZ),np.float32)
for f in F:
    if f['kind']==2 or abs(f['n'][1])<.35: continue
    v=np.array(f['v']); a,b=v.min(0),v.max(0)
    if (b[0]-a[0])*(b[2]-a[2])<.12 or b[1]<2.6: continue
    i0,i1,j0,j1=[int(round((q-o)/G)) for q,o in((a[0],X0),(b[0],X0),(a[2],Z0),(b[2],Z0))]; RF[max(0,i0):max(0,i1),max(0,j0):max(0,j1)]=np.maximum(RF[max(0,i0):max(0,i1),max(0,j0):max(0,j1)],a[1])
def roof(x,z,L): i,j=int((x-X0)/G),int((z-Z0)/G); return RF[min(NX-1,max(0,i)),min(NZ-1,max(0,j))]>L+1.9
edge=[]
for (i,j,L) in walk:
    if any((i+a,j+b,L) not in walk and not inv[min(NX-1,i+a),min(NZ-1,j+b)] and not free(i+a,j+b,L,.6) for a,b in((1,0),(-1,0),(0,1),(0,-1)) if 0<=i+a<NX and 0<=j+b<NZ): edge.append((i,j,L))
edge.sort(); R.shuffle(edge); print('edge',len(edge))
def nz(x,z,s=.23): return .5+.25*math.sin(x*s*3.1+math.cos(z*s*2.3)*1.7)+.25*math.sin(z*s*3.7+math.sin(x*s*1.9)*2.1)
out={'grass':[],'pots':[],'ivy':[],'bush':[]}
S=lambda v:round(v,3)
E=[]
for i,j,L in edge:
    x,z=X0+(i+.5)*G,Z0+(j+.5)*G; q=near(x,z,L+.25)
    if q and not roof(x+q[1][0]*1.15,z+q[1][1]*1.15,L): E.append((x,z,L,q))
print('wall edges',len(E))
for x,z,L,(p,n,m,r,top) in E: # 壁の根元の雑草：群れて生える
    k=nz(x,z); 
    if math.hypot(x-FX,z-FZ)<5: continue
    if R.random()>(k-.30)*1.9: continue
    c=R.random(); cell=2 if c<.62 else 0 if c<.86 else 4 if c<.93 else 5; s=R.uniform(.2,.34)*(1.25 if cell in(0,4,5) else 1)*(.7+.6*k)
    o=R.uniform(.03,.12); out['grass'].append([S(p[0]+n[0]*o+R.uniform(-.1,.1)*n[1]),L,S(p[1]+n[1]*o-R.uniform(-.1,.1)*n[0]),S(s),S(R.uniform(0,6.28)),cell])
wl=sorted(walk); R.shuffle(wl)
for i,j,L in wl[:9000]: # 石のすき間の小さい草
    x,z=X0+(i+R.random())*G,Z0+(j+R.random())*G
    if nz(x+40,z,.4)<.68 or math.hypot(x-FX,z-FZ)<9.2 or L==0 or roof(x,z,L): continue
    if len(out['grass'])>2600: break
    out['grass'].append([S(x),L,S(z),S(R.uniform(.07,.13)),S(R.uniform(0,6.28)),2])
got=[]
flags=[(-40.2,17.8),(6.5,14.7),(46.2,17.9)]
for x,z,L,(p,n,m,r,top) in E: # 鉢：家の壁ぎわ。背の高い壁の前だけ
    if len(got)>=64: break
    if m not in(2,3,5,6,15,4) or top-L<1.4 or L==0: continue
    if any(math.hypot(x-a,z-b)<(1.0 if R.random()<.45 else 2.6) for a,b,_ in got): continue
    x1,z1=p[0]+n[0]*.27,p[1]+n[1]*.27; i,j=int((x1-X0)/G),int((z1-Z0)/G)
    if not all((int((x1+n[0]*d-X0)/G),int((z1+n[1]*d-Z0)/G),L) in walk for d in(.0,.5,1.2)): continue
    # 戸口をふさがない：壁に沿って左右1.0mも壁がある所
    if not all(near(p[0]+n[0]*.2-n[1]*t,p[1]+n[1]*.2+n[0]*t,L+1.) for t in(-.6,.6)): continue
    got.append((x,z,L)); s=R.uniform(.8,1.25); out['pots'].append([S(x1),L,S(z1),S(s),S(R.uniform(0,6.28)),R.choice([0,0,1,2,2,3,4,1])])
iv=[]
for x,z,L,(p,n,m,r,top) in E: # つた・ブーゲンビリア
    if len(iv)>=24: break
    if m not in(2,3,6,15) or L==0: continue
    if any(math.hypot(x-a,z-b)<4 for a,b in iv): continue
    if len(GL) and (np.abs(GL-[p[0],L+1.4,p[1]]).max(1)<1.0).any(): continue
    kind=1 if m in(6,15) and R.random()<.8 else 0; cards=0; tmp=[]; w=R.uniform(.7,1.5); H=R.uniform(1.8,2.9)
    for _ in range(110):
        t=R.gauss(0,.5)*w; u=R.random()**.75; y=L+.05+u*H; t*=(.45+.9*u) if kind else (1.15-.5*u)
        q=near(p[0]+n[0]*.15-n[1]*t,p[1]+n[1]*.15+n[0]*t,y,.45)
        if not q or q[1]@n<.9: continue
        if len(GL) and (np.abs(GL-[q[0][0],y,q[0][1]]).max(1)<.55).any(): continue
        
        if q[4]<y+.22 and not near(q[0][0]+n[0]*.1,q[0][1]+n[1]*.1,y+.25,.3): continue
        o=R.uniform(.03,.13)+(.10 if kind else 0)*math.sin(u*3.1); tmp.append([S(q[0][0]+n[0]*o),S(y),S(q[0][1]+n[1]*o),S(R.uniform(.34,.6)*(1.1-.35*u)),S(n[0]),S(n[1]),S(R.uniform(-.8,.8)),(1 if kind and u>.3 and R.random()<.7 else 0)])
    if len(tmp)>45: iv.append((x,z)); out['ivy']+=tmp
# 窓の花箱などの葉（m=13）にかぶせる
vine=0
def onwall(f):
    p=np.array(f['v']).mean(0); q=near(p[0]+f['n'][0]*.05,p[2]+f['n'][2]*.05,p[1],.3); return p,q
keep=[]
for f in F:
    if f['kind']!=1 or f['m']!=13: continue
    p,q=onwall(f)
    if abs(p[0])<58 and -36<p[2]<34 and q and q[3]<.17 and abs(f['n'][1])<.3:
        vine+=1
        if vine%2==0 and (q[4]>p[1]+.2 or near(q[0][0]+q[1][0]*.1,q[0][1]+q[1][1]*.1,p[1]+.22,.3)): n=q[1]; out['ivy'].append([S(p[0]+n[0]*.05),S(p[1]),S(p[2]+n[1]*.05),S(R.uniform(.34,.52)),S(n[0]),S(n[1]),S(R.uniform(-.8,.8)),0])
        keep.append((round(p[0]*3),round(p[1]*3),round(p[2]*3)))
keep=set(keep); print('vine faces',vine)
pt=[np.array(f['v']).mean(0) for f in F if f['kind']==1 and f['m']==13]; pt=[p for p in pt if abs(p[0])<58 and -36<p[2]<34 and p[1]<7]; cl=[]
for p in pt:
    for c in cl:
        if np.abs(c[0]/c[1]-p).max()<.45: c[0]+=p;c[1]+=1;break
    else: cl.append([p.copy(),1])
for c in cl:
    if c[1]<5: continue
    p=c[0]/c[1]
    if sum((round(p[0]*3)+a,round(p[1]*3)+b,round(p[2]*3)+d) in keep for a in(-1,0,1) for b in(-1,0,1) for d in(-1,0,1))>=5: continue
    out['bush'].append([S(p[0]),S(p[1]),S(p[2]),R.choice([0,0,1,2])])
print([(round(a,1),round(b,1)) for a,b in iv]);print({k:len(v) for k,v in out.items()},'clusters',len(cl))
# 旗と舟の面の番号
import math as M
C4={(176,60,44),(47,111,99),(230,220,198),(217,168,56)}; fl=[];bo=[[],[]]
BX=[((28.1,38.5),(27.0,35.4)),((-13.3,2.7),(23.7,30.6))]
pts=[f for f in F if f['kind']<2 and max(v[2] for v in f['v'])>24]
for f in F:
    v=f['v']
    if f['kind']!=1: 
        if f['kind']==0: pass
        else: continue
    if min(M.dist(v[a],v[(a+1)%4]) for a in range(4))<=.01 and f['m']==0 and tuple(f['c']) in C4 and v[0][1]>2 and abs(f['n'][1])<.35 and .25<sorted(M.dist(v[a],v[(a+1)%4]) for a in range(4))[1]<1: fl.append((f['kind'],f['i']))
print('flags',len(fl),collections.Counter(k for k,_ in fl))
# 舟：つながった塊
cells=collections.defaultdict(list)
for i,f in enumerate(pts):
    for v in f['v']: cells[(round(v[0]/.6),round(v[1]/.6),round(v[2]/.6))].append(i)
par=list(range(len(pts)))
def fd(a):
    while par[a]!=a: par[a]=par[par[a]];a=par[a]
    return a
for k,l in cells.items():
    for i in l: par[fd(i)]=fd(l[0])
    for d in[(1,b,c) for b in(-1,0,1) for c in(-1,0,1)]+[(0,b,c) for b in(-1,0,1) for c in(-1,0,1)]:
        m=cells.get((k[0]+d[0],k[1]+d[1],k[2]+d[2]))
        if m: par[fd(l[0])]=fd(m[0])
g=collections.defaultdict(list)
for i in range(len(pts)): g[fd(i)].append(pts[i])
runs=[]
for l in g.values():
    vs=np.array([v for f in l for v in f['v']]); a,b=vs.min(0),vs.max(0)
    for bi,(bx,bz) in enumerate(BX):
        if abs(a[0]-bx[0])<.2 and abs(b[0]-bx[1])<.2:
            for kind in(0,1):
                I=sorted(f['i'] for f in l if f['kind']==kind); s=None
                for q in I:
                    if s is None: s=e=q
                    elif q==e+1: e=q
                    else: runs.append([bi,kind,s,e-s+1]); s=e=q
                if s is not None: runs.append([bi,kind,s,e-s+1])
print('boat runs',len(runs),sum(r[3] for r in runs))
out['flags']=[i for k,i in fl if k==1]; out['boats']=runs
json.dump(out,open('/home/claude/uni-game/blockwar-src/src/maps/port2.json','w'),separators=(',',':'))
