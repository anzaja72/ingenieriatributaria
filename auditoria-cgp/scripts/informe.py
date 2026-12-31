#!/usr/bin/env python3
"""Genera informe/index.html (autónomo) a partir de los datos de la corrida."""
import json, re, html, pathlib, hashlib
from collections import Counter
ROOT = pathlib.Path(__file__).resolve().parent.parent; W = ROOT/'data/work'; e = html.escape
J = lambda p: json.loads((ROOT/p).read_text()); JL = lambda p: [json.loads(l) for l in open(ROOT/p)]
P, T = J('data/hallazgos.json')['problemas'], J('data/tramites.json')['problemas']; TJ = J('data/tramites.json')['revisadas']; ENT = J('scripts/alcance.json')['entrantes']
R, V, M, CASOS = JL('data/work/resueltas.jsonl'), J('data/work/veredictos.json'), JL('data/manifiesto.jsonl'), J('data/work/casos.json')
BL, BM, VE, C = JL('data/bloqueos.jsonl'), J('data/bloqueos_manual.json'), J('data/work/verificacion.json'), J('scripts/alcance.json')['centrales']
CAT, CTRL = J('data/work/catalogo.json'), J('data/work/controles.json')

RT = R; NP = sum(1 for v in R if v['uso'] != 'operativa')
n = lambda x: f'{x:,}'.replace(',', '.')
FIJO = {'ley_1564_2012': 'Código General del Proceso', 'codigo_civil': 'Código Civil', 'codigo_comercio': 'Código de Comercio', 'decreto_1400_1970': 'Código de Procedimiento Civil (derogado)', 'ley_1437_2011': 'CPACA (Ley 1437 de 2011)', 'ley_2452_2025': 'Código Procesal del Trabajo (Ley 2452 de 2025)', 'constitucion_politica_1991': 'Constitución Política', 'decreto_0001_1984': 'Código Contencioso Administrativo (derogado)', 'ley_1098_2006': 'Código de la Infancia y la Adolescencia (Ley 1098 de 2006)', 'ley_0270_1996': 'Ley 270 de 1996 (administración de justicia)', 'codigo_procesal_trabajo': 'Código Procesal del Trabajo anterior'}
def nom(s):
    if s in FIJO: return FIJO[s]
    m = re.match(r'(?:senado:|ev:)?(ley|decreto|decreto_ley|oficio|resolucion_dian|concepto)_0*(\d+)_(\d{4})$', s)
    return f"{dict(ley='Ley', decreto='Decreto', decreto_ley='Decreto Ley', oficio='Oficio DIAN', resolucion_dian='Resolución DIAN', concepto='Concepto DIAN')[m[1]]} {m[2]} de {m[3]}" if m else s.replace('_', ' ').capitalize()
def fuente(s):
    f = W/'normas'/(s+'.json')
    return json.loads(f.read_text())['url'] if f.exists() else next((m['url'] for m in M if m['slug'].split(':')[-1] == s), None)
URL = {s: fuente(s) for s in {x['norma'] for p in P+T for x in p['evidencia']}}
def fuentes(p):
    L = []; vistos = set()
    for x in p['evidencia']:
        k = (x['norma'], x['articulo'], x['cita'][:40])
        if k in vistos: continue
        vistos.add(k); a = '' if x['articulo'].startswith('_') else ', art. '+x['articulo']

        nombre, url = x.get('mostrar') or (nom(x['norma'])+a, URL[x['norma']] or '#'); rot = f" ({x['rotulo']})" if x.get('rotulo') else ''
        L.append(f"<li><a href=\"{e(url)}\">{e(nombre)}</a>{e(rot)}: «{e(x['cita'])}»</li>")
    for t, u in p.get('enlaces', []): L.append(f'<li><a href="{e(u)}">{e(t)}</a></li>')
    for q in ([p] if 'url' in p else [])+p.get('otras_paginas', []): L.append(f'<li><a href="{e(q["url"])}">Página oficial</a>: «{e(q["que_dice"])}»</li>')
    for t, u, c in p.get('otras_fuentes', []): L.append(f'<li><a href="{e(u)}">{e(t)}</a>: «{e(c)}»</li>')
    return '<ul class="src">'+''.join(L)+'</ul>'
