#!/usr/bin/env python3
"""Genera informe/index.html (autónomo) a partir de los datos de la corrida."""
import json, re, html, pathlib, hashlib
from collections import Counter
ROOT = pathlib.Path(__file__).resolve().parent.parent; W = ROOT/'data/work'; e = html.escape
J = lambda p: json.loads((ROOT/p).read_text()); JL = lambda p: [json.loads(l) for l in open(ROOT/p)]
P, T = J('data/hallazgos.json')['problemas'], J('data/tramites.json')['problemas']
R, V, M, CASOS = JL('data/work/resueltas.jsonl'), J('data/work/veredictos.json'), JL('data/manifiesto.jsonl'), J('data/work/casos.json')
BL, BM, VE, C = JL('data/bloqueos.jsonl'), J('data/bloqueos_manual.json'), J('data/work/verificacion.json'), J('scripts/alcance.json')['centrales']
CAT, CTRL = J('data/work/catalogo.json'), J('data/work/controles.json')
DR = J('data/work/ley2646/diferencias_reales.json'); CONC = [json.loads(l) for l in open(ROOT/'data/manifiesto.jsonl') if 'camara_texto_conciliado_rescate' in l][-1]['url']
RT = R; R = [r for r in RT if not r.get('posterior')]; RL = [r for r in RT if r.get('posterior')]; LY = J('data/ley_2646.json'); PL = [p for p in LY['problemas'] if 'titulo' in p]; CB = {p['clave']: p for p in LY['problemas'] if 'cambio' in p}
n = lambda x: f'{x:,}'.replace(',', '.')
FIJO = {'estatuto_tributario': 'Estatuto Tributario', 'decreto_1625_2016': 'Decreto 1625 de 2016 (reglamento tributario)', 'resolucion_dian_0227_2025': 'Resolución DIAN 227 de 2025', 'protocolo_kyoto': 'Protocolo de Kyoto',
 'decision_can_0024_1970': 'Decisión 24 de 1970 (Comunidad Andina)', 'decision_can_0578_2004': 'Decisión 578 de 2004 (Comunidad Andina)', 'resolucion_minrelaciones_3269_2016': 'Resolución 3269 de 2016 (Cancillería)',
 'resolucion_minambiente_0019_2011': 'Resolución 19 de 2011 (MinAmbiente)', 'resolucion_cne_0001_2015': 'Resolución 1 de 2015 (Consejo de Estupefacientes)', 'decreto_2555_2010': 'Decreto 2555 de 2010'}
def nom(s):
    if s in FIJO: return FIJO[s]
    m = re.match(r'(?:senado:|ev:)?(ley|decreto|decreto_ley|oficio|resolucion_dian|concepto)_0*(\d+)_(\d{4})$', s)
    return f"{dict(ley='Ley', decreto='Decreto', decreto_ley='Decreto Ley', oficio='Oficio DIAN', resolucion_dian='Resolución DIAN', concepto='Concepto DIAN')[m[1]]} {m[2]} de {m[3]}" if m else s.replace('_', ' ').capitalize()
def fuente(s):
    f = W/'normas'/(s+'.json')
    return json.loads(f.read_text())['url'] if f.exists() else next((m['url'] for m in M if m['slug'].split(':')[-1] == s), None)
