"""Avisa a Bing (y a los demás buscadores de IndexNow) de las URL publicadas o cambiadas.
uso: python tools/indexnow.py URL [URL ...]      (o sin argumentos: las URL del sitemap con lastmod de hoy)
La clave es pública por diseño: está en /846f03d92ffaabbcd65c71ff48ce3601.txt en la raíz de la web.
"""
import sys, json, re, datetime, urllib.request
KEY = '846f03d92ffaabbcd65c71ff48ce3601'
HOST = 'www.teoriamusical.com.es'
urls = sys.argv[1:]
if not urls:
    hoy = datetime.date.today().isoformat()
    sm = open('sitemap.xml', encoding='utf-8').read()
    urls = re.findall(r'<loc>([^<]+)</loc><lastmod>' + hoy, sm)
if not urls: sys.exit('No hay URL que enviar.')
body = json.dumps({'host': HOST, 'key': KEY, 'keyLocation': f'https://{HOST}/{KEY}.txt', 'urlList': urls}).encode()
req = urllib.request.Request('https://api.indexnow.org/indexnow', data=body, headers={'Content-Type': 'application/json; charset=utf-8'})
try:
    with urllib.request.urlopen(req, timeout=30) as r: print('IndexNow', r.status, '-', len(urls), 'URL enviadas')
except urllib.error.HTTPError as e: print('IndexNow error', e.code, e.read()[:200])
