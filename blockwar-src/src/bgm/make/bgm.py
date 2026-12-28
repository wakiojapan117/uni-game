import numpy as np, mido, subprocess, os, random
from scipy.signal import fftconvolve, butter, sosfilt, resample_poly
from scipy.io import wavfile
SR=44100; SF='/usr/share/sounds/sf2/FluidR3_GM.sf2'; DKIT=None; DBG=os.environ.get('DBG'); rng=np.random.default_rng(7); random.seed(7)
# ---- sampled instruments: notes = (program, beat, length, pitches, velocity[, pan]); program 128 = drum kit 48 (orchestra), 129 = kit 16 (power)
def band(notes,bpm,sec,swell={}):
    m=mido.MidiFile(ticks_per_beat=480); tr=mido.MidiTrack(); m.tracks.append(tr); tr.append(mido.MetaMessage('set_tempo',tempo=mido.bpm2tempo(bpm))); ev=[]; ch={}; free=[c for c in range(16) if c!=9]
    PAN={48:40,49:88,44:50,45:80,42:86,43:92,56:78,57:84,58:92,60:44,61:64,52:64,47:64,116:64,30:30,29:98,106:46,107:84,77:74,14:70,46:44,0:64,38:64,71:50,73:54,11:70,68:58}
    for n in list(notes)+[(106,b,l,[q-12 for q in (ps if isinstance(ps,(list,tuple)) else [ps])],v-8) for p,b,l,ps,v in notes if p==106]: # shamisen doubled below
        p,b,l,ps,v=n[:5]
        if p==128: c=9
        elif p==129: c=9
        else:
            if p not in ch:
                ch[p]=free.pop(0); ev+= [(0,0,mido.Message('program_change',channel=ch[p],program=p)),(0,0,mido.Message('control_change',channel=ch[p],control=10,value=PAN.get(p,64))),(0,0,mido.Message('control_change',channel=ch[p],control=91,value=45)),(0,0,mido.Message('control_change',channel=ch[p],control=7,value={106:127,77:92,57:76,56:118,30:82,29:86,116:92,61:104}.get(p,100)))]
            c=ch[p]
        for q in (ps if isinstance(ps,(list,tuple)) else [ps]):
            t=max(0,b*480+random.gauss(0,4)); vv=int(np.clip(v+random.gauss(0,4),1,127)); ev.append((t,2,mido.Message('note_on',channel=c,note=q,velocity=vv))); ev.append((t+l*480*.97,1,mido.Message('note_off',channel=c,note=q)))
    ev.append((0,0,mido.Message('program_change',channel=9,program=DKIT if DKIT is not None else 16 if any(n[0]==129 for n in notes) else 48)))
    for p,(b0,b1,v0,v1) in swell.items():
        if p in ch:
            for k in range(25): ev.append(((b0+(b1-b0)*k/24)*480,0,mido.Message('control_change',channel=ch[p],control=11,value=int(v0+(v1-v0)*(k/24)**1.5))))
    ev.sort(key=lambda e:(e[0],e[1])); last=0
    for t,_,msg in ev: t=int(t); tr.append(msg.copy(time=t-last)); last=t
    m.save('/tmp/b.mid'); subprocess.run(['fluidsynth','-ni','-g','.7','-R','0','-C','0','-r',str(SR),'-F','/tmp/b.wav',SF,'/tmp/b.mid'],check=True,capture_output=True)
    x=wavfile.read('/tmp/b.wav')[1].astype(np.float32)/32768; n=int(sec*SR); o=np.zeros((n,2),np.float32); k=min(n,len(x)); o[:k]=x[:k]; return o
