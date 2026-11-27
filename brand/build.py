#!/usr/bin/env python3
"""Génère les visuels MiouKi (logos PNG, réseaux) à partir de gabarits HTML.

Usage : python3 brand/build.py
Chaque gabarit est écrit dans brand/templates/ (modifiable à la main),
puis rendu en PNG dans brand/export/ avec Chrome headless.
"""
import pathlib
import subprocess

ROOT = pathlib.Path(__file__).resolve().parent
TPL = ROOT / "templates"
OUT = ROOT / "export"
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"

CREAM, SAND, INK, MUTED, CLAY = "#FBF6EE", "#F2E9DA", "#1C1915", "#6B6359", "#D9532B"


def mark(m=INK, eyes=CLAY, size="100%"):
    return (
        f'<svg viewBox="0 0 64 64" width="{size}" height="{size}">'
        f'<path d="M9 56 12.5 8 32 31 51.5 8 55 56" fill="none" stroke="{m}" stroke-width="8" '
        f'stroke-linejoin="round" stroke-linecap="round"/>'
        f'<circle cx="23" cy="44" r="3.6" fill="{eyes}"/><circle cx="41" cy="44" r="3.6" fill="{eyes}"/></svg>'
    )


HEAD = """<!doctype html><html lang="fr"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Inter:wght@400;500;600&display=block" rel="stylesheet">
<style>
*{box-sizing:border-box;margin:0}
html,body{width:%(w)spx;height:%(h)spx;overflow:hidden;background:%(bg)s}
body{font-family:Inter,sans-serif;color:#1C1915}
.d{font-family:'Bricolage Grotesque',sans-serif;letter-spacing:-.03em}
.wm{font-family:'Bricolage Grotesque';font-weight:800;letter-spacing:-.035em;line-height:1}
.wm b{color:#D9532B;font-weight:800}
%(css)s
</style></head><body>%(body)s</body></html>"""


def lockup(size, m=INK, eyes=CLAY, text=INK, ki=CLAY):
    return (
        f'<div style="display:flex;align-items:center;gap:{size*0.28}px">'
        f'<div style="width:{size}px;height:{size}px">{mark(m, eyes)}</div>'
        f'<span class="wm" style="font-size:{size*0.82}px;color:{text}">Miou<b style="color:{ki}">Ki</b></span></div>'
    )


ASSETS = {}

# ---------- Logos (PNG) ----------
ASSETS["logo/miouki-lockup"] = (1200, 400, "transparent", "",
    f'<div style="height:100%;display:grid;place-items:center">{lockup(190)}</div>')
ASSETS["logo/miouki-lockup-reverse"] = (1200, 400, INK, "",
    f'<div style="height:100%;display:grid;place-items:center">{lockup(190, CREAM, CLAY, CREAM)}</div>')
ASSETS["logo/miouki-stacked"] = (800, 800, CREAM, "",
    f'<div style="height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:40px">'
    f'<div style="width:300px;height:300px">{mark()}</div><span class="wm" style="font-size:150px">Miou<b>Ki</b></span></div>')
ASSETS["logo/miouki-icon-512"] = (512, 512, "transparent", "",
    f'<div style="width:512px;height:512px;border-radius:112px;background:{INK};display:grid;place-items:center">'
    f'<div style="width:320px;height:320px">{mark(CREAM, CLAY)}</div></div>')

# ---------- Photos de profil (Instagram / LinkedIn recadrent en rond) ----------
# Instagram : blanc (M encre) · LinkedIn : noir (M crème). Yeux terracotta partout.
for name, px, bg, m in (("reseaux/avatar-instagram-1080", 1080, "#FFFFFF", INK), ("reseaux/avatar-linkedin-400", 400, INK, CREAM)):
    ASSETS[name] = (px, px, bg, "",
        f'<div style="height:100%;display:grid;place-items:center"><div style="width:{px*0.5}px;height:{px*0.5}px">{mark(m, CLAY)}</div></div>')

# ---------- Bannières LinkedIn ----------
BANNER_CSS = """
.b{height:100%;display:flex;align-items:center;justify-content:flex-end;position:relative;overflow:hidden}
.ghost{position:absolute;opacity:.07}
.t{font-weight:700;line-height:1.02;color:#1C1915}
.t em{font-style:normal;color:#D9532B}
.s{color:#6B6359;font-weight:500}
"""
# Profil perso : l'avatar couvre le coin bas-gauche → contenu à droite.
ASSETS["reseaux/linkedin-banniere-profil-1584x396"] = (1584, 396, CREAM, BANNER_CSS,
    f'<div class="b" style="padding:0 110px">'
    f'<div class="ghost" style="width:520px;height:520px;left:180px;top:-40px">{mark(INK, INK)}</div>'
    f'<div style="position:relative;max-width:900px">'
    f'<p class="d t" style="font-size:64px">Des sites et des apps <em>qui servent</em> vraiment.</p>'
    f'<p class="s" style="font-size:26px;margin-top:22px">Clubs · associations · petites entreprises — MiouKi, studio numérique</p></div></div>')
