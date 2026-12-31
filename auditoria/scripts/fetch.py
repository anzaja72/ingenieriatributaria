#!/usr/bin/env python3
"""Descarga respuestas SOLO de hosts .gov.co y registra URL, versión y SHA-256.
Uso: fetch.py [--refresh] slug=url ...   |   fetch.py --normas ley_2277_2022 decreto_1625_2016 ...
No elude bloqueos: un 403/captcha/timeout queda registrado en data/bloqueos.jsonl."""
import sys, json, hashlib, pathlib, datetime, threading, urllib.request, urllib.error, urllib.parse, time
from concurrent.futures import ThreadPoolExecutor
ROOT = pathlib.Path(__file__).resolve().parent.parent
RAW, MAN, BLK = ROOT/'data/raw', ROOT/'data/manifiesto.jsonl', ROOT/'data/bloqueos.jsonl'
BASE = 'https://normograma.dian.gov.co/dian/compilacion/docs/'
UA = 'Mozilla/5.0 (compatible; auditoria-remisiones/1.0)'
lock = threading.Lock()
def oficial(u):
    h = (urllib.parse.urlparse(u).hostname or '').lower()
    return h.endswith('.gov.co')
class Redir(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        if not oficial(newurl): raise urllib.error.URLError('redirección fuera de .gov.co: '+newurl)
        return super().redirect_request(req, fp, code, msg, headers, newurl)
opener = urllib.request.build_opener(Redir)
def manifest():
    d = {}
    if MAN.exists():
        for l in MAN.read_text().splitlines():
            r = json.loads(l); d[r['slug']] = r
    return d
def log(p, r):
    with lock, open(p, 'a') as f: f.write(json.dumps(r, ensure_ascii=False)+'\n')
def get(slug, url):
    if not oficial(url): raise SystemExit('host no oficial: '+url)
    now = datetime.datetime.now(datetime.timezone.utc).isoformat(timespec='seconds'); err = None
    for k in range(2):
        try:
            with opener.open(urllib.request.Request(url, headers={'User-Agent': UA}), timeout=45) as r:
                b = r.read(); h = r.headers; fin = r.geturl()
            sha = hashlib.sha256(b).hexdigest(); ext = '.js' if url.endswith('.js') else '.pdf' if b[:4]==b'%PDF' else '.htm'
            fn = slug.replace('/','_')+'.'+sha[:12]+ext; (RAW/fn).write_bytes(b)
            rec = dict(slug=slug,url=url,url_final=fin,http=200,fecha=now,last_modified=h.get('Last-Modified'),etag=h.get('ETag'),bytes=len(b),sha256=sha,archivo=fn)
            log(MAN, rec); return slug, 200, len(b)
        except urllib.error.HTTPError as e:
            err = f'HTTP {e.code}'
            if e.code in (401,403,404,410,429): break
        except Exception as e: err = f'{type(e).__name__}: {e}'
        time.sleep(1)
    log(BLK, dict(slug=slug,url=url,fecha=now,error=err)); return slug, err, 0
def main():
    a = sys.argv[1:]; refresh = '--refresh' in a; a = [x for x in a if x != '--refresh']
    if a and a[0] == '--normas':
        jobs = [(s+e, BASE+('js/' if e=='.js' else '')+s+('.js' if e=='.js' else '.htm')) for s in a[1:] for e in ('', '.js')]
    else: jobs = [x.split('=',1) for x in a]
    m = manifest(); jobs = [(s,u) for s,u in jobs if refresh or s not in m]
    with ThreadPoolExecutor(6) as ex:
        for s, st, n in ex.map(lambda j: get(*j), jobs):
            if st != 200: print('FALLO', s, st)
    print('descargas pedidas', len(jobs))
if __name__ == '__main__': main()
