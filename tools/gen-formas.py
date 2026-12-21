#!/usr/bin/env python3
"""Datos de los «mapas formales» de las páginas de formas musicales.

Lee cada obra de su MIDI (Mutopia Project) con music21 y escribe assets/js/formas/<id>.js con:
  - el audio de la obra (todas las voces): [midi, inicio, duración] en negras, y el tempo;
  - el RECORRIDO: las secciones en el orden en que suenan, con sus compases del MIDI (las repeticiones, si el MIDI no las trae escritas,
    se piden repitiendo el tramo);
  - las secciones (tools/formas/obras.json): etiqueta, nombre, compases de la PARTITURA, color, descripción;
  - los primeros compases de cada sección, con las DOS manos (sistema de piano): acordes por ataque, dos voces en una mano cuando
    una nota sigue sonando mientras ataca otra, figuras, puntillos, barras de corcheas por pulso y ligaduras (también de barra a barra).

Los compases se miden con la rejilla de la partitura, no con las barras del MIDI: compás de L negras y, si hay anacrusa, un primer
compás incompleto de «anacrusa» negras (el compás 0). Así un MIDI sin anacrusa ni barras fiables se corta bien.
Las notas se comprueban A OJO contra el PDF de la misma edición; las correcciones van en «arreglos» (sustituyen un compás de una muestra).

Uso: python tools/gen-formas.py [id ...]       (sin ids: todas). Fuentes en FORMAS_SRC (por defecto %TEMP%/formas).
"""
import json, os, re, sys
import music21 as m21

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.environ.get('FORMAS_SRC', os.path.join(os.environ.get('TEMP', '/tmp'), 'formas'))
SPEC = json.load(open(os.path.join(RAIZ, 'tools', 'formas', 'obras.json'), encoding='utf-8'))
SALIDA = os.path.join(RAIZ, 'assets', 'js', 'formas')

FIG = {6.0: ('w', 1), 4.0: ('w', 0), 3.0: ('h', 1), 2.0: ('h', 0), 1.5: ('q', 1), 1.0: ('q', 0), 0.75: ('8', 1), 0.5: ('8', 0),
       0.375: ('16', 1), 0.25: ('16', 0), 0.125: ('32', 0)}
EPS = 1e-6
TOL = 2e-3   # huecos menores que esto son redondeo del MIDI (los tresillos: 0,1667 × 3)
FIG3 = {0.1667: '16', 0.3333: '8', 0.6667: 'q'}   # figuras de tresillo (3 en el tiempo de 2)

def clave(p):
    mod = p.accidental.modifier if p.accidental else ''
    return p.step.lower() + {'#': '#', '##': '##', '-': 'b', '--': 'bb', '': ''}.get(mod, '') + '/' + str(p.octave)

def parsear(ruta, cuantizar=True):
    if cuantizar:
        return m21.converter.parse(os.path.join(SRC, ruta), quantizePost=True, quarterLengthDivisors=(4, 3))
    return m21.converter.parse(os.path.join(SRC, ruta), quantizePost=False)

class Rejilla:
    """Compases de la partitura sobre el tiempo del MIDI: compás 0 = anacrusa [0, A); compás k = [A+(k-1)L, A+kL).
    «cortos» = {compás: duración en negras} para los compases incompletos que no son la anacrusa (p. ej. un final 1.º que
    completa la anacrusa de la repetición). Los números son los de esta rejilla (el orden en que el MIDI toca los compases)."""
    def __init__(self, L, A=0.0, cortos=None):
        self.L, self.A = float(L), float(A)
        self.cortos = {int(k): float(v) for k, v in (cortos or {}).items()}
    def largo(self, k):
        return self.A if k == 0 else self.cortos.get(k, self.L)
    def ini(self, k):
        if k == 0: return 0.0
        return self.A + (k - 1) * self.L + sum(v - self.L for c, v in self.cortos.items() if c < k)
    def fin(self, k):
        return self.ini(k) + self.largo(k)
    def tramo(self, a, b):   # el compás 1 incluye la anacrusa
        return (0.0 if (a == 1 and self.A > 0) else self.ini(a), self.fin(b))

