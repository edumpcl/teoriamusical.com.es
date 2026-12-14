"""Noche de paz (Stille Nacht): las dos versiones para el artículo del blog y el reel 40.
uso: python tools/paginas-src/noche_de_paz.py carpeta_salida [negra_con_puntillo]

Saca, en Re mayor y 6/8:
  original.musicxml  voces (soprano y contralto) del manuscrito de Mohr (h. 1820-25) + guitarra
  hoy.musicxml       la versión de himnario de hoy (soprano y contralto) + la misma guitarra
  melodias_1-4.musicxml  solo las dos melodías, c. 1-4, una encima de otra (para la figura de comparación)

Fuentes:
  - Voces del original: Mutopia «stille-orig.ly» (Peter Chubb, dominio público), transcrito del manuscrito.
  - Versión de hoy: Mutopia «stille_nacht.ly» (cyberhymnal, dominio público), en Si♭, transportada a Re.
  - Armonía de la guitarra: edición de la Stille-Nacht-Gesellschaft (2012) del manuscrito de Mohr. El .ly de Mutopia
    pone Sol (IV) en el c. 3, pero la Sociedad pone V7, que es lo que pide la melodía (mi–re♯–mi–do♯).
"""
import sys, os
from music21 import stream, note, chord, instrument, meter, tempo, key, metadata, clef, expressions, layout, dynamics

OUT = sys.argv[1]
MM = float(sys.argv[2]) if len(sys.argv) > 2 else 36
os.makedirs(OUT, exist_ok=True)

# alturas: nombre music21 ('a4', 'f#4'…) y duración en negras; None = silencio
def L(txt):
    res = []
    for tok in txt.split():
        p, d = tok.split(':')
        res.append((None if p == 'r' else p, float(eval(d))))
    return res

E, S, Q, DQ, DH = '0.5', '0.25', '1', '1.5', '3'
SD = '0.75'  # corchea con puntillo

# --- Original (Mutopia stille-orig.ly, Re mayor) -------------------------------------------------------------
ORIG_S = [
    f'a4:{SD} b4:{S} a4:{E} f#4:{Q} r:{E}',
    f'a4:{SD} b4:{S} a4:{E} f#4:{Q} r:{E}',
    f'e5:{SD} d#5:{S} e5:{E} c#5:{Q} r:{E}',
    f'd5:{SD} c#5:{S} d5:{E} a4:{Q} r:{E}',
    f'b4:{SD} c#5:{S} b4:{E} d5:{SD} c#5:{S} b4:{E}',
    f'a4:{SD} b4:{S} a4:{E} f#4:{Q} r:{E}',
    f'b4:{SD} c#5:{S} b4:{E} d5:{SD} c#5:{S} b4:{E}',
    f'a4:{SD} b4:{S} a4:{E} f#4:{Q} r:{E}',
    f'c#5:{SD} c#5:{S} c#5:{E} e5:{E} d5:{E} c#5:{E}',
    f'd5:{DQ} f#5:{Q} r:{E}',
    f'd5:{SD} a4:{S} f#4:{E} a4:{SD} g4:{S} e4:{E}',
    f'd4:{Q} r:{E} r:{DQ}',
]
ORIG_A = [
    f'f#4:{SD} g4:{S} f#4:{E} d4:{Q} r:{E}',
    f'f#4:{SD} g4:{S} f#4:{E} d4:{Q} r:{E}',
    f'g4:{SD} f#4:{S} g4:{E} e4:{Q} r:{E}',
    f'f#4:{SD} e4:{S} f#4:{E} f#4:{Q} r:{E}',
    f'g4:{SD} a4:{S} g4:{E} b4:{SD} a4:{S} g4:{E}',
    f'f#4:{SD} g4:{S} f#4:{E} d4:{Q} r:{E}',
    f'g4:{SD} a4:{S} g4:{E} b4:{SD} a4:{S} g4:{E}',
    f'f#4:{SD} g4:{S} f#4:{E} d4:{Q} r:{E}',
    f'e4:{SD} e4:{S} e4:{E} g4:{E} f#4:{E} e4:{E}',
    f'f#4:{DQ} a4:{Q} r:{E}',
    f'f#4:{SD} f#4:{S} d4:{E} f#4:{SD} e4:{S} c#4:{E}',
    f'd4:{Q} r:{E} r:{DQ}',
]

