#!/usr/bin/env python3
"""Genera la version artefacto de v2 (la fuente es siempre v2/).
Uso: python3 v2/artefacto.py <carpeta de salida>"""
import re, sys, shutil, pathlib
V = pathlib.Path(__file__).resolve().parent; O = pathlib.Path(sys.argv[1]); O.mkdir(parents=True, exist_ok=True)
LIVE = 'https://fedemon16i.github.io/federico-portfolio/'
SEARCH = '<meta name="claude:search" content="Portfolio of Federico Monroy, product designer. One fixed screen without scrolling: a list of five projects on the left and a large preview on the right. Each project opens in place, with short steps, arrows and a project bar. White, quiet and image led.">'
s = (V/'index.html').read_text()
fonts = re.search(r'<link rel="stylesheet" href="https://fonts[^>]+>', s)[0]
body = re.search(r'(?s)<body>(.*?)</body>', s)[1].replace('href="../', f'href="{LIVE}')
(O/'prueba.html').write_text(f'<title>Prueba</title>\n<meta name="claude:viewport-fit-sides" content="cover">\n{SEARCH}\n{fonts}\n<link rel="stylesheet" href="v2.css">\n{body.strip()}\n')
shutil.copy(V/'v2.css', O/'v2.css')
js = (V/'v2.js').read_text(); assert "const SITE = '../';" in js
(O/'v2.js').write_text(js.replace("const SITE = '../';", f"const SITE = '{LIVE}';"))
shutil.rmtree(O/'img', ignore_errors=True); shutil.copytree(V/'img', O/'img')