# Page entreprise : le logo est hors bannière, bandeau très bas.
ASSETS["reseaux/linkedin-banniere-page-1128x191"] = (1128, 191, INK, BANNER_CSS,
    f'<div class="b" style="padding:0 64px;justify-content:space-between">'
    f'<p class="d" style="font-size:36px;font-weight:700;color:{CREAM};line-height:1.05;max-width:640px">'
    f'Sites et applications pour les clubs, les assos et les petites entreprises.</p>'
    f'<div style="width:96px;height:96px">{mark(CREAM, CLAY)}</div></div>')

# ---------- Posts Instagram 1080×1350 (gabarits) ----------
POST_CSS = """
.p{height:100%;padding:84px;display:flex;flex-direction:column;justify-content:space-between}
.tag{font:600 26px Inter;letter-spacing:.16em;text-transform:uppercase}
.foot{display:flex;align-items:center;justify-content:space-between;font:500 26px Inter}
"""
ASSETS["reseaux/post-projet"] = (1080, 1350, CREAM, POST_CSS,
    f'<div class="p"><div><p class="tag" style="color:#B4421F">MiouKi × Flem · App mobile & web</p>'
    f'<p class="d" style="font-size:120px;font-weight:800;margin-top:22px">Linja</p>'
    f'<p style="font-size:38px;line-height:1.35;color:{MUTED};margin-top:20px;max-width:820px">Les bus TanGo de Nîmes en temps réel, sur la carte.</p></div>'
    f'<div style="border-radius:40px;overflow:hidden;background:#fff;height:560px;display:grid;place-items:center">'
    f'<img src="../../../public/img/linja.webp" style="width:100%;height:100%;object-fit:cover"></div>'
    f'<div class="foot"><div style="height:52px">{lockup(52)}</div><span style="color:{MUTED}">Glisse pour voir →</span></div></div>')
ASSETS["reseaux/post-conseil"] = (1080, 1350, INK, POST_CSS,
    f'<div class="p" style="color:{CREAM}"><p class="tag" style="color:{CLAY}">Conseil n°1</p>'
    f'<div><p class="d" style="font-size:96px;font-weight:700;line-height:1.02">Votre club a un site&nbsp;? '
    f'Vérifiez que le <span style="color:{CLAY}">planning</span> est trouvable en 2&nbsp;clics.</p>'
    f'<p style="font-size:34px;line-height:1.4;color:#FBF6EEaa;margin-top:36px;max-width:820px">'
    f'C\'est la page la plus consultée par les adhérents. Si elle est cachée, ils vous écrivent à la place.</p></div>'
    f'<div class="foot"><div style="height:52px">{lockup(52, CREAM, CLAY, CREAM)}</div><span style="color:#FBF6EE99">1/3</span></div></div>')
ASSETS["reseaux/post-annonce"] = (1080, 1350, CLAY, POST_CSS,
    f'<div class="p" style="color:{CREAM}"><div style="width:120px;height:120px">{mark(CREAM, INK)}</div>'
    f'<p class="d" style="font-size:118px;font-weight:800;line-height:.98">Maquette gratuite pour votre club.</p>'
    f'<div class="foot"><span style="font-size:34px;font-weight:600;color:{INK}">Écrivez-nous en DM</span>'
    f'<span class="wm" style="font-size:44px;color:{CREAM}">Miou<b style="color:{INK}">Ki</b></span></div></div>')

# ---------- Premiers posts « vitrine » (fond blanc, comme le site) ----------
WHITE = "#FFFFFF"
VITRINE_CSS = POST_CSS + """
.title{font-weight:800;line-height:1;letter-spacing:-.035em}
.title em{font-style:normal;color:#D9532B}
.lead{font-size:36px;line-height:1.4;color:#6B6359}
.frame{border-radius:40px;overflow:hidden;background:#F5F4F2}
.frame img{width:100%;height:100%;display:block}
"""
ASSETS["reseaux/vitrine-1-presentation"] = (1080, 1350, WHITE, VITRINE_CSS,
    f'<div class="p"><div style="width:150px;height:150px">{mark()}</div>'
    f'<div><p class="d title" style="font-size:124px">Des sites et des apps <em>qui servent</em> vraiment.</p>'
    f'<p class="lead" style="margin-top:36px">Pour les clubs, les associations et les petites entreprises. '
    f'Vous expliquez, on s\'occupe du reste.</p></div>'
    f'<div class="foot"><div style="height:52px">{lockup(52)}</div><span style="color:{MUTED}">Un projet ? Écrivez-nous en DM</span></div></div>')
