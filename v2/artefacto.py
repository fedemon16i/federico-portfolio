#!/usr/bin/env python3
"""Genera la version artefacto de v2 (la fuente es siempre v2/index.html).
Uso: python3 v2/artefacto.py <carpeta de salida>"""
import re, sys, shutil, pathlib
V = pathlib.Path(__file__).resolve().parent; O = pathlib.Path(sys.argv[1]); O.mkdir(parents=True, exist_ok=True)
LIVE = 'https://fedemon16i.github.io/federico-portfolio/'
SEARCH = '<meta name="claude:search" content="Portfolio home page for Federico Monroy, product designer. A list of five projects, each with the skill it shows and its result, next to a large colored panel with the product screens. Links open the case studies and prototypes.">'
s = (V/'index.html').read_text()
fonts = re.search(r'<link rel="stylesheet" href="https://fonts[^>]+>', s)[0]
body = re.search(r'(?s)<body>(.*?)</body>', s)[1]
body = re.sub(r'(?s)<dialog.*?</dialog>\n?', '', body)
body = re.sub(r'<button type="button" data-play="\.\./([^"?]+)[^"]*" data-name="([^"]+)">(.*?)</button>',
              rf'<a class="alt" href="{LIVE}\1" aria-label="Try the \2 prototype">\3</a>', body)
body = body.replace('href="../', f'href="{LIVE}')
body = body.replace('>Email</a>', '>fedemon16i@gmail.com</a>')
(O/'prueba.html').write_text(f'<title>Prueba</title>\n{SEARCH}\n{fonts}\n<link rel="stylesheet" href="v2.css">\n{body.strip()}\n')
for f in ('v2.css', 'v2.js'): shutil.copy(V/f, O/f)
shutil.copytree(V/'img', O/'img', dirs_exist_ok=True)
