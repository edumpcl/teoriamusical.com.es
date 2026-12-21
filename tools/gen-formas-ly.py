#!/usr/bin/env python3
"""Fragmentos de partitura de los mapas formales, dibujados con LilyPond a partir del .ly ORIGINAL de la edicion de Mutopia
(la misma fuente que sus PDF): se respeta la notacion tal cual (voces, claves, adornos, matices, ligaduras, numeracion).

Para cada seccion de tools/formas/obras.json con «ly»: [desde, hasta] (compases con la numeracion impresa de la partitura) escribe
  assets/img/formas/<obra>-<seccion>.svg     (4 compases por linea, para pantallas anchas)
  assets/img/formas/<obra>-<seccion>-m.svg   (2 compases por linea, para el movil)
El audio sigue saliendo del MIDI (tools/gen-formas.py).

Fuentes .ly en FORMAS_LY (por defecto tools/formas/ly, copiados tal cual de Mutopia); LilyPond en LILYPOND (por defecto ~/tools/lilypond-2.24.4).
Uso: python tools/gen-formas-ly.py [obra ...]
"""
import json, os, re, shutil, subprocess, sys, tempfile

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SPEC = json.load(open(os.path.join(RAIZ, 'tools', 'formas', 'obras.json'), encoding='utf-8'))
LYSRC = os.environ.get('FORMAS_LY', os.path.join(RAIZ, 'tools', 'formas', 'ly'))   # los .ly de Mutopia (fuente de la notación)
LP = os.environ.get('LILYPOND', os.path.join(os.path.expanduser('~'), 'tools', 'lilypond-2.24.4'))
LILYPOND = os.path.join(LP, 'bin', 'lilypond.exe' if os.name == 'nt' else 'lilypond')
CONVERT = [os.path.join(LP, 'bin', 'python.exe' if os.name == 'nt' else 'python3'), os.path.join(LP, 'bin', 'convert-ly.py')]
EXTRACTO = os.path.join(RAIZ, 'tools', 'formas', 'extracto.ily')
SALIDA = os.path.join(RAIZ, 'assets', 'img', 'formas')
POS = os.path.join(RAIZ, 'tools', 'formas', 'pos')   # posiciones de las notas en cada SVG y trozos del audio (cursor)
AUDIO = os.path.join(RAIZ, 'tools', 'formas', 'audio')   # MIDI del audio con los adornos tocados (y, en movimientos enteros, las repeticiones)


def bloque(t, i, abre='{', cierra='}'):
    """Final (exclusivo) del bloque que abre en t[i]."""
    n, j = 0, i
    while j < len(t):
        if t.startswith(abre, j): n += 1; j += len(abre); continue
        if t.startswith(cierra, j):
            n -= 1; j += len(cierra)
            if n == 0: return j
            continue
        if t[j] == '"':   # cadenas: no cuentan
            j = t.index('"', j + 1) + 1; continue
        j += 1
    raise ValueError('bloque sin cerrar')


def sin_comentarios(t):
    t = re.sub(r'%\{.*?%\}', '', t, flags=re.S)
    return re.sub(r'(?<!\\)%[^\n]*', '', t)


