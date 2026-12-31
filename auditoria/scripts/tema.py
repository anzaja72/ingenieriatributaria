"""Remisiones a artículos vivos cuyo encabezado no comparte ninguna raíz con la oración de origen, y cuyo destino fue sustituido/modificado/adicionado."""
import json,re,sys; sys.path.insert(0,'scripts'); from ver import *
import unicodedata
STOP=set('artic parag numer liter impue tribu estat ley decre prese refer trata cuand sobre entre contr norma dispo previ estab nacio perso socie renta compl grava aplic const deter efect segun mismo anter sigui otros demas parte'.split())
def st(t): 
    t=unicodedata.normalize('NFD',t.lower()); t=''.join(c for c in t if unicodedata.category(c)!='Mn'); return {w[:5] for w in re.findall(r'[a-z]{4,}',t)}-STOP
D={'derogado','inexequible','nulo','decaido'}; seen=set(); out=[]
for l in open('data/work/resueltas.jsonl'):
    r=json.loads(l)
    if r['uso']!='normativa' or r['oest'] in D or r['o']=='ley_1943_2018' or r['cls'] in D|{'pendiente','inexistente'}: continue
    if r['o']==r['dest'] and r['o']!='estatuto_tributario': continue
    if not (r['o'] in('estatuto_tributario','resolucion_dian_0227_2025') or r['o'].startswith(('decreto','ley_1','ley_2'))): continue
    a=C[r['dest']]['arts'][r['art']]; ar=norm(r['dest'])['arts'][a['i']]
    if len(re.findall(r'\d+(?:-\d+)?',r['frag']))>6: continue
    o=norm(r['o'])['arts'][r['ai']]; x=o['p'][r['p']]['x']; ctx=x[max(0,r['ini']-300):r['ini']]+' '+x[r['fin']:r['fin']+220]+' '+o['t']
    h=re.sub(r'^ART\S+ \S+','',a['t']); hs=st(h)
    if not hs: continue
    body=st(' '.join(p['x'] for p in ar['p'])[:6000])
    ov=len(st(ctx)&hs)/len(hs); ob=len(st(ctx)&body)/max(1,len(st(ctx)))
    if ov==0 and ob<0.33:
        k=(r['o'],r['oa'],r['dest'],r['art'])
        if k in seen: continue
        seen.add(k); out.append((ob,r['id'],r['o'][:12],r['oa'],r['frag'][:80],r['dest'][:14],r['art'],h[:70],'…'+x[max(0,r['ini']-150):r['ini']]+'»«'+x[r['fin']:r['fin']+90]))
out.sort(); print(len(out)); json.dump(out,open('data/work/tema.json','w'),ensure_ascii=False)