def tarjeta(p, ab=False):
    ruta = f"<p class=\"ruta\"><span>{e(p['origen'])}</span> <b aria-hidden=\"true\">→</b><span class=\"vh\"> remite a </span> <span>{e(p['destino'])}</span></p>" if 'origen' in p else f'<p class="ruta">{e(p["entidad"])}</p>' if 'entidad' in p else ''
    vig = f"<h4>Vigencia y transición</h4><p>{e(p['vigencia_y_transicion'])}</p>" if p.get('vigencia_y_transicion') else ''

    conf = '' if p.get('confianza', 'alta') == 'alta' else f"<p class=\"nota\">Confianza media: {e(p.get('duda', 'hay margen de interpretación'))}.</p>"
    return f"""<details class="h" id="{e(p['clave'])}" data-i="{p['impacto']}"{' open' if ab else ''}><summary><span class="t">{e(p['titulo'])}</span><span class="i {p['impacto']}">{p['impacto']}</span></summary>
<div class="cu">{ruta}<div class="af"><h4>Cómo te afecta</h4><p>{e(p['como_te_afecta'])}</p></div><div class="dos"><div><h4>Qué pasa</h4><p>{e(p['que_pasa'])}</p>{vig}</div><div><h4>Corrección posible</h4><p>{e(p['correccion'])}</p>{conf}<h4>Fuentes</h4>{fuentes(p)}</div></div></div></details>"""
ENTN = ', '.join(e(nom(s)) for s in ENT)
K = Counter(r['cls'] for r in R); mala = [k for k in K if k not in ('vigente', 'parcial')]; llegan = K['vigente']+K['parcial']; I = Counter(p['impacto'] for p in P)
assert sum(K.values()) == len(R) and len(RT) == VE['fragmentos'] and not VE['sha_mal'] and not VE['parrafos_sin_hallar'] and all(c['acepta'] == c['caso'].startswith('original') for c in CTRL)
NB = dict(derogado='Artículo derogado', sustituido='Artículo con texto sustituido', decaido='Perdió su base legal', pendiente='Sin texto oficial recuperado', inexequible='Inexequible', inexistente='No existe', nulo='Anulado')
bar = ''.join(f'<div class="b"><span>{NB[k]}</span><i style="width:{max(K[k]/K["derogado"]*100, .6):.1f}%"></i><b>{n(K[k])}</b></div>' for k in sorted(mala, key=lambda k: -K[k]))
clave = {i: p['clave'] for p in P for i in p['ids']}
def corta(r): return f"{nom(r['o']).split(' (')[0]}, art. {r['oa']}"
SUBN = dict(par='parágrafo', num='numeral', inc='inciso', lit='literal')
falt = ''.join(f"<tr><td>{e(corta(r))}</td><td>{e(nom(r['dest']).split(' (')[0])}, art. {e(r['art'])}, {', '.join((SUBN[u.split(':')[0]]+' '+u.split(':')[1]).replace(' ?', '') for u in r['subfalta'])}</td><td>"+(f'<a href="#{clave[r["id"]]}">Ver el hallazgo</a>' if r['id'] in clave else 'Orden de derogar ya cumplida: el texto de destino cambió por esa u otra ley.')+'</td></tr>' for r in R if r.get('subfalta')); NF = sum(1 for r in R if r.get('subfalta'))
pend = {}
for r in R:
    if r['cls'] == 'pendiente': pend.setdefault(r['dest'], []).append(r)
