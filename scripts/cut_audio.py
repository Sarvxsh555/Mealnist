import soundfile as sf,numpy as np,lameenc,sys
from scipy.signal import resample_poly,butter,sosfilt
src=sys.argv[1]; out=sys.argv[2]
d,sr=sf.read(src); m=d if d.ndim==1 else d.mean(1)
w=int(sr*0.1); env=np.array([np.sqrt((m[i:i+w]**2).mean()) for i in range(0,len(m)-w,w)])
def best(win_s,lo=0,hi=None):
    n=int(win_s/0.1); hi=hi or len(env)
    sc=[env[i:i+n].mean() for i in range(lo,hi-n)]; i=int(np.argmax(sc))+lo; return i*0.1
def cut(t0,dur,rate,fi=0.03,fo=0.9,gain_db=0):
    a=m[int(t0*sr):int((t0+dur)*sr)].copy()
    # pitch/time: resample so playback at 44100 is slower/deeper
    up,down=int(44100/rate),sr
    from math import gcd; g=gcd(up,down); a=resample_poly(a,up//g,down//g)
    sos=butter(2,30,'hp',fs=44100,output='sos'); a=sosfilt(sos,a)
    n=len(a); fi_n=int(fi*44100); fo_n=int(fo*44100)
    a[:fi_n]*=np.linspace(0,1,fi_n); a[-fo_n:]*=np.linspace(1,0,fo_n)**2
    a=a/np.abs(a).max()*0.89*(10**(gain_db/20)); return a
def mp3(a,path):
    e=lameenc.Encoder(); e.set_bit_rate(128); e.set_in_sample_rate(44100); e.set_channels(1); e.set_quality(2)
    pcm=(np.clip(a,-1,1)*32767).astype(np.int16).tobytes(); open(path,'wb').write(e.encode(pcm)+e.flush())
t_roar=best(3.2); print('roar at',t_roar)
r=cut(max(0,t_roar-0.15),3.6,0.86,fo=1.4); mp3(r,out+'/roar.mp3')
# growl: moderate sustained segment away from roar
t_g=best(3.0,hi=int((t_roar-4)/0.1)) if t_roar>8 else best(3.0,lo=int((t_roar+5)/0.1))
print('growl at',t_g)
g=cut(t_g,3.4,0.78,fi=0.4,fo=1.5,gain_db=-3); mp3(g,out+'/growl.mp3')
print(len(r)/44100,len(g)/44100)
