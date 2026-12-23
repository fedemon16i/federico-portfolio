#!/usr/bin/env python3
"""Genera la version artefacto de v2 (la fuente es siempre v2/).
Uso: python3 v2/artefacto.py <carpeta de salida>"""
import re, sys, shutil, pathlib
V = pathlib.Path(__file__).resolve().parent; O = pathlib.Path(sys.argv[1]); O.mkdir(parents=True, exist_ok=True)
LIVE = 'https://fedemon16i.github.io/federico-portfolio/'
SEARCH = '<meta name="claude:search" content="Portfolio of Federico Monroy, product designer. One fixed screen without scrolling: five projects on the left and a playable stage on the right. A selector changes the depth: Summary for a quick read, Decisions for the signal, the why and the call, and Build for states, events and tokens. White and quiet.">'
s = (V/'index.html').read_text()
fonts = re.search(r'<link rel="stylesheet" href="https://fonts[^>]+>', s)[0]
body = re.search(r'(?s)<body>(.*?)</body>', s)[1].replace('href="../', f'href="{LIVE}')
(O/'prueba.html').write_text(f'<title>Prueba</title>\n<meta name="claude:viewport-fit-sides" content="cover">\n{SEARCH}\n{fonts}\n<link rel="stylesheet" href="v2.css">\n{body.strip()}\n')
shutil.copy(V/'v2.css', O/'v2.css')
js = (V/'v2.js').read_text(); assert "const SITE = '../';" in js
(O/'v2.js').write_text(js.replace("const SITE = '../';", f"const SITE = '{LIVE}';"))
shutil.copy(V/'scenes.js', O/'scenes.js')
shutil.rmtree(O/'img', ignore_errors=True)
# index.html: documento completo, como lo pide el servidor de artefactos
BASE = '<style>:root{color-scheme:light;box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}html{scroll-padding-top:env(safe-area-inset-top,0px)}body{margin:0;padding:0;background:#fff}img{max-width:100%}[hidden]{display:none!important}</style>'
t = (O/'prueba.html').read_text(); i = t.index('<a class="skip-link"')
(O/'index.html').write_text(f'<!doctype html>\n<html lang="en"><head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n{BASE}\n{t[:i]}</head><body>\n{t[i:]}</body></html>\n')
