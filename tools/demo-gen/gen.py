#!/usr/bin/env python3
"""Obra Digital demo generator.

Usage (from the repo root):  python3 tools/demo-gen/gen.py path/to/lead.json [more.json]
Writes <slug>/site.html, <slug>/index.html and <slug>/og.jpg at the repo root.
Keep lead JSON files OUT of the repo (put them in /tmp). See README.md for the format."""
import html, json, os, sys
from PIL import Image, ImageDraw, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.abspath(os.path.join(HERE, "..", ".."))
SITE_CSS = open(os.path.join(HERE, "site_css.txt")).read()
SITE_JS = open(os.path.join(HERE, "site_js.txt")).read()
WRAP_CSS = open(os.path.join(HERE, "wrap_css.txt")).read()
WRAP_JS = open(os.path.join(HERE, "wrap_js.txt")).read()

e = lambda s: html.escape(s, quote=True)
U = "https://images.unsplash.com/photo-"
def stock(i, w=1400): return f"{U}{i}?w={w}&q=70&auto=format&fit=crop"

def t(en, es, tag="span", cls=""):
    c = f' class="{cls}"' if cls else ""
    return f'<{tag}{c} data-en="{e(en)}" data-es="{e(es)}">{en}</{tag}>'

PHONE_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>'

def logo_html(L, cls_extra=""):
    if L.get("logo"):
        return (f'<img class="logo lw plate" src="{L["logo"]}" alt="{e(L["name"])}">'
                f'<img class="logo ld" src="{L["logo"]}" alt="{e(L["name"])}">')
    return f'<span class="wm">{e(L["short"])}</span>'

