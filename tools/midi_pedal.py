"""Pedal de resonancia (controlador 64) de un MIDI, en negras: [(baja, sube)]. Lo escribe LilyPond con \sustainOn/\sustainOff."""
import struct

def intervalos(ruta):
    b = open(ruta, 'rb').read()
    ppq = struct.unpack('>H', b[12:14])[0]
    pos, ntr, out = 14, struct.unpack('>H', b[10:12])[0], []
    for _ in range(ntr):
        assert b[pos:pos + 4] == b'MTrk'
        n = struct.unpack('>I', b[pos + 4:pos + 8])[0]
        i, fin, t, run, abajo = pos + 8, pos + 8 + n, 0, 0, None
        def vlq():
            nonlocal i
            v = 0
            while True:
                c = b[i]; i += 1; v = (v << 7) | (c & 0x7f)
                if not c & 0x80: return v
        while i < fin:
            t += vlq()
            s = b[i]
            if s == 0xff:
                i += 2; l = vlq(); i += l; continue
            if s in (0xf0, 0xf7):
                l = vlq(); i += l; continue
            if s & 0x80: run = s; i += 1
            tipo = run & 0xf0
            dato = 1 if tipo in (0xc0, 0xd0) else 2
            d = b[i:i + dato]; i += dato
            if tipo == 0xb0 and d[0] == 64:
                if d[1] >= 64 and abajo is None: abajo = t / ppq
                elif d[1] < 64 and abajo is not None: out.append((abajo, t / ppq)); abajo = None
        if abajo is not None: out.append((abajo, t / ppq))
        pos = fin
    return sorted(out)