# --- Hoy (Mutopia stille_nacht.ly en Si♭, +4 semitonos = Re mayor) -------------------------------------------
HOY_S = [
    f'a4:{SD} b4:{S} a4:{E} f#4:{DQ}',
    f'a4:{SD} b4:{S} a4:{E} f#4:{DQ}',
    f'e5:{Q} e5:{E} c#5:{DQ}',
    f'd5:{Q} d5:{E} a4:{DQ}',
    f'b4:{Q} b4:{E} d5:{SD} c#5:{S} b4:{E}',
    f'a4:{SD} b4:{S} a4:{E} f#4:{DQ}',
    f'b4:{Q} b4:{E} d5:{SD} c#5:{S} b4:{E}',
    f'a4:{SD} b4:{S} a4:{E} f#4:{DQ}',
    f'e5:{Q} e5:{E} g5:{SD} e5:{S} c#5:{E}',
    f'd5:{DQ} f#5:{DQ}',
    f'd5:{SD} a4:{S} f#4:{E} a4:{SD} g4:{S} e4:{E}',
    f'd4:{DH}',
]
HOY_A = [
    f'f#4:{SD} g4:{S} f#4:{E} d4:{DQ}',
    f'f#4:{SD} g4:{S} f#4:{E} d4:{DQ}',
    f'g4:{Q} g4:{E} e4:{DQ}',
    f'f#4:{Q} f#4:{E} f#4:{DQ}',
    f'g4:{Q} g4:{E} b4:{SD} a4:{S} g4:{E}',
    f'f#4:{SD} g4:{S} f#4:{E} d4:{DQ}',
    f'g4:{Q} g4:{E} b4:{SD} a4:{S} g4:{E}',
    f'f#4:{SD} g4:{S} f#4:{E} d4:{DQ}',
    f'g4:{Q} g4:{E} c#5:{SD} g4:{S} e4:{E}',
    f'f#4:{DQ} a4:{DQ}',
    f'f#4:{SD} a4:{S} d4:{E} f#4:{SD} e4:{S} c#4:{E}',
    f'd4:{DH}',
]

# --- Guitarra (sonido real; se escribe con clave de sol octava baja) ---------------------------------------
I, IV, V7 = ('d3', ['a3', 'd4', 'f#4']), ('g2', ['b3', 'd4', 'g4']), ('a2', ['c#4', 'e4', 'g4'])
ARM = [I, I, V7, I, IV, I, IV, I, 'V7arp', 'Iarp', 'I64V7', 'Ifin']


def guitarra_compas(a):
    ev = []
    if isinstance(a, tuple):
        b, c = a
        for _ in range(2): ev += [(b, .5), (c, .5), (c, .5)]
    elif a == 'V7arp':
        for _ in range(2): ev += [('a2', .25), ('a3', .25), (['c#4', 'e4'], .25), ('a3', .25), (['c#4', 'g4'], .25), ('a3', .25)]
    elif a == 'Iarp':
        ev = [(['d3', 'a3', 'd4', 'f#4', 'a4'], 3, 'arp')]
    elif a == 'I64V7':
        ev = [(['a2', 'd4', 'f#4', 'a4'], 1.5), (['a2', 'e4', 'g4', 'c#5'], 1.5)]
    else:
        for _ in range(2): ev += [('d3', .25), ('a3', .25), (['d4', 'f#4'], .25), ('a3', .25), (['d4', 'a4'], .25), ('a3', .25)]
    return ev


def nota(p, d):
    if p is None: return note.Rest(quarterLength=d)
    if isinstance(p, list): return chord.Chord(p, quarterLength=d)
    n = note.Note(p, quarterLength=d)
    if p == 'd#5': n.style.color = '#b3261e'   # el re♯ cromático (floreo) en rojo, como en armonía cromática
    return n


