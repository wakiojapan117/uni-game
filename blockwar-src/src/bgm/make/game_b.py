# The three loops/lengths the game needs from pattern B; start, win and lose are the files of the first video as they are
import os,sys; sys.argv=['x','none']
s=open("bgm.py").read(); exec(s[:s.index("import sys\nfor n,f")])
_out=Mix.out
class Loop(Mix): # 8 bars twice, the second time round is cut out: its tail is already in its own beginning
    def __init__(s,sec,bpm): super().__init__(41,bpm)
    def put(s,x,beat,*a,**k): super().put(x,beat,*a,**k); super().put(x,beat+32,*a,**k)
M0=Mix; Mix=Loop; B_lobby(); Mix=M0
x=wavfile.read('out/B_lobby.wav')[1]; L=20*SR; o=np.concatenate([x[L-int(.2*SR):L],x[L:2*L-int(.0*SR)]]); a=x[int(19.8*SR):int(39.8*SR)]; wavfile.write('out/game_lobby.wav',SR,np.concatenate([a,a[:int(.4*SR)]]))
def last(order,rise,name):
    n=len(order); m=Mix(n*4*60/140+(1.3 if rise else .4),140)
    for j,i in enumerate(order):
        b=j*4; lo=[26,26,27,27,26,26,29,30][i]; arp(m,b,[0,0,12,0,0,13,0,12,0,0,12,0,15,0,13,12],lo+12,500+i*380,.40,.15)
        m.put(heart(),b,1.1,wet=.1); m.put(heart(),b+2,.9,wet=.1)
        for k in range(4): m.put(tick(2300 if k==0 else 1700),b+k,.6,pan=.25*(-1)**k,wet=.5); i>=4 and m.put(kick(),b+k,.75)
        i>=2 and [m.put(hat(.015),b+k*.25,.3+.03*i,pan=.4*(-1)**k) for k in range(16)]; i>=4 and (m.put(clap(),b+1,.5,wet=.3),m.put(clap(),b+3,.5,wet=.3))
        if i%2==0:
            for k in range(2+i//2): m.put(env(saw(hz(74+i//2),.22*m.b*2,2600,sq=True),.01,.05),b+k*.5,.17,0,wet=.9)
        pad(m,b,4,[lo+36,lo+42,lo+48],700+i*250,.10)
    if rise: m.put(riser(12*m.b,300,10000),n*4-12,.55,wet=.4); m.put(boom(3,38,1.6),n*4,1.2,wet=.5)
    m.out(name,1.8,fade=.8 if rise else .02)
last([0,1,2,3,0,1,2,3,2,3,4,5,4,5,6,7],1,'game_last')
last([0,1,2,3,2,3,4,5]*2,0,'h'); x=wavfile.read('out/h.wav')[1]; L=32*60/140; a=x[int((L-.2)*SR):int((2*L+.2)*SR)]; wavfile.write('out/game_near.wav',SR,a)
