import json,sys
C=json.load(open('data/work/catalogo.json')); N={}
def norm(s):
    if s not in N: N[s]=json.load(open('data/work/normas/%s.json'%s))
    return N[s]
def show(r,w=170):
    p=norm(r['o'])['arts'][r['ai']]['p'][r['p']]['x']; return '#%d %s art.%s[%s] »%s« → %s art.%s %s %s falta=%s\n      …%s…'%(r['id'],r['o'],r['oa'],r['oest'] or '',r['frag'][:110],r['dest'],r['art'],r['sub'],r['cls'],r.get('subfalta'),p[max(0,r['ini']-w):r['fin']+w])
