"""
Foto de posiciones de Search Console para medir después (línea base).

Guarda, para un periodo, los totales (dimensions: [], nunca sumando filas), cada página
y cada par página + consulta: clics, impresiones, CTR y posición media.

uso:
    python tools/gsc_linea_base.py foto 2026-11-22 2026-12-19 [nombre]
        -> data/seo/linea-base-<nombre o fecha fin>.json
    python tools/gsc_linea_base.py comparar data/seo/A.json data/seo/B.json [n]
        -> páginas con más impresiones de A: cuánto se ha movido su posición en B

Se mide por POSICIÓN, no por clics: en vacaciones los clics bajan aunque no se pierdan puestos.
"""
import sys, json, datetime
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
from gsc_auth import get_service, SITE

OUT = Path(__file__).parent.parent / 'data' / 'seo'


def q(svc, ini, fin, dims, limit=25000):
    filas, start = [], 0
    while True:
        r = svc.searchanalytics().query(siteUrl=SITE, body={
            'startDate': ini, 'endDate': fin, 'dimensions': dims, 'rowLimit': limit, 'startRow': start,
            'dataState': 'final'}).execute()
        rows = r.get('rows', [])
        filas += rows
        if len(rows) < limit or not dims: return filas
        start += limit


def fila(r, dims):
    d = {k: r['keys'][i] for i, k in enumerate(dims)} if dims else {}
    d.update(clics=r['clicks'], impr=r['impressions'], ctr=round(r['ctr'] * 100, 2), pos=round(r['position'], 2))
    return d


def foto(ini, fin, nombre=None):
    svc = get_service()
    tot = q(svc, ini, fin, [])
    pag = q(svc, ini, fin, ['page'])
    pq = q(svc, ini, fin, ['page', 'query'])
    datos = {'periodo': [ini, fin], 'tomada': datetime.date.today().isoformat(),
             'total': fila(tot[0], []) if tot else {},
             'paginas': sorted([fila(r, ['page']) for r in pag], key=lambda x: -x['impr']),
             'pagina_consulta': sorted([fila(r, ['page', 'query']) for r in pq], key=lambda x: -x['impr'])}
    OUT.mkdir(parents=True, exist_ok=True)
    f = OUT / f'linea-base-{nombre or fin}.json'
    json.dump(datos, open(f, 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
    t = datos['total']
    print(f'{f}  {ini} a {fin}: {t.get("clics")} clics, {t.get("impr")} impresiones, pos {t.get("pos")}; '
          f'{len(datos["paginas"])} páginas, {len(datos["pagina_consulta"])} pares página-consulta')


def comparar(fa, fb, n=40):
    A, B = json.load(open(fa, encoding='utf-8')), json.load(open(fb, encoding='utf-8'))
    pb = {p['page']: p for p in B['paginas']}
    print(f'{A["periodo"]} -> {B["periodo"]}   (posición: menos es mejor)')
    for p in A['paginas'][:n]:
        b = pb.get(p['page'])
        mov = f'{p["pos"] - b["pos"]:+.1f}' if b else 'sin datos'
        print(f'{p["pos"]:6.1f} -> {b["pos"] if b else "-":>6}  {mov:>9}  {p["impr"]:7d} impr  {p["page"].replace(SITE, "/")}')


if __name__ == '__main__':
    if sys.argv[1] == 'foto': foto(*sys.argv[2:5])
    else: comparar(sys.argv[2], sys.argv[3], int(sys.argv[4]) if len(sys.argv) > 4 else 40)