def voces(sop, alt, nombre, instr, compases=None):
    part = stream.Part(); ins = instr; ins.partName = nombre; ins.instrumentAbbreviation = nombre[:5] + '.' if len(nombre) > 6 else nombre; part.insert(0, ins)
    rango = compases or range(len(sop))
    for k, i in enumerate(rango):
        m = stream.Measure(number=k + 1)
        if k == 0:
            m.insert(0, clef.TrebleClef()); m.insert(0, key.KeySignature(2)); m.insert(0, meter.TimeSignature('6/8'))
        if alt is None:
            for p, d in L(sop[i]): m.append(nota(p, d))
        else:
            v1, v2 = stream.Voice(id='1'), stream.Voice(id='2')
            for p, d in L(sop[i]): n = nota(p, d); n.stemDirection = 'up' if p else None; v1.append(n)
            for p, d in L(alt[i]):
                n = nota(p, d)
                if p: n.stemDirection = 'down'
                else: n.style.hideObjectOnPrint = True   # un solo silencio para las dos voces, como en la edición de la Sociedad
                v2.append(n)
            m.insert(0, v1); m.insert(0, v2)
        part.append(m)
    return part


def gtr():
    part = stream.Part(); ins = instrument.AcousticGuitar(); ins.partName = 'Guitarra'; ins.instrumentAbbreviation = 'Guit.'; part.insert(0, ins)
    for k, a in enumerate(ARM):
        m = stream.Measure(number=k + 1)
        if k == 0:
            m.insert(0, clef.Treble8vbClef()); m.insert(0, key.KeySignature(2)); m.insert(0, meter.TimeSignature('6/8'))
        for e in guitarra_compas(a):
            n = nota(e[0], e[1])
            m.append(n)
        part.append(m)
    return part


def partitura(sop, alt, titulo, fichero, con_guitarra=True, instr=None):
    s = stream.Score(); s.atSoundingPitch = True
    s.insert(0, metadata.Metadata(title=titulo, composer='F. X. Gruber'))
    v = voces(sop, alt, 'Voces', instr or instrument.Soprano())
    s.insert(0, v)
    if con_guitarra: s.insert(0, gtr())
    s.write('musicxml', os.path.join(OUT, fichero)); print('ok', fichero)


partitura(ORIG_S, ORIG_A, 'Stille Nacht · manuscrito de Mohr (h. 1820-25)', 'original.musicxml')
partitura(HOY_S, HOY_A, 'Stille Nacht · versión de himnario (Cyber Hymnal)', 'hoy.musicxml')

# Para el audio con Muse Sounds: cada voz en su pista (soprano y contralto), más la guitarra
def audio(sop, alt, fichero):
    s = stream.Score(); s.atSoundingPitch = True
    s.insert(0, metadata.Metadata(title=fichero, composer='F. X. Gruber'))
    p1 = voces(sop, None, 'Soprano', instrument.Soprano()); p2 = voces(alt, None, 'Contralto', instrument.Alto())
    p1.getElementsByClass(stream.Measure)[0].insert(0, tempo.MetronomeMark(number=MM, referent=note.Note(type='quarter', dots=1)))
    # solo para el audio: voces por encima de la guitarra (Muse Choir suena mucho más bajo que Muse Guitars)
    p1.getElementsByClass(stream.Measure)[0].insert(0, dynamics.Dynamic('f')); p2.getElementsByClass(stream.Measure)[0].insert(0, dynamics.Dynamic('f'))
    g = gtr(); g.getElementsByClass(stream.Measure)[0].insert(0, dynamics.Dynamic('pp'))
    s.insert(0, p1); s.insert(0, p2); s.insert(0, g)
    s.write('musicxml', os.path.join(OUT, fichero)); print('ok', fichero)


audio(ORIG_S, ORIG_A, 'audio_original.musicxml')
audio(HOY_S, HOY_A, 'audio_hoy.musicxml')

# Figura de comparación: c. 1-4, solo la melodía, hoy arriba y manuscrito abajo
s = stream.Score(); s.insert(0, metadata.Metadata(title='', composer=''))
s.insert(0, voces(HOY_S, None, 'Himnario', instrument.Soprano(), range(4)))
s.insert(0, voces(ORIG_S, None, 'Manuscrito', instrument.Soprano(), range(4)))
s.write('musicxml', os.path.join(OUT, 'melodias_1-4.musicxml')); print('ok melodias_1-4')