def audio(s):
    ev = []
    for p in s.parts:
        abiertas = {}   # nota MIDI -> su evento, mientras sigue ligada
        for n in p.flatten().notes:
            if n.duration.isGrace or n.quarterLength == 0:
                continue
            ini, dur = round(float(n.getOffsetInHierarchy(s)), 4), round(float(n.quarterLength), 4)
            tipo = n.tie.type if n.tie is not None else None
            for pt in (n.pitches if n.isChord else [n.pitch]):
                # music21 parte en la barra la nota que la cruza (trozos ligados): el trozo que sigue alarga la nota, no la vuelve a tocar
                e = abiertas.get(pt.midi)
                if tipo in ('continue', 'stop') and e is not None and abs(e[1] + e[2] - ini) < 0.01:
                    e[2] = round(e[2] + dur, 4)
                else:
                    e = [pt.midi, ini, dur]
                    ev.append(e)
                if tipo in ('start', 'continue'):
                    abiertas[pt.midi] = e
                else:
                    abiertas.pop(pt.midi, None)
    ev.sort(key=lambda e: (e[1], e[0]))
    return ev, round(float(s.highestTime), 4)

def con_pedal(ev, ruta):
    """El pedal de resonancia del MIDI (tools/midi_pedal.py): una nota que acaba con el pedal bajado sigue sonando hasta que sube
    (o hasta que se vuelve a tocar esa misma nota)."""
    import midi_pedal
    ped = midi_pedal.intervalos(ruta)
    if not ped:
        return ev
    for e in ev:
        fin = e[1] + e[2]
        for (a, b) in ped:
            if a + EPS < fin < b - EPS:
                sig = min([x[1] for x in ev if x[0] == e[0] and x[1] > e[1] + EPS] + [b])
                e[2] = round(max(e[2], min(b, sig) - e[1]), 4)
                break
    return ev

def notas_de(s, parte):
    """[(inicio, dur, pitch)] de todas las notas de una parte (sin adornos)."""
    out = []
    for n in s.parts[parte].flatten().notes:
        if n.duration.isGrace or n.quarterLength == 0:
            continue
        off = round(float(n.getOffsetInHierarchy(s)), 4)
        for pt in (n.pitches if n.isChord else [n.pitch]):
            out.append((off, round(float(n.quarterLength), 4), pt))
    return out

def figura(ql, donde):
    ql = round(ql, 4)
    if ql in FIG:
        return [FIG[ql]]
    for v, fd in FIG3.items():
        if abs(ql - v) < 1e-3:
            return [(fd, 0, 3)]
    # una duración que no es una figura: se parte en figuras ligadas (de mayor a menor)
    partes, resto = [], ql
    for v in sorted(FIG, reverse=True):
        while resto >= v - EPS:
            partes.append(FIG[v]); resto = round(resto - v, 4)
    if abs(resto) > EPS:
        return None
    return partes

def figura_en(desde, dur, L, pulso, k):
    """Figuras de una nota que empieza en «desde» (negras desde la barra) y dura «dur» en un compás de L negras: si no es una sola
    figura, se parte por donde se lee el compás (la mitad del compás, luego una parte) antes que de mayor a menor
    (en 6/4, 4½ negras desde la barra = blanca con puntillo + negra con puntillo, no redonda + corchea)."""
    una = figura(dur, k)
    # una nota más corta que la parte que empieza a contratiempo y cruza la parte: se parte en la parte (corchea en 2/4 sobre la
    # 2.ª semicorchea -> semicorchea + semicorchea ligadas), como se escribe para que se vea el pulso
    if dur < pulso - TOL:
        for n in range(1, int(L / pulso + EPS) + 1):
            c = n * pulso
            if desde + TOL < c < desde + dur - TOL:
                a, b = figura(c - desde, k), figura(desde + dur - c, k)
                if a and b:
                    return a + b
    if una and len(una) == 1:
        return una
    cortes = [L / 2] + [n * pulso for n in range(1, int(L / pulso + EPS))]
    for c in cortes:
        if desde + TOL < c < desde + dur - TOL:
            a, b = figura(c - desde, k), figura(desde + dur - c, k)
            if a and b and len(a) == 1 and len(b) == 1:
                return a + b
    return una