URL = {s: fuente(s) for s in {x['norma'] for p in P+T+LY['problemas'] for x in p['evidencia']}}
def fuentes(p):
    L = []; vistos = set()
    for x in p['evidencia']:
        k = (x['norma'], x['articulo'], x['cita'][:40])
        if k in vistos: continue
        vistos.add(k); a = '' if x['articulo'].startswith('_') else ', art. '+x['articulo']
        if x['norma'] == 'ley_2646_2026': L.append(f"<li>Ley 2646 de 2026{e(a)} (PDF, pág. {x['pagina']}): «{e(x['cita'])}»</li>"); continue
        nombre, url = x.get('mostrar') or (nom(x['norma'])+a, URL[x['norma']] or '#'); rot = f" ({x['rotulo']})" if x.get('rotulo') else ''
        L.append(f"<li><a href=\"{e(url)}\">{e(nombre)}</a>{e(rot)}: «{e(x['cita'])}»</li>")
    for t in p.get('fichas', []): L.append(f'<li><a href="https://www.gov.co/ficha-tramites-y-servicios/{t}">Ficha oficial {t}</a></li>')
    for t, u, c in p.get('otras_fuentes', []): L.append(f'<li><a href="{e(u)}">{e(t)}</a>: «{e(c)}»</li>')
    return '<ul class="src">'+''.join(L)+'</ul>'
def tarjeta(p, ab=False):
    ruta = f"<p class=\"ruta\"><span>{e(p['origen'])}</span> <b aria-hidden=\"true\">→</b><span class=\"vh\"> remite a </span> <span>{e(p['destino'])}</span></p>" if 'origen' in p else ''
    vig = f"<h4>Vigencia y transición</h4><p>{e(p['vigencia_y_transicion'])}</p>" if p.get('vigencia_y_transicion') else ''
    if p['clave'] in CB: vig += f"<h4>Con la Ley 2646 de 2026</h4><p><b>{e(CB[p['clave']]['cambio'])}.</b> {e(CB[p['clave']]['nota'])}</p>"
    conf = '' if p.get('confianza', 'alta') == 'alta' else f"<p class=\"nota\">Confianza media: {e(p.get('duda', 'hay margen de interpretación'))}.</p>"
    return f"""<details class="h" id="{e(p['clave'])}" data-i="{p['impacto']}"{' open' if ab else ''}><summary><span class="t">{e(p['titulo'])}</span><span class="i {p['impacto']}">{p['impacto']}</span></summary>
<div class="cu">{ruta}<div class="af"><h4>Cómo te afecta</h4><p>{e(p['como_te_afecta'])}</p></div><div class="dos"><div><h4>Qué pasa</h4><p>{e(p['que_pasa'])}</p>{vig}</div><div><h4>Corrección posible</h4><p>{e(p['correccion'])}</p>{conf}<h4>Fuentes</h4>{fuentes(p)}</div></div></div></details>"""
K = Counter(r['cls'] for r in R); mala = [k for k in K if k not in ('vigente', 'parcial')]; llegan = K['vigente']+K['parcial']; I = Counter(p['impacto'] for p in P); VV = Counter(v[0] for v in V.values())
assert sum(K.values()) == len(R) and len(RT) == VE['fragmentos'] and not VE['sha_mal'] and not VE['parrafos_sin_hallar'] and all(c['acepta'] == c['caso'].startswith('original') for c in CTRL)
NB = dict(derogado='Artículo derogado', sustituido='Artículo con texto sustituido', decaido='Perdió su base legal', pendiente='Sin texto oficial recuperado', inexequible='Inexequible', inexistente='No existe', nulo='Anulado')
bar = ''.join(f'<div class="b"><span>{NB[k]}</span><i style="width:{max(K[k]/K["derogado"]*100, .6):.1f}%"></i><b>{n(K[k])}</b></div>' for k in sorted(mala, key=lambda k: -K[k]))
clave = {i: p['clave'] for p in P for i in p['ids']}
OTRA = {2203: 'Beneficio de progresividad ya agotado.', 3394: 'Días sin IVA, ya cumplidos. Debía ser 1.3.1.10.17.', 3397: 'Días sin IVA, ya cumplidos. Debía ser 1.3.1.6.17.', 10313: 'Ley inexequible desde 2020. Debía ser 146-1.'}
def corta(r): return f"{nom(r['o']).split(' (')[0]}, art. {r['oa']}"
inex = ''.join(f"<tr><td>{e(corta(r))}</td><td>{e(nom(r['dest']).split(' (')[0])}, art. {e(r['art'])}</td><td>"+(f'<a href="#{clave[r["id"]]}">Ver el hallazgo</a>' if r['id'] in clave else e(OTRA[r['id']]))+'</td></tr>' for r in R if r['cls'] == 'inexistente')
pend = {}
for r in R:
    if r['cls'] == 'pendiente': pend.setdefault(r['dest'], []).append(r)
