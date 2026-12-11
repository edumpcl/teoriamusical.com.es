"""Avisa a Bing (y a los demás buscadores de IndexNow) de las URL publicadas o cambiadas.
uso:
  python tools/indexnow.py --commit [REF]   las páginas que cambiaron de verdad en ese commit (por defecto HEAD); lo normal tras cada push
  python tools/indexnow.py URL [URL ...]    las URL que se le pasen
  python tools/indexnow.py                  las URL del sitemap con lastmod de hoy
  --prueba                                  solo enseña la lista, no envía nada
Con --commit no cuentan las páginas cuyo único cambio es el ?v= de los CSS/JS (version_assets), ni las ignoradas por .vercelignore
ni las que llevan noindex.
La clave es pública por diseño: está en /846f03d92ffaabbcd65c71ff48ce3601.txt en la raíz de la web.
"""
import sys, json, re, os, datetime, subprocess, urllib.request
KEY = '846f03d92ffaabbcd65c71ff48ce3601'
HOST = 'www.teoriamusical.com.es'
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def git(*a):
    return subprocess.run(['git', *a], cwd=RAIZ, capture_output=True, text=True, encoding='utf-8', check=True).stdout

def ignorados():
    try: lineas = open(os.path.join(RAIZ, '.vercelignore'), encoding='utf-8').read().splitlines()
    except FileNotFoundError: return []
    return [l.strip().strip('/') for l in lineas if l.strip() and not l.startswith('#')]

def del_commit(ref):
    ign = ignorados()
    res = []
    for f in git('diff', '--name-only', f'{ref}~1', ref, '--', '*.html').split():
        if not f.endswith('index.html'): continue
        if any(f == i or f.startswith(i + '/') for i in ign): continue
        if not os.path.exists(os.path.join(RAIZ, f)): continue   # página borrada
        cambios = [l for l in git('diff', '-U0', f'{ref}~1', ref, '--', f).splitlines()
                   if l[:1] in '+-' and not l.startswith(('+++', '---'))]
        if all('?v=' in l for l in cambios): continue   # solo versiones de assets
        html = open(os.path.join(RAIZ, f), encoding='utf-8').read()
        if re.search(r'<meta[^>]+name="robots"[^>]+noindex', html): continue
        ruta = f[:-len('index.html')]
        res.append(f'https://{HOST}/{ruta}')
    return res

args = [a for a in sys.argv[1:] if a != '--prueba']
prueba = '--prueba' in sys.argv
if args[:1] == ['--commit']:
    urls = del_commit(args[1] if len(args) > 1 else 'HEAD')
elif args:
    urls = args
else:
    hoy = datetime.date.today().isoformat()
    sm = open(os.path.join(RAIZ, 'sitemap.xml'), encoding='utf-8').read()
    urls = re.findall(r'<loc>([^<]+)</loc><lastmod>' + hoy, sm)
if not urls: sys.exit('No hay URL que enviar.')
if prueba:
    print('\n'.join(urls)); print(len(urls), 'URL (prueba: no se envía nada)'); sys.exit()
body = json.dumps({'host': HOST, 'key': KEY, 'keyLocation': f'https://{HOST}/{KEY}.txt', 'urlList': urls}).encode()
req = urllib.request.Request('https://api.indexnow.org/indexnow', data=body, headers={'Content-Type': 'application/json; charset=utf-8'})
try:
    with urllib.request.urlopen(req, timeout=30) as r: print('IndexNow', r.status, '-', len(urls), 'URL enviadas')
except urllib.error.HTTPError as e: print('IndexNow error', e.code, e.read()[:200])