NOTAP = {}
penh = ''.join(f"<tr><td>{e(nom(k))}</td><td>{e(', '.join(sorted({r['art'] for r in v}, key=lambda x: (len(x), x))))}</td><td>{len(v)}</td><td>{e(NOTAP.get(k, 'No se halló en los sitios oficiales consultados.'))}</td></tr>" for k, v in sorted(pend.items(), key=lambda x: -len(x[1])))
RO = Counter(r['o'] for r in R); alc = ''.join(f"<tr><td><a href=\"{e(fuente(s) or '#')}\">{e(nom(s))}</a></td><td>{n(sum(1 for a in CAT[s]['arts'] if not a.startswith('#')))}</td><td>{n(RO[s])}</td></tr>" for s in C)
sitio = Counter(b['url'].split('/')[2] for b in BL); blo = ''.join(f'<li><b>{e(s)}</b>: {c} pedidos fallidos</li>' for s, c in sitio.most_common()); blm = ''.join(f"<li><b>{e(b['sitio'])}</b>: {e(b['motivo'])}</li>" for b in BM)
ARCH = [('run.sh', 'Repite la corrida completa'), ('scripts/', 'Programas de descarga, extracción, prueba y verificación'), ('data/raw/', f'{n(len(M))} respuestas oficiales guardadas'), ('data/manifiesto.jsonl', 'URL, fecha, versión y SHA-256 de cada respuesta'), ('data/bloqueos.jsonl', 'Cada descarga fallida'), ('data/work/resueltas.jsonl', 'Cada remisión con fragmento, posición, candidatos y destino'), ('data/hallazgos.json', 'Hallazgos en las normas'), ('data/tramites.json', 'Hallazgos en páginas oficiales'), ('lean/Auditoria/', 'Instantánea y prueba en Lean 4'), ('data/work/agentes/', 'Lo que entregó cada revisor, antes de integrar'), ('data/work/verificacion.json', 'Resultado del verificador independiente')]
def sha(f): p = ROOT/f; return hashlib.sha256(p.read_bytes()).hexdigest()[:16] if p.is_file() else '—'
arc = ''.join(f'<tr><td><code>{e(a)}</code></td><td>{e(b)}</td><td><code>{sha(a)}</code></td></tr>' for a, b in ARCH)
citas = sum(len(p['evidencia']) for p in P+T); CMD = 'LEAN=/ruta/a/lean bash run.sh'; TI = {p['clave']: p for p in P}
PRI = [('suspension-prescripcion-prorroga-conciliacion','Podés perder el derecho a demandar, y toca a cualquiera que prorrogue una conciliación civil o de familia.','Contá solo tres meses de suspensión. Demandá antes, aunque la conciliación siga prorrogada.'),
 ('conciliacion-cautelares-590-contencioso','La demanda se rechaza de plano y la caducidad sigue corriendo.','Contra una entidad pública, conciliá antes, salvo que la cautelar sea patrimonial u otra excepción te cubra.'),
 ('herencia-aceptar-20-o-40-dias','Podés quedar sin tu parte de una herencia. Va tercero porque la regla vigente es clara.','Respondé dentro de los 20 días de la notificación o pedí la prórroga dentro de ese plazo.'),
 ('convalidacion-termino-574-inexistente','Te bloquea un nuevo intento y nadie sabe por cuánto tiempo.','Revisá el acuerdo antes de presentarlo. Si te lo niegan, evaluá la negociación de deudas o la liquidación.'),
 ('convalidacion-numerales-545-corridos','Afecta la prescripción de créditos, pero solo en convalidaciones.','Si sos acreedor, no des por interrumpida la prescripción con la sola aceptación.'),
 ('cpaca209-frutos-60-a-30-dias','Se pierde el reclamo si pasa el plazo, en casos poco frecuentes.','Presentá el incidente dentro de los 30 días de la entrega, con juramento estimatorio.')]
