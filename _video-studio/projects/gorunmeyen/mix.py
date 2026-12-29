# Ses izi. Proje klasöründe çalıştırın: python3 mix.py
import numpy as np,subprocess,sys,re,json
WARP=json.loads(re.sub(r'(?<!\d)\.(\d)',r'0.\1',re.search(r'const WARP = (\[\[.*?\]\]);',open('film.js',encoding='utf8').read()).group(1)))
U=lambda t:float(np.interp(t,[b for a,b in WARP],[a for a,b in WARP])) if t>=WARP[0][1] else t-WARP[0][1]  # iç zaman → film saniyesi
SR=48000;D=88;N=SR*D;rng=np.random.default_rng(7)
def rd(n):
    b=subprocess.run(['ffmpeg','-v','error','-i','ses/'+n,'-f','f32le','-ac','2','-ar',str(SR),'-'],capture_output=True).stdout
    return np.frombuffer(b,np.float32).reshape(-1,2).astype(np.float64)
db=lambda x:10**(x/20)
def fade(c,fi,fo):
    c=c.copy();a=min(len(c),int(fi*SR));b=min(len(c),int(fo*SR))
    if a:c[:a]*=np.sin(np.linspace(0,np.pi/2,a))[:,None]
    if b:c[-b:]*=np.cos(np.linspace(0,np.pi/2,b))[:,None]
    return c
def put(bus,c,t,g=0,fi=.008,fo=.06,pan=0,at=0):
    t=U(t)-at;c=fade(c,fi,fo)*db(g);c=c*np.array([min(1,1-pan),min(1,1+pan)]);i=int(t*SR)
    if i<0:c=c[-i:];i=0
    m=min(len(c),N-i)
    if m>0:bus[i:i+m]+=c[:m]
def env(pts):
    t=np.arange(N)/SR;return db(np.interp(t,[U(p[0]) for p in pts],[p[1] for p in pts]))[:,None]
def filt(x,lo,hi):
    X=np.fft.rfft(x,axis=0);f=np.fft.rfftfreq(len(x),1/SR);H=1/(1+(lo/np.maximum(f,1))**4)*1/(1+(f/hi)**4);return np.fft.irfft(X*(H[:,None] if x.ndim>1 else H),len(x),axis=0)
def norm(c,rms):
    e=np.sqrt((c**2).mean());return c*(db(rms)/max(e,1e-9))
def peak(c,p):return c*(db(p)/max(1e-9,np.abs(c).max()))
# --- anlatım
v=rd('anlatim.mp3');vo=np.zeros((N,2))
SEG=[(0,1.652,.9),(2.199,3.225,3.1),(3.906,5.8,4.8),(7.158,12.756,8.0),(13.212,14.363,14.0),(15.69,16.909,16.2),(17.484,19.162,17.95),(19.695,21.67,20.2),(22.845,23.79,23.6),(24.242,25.548,25.0),(26.02,28.059,26.9),(28.609,29.77,29.6),(30.839,33.795,32.1),(34.45,35.338,35.9),(36.466,40.236,38.3),(40.878,41.563,42.9),(42.615,46.331,45.2),(46.916,47.508,49.6),(48.471,50.751,52.1),(51.578,52.147,55.5),(53.169,53.931,58.2),(54.717,55.861,60.3),(56.793,58.63,63.2),(58.98,61.58,66.2),(62.09,62.416,69.5),(63.46,65.039,71.6),(65.471,67.532,73.8),(68.109,69.011,76.5),(69.711,70.347,78.4)]
for a,b,t in SEG:
    a2=max(0,a-.05);b2=b+.14;put(vo,v[int(a2*SR):int(b2*SR)],t-(a-a2),0,.03,.1)
vo=filt(vo,75,15000);act=np.abs(vo).max(1)>.01;vo=vo*(db(-19)/np.sqrt((vo[act]**2).mean()))
thr=db(-17);e=np.sqrt(np.convolve((vo**2).mean(1),np.ones(960)/960,'same'));vo*=np.minimum(1,(thr/np.maximum(e,1e-6))**.4)[:,None]*db(1.5)
# --- insan sesiyle mırıltı (çalgısız)
h=norm(rd('mirilti.mp3'),-27);hum=np.zeros((N,2));o=int(9*SR);m=min(N,len(h)-o);hum[:m]=h[o:o+m];hum=filt(hum,60,7000)
hum*=env([(0,-40),(.4,-14),(4,-2),(22,-1),(31,0),(50,0),(54.4,0),(55.2,-16),(57.2,-14),(59.5,1),(62.7,2),(63.1,-13),(65.7,-14),(66.4,1),(69,5),(71,2),(74,1),(80,3),(85,1),(87.9,-50),(88,-60)])
ve=np.sqrt(np.convolve((vo**2).mean(1),np.ones(int(.35*SR))/int(.35*SR),'same'));duck=1-.42*np.clip(ve/db(-26),0,1);k=int(.25*SR);duck=np.convolve(duck,np.ones(k)/k,'same');hum*=duck[:,None]
# --- efektler
fx=np.zeros((N,2));w=norm(rd('ruzgar.mp3'),-34);L=len(w);x=int(1.5*SR);wind=np.zeros((N,2));i=0
while i<N:
    c=fade(w,1.5 if i else .3,1.5);q=min(L,N-i);wind[i:i+q]+=c[:q];i+=L-x
