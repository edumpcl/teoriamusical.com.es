"""Busca en los corales de Bach (corpus de music21, MusicXML) ejemplos claros de notas extrañas.
Solo es una AYUDA para elegir fragmentos: cada fragmento elegido se analiza después a mano y lo comprueba
tools/gen-notas-extranas.js con su propio clasificador.
   python tools/notas-extranas/escanear-corales.py [tipo]   -> lista de candidatos (bwv, compás, voz, tipo)
"""
import sys, collections
from music21 import corpus, note, chord

TRIADAS = []
for r in range(12):
    for q, iv in (('M', (0, 4, 7)), ('m', (0, 3, 7)), ('d', (0, 3, 6)), ('7', (0, 4, 7, 10))):
        TRIADAS.append((r, q, frozenset((r + i) % 12 for i in iv)))

def acorde_de(pcs):
    """Acorde (triada o 7.ª de dominante) que contiene TODAS las notas pcs, o None."""
    s = set(pcs)
    for r, q, t in TRIADAS:
        if s <= t and len(s) >= 3 if q == '7' else s <= t and len(s) >= 2:
            if q == '7' and len(s) < 4: continue
            return (r, q, t)
    return None

def voces(sc):
    if [q.partName for q in sc.parts] != ['Soprano', 'Alto', 'Tenor', 'Bass']: return None
    ps = [p for p in sc.parts][:4]
    if len(ps) != 4: return None
    out = []
    for p in ps:
        ns = []
        for n in p.flatten().notesAndRests:
            if isinstance(n, chord.Chord): return None
            ns.append((float(n.offset), float(n.quarterLength), None if n.isRest else n.pitch.midi,
                       n.tie.type if (not n.isRest and n.tie) else None, n.measureNumber))
        out.append(ns)
    return out

def sonando(v, t):
    for o, d, m, tie, mn in v:
        if o <= t < o + d: return m
    return None

def escanear(bwv, sc, salida):
    vs = voces(sc)
    if not vs: return
    for iv, v in enumerate(vs):
        for k in range(1, len(v) - 1):
            o, d, m, tie, mn = v[k]
            pm, nm = v[k - 1][2], v[k + 1][2]
            if m is None or pm is None or nm is None: continue
            otros = [sonando(vs[j], o) for j in range(4) if j != iv]
            if None in otros: continue
            ac = acorde_de([x % 12 for x in otros])
            if not ac or m % 12 in ac[2]: continue
            d1, d2 = m - pm, nm - m
            fuerte = (o % 1) == 0
            prep = (pm == m) and v[k - 1][0] + v[k - 1][1] == o
            if prep or tie in ('stop', 'continue'):
                tipo = 'ret' if abs(d2) in (1, 2) else '?'
            elif fuerte:
                tipo = 'ap' if abs(d2) in (1, 2) else '?'
            elif abs(d1) in (1, 2) and abs(d2) in (1, 2):
                tipo = 'np' if (d1 > 0) == (d2 > 0) else 'fl'
            elif abs(d1) in (1, 2) and abs(d2) >= 3 and (d1 > 0) != (d2 > 0):
                tipo = 'esc'
            elif d2 == 0:
                tipo = 'ant'
            else:
                tipo = '?'
            salida.append((tipo, bwv, mn, 'SATB'[iv], o, m))

if __name__ == '__main__':
    filtro = sys.argv[1] if len(sys.argv) > 1 else None
    res = []
    for p in corpus.getComposer('bach'):
        nombre = str(p).replace('\\', '/').split('/')[-1]
        if not nombre.startswith('bwv') or nombre.startswith('bwv846'): continue
        try:
            sc = corpus.parse(p)
        except Exception:
            continue
        escanear(nombre, sc, res)
    cuenta = collections.Counter(r[0] for r in res)
    print(cuenta)
    porcomp = collections.defaultdict(set)
    for r in res: porcomp[(r[1], r[2])].add(r[0])
    for r in res:
        if filtro and r[0] != filtro: continue
        print(*r)
