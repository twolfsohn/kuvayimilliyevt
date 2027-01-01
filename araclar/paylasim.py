# Haberlerin 1200x630 paylaşım görsellerini haber fotoğraflarından üretir, var olanlara dokunmaz:  python3 araclar/paylasim.py
import re,os
from PIL import Image
K=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','docs')+'/'
UST={'kvm-2026-wrapped':0}  # üstten kırpma oranı, verilmeyenlerde .3
os.makedirs(K+'img/paylasim',exist_ok=True)
for i,f in re.findall(r"\{ id: '([^']+)'.*?foto: '([^']+)'",open(K+'haberler.js',encoding='utf-8').read(),re.S):
    c=K+f'img/paylasim/{i}.jpg'
    if os.path.exists(c):continue
    m=Image.open(K+f).convert('RGB');w,h=m.size;nh=round(w*630/1200)
    if nh<=h:y=round((h-nh)*(.5 if '/aciklama' in f else UST.get(i,.3)));m=m.crop((0,y,w,y+nh))
    else:nw=round(h*1200/630);x=(w-nw)//2;m=m.crop((x,0,x+nw,h))
    m=m.resize((1200,630),Image.LANCZOS)
    for q in(86,78,70,60):
        m.save(c,quality=q,optimize=True)
        if os.path.getsize(c)<290000:break
    print(i)
