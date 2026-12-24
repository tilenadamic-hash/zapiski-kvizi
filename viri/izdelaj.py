#!/usr/bin/env python3
"""Iz skript (skripte/*.md) in vprašanj (vprasanja/*.txt) izdela strani HTML.
Zagon: python3 izdelaj.py"""
import re, json, html, hashlib, math
from pathlib import Path
V = Path(__file__).resolve().parent
S = V.parent
PREDMETI = [
  ('biokemija','Biokemija','Od vode in pufrov do encimov, DNA in rekombinantne tehnologije.',[('biokemija-1','1. delni izpit'),('biokemija-2','2. delni izpit')]),
  ('biologija','Biologija celice','Vaje z mikroskopom za kolokvij, predavanja za izpit.',[('biologija-kolokvij','Kolokvij'),('biologija-izpit','Izpit')]),
  ('prehrana','Prehrana','Krmila, obroki, voda, čiščenje in molža.',[('prehrana','Kolokvij')]),
]

def inline(t):
    t = html.escape(t, quote=False)
    t = re.sub(r'\^\{([^}]*)\}', r'<sup>\1</sup>', t)
    t = re.sub(r'_\{([^}]*)\}', r'<sub>\1</sub>', t)
    t = re.sub(r'\*\*(.+?)\*\*', r'<strong>\1</strong>', t)
    return re.sub(r'(?<!\*)\*([^*\s](?:[^*]*[^*\s])?)\*(?!\*)', r'<em>\1</em>', t)

# ---------- grafi ----------
def graf(krivulje, x0,x1,y0,y1, xl, yl, naslov, opis, extra='', oznake=()):
    W,H,L,T,R,B = 560,300,52,18,20,42
    X=lambda x: L+(x-x0)/(x1-x0)*(W-L-R)
    Y=lambda y: H-B-(y-y0)/(y1-y0)*(H-T-B)
    o=[f'<svg viewBox="0 0 {W} {H}" role="img" aria-label="{html.escape(opis)}">']
    ax = X(0) if x0<0<x1 else L
    ay = Y(0) if y0<0<y1 else H-B
    o.append(f'<path class="os" d="M{ax} {T}V{H-B}M{L} {ay}H{W-R}"/>')
    for (xa,ya,xb,yb) in extra or ():
        o.append(f'<path class="pomozna" d="M{X(xa):.1f} {Y(ya):.1f}L{X(xb):.1f} {Y(yb):.1f}"/>')
    for i,(f,a,b) in enumerate(krivulje):
        n=160; pts=[]
        for k in range(n+1):
            x=a+(b-a)*k/n; y=f(x)
            if y0<=y<=y1: pts.append(f'{X(x):.1f} {Y(y):.1f}')
        o.append(f'<path class="k k{i+1}" d="M{"L".join(pts)}"/>')
    for (x,y,t,c,sidro) in oznake:
        o.append(f'<text class="{c}" x="{X(x):.1f}" y="{Y(y):.1f}" text-anchor="{sidro}">{t}</text>')
    o.append(f'<text class="osn" x="{W-R}" y="{H-10}" text-anchor="end">{xl}</text><text class="osn" x="{L-34}" y="{T-4}">{yl}</text></svg>')
    return f'<figure>{"".join(o)}<figcaption>{naslov}</figcaption></figure>'

def titr():
    pk=4.76
    def f(v): # 25 mL 0,1 M ocetne + v mL 0,1 M NaOH; bisekcija po nabojih
        ca=2.5/(25+v); cb=.1*v/(25+v); lo,hi=0,14
        for _ in range(60):
            m=(lo+hi)/2; h=10**-m
            if h+cb-1e-14/h-ca*10**-pk/(10**-pk+h)>0: lo=m
            else: hi=m
        return m
    return graf([(f,0,40)],0,40,0,14,'dodana baza (mL)','pH','Titracija 25 mL 0,1 M ocetne kisline z 0,1 M NaOH.','Titracijska krivulja: pH 4,76 pri 12,5 mL in 8,7 pri 25 mL',
      [(12.5,0,12.5,pk),(0,pk,12.5,pk),(25,0,25,8.73),(0,8.73,25,8.73)],
      [(13.3,3.4,'pH = pKₐ = 4,76','n','start'),(24.3,9.3,'ekvivalentna točka: pH 8,7','n','end'),(12.5,-1.05,'12,5','m','middle'),(25,-1.05,'25','m','middle')])