def site(L):
    s = L["site"]
    tel = L.get("phone_digits")
    accent = L.get("accent", "#d9822b"); accent_ink = L.get("accent_ink", "#a35a12")
    css = SITE_CSS.replace("--oak:#d9822b;--oak-ink:#a35a12", f"--oak:{accent};--oak-ink:{accent_ink}")
    h1 = "".join(f'<span data-en="{e(a)}" data-es="{e(b)}">{a}</span>' for a, b in s["h1"])
    badges = "".join(f'<span><i></i>{t(a,b)}</span>' for a, b in s["badges"])
    marq = (" <b>/</b> ".join(s["marquee"]) + " <b>/</b> ") * 2
    facts = "".join(f'<div><b data-en="{e(v1)}" data-es="{e(v2)}">{v1}</b>{t(l1,l2)}</div>' for v1, v2, l1, l2 in s["facts"])
    cls = ["g1", "g2", "g3", "g4"]
    tiles = ""
    for c, (img, a1, a2, b1, b2) in zip(cls, s["gallery"]):
        tiles += (f'<button class="tile {c} rv" data-src="{img}"><img src="{img}" alt="{e(a1)}" loading="lazy">'
                  f'<span data-en="{e(a1)}&lt;small&gt;{e(a2)}&lt;/small&gt;" data-es="{e(b1)}&lt;small&gt;{e(b2)}&lt;/small&gt;">{e(a1)}<small>{e(a2)}</small></span></button>')
    # data attributes hold html for setLang innerHTML; unescape the small tags
    tiles = tiles.replace("&amp;lt;small&amp;gt;", "&lt;small&gt;").replace("&amp;lt;/small&amp;gt;", "&lt;/small&gt;")
    steps = "".join(f'<div class="step"><b>{i+1}</b>{t(a,b,"h3")}{t(c,d,"p")}</div>' for i, (a, b, c, d) in enumerate(s["steps"]))
    cards = "".join(f'<label><input type="radio" name="t" value="c{i}">{t(a,b)}{t(c,d,"small")}</label>' for i, (a, b, c, d) in enumerate(s["cards"]))
    cities = "".join(f"<option>{e(c)}</option>" for c in s["cities"]) + "<option>Other</option>"
    ql = "".join(f'<li><i></i>{t(a,b)}</li>' for a, b in s["quote_list"])
    stock_note = ""
    if L.get("stock"):
        stock_note = f'<p style="font-size:14px;color:var(--muted);margin-top:14px">{t("Sample photos. Your own project photos go here.","Fotos de ejemplo. Aquí van las fotos de tus proyectos.")}</p>'
    review = ""
    if s.get("review"):
        q, who = s["review"]
        review = (f'<section class="band review"><div class="st"></div><div class="st st2"></div><div class="wrap rv">'
                  f'<div class="q">"</div><blockquote>{e(q)}</blockquote><footer>{e(who)}</footer></div></section>')
    call_html = e(L["phone"]) if L.get("phone") else ""
    contact_line = "<br>".join(x for x in [e(L.get("phone") or ""), e(L.get("email") or "")] if x)
    hero_call = (f'<a class="btn line" href="tel:{tel}">{PHONE_SVG}{e(L["phone"])}</a>' if tel else
                 (f'<a class="btn line" href="{L["insta"]}" target="_blank" rel="noopener">{t("See our work on Instagram","Mira nuestro trabajo")}</a>' if L.get("insta") else ""))
    mbar_first = (f'<a href="tel:{tel}" data-en="Call us" data-es="Llamar">Call us</a>' if tel else
                  f'<a href="#work" data-en="Our work" data-es="Trabajos">Our work</a>')
    foot_logo = (f'<img class="plate" src="{L["logo"]}" alt="{e(L["name"])}">' if L.get("logo") else f'<span class="wm">{e(L["short"])}</span>')
    body = f'''<body class="hasbar">
<div class="cbar" id="cbar"><span><b data-en="Concept preview" data-es="Vista de concepto">Concept preview</b> <span class="cmid" data-en="made for {e(L["name"])}" data-es="hecha para {e(L["name"])}">made for {e(L["name"])}</span> <span data-en="by" data-es="por">by</span> <a href="./">Obra Digital</a>. <span data-en="Not the official site." data-es="No es el sitio oficial.">Not the official site.</span></span><button type="button" aria-label="Hide this notice" id="cbx">×</button></div>
<nav id="nav">
 <a href="#top" aria-label="{e(L["name"])} home">{logo_html(L)}</a>
 <ul><li><a href="#work" data-en="Our work" data-es="Trabajos">Our work</a></li><li><a href="#process" data-en="Process" data-es="Proceso">Process</a></li><li><a href="#about" data-en="About" data-es="Nosotros">About</a></li><li><a href="#quote" data-en="Contact" data-es="Contacto">Contact</a></li></ul>
 <div class="r">
  <div class="lang" role="group" aria-label="Language"><button type="button" aria-pressed="true" data-l="en">EN</button><button type="button" aria-pressed="false" data-l="es">ES</button></div>
  <a class="btn" href="#quote" data-en="{e(s["cta_short"][0])}" data-es="{e(s["cta_short"][1])}">{e(s["cta_short"][0])}</a>
 </div>
</nav>

<header class="hero" id="top">
 <div class="bg"><img src="{s["hero"]}" alt="{e(s["hero_alt"])}"></div>
 <div class="shade"></div>
 <div class="st a"></div><div class="st b"></div>
 <div class="copy">
  <p class="kick" style="color:{L.get("kick_color","#f2c08a")}" data-en="{e(s["kick"][0])}" data-es="{e(s["kick"][1])}">{e(s["kick"][0])}</p>
  <h1>{h1}</h1>
  {t(s["lead"][0], s["lead"][1], "p")}
  <div class="cta">
   <a class="btn light" href="#quote" data-en="{e(s["cta"][0])}" data-es="{e(s["cta"][1])}">{e(s["cta"][0])}</a>
   {hero_call}
  </div>
  <div class="badges">{badges}</div>
 </div>
</header>

<div class="marq" aria-hidden="true"><div>{marq}</div></div>

<section class="band" id="about">
 <div class="wrap intro">
  <div class="rv">
   {t("Who we are","Quiénes somos","p","kick")}
   {t(s["about_h"][0], s["about_h"][1], "h2")}
   {t(s["about_p"][0], s["about_p"][1], "p")}
   <div class="facts">{facts}</div>
  </div>
  <div class="ph rv"><img src="{s["about_img"]}" alt="{e(s["about_alt"])}" loading="lazy"></div>
 </div>
</section>

<section class="band gal" id="work">
 <div class="wrap">
  <div class="gtop rv"><div>{t("Recent work","Trabajo reciente","p","kick")}{t(s["gal_h"][0], s["gal_h"][1], "h2")}</div><a class="btn" href="#quote" data-en="Start yours" data-es="Empieza el tuyo">Start yours</a></div>
  <div class="grid">{tiles}</div>
  {stock_note}
 </div>
</section>
<dialog id="lb"><img id="lbi" alt=""><button type="button" id="lbc" aria-label="Close">×</button></dialog>

<section class="band proc" id="process">
 <div class="wrap">
  {t("How it works","Cómo funciona","p","kick rv")}
  {t(s["proc_h"][0], s["proc_h"][1], "h2", "rv")}
  <div class="line" id="pl">{steps}</div>
 </div>
</section>
{review}
<section class="band" id="quote">
 <div class="wrap quote">
  <div class="rv">
   {t(s["cta_short"][0], s["cta_short"][1], "p", "kick")}
   {t("Let's talk about your project","Hablemos de tu proyecto","h2")}
   <ul>{ql}</ul>
   <div class="call">{call_html}<small>{e(L.get("email") or "")}</small></div>
  </div>
  <form id="qf" class="rv" novalidate>
   <div class="prog"><i class="on"></i><i></i><i></i></div>
   <fieldset class="on" data-s="1">
    {t(s["q1"][0], s["q1"][1], "legend")}
    <div class="cards">{cards}</div>
   </fieldset>
   <fieldset data-s="2">
    {t("A few details","Unos detalles","legend")}
    <label class="fld">{t("City","Ciudad")}<select id="qc">{cities}</select></label>
    <label class="fld">{t("When would you like to start?","¿Cuándo quieres empezar?")}<select id="qw"><option data-en="As soon as possible" data-es="Lo antes posible">As soon as possible</option><option data-en="In the next 3 months" data-es="En los próximos 3 meses">In the next 3 months</option><option data-en="Just getting ideas" data-es="Solo viendo ideas">Just getting ideas</option></select></label>
   </fieldset>
   <fieldset data-s="3">
    {t("Where can we reach you?","¿Dónde te contactamos?","legend")}
    <div class="two">
     <label class="fld">{t("Name","Nombre")}<input type="text" id="qn" autocomplete="name"></label>
     <label class="fld">{t("Phone","Teléfono")}<input type="tel" id="qp" autocomplete="tel" placeholder="801 555 0123"></label>
    </div>
   </fieldset>
   <p class="err" id="qe" aria-live="polite"></p>
   <div class="nav2"><button type="button" class="btn ghost" id="bk" style="visibility:hidden" data-en="Back" data-es="Atrás">Back</button><button type="submit" class="btn" id="nx" data-en="Next" data-es="Siguiente">Next</button></div>
   <div class="done" id="dn"><b data-en="Got it" data-es="Listo">Got it</b><span data-en="We will get back to you within one business day. (Demo: nothing was sent.)" data-es="Te respondemos en un día hábil. (Demo: no se envió nada.)">We will get back to you within one business day. (Demo: nothing was sent.)</span></div>
  </form>
 </div>
</section>

<footer class="f">
 <div class="fg">
  <div>{foot_logo}{t(s["foot"][0], s["foot"][1], "p")}</div>
  <div>{t("Contact","Contacto","h4")}{contact_line}</div>
  <div>{t("Service area","Zona de servicio","h4")}{e(s["area"])}</div>
 </div>
 <div class="cr"><span>© 2026 {e(L["name"])}</span><span>Site by Obra Digital</span></div>
</footer>

<div class="mbar">{mbar_first}<a href="#quote" data-en="{e(s["cta_short"][0])}" data-es="{e(s["cta_short"][1])}">{e(s["cta_short"][0])}</a></div>
{SITE_JS}
<script data-goatcounter="https://obradigitalutah.goatcounter.com/count" data-goatcounter-settings='{{"path":"{L["slug"]}/site"}}' async src="https://gc.zgo.at/count.js"></script>
<script src="../assets/obra-track.js" data-demo="{L["slug"]}" data-name="{e(L["name"])}" data-page="site" defer></script>
</body>
</html>
'''
    head = f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>{e(L["name"])} | {e(s["title"])}</title>