VITRINE_CSS += """
.list{display:flex;flex-direction:column;gap:44px}
.item{display:flex;gap:36px;align-items:baseline}
.num{font:800 44px 'Bricolage Grotesque';color:#D9532B;min-width:56px}
.it{font:700 52px 'Bricolage Grotesque';letter-spacing:-.025em;line-height:1.05}
.ix{font-size:30px;line-height:1.4;color:#6B6359;margin-top:10px}
"""
def _items(rows):
    return '<div class="list">' + "".join(
        f'<div class="item"><span class="num">{n}</span><div><p class="it">{t}</p><p class="ix">{x}</p></div></div>'
        for n, t, x in rows) + '</div>'
ASSETS["reseaux/vitrine-2-services"] = (1080, 1350, WHITE, VITRINE_CSS,
    f'<div class="p"><div><p class="tag" style="color:#B4421F">Ce qu\'on fait</p>'
    f'<p class="d title" style="font-size:96px;margin-top:22px">Du site de votre club à <em>l\'outil sur mesure</em>.</p></div>'
    + _items([("01", "Sites web", "Clairs, rapides, et vous les mettez à jour vous-même."),
              ("02", "Applications", "Sur iPhone, Android et ordinateur."),
              ("03", "Outils sur mesure", "Plannings, factures, classements : fini les tableaux Excel.")]) +
    f'<div class="foot"><div style="height:52px">{lockup(52)}</div><span style="color:{MUTED}">Un projet ? Écrivez-nous en DM</span></div></div>')
ASSETS["reseaux/vitrine-3-methode"] = (1080, 1350, WHITE, VITRINE_CSS,
    f'<div class="p"><div><p class="tag" style="color:#B4421F">Comment on travaille</p>'
    f'<p class="d title" style="font-size:96px;margin-top:22px">Vous expliquez, <em>on s\'occupe du reste</em>.</p></div>'
    + _items([("01", "Premier échange", "Gratuit, pour comprendre votre besoin."),
              ("02", "On construit", "Par petites étapes, vous testez très vite."),
              ("03", "On met en ligne", "On vous montre tout, et on reste là après.")]) +
    f'<div class="foot"><div style="height:52px">{lockup(52)}</div><span style="color:{MUTED}">Un projet ? Écrivez-nous en DM</span></div></div>')


# ---------- Couvertures de stories à la une 1080×1920 ----------
ICONS = {
    "projets": '<rect x="6" y="6" width="22" height="22" rx="5"/><rect x="36" y="6" width="22" height="22" rx="5"/><rect x="6" y="36" width="22" height="22" rx="5"/><rect x="36" y="36" width="22" height="22" rx="5"/>',
    "services": '<path d="M22 16 8 32l14 16M42 16l14 16-14 16M36 10 28 54"/>',
    "coulisses": '<path d="M32 6v10M32 48v10M6 32h10M48 32h10"/><circle cx="32" cy="32" r="9"/>',
    "contact": '<rect x="6" y="12" width="52" height="40" rx="7"/><path d="m8 16 24 19 24-19"/>',
}
for key, paths in ICONS.items():
    ASSETS[f"reseaux/story-une-{key}"] = (1080, 1920, CLAY, "",
        f'<div style="height:100%;display:grid;place-items:center"><svg viewBox="0 0 64 64" width="380" height="380" '
        f'fill="none" stroke="{CREAM}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">{paths}</svg></div>')


# ---------- Planche palette (pour la charte) ----------
SWATCHES = [("Encre", INK, CREAM, "Texte, fonds sombres"), ("Crème", CREAM, INK, "Fond principal"),
            ("Sable", SAND, INK, "Fonds secondaires"), ("Terracotta", CLAY, CREAM, "Accent, gros titres"),
            ("Terracotta foncé", "#B4421F", CREAM, "Accent en petit texte"), ("Gris chaud", MUTED, CREAM, "Texte secondaire")]