def preparar(src, indice_score, desde, hasta, cada, fin=None, segs=False):
    """El .ly original con: sin \\header (titulos), solo el \\score de partitura (no los de solo MIDI) y, en su \\layout, el engraver
    que deja ver los compases desde..hasta con un salto de linea cada «cada» compases. «desde» y «hasta» pueden ser [compás, "n/d"]:
    empezar o acabar en ese punto del compás (en redondas desde la barra), p. ej. donde una doble barra parte el compás y lo que
    sigue es la anacrusa de la sección siguiente."""
    (desde, dpos), (hasta, hpos) = [(x[0], x[1]) if isinstance(x, list) else (x, None) for x in (desde, hasta)]
    t = sin_comentarios(src)
    # los saltos de línea y de página de la edición (pensados para su A4) fuera: los pone el engraver
    t = re.sub(r'\\(break|pageBreak|noPageBreak|pageTurn)\b', ' ', t)
    # los matices recolocados a mano para la página de la edición (extra-offset) caen encima de las notas con otra maquetación:
    # que los coloque LilyPond
    # (desplazamiento a cero en vez de borrar: a veces el ajuste está dentro de una definición, posDynTxt = \once \override …)
    t = re.sub(r"(\\override\s+DynamicText[.\s#']*extra-offset\s*=\s*)#'\([^)]*\)", r"\1#'(0 . 0)", t)
    # el nombre a la izquierda del sistema («8.» = número de la pieza en el álbum) no tiene sentido en un fragmento
    while True:
        m = re.search(r'\\set\s+[\w.]*[iI]nstrumentName\s*=\s*', t)
        if not m: break
        cierre = m.end()
        if t.startswith('\\markup', cierre):
            cierre = bloque(t, t.index('{', cierre))
        elif t[cierre] in '#"':
            cierre = t.index('"', t.index('"', cierre) + 1) + 1
        t = t[:m.start()] + t[cierre:]
    # fuera las cabeceras (titulos, pie de Mutopia): el extracto es solo musica
    while True:
        m = re.search(r'\\header\s*\{', t)
        if not m: break
        t = t[:m.start()] + t[bloque(t, m.end() - 1):]
    # los \score: se queda el que se pide (contando solo los que tienen \layout o no tienen \midi)
    scores = []
    for m in re.finditer(r'\\score\s*\{', t):
        scores.append((m.start(), bloque(t, m.end() - 1)))
    de_partitura = [(a, b) for (a, b) in scores if '\\layout' in t[a:b] or '\\midi' not in t[a:b]]
    a, b = de_partitura[indice_score]
    sc = t[a:b]
    sc = re.sub(r'\\midi\s*\{', lambda m: '\\midi {', sc)
    # sin \midi (no hace falta) y con nuestro \layout
    while True:
        m = re.search(r'\\midi\s*\{', sc)
        if not m: break
        sc = sc[:m.start()] + sc[bloque(sc, m.end() - 1):]
    # (un segundo \layout haría un segundo dibujo: el engraver va DENTRO del \layout que ya tenga el \score)
    # líneas con el mismo número de compases (como mucho «cada»; la anacrusa va con la primera): 6 compases de 4 en 4 -> 3 + 3
    primero = max(desde + (1 if dpos else 0), 1)
    n = hasta - primero + 1
    lineas = -(-n // cada)
    saltos, pos = [], primero
    for k in range(lineas - 1):
        pos += -(-(n - (pos - primero)) // (lineas - k))
        saltos.append(pos)
    # sin dibujar desde el principio, salvo que el fragmento empiece en el primer compás (el engraver aún no ha actuado en el instante 0);
    # sin la «…» (StaffEllipsis) que LilyPond 2.24 pone donde se salta música; número de compás al empezar cada línea, salvo la
    # primera de la obra (como en la edición)
    visible = '#(lambda (b mp) (> b 1))' if desde <= 1 and not dpos else '#all-bar-numbers-visible'
    momento = '(ly:make-moment %s)' % fin if fin else '#f'
    mom = lambda f: '(ly:make-moment %s)' % f if f else '#f'
    ctx = ("\\context { \\Score \\consists #(rango-engraver %d %s %d %s '(%s) %s) skipTypesetting = %s barNumberVisibility = %s "
           '\\override BarNumber.break-visibility = ##(#f #f #t) } '
           # aire entre los dos pentagramas del piano
           "\\context { \\PianoStaff \\override StaffGrouper.staff-staff-spacing = #'((basic-distance . 14) (minimum-distance . 11) (padding . 4) (stretchability . 0)) } "
           '\\context { \\Staff \\remove Skip_typesetting_engraver \\consists #(fin-pentagrama-engraver %s) }'
           % (desde, mom(dpos), hasta, mom(hpos), ' '.join(map(str, saltos)), momento, '##f' if desde <= 1 and not dpos else '##t', visible, momento))
    m = re.search(r'\\layout\s*\{', sc)
    if m:
        sc = sc[:m.end()] + ' ' + ctx + ' ' + sc[m.end():]
    else:
        sc = sc[:-1] + '\\layout { ' + ctx + ' } }'
    if segs:   # \logSeg anota (extracto.ily) los trozos de música en el orden en que suenan con las repeticiones
        sc = sc[:sc.index('{') + 1] + ' \\logSeg ' + sc[sc.index('{') + 1:]
    # 2.ª pasada: la música del \score (lo que hay antes de su \layout) acaba donde acaba el fragmento
    # (con \showFirstLength, el mecanismo del propio LilyPond: la partitura se corta ahí)
    corte = ''
    # los otros \score fuera; \book, si lo hay, se mantiene (solo envuelve)
    otros = [(x, y) for (x, y) in scores if (x, y) != (a, b)]
    partes, pos = [], 0
    for (x, y) in sorted(otros + [(a, b)]):
        partes.append(t[pos:x]); partes.append(sc if (x, y) == (a, b) else ''); pos = y
    partes.append(t[pos:])
    t = ''.join(partes)
    return '\\include "%s"\n' % EXTRACTO.replace('\\', '/') + corte + t + '\n\\header { tagline = ##f }\n'


def convertir(ruta):
    """El .ly actualizado a la sintaxis de esta version de LilyPond (convert-ly), en cache junto al original."""
    dest = ruta[:-3] + '.2-24.ly'
    if not os.path.exists(dest) or os.path.getmtime(dest) < os.path.getmtime(ruta):
        r = subprocess.run(CONVERT + [ruta], capture_output=True, encoding='utf-8', errors='replace')
        if not r.stdout.strip():
            raise SystemExit('convert-ly no ha podido con %s:\n%s' % (ruta, r.stderr[-2000:]))
        open(dest, 'w', encoding='utf-8').write(r.stdout)
    return open(dest, encoding='utf-8').read()


def lilypond(texto, destino):
    """Dibuja un .ly (texto) y devuelve (svg recortado o None, stderr)."""
    with tempfile.TemporaryDirectory() as d:
        f = os.path.join(d, 'x.ly')
        open(f, 'w', encoding='utf-8').write(texto)
        r = subprocess.run([LILYPOND, '-dbackend=svg', '-dcrop', '-dno-point-and-click', '-o', os.path.join(d, 'x'), f],
                           capture_output=True, text=True, encoding='utf-8', errors='replace')
        svg = os.path.join(d, 'x.cropped.svg')
        if not os.path.exists(svg):
            fallo = os.path.join(tempfile.gettempdir(), os.path.basename(destino) + '.ly')
            open(fallo, 'w', encoding='utf-8').write(texto)
            raise SystemExit('LilyPond no ha dibujado %s (el .ly en %s):\n%s' % (destino, fallo, r.stderr[-3000:]))
        return open(svg, encoding='utf-8').read(), r.stderr


def dibujar(src, indice_score, desde, hasta, cada, ancho_mm, destino):
    # el ancho de línea va DELANTE de la partitura: un \book (Clementi) se queda con el \paper vigente cuando se lee
    # (y el papel más ancho que la línea, que si no el A4 la recorta); si hay \book, también dentro de él
    def con_papel(texto):
        # con aire entre sistemas (en pantalla, apretados se leen mal); se repite al FINAL (del archivo y del \book) para mandar
        # sobre el \paper de la edición
        papel = ('\\paper { paper-width = %s\\mm line-width = %s\\mm '
                 "system-system-spacing = #'((basic-distance . 20) (minimum-distance . 16) (padding . 6) (stretchability . 0)) }\n"
                 % (ancho_mm + 20, ancho_mm))
        i = texto.index('\n') + 1
        texto = texto[:i] + papel + texto[i:]
        m = re.search(r'\\book\s*\{', texto)
        if m:
            fin_libro = bloque(texto, m.end() - 1) - 1
            texto = texto[:m.end()] + '\n' + papel + texto[m.end():fin_libro] + '\n' + papel + texto[fin_libro:]
        return texto + '\n' + papel
    # 1.ª pasada: dónde empieza el compás siguiente al fragmento; 2.ª: la música cortada ahí (barras del último compás cerradas)
    svg, err = lilypond(con_papel(preparar(src, indice_score, desde, hasta, cada)), destino)
    m = re.search(r'FIN-FRAGMENTO (\d+)/(\d+)', err)
    if m:
        texto = con_papel(preparar(src, indice_score, desde, hasta, cada, fin=m.group(1) + '/' + m.group(2)))
        try:
            svg, err = lilypond(texto, destino)
        except SystemExit:
            # alguna obra (la Allemande) se cuelga si se quita el dibujo a un objeto del que dependen otros: se hace transparente
            svg, err = lilypond('#(define ocultar-transparente #t)\n' + texto, destino)
    propios = [l for l in err.splitlines() if 'extracto.ily' in l and 'error' in l]
    if propios:   # un error en NUESTRO código de extractos no se deja pasar (LilyPond sigue y dibuja algo, pero mal)
        raise SystemExit('Error en tools/formas/extracto.ily:\n' + '\n'.join(propios[:5]))
    avisos = [l for l in err.splitlines() if 'warning' in l.lower() or 'error' in l.lower() or 'advertencia' in l.lower()]
    os.makedirs(os.path.dirname(destino), exist_ok=True)
    open(destino, 'w', encoding='utf-8').write(svg)
    return avisos


def ultimo_compas(src, indice_score, desde):
    """Número (impreso) del último compás de la obra: una pasada de prueba sin final que anota cada compás."""
    _, err = lilypond(preparar(src, indice_score, desde, 99999, 99999), 'prueba')
    return max(int(x) for x in re.findall(r'COMPAS-ACTUAL (\d+)', err))


def segmentos(src, indice_score):
    r"""[[inicio_sonando, inicio_en_la_partitura, largo]] en negras: cómo el audio (con las repeticiones desplegadas) recorre la partitura
    (que se dibuja una vez). Lo anota \logSeg (extracto.ily)."""
    _, err = lilypond(preparar(src, indice_score, 1, 99999, 99999, segs=True), 'segmentos')
    seg = []
    for a, b, c, d in re.findall(r'SEG (\d+)/(\d+) (\d+)/(\d+)', err):
        ini, largo = 4.0 * int(a) / int(b), 4.0 * int(c) / int(d)
        if seg and abs(seg[-1][1] + seg[-1][2] - ini) < 1e-9:
            seg[-1][2] += largo
        else:
            seg.append([None, ini, largo])
    u = 0.0
    for s in seg:
        s[0] = u; u += s[2]
    if not seg:
        raise SystemExit('LilyPond no ha dado los trozos (SEG):\n' + err[-1500:])
    return [[round(x, 4) for x in s] for s in seg]


def posiciones(svg, por=2):
    """Dónde está cada nota en el SVG (para el cursor del audio): {vb: [x, y, ancho, alto], sis: [[arriba, abajo]], n: [[tiempo en
    negras desde el principio de la obra, x, sistema]]}, en unidades del viewBox. Los pentagramas se agrupan de «por» en «por»
    (2 = piano; 4 = coro a cuatro voces, «pentagramas» en obras.json)."""
    vb = [float(v) for v in re.search(r'viewBox="([^"]+)"', svg).group(1).split()]
    # líneas de pentagrama = líneas largas (las adicionales de las notas son cortas); el primer sistema puede ir con sangría
    ys = sorted({float(y) for y, x2 in re.findall(r'<g transform="translate\([-\d.]+, ([-\d.]+)\)">\s*<line [^>]*x1="0\.0\d+"[^>]*x2="([-\d.]+)"', svg) if float(x2) > 8})
    # líneas de pentagrama -> pentagramas (grupos de líneas a ~1 de distancia) -> sistemas (de 2 en 2)
    pent, cur = [], [ys[0]]
    for y in ys[1:]:
        if y - cur[-1] < 1.6: cur.append(y)
        else: pent.append((cur[0], cur[-1])); cur = [y]
    pent.append((cur[0], cur[-1]))
    sis = [[pent[i][0], pent[i + por - 1][1]] for i in range(0, len(pent) - por + 1, por)]
    lim = [(sis[k][1] + sis[k + 1][0]) / 2 for k in range(len(sis) - 1)]
    # el sistema de cada instante NO se saca de la altura (con líneas adicionales una nota se sale de su sistema y entre sistemas casi no hay
    # hueco): las notas de un mismo instante están en la misma columna, así que en orden de tiempo la x crece dentro de un sistema y
    # vuelve atrás al empezar el siguiente
    xmin = {}
    for a, b, x, y in re.findall(r'<g data-t="(\d+)/(\d+)">\s*<g transform="translate\(([-\d.]+), ([-\d.]+)\)">', svg):
        k = round(4.0 * int(a) / int(b), 4)
        xmin[k] = min(xmin.get(k, 1e9), float(x))
    n, s, previa = [], 0, None
    for k in sorted(xmin):
        if previa is not None and xmin[k] < previa - 4.0:
            s += 1
        previa = xmin[k]
        n.append([k, round(xmin[k] + 0.55, 2), min(s, len(sis) - 1)])
    if s + 1 != len(sis):
        raise SystemExit('posiciones: %d sistemas por las notas y %d por los pentagramas' % (s + 1, len(sis)))
    return {'vb': [round(v, 3) for v in vb], 'sis': [[round(a - 2.2, 2), round(b + 2.2, 2)] for a, b in sis], 'n': n}


def midi_audio(src, destino, desplegar, apoyaturas=False, legato=()):
    r"""El MIDI del audio, hecho por LilyPond desde el mismo .ly con \articulate (articulate.ly, que trae LilyPond): los adornos
    escritos (trinos, mordentes, grupetos, apoyaturas) suenan como notas, y picados y ligaduras se notan en la duración.
    Con «desplegar», además \unfoldRepeats (movimientos enteros: el audio toca las repeticiones como se leen). Sin desplegar,
    el MIDI sigue el orden de la partitura como el de Mutopia (los «recorrido» de obras.json cuentan sobre esa rejilla).
    Se usa el \score que tiene \midi (sin su \layout); si no hay ninguno, el de la partitura con un \midi añadido."""
    t = sin_comentarios(src)
    scores = [(m.start(), bloque(t, m.end() - 1)) for m in re.finditer(r'\\score\s*\{', t)]
    a, b = next(((x, y) for (x, y) in scores if '\\midi' in t[x:y]), scores[0])
    sc = t[a:b]
    while True:
        m = re.search(r'\\layout\s*\{', sc)
        if not m: break
        sc = sc[:m.start()] + sc[bloque(sc, m.end() - 1):]
    if '\\midi' not in sc:
        sc = sc[:-1] + ' \\midi { } }'
    if '\\sustainOn' in t:   # el pedal escrito pasa al MIDI (controlador 64); gen-formas.py alarga las notas con él
        sc = re.sub(r'\\midi\s*\{', lambda m: m.group(0) + ' \\context { \\Dynamics \\consists "Staff_performer" \\consists "Piano_pedal_performer" } '
                    '\\context { \\Staff \\consists "Piano_pedal_performer" } ', sc, count=1)
    if not desplegar:   # el recorrido cuenta sobre la rejilla SIN desplegar (como el MIDI de Mutopia)
        sc = sc.replace('\\unfoldRepeats', ' ')
    i = sc.index('{') + 1
    if legato:
        # el original escribe «legato» (texto) en un pentagrama sin ligaduras: articulate acorta las notas sueltas (7/8) y sonaría
        # picado. Cada pentagrama se articula por separado, y los de «legato» con las notas enteras (los picados siguen picados)
        cambios = []
        for m in re.finditer(r'\\context\s+Staff\s*=\s*"(\w+)"\s*\{', sc):
            fin = bloque(sc, m.end() - 1)
            cambios.append((m.end(), fin - 1, '\\legatoArt' if m.group(1) in legato else '\\articulate'))
        if not cambios:
            raise SystemExit('no hay pentagramas para articular por separado en %s' % destino)
        for (x, y, f) in reversed(cambios):
            sc = sc[:x] + ' ' + f + ' { ' + sc[x:y] + ' } ' + sc[y:]
        sc = sc[:i] + ('' if (not desplegar or '\\unfoldRepeats' in sc) else ' \\unfoldRepeats ') + sc[i:]
    else:
        sc = sc[:i] + ' \\articulate ' + ('' if (not desplegar or '\\unfoldRepeats' in sc) else '\\unfoldRepeats ') + sc[i:]
    partes, pos = [], 0
    for (x, y) in scores:
        partes.append(t[pos:x]); partes.append(sc if (x, y) == (a, b) else ''); pos = y
    partes.append(t[pos:])
    texto = ''.join(partes)
    if apoyaturas:
        # práctica barroca y clásica: la notita sola delante de una nota es una apoyatura EN la parte, que le quita la mitad del
        # valor (un tercio si tiene puntillo): articulate.ly lo hace con \appoggiatura (con \grace sonaría corta y antes de la parte).
        # En todo el archivo: la música suele estar en variables fuera del \score
        texto = re.sub(r'\\grace(\s+)(?=[a-g])', lambda m: '\\appoggiatura' + m.group(1), texto)
    # articulate.ly después de la línea \version
    k = texto.index('\n') + 1 if texto.lstrip().startswith('\\version') else 0
    legatoArt = ("legatoArt = #(define-music-function (m) (ly:music?) (let ((antes ac:normalFactor)) "
                 "(set! ac:normalFactor '(1 . 1)) (let ((r (ac:articulate-music m))) (set! ac:normalFactor antes) r)))\n"
                 if legato else '')
    texto = texto[:k] + '\\include "articulate.ly"\n' + legatoArt + texto[k:]
    with tempfile.TemporaryDirectory() as d:
        f = os.path.join(d, 'x.ly')
        open(f, 'w', encoding='utf-8').write(texto)
        r = subprocess.run([LILYPOND, '-o', os.path.join(d, 'x'), f], capture_output=True, text=True, encoding='utf-8', errors='replace')
        hecho = [os.path.join(d, n) for n in os.listdir(d) if n.endswith(('.mid', '.midi'))]
        if not hecho:
            raise SystemExit('LilyPond no ha hecho el MIDI de %s:\n%s' % (destino, r.stderr[-2000:]))
        os.makedirs(os.path.dirname(destino), exist_ok=True)
        shutil.copy(hecho[0], destino)


def obra(id_):
    o = SPEC[id_]
    hechos = []
    for sec in o['secciones']:
        mv = o.get('movimientos', {}).get(sec['id'], {})
        ly = sec.get('ly') or mv.get('ly')
        fuente = mv.get('lyFuente') or o.get('lyFuente')
        if not ly or not fuente:
            continue
        src = convertir(os.path.join(LYSRC, fuente))
        if not mv and not hechos:   # obra de una pieza: un MIDI para todo el recorrido
            midi_audio(src, os.path.join(AUDIO, id_ + '.mid'), False, o.get('apoyaturas', False))
            os.makedirs(POS, exist_ok=True)
            json.dump(segmentos(src, mv.get('lyScore', o.get('lyScore', 0))), open(os.path.join(POS, id_ + '.segs.json'), 'w'))
        indice = mv.get('lyScore', o.get('lyScore', 0))
        if ly[1] is None:   # hasta el final: la obra (el movimiento) entera, y su MIDI con las repeticiones desplegadas para el audio
            ly = [ly[0], ultimo_compas(src, indice, ly[0])]
            midi_audio(src, os.path.join(AUDIO, '%s-%s.mid' % (id_, sec['id'])), True, o.get('apoyaturas', False), sec.get('legato', ()))
            os.makedirs(POS, exist_ok=True)
            json.dump(segmentos(src, indice), open(os.path.join(POS, '%s-%s.segs.json' % (id_, sec['id'])), 'w'))
            print('  %s: compases %d-%d' % (sec['id'], ly[0], ly[1]))
        for sufijo, cada, ancho in (('', o.get('cada', [4, 2])[0], 190), ('-m', o.get('cada', [4, 2])[1], 95)):   # compases por línea (obras muy densas: menos)
            dest = os.path.join(SALIDA, '%s-%s%s.svg' % (id_, sec['id'], sufijo))
            avisos = dibujar(src, indice, ly[0], ly[1], cada, ancho, dest)
            hechos.append((os.path.basename(dest), os.path.getsize(dest), avisos))
            pos = posiciones(open(dest, encoding='utf-8').read(), o.get('pentagramas', 2))
            os.makedirs(POS, exist_ok=True)
            json.dump(pos, open(os.path.join(POS, '%s-%s%s.json' % (id_, sec['id'], sufijo)), 'w'), separators=(',', ':'))
    for (n, tam, av) in hechos:
        print('  %-34s %6.1f KB %s' % (n, tam / 1024, ('  AVISOS: ' + ' | '.join(av[:3])) if av else ''))


if __name__ == '__main__':
    for i in (sys.argv[1:] or [k for k in SPEC if SPEC[k].get('lyFuente') or any(m.get('lyFuente') for m in SPEC[k].get('movimientos', {}).values())]):
        print(i)
        obra(i)