<link rel="stylesheet" href="../assets/fonts/fonts.css">
{css}'''
    return head + "\n</head>\n" + body

def wrapper(L):
    w = L["wrap"]; slug = L["slug"]; name = L["name"]
    book = f'https://obradigitalutah.com/book/?from={slug}&amp;n={name.replace(" ", "%20").replace("&", "%26")}'
    logo = L.get("logo")
    dash_logo = f'<img src="{logo}" alt="{e(name)}">' if logo else f'<b style="font:800 20px \'Barlow Condensed\',sans-serif;text-transform:uppercase">{e(L["short"])}</b>'
    ph_logo = f'<img src="{logo}" alt="">' if logo else ""
    tl = "".join(f'<div class="{c}"><i></i>{"<b>"+e(x)+"</b>" if c=="c" else e(x)}</div>' for c, x in w["stages"])
    thumbs = "".join(f'<img src="{x}" alt="">' for x in w["thumbs"])
    exp = "".join(f'<div><span>{e(a)}</span><span class="n">{e(b)}</span></div>' for a, b in w["expenses"])
    fixes = "".join(f'<div class="rv"><b>{e(a)}</b><span>{e(b)}</span></div>' for a, b in w["fixes"])
    more = "".join(f'<div class="rv"><b>{e(a)}</b><span>{e(b)}</span></div>' for a, b in w["more"])
    feat = "".join(f'<div><b>{e(a)}</b>{e(b)}</div>' for a, b in w["feat"])
    js = WRAP_JS.replace(
        'const jobs=[["Miller basement","Lehi","Drywall",24100,39000],["Ortiz kitchen","Saratoga Springs","Cabinets",15800,27500],["Nguyen bath","Eagle Mountain","Tile",7900,14200],["Hall floors","Vineyard","LVP",3100,9800]];',
        "const jobs=" + json.dumps(w["jobs"]) + ";")
    assert "const jobs=" + json.dumps(w["jobs"]) in js
    hello = f'{e(L["owner"])}, here' if L.get("owner") else "Here"
    url_disp = L.get("domain") or (L["slug"].replace("-", "") + ".com")
    photo_note = w.get("photo_note", "Sample jobs, names and amounts for the demo. Photos are your own published project photos.")
    return f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>{e(name)} | Website concept</title>
<meta name="description" content="A new website and job app concept for {e(name)}, prepared by Obra Digital.">
<meta property="og:title" content="{e(name)} | New website concept">
<meta property="og:description" content="{e(w["og_desc"])}">
<meta property="og:image" content="https://obradigitalutah.com/{slug}/og.jpg">
<meta property="og:type" content="website">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="../assets/obra-mark.svg" type="image/svg+xml">
<link rel="stylesheet" href="../assets/fonts/fonts.css">
{WRAP_CSS}
</head>
<body>
<div class="obra"><img src="../assets/obra-horizontal-dark.svg" alt="Obra Digital"><span>Website concept for <b>{e(name)}</b> · <a href="{book}" target="_blank" rel="noopener" style="color:#F58A4B;display:inline-block;padding:13px 6px;margin:-13px -6px">Book a call</a></span></div>

<section class="top">
 <div class="wrap">
  <h1>{hello}'s your <span>new website.</span></h1>
  <p>{e(w["intro"])}</p>
  <div class="acts"><a class="btn or" href="site.html" target="_blank" rel="noopener">Open the full site</a><a class="btn gh" href="{book}" target="_blank" rel="noopener">Book a 15 minute call</a><a class="btn gh" href="site.html?lang=es" target="_blank" rel="noopener">See it in Spanish</a></div>
  <div class="devices">
   <div class="browser"><div class="chrome"><span></span><span></span><span></span><div class="url">{e(url_disp)}</div></div><div class="hint" aria-hidden="true"><div class="hand"><span class="ring"></span><svg viewBox="0 0 64 64"><path d="M26 30V10a5 5 0 0 1 10 0v16l2-1a5 5 0 0 1 6 3l1-.5a5 5 0 0 1 6 3.5l.3 1a5 5 0 0 1 6.7 4.7V46c0 9-7 16-16 16h-6c-6 0-10-3-13-8l-8-13a5 5 0 0 1 8-6z" fill="#fff" stroke="#1C1C1E" stroke-width="2.5" stroke-linejoin="round"/></svg></div><span class="tip">Scroll inside the site</span></div><div class="scaler" data-w="1280" data-h="820"><iframe src="site.html" title="Desktop preview of the new {e(name)} website" loading="eager"></iframe></div></div>
   <div class="phone"><div class="hint" aria-hidden="true"><div class="hand"><span class="ring"></span><svg viewBox="0 0 64 64"><path d="M26 30V10a5 5 0 0 1 10 0v16l2-1a5 5 0 0 1 6 3l1-.5a5 5 0 0 1 6 3.5l.3 1a5 5 0 0 1 6.7 4.7V46c0 9-7 16-16 16h-6c-6 0-10-3-13-8l-8-13a5 5 0 0 1 8-6z" fill="#fff" stroke="#1C1C1E" stroke-width="2.5" stroke-linejoin="round"/></svg></div><span class="tip">Scroll me</span></div><div class="scaler" data-w="390" data-h="760"><iframe src="site.html" title="Phone preview of the new {e(name)} website" loading="eager"></iframe></div></div>
  </div>
 </div>
</section>
<div class="obra" style="justify-content:flex-start;color:#8A8580;font-size:13px">{e(w.get("concept_note","Concept only. Not published, and nothing changes on your current site unless you want it to."))}</div>

<section class="band app">
 <div class="wrap">
  <p class="label"><i></i>Part 2 · Your job app</p>
  <h2>{e(w["app_h"])}</h2>
  <p class="lead">{e(w["app_p"])}</p>
  <div class="screens">
   <div class="dash" aria-label="Owner dashboard mockup">
    <header>{dash_logo}<span style="color:var(--muted)">Jobs dashboard</span></header>
    <div class="kpis">
     <div class="kpi"><small>Active jobs</small><b>{w["kpis"][0]}</b></div>
     <div class="kpi"><small>Spent this month</small><b>{w["kpis"][1]}</b></div>
     <div class="kpi"><small>Waiting on payment</small><b>{w["kpis"][2]}</b></div>
    </div>
    <table>
     <thead><tr><th>Job</th><th class="hide">Stage</th><th style="text-align:right">Spent / budget</th></tr></thead>
     <tbody id="jobs"></tbody>
    </table>
    <div class="exp">
     <h4>{e(w["exp_h"])}</h4>
     {exp}
     <div><span>Receipt photo added from phone</span><span class="pill">Logged</span></div>
    </div>
   </div>
   <div class="phone" aria-label="Homeowner portal mockup">
    <div class="ph">
     <div class="top">{ph_logo}<b>Your project</b><span style="color:var(--muted)">{e(w["client"])}</span></div>
     <div class="ring">
      <svg viewBox="0 0 70 70" aria-hidden="true"><circle cx="35" cy="35" r="29" fill="none" stroke="#ebe7e1" stroke-width="8"/><circle cx="35" cy="35" r="29" fill="none" stroke="#111" stroke-width="8" stroke-dasharray="124 183" transform="rotate(-90 35 35)" stroke-linecap="round"/><text x="35" y="40" text-anchor="middle" font-family="Inter" font-size="15" font-weight="600">68%</text></svg>
      <div><b>{e(w["now"][0])}</b><br><span style="color:var(--muted)">{e(w["now"][1])}</span></div>
     </div>
     <div class="tl">{tl}</div>
     <div class="thumbs">{thumbs}</div>
     <div class="pay">
      <div><span>Deposit</span><span class="pill">Paid</span></div>
      <div><span>{e(w["pay"][0])}</span><span class="pill">Paid</span></div>
      <div><span>{e(w["pay"][1])}</span><span class="pill w">Due Dec 12</span></div>
     </div>
    </div>
   </div>
  </div>
  <p class="note">{e(photo_note)}</p>
  <div class="feat">{feat}</div>
 </div>
</section>

<section class="band">
 <div class="wrap cp">
  <div class="browser rv"><div class="chrome"><span></span><span></span><span></span><div class="url">C Plus LLC</div></div><div class="scaler" data-w="1280" data-h="800"><iframe src="https://cgmillan1.github.io/cplus/" title="C Plus LLC website" loading="lazy"></iframe></div></div>
  <div class="rv">
   <p class="label"><i></i>Part 3 · Recent work</p>
   <h2>C Plus LLC, a Utah contractor</h2>
   <p class="lead">Website and job app built for another local contractor. It is live, so scroll around in it.</p>
   <ul><li>Every project photo opens as a 3D scene</li><li>Full English and Spanish versions</li><li>Owner, project manager and crew logins, each seeing only their part</li><li>Clients follow their job, payments and photos from their phone</li></ul>
   <a class="btn" href="https://cgmillan1.github.io/cplus/" target="_blank" rel="noopener">Visit the C Plus site</a>
  </div>
 </div>
</section>

<section class="band fix">
 <div class="wrap">
  <h2 class="rv">{e(w["fix_h"])}</h2>
  <p class="lead">{e(w["fix_sub"])}</p>
  <div class="fixes">{fixes}</div>
  <div class="more">{more}</div>
 </div>
</section>

<section class="band close">
 <div class="wrap">
  <h2>Want this to be your site?</h2>
  <p class="lead" style="color:#B5B0AA">A 15 minute phone call is enough to see if it fits. Pick a time that works for you, or just reply to the message this link came in.</p>
  <p style="margin-top:22px"><a class="btn or" href="{book}" target="_blank" rel="noopener">Book a 15 minute call</a></p>
  <div class="sig"><img src="../assets/obra-horizontal-dark.svg" alt="Obra Digital"><div><b>Cristian Millan</b><br>Obra Digital · Websites and job apps for Utah contractors</div></div>
  <p class="foot">{e(w["credit"])}</p>
 </div>
</section>

{js}
<script data-goatcounter="https://obradigitalutah.goatcounter.com/count" data-goatcounter-settings='{{"path":"{slug}"}}' async src="https://gc.zgo.at/count.js"></script>
<script src="../assets/obra-track.js" data-demo="{slug}" data-name="{e(name)}" data-page="wrapper" defer></script>
</body>
</html>
'''