def capas_compas(notas, i0, i1):
    """Las notas de UNA mano en un compás [i0, i1) -> 1 o 2 capas. notas = [(o, d, pt, liga_in, liga_out)] ya cortadas en la barra.
    Si ninguna nota sigue sonando cuando ataca otra, una sola capa (los ataques simultáneos son acordes). Si no, se reparten en voces:
    por orden de ataque (y de agudo a grave), cada nota va con el acorde que empieza y acaba con ella o a una voz libre (la de altura
    más cercana); la voz más aguda queda arriba (capa 1, plicas arriba). Si hiciera falta una tercera voz, la nota se une a la que
    tenga la misma entrada (o a la segunda)."""
    ons = sorted(set(n[0] for n in notas))
    solapa = any(any(n[0] + TOL < q < n[0] + n[1] - TOL for q in ons) for n in notas)
    if not solapa:
        return [notas]
    voces = [[], []]
    for n in sorted(notas, key=lambda n: (n[0], -n[2].ps)):
        o, fin = n[0], n[0] + n[1]
        acorde = [v for v in voces if v and abs(v[-1][0] - o) < TOL and abs(v[-1][0] + v[-1][1] - fin) < TOL]
        if acorde:
            acorde[0].append(n); continue
        libres = [v for v in voces if not v or max(m[0] + m[1] for m in v if abs(m[0] - v[-1][0]) < TOL) <= o + TOL]
        if not libres:   # tercera voz: con la que ataca a la vez o, si no, la de abajo
            mismas = [v for v in voces if abs(v[-1][0] - o) < TOL]
            (mismas[0] if mismas else voces[1]).append(n); continue
        con_hist = [v for v in libres if v]
        if len(libres) == 2 and len(con_hist) == 2:
            # la voz que acaba justo cuando empieza esta nota (continuidad) y, si no decide, la de altura más cercana
            acaba = lambda v: max(m[0] + m[1] for m in v if abs(m[0] - v[-1][0]) < TOL)
            v = min(libres, key=lambda v: (0 if abs(acaba(v) - o) < TOL else 1, abs(v[-1][2].ps - n[2].ps)))
        elif len(libres) == 2 and len(con_hist) == 1:
            # una voz ya suena desde antes con notas más agudas: esta va a la otra si es más grave
            v = libres[0] if not libres[0] else (libres[1] if n[2].ps < con_hist[0][-1][2].ps else con_hist[0])
        else:
            v = libres[0]
        v.append(n)
    voces = [v for v in voces if v]
    if len(voces) == 2:
        media = lambda v: sum(m[2].ps for m in v) / len(v)
        voces.sort(key=media, reverse=True)
    return voces