def energija():
    g=lambda x,m,s:math.exp(-((x-m)/s)**2)
    osn=lambda x:3.4-1.9/(1+math.exp(-(x-5)*2.2))
    return graf([(lambda x:osn(x)+5.3*g(x,5,1.25),0,10),(lambda x:osn(x)+2.4*g(x,5,1.25),0,10)],0,10,0,9,'potek reakcije','G','Encim zniža aktivacijsko energijo, ΔG reakcije pa ostane enaka.','Energijski diagram z encimom in brez njega',
      [(7.4,3.4,10,3.4)],[(5.9,7.4,'brez encima','n1','start'),(4.4,2.7,'z encimom','n2','middle'),(.2,3.7,'substrat','n','start'),(9.9,.85,'produkt','n','end'),(9.9,2.3,'ΔG','n','end')])
def mm():
    return graf([(lambda s:10*s/(2+s),0,20),(lambda s:10*s/(6+s),0,20),(lambda s:5*s/(2+s),0,20)],0,20,0,11,'[S]','v','Michaelis–Mentenova kinetika: brez inhibitorja ter s kompetitivnim in nekompetitivnim inhibitorjem.','Hitrost reakcije v odvisnosti od koncentracije substrata',
      [(0,10,20,10),(2,0,2,5),(0,5,2,5)],[(19.8,10.35,'V<tspan dy="4" font-size="10">max</tspan>','n','end'),(2.2,.5,'K<tspan dy="4" font-size="10">M</tspan>','n','start'),(8.4,8.75,'brez inhibitorja','n1','end'),(11.5,5.9,'kompetitivna','n2','start'),(19.8,3.7,'nekompetitivna','n3','end')])
def lb():
    return graf([(lambda x:.1+.2*x,-.5,1.2),(lambda x:.1+.6*x,-1/6,1.2),(lambda x:.2+.4*x,-.5,1.2)],-.6,1.2,-.05,.85,'1/[S]','1/v','Lineweaver–Burk: kompetitivna premica seka os y na istem mestu, nekompetitivna os x.','Dvojni recipročni diagram za tri primere',(),
      [(1.18,.18,'brez inhibitorja','n1','end'),(.93,.74,'kompetitivna','n2','end'),(1.18,.49,'nekompetitivna','n3','end'),(-.5,-.045,'−1/K<tspan dy="4" font-size="10">M</tspan>','n','middle')])
def akcijski():
    T=[(0,-70),(1,-70),(1.4,-55),(2,40),(3.2,-79),(4.6,-70),(6,-70)]
    # monotona kubična interpolacija (PCHIP)
    h=[b[0]-a[0] for a,b in zip(T,T[1:])]; d=[(b[1]-a[1])/k for (a,b),k in zip(zip(T,T[1:]),h)]
    m=[0]+[0 if p*q<=0 else 2*p*q/(p+q) for p,q in zip(d,d[1:])]+[0]
    def f(x):
        k=min(sum(x>=t for t,_ in T)-1,len(h)-1); t=(x-T[k][0])/h[k]
        return T[k][1]*(1+2*t)*(1-t)**2+m[k]*h[k]*t*(1-t)**2+T[k+1][1]*t*t*(3-2*t)+m[k+1]*h[k]*t*t*(t-1)
    return graf([(f,0,6)],0,6,-95,55,'čas (ms)','mV','Akcijski potencial: depolarizacija, repolarizacija, hiperpolarizacija.','Potek membranskega potenciala: mirovanje −70, prag −55, vrh +40 mV',
      [(0,-55,6,-55),(0,-70,6,-70)],[(5.9,-51,'prag −55 mV','n','end'),(5.9,-86,'mirovanje −70 mV','n','end'),(2.15,43,'vrh +40 mV','n','start'),(1.55,5,'vdor Na⁺','n','end'),(2.5,5,'izstop K⁺','n','start')])
SVG=dict(titracija=titr,energija=energija,mm=mm,lb=lb,akcijski=akcijski)