assert [k for k, _, _ in PRI] == [p['clave'] for p in P if p['impacto'] == 'alto']
pri = ''.join(f'<tr><td><b>{i}</b></td><td><a href="#{k}">{e(TI[k]["titulo"])}</a></td><td>{e(a)}</td><td>{e(b)}</td></tr>' for i, (k, a, b) in enumerate(PRI, 1))
H = f"""<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><title>Citas rotas del Código General del Proceso</title>
<meta name="claude:search" content="Informe de auditoría de las citas internas del Código General del Proceso de Colombia y sus leyes complementarias, con corte al 27 de diciembre de 2026. Trae prioridades, hallazgos filtrables por impacto, cómo te afecta, fuentes y corrección. Incluye método con Lean 4, límites y archivos.">
<meta name="viewport" content="width=device-width,initial-scale=1"><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&family=Space+Grotesk:wght@500&display=swap" rel="stylesheet"><style>
:root{{color-scheme:light dark;--bg:light-dark(#dff1f7,#06222e);--ink:light-dark(#06222e,#dff1f7);--p:light-dark(#fff,#0b3040);--l:light-dark(#a9cedb,#24505f);--x:light-dark(#c4005a,#ff7fb0);--f:#ff2e7e}}
:root[data-theme=light]{{color-scheme:light}}:root[data-theme=dark]{{color-scheme:dark}}
*{{box-sizing:border-box;min-width:0}}html{{scroll-padding-top:20px}}body{{margin:0;background:var(--bg);color:var(--ink);font:16px/1.55 Inter,system-ui,sans-serif;overflow-x:clip}}
.band{{padding:clamp(28px,4vw,60px) max(5vw,16px)}}.in{{max-width:1240px;margin:auto}}.w{{background:var(--p)}}
h1,h2,.t,.big{{font-family:"Space Grotesk",system-ui,sans-serif;font-weight:500;line-height:1.08;text-wrap:balance}}h1{{font-size:clamp(32px,4.4vw,52px);margin:0 0 16px}}h2{{font-size:clamp(26px,3vw,36px);margin:0 0 12px}}h3{{font-size:19px;margin:28px 0 8px}}h4{{font-size:14px;margin:0 0 4px}}
p{{margin:0 0 12px;max-width:70ch}}a{{color:var(--x)}}.hero{{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:clamp(24px,4vw,56px);align-items:center}}
.b{{display:grid;grid-template-columns:150px minmax(0,1fr) 44px;gap:10px;align-items:center;margin:7px 0;font-size:14px}}.b i{{height:26px;background:var(--f)}}.b b{{text-align:right}}.cap{{font-size:14px}}
.fig{{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:20px;margin-top:32px;border-top:2px solid var(--ink);padding-top:18px}}.big{{font-size:clamp(26px,3.4vw,42px);display:block}}.fig span:last-child{{font-size:14px}}
nav{{display:flex;gap:20px;overflow-x:auto;padding:12px max(5vw,16px);border-block:1px solid var(--l)}}nav a{{flex:none;padding:8px 0;color:var(--ink)}}
.fil{{display:flex;flex-wrap:wrap;gap:8px;margin:16px 0}}button,input{{font:inherit;min-height:44px;padding:0 16px;border:1px solid var(--ink);background:var(--p);color:var(--ink);border-radius:0}}button{{cursor:pointer}}button[aria-pressed=true]{{background:var(--ink);color:var(--bg)}}input{{flex:1 1 220px}}:focus-visible{{outline:3px solid var(--f);outline-offset:2px}}
.h{{background:var(--p);margin-bottom:8px}}.w .h{{background:var(--bg)}}summary{{display:flex;gap:16px;justify-content:space-between;align-items:center;padding:14px 18px;cursor:pointer;list-style:none}}summary::-webkit-details-marker{{display:none}}.t{{font-size:18px;line-height:1.25}}
.i{{flex:none;font-size:13px;padding:3px 10px;border:1px solid currentColor}}.i.alto{{background:var(--f);color:#06222e;border-color:var(--f)}}.cu{{padding:4px 18px 18px}}.ruta{{font-size:14px;max-width:none}}.af{{background:light-dark(#ffe3ee,#4a1230);padding:14px 16px;margin-bottom:16px}}.af p{{margin:0}}
.dos{{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:24px;font-size:15px}}.src{{margin:0;padding-left:18px;font-size:14px}}.src li{{margin-bottom:6px;overflow-wrap:anywhere}}.nota{{font-size:14px}}.vh{{position:absolute;clip-path:inset(50%);width:1px;height:1px;overflow:hidden}}
ol,ul{{max-width:75ch}}li{{margin-bottom:8px}}.scroll,pre{{overflow-x:auto}}table.pri{{min-width:760px}}table{{border-collapse:collapse;width:100%;font-size:14px}}th,td{{text-align:left;vertical-align:top;padding:8px 14px 8px 0;border-bottom:1px solid var(--l)}}pre{{background:#06222e;color:#dff1f7;padding:16px;margin:8px 0}}code{{overflow-wrap:anywhere;font-size:14px}}
@media(max-width:800px){{.hero,.dos{{grid-template-columns:minmax(0,1fr)}}.fig{{grid-template-columns:repeat(2,minmax(0,1fr))}}.b{{grid-template-columns:118px minmax(0,1fr) 38px}}}}
p,li{{overflow-wrap:anywhere}}@media(max-width:380px){{summary{{flex-wrap:wrap}}.t{{overflow-wrap:anywhere}}}}@media print{{nav,.fil,#copiar{{display:none}}.h{{break-inside:auto}}summary{{break-after:avoid}}}}
</style></head><body>
<header class="band"><div class="in"><div class="hero"><div><h1>{len(P)} problemas en las citas del Código General del Proceso y sus leyes hermanas</h1>
<p>Revisamos {n(len(R))} remisiones con corte al 27 de diciembre de 2026: las que hacen el Código y nueve leyes que lo reforman o lo completan, y las que otros códigos le hacen a él o al viejo Código de Procedimiento Civil. El {llegan/len(R)*100:.0f} % llega a un artículo vigente, en todo o en parte. Muchas de las demás son órdenes de derogar ya cumplidas y no causan daño.</p>
<p><b>{I['alto']} problemas son de impacto alto.</b> En ellos, seguir el texto puede hacerte perder un plazo, una demanda o una herencia. <a href="#prioridad">Ver por dónde empezar</a>.</p></div>
<div role="img" aria-label="Remisiones que no llegan a un artículo vigente, por estado del destino">{bar}<p class="cap">Las {n(sum(K[k] for k in mala))} remisiones cuyo destino no figura vigente. Una marca no equivale a un problema jurídico.</p></div></div>
<div class="fig"><div><span class="big">{I['alto']} / {I['medio']} / {I['bajo']}</span><span>problemas de impacto alto, medio y bajo</span></div><div><span class="big">{len(T)}</span><span>defectos aparte, en trámites y páginas oficiales</span></div><div><span class="big">{n(len(M))}</span><span>respuestas oficiales guardadas con su huella</span></div><div><span class="big">{K['pendiente']}</span><span>remisiones sin texto oficial recuperado</span></div></div></div></header>
<nav aria-label="Secciones"><a href="#prioridad">Prioridades</a><a href="#hallazgos">Hallazgos</a><a href="#paginas">Trámites y páginas</a><a href="#metodo">Método</a><a href="#limites">Límites</a><a href="#pendientes">Pendientes</a><a href="#alcance">Alcance</a><a href="#archivos">Archivos y comando</a></nav>
<main><section class="band w" id="prioridad"><div class="in"><h2>Los {I["alto"]} de impacto alto, del más grave al menos grave</h2><p>El orden es criterio nuestro. Pesa cuánto podés perder, a cuánta gente alcanza y si hay una salida clara.</p><div class="scroll"><table class="pri"><thead><tr><th>N.º</th><th>Problema</th><th>Por qué va ahí</th><th>Qué hacer ya</th></tr></thead><tbody>{pri}</tbody></table></div></div></section>
<section class="band" id="hallazgos"><div class="in"><h2>Qué está roto en las normas</h2><p>Es una revisión de textos, no asesoría jurídica. Antes de decidir sobre tu caso, consultá a un profesional.</p>
<div class="fil"><button data-f="" aria-pressed="true">Todos ({len(P)})</button><button data-f="alto" aria-pressed="false">Alto ({I['alto']})</button><button data-f="medio" aria-pressed="false">Medio ({I['medio']})</button><button data-f="bajo" aria-pressed="false">Bajo ({I['bajo']})</button><input id="buscar" type="search" placeholder="Buscar: herencia, conciliación, 545…" aria-label="Buscar en los hallazgos"></div><p id="cuantos" aria-live="polite" class="cap"></p>
<div id="lista">{''.join(tarjeta(p) for p in P)}</div></div></section>

<section class="band w" id="paginas"><div class="in"><h2>Defectos en trámites y páginas oficiales</h2><p>No son errores de la ley. Son guías, fichas o preguntas frecuentes que explican mal la regla o citan una ley derogada. Se cuentan aparte.</p>{''.join(tarjeta(p) for p in T)}</div></section>
<section class="band" id="metodo"><div class="in"><h2>Cómo se comprobó</h2><ol>
<li><b>Fuentes.</b> Solo sitios terminados en .gov.co. El Código se leyó en la compilación de la DIAN y se comparó párrafo por párrafo con la de la Secretaría del Senado: no hubo diferencias. Las demás normas salen de esos dos sitios, de Función Pública y de Colpensiones.</li>
<li><b>Extracción.</b> Un programa en Python guardó cada frase, su posición, la norma y el artículo de destino. {n(sum(1 for r in R if r['ambigua']))} remisiones ambiguas conservan todos sus candidatos.</li>
<li><b>Prueba en Lean 4.37.1.</b> Lean comprobó que cada fragmento aparece en la posición indicada de su párrafo. También comprobó que cada destino está en el catálogo con el estado declarado, o que falta en él. No se usó <code>sorry</code> ni <code>native_decide</code>.</li>
<li><b>Controles.</b> Se alteraron datos de {len(CTRL)-1} maneras y Lean las rechazó todas. Un segundo programa, independiente del extractor, encontró los {n(VE['parrafos'])} párrafos de origen en los archivos descargados y confirmó todas las huellas.</li>
<li><b>Revisión.</b> Cinco revisores de inteligencia artificial leyeron en contexto las {NP} remisiones que no son simples órdenes de derogar o modificar. Un sexto revisó {TJ} guías y fichas oficiales. Después se unieron los repetidos y se cotejaron con la ley los casos de mayor impacto. Para cinco temas se buscó además jurisprudencia de la Corte Suprema o del Consejo de Estado.</li>
<li><b>Citas de este informe.</b> Las {citas} citas usadas como evidencia se compararon con el texto guardado y todas coincidieron.</li></ol>
<h3>Las {NF} citas a un numeral, inciso o parágrafo que no está</h3><p>Todos los artículos citados cuyo texto conseguimos existen o existieron. En estos casos falta la parte citada.</p><div class="scroll"><table><thead><tr><th>Origen</th><th>Destino citado</th><th>Resultado</th></tr></thead><tbody>{falt}</tbody></table></div></div></section>
<section class="band w" id="limites"><div class="in"><h2>Qué no garantiza esta auditoría</h2><ul>
<li>La lectura de los casos y los hallazgos los hizo una inteligencia artificial (Claude). Ningún abogado los revisó.</li>
<li>Lean prueba la coherencia de la instantánea. No prueba que la compilación oficial sea fiel al Diario Oficial ni que una interpretación jurídica sea correcta.</li>
<li>De los demás códigos solo se revisaron las citas que hacen al Código General del Proceso o al Código de Procedimiento Civil, no todas sus citas.</li>
<li>Quedaron fuera las menciones sin número propio, como «el artículo anterior». Los revisores leyeron algunas al pasar.</li>
<li>La búsqueda de jurisprudencia fue puntual. Que no hallemos una decisión no prueba que no exista.</li>
<li>Se revisó una selección de guías y fichas. No se revisaron las guías propias de la Rama Judicial, las de notariado ni las de comisarías.</li>
<li>El texto de las fichas de trámites, la Gaceta del Congreso y los resúmenes del Consejo de Estado se leyeron en la copia de datos de Croma. Los enlaces llevan al sitio oficial; conviene abrir cada ficha antes de citarla.</li>
<li>Los sitios se consultaron el 27 de diciembre de 2026.</li></ul>
<h3>Bloqueos y descargas fallidas</h3><p>Hubo {len(BL)} pedidos fallidos, casi todos por páginas inexistentes en ese sitio. Se probó otra vía oficial y no se eludió ningún control.</p><ul>{blm}</ul><details><summary>Pedidos fallidos por sitio</summary><ul>{blo}</ul></details></div></section>
<section class="band" id="pendientes"><div class="in"><h2>{K['pendiente']} remisiones siguen sin verificar</h2><p>No afirmamos que estos artículos falten. No conseguimos una versión oficial legible. La última ronda ya no aportó destinos nuevos.</p><div class="scroll"><table><thead><tr><th>Norma</th><th>Artículos</th><th>Remisiones</th><th>Situación</th></tr></thead><tbody>{penh}</tbody></table></div></div></section>
<section class="band w" id="alcance"><div class="in"><h2>Las {len(C)} normas centrales</h2><p>De estas normas se leyeron todas las remisiones. De otras {len(ENT)} ({ENTN}) se tomaron solo las citas al Código General del Proceso o al Código de Procedimiento Civil. Las normas citadas se descargaron para comprobar el destino, sin seguir sus propias citas.</p><div class="scroll"><table><thead><tr><th>Norma</th><th>Artículos</th><th>Remisiones</th></tr></thead><tbody>{alc}</tbody></table></div></div></section>
<section class="band" id="archivos"><div class="in"><h2>Archivos y comando</h2><p>Desde la carpeta <code>auditoria-cgp</code>, con Python 3 y Lean 4.37.1:</p><pre id="cmd">{CMD}</pre><button id="copiar">Copiar comando</button>
<p style="margin-top:12px">Repite la corrida sobre los textos guardados en unos segundos. Con <code>--comparar</code> también vuelve a pedir cada URL y avisa cuáles cambiaron. Los veredictos de la revisión están guardados como datos: el comando los reutiliza, no los vuelve a razonar.</p>
<div class="scroll"><table><thead><tr><th>Archivo</th><th>Contenido</th><th>SHA-256 (inicio)</th></tr></thead><tbody>{arc}</tbody></table></div><p class="nota">Los archivos están en el equipo donde se hizo la auditoría; esta página no los incluye.</p></div></section></main>
<script>{{const L=[...document.querySelectorAll('#lista .h')],B=[...document.querySelectorAll('[data-f]')],q=document.getElementById('buscar'),c=document.getElementById('cuantos');let f='';const s=x=>x.normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').toLowerCase().replace(/\\barts?\\.(?=\\s|$)|\\barticulos?\\b/g,'art').replace(/\\s+/g,' '),X=L.map(x=>' '+s(x.innerHTML.replace(/<[^>]+>/g,' ')).replace(/[^\\p{{L}}\\p{{N}}.]+/gu,' '));
const go=()=>{{let k=0;const w=s(q.value).split(/[^\\p{{L}}\\p{{N}}.]+/u).map(t=>t.replace(/^\\.+|\\.+$/g,'')).filter(Boolean);L.forEach((x,i)=>{{const v=(!f||x.dataset.i===f)&&w.every(t=>X[i].includes(' '+t));x.hidden=!v;k+=v}});c.textContent=k?'':'Ningún hallazgo coincide. Probá con otra palabra o elegí «Todos».'}};
B.forEach(b=>b.onclick=()=>{{f=b.dataset.f;B.forEach(o=>o.setAttribute('aria-pressed',o===b));go()}});q.oninput=go;
const ab=()=>{{const d=document.getElementById(location.hash.slice(1));if(d&&d.matches('details')){{if(d.hidden){{q.value='';B.find(b=>!b.dataset.f).click()}}d.open=true;d.scrollIntoView()}}}};addEventListener('hashchange',ab);ab();
document.getElementById('copiar').onclick=async ev=>{{const b=ev.target,m=document.getElementById('cmd');let ok=true;try{{await navigator.clipboard.writeText(m.textContent)}}catch{{getSelection().selectAllChildren(m);ok=document.execCommand('copy')}}b.textContent=ok?'Copiado':'Seleccioná el comando y copialo';setTimeout(()=>b.textContent='Copiar comando',2500)}};
let cerrados=[];addEventListener('beforeprint',()=>{{cerrados=[...document.querySelectorAll('details:not([open])')];cerrados.forEach(d=>d.open=true)}});addEventListener('afterprint',()=>cerrados.forEach(d=>d.open=false))}}</script></body></html>"""
(ROOT/'informe').mkdir(exist_ok=True); (ROOT/'informe/index.html').write_text(H); print('informe', len(H), 'bytes;', len(P), 'problemas;', len(T), 'de páginas; sin URL:', [k for k, v in URL.items() if not v])