ASSETS["charte/palette"] = (1600, 520, "#FFFFFF", "", '<div style="display:flex;height:100%;padding:40px;gap:20px">' + "".join(
    f'<div style="flex:1;border-radius:28px;background:{bg};color:{fg};padding:28px;display:flex;flex-direction:column;'
    f'justify-content:flex-end;border:1px solid #1C191512"><p class="d" style="font-size:34px;font-weight:700">{n}</p>'
    f'<p style="font:600 22px Inter;margin-top:6px">{bg}</p><p style="font-size:18px;opacity:.75;margin-top:4px">{u}</p></div>'
    for n, bg, fg, u in SWATCHES) + "</div>")
ASSETS["charte/typo"] = (1600, 640, CREAM, "",
    f'<div style="padding:70px;display:grid;grid-template-columns:1fr 1fr;gap:60px;height:100%">'
    f'<div><p style="font:600 20px Inter;letter-spacing:.16em;color:#B4421F">TITRES</p>'
    f'<p class="d" style="font-size:150px;font-weight:800;line-height:1;margin-top:20px">Aa</p>'
    f'<p class="d" style="font-size:44px;font-weight:700;margin-top:24px">Bricolage Grotesque</p>'
    f'<p style="font-size:22px;color:{MUTED};margin-top:8px">Bold 700 · ExtraBold 800 · interlettrage serré</p></div>'
    f'<div><p style="font:600 20px Inter;letter-spacing:.16em;color:#B4421F">TEXTE</p>'
    f'<p style="font-size:150px;font-weight:500;line-height:1;margin-top:20px">Aa</p>'
    f'<p style="font-size:44px;font-weight:600;margin-top:24px">Inter</p>'
    f'<p style="font-size:22px;color:{MUTED};margin-top:8px">Regular 400 · Medium 500 · SemiBold 600</p></div></div>')


# ---------- Planche de tous les logos (pour Notion) ----------
def _tile(label, bg, inner, border=False):
    b = "border:1px solid #1C191518;" if border else ""
    return (f'<figure style="margin:0"><div style="height:300px;border-radius:24px;background:{bg};{b}display:grid;place-items:center">{inner}</div>'
            f'<figcaption style="font:500 20px Inter,sans-serif;color:{MUTED};margin-top:12px">{label}</figcaption></figure>')

_m = lambda m, e: f'<div style="width:150px;height:150px">{mark(m, e)}</div>'
LOGO_TILES = [
    ("Symbole · fond clair", "#FFFFFF", _m(INK, CLAY), True),
    ("Symbole · fond encre", INK, _m(CREAM, CLAY), False),
    ("Symbole · fond terracotta", CLAY, _m(CREAM, INK), False),
    ("Une couleur · encre", "#FFFFFF", _m(INK, INK), True),
    ("Une couleur · crème", INK, _m(CREAM, CREAM), False),
    ("Icône d'app / favicon", SAND,
     f'<div style="width:170px;height:170px;border-radius:38px;background:{INK};display:grid;place-items:center"><div style="width:106px;height:106px">{mark(CREAM, CLAY)}</div></div>', False),
    ("Logotype · fond clair", "#FFFFFF", lockup(80), True),
    ("Logotype · fond encre", INK, lockup(80, CREAM, CLAY, CREAM), False),
    ("Photo de profil réseaux", SAND,
     f'<div style="width:200px;height:200px;border-radius:50%;background:#FFFFFF;display:grid;place-items:center"><div style="width:100px;height:100px">{mark(INK, CLAY)}</div></div>', False),
]
ASSETS["charte/logos"] = (1800, 1260, "#FFFFFF", "",
    '<div style="padding:60px;display:grid;grid-template-columns:repeat(3,1fr);gap:40px 36px">'
    + "".join(_tile(*t) for t in LOGO_TILES) + "</div>")


def main():
    for name, (w, h, bg, css, body) in ASSETS.items():
        html_path = TPL / f"{name}.html"
        png_path = OUT / f"{name}.png"
        html_path.parent.mkdir(parents=True, exist_ok=True)
        png_path.parent.mkdir(parents=True, exist_ok=True)
        html_path.write_text(HEAD % {"w": w, "h": h, "bg": bg, "css": css, "body": body})
        subprocess.run(
            [CHROME, "--headless=new", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=1",
             "--default-background-color=00000000", "--virtual-time-budget=6000",
             "--allow-file-access-from-files", f"--window-size={w},{h}",
             f"--screenshot={png_path}", html_path.as_uri()],
            check=True, capture_output=True,
        )
        print("✓", png_path.relative_to(ROOT))


if __name__ == "__main__":
    main()