# ---------- skripta ----------
def slug(t):
    t=t.lower().translate(str.maketrans('čšžćđ','cszcd'))
    return re.sub(r'[^a-z0-9]+','-',t).strip('-')
def seznam(vr):
    out=[]; sk=[]
    for l in vr:
        m=re.match(r'( *)(-|\d+\.) (.*)',l); g=len(m[1])//2; tip='ul' if m[2]=='-' else 'ol'
        while len(sk)>g+1: out.append(f'</li></{sk.pop()}>')
        if len(sk)==g+1: out.append('</li>')
        else: out.append(f'<{tip}>'); sk.append(tip)
        out.append('<li>'+inline(m[3]))
    while sk: out.append(f'</li></{sk.pop()}>')
    return ''.join(out)
def tabela(vr):
    v=[[c.strip() for c in l.strip().strip('|').split('|')] for l in vr]
    n=len(v[0]); assert all(len(r)==n for r in v), v
    h=''.join(f'<th scope="col">{inline(c)}</th>' for c in v[0])
    b=''.join('<tr>'+''.join((f'<th scope="row">{inline(c)}</th>' if i==0 else f'<td>{inline(c)}</td>') for i,c in enumerate(r))+'</tr>' for r in v[2:])
    return f'<div class="tabela" tabindex="0"><table><thead><tr>{h}</tr></thead><tbody>{b}</tbody></table></div>'
def skripta(ime):
    vr=(V/'skripte'/f'{ime}.md').read_text().split('\n'); out=[]; kaz=[]; i=0; odprt=False
    while i<len(vr):
        l=vr[i]
        def vzemi(f):
            nonlocal i
            r=[]
            while i<len(vr) and f(vr[i]): r.append(vr[i]); i+=1
            return r
        if not l.strip() or l.startswith('# '): i+=1
        elif l.startswith('## '):
            t=l[3:]; s=ime+'--'+slug(t); kaz.append((s,t))
            if odprt: out.append('</section>')
            out.append(f'<section id="{s}"><h3>{inline(t)}</h3>'); odprt=True; i+=1
        elif l.startswith('### '): out.append(f'<h4>{inline(l[4:])}</h4>'); i+=1
        elif l.startswith('{{svg:'): out.append(SVG[l[6:-2]]()); i+=1
        elif l.startswith('|'): out.append(tabela(vzemi(lambda x:x.startswith('|'))))
        elif l.startswith('>'):
            b=vzemi(lambda x:x.startswith('>')); r=''.join(f'<p>{inline(x[1:].strip())}</p>' for x in b)
            out.append(f'<aside class="{"pozor" if "Pozor" in b[0] else "namig"}">{r}</aside>')
        elif re.match(r' *(-|\d+\.) ',l): out.append(seznam(vzemi(lambda x:re.match(r' *(-|\d+\.) ',x))))
        else: out.append(f'<p>{inline(l)}</p>'); i+=1
    if odprt: out.append('</section>')
    return kaz,'\n'.join(out)

# ---------- vprašanja ----------
def vprasanja(ime):
    teme=[]; v=[]; q=None
    for st,l in enumerate((V/'vprasanja'/f'{ime}.txt').read_text().split('\n'),1):
        if not l.strip(): continue
        z,t=l[0],l[2:].strip()
        if z=='#': teme.append(inline(t)); continue
        if z=='?':
            q=dict(id=hashlib.md5((ime+t).encode()).hexdigest()[:8],t=len(teme)-1,q=inline(t)); v.append(q)
        elif z in '+-':
            q.setdefault('o',[]).append(inline(t))
            if z=='+': q.setdefault('c',[]).append(len(q['o'])-1)
        elif z=='=':
            a=[x.strip() for x in t.split('|')]; q.update(n=float(a[0]),tol=float(a[1]),enota=a[2] if len(a)>2 else '',n_txt=a[0].replace('.',',').replace('-','−'))
        elif z=='!': q['e']=inline(t)
        else: raise SystemExit(f'{ime}:{st}: neznana vrstica: {l}')
    for x in v:
        assert 'e' in x,(ime,x['q'],'manjka razlaga')
        assert ('n' in x)!=('o' in x),(ime,x['q'])
        if 'o' in x: assert len(x['o'])>=3 and x.get('c') and len(set(x['o']))==len(x['o']),(ime,x['q'])
    assert len({x['id'] for x in v})==len(v),ime
    return dict(teme=teme,v=v)