NOTAP = {'decreto_2810_1974': 'Otra norma oficial confirma que el artículo existe.', 'decreto_1207_1996': 'Un oficio de la DIAN transcribe el artículo.', 'ley_0169_2003': 'La fuente oficial marca la cita con «sic»: el número de la ley parece errado.', 'decreto_2272_1974': 'La única copia oficial hallada no trae el articulado.'}
penh = ''.join(f"<tr><td>{e(nom(k))}</td><td>{e(', '.join(sorted({r['art'] for r in v}, key=lambda x: (len(x), x))))}</td><td>{len(v)}</td><td>{e(NOTAP.get(k, 'No se halló en los sitios oficiales consultados.'))}</td></tr>" for k, v in sorted(pend.items(), key=lambda x: -len(x[1])))
RO = Counter(r['o'] for r in R); alc = ''.join(f"<tr><td><a href=\"{e(fuente(s) or '#')}\">{e(nom(s))}</a></td><td>{n(sum(1 for a in CAT[s]['arts'] if not a.startswith('#')))}</td><td>{n(RO[s])}</td></tr>" for s in C)
sitio = Counter(b['url'].split('/')[2] for b in BL); blo = ''.join(f'<li><b>{e(s)}</b>: {c} pedidos fallidos</li>' for s, c in sitio.most_common()); blm = ''.join(f"<li><b>{e(b['sitio'])}</b>: {e(b['motivo'])}</li>" for b in BM)
ARCH = [('run.sh', 'Repite la corrida completa'), ('scripts/', 'Programas de descarga, extracción, prueba y verificación'), ('data/raw/', f'{n(len(M))} respuestas oficiales guardadas'), ('data/manifiesto.jsonl', 'URL, fecha, versión y SHA-256 de cada respuesta'), ('data/bloqueos.jsonl', 'Cada descarga fallida'), ('data/work/resueltas.jsonl', 'Cada remisión con fragmento, posición, candidatos y destino'), ('data/hallazgos.json', 'Hallazgos en las normas'), ('data/tramites.json', 'Hallazgos en páginas oficiales'), ('lean/Auditoria/', 'Instantánea y prueba en Lean 4'), ('data/work/verificacion.json', 'Resultado del verificador independiente')]
def sha(f): p = ROOT/f; return hashlib.sha256(p.read_bytes()).hexdigest()[:16] if p.is_file() else '—'
arc = ''.join(f'<tr><td><code>{e(a)}</code></td><td>{e(b)}</td><td><code>{sha(a)}</code></td></tr>' for a, b in ARCH)
KL = Counter(r['cls'] for r in RL); citas = sum(len(p['evidencia']) for p in P+T+LY['problemas'])
TB = ''.join(f"<tr><td><b>{e(t[0])}</b><br>{e(t[1])}</td><td>{e(t[2])}</td><td>{e(t[3])}</td><td>{e(t[4])}</td></tr>" for t in LY['tabla']); PT = {p['clave']: p['titulo'] for p in P}
CH = ''.join(f"<li><b>{e(c['cambio'])}:</b> <a href=\"#{k}\">{e(PT[k])}</a>. {e(c['nota'])}</li>" for k, c in CB.items())
LEY = f"""<section class="band w" id="ley2646"><div class="in"><h2>Qué cambia con la Ley 2646 de 2026</h2><p>La ley tiene fecha del 24 de diciembre de 2026, después del corte. Por eso va aparte y no altera los {len(P)} problemas contados al 1 de diciembre. Tiene 166 artículos y {n(len(RL))} remisiones: {n(KL['vigente']+KL['parcial'])} llegan a un artículo vigente, en todo o en parte, {KL['creado']} a artículos que ella misma crea, {KL['sustituido']} a artículos con texto sustituido y {KL['pendiente']} siguen sin verificar.</p><p>Encontramos {len(PL)} problemas nuevos.</p>{''.join(tarjeta(p, p['impacto'] == 'alto') for p in PL)}<h3>Efecto sobre los problemas anteriores</h3><p>Revisamos los que pasan por artículos que la ley toca. Estos cambian o conviene releerlos:</p><ul>{CH}</ul><h3>Reglas que quedan apuntando a algo derogado</h3><p>{sum(len(t[5]) for t in LY['tabla'])} remisiones pierden su destino por las derogatorias del artículo 166. Son avisos para actualizar el reglamento.</p><div class="scroll"><table><thead><tr><th>Tema y norma derogada</th><th>Desde</th><th>Quién la cita</th><th>Efecto</th></tr></thead><tbody>{TB}</tbody></table></div></div></section>"""; CMD = 'LEAN=/ruta/a/lean bash run.sh'
H = f"""<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><title>Remisiones tributarias rotas</title>
<meta name="claude:search" content="Informe de auditoría de las remisiones internas del sistema tributario nacional de Colombia, con corte al 1 de diciembre de 2026. Se leen y filtran los hallazgos por impacto, con cómo te afecta, fuentes y corrección. Incluye método con Lean 4, límites y archivos. Fondo celeste, tinta oscura y acento rosa.">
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
ol,ul{{max-width:75ch}}li{{margin-bottom:8px}}.scroll,pre{{overflow-x:auto}}table{{border-collapse:collapse;width:100%;font-size:14px}}th,td{{text-align:left;vertical-align:top;padding:8px 14px 8px 0;border-bottom:1px solid var(--l)}}pre{{background:#06222e;color:#dff1f7;padding:16px;margin:8px 0}}code{{overflow-wrap:anywhere;font-size:14px}}
@media(max-width:800px){{.hero,.dos{{grid-template-columns:minmax(0,1fr)}}.fig{{grid-template-columns:repeat(2,minmax(0,1fr))}}.b{{grid-template-columns:118px minmax(0,1fr) 38px}}}}
p,li{{overflow-wrap:anywhere}}@media(max-width:380px){{summary{{flex-wrap:wrap}}.t{{overflow-wrap:anywhere}}}}@media print{{nav,.fil,#copiar{{display:none}}.h{{break-inside:auto}}summary{{break-after:avoid}}}}
</style></head><body>
<header class="band"><div class="in"><div class="hero"><div><h1>{len(P)} defectos dejan citas tributarias de Colombia sin un destino correcto</h1>
<p>Revisamos {n(len(R))} remisiones de {len(C)} normas nacionales, con corte al 1 de diciembre de 2026. El {llegan/len(R)*100:.0f} % llega a un artículo que existe y sigue vigente, en todo o en parte. Entre las demás hay muchas citas históricas que no causan daño. Tras revisarlas quedaron {len(P)} problemas de origen, cada uno contado una sola vez.</p>
<p><b>{I['alto']} son de impacto alto.</b> Afectan el IVA de equipos, parqueaderos y servicios excluidos, la renta de hoteles y de socios, y las sanciones del reporte de cuentas del exterior.</p><p><b>Incluye la Ley 2646 del 24 de diciembre de 2026.</b> Suma {len(PL)} problemas y deroga reglas que el reglamento todavía cita. <a href="#ley2646">Ver qué cambia</a>.</p></div>
<div role="img" aria-label="Remisiones que no llegan a un artículo vigente, por estado del destino">{bar}<p class="cap">Las {n(sum(K[k] for k in mala))} remisiones cuyo destino no figura vigente. Una marca no equivale a un problema jurídico.</p></div></div>
<div class="fig"><div><span class="big">{I['alto']} / {I['medio']} / {I['bajo']}</span><span>problemas de impacto alto, medio y bajo</span></div><div><span class="big">{len(T)}</span><span>defectos aparte, en trámites y páginas oficiales</span></div><div><span class="big">{n(len(M))}</span><span>respuestas oficiales guardadas con su huella</span></div><div><span class="big">{K['pendiente']}</span><span>remisiones sin texto oficial recuperado</span></div></div></div></header>
<nav aria-label="Secciones"><a href="#hallazgos">Hallazgos</a><a href="#ley2646">Ley 2646 de 2026</a><a href="#paginas">Trámites y páginas</a><a href="#metodo">Método</a><a href="#limites">Límites</a><a href="#pendientes">Pendientes</a><a href="#alcance">Alcance</a><a href="#archivos">Archivos y comando</a></nav>
<main><section class="band" id="hallazgos"><div class="in"><h2>Qué está roto en las normas</h2><p>Es una revisión de textos, no asesoría tributaria. Antes de decidir sobre tu caso, consultá a un profesional.</p>
<div class="fil"><button data-f="" aria-pressed="true">Todos ({len(P)})</button><button data-f="alto" aria-pressed="false">Alto ({I['alto']})</button><button data-f="medio" aria-pressed="false">Medio ({I['medio']})</button><button data-f="bajo" aria-pressed="false">Bajo ({I['bajo']})</button><input id="buscar" type="search" placeholder="Buscar: hotel, IVA, 476…" aria-label="Buscar en los hallazgos"></div><p id="cuantos" aria-live="polite" class="cap"></p>
<div id="lista">{''.join(tarjeta(p, p['impacto'] == 'alto') for p in P)}</div></div></section>
{LEY}
<section class="band" id="paginas"><div class="in"><h2>Defectos en trámites y páginas oficiales</h2><p>No son errores de la ley. Son fichas o enlaces que mandan a la norma equivocada. Se cuentan aparte.</p>{''.join(tarjeta(p) for p in T)}
<p class="nota">Las compilaciones oficiales tampoco coinciden en un punto: la de la Comisión de Regulación de Agua anota como derogado el artículo 5 de la Ley 14 de 1983. No hallamos respaldo para esa nota y lo tratamos como vigente.</p></div></section>
<section class="band" id="metodo"><div class="in"><h2>Cómo se comprobó</h2><ol>
<li><b>Fuentes.</b> Solo sitios terminados en .gov.co, salvo el PDF firmado de la Ley 2646, que aportó quien pidió la auditoría. Su texto se cotejó con el <a href=\"{CONC}\">texto conciliado que publica la Cámara</a>, en .gov.co. La principal es la compilación jurídica de la DIAN. La Secretaría del Senado y Función Pública sirvieron de segunda vía.</li>
<li><b>Extracción.</b> Un programa en Python guardó cada frase, su posición, la norma y el artículo de destino. {n(sum(1 for r in R if r['ambigua']))} remisiones ambiguas conservan todos sus candidatos.</li>
<li><b>Prueba en Lean 4.37.1.</b> Lean comprobó que cada fragmento aparece en la posición indicada de su párrafo. También comprobó que cada destino está en el catálogo con el estado declarado, o que falta en él. Además probó la lista exacta de remisiones que apuntan a algo derogado por la Ley 2646. No se usó <code>sorry</code> ni <code>native_decide</code>.</li>
<li><b>Controles.</b> Se alteraron datos de {len(CTRL)-1} maneras y Lean las rechazó todas. Un segundo programa, independiente del extractor, encontró los {n(VE['parrafos'])} párrafos de origen en los archivos descargados y confirmó todas las huellas.</li>
<li><b>Revisión.</b> Se leyeron los {len(CASOS)} grupos de remisiones marcadas o dudosas. Por remisión, el resultado fue: {VV['problema']} con problema, {VV['historica_valida']} históricas válidas, {VV['error_extractor']} errores del extractor o del enlace, {VV['origen_agotado']} en reglas ya agotadas y {VV['salvada']} resueltas por otra norma.</li>
<li><b>Citas de este informe.</b> Las {citas} citas usadas como evidencia se compararon con el texto guardado y todas coincidieron.</li></ol>
<h3>Los {K['inexistente']} destinos que no existen</h3><div class="scroll"><table><thead><tr><th>Origen</th><th>Destino citado</th><th>Resultado</th></tr></thead><tbody>{inex}</tbody></table></div></div></section>
<section class="band w" id="limites"><div class="in"><h2>Qué no garantiza esta auditoría</h2><ul>
<li>La lectura de los casos y los hallazgos los hizo una inteligencia artificial (Claude). Ningún abogado los revisó.</li>
<li>Lean prueba la coherencia de la instantánea. No prueba que la compilación oficial sea fiel al Diario Oficial ni que una interpretación jurídica sea correcta.</li>
<li>Que un numeral o inciso exista no significa que trate el tema citado. Ese cruce se hizo con una búsqueda automática de indicios y lectura de los casos señalados; puede haber casos sin detectar.</li>
<li>Quedaron fuera 2.963 menciones sin número propio, como «el artículo anterior».</li>
<li>Algunas leyes antiguas solo existen como imagen. Se leyeron en la imagen, y seis de esos artículos no se pueden confirmar por programa.</li>
<li>El texto de las fichas de trámites y de parte de la doctrina se leyó en la copia de datos de Croma, del 25 de diciembre de 2026. Los enlaces llevan al sitio oficial. Se revisó una selección de fichas tributarias, no todas; la T174 se leyó en parte.</li>
<li>Los sitios se consultaron el 25 de diciembre de 2026. </li><li>La Ley 2646 se publicó en el Diario Oficial 53.733 del 24 de diciembre de 2026, según el <a href="https://sidn.ramajudicial.gov.co/SIDN/NORMATIVA/TEXTOS_COMPLETOS/7_LEYES/LEYES%202026/Ley%202646%20de%202026.pdf">catálogo de la Rama Judicial</a>. Lo comprobamos el 31 de diciembre. Para la auditoría usamos un PDF escaneado y firmado. Lo comparamos artículo por artículo con el <a href="{CONC}">texto conciliado de la Cámara</a> del 20 de diciembre de 2026. Los 166 artículos coinciden, salvo {len(DR)} cambios de redacción o numeración que detectamos, entre ellos cuatro citas corregidas antes de la firma. En esos casos seguimos la ley firmada. Las cifras que el escaneo no dejaba leer se confirmaron en la imagen. También la comparamos con la <a href="https://www.alcaldiabogota.gov.co/sisjur/normas/Norma1.jsp?i=195510">copia de la Alcaldía de Bogotá</a>: en los artículos que citamos solo hay diferencias de transcripción. No leímos el ejemplar del Diario Oficial.</li></ul>
<h3>Bloqueos y descargas fallidas</h3><p>Hubo {len(BL)} pedidos fallidos, casi todos por páginas inexistentes en ese sitio. Se probó otra vía oficial y no se eludió ningún control.</p><ul>{blm}</ul><details><summary>Pedidos fallidos por sitio</summary><ul>{blo}</ul></details></div></section>
<section class="band" id="pendientes"><div class="in"><h2>{K['pendiente']} remisiones siguen sin verificar</h2><p>No afirmamos que estos artículos falten. No conseguimos una versión oficial legible. La última ronda ya no aportó destinos nuevos.</p><div class="scroll"><table><thead><tr><th>Norma</th><th>Artículos</th><th>Remisiones</th><th>Situación</th></tr></thead><tbody>{penh}</tbody></table></div></div></section>
<section class="band w" id="alcance"><div class="in"><h2>Las {len(C)} normas centrales</h2><p>Se buscaron las remisiones que hacen estas normas. Las normas citadas se descargaron para comprobar el destino, sin seguir sus propias citas.</p><div class="scroll"><table><thead><tr><th>Norma</th><th>Artículos</th><th>Remisiones</th></tr></thead><tbody>{alc}</tbody></table></div></div></section>
<section class="band" id="archivos"><div class="in"><h2>Archivos y comando</h2><p>Desde la carpeta <code>auditoria</code>, con Python 3 y Lean 4.37.1:</p><pre id="cmd">{CMD}</pre><button id="copiar">Copiar comando</button>
<p style="margin-top:12px">Repite la corrida sobre los textos guardados. Con <code>--comparar</code> también vuelve a pedir cada URL y avisa cuáles cambiaron. Los veredictos de la revisión están guardados como datos: el comando los reutiliza, no los vuelve a razonar.</p>
<div class="scroll"><table><thead><tr><th>Archivo</th><th>Contenido</th><th>SHA-256 (inicio)</th></tr></thead><tbody>{arc}</tbody></table></div><p class="nota">Los archivos están en el equipo donde se hizo la auditoría; esta página no los incluye.</p></div></section></main>
<script>{{const L=[...document.querySelectorAll('#lista .h')],B=[...document.querySelectorAll('[data-f]')],q=document.getElementById('buscar'),c=document.getElementById('cuantos');let f='';const s=x=>x.normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').toLowerCase().replace(/\\barts?\\.(?=\\s|$)|\\barticulos?\\b/g,'art').replace(/\\s+/g,' '),X=L.map(x=>' '+s(x.innerHTML.replace(/<[^>]+>/g,' ')).replace(/[^\\p{{L}}\\p{{N}}.]+/gu,' '));
const go=()=>{{let k=0;const w=s(q.value).split(/[^\\p{{L}}\\p{{N}}.]+/u).map(t=>t.replace(/^\\.+|\\.+$/g,'')).filter(Boolean);L.forEach((x,i)=>{{const v=(!f||x.dataset.i===f)&&w.every(t=>X[i].includes(' '+t));x.hidden=!v;k+=v}});c.textContent=k?'':'Ningún hallazgo coincide. Probá con otra palabra o elegí «Todos».'}};
B.forEach(b=>b.onclick=()=>{{f=b.dataset.f;B.forEach(o=>o.setAttribute('aria-pressed',o===b));go()}});q.oninput=go;
const ab=()=>{{const d=document.getElementById(location.hash.slice(1));if(d&&d.matches('details')){{if(d.hidden){{q.value='';B.find(b=>!b.dataset.f).click()}}d.open=true;d.scrollIntoView()}}}};addEventListener('hashchange',ab);ab();
document.getElementById('copiar').onclick=async ev=>{{const b=ev.target,m=document.getElementById('cmd');let ok=true;try{{await navigator.clipboard.writeText(m.textContent)}}catch{{getSelection().selectAllChildren(m);ok=document.execCommand('copy')}}b.textContent=ok?'Copiado':'Seleccioná el comando y copialo';setTimeout(()=>b.textContent='Copiar comando',2500)}};
let cerrados=[];addEventListener('beforeprint',()=>{{cerrados=[...document.querySelectorAll('details:not([open])')];cerrados.forEach(d=>d.open=true)}});addEventListener('afterprint',()=>cerrados.forEach(d=>d.open=false))}}</script></body></html>"""
(ROOT/'informe').mkdir(exist_ok=True); (ROOT/'informe/index.html').write_text(H); print('informe', len(H), 'bytes;', len(P), 'problemas;', len(T), 'de páginas; sin URL:', [k for k, v in URL.items() if not v])