def eventos_capa(notas, i0, i1, pulso, k, segunda):
    """Una capa -> eventos de tm-mei (sistema): acordes por ataque, silencios en los huecos (en la 2.ª voz, huecos invisibles),
    figuras partidas con ligadura y barras de corcheas por pulso."""
    por_ataque = {}
    for n in notas:
        por_ataque.setdefault(n[0], []).append(n)
    ons = sorted(por_ataque)
    evs, t = [], i0
    def hueco(desde, hasta, visible=None):
        # un silencio no cruza la parte del compás (en 6/8, r 8 + r 8 y no r q sobre la mitad); en un compás de 4 partes se juntan de dos en dos.
        # La anacrusa cuenta las partes desde la barra final.
        ref = i1 if k == 0 else i0
        cortes = sorted(set([desde, hasta] + [ref + n * pulso for n in range(-64, 65) if desde + TOL < ref + n * pulso < hasta - TOL]))
        trozos = [(a, b) for a, b in zip(cortes, cortes[1:])]
        if abs((i1 - i0) / pulso - 4) < EPS and not segunda:
            juntos = []
            for (a, b) in trozos:
                if juntos and abs(juntos[-1][1] - a) < TOL and abs(juntos[-1][1] - juntos[-1][0] - pulso) < TOL and abs(b - a - pulso) < TOL                         and abs(((juntos[-1][0] - i0) / pulso) % 2) < TOL:
                    juntos[-1] = (juntos[-1][0], b)
                else:
                    juntos.append((a, b))
            trozos = juntos
        # compás compuesto (parte = negra con puntillo): el silencio que no empieza en la parte va en corcheas (♪ 𝄾 𝄾, no ♪ 𝄽)
        if abs(pulso - 1.5) < EPS:
            finos = []
            for (a, b) in trozos:
                if abs(((a - ref) / pulso) - round((a - ref) / pulso)) > TOL and b - a > 0.5 + TOL:
                    # cortes en la rejilla de corcheas (r 16 + r 8, no r 8 + r 16)
                    rej8 = [ref + n * 0.5 for n in range(-64, 129) if a + TOL < ref + n * 0.5 < b - TOL]
                    puntos = [a] + rej8 + [b]
                    finos += list(zip(puntos, puntos[1:]))
                else:
                    finos.append((a, b))
            trozos = finos
        out = []
        for (a, b) in trozos:
            for x in (figura(b - a, k) or [('?', 0)]):
                oculto = segunda if visible is None else not visible
                out.append({'d': x[0], ('espacio' if oculto else 'silencio'): True, **({'puntillo': 1} if x[1] else {}), **({'t3': 1} if len(x) > 2 else {})})
        return out
    for j, o in enumerate(ons):
        grupo = sorted(por_ataque[o], key=lambda n: n[2].ps)
        if o > t + TOL:
            evs += hueco(t, o, True if (segunda and j > 0) else None)
        d = min(n[1] for n in grupo)
        if j + 1 < len(ons):
            d = min(d, ons[j + 1] - o)
        d = min(d, i1 - o)
        figs = figura_en(o - i0, d, i1 - i0, pulso, k)
        if not figs:
            evs.append({'d': '?', 'ql': d}); t = o + d; continue
        al_final = abs(o + d - i1) < TOL
        for q, fg in enumerate(figs):
            fd, pu = fg[0], fg[1]
            e = {'d': fd, 'notas': [clave(n[2]) for n in grupo], '_off': o - i0 + sum(DUR[x[0]] * (1.5 if x[1] else 1) for x in figs[:q])}
            if pu: e['puntillo'] = 1
            if len(fg) > 2: e['t3'] = 1
            # ligaduras de prolongación, nota a nota: una nota viene ligada del compás anterior (n[3]) o sigue en el siguiente (n[4])
            uniones = []
            for n in grupo:
                ini = n[3] if q == 0 else True
                fin = (n[4] and al_final) if q == len(figs) - 1 else True
                uniones.append('m' if ini and fin else 'i' if fin else 't' if ini else None)
            if any(uniones):
                if len(set(uniones)) == 1: e['union'] = uniones[0]
                else: e['uniones'] = uniones
            evs.append(e)
        t = o + d
    if i1 - t > TOL and not (k == 0 and segunda):
        evs += hueco(t, i1)
    # barras: corcheas o menores seguidas dentro del mismo pulso
    barra, grupo = 0, None
    for e in evs:
        if 'notas' in e and e['d'] in ('8', '16', '32'):
            g = ('t3', int((e['_off'] + 1e-3) // 0.5)) if e.get('t3') else int((e.get('_off', 0) + EPS) // pulso)   # un tresillo: su propia barra
            if g != grupo:
                barra += 1; grupo = g
            e['barra'] = barra
        else:
            grupo = None
    cuenta = {}
    for e in evs:
        if 'barra' in e: cuenta[e['barra']] = cuenta.get(e['barra'], 0) + 1
    for e in evs:
        if 'barra' in e and cuenta[e['barra']] < 2: del e['barra']
        e.pop('_off', None)
    return evs

def piano(s, rej, a, b, pulso, partes=(0, 1)):
    """Compases a..b (de la rejilla) de las DOS manos: [{n, p: [capas de la mano derecha, capas de la izquierda]}], capa = [eventos].
    Las notas que pasan la barra se cortan y se ligan."""
    porParte = []
    for parte in partes:
        trozos = []
        for (o, d, pt) in notas_de(s, parte):
            fin = o + d
            for k in range(a, b + 1):
                if k == 0 and rej.A == 0:
                    continue
                i0, i1 = (0.0, rej.A) if k == 0 else (rej.ini(k), rej.fin(k))
                if fin <= i0 + EPS or o >= i1 - EPS:
                    continue
                oo, ff = max(o, i0), min(fin, i1)
                trozos.append((k, (round(oo, 4), round(ff - oo, 4), pt, o < i0 - EPS, fin > i1 + EPS)))
        porParte.append(trozos)
    salida = []
    for k in range(a, b + 1):
        if k == 0 and rej.A == 0:
            continue
        i0, i1 = (0.0, rej.A) if k == 0 else (rej.ini(k), rej.fin(k))
        manos = []
        for trozos in porParte:
            ns = [t for (kk, t) in trozos if kk == k]
            if not ns:   # la mano calla todo el compás: silencio de compás (en la anacrusa, el silencio de su duración)
                manos.append([[{'d': 'w', 'mrest': True}]] if k != 0 else [eventos_capa([], i0, i1, pulso, k, False)]); continue
            capas = capas_compas(ns, i0, i1)
            manos.append([eventos_capa(c, i0, i1, pulso, k, ci > 0) for ci, c in enumerate(capas)])
        salida.append({'n': k, 'p': manos})
    return salida

def midi_de(key):
    nombre, octava = key.split('/')
    alt = {'': 0, '#': 1, '##': 2, 'b': -1, 'bb': -2}[nombre[1:]]
    return (int(octava) + 1) * 12 + {'c': 0, 'd': 2, 'e': 4, 'f': 5, 'g': 7, 'a': 9, 'b': 11}[nombre[0]] + alt

def claves_de(compases):
    """Clave de cada mano por su registro (media de las notas): la derecha en Fa si va grave, la izquierda en Sol si va aguda."""
    out = []
    for m in range(2):
        alturas = [midi_de(x) for c in compases for capa in c['p'][m] for e in capa for x in e.get('notas', [])]
        media = sum(alturas) / len(alturas) if alturas else (72 if m == 0 else 48)
        out.append(('sol' if media >= 56 else 'fa') if m == 0 else ('sol' if media > 63 else 'fa'))
    return out

def ev_arreglo(e):
    """Un evento de «arreglos» escrito al estilo antiguo ({key: ...}) -> evento de sistema ({notas: [...]})."""
    e = dict(e)
    if 'key' in e:
        e['notas'] = [e.pop('key')]
    return e

DUR = {'w': 4.0, 'h': 2.0, 'q': 1.0, '8': 0.5, '16': 0.25, '32': 0.125}

def stream_manual(m):
    """Una obra escrita a mano (sin MIDI): «compases» = [[{key, d, puntillo?} | {d, silencio}]] de la melodía y
    «bajo» = [[nota, nota…] por compás, cada una de igual duración] (p. ej. "d/3"). Devuelve un Score de dos partes."""
    sc, mel, baj, t = m21.stream.Score(), m21.stream.Part(), m21.stream.Part(), 0.0
    for c, bajos in zip(m['compases'], m['bajo']):
        t0 = t
        for e in c:
            ql = DUR[e['d']] * (1.5 if e.get('puntillo') else 1)
            if not e.get('silencio'):
                n = m21.note.Note(e['key'].replace('/', '').replace('b', '-', 1) if len(e['key'].split('/')[0]) > 1 else e['key'].replace('/', ''), quarterLength=ql)
                mel.insert(t, n)
            t += ql
        paso = (t - t0) / len(bajos)
        for i, nb in enumerate(bajos):
            if nb:
                baj.insert(t0 + i * paso, m21.note.Note(nb.replace('/', ''), quarterLength=paso))
    sc.insert(0, mel); sc.insert(0, baj)
    return sc

def construir(id_):
    o = SPEC[id_]
    datos = {k: o[k] for k in ('titulo', 'autor', 'fuente', 'licencia', 'titulo_en', 'autor_en', 'fuente_en', 'licencia_en', 'grabada') if k in o}
    datos.update({'id': id_, 'secciones': [], 'todaLaObra': o.get('todaLaObra', True)})
    if 'movimientos' in o:   # suite: una sección por movimiento, cada uno con su MIDI
        datos['movs'] = {}
        for sec in o['secciones']:
            mv = o['movimientos'][sec['id']]
            s = parsear(mv['midi'], False)
            rej = Rejilla(mv['compas'][0] * 4.0 / mv['compas'][1], mv.get('anacrusa', 0), mv.get('cortos'))
            # el audio: el movimiento ENTERO con sus repeticiones y sus adornos tocados (MIDI de tools/gen-formas-ly.py), como la partitura
            desp = os.path.join(RAIZ, 'tools', 'formas', 'audio', '%s-%s.mid' % (id_, sec['id']))
            ev, tot = audio(parsear(desp, False) if os.path.exists(desp) else s)
            if os.path.exists(desp): ev = con_pedal(ev, desp)
            fin = tot if os.path.exists(desp) else rej.fin(mv['oirHasta'])
            sg = os.path.join(RAIZ, 'tools', 'formas', 'pos', '%s-%s.segs.json' % (id_, sec['id']))
            if os.path.exists(sg) and os.path.exists(desp):
                desp_seg = json.load(open(sg))
                if not (-0.01 < tot - (desp_seg[-1][0] + desp_seg[-1][2]) < rej.L + 0.01):   # (articulate puede dejar un compás de silencio al final: V. V de K. 331)
                    raise SystemExit('%s %s: los trozos del audio (%s) no suman lo que dura el MIDI (%s)' % (id_, sec['id'], desp_seg[-1][0] + desp_seg[-1][2], tot))
            else:
                desp_seg = None
            datos['movs'][sec['id']] = {'desp': desp_seg, 'audio': [e for e in ev if e[1] < fin - EPS], 'total': fin, 'compas': mv['compas'], 'armadura': mv['armadura'],
                                        'bpm': mv['bpm'], 'anacrusa': rej.A, 'muestra': piano(s, rej, mv['muestra'][0], mv['muestra'][1], mv.get('pulso', 1.0)),
                                        '_claves': mv.get('claves')}
            datos['secciones'].append({k: sec[k] for k in sec})
    else:
        s = stream_manual(o['manual']) if 'manual' in o else parsear(o['midi'], False)
        rej = Rejilla(o['compas'][0] * 4.0 / o['compas'][1], o.get('anacrusa', 0), o.get('cortos'))
        # el audio con los adornos tocados (MIDI de tools/gen-formas-ly.py con articulate.ly, misma rejilla que el de Mutopia)
        # el audio con los adornos tocados (MIDI de tools/gen-formas-ly.py con articulate.ly), que ya viene con las repeticiones
        # desplegadas: los tramos del recorrido (en el orden en que suenan) van uno detrás de otro
        art = os.path.join(RAIZ, 'tools', 'formas', 'audio', id_ + '.mid')
        ev0, tot0 = audio(s)
        # un 4.º valor en una entrada del recorrido = la duración exacta del tramo en negras (cuando la sección acaba a mitad de compás y
        # lo que sigue es la anacrusa de la siguiente: la rejilla del MIDI de Mutopia no lo sabe, el audio con adornos sí)
        tramos = [(r[0],) + ((rej.tramo(r[1], r[2])[0], rej.tramo(r[1], r[2])[0] + r[3]) if len(r) > 3 else rej.tramo(r[1], r[2])) for r in o['recorrido']]
        tramos = [(r[0], i0, i1 if len(r) > 3 else min(i1, tot0)) for r, (_, i0, i1) in zip(o['recorrido'], tramos)]
        datos['recorrido'] = []
        if os.path.exists(art):
            ev, tot = audio(parsear(art, False))
            ev = con_pedal(ev, art)
            seguido = sum(i1 - i0 for (_, i0, i1) in tramos)
            # (puede acabar un poco antes: el silencio final del último compás no cuenta en el MIDI; nunca más de un compás)
            if not (-0.01 < seguido - tot < rej.L):
                raise SystemExit('%s: el MIDI con adornos dura %s negras y el recorrido %s: revisa el recorrido' % (id_, tot, seguido))
            pos = 0.0
            for (sid, i0, i1) in tramos:
                datos['recorrido'].append([sid, round(pos, 4), round(min(pos + i1 - i0, tot), 4)]); pos += i1 - i0
        else:
            ev, tot = ev0, tot0
            datos['recorrido'] = [[sid, round(i0, 4), round(i1, 4)] for (sid, i0, i1) in tramos]
        sg = os.path.join(RAIZ, 'tools', 'formas', 'pos', id_ + '.segs.json')
        if os.path.exists(sg) and os.path.exists(art):
            datos['desp'] = json.load(open(sg))
            if abs(datos['desp'][-1][0] + datos['desp'][-1][2] - tot) > rej.L:
                raise SystemExit('%s: los trozos del audio (%s) no suman lo que dura el MIDI (%s)' % (id_, datos['desp'][-1][0] + datos['desp'][-1][2], tot))
        datos.update({'audio': ev, 'total': tot, 'bpm': o['bpm'], 'compas': o['compas'], 'armadura': o['armadura']})
        for sec in o['secciones']:
            d = {k: sec[k] for k in sec if k not in ('muestra', 'parte', 'clave', 'claves', 'deletreo')}
            a, b = sec['muestra']
            d['melodia'] = piano(s, rej, a, b, o.get('pulso', 1.0))
            d['_claves'] = sec.get('claves')
            d['armadura'] = sec.get('armadura', o['armadura'])
            d['numeroDe'] = sec.get('numeroDe', a)   # número de compás de la PARTITURA del primer compás de la muestra
            datos['secciones'].append(d)
    # cada muestra: [(id de sección, compases, dónde van las claves, deletreo propio)]
    muestras = [(x['id'], x['melodia'], x, None) for x in datos['secciones'] if 'melodia' in x] +                [(k, m_['muestra'], m_, o['movimientos'][k].get('deletreo')) for k, m_ in datos.get('movs', {}).items()]
    # arreglos: un compás de una mano reescrito a mano («ev»: una capa; «capas»: dos voces), cotejado con el PDF
    for ar in o.get('arreglos', []):
        destino = next(m for (i, m, _, _) in muestras if i == ar['seccion'])
        for c in destino:
            if c['n'] == ar['compas']:
                c['p'][ar.get('mano', 0)] = [[ev_arreglo(e) for e in capa] for capa in (ar['capas'] if 'capas' in ar else [ar['ev']])]; break
        else:
            raise SystemExit('%s: arreglo para un compás que no está en la muestra: %s' % (id_, ar))
    # una ligadura que sale del último compás de la muestra (o entra en el primero) no tiene con qué unirse: fuera
    def sin_ligadura(e, quita):
        cambia = {'i': None, 'm': 't'} if quita == 'sale' else {'t': None, 'm': 'i'}
        for campo in ('union',):
            if e.get(campo) in cambia:
                if cambia[e[campo]]: e[campo] = cambia[e[campo]]
                else: del e[campo]
        if 'uniones' in e:
            e['uniones'] = [cambia.get(u, u) if u in cambia else u for u in e['uniones']]
            if not any(e['uniones']): del e['uniones']
    for (_, comp, _, _) in muestras:
        for c, quita in ((comp[-1], 'sale'), (comp[0], 'entra')):
            for mano in c['p']:
                for capa in mano:
                    for e in capa: sin_ligadura(e, quita)
    # ortografía: el MIDI no distingue enarmónicos (p. ej. «deletreo»: {"eb/5": "d#/5"} donde la partitura escribe Re sostenido)
    for (sid, comp, dueno, propio) in muestras:
        tabla = dict(o.get('deletreo', {}), **(propio or {}))
        for x in o.get('secciones', []):   # y el de la sección
            if x['id'] == sid and x.get('deletreo'): tabla.update(x['deletreo'])
        for c in comp:
            for mano in c['p']:
                for capa in mano:
                    for e in capa:
                        if 'notas' in e:
                            e['notas'] = [tabla.get(x, x) for x in e['notas']]
        dueno['claves'] = dueno.pop('_claves') or claves_de(comp)
    # la partitura ORIGINAL de cada sección, dibujada con LilyPond desde el .ly de la edición (tools/gen-formas-ly.py): si existe, el
    # mapa la enseña en vez del dibujo reconstruido desde el MIDI. Se guarda su tamaño (mm) para reservar el hueco sin saltos.
    for x in datos['secciones']:
        base = os.path.join(RAIZ, 'assets', 'img', 'formas', '%s-%s' % (id_, x['id']))
        if os.path.exists(base + '.svg') and os.path.exists(base + '-m.svg'):
            medida = lambda f: [round(float(v), 1) for v in re.search(r'width="([\d.]+)mm" height="([\d.]+)mm"', open(f, encoding='utf-8').read(2000)).groups()]
            x['partitura'] = {'img': '/assets/img/formas/%s-%s' % (id_, x['id']), 'a': medida(base + '.svg'), 'm': medida(base + '-m.svg')}
            # dónde está cada nota en el SVG (cursor del audio): tools/gen-formas-ly.py
            pa, pm = [os.path.join(RAIZ, 'tools', 'formas', 'pos', '%s-%s%s.json' % (id_, x['id'], s)) for s in ('', '-m')]
            if os.path.exists(pa) and os.path.exists(pm):
                x['partitura']['pos'] = {'a': json.load(open(pa)), 'm': json.load(open(pm))}
            # con la partitura original, el dibujo reconstruido desde el MIDI ya no se usa: fuera de los datos (pesan menos)
            x.pop('melodia', None)
            if 'movs' in datos and x['id'] in datos['movs']:
                datos['movs'][x['id']].pop('muestra', None)
    malos = ['%s c.%d' % (i, c['n']) for (i, comp, dueno, _) in muestras if 'partitura' not in dueno for c in comp if any(e.get('d') == '?' for mano in c['p'] for capa in mano for e in capa)]
    if malos and not os.environ.get('VER'):
        raise SystemExit('%s: compases con figuras que no se pueden escribir (van a «arreglos», comprobando el PDF): %s' % (id_, malos))
    os.makedirs(SALIDA, exist_ok=True)
    js = '/* GENERADO por tools/gen-formas.py (%s, %s): no editar a mano. */\n(window.tmFormas = window.tmFormas || {})[%s] = %s;\n' % (
        o['titulo'], o.get('fuente', ''), json.dumps(id_), json.dumps(datos, ensure_ascii=False, separators=(',', ':')))
    with open(os.path.join(SALIDA, id_ + '.js'), 'w', encoding='utf-8') as f:
        f.write(js)
    print('%-16s %6.1f KB  secciones: %s' % (id_, len(js.encode('utf-8')) / 1024, ', '.join(x['etiqueta'] for x in o['secciones'])))
    return datos

def texto_ev(e):
    if e.get('mrest'): s = 'R'
    elif e.get('silencio'): s = 'r'
    elif e.get('espacio'): s = '_'
    else: s = '+'.join(e.get('notas', ['?']))
    return s + ':' + e['d'] + ('.' if e.get('puntillo') else '') + ('~' + e['union'] if 'union' in e else '') + ('[%d]' % e['barra'] if 'barra' in e else '') + ('(g)' if e.get('gracia') else '')

if __name__ == '__main__':
    for i in (sys.argv[1:] or list(SPEC.keys())):
        d = construir(i)
        if os.environ.get('VER'):
            for x in d['secciones']:
                mel = x.get('melodia') or d['movs'][x['id']]['muestra']
                cl = x.get('claves') or d['movs'][x['id']]['claves']
                print(' ', x['id'], 'claves', cl)
                for c in mel:
                    for m, mano in enumerate(c['p']):
                        for ci, capa in enumerate(mano):
                            print('   %3d %s%s  %s' % (c['n'], 'DI'[m], ci + 1, ' '.join(texto_ev(e) for e in capa)))