# ---- made sounds
def flt(x,kind,f,o=2): return sosfilt(butter(o,np.array(f)/(SR/2),kind,output='sos'),x,axis=0)
def T(s): return np.arange(int(s*SR))/SR
def boom(s=2.2,f=46,k=1): t=T(s); return np.tanh(2.2*np.sin(2*np.pi*(f*t+38*(1-np.exp(-t*22))/22))*np.exp(-t*2.6/k))+.35*flt(rng.normal(size=len(t)),'low',900)*np.exp(-t*16)
def kick(): t=T(.42); return np.tanh(1.8*np.sin(2*np.pi*(50*t+150*(1-np.exp(-t*38))/38))*np.exp(-t*8))
def hat(d=.05): t=T(d*4); return flt(rng.normal(size=len(t)),'high',7500)*np.exp(-t/d)*.3
def clap(): t=T(.35); return flt(rng.normal(size=len(t)),'band',[900,4200])*(np.exp(-t*17)+.6*np.exp(-((t-.014)**2)*2e5))*1.1
def tick(f=2100): t=T(.07); return np.sin(2*np.pi*f*t)*np.exp(-t*90)*.6+flt(rng.normal(size=len(t)),'high',4000)*np.exp(-t*160)*.3
def heart(): t=T(.5); a=np.sin(2*np.pi*(44*t+20*(1-np.exp(-t*30))/30))*np.exp(-t*13); o=np.zeros(int(.75*SR)); o[:len(a)]+=a; k=int(.24*SR); o[k:k+len(a)]+=.7*a; return o*1.2
def riser(s,f0=300,f1=9000):
    n=int(s*SR); x=rng.normal(size=n); o=np.zeros(n); B=2048; w=np.hanning(B)
    for i in range(0,n-B,B//2):
        u=i/n; fc=f0*(f1/f0)**u; X=np.fft.rfft(x[i:i+B]*w); fr=np.fft.rfftfreq(B,1/SR); o[i:i+B]+=np.fft.irfft(X*np.exp(-(np.log((fr+1)/fc)/.45)**2))
    u=np.arange(n)/n; return o*u**2.4*1.6
def saw(f,s,cut,q=.0,det=.006,sq=False):
    t=T(s); o=0
    for d in (-det,0,det):
        for h in range(1,int(min(40,9000/f))+1):
            if sq and h%2==0: continue
            g=1/np.sqrt(1+(h*f/cut)**6); 
            if g<.01: break
            o=o+np.sin(2*np.pi*h*f*(1+d)*t+h*d*300)*g/h
    return o/3
def env(x,a,r): n=len(x); e=np.ones(n); A=max(1,int(a*SR)); R=max(1,int(r*SR)); e[:A]=np.linspace(0,1,A); e[-R:]*=np.linspace(1,0,R); return x*e
hz=lambda p:440*2**((p-69)/12)
class Mix:
    def __init__(s,sec,bpm): s.n=int(sec*SR); s.d=np.zeros((s.n,2)); s.w=np.zeros((s.n,2)); s.b=60/bpm; s.sec=sec; s.bpm=bpm; s.N=[]; s.sw={}
    def put(s,x,beat,g=1,pan=0,wet=.2):
        i=int(beat*s.b*SR); 
        if i>=s.n: return
        x=x[:s.n-i]; y=np.stack([x*min(1,1-pan),x*min(1,1+pan)],1)*g; s.d[i:i+len(x)]+=y; s.w[i:i+len(x)]+=y*wet
    def play(s,*a): s.N.append(a)
    def out(s,name,room=2.4,wet=.5,bandg=1.5,fade=1.2,drive=1.25):
        if s.N: b=band(s.N,s.bpm,s.sec,s.sw)*bandg; s.d+=b; s.w+=b*wet
        t=T(room*1.3); ir=np.stack([flt(rng.normal(size=len(t)),'low',5200) for _ in 'ab'],1)*np.exp(-t*6.9/room)[:,None]; ir[:int(.018*SR)]=0; ir/=np.sqrt((ir**2).sum(0))
        r=np.stack([fftconvolve(s.w[:,c],ir[:,c])[:s.n] for c in (0,1)],1); r=flt(r,'high',170); x=s.d+r*.8; x=flt(x,'high',28); lo=flt(x,'low',130); x=x-.42*lo+.35*flt(x,'band',[1500,6500]); e=np.sqrt(np.convolve((x**2).mean(1),np.ones(SR//5)/(SR//5),'same')); x*=.17*drive/1.25/np.sqrt((e[e>np.percentile(e,95)*.2]**2).mean()); y=np.abs(x); x=np.where(y>.55,np.sign(x)*(.55+.4*np.tanh((y-.55)/.4)),x); clip=(y>.95).mean()
        if DBG:
            r_=lambda z:np.sqrt((z**2).mean()); print('   低音/中音',round(r_(flt(x,'low',130))/r_(flt(x,'band',[250,4000])),2),'つぶれ%.2f%%'%(clip*100),end=' '); b0=s.N; tot=r_(band(b0,s.bpm,s.sec,s.sw)*bandg) if b0 else 0; print({p:round(float(r_(band([n for n in b0 if n[0]==p],s.bpm,s.sec,{k:v for k,v in s.sw.items() if k==p})*bandg)/tot),2) for p in sorted({n[0] for n in b0})})
        k=int(fade*SR); x[-k:]*=(np.cos(np.linspace(0,np.pi,k))[:,None]*.5+.5); wavfile.write(f'out/{name}.wav',SR,(x*32767).astype(np.int16)); print(name,round(s.n/SR,1))
os.makedirs('out',exist_ok=True)
D=[38,50]; PROG=[(38,[62,65,69]),(34,[62,65,70]),(41,[60,65,69]),(36,[60,64,67])]        # Dm Bb F C
MEL=[(0,1.5,69),(1.5,.5,67),(2,1,65),(3,1,69),(4,2.5,70),(6.5,.5,69),(7,1,65),(8,1.5,72),(9.5,.5,70),(10,1,69),(11,1,65),(12,3,67),(15,1,64)]

# ============ A : orchestra
def A_lobby():
    m=Mix(19.5,84)
    for r in range(1):
        for i in range(6):
            b=i*4; lo,ch=(PROG+PROG[:1]+[(33,[61,64,69])])[i]; m.play(48,b,4.1,ch,54); m.play(43,b,4.1,[lo],70); m.play(42,b,4.1,[lo+12],62); m.play(52,b,4.1,[c for c in ch],38 if i<2 else 58)
            for k in range(8): m.play(45,b+k*.5,.3,[lo+12+(0,7,12,7,0,7,12,15 if i%2==0 else 14)[k]],46+(k%4==0)*16)
            m.play(47,b,1,[lo if lo>36 else lo+12],58); m.play(47,b+3.5,.5,[lo if lo>36 else lo+12],40)
        for b,l,p in MEL: m.play(60,b+4,l*1.02,[p-12],78); (b>=8) and m.play(48,b+4,l,[p],50)
    m.out('A_lobby',3.2,.6)
def A_start():
    m=Mix(13,112); m.sw={44:(0,8,30,120),61:(4,8,40,127)}
    m.put(boom(3,40,1.4),0,.9,wet=.4)
    m.play(44,0,8,[50,57,62],92); m.play(43,0,8,[26,38],100); m.play(61,4,4,[50,57,62,65],100)
    for k in range(32): m.play(128,k*.25,.2,[38],34+k*2.4)
    for b in (0,2,4,5,6,6.5,7,7.25,7.5,7.75): m.play(47,b,.5,[38],70+b*6)
    m.put(riser(8*m.b,200,5000),0,.22,wet=.5)
    for b in range(8,20):
        lo=[38,38,34,36][((b-8)//2)%4] if b<16 else 38
        for k in range(4): m.play(43,b+k*.25,.22,[lo],96 if k in(0,3) else 74); m.play(48,b+k*.25,.22,[lo+24,lo+31],88 if k in(0,3) else 66)
        for k in (0,.25,.5,.75): m.play(128,b+k,.2,[38],92 if k in(.5,) else 56)
        m.play(116,b,.8,[45],112); b%2 and m.play(116,b+.5,.5,[48],92)
    for b,l,p in [(8,1.5,62),(9.5,.5,65),(10,1,69),(11,1,67),(12,1.5,65),(13.5,.5,69),(14,2,72),(16,4.4,74)]: m.play(61,b,l,[p-12,p],112); m.play(56,b,l,[p],96); m.play(58,b,l,[p-24],104)
    for b in (8,12,16): m.put(boom(2.4,44),b,.8,wet=.35); m.play(128,b,2,[49,57],104)
    m.play(52,16,5,[62,65,69,74],110); m.play(48,16,5,[62,69,74,77],100); m.put(boom(3.4,38,1.6),20,1,wet=.5); m.play(61,20,2.6,[50,57,62,65],120); m.play(47,20,1,[38],120); m.play(128,20,2,[49],110)
    m.out('A_start',2.8,.5,fade=2)
def A_last():
    m=Mix(15,132); 
    for i in range(8):
        b=i*4; lo=[38,38,39,38,41,41,39,40][i]; up=i>=4
        for k in range(16): m.play(43,b+k*.25,.2,[lo],100 if k in(0,3,6,10,13) else 66); m.play(48,b+k*.25,.2,[lo+24+(0,0,3,0,0,5,0,0,3,0,1,0,0,6,0,5)[k]],98 if k in(0,3,6,10,13) else 62); up and m.play(49,b+k*.25,.2,[lo+36+(0,0,3,0,0,5,0,0,3,0,1,0,0,6,0,5)[k]],70)
        for k in ((0,1.5,2.5,3) if not up else (0,.75,1.5,2,2.5,3,3.5)): m.play(116,b+k,.6,[41+int(k)%2*4],112)
        i%2==0 and m.play(61,b,3.6,[lo+12,lo+18,lo+24],90+i*4); m.put(boom(1.6,48),b,.6)
        for k in range(16): m.play(128,b+k*.25,.1,[38],30+i*9 if k%4!=2 else 60+i*7)
        for k in range(4): m.put(tick(),b+k,.35,pan=.3*(-1)**k,wet=.4)
    m.put(riser(10*m.b,300,7000),22,.35,wet=.5); m.put(boom(3,40,1.5),32,1.1,wet=.5); m.play(61,32,.8,[38,50,57,62],127); m.play(128,32,1,[49],115)
    m.out('A_last',2.0,.4,fade=.8)
def A_win():
    m=Mix(9.5,116)
    for b,l,p in [(0,.5,69),(.5,.5,69),(1,1,74),(2,.75,73),(2.75,.25,74),(3,1,76),(4,1.5,78),(5.5,.5,76),(6,1,74),(7,1,79),(8,6,81)]: m.play(56,b,l,[p],112); m.play(61,b,l,[p-12],110); m.play(48,b,l,[p,p+12],84)
    for b,l,lo,ch in [(0,2,38,[62,66,69]),(2,2,33,[61,64,69]),(4,2,35,[62,66,71]),(6,2,31,[62,67,71]),(8,6,38,[62,66,69,74])]:
        m.play(57,b,l,ch,92); m.play(43,b,l,[lo,lo+12 if lo<38 else lo],108); m.play(52,b,l,ch,86); m.play(47,b,1,[lo+12 if lo<36 else lo],116); m.play(128,b,2,[49],98)
        for k in range(int(min(l,4)*4)): m.play(44,b+k*.25,.25,ch[1:],60+k*2); k%4==2 and m.play(128,b+k*.25,.2,[38],96)
    m.put(boom(3,37,1.6),8,.8,wet=.4); [m.play(14,b,2,[p],96) for b,p in((8,74),(9,81),(10,78),(11,86))]
    m.out('A_win',2.8,.55,fade=2.2)
def A_lose():
    m=Mix(9.5,72); m.put(boom(3.5,36,1.8),0,.8,wet=.5); m.play(47,0,1,[38],100)
    for b,l,lo,ch in [(0,2,38,[62,65,69]),(2,2,36,[60,63,67]),(4,2,34,[58,62,65]),(6,5,38,[57,62,65])]: m.play(48,b,l*1.03,ch,76); m.play(43,b,l*1.03,[lo],84); m.play(42,b,l,[lo+12],74); m.play(52,b,l,ch,56)
    for b,l,p in [(0,1.5,69),(1.5,.5,67),(2,1.5,67),(3.5,.5,65),(4,1,62),(5,1,65),(6,5,62)]: m.play(60,b,l*1.02,[p-12],88); m.play(42,b,l*1.02,[p-12],74)
    m.play(14,6,3,[50],80); m.out('A_lose',3.4,.65,fade=2.6)

# ============ B : electronic
def arp(m,b,pat,lo,cut,g=.3,pan=.0,s=.24): 
    for k,p in enumerate(pat):
        if p is not None: m.put(env(saw(hz(lo+p),s*m.b,cut(k) if callable(cut) else cut,sq=False),.003,.03),b+k*.25,g*(1.25 if k%4==0 else .9),pan*(-1)**k,wet=.18)
def pad(m,b,l,ps,cut=900,g=.12):
    for i,p in enumerate(ps): m.put(env(saw(hz(p),l*m.b+.5,cut,det=.004),.5,.5),b,g,(-.5,.5,-.2,.2)[i%4],wet=.7)
PB=[0,None,0,12,0,None,7,0,10,None,0,12,3,None,7,5]
def B_lobby():
    m=Mix(20,96)
    for i in range(8):
        b=i*4; lo=[26,26,22,24,26,26,29,24][i]; c=300+i*170; pad(m,b,4,[lo+36,lo+43,lo+(51 if lo in(26,) else 52)],700+i*60,.11); arp(m,b,PB,lo+12,lambda k:c*(1+.6*np.sin(k*.8)),.3,.12)
        m.put(kick(),b,.75,wet=.05); m.put(kick(),b+2.5,.55,wet=.05)
        if i>=2:
            for k in range(8): m.put(hat(.02 if k%2==0 else .05),b+k*.5,.35,pan=.3*(-1)**k)
            m.put(clap(),b+2,.35,wet=.6)
        for k,p in enumerate([(0,69),(1.5,67),(2.5,65)] if i%2==0 else [(0,72),(1,69),(3,64)]): m.put(env(saw(hz(p[1]+12),.9*m.b,1500,sq=True),.005,.5),b+p[0],.10,(-.6,.6,0)[k],wet=1.3)
    m.out('B_lobby',3.4,fade=1.2)
def B_start():
    m=Mix(13,124); m.put(boom(3.4,38,1.6),0,1,wet=.5)
    for i in range(3): arp(m,i*4,PB,38,lambda k,i=i:220+90*(i*16+k),.30+.06*i,.1); pad(m,i*4,4,[62,65,69],500+i*700,.09)
    m.put(riser(8*m.b,300,9000),4,.5,wet=.4)
    for k in range(8): m.put(tick(1500+k*90),4+k,.45,wet=.6); m.put(kick(),4+k,.35+.05*k)
    for k in range(16): k>=8 and m.put(clap(),8+k*.25,.1+.025*k,wet=.3)
    for i in range(3):
        b=12+i*4; lo=[26,22,24][i]
        m.put(boom(2,46),b,.7,wet=.3); arp(m,b,PB,lo+12,3200,.42,.1); arp(m,b,[p+12 if p is not None else None for p in PB],lo+24,2600,.16,.6); pad(m,b,4,[lo+36,lo+43,lo+(51 if i==0 else 52)],2600,.13)
        for k in range(4): m.put(kick(),b+k,1,wet=.05); m.put(hat(.05),b+k+.5,.6); k%2 and m.put(clap(),b+k,.75,wet=.35)
        for k in range(16): m.put(hat(.015),b+k*.25,.3,pan=.35*(-1)**k)
        for bb,l,p in [(0,.75,74),(.75,.75,77),(1.5,.5,81),(2,1,79),(3,1,77)] : m.put(env(saw(hz(p-12),l*m.b,3000),.01,.08),b+bb,.24,0,wet=.5)
    m.put(boom(3.4,36,1.8),24,1.1,wet=.5); pad(m,24,3,[50,62,69,74],3000,.15); m.out('B_start',2.4,fade=1.6)
def B_last():
    m=Mix(15,140)
    for i in range(8):
        b=i*4; lo=[26,26,27,27,26,26,29,30][i]; arp(m,b,[0,0,12,0,0,13,0,12,0,0,12,0,15,0,13,12],lo+12,500+i*380,.40,.15)
        m.put(heart(),b,1.1,wet=.1); m.put(heart(),b+2,.9,wet=.1)
        for k in range(4): m.put(tick(2300 if k==0 else 1700),b+k,.6,pan=.25*(-1)**k,wet=.5); i>=4 and m.put(kick(),b+k,.75)
        i>=2 and [m.put(hat(.015),b+k*.25,.3+.03*i,pan=.4*(-1)**k) for k in range(16)]; i>=4 and (m.put(clap(),b+1,.5,wet=.3),m.put(clap(),b+3,.5,wet=.3))
        if i%2==0: # alarm
            for k in range(2+i//2): m.put(env(saw(hz(74+i//2),.22*m.b*2,2600,sq=True),.01,.05),b+k*.5,.17,0,wet=.9)
        pad(m,b,4,[lo+36,lo+42,lo+48],700+i*250,.10)
    m.put(riser(12*m.b,300,10000),20,.55,wet=.4); m.put(boom(3,38,1.6),32,1.2,wet=.5); m.out('B_last',1.8,fade=.8)
def B_win():
    m=Mix(9.5,124); m.put(boom(2.4,44),0,.8,wet=.3)
    for i,(lo,ch) in enumerate([(26,[62,66,69]),(31,[62,67,71]),(28,[64,67,71]),(26,[62,66,69,74])]):
        b=i*4 if i<3 else 12
        pad(m,b,4 if i<3 else 5,[c for c in ch],3400,.15); 
        if i<3:
            arp(m,b,[0,None,0,12,0,None,7,0,12,None,0,12,7,None,12,7],lo+12,2800,.36,.1)
            for k in range(4): m.put(kick(),b+k,.95); m.put(hat(.05),b+k+.5,.6); k%2 and m.put(clap(),b+k,.7,wet=.35)
    for b,l,p in [(0,.75,74),(.75,.75,78),(1.5,.5,81),(2,1.5,86),(3.5,.5,85),(4,.75,83),(4.75,.75,86),(5.5,.5,83),(6,2,79),(8,.75,83),(8.75,.75,79),(9.5,.5,83),(10,2,88),(12,4,86)]: m.put(env(saw(hz(p),l*m.b,3600),.01,.12),b,.20,-.2,wet=.6); m.put(env(saw(hz(p-12),l*m.b,2600),.01,.12),b,.18,.2,wet=.5)
    m.put(boom(3.4,37,1.8),12,1,wet=.5); m.out('B_win',2.6,fade=2)
def B_lose():
    m=Mix(9.5,84); m.put(boom(3.5,34,2),0,1.1,wet=.6); t=T(1.6); m.put(env(np.sin(2*np.pi*np.cumsum(420*np.exp(-t*2.2)+50)/SR),.01,.4),0,.45,wet=.8)
    for b,l,ch in [(0,4,[50,57,62,65]),(4,3,[46,58,62,65]),(7,5,[50,57,62,64])]: pad(m,b,l,ch,1100-b*70,.17)
    for b,p in [(1,77),(1.5,76),(2,74),(3,69),(5,74),(5.5,72),(6,70),(7,69)]: m.put(env(saw(hz(p),.9,1200,sq=True),.005,.6),b,.15,.5*(-1)**int(b*2),wet=1.4)
    for b in (3,6,9): m.put(heart(),b,1-.07*b,wet=.2)
    m.out('B_lose',3.8,fade=2.6)

# ============ C : taiko and rock guitar, scale of the shamisen (D Eb G A Bb)
def taiko(m,b,pat,g=1):
    for k,c in enumerate(pat):
        if c in 'Oo': m.play(116,b+k*.25,.9,[40 if c=='O' else 47],int((122 if c=='O' else 88)*g)); c=='O' and m.put(boom(.9,62,.6),b+k*.25,.42*g,wet=.25)
        elif c=='x': m.play(128,b+k*.25,.2,[37],int(100*g)); m.put(tick(900),b+k*.25,.3*g,pan=.3,wet=.4)
def C_lobby():
    m=Mix(20,88)
    for i in range(7):
        b=i*4; taiko(m,b,['O.......o.....o.','O.......o..xo.x.'][i%2],.72); lo=[38,38,43,38,34,39,38][i]; m.play(48,b,4.1,[lo+12,lo+19],50); m.play(43,b,4.1,[lo],66)
        ph=[[(0,.5,62),(.5,.5,63),(1,1.5,67),(3,.5,69),(3.5,.5,67)],[(0,2,69),(2.5,.5,70),(3,1,69)]][i%2]
        i>=1 and [m.play(106,b+x,l,[p],92) for x,l,p in ph]
    for b,l,p in [(8,2,74),(10,.5,75),(10.5,1.5,74),(12,1,70),(13,3,69),(16,2,74),(18,1,79),(19,1,77),(20,1,75),(21,3,74)]: m.play(77,b,l,[p],86)
    m.out('C_lobby',3.2,.55)
def riff(m,b,ps,v=104,g=1):
    for x,l,p in ps: m.play(30,b+x,l,[p,p+7],v); m.play(29,b+x,l,[p,p+7],v-6); m.play(34,b+x,l,[p-12],v)
R=[(0,.25,38),(.25,.25,38),(.75,.25,38),(1,.5,39),(1.5,.25,38),(2,.25,38),(2.25,.25,38),(2.75,.25,43),(3,.5,41),(3.5,.5,39)]
def kit(m,b,v=108):
    for k in (0,.75,2,2.25): m.play(129,b+k,.2,[36],v); m.put(kick(),b+k,.45)
    for k in (1,3): m.play(129,b+k,.2,[38,40],v+8)
    for k in range(8): m.play(129,b+k*.5,.2,[42 if k%2==0 else 46],70)
def C_start():
    m=Mix(13,126)
    for b in (0,2,3,4,5,5.5,6,6.5): taiko(m,b,'O',.8+b*.03)
    taiko(m,7,'oooo',1.1); m.play(77,0,3,[74],100); m.play(77,3,.5,[75],100); m.play(77,3.5,3,[79],108); m.put(riser(8*m.b,250,5000),0,.25)
    for i in range(4):
        b=8+i*4; riff(m,b,R); kit(m,b); taiko(m,b,'O..oO.o.O..oOooo',.95); i in(0,2) and m.play(129,b,2,[49],110)
        [m.play(106,b+x,l,[p],118) for x,l,p in [[(0,.5,74),(.5,.5,75),(1,.5,79),(1.5,.5,81),(2,1,82),(3,.5,81),(3.5,.5,79)],[(0,1,81),(1,.5,79),(1.5,.5,75),(2,2,74)]][i%2]]
    riff(m,24,[(0,3,38)],118); taiko(m,24,'O',1.1); m.play(129,24,2,[49,57],118); m.put(boom(3,40,1.5),24,1,wet=.4); m.out('C_start',1.9,.35,fade=1.6)
def C_last():
    m=Mix(15,144)
    for i in range(8):
        b=i*4; taiko(m,b,['O..o..o.O..o..o.','O..oO.o.O.ooO.o.','OxooOxooOxooOooo'][min(2,i//3)],.8+i*.05)
        s=[0,0,1,1,0,0,3,6][i]; m.play(48,b,4,[62+s,63+s,69+s],60+i*8)
        for k in range(16): m.play(106,b+k*.25,.2,[[62,62,63,62,67,62,63,62][k%8]+s],74+i*5); i>=3 and m.play(30,b+k*.25,.2,[38+s],96 if k in(0,3,6,10,13) else 70)
        i>=3 and kit(m,b,96+i*2)
        for k in range(4): m.put(tick(1300),b+k,.4,wet=.4)
    m.play(77,16,6,[81],96); m.play(77,24,7,[86],110); m.put(riser(8*m.b,300,8000),24,.4); taiko(m,32,'O',1.15); riff(m,32,[(0,1,38)],122); m.put(boom(3,40,1.5),32,1.1,wet=.5); m.out('C_last',1.8,.35,fade=.8)
def C_win():
    m=Mix(9.5,126); G=[(0,50),(2,48),(4,46),(6,48)]
    for x,p in G: riff(m,x,[(0,.5,p-12),(.5,.5,p-12),(1,1,p-12)],112); 
    kit(m,0,114); kit(m,4,114); taiko(m,0,'O..oO.o.O..oOooo'); taiko(m,4,'O..oO.o.OoooOooo',1.05)
    for x,l,p in [(0,1,74),(1,.5,77),(1.5,.5,79),(2,1,79),(3,.5,77),(3.5,.5,79),(4,1.5,81),(5.5,.5,82),(6,1,84),(7,1,79),(8,5,86)]: m.play(106,x,min(l,1),[p],120); m.play(77,x,l,[p],108); m.play(29,x,l,[p-12],96)
    riff(m,8,[(0,5,38)],118); taiko(m,8,'O',1.1); m.play(48,8,6,[62,66,69,74],92); m.play(129,0,2,[49],110); m.play(129,8,2,[49,57],118); m.put(boom(3,37,1.6),8,.9,wet=.4)
    for k in range(10): taiko(m,9+k*.25+ (0),'o',.5+.06*k)
    taiko(m,12,'O',1.15); m.out('C_win',2.2,.4,fade=2)
def C_lose():
    m=Mix(9.5,76); taiko(m,0,'O',1); taiko(m,4,'O',.8); taiko(m,8,'O',.6); taiko(m,9.5,'o',.5); m.put(boom(3.4,38,1.8),0,.7,wet=.5)
    for x,l,p in [(0,2,74),(2,.5,75),(2.5,1.5,74),(4,1,70),(5,1,69),(6,1,67),(7,5,62)]: m.play(77,x,l,[p],98)
    for x,p in [(1,62),(1.25,63),(3,67),(5,62),(5.25,63),(7,62),(8,57),(9,50)]: m.play(106,x,1,[p],92)
    for b,lo in [(0,38),(4,34),(7,38)]: m.play(43,b,4,[lo],70); m.play(48,b,4,[lo+12,lo+19],54)
    m.out('C_lose',3.6,.65,fade=2.6)
import sys
for n,f in list(globals().items()):
    if n[:2] in('A_','B_','C_') and (len(sys.argv)<2 or n in sys.argv[1:]): f()
