import json,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
SR=24000; OUT=48000
k=Kokoro("kokoro.onnx","voices.bin"); rng=np.random.default_rng(7)
def trim(a):
    i=np.where(np.abs(a)>0.012)[0]
    return a[max(0,i[0]-600):i[-1]+1800]
def env(n,a,d): t=np.arange(n)/OUT; return np.minimum(1,t/a)*np.exp(-t/d)
def tone(f,dur,d,a=0.005,h=(1,.3,.1)):
    n=int(dur*OUT); t=np.arange(n)/OUT
    return sum(v*np.sin(2*np.pi*f*(i+1)*t) for i,v in enumerate(h))*env(n,a,d)
def add(buf,x,at,g):
    i=int(at*OUT)
    if i>=len(buf): return
    x=x[:len(buf)-i]; buf[i:i+len(x)]+=g*x
def whoosh():
    n=int(.35*OUT); x=rng.standard_normal(n); x=np.convolve(x,np.ones(40)/40,'same'); return x*np.sin(np.linspace(0,np.pi,n))**2
def chime():
    b=np.zeros(int(1.6*OUT))
    for j,f in enumerate([784,988,1175,1568]): add(b,tone(f,1.1,.35),j*.09,.5)
    return b
def rumble():
    n=int(2.2*OUT); x=np.convolve(rng.standard_normal(n),np.ones(400)/400,'same'); return x*np.sin(np.linspace(0,np.pi,n))*6
def midi(m): return 440*2**((m-69)/12)
MOODS={"button_guard":([[60,64,67],[57,60,64],[53,57,60],[55,59,62]],96),
       "last_block":([[57,60,64],[53,57,60],[60,64,67],[55,59,62]],118),
       "gray_egg":([[62,65,69],[58,62,65],[53,57,60],[60,64,67]],88)}
SFX={"button_guard":[(7,'chime'),(8,'chime')],"last_block":[(0,'rumble'),(7,'chime'),(8,'chime')],"gray_egg":[(3,'rumble'),(5,'chime'),(6,'chime'),(7,'chime')]}
for name,lines in json.load(open("stories.json")).items():
    t=0.15; sents=[]; clips=[]
    for text in lines:
        a,sr=k.create(text,voice="af_heart",speed=1.08,lang="en-us"); assert sr==SR
        a=trim(a); dur=len(a)/SR
        words=text.split()
        w=[len(x.strip('.,:!?'))+1.6+(3.5 if x[-1] in '.:!?' else 1.8 if x[-1]==',' else 0) for x in words]
        speech=dur-0.1; c=np.cumsum([0]+w)/sum(w)*speech
        sents.append(dict(start=t,end=t+dur,words=[dict(w=x,s=t+0.025+c[i],e=t+0.025+c[i+1]) for i,x in enumerate(words)]))
        clips.append((t,np.interp(np.arange(len(a)*2)/2,np.arange(len(a)),a))); t+=dur+0.18
    total=t+1.0
    n=int(total*OUT); voice=np.zeros(n); music=np.zeros(n); fx=np.zeros(n)
    for at,c in clips: add(voice,c,at,1)
    chords,bpm=MOODS[name]; beat=60/bpm; i=0; at=0
    while at<total:
        ch=chords[(i//8)%4]
        add(music,tone(midi(ch[[0,1,2,1,0,2,1,2][i%8]]+12),.8,.18),at,.5)
        if i%8==0:
            add(music,tone(midi(ch[0]-24),beat*4,1.4,.05,(1,.2)),at,.55)
            for m in ch: add(music,tone(midi(m),beat*4,2.5,.6,(1,.1)),at,.16)
        at+=beat/2; i+=1
    for j,s in enumerate(sents):
        if j: add(fx,whoosh(),s['start']-.25,.35)
    for j,kind in SFX[name]: add(fx,chime() if kind=='chime' else rumble(),sents[j]['start'],.22 if kind=='chime' else .3)
    duck=np.convolve((np.abs(voice)>.02).astype(float),np.ones(9600)/9600,'same')
    duck=np.clip(duck*3,0,1)
    mix=voice*.95+music*(.16-.08*duck)+fx*.5
    mix*=np.minimum(1,(total-np.arange(n)/OUT)/.8)
    mix*=0.9/np.abs(mix).max()
    sf.write(f"out/{name}.wav",mix,OUT)
    hop=OUT//30
    lvl=np.array([np.sqrt(np.mean(voice[i:i+hop]**2)) for i in range(0,n,hop)]); lvl=np.clip(lvl/np.percentile(lvl,95),0,1)
    json.dump(dict(total=total,sents=sents,env=lvl.round(3).tolist()),open(f"out/{name}.json","w"))
    print(name,round(total,1))
