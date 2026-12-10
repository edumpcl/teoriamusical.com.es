"""Pasa un fragmento de una obra del corpus de music21 (MusicXML) al formato de tools/notas-extranas/ejemplos.js.
   python tools/notas-extranas/extraer.py bwv269 1 3        -> voces S A T B de los compases 1 a 3 (con la anacrusa si es el 0)
La armadura, el compás y las notas salen de la partitura. Las marcas de nota extraña y los acordes se añaden después a mano."""
import sys
from music21 import corpus, note, chord, key

def tok(n, ligada):
    d = float(n.quarterLength)
    ds = ('%g' % d)
    if n.isRest: return 'r/' + ds
    p = n.pitch
    alt = {None: '', 0: '', 1: '#', -1: 'b', 2: 'x', -2: 'bb'}[int(p.accidental.alter) if p.accidental else None]
    return '%s%s%d/%s%s' % (p.step.lower(), alt, p.octave, ds, '~' if ligada else '')

def main(obra, a, b):
    sc = corpus.parse(obra)
    ks = sc.recurse().getElementsByClass(key.KeySignature).first()
    ts = sc.recurse().getElementsByClass('TimeSignature').first()
    print('// %s cc. %s-%s  armadura %s  compás %s' % (obra, a, b, ks.sharps if ks else 0, ts.ratioString if ts else '?'))
    try:
        k = sc.analyze('key'); print('// tonalidad (estimada por music21):', k)
    except Exception: pass
    for p in sc.parts:
        frag = p.measures(int(a), int(b))
        ns = [n for n in frag.flatten().notesAndRests]
        out = []
        for n in ns:
            if isinstance(n, chord.Chord):
                out.append('+'.join(tok(x, False).split('/')[0] for x in n.notes) + '/%g' % float(n.quarterLength)); continue
            lig = (not n.isRest) and n.tie is not None and n.tie.type in ('start', 'continue')
            out.append(tok(n, lig))
        print('%-10s %s' % (p.partName or p.id, ' '.join(out)))

if __name__ == '__main__':
    main(*sys.argv[1:4])
