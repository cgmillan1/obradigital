#!/usr/bin/env python3
"""Obra Digital: arma el sitio de una web gratis 2027 a partir de un JSON. Ver README.md."""
import json,sys,re,html,pathlib,shutil
e=lambda s:html.escape(str(s),quote=True)
LOOKS={
 # fuerte: oficios y obra. claro: servicios y salud. vitrina: belleza, eventos, comida (manda la foto).
 'fuerte':dict(f="'Barlow Condensed'",b="'Barlow'",g=['barlow-condensed-800','barlow-400','barlow-600'],bg='#F4F4F2',ink='#161719',hw=800,hs='clamp(54px,9.5vw,140px)',tt='uppercase',rad='0px',lh='.88'),
 'claro':dict(f="'Bricolage Grotesque'",b="'Bricolage Grotesque'",g=['bricolage-grotesque-400','bricolage-grotesque-600','bricolage-grotesque-800'],bg='#FFFFFF',ink='#17211F',hw=800,hs='clamp(44px,6.6vw,96px)',tt='none',rad='22px',lh='.96'),
 'vitrina':dict(f="'Gloock'",b="'Figtree'",g=['gloock-400','figtree-400','figtree-600'],bg='#FBFAFC',ink='#241A26',hw=400,hs='clamp(44px,7vw,104px)',tt='none',rad='4px',lh='1'),
}
NEED='slug look name accent city title h1 lead cta hero hero_alt services_h services about_h about contact_h'.split()
def lum(h):
    v=[int(h[i:i+2],16)/255 for i in(1,3,5)];v=[x/12.92 if x<=.03928 else((x+.055)/1.055)**2.4 for x in v];return .2126*v[0]+.7152*v[1]+.0722*v[2]