# ---------- strani ----------
def stran(dat,naslov,telo,razred='',skripti=True):
    nav=[('index.html','Domov')]+[(p[0]+'.html',p[1]) for p in PREDMETI]+[('veliki-izpit.html','Veliki izpit')]
    n=''.join(f'<a href="{h}"{" aria-current=page" if h==dat else ""}>{t}</a>' for h,t in nav)
    js='<script src="podatki/vprasanja.js"></script><script src="js/kviz.js"></script>' if skripti else ''
    (S/dat).write_text(f'''<!DOCTYPE html>
<html lang="sl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{naslov}</title><link rel="stylesheet" href="css/slog.css"></head>
<body class="{razred}"><a class="preskoci" href="#vsebina">Na vsebino</a>
<header class="vrh"><nav aria-label="Glavna navigacija">{n}</nav></header>
<main id="vsebina">{telo}</main>{js}</body></html>''')

def main():
    B={}; kart=[]
    for pid,pime,opis,deli in PREDMETI:
        tabi=[]; pan=[]
        for did,dime in deli:
            b=vprasanja(did); B[did]=dict(predmet=pime,naslov=dime,**b)
            kaz,vs=skripta(did)
            tabi+= [f'<a href="#skripta-{did}" data-pogled="skripta-{did}">Skripta</a><a href="#kviz-{did}" data-pogled="kviz-{did}">Kviz</a>']
            k=''.join(f'<li><a href="#{s}">{inline(t)}</a></li>' for s,t in kaz)
            pan.append(f'<div class="pogled skripta" id="skripta-{did}"><h2>{dime}: skripta</h2><div class="dvoje"><details class="kazalo" open><summary>Kazalo</summary><ul>{k}</ul></details><article>{vs}<p class="naprej"><a class="gumb" href="#kviz-{did}">Preveri znanje v kvizu</a></p></article></div></div>')
            pan.append(f'<div class="pogled" id="kviz-{did}"><h2>{dime}: kviz</h2><div class="kviz" data-banke="{did}"></div></div>')
        sk=''.join(f'<div class="skupina"><span>{d[1]}</span>{t}</div>' for d,t in zip(deli,tabi))
        stran(pid+'.html',pime,f'<div class="glava"><h1>{pime}</h1><p>{opis}</p></div><div class="izbira" role="navigation" aria-label="Skripte in kvizi">{sk}</div>{"".join(pan)}',pid)
        vr=''.join(f'<li><span>{n}</span><a href="{pid}.html#skripta-{d}">Skripta</a><a href="{pid}.html#kviz-{d}">Kviz <small>{len(B[d]["v"])} vprašanj</small></a><i class="napredek" data-banka="{d}"></i></li>' for d,n in deli)
        kart.append(f'<section class="predmet {pid}"><h2><a href="{pid}.html">{pime}</a></h2><p>{opis}</p><ul>{vr}</ul></section>')
    sk=sum(len(b['v']) for b in B.values())
    (S/'podatki/vprasanja.js').write_text('window.BANKA='+json.dumps(B,ensure_ascii=False,separators=(',',':'))+';\n')
    stran('index.html','Zapiski in kvizi',f'<div class="glava"><h1>Zapiski in kvizi</h1><p>Najprej skripta, nato kviz za posamezen kolokvij ali izpit, na koncu veliki izpit.</p></div><div class="predmeti">{"".join(kart)}</div><section class="veliki"><div><h2>Veliki izpit</h2><p>Vsa vprašanja na enem mestu: {sk}. Sami izberete predmete, teme in število vprašanj.</p></div><a class="gumb" href="veliki-izpit.html">Odpri veliki izpit</a></section>','domov')
    stran('veliki-izpit.html','Veliki izpit',f'<div class="glava"><h1>Veliki izpit</h1><p>Na voljo je vseh {sk} vprašanj iz vseh predmetov.</p></div><div class="kviz" data-veliki data-banke="{" ".join(B)}"></div>','velik')
    for d,b in B.items(): print(d,len(b['v']),'vprašanj,',len(b['teme']),'tem')
    print('skupaj',sk)
main()