def og(L, path):
    W, H = 1200, 630
    im = Image.new("RGB", (W, H), "#1C1C1E"); d = ImageDraw.Draw(im)
    for x in range(700, 1400, 60):
        d.polygon([(x, 0), (x + 26, 0), (x - 420 + 26, H), (x - 420, H)], fill="#3a2516")
    f = lambda n, s: ImageFont.truetype(os.path.join(HERE, "fonts", f"Inter-{n}.otf"), s)
    d.rectangle([70, 80, 130, 88], fill="#F26B1D")
    d.text((70, 110), "NEW WEBSITE CONCEPT FOR", font=f("SemiBold", 30), fill="#B5B0AA")
    y = 160
    words = L["name"].split(); line = ""
    lines = []
    for w_ in words:
        test = (line + " " + w_).strip()
        if d.textlength(test, font=f("Black", 84)) > 1000: lines.append(line); line = w_
        else: line = test
    lines.append(line)
    for ln in lines:
        d.text((70, y), ln, font=f("Black", 84), fill="#FFFFFF"); y += 96
    d.text((70, y + 20), "Built for phones · English and Spanish · Job app", font=f("Medium", 30), fill="#F26B1D")
    d.text((70, 540), "Obra Digital · obradigitalutah.com", font=f("Medium", 28), fill="#8A8580")
    im.save(path, quality=86)

if __name__ == "__main__":
    if len(sys.argv) < 2:
        sys.exit("usage: gen.py lead.json [lead2.json ...]")
    for p in sys.argv[1:]:
        L = json.load(open(p))
        assert L["slug"].replace("-", "").isalnum() and L["slug"] == L["slug"].lower(), "slug must be lowercase letters, digits and dashes"
        d = os.path.join(OUT, L["slug"]); os.makedirs(d, exist_ok=True)
        open(os.path.join(d, "site.html"), "w").write(site(L))
        open(os.path.join(d, "index.html"), "w").write(wrapper(L))
        og(L, os.path.join(d, "og.jpg"))
        print("built", L["slug"])