low=filt(wind,40,420);ou=env([(0,2),(22,2),(23.6,-30),(31,-30),(32.4,-3),(37,-3),(38.4,2),(44.2,1),(45.4,-30),(57,-30),(60,-20),(72.8,-24),(74.5,0),(84,-1),(88,-40)]);inn=env([(0,-40),(22,-40),(23.6,-3),(31,-3),(32.4,-40),(44,-40),(45.4,-3),(54,-4),(55.4,-14),(58,-2),(66,-2),(73,-6),(75,-40),(88,-60)])
fx+=wind*ou+low*inn*1.6
a=rd('adim.mp3');mono=np.abs(a).mean(1);en=np.sqrt(np.convolve(mono**2,np.ones(960)/960,'same'));pk=[];th=en.max()*.45;i=0
while i<len(en):
    if en[i]>th:
        j=min(len(en),i+int(.3*SR));p=i+int(np.argmax(en[i:j]));pk.append(p);i=p+int(.42*SR)
    else:i+=240
print('adım örneği',[round(p/SR,2) for p in pk]);st=[peak(a[max(0,p-int(.11*SR)):p+int(.3*SR)],-9) for p in pk]
T=[];q=-1.2
while q<7.95:T.append(q);q+=.5 if q<6.1 else .27
T+=[13.9+i*.5 for i in range(4)]+[43.7+i*1.3/3 for i in range(3)]+[74+i*.4 for i in range(15)]
for n,t in enumerate(T):
    if t<.8:continue
    g=(-6 if t<4 else -9) if t<8 else -9-2*max(0,(t-13.9)) if t<16 else -12 if t<46 else -8-.75*(t-74)
    put(fx,st[n%len(st)],t-.11,g+rng.uniform(-1.5,1.5),.01,.12,pan=(-.25 if n%2 else .25))
put(fx,peak(rd('akce.mp3'),-9),11.4,-1,.02,.3);c=peak(rd('akce.mp3'),-9)
put(fx,c[int(.55*SR):int(.95*SR)],18.3,-7,.01,.2,-.2);put(fx,c[int(1.15*SR):int(1.6*SR)],18.9,-7,.01,.25,-.2)
d=peak(rd('defter.mp3'),-10);put(fx,d,24.2,-1,.05,.4)
pen=d[int(3.9*SR):];[put(fx,pen[:int(.19*SR)],26.85+k*.165,-4-(k%2),.01,.08,(-.3 if k<7 else .3)) for k in range(14)]
s=norm(rd('serce.mp3'),-31);put(fx,s,33.0,1,.6,1.2);put(fx,s,76.5,-3,1.5,1.5,.3);put(fx,s[::1],81.5,-5,1.5,1.5,-.2)
put(fx,peak(rd('kurek.mp3'),-9)[:int(3.6*SR)],39.5,-2,.05,.5)
put(fx,peak(rd('battaniye.mp3'),-12),46.4,0,.1,.5);put(fx,peak(rd('tabak.mp3'),-12),54.85,-3,.05,.3,at=3.45)
put(fx,peak(rd('telefonlar.mp3'),-10)[:int(3.05*SR)],62.75,-4,.05,.05);bk=peak(rd('birak.mp3'),-9);put(fx,bk,73.18,0,.02,.2,at=float(np.argmax(np.abs(bk).max(1)))/SR)
# dönüş anı: rüzgâr gibi yükselen hava; ocak çıtırtısı; kalp atışı
n=rng.normal(0,1,(int(4.4*SR),2));t=np.arange(len(n))/SR;wh=filt(n,120,900)*(np.sin(np.pi*np.clip(t/4.2,0,1))**2)[:,None];put(fx,norm(wh,-32),56.6,0,.4,.5)
cr=np.zeros((int(6*SR),2))
for _ in range(150):
    i=int(rng.uniform(0,5.8)*SR);l=int(rng.uniform(.002,.012)*SR);b=rng.normal(0,1,(l,1))*np.exp(-np.linspace(0,6,l))[:,None]*rng.uniform(.1,1)**2;cr[i:i+l]+=b*np.array([rng.uniform(.4,1),rng.uniform(.4,1)])
put(fx,peak(filt(cr,500,5200),-19),66.0,0,1.2,1.5)
def beat(t0,g):
    q=np.arange(int(.32*SR))/SR;b=np.sin(2*np.pi*(46*q+9*np.exp(-q*22)/-22*-1))*np.exp(-q*15);put(fx,np.stack([b,b],1),t0,g,.004,.08)
for t0 in (68.15,69.22,70.29):beat(t0,-15);beat(t0+.27,-19)
def save(p,x):
    x=np.tanh(x*1.05)/1.05;subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ac','2','-ar',str(SR),'-i','-','-af','loudnorm=I=-14:TP=-1.5:LRA=11:print_format=summary','-ar','48000','-c:a','pcm_s16le',p],input=x.astype(np.float32).tobytes())
save('miks.wav',vo+hum+fx);save('miks_sade.wav',vo+fx*1.15)
rm=lambda x,a,b:round(20*np.log10(np.sqrt((x[int(a*SR):int(b*SR)]**2).mean())+1e-9),1)
for nme,a,b in [('giriş',.2,5.5),('defter',25.4,27.4),('sofra sessizliği',54.2,55),('telefonlar',61,63),('dünya',64,66.8),('künye',79,86)]:print(nme,'ses',rm(vo,a,b),'mırıltı',rm(hum,a,b),'efekt',rm(fx,a,b))
