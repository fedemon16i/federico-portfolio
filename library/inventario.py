#!/usr/bin/env python3
"""Inventario de estilos y componentes por proyecto. Solo lee; escribe INVENTARIO.md e inventario.json.
Uso (desde la raiz del repo): python3 library/inventario.py"""
import re, json, collections as C, pathlib
R = pathlib.Path(__file__).resolve().parent.parent
G = {
 'EY': ['projects/ey-pi-player.html','projects/ey-fabric.html','projects/ey-agent-analytics.html','projects/ey-fabric-design-system.html','next/projects/ey-fabric-configure.html','next/projects/ey-fabric-publisher.html'],
 'Chek': ['projects/chek-player.html','projects/chek-viz-player.html','projects/chek.html'],
 'Blockchain': ['projects/blockchain-player.html','projects/blockchain.html'],
 'DollarCity': ['projects/dollarcity-player.html','projects/dollarcity.html'],
 'Customs': ['projects/customs.html','projects/aduanas.html'],
 'Forecast': ['projects/forecast.html'],
 'Skills': ['projects/skills-player.html','projects/beats-showcase.html'],
}
STATE = re.compile(r':(hover|focus-visible|focus|active|disabled|checked)\b|\.((?:is-|has-)[\w-]+|active|on|open|show|sel|selected|done|hidden|loading|error|empty)\b')
def rules(css):
    css = re.sub(r'/\*.*?\*/', '', css, flags=re.S)
    return re.findall(r'([^{}@;]+)\{([^{}]*)\}', css)
out = {}; md = ['# Inventario de la librería', '', 'Generado por `library/inventario.py`. No editar a mano.', '']
for g, files in G.items():
    col, ease, fonts, keys, comp, vars_, per = C.Counter(), C.Counter(), C.Counter(), set(), {}, {}, {}
    for f in files:
        t = (R/f).read_text(errors='ignore')
        css = '\n'.join(re.findall(r'(?s)<style[^>]*>(.*?)</style>', t))
        html = re.sub(r'(?s)<(style|script)[^>]*>.*?</\1>', '', t)
        col.update(x.lower() for x in re.findall(r'#(?:[0-9a-fA-F]{6}|[0-9a-fA-F]{3})\b', css))
        ease.update(re.sub(r'\s', '', x) for x in re.findall(r'cubic-bezier\([^)]*\)', css))
        fonts.update(x.strip().split(',')[0].strip('\'" ') for x in re.findall(r'font-family:([^;}]+)', css))
        keys.update(re.findall(r'@keyframes\s+([\w-]+)', css))
        for k, v in re.findall(r'(--[\w-]+)\s*:\s*([^;}]+)', css): vars_.setdefault(k, set()).add(v.strip())
        used = C.Counter(c for m in re.findall(r'class="([^"]+)"', t) for c in m.split())
        for sel, _ in rules(css):
            for s in sel.split(','):
                m = re.search(r'\.([a-zA-Z][\w]*)', s)
                if not m: continue
                c = comp.setdefault(m[1], {'reglas': 0, 'usos': 0, 'estados': set(), 'archivos': set()})
                c['reglas'] += 1; c['archivos'].add(pathlib.Path(f).stem)
                c['estados'].update(a or b for a, b in STATE.findall(s))
        for k, n in used.items():
            b = re.match(r'[a-zA-Z]\w*', k)
            if b and b[0] in comp: comp[b[0]]['usos'] += n
    top = sorted(comp.items(), key=lambda x: -x[1]['reglas'])
    conflict = {k: sorted(v) for k, v in vars_.items() if len(v) > 1}
    out[g] = {'archivos': files, 'colores': col.most_common(), 'curvas': ease.most_common(), 'fuentes': fonts.most_common(), 'keyframes': sorted(keys),
              'variables': {k: sorted(v) for k, v in vars_.items()}, 'componentes': {k: {**v, 'estados': sorted(v['estados']), 'archivos': sorted(v['archivos'])} for k, v in top}}
    con = sum(1 for _, v in top if v['reglas'] >= 4)
    md += [f'## {g}', '', f'{len(files)} archivos · {len(col)} colores · {len(vars_)} variables ({len(conflict)} con más de un valor) · {len(keys)} animaciones · {len(ease)} curvas · {len(comp)} familias de clases ({con} con 4 reglas o más)', '',
           '**Colores más usados:** ' + ', '.join(f'`{c}` ×{n}' for c, n in col.most_common(10)), '',
           '**Fuentes:** ' + ', '.join(f'{c} ×{n}' for c, n in fonts.most_common(5)), '',
           '**Curvas:** ' + ', '.join(f'`{c}` ×{n}' for c, n in ease.most_common(4)), '',
           '| Familia | Reglas | Usos | Estados que existen | Dónde |', '|---|---|---|---|---|']
    md += [f"| `.{k}` | {v['reglas']} | {v['usos']} | {', '.join(sorted(v['estados'])) or 'ninguno'} | {', '.join(sorted(v['archivos']))} |" for k, v in top[:25]] + ['']
(R/'library/inventario.json').write_text(json.dumps(out, ensure_ascii=False, indent=1))
(R/'library/INVENTARIO.md').write_text('\n'.join(md))
for g in out:
    i = md.index(f'## {g}'); print(g, '|', md[i+2])