fn=lambda x:'%s-latin-%s-normal.woff2'%tuple(x.rsplit('-',1))
def T(p): return f'<span lang="en">{e(p[0])}</span><span lang="es">{e(p[1])}</span>'
def build(d):
    miss=[k for k in NEED if not d.get(k)]
    if miss: sys.exit('Falta en el JSON: '+', '.join(miss))
    if not re.fullmatch(r'[a-z0-9-]{2,40}',d['slug']): sys.exit('slug: solo minúsculas, números y guiones')
    if not re.fullmatch(r'#[0-9a-fA-F]{6}',d['accent']): sys.exit('accent: usa un color como #0E6B5C')
    if d['look'] not in LOOKS: sys.exit('look: '+', '.join(LOOKS))
    if not(d.get('phone_digits') or d.get('email')): sys.exit('Falta un contacto: phone_digits o email')
    if '\u2014' in json.dumps(d,ensure_ascii=False): sys.exit('Hay un guion largo en los textos: cámbialo')
    k=LOOKS[d['look']];ac=d['accent'];on='#FFFFFF' if 1.05/(lum(ac)+.05)>=4.5 else '#141414';tel=re.sub(r'\D','',d.get('phone_digits',''));look=d['look']
    logo=f'<img src="{e(d["logo"])}" alt="{e(d["name"])}">' if d.get('logo') else e(d['name'])
    call=f'<a class="b2" href="tel:+{tel}">{T(["Call","Llamar"])} {e(d.get("phone",""))}</a>' if tel else ''
    sv=''.join(f'<li><h3>{T(a)}</h3><p>{T(b)}</p></li>' for a,b in d['services'])
    ga=''.join(f'<figure><img src="{e(u)}" alt="{e(c[0])}" loading="lazy"><figcaption>{T(c)}</figcaption></figure>' for u,c in d.get('gallery',[]))
    gal=f'<section class="ga" id="work"><div class="w"><h2>{T(d["gallery_h"])}</h2><div class="gg">{ga}</div></div></section>' if ga else ''
    area=f'<p class="ar">{T(["We work in","Trabajamos en"])} {e(", ".join(d["area"]))}.</p>' if d.get('area') else ''
    ld=dict({'@context':'https://schema.org','@type':'LocalBusiness','name':d['name'],'address':d['city'],'description':d['lead'][0]},**({'telephone':'+'+tel} if tel else {}),**({'url':'https://'+d['domain']+'/'} if d.get('domain') else {}))
    cfg=json.dumps(dict(tel=tel,wa=bool(d.get('whatsapp')),mail=d.get('email',''),name=d['name'])).replace('<','\\u003c')
    ff=''.join("@font-face{font-family:'%s';font-weight:%s;font-display:swap;src:url(fonts/%s) format('woff2')}"%(x.rsplit('-',1)[0].replace('-',' ').title(),x.rsplit('-',1)[1],fn(x)) for x in k['g'])
    hero={'fuerte':'.hero{display:grid;grid-template-columns:1.15fr .85fr;min-height:min(820px,88svh)}.hero .tx{padding:clamp(36px,6vw,90px) max(22px,4vw);align-self:end}.hero .im{position:relative}.hero .im img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}@media(max-width:820px){.hero{grid-template-columns:1fr;min-height:0}.hero .im{order:-1;aspect-ratio:5/4}}',
     'claro':'.hero{display:flex;flex-direction:column;max-width:1280px;margin:0 auto;padding:clamp(28px,5vw,70px) max(22px,4vw) 0}.hero .tx{display:grid;grid-template-columns:1.3fr .7fr;gap:30px 60px;align-items:end}.hero .im{order:2;margin-top:clamp(28px,4vw,56px)}.hero .im img{display:block;width:100%;aspect-ratio:21/10;object-fit:cover;border-radius:var(--r)}@media(max-width:820px){.hero .tx{grid-template-columns:1fr}.hero .im img{aspect-ratio:4/3.6}}',
     'vitrina':'.hero{position:relative;min-height:min(900px,92svh);display:grid;align-items:end;color:#fff}.hero .im,.hero .im img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.hero .im::after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,rgba(15,8,16,.82),rgba(15,8,16,.12) 75%)}.hero .tx{position:relative;padding:120px max(22px,5vw) clamp(40px,6vw,84px)}.hero .b2{color:#fff}@media(max-width:700px){.hero .tx{padding-bottom:88px}}'}[look]
    svc={'fuerte':'.sv ul{display:grid}.sv li{display:grid;grid-template-columns:1fr 1fr;gap:10px 40px;padding:26px 0;border-top:3px solid var(--ink)}.sv h3{font-size:clamp(32px,4vw,54px)}@media(max-width:700px){.sv li{grid-template-columns:1fr}}',
     'claro':'.sv{background:color-mix(in srgb,var(--ac) 9%,#fff)}.sv ul{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:36px 48px}.sv h3{font-size:25px}',
     'vitrina':'.sv .w{display:grid;grid-template-columns:.8fr 1.2fr;gap:30px 70px}.sv ul{display:grid;gap:30px}.sv h3{font-size:30px}@media(max-width:820px){.sv .w{grid-template-columns:1fr}}'}[look]
    return f'''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{e(d["title"][0])} | {e(d["name"])}</title><meta name="description" content="{e(d["lead"][0])}"><meta property="og:title" content="{e(d["name"])}"><meta property="og:description" content="{e(d["lead"][0])}">
<script type="application/ld+json">{json.dumps(ld,ensure_ascii=False).replace("<",chr(92)+"u003c")}</script>
<style>
{ff}
:root{{--ac:{ac};--on:{on};--ink:{k["ink"]};--bg:{k["bg"]};--r:{k["rad"]}}}
*{{box-sizing:border-box;margin:0}}html{{scroll-behavior:smooth}}body{{font:400 18px/1.55 {k["b"]},system-ui,sans-serif;color:var(--ink);background:var(--bg);overflow-x:clip}}
html[lang=en] [lang=es],html[lang=es] [lang=en]{{display:none!important}}h1,h2,h3{{font-family:{k["f"]},sans-serif;font-weight:{k["hw"]};line-height:1;text-wrap:balance}}h1,h2{{text-transform:{k["tt"]}}}
h1{{font-size:{k["hs"]};line-height:{k["lh"]}}}h2{{font-size:clamp(36px,5vw,68px)}}a{{color:inherit}}ul{{list-style:none;padding:0}}:focus-visible{{outline:3px solid var(--ac);outline-offset:3px}}
.w{{max-width:1280px;margin:0 auto;padding-inline:max(22px,4vw)}}section{{padding-block:clamp(60px,8vw,120px)}}section h2{{margin-bottom:clamp(24px,4vw,48px)}}
.top{{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:14px max(22px,4vw)}}.top .lo{{font:{k["hw"]} 24px/1.1 {k["f"]},sans-serif;text-decoration:none}}.top .lo img{{height:46px;display:block}}
.lg{{display:flex}}.lg button{{border:0;background:none;color:inherit;font:600 15px {k["b"]},sans-serif;min-width:44px;min-height:44px;cursor:pointer;border-radius:8px}}.lg button[aria-pressed=true]{{background:var(--ink);color:var(--bg)}}
.ld{{margin-top:22px;font-size:20px;max-width:40ch}}.cs{{display:flex;flex-wrap:wrap;gap:10px 24px;margin-top:26px;align-items:center}}
.b1{{display:inline-flex;align-items:center;justify-content:center;min-height:56px;padding:0 28px;background:var(--ac);color:var(--on);font:600 18px {k["b"]},sans-serif;border:0;border-radius:calc(var(--r)*.6);text-decoration:none;cursor:pointer}}.b2{{display:inline-flex;gap:.35em;min-height:48px;align-items:center;font-weight:600;text-underline-offset:5px}}
{hero}{svc}.sv p{{margin-top:6px;max-width:52ch}}
.gg{{display:grid;grid-template-columns:repeat(6,1fr);gap:14px}}.gg figure{{grid-column:span 2}}.gg figure:first-child{{grid-column:span 4;grid-row:span 2}}.gg img{{width:100%;height:calc(100% - 34px);min-height:200px;object-fit:cover;border-radius:var(--r);display:block}}.gg figcaption{{font-size:15px;padding-top:6px}}
@media(max-width:700px){{.gg{{grid-template-columns:1fr 1fr}}.gg figure{{grid-column:span 1}}.gg figure:first-child{{grid-column:span 2;grid-row:auto}}}}
.ab{{background:var(--ink);color:var(--bg)}}.ab p{{font-size:clamp(20px,2.2vw,28px);line-height:1.4;max-width:40ch}}.ab .ar{{font-size:17px;margin-top:22px;opacity:.8}}
.ct .w{{display:grid;grid-template-columns:1fr 1fr;gap:30px 70px}}form{{display:grid;gap:14px}}label{{display:grid;gap:6px;font-weight:600;font-size:16px}}input,textarea{{font:400 17px {k["b"]},sans-serif;color:var(--ink);background:#fff;border:1.5px solid #8d8d8d;border-radius:calc(var(--r)*.5);padding:13px 14px;width:100%}}@media(max-width:820px){{.ct .w{{grid-template-columns:1fr}}}}
footer{{padding:26px max(22px,4vw) 84px;font-size:15px;border-top:1px solid color-mix(in srgb,var(--ink) 20%,transparent)}}
@media(prefers-reduced-motion:reduce){{html{{scroll-behavior:auto}}}}
</style></head><body>
<header class="top"><a class="lo" href="#">{logo}</a><div class="lg" role="group" aria-label="Language / Idioma"><button type="button" data-l="en">EN</button><button type="button" data-l="es">ES</button></div></header>
<main><div class="hero"><div class="im"><img src="{e(d["hero"])}" alt="{e(d["hero_alt"][0])}" fetchpriority="high"></div><div class="tx"><h1>{T(d["h1"])}</h1><div><p class="ld">{T(d["lead"])}</p><div class="cs"><a class="b1" href="#contact">{T(d["cta"])}</a>{call}</div></div></div></div>
<section class="sv" id="services"><div class="w"><h2>{T(d["services_h"])}</h2><ul>{sv}</ul></div></section>{gal}
<section class="ab"><div class="w"><h2>{T(d["about_h"])}</h2><p>{T(d["about"])}</p>{area}</div></section>
<section class="ct" id="contact"><div class="w"><div><h2>{T(d["contact_h"])}</h2>{call}</div><form id="q"><label>{T(["Your name","Tu nombre"])}<input name="n" autocomplete="name" required></label><label>{T(["What do you need?","¿Qué necesitas?"])}<textarea name="m" rows="4" required></textarea></label><button class="b1">{T(["Send message","Enviar mensaje"])}</button></form></div></section></main>
<footer>{e(d["name"])}, {e(d["city"])}</footer>
<script>(function(){{var C={cfg},D=document,L;try{{L=localStorage.getItem('lang')}}catch(e){{}}if(L!=='en'&&L!=='es')L='en';
function p(){{D.documentElement.lang=L;D.querySelectorAll('[data-l]').forEach(function(b){{b.setAttribute('aria-pressed',String(b.dataset.l===L))}})}}D.querySelectorAll('[data-l]').forEach(function(b){{b.onclick=function(){{L=b.dataset.l;try{{localStorage.setItem('lang',L)}}catch(e){{}}p()}}}});p();
D.getElementById('q').onsubmit=function(e){{e.preventDefault();var t=(L==='es'?'Hola, soy ':'Hi, this is ')+this.n.value+'. '+this.m.value,x=encodeURIComponent(t);location.href=C.wa&&C.tel?'https://wa.me/'+C.tel+'?text='+x:C.mail?'mailto:'+C.mail+'?subject='+encodeURIComponent(C.name)+'&body='+x:'sms:+'+C.tel+'?&body='+x}}}})()</script>
<script src="https://obradigitalutah.com/assets/badge.js" data-site="{e(d["slug"])}" defer></script>
</body></html>'''
if __name__=='__main__':
    if len(sys.argv)!=3: sys.exit('Uso: gen.py datos.json carpeta-de-salida')
    d=json.loads(pathlib.Path(sys.argv[1]).read_text('utf-8'));o=pathlib.Path(sys.argv[2]);o.mkdir(parents=True,exist_ok=True)
    (o/'index.html').write_text(build(d),'utf-8');(o/'fonts').mkdir(exist_ok=True)
    for x in LOOKS[d['look']]['g']: shutil.copy(pathlib.Path(__file__).parent/'fonts'/fn(x),o/'fonts')
    print('Listo:',o/'index.html')
