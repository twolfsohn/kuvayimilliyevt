# docs klasöründen tek dosyalık önizleme üretir: tüm sayfalar içinde, bağlantılar çalışır
import re,base64,glob,json
R=lambda f:open('docs/'+f).read()
al=lambda s,a:re.search(rf'<!--{a}-->(.*?)<!--/{a}-->',s,re.S).group(1)
SAYFA={'404.html':('bl',['404']),'taraftar.html':('tr',['taraftar-kulubu','tribun-rehberi','kvm-quiz','tribun-galerisi','mac-takvimi','wallpaper']),'mac-merkezi.html':('mm',['fikstur','karsilastirma','puan-durumu','istatistikler','istatistikler-']),'takimlar.html':('tk',['a-takim','kvm-doga-ata']),'kulup.html':('kl',['yonetim-kurulu','degerler','kurumsal-kimlik']),'tarihce.html':('th',['kilometre-taslari','basarilarimiz','gecmis-sezonlar','forma-tarihimiz']),'haberler.html':('hb',['haberler','haberler-','haber-'])}
s=R('index.html')
s=re.sub(r'<!--paylasim-->.*?<!--/paylasim-->\n','',s,flags=re.S) # paylaşım etiketleri yalnız yayında gerekli
s=s.replace('</head>','<style>\n'+R('haber.css')+'</style>\n</head>')
s=s.replace('<script src="tema.js"></script>','<script>\n'+R('tema.js')+'</script>')
s=s.replace('<link rel="stylesheet" href="ortak.css">','<style>\n'+R('ortak.css')+'.altsayfa .spo h2{display:none}.altsayfa #tedarikci{margin-top:18px}\n</style>')
for f in ('icerik.js','haberler.js','ortak.js','haber.js','ust.js','alt.js'):
    a=f'<script src="{f}"></script>';assert s.count(a)==1;s=s.replace(a,'<script>\n'+R(f)+'</script>')
s=s.replace('const adres = h => `haber/${h.id}.html`;','const adres = h => `#haber-${h.id}`;')
g='';b='<script>\n'+R('oyuncu.js')+'</script>'
for f,(i,_) in SAYFA.items():
    m=R(f);m=m.replace('href="index.html"','href="#ana"') if f=='404.html' else m;g+=al(m,'sayfa').replace(f'<main id="{i}"',f'<main id="{i}" hidden');b+=al(m,'betik')
s=s.replace('<footer id="alt"',g+'<footer id="alt"',1)
yon="""<script>
{ /* yalnızca önizleme: sayfalar arası geçiş */
const M = """+json.dumps({i:h for i,h in SAYFA.values()})+""", $ = x => document.getElementById(x); let onceki = 'ana';
const g = () => { const h = location.hash.slice(1), a = Object.keys(M).find(k => M[k].some(x => x.endsWith('-') ? h.startsWith(x) : x === h)) || 'ana'; ['ana', ...Object.keys(M)].forEach(k => $(k).hidden = k !== a); document.body.classList.toggle('altsayfa', a !== 'ana'); if (a !== onceki) scrollTo(0, 0); onceki = a; };
addEventListener('hashchange', g); g(); dispatchEvent(new Event('hashchange'));
/* gömülü büyük dosyalar tarayıcıda bağlantıyla inmeyebilir, Blob'a çevrilir */
document.addEventListener('click', ev => { const a = ev.target.closest('a[download]'); if (!a || !a.href.startsWith('data:')) return; ev.preventDefault(); const [t, d] = a.href.split(','), b = Uint8Array.from(atob(d), c => c.charCodeAt(0)), u = URL.createObjectURL(new Blob([b], { type: t.slice(5).split(';')[0] })), x = document.createElement('a'); x.href = u; x.download = a.download; document.body.append(x); x.click(); x.remove(); setTimeout(() => URL.revokeObjectURL(u), 9000); });
}
</script>"""
s=s.replace('</body>',b+yon+'\n</body>')
for f in SAYFA: s=s.replace(f+'#','#')
T={'webp':'image/webp','woff2':'font/woff2','png':'image/png','pdf':'application/pdf','ai':'application/postscript','jpg':'image/jpeg'}
# büyük jpg'ler yalnız önizlemede sıkıştırılır, kaynaktaki dosyalar aynen kalır
def oku(f):
    if not f.endswith('.jpg'): return open(f,'rb').read()
    import io;from PIL import Image
    i=Image.open(f);b=io.BytesIO();i.save(b,'JPEG',quality=85,icc_profile=i.info.get('icc_profile'));return b.getvalue()
for f in sorted((x[5:] for x in glob.glob('docs/**/*.*',recursive=True) if x.rsplit('.')[-1] in T),key=len,reverse=True):
    s=s.replace(f,f"data:{T[f.rsplit('.')[-1]]};base64,"+base64.b64encode(oku('docs/'+f)).decode())
assert not re.search(r'(src|href)="(img|font|indir)/|url\(font|"(img/)|\'img/',re.sub(r'/\*.*?\*/','',s)),'gomulmeyen dosya'
open('KVM Site Onizleme.html','w').write(s)
