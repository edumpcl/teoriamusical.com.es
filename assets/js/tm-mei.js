/**
 * tm-mei.js — de una descripcion musical (una «fila»: clave, armadura, compas, notas, silencios, barras, grupos de valoracion
 * especial, ligaduras, articulaciones, ornamentos...) a MEI, el formato que lee Verovio.
 *
 * Es el MISMO codigo que usa el generador de imagenes (tools/gen-compases-verovio.js, en Node) y los motores de ejercicios
 * (en el navegador): asi un ejercicio dibuja exactamente lo que ya esta verificado en las imagenes del diccionario.
 * No depende de nada; sirve con require() y como global `tmMEI`.
 *
 * Una nota se escribe 'c/4', 'eb/4', 'f#/5', 'gbb/4'; una figura {key, d:'q', puntillo, barra, plica, acento...} (ver el generador).
 */
(function (raiz, fabrica) {
  if (typeof module === 'object' && module.exports) module.exports = fabrica();
  else raiz.tmMEI = fabrica();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const ESPACIO = 180;   // separacion entre lineas del pentagrama, en las unidades internas de Verovio

const DUR = { w: 64, h: 32, q: 16, 8: 8, 16: 4, 32: 2, 64: 1 };
const DUR_MEI = { w: 1, h: 2, q: 4, 8: 8, 16: 16, 32: 32, 64: 64 };
const LETRAS = ['c', 'd', 'e', 'f', 'g', 'a', 'b'];
const PASO_Y = ESPACIO / 2;
/**
 * Las claves se definen por lo que SON: una clave de Sol en la linea L pone el Sol 4 en esa linea; una de Do, el Do 4; una de Fa, el Fa 3.
 * De ahi sale la nota de la linea inferior (`paso` = octava*7 + letra, con Do = 0), que es contra lo que se mide el dibujo.
 */
const REF_CLAVE = { sol: { shape: 'G', glifo: 'E050', ref: 4 * 7 + 4, texto: 'sol' }, do: { shape: 'C', glifo: 'E05C', ref: 4 * 7, texto: 'do' }, fa: { shape: 'F', glifo: 'E062', ref: 3 * 7 + 3, texto: 'fa' } };
const mkClave = (tipo, linea, nombre) => ({ shape: REF_CLAVE[tipo].shape, line: linea, glifo: REF_CLAVE[tipo].glifo, paso: REF_CLAVE[tipo].ref - 2 * (linea - 1), nombre, tipo });
const CLAVES = {
  sol: mkClave('sol', 2, 'clave de sol'),
  do1: mkClave('do', 1, 'clave de do en primera'), do2: mkClave('do', 2, 'clave de do en segunda'), do3: mkClave('do', 3, 'clave de do en tercera'), do4: mkClave('do', 4, 'clave de do en cuarta'),
  fa3: mkClave('fa', 3, 'clave de fa en tercera'), fa: mkClave('fa', 4, 'clave de fa en cuarta'),
};
CLAVES.tenor = CLAVES.do4;   // nombre antiguo (fagot y contrafagot)
const claveDe = (fila) => CLAVES[fila.clave || 'sol'];
const ACC_MEI = { 1: 's', '-1': 'f', 0: 'n', 2: 'x', '-2': 'ff' };   // OJO: «ss» en MEI son dos sostenidos juntos; el doble sostenido es «x»
const MEI_ACC = { s: 1, f: -1, n: 0, x: 2, ff: -2 };
const ACC_TXT = { 1: '#', '-1': 'b', 0: '', 2: '##', '-2': 'bb' };
const ACC_GLIFO = { 1: 'E262', '-1': 'E260', 0: 'E261', 2: 'E263', '-2': 'E264' };
/** puntillos de una figura: true/1 -> 1, 2 -> doble puntillo */
const PUNTILLOS = (p) => (p === 2 ? 2 : p ? 1 : 0);
const durTotal = (e) => (e.gracia ? 0 : DUR[e.d] * [1, 1.5, 1.75][PUNTILLOS(e.puntillo)]);   // una nota de adorno no ocupa tiempo
/** 'd#/5' -> { letra: 'd', alt: 1, oct: 5 } */
function parseKey(key) {
  const m = /^([a-g])(##|bb|#|b)?\/(\d)$/.exec(key);
  if (!m) throw new Error('nota mal escrita: ' + key);
  return { letra: m[1], alt: { '##': 2, '#': 1, '': 0, b: -1, bb: -2 }[m[2] || ''], oct: Number(m[3]) };
}
const pasoDe = (key) => { const k = parseKey(key); return k.oct * 7 + LETRAS.indexOf(k.letra); };
const ORDEN_SOSTENIDOS = 'fcgdaeb', ORDEN_BEMOLES = 'beadgcf';
/** Alteracion que la armadura da a una letra (+1 sostenido, -1 bemol, 0 ninguna). */
const altArmadura = (n, letra) => (n > 0 && ORDEN_SOSTENIDOS.slice(0, n).includes(letra) ? 1 : n < 0 && ORDEN_BEMOLES.slice(0, -n).includes(letra) ? -1 : 0);
const armaduraMEI = (n) => (n > 0 ? ` key.sig="${n}s"` : n < 0 ? ` key.sig="${-n}f"` : '');
/** Alteracion que se escribe en cada nota (regla del compas: vale hasta la barra). [compas][evento] -> 's' | 'f' | 'n' | null */
function alteraciones(fila) {
  return fila.compases.map((c) => {
    const estado = {};
    return c.map((e) => {
      if (e.silencio || e.espacio) return null;
      const k = parseKey(e.key), id = k.letra + k.oct;
      const vigente = id in estado ? estado[id] : altArmadura(fila.armadura || 0, k.letra);
      const muestra = typeof e.mostrar === 'boolean' ? e.mostrar : (k.alt !== vigente || !!e.becuadro);   // mostrar: el ejercicio decide si lleva signo (si no, la regla del compas)
      estado[id] = k.alt;
      return muestra ? ACC_MEI[k.alt] : null;
    });
  });
}

/** Tresillos, seisillos...: fila.tuplets = [{ c: compas, ini, fin, num, numbase }] (ini..fin = eventos del compas). */
const GLIFO_ARTIC = { acc: { above: 'E4A0', below: 'E4A1' }, stacc: { above: 'E4A2', below: 'E4A3' }, ten: { above: 'E4A4', below: 'E4A5' }, marc: { above: 'E4AC', below: 'E4AD' } };
/** Ornamentos: lo que se escribe en el MEI y el glifo que tiene que salir. */
const ORNA = {
  mordente: { tag: 'mordent', form: 'upper', glifo: 'E56C' },
  'mordente-inf': { tag: 'mordent', form: 'lower', glifo: 'E56D' },
  grupeto: { tag: 'turn', form: 'upper', glifo: 'E567' },
  'grupeto-inf': { tag: 'turn', form: 'lower', glifo: 'E568' },
  'grupeto-inf-raya': { tag: 'turn', form: 'lower', glyphName: 'ornamentTurnSlash', glifo: 'E569' },
  trino: { tag: 'trill', glifo: 'E566' },
};
const ornaMEI = (k) => { const o = ORNA[k]; return `<${o.tag} startid="#@ID@"${o.form ? ` form="${o.form}"` : ''}${o.glyphName ? ` glyph.name="${o.glyphName}" glyph.auth="smufl"` : ''} place="above"/>`; };
const ornaLeida = (tag, form, glyphName) => Object.keys(ORNA).find((k) => ORNA[k].tag === tag && (ORNA[k].form || undefined) === (form || undefined) && (ORNA[k].glyphName || undefined) === (glyphName || undefined)) || ('desconocido:' + tag + ':' + form + ':' + glyphName);
const articDe = (e) => (e.artic ? e.artic : e.acento ? { tipo: 'acc', lugar: 'above' } : null);
const tuplasDe = (fila, c) => (fila.tuplets || []).filter((t) => t.c === c);
const factorEvento = (fila, c, j) => { const t = tuplasDe(fila, c).find((x) => j >= x.ini && j <= x.fin); return t ? t.numbase / t.num : 1; };
const duracionBarra = (fila, c) => Math.round(fila.compases[c].reduce((a, e, j) => a + durTotal(e) * factorEvento(fila, c, j), 0) * 1e6) / 1e6;
/* ---------- MEI ---------- */
function aMEI(fila) {
  let k = 0;
  const acc = alteraciones(fila);
  const ids = {};
  const ornamentos = [];
  const total = fila.num ? fila.num * (64 / fila.den) : null;
  const ms = fila.compases.map((c, i) => {
    const evento = (x, j) => {
      const id = `n${k++}`;
      ids[`${i},${j}`] = id;
      if (x.orna) ornamentos.push({ en: i, txt: ornaMEI(x.orna).replace('@ID@', id) });
      if (x.signo) ornamentos.push({ en: i, txt: `<repeatMark func="${x.signo}" startid="#${id}" place="above"/>` });
      const dur = `dur="${DUR_MEI[x.d]}"${x.puntillo ? ` dots="${PUNTILLOS(x.puntillo)}"` : ''}${x.gracia ? ` grace="${x.gracia}"` : ''}`;
      if (x.espacio) return `<space xml:id="${id}" ${dur}/>`;
      if (x.mrest) return `<mRest xml:id="${id}"${x.color ? ` color="${x.color}"` : ''}/>`;   // silencio de compás entero, centrado   // hueco invisible que ocupa tiempo (el ejercicio lo rellena el alumno)
      if (x.silencio) return `<rest xml:id="${id}" ${dur}${x.color ? ` color="${x.color}"` : ''}/>`;
      const p = parseKey(x.key), a = acc[i][j];
      return `<note xml:id="${id}" pname="${p.letra}" oct="${p.oct}" ${dur}${a ? ` accid="${a}"` : ''}${x.color ? ` color="${x.color}"` : ''}${x.oculta ? ' visible="false"' : ''}${x.plica ? ` stem.dir="${x.plica}"` : ''}${x.union ? ` tie="${x.union}"` : ''}>${articDe(x) ? `<artic artic="${articDe(x).tipo}" place="${articDe(x).lugar}"/>` : ''}</note>`;
    };
    // unidades: un evento suelto o un grupo con barra
    const unidades = [], dentroDeBarra = new Set();
    const abreTupla = (t) => `<tuplet num="${t.num}" numbase="${t.numbase}" num.visible="true" num.place="above" bracket.visible="${t.corchete === false ? 'false' : 'true'}" bracket.place="above">`;
    for (let j = 0; j < c.length;) {
      const e = c[j];
      if (e.barra === undefined) { unidades.push({ ini: j, fin: j, txt: evento(e, j) }); j++; continue; }
      let f = j; const grupo = [];
      while (f < c.length && c[f].barra === e.barra) { grupo.push(evento(c[f], f)); f++; }
      // un tresillo DENTRO del grupo con barra (tresillo de semicorcheas + corchea, dos tresillos con una barra): va dentro del <beam>
      const internas = tuplasDe(fila, i).filter((t) => t.ini >= j && t.fin <= f - 1 && !(t.ini === j && t.fin === f - 1)).sort((a, b) => b.ini - a.ini);
      for (const t of internas) {
        grupo.splice(t.ini - j, t.fin - t.ini + 1, abreTupla(t) + grupo.slice(t.ini - j, t.fin - j + 1).join('') + '</tuplet>');
        dentroDeBarra.add(t);
      }
      unidades.push({ ini: j, fin: f - 1, txt: grupo.length > 1 || internas.length ? `<beam>${grupo.join('')}</beam>` : grupo[0] });
      j = f;
    }
    // tresillos: envuelven las unidades que cubren; no pueden partir un grupo con barra
    let cuerpo = unidades;
    for (const t of tuplasDe(fila, i).filter((x) => !dentroDeBarra.has(x))) {
      const dentro = cuerpo.filter((u) => u.ini >= t.ini && u.fin <= t.fin && !u.envuelto);
      const parte = cuerpo.filter((u) => u.fin >= t.ini && u.ini <= t.fin);
      if (!dentro.length || dentro.length !== parte.length) throw new Error('el grupo de valoracion especial parte un grupo con barra');
      const nuevo = { ini: dentro[0].ini, fin: dentro[dentro.length - 1].fin, txt: abreTupla(t) + dentro.map((u) => u.txt).join('') + '</tuplet>', envuelto: true };
      const pos = cuerpo.indexOf(dentro[0]);
      cuerpo = [...cuerpo.slice(0, pos), nuevo, ...cuerpo.slice(pos + dentro.length)];
    }
    let texto = cuerpo.map((u) => u.txt).join('');
    if (!c.length) texto = '<space dur="1"/>';
    const ultimo = i === fila.compases.length - 1;
    const b = (fila.barras || [])[i] || {};
    const izq = i === 0 && b.ini === 'rpt' ? ' left="rptstart"' : '';
    const derB = b.fin === 'rpt' ? ' right="rptend"' : b.fin === 'end' ? ' right="end"' : ultimo ? (fila.sinBarraFinal ? ' right="invis"' : fila.barraFinal === 'end' ? ' right="end"' : '') : '';
    const der = izq + derB;
    const incompleto = total && c.length && duracionBarra(fila, i) !== total ? ' metcon="false"' : '';
    return { i, der, incompleto, texto, casilla: b.casilla };
  });
  // ligaduras de expresion: eventos de control que apuntan a las notas
  const slurs = (fila.slurs || []).map((s) => ({ en: s.de[0], txt: `<slur startid="#${ids[s.de.join(',')]}" endid="#${ids[s.a.join(',')]}" curvedir="${s.curva || 'above'}"/>` }));
  const medidas = ms.map((m) => {
    const medida = `<measure n="${m.i + 1}"${m.der}${m.incompleto}><staff n="1"><layer n="1">${m.texto}</layer></staff>${slurs.filter((s) => s.en === m.i).map((s) => s.txt).join('')}${ornamentos.filter((o) => o.en === m.i).map((o) => o.txt).join('')}</measure>`;
    return m.casilla ? `<ending xml:id="casilla${m.i}" n="${m.casilla.n}" label="${m.casilla.label}">${medida}</ending>` : medida;
  }).join('');
  const metro = !fila.num ? '' : fila.simbolo ? ` meter.count="${fila.num}" meter.unit="${fila.den}" meter.sym="${fila.simbolo}"` : ` meter.count="${fila.num}" meter.unit="${fila.den}"`;
  return '<?xml version="1.0" encoding="UTF-8"?><mei xmlns="http://www.music-encoding.org/ns/mei" meiversion="5.0"><meiHead><fileDesc><titleStmt><title/></titleStmt><pubStmt/></fileDesc></meiHead><music><body><mdiv><score><scoreDef><staffGrp>'
    + `<staffDef n="1" lines="5" clef.shape="${claveDe(fila).shape}" clef.line="${claveDe(fila).line}"${fila.sinClave ? ' clef.visible="false"' : ''}${fila.armaduraLibre ? '' : armaduraMEI(fila.armadura || 0)}${metro}>${fila.armaduraLibre ? armaduraLibreMEI(fila.armaduraLibre) : ''}</staffDef></staffGrp></scoreDef><section>${medidas}</section></score></mdiv></body></music></mei>`;
}

/** Armadura LIBRE (ejercicios de dibujar armaduras): cada alteracion donde diga el alumno y en el orden en que la puso. [{ acc: 's'|'f', loc: 0 = linea inferior, de media en media linea, color? }] */
const armaduraLibreMEI = (l) => (l.length ? `<keySig>${l.map((x) => `<keyAccid accid="${x.acc}" loc="${x.loc}"${x.color ? ` color="${x.color}"` : ''}/>`).join('')}</keySig>` : '');
/**
 * Un SISTEMA de varios pentagramas (piano: clave de sol y de fa con llave) con ACORDES.
 *   { armadura, num?, den?, llave: true, barraFinal: 'end'?,
 *     pentagramas: [{ clave: 'sol', compases: [[ev, ev], [ev]] }, { clave: 'fa', compases: [...] }] }
 * ev = { notas: ['c/4', { key: 'e/4', color: '#8b6914' }], d: 'w', puntillo?, silencio?, color?, plica? }   (una sola nota: notas con un elemento).
 * Ademas (mapas formales de obras reales): barra (las figuras seguidas con el mismo numero van unidas), union ('i'|'m'|'t': ligadura de
 * prolongacion; «uniones»: una por nota del acorde), gracia ('acc'|'unacc'), espacio (hueco invisible que ocupa tiempo), t3 (figura de
 * tresillo: cada 3 seguidas van en un grupo 3:2), cruza (numero del pentagrama donde se dibuja: una voz que salta al otro pentagrama).
 * Un compas con DOS VOCES en un pentagrama se escribe
 * como lista de capas: [[ev, ev], [ev]] (capa 1 plicas arriba, capa 2 abajo). Un compas incompleto (anacrusa) se marca solo.
 * calderon: true pone un calderon encima de la nota (no cambia la duracion escrita).
 * Las notas se escriben con la alteracion que dice la armadura ('bb/4' en Si bemol mayor); la regla del compas (una alteracion
 * vale hasta la barra) se aplica por pentagrama, en el orden en que suenan las notas de todas las capas; una nota ligada que viene
 * de antes no repite el signo. Con «cortesia: true», la nota que en el compas anterior iba alterada lleva su signo de cortesia.
 */
function aMEIsistema(s) {
  let k = 0;
  const arm = s.armadura || 0;
  const claves = s.pentagramas.map((p) => CLAVES[p.clave || 'sol']);
  const nMed = s.pentagramas[0].compases.length;
  const metro = !s.num ? '' : ` meter.count="${s.num}" meter.unit="${s.den}"`;
  const total = s.num ? s.num * (64 / s.den) : null;
  const defs = claves.map((c, i) => `<staffDef n="${i + 1}" lines="5" clef.shape="${c.shape}" clef.line="${c.line}"${armaduraMEI(arm)}${metro}/>`).join('');
  const grupo = `<staffGrp${s.llave ? ' symbol="brace" bar.thru="true"' : ''}>${defs}</staffGrp>`;
  const capasDe = (c) => (c.length && Array.isArray(c[0]) ? c : [c]);
  const durEv = (x) => durTotal(x) * (x.t3 ? 2 / 3 : 1);
  const anterior = s.pentagramas.map(() => ({}));   // por pentagrama: las notas alteradas del compas anterior (para la cortesia)
  let calderones = [];   // los del compas que se esta escribiendo: van detras de los pentagramas
  const pentagrama = (p, n, i) => {
    const capas = capasDe(p.compases[i]);
    // signos: la regla del compas, en el orden en que suenan las notas de todas las capas
    const estado = {}, signos = new Map(), orden = [], previo = anterior[n - 1], visto = {};
    capas.forEach((capa, ci) => { let t = 0; capa.forEach((x) => { orden.push({ t, ci, x }); t += durEv(x); }); });
    orden.sort((a, b) => a.t - b.t || a.ci - b.ci);
    orden.forEach(({ x }) => {
      if (x.silencio || x.espacio || x.mrest || !x.notas) return;
      signos.set(x, x.notas.map((nota, nq) => {
        const q = parseKey(typeof nota === 'string' ? nota : nota.key), id = q.letra + q.oct;
        const vigente = id in estado ? estado[id] : altArmadura(arm, q.letra);
        const u = x.uniones ? x.uniones[nq] : x.union, ligada = u === 't' || u === 'm';
        const cortesia = s.cortesia && !(id in visto) && id in previo && previo[id] !== q.alt;
        const muestra = !ligada && (q.alt !== vigente || !!x.becuadro || cortesia);
        estado[id] = q.alt; visto[id] = true;
        return muestra ? ACC_MEI[q.alt] : null;
      }));
    });
    const evento = (x) => {
      const dots = x.puntillo ? ` dots="${PUNTILLOS(x.puntillo)}"` : '';
      const dur = `dur="${DUR_MEI[x.d]}"${dots}${x.gracia ? ` grace="${x.gracia}"` : ''}`;
      if (x.mrest) return `<mRest xml:id="n${k++}"/>`;   // silencio de compas entero
      if (x.espacio) return `<space xml:id="n${k++}" dur="${DUR_MEI[x.d]}"${dots}/>`;
      if (x.silencio) return `<rest xml:id="n${k++}" ${dur}${x.color ? ` color="${x.color}"` : ''}/>`;
      if (x.calderon) calderones.push(`<fermata startid="#n${k}" staff="${n}" place="above"/>`);   // la primera nota que se escribe a continuacion
      const sg = signos.get(x), cruza = x.cruza ? ` staff="${x.cruza}"` : '';
      const notas = x.notas.map((nota, q) => {
        const u = x.uniones ? x.uniones[q] : x.union, tie = u ? ` tie="${u}"` : '';
        // una nota es 'c/4' o { key: 'c/4', color } (para pintar una sola nota del acorde)
        const key = typeof nota === 'string' ? nota : nota.key, colorNota = typeof nota === 'string' ? x.color : (nota.color || x.color);
        const pk = parseKey(key);
        const comun = `pname="${pk.letra}" oct="${pk.oct}"${sg[q] ? ` accid="${sg[q]}"` : ''}${colorNota ? ` color="${colorNota}"` : ''}${tie}`;
        return x.notas.length > 1 ? `<note xml:id="n${k++}" ${comun}/>` : `<note xml:id="n${k++}" ${comun} ${dur}${x.plica ? ` stem.dir="${x.plica}"` : ''}${cruza}/>`;
      }).join('');
      return x.notas.length > 1 ? `<chord xml:id="n${k++}" ${dur}${x.plica ? ` stem.dir="${x.plica}"` : ''}${cruza}>${notas}</chord>` : notas;
    };
    // tresillos: cada 3 figuras «t3» seguidas, en un <tuplet> (con su 3 y sin corchete, que ya las une la barra)
    const tresillos = (evs) => {
      let txt = '';
      for (let j = 0; j < evs.length;) {
        if (!evs[j].t3) { txt += evento(evs[j++]); continue; }
        const g = [];
        while (j < evs.length && evs[j].t3 && g.length < 3) g.push(evento(evs[j++]));
        txt += `<tuplet num="3" numbase="2" num.visible="true" num.place="above" bracket.visible="false">${g.join('')}</tuplet>`;
      }
      return txt;
    };
    const capaMEI = (capa, ci) => {
      let txt = '';
      for (let j = 0; j < capa.length;) {
        const e = capa[j];
        if (e.barra === undefined) {   // sueltas (seguidas, por si son tresillos sin barra)
          const sueltas = [];
          while (j < capa.length && capa[j].barra === undefined) sueltas.push(capa[j++]);
          txt += tresillos(sueltas); continue;
        }
        const grupoB = [];
        while (j < capa.length && capa[j].barra === e.barra) grupoB.push(capa[j++]);
        txt += grupoB.length > 1 ? `<beam>${tresillos(grupoB)}</beam>` : tresillos(grupoB);
      }
      return `<layer n="${ci + 1}">${txt}</layer>`;   // un compás vacío se queda vacío (los ejercicios dejan pentagramas en blanco)
    };
    const txt = `<staff n="${n}">${capas.map(capaMEI).join('')}</staff>`;
    anterior[n - 1] = {};
    Object.keys(estado).forEach((id) => { if (estado[id] !== altArmadura(arm, id[0])) anterior[n - 1][id] = estado[id]; });
    return txt;
  };
  const medidas = Array.from({ length: nMed }, (_, i) => {
    const b = (s.barras || [])[i] || {};
    const ultimo = i === nMed - 1;
    const der = b.fin === 'end' ? ' right="end"' : ultimo && s.barraFinal === 'end' ? ' right="end"' : '';
    const c0 = capasDe(s.pentagramas[0].compases[i])[0];
    const dur = Math.round(c0.reduce((a, e) => a + durEv(e), 0) * 1e3) / 1e3;
    const incompleto = total && c0.length && !c0.some((e) => e.mrest) && dur !== total ? ' metcon="false"' : '';
    calderones = [];
    const cuerpo = s.pentagramas.map((p, j) => pentagrama(p, j + 1, i)).join('');
    return `<measure n="${i + 1}"${der}${incompleto}>${cuerpo}${calderones.join('')}</measure>`;
  }).join('');
  return '<?xml version="1.0" encoding="UTF-8"?><mei xmlns="http://www.music-encoding.org/ns/mei" meiversion="5.0"><meiHead><fileDesc><titleStmt><title/></titleStmt><pubStmt/></fileDesc></meiHead><music><body><mdiv><score><scoreDef>'
    + grupo + `</scoreDef><section>${medidas}</section></score></mdiv></body></music></mei>`;
}


  return { DUR, DUR_MEI, LETRAS, PASO_Y, ESPACIO, REF_CLAVE, mkClave, CLAVES, claveDe, ACC_MEI, MEI_ACC, ACC_TXT, ACC_GLIFO, durTotal, parseKey, pasoDe, ORDEN_SOSTENIDOS, ORDEN_BEMOLES, altArmadura, armaduraMEI, alteraciones, GLIFO_ARTIC, ORNA, ornaMEI, ornaLeida, articDe, tuplasDe, factorEvento, duracionBarra, aMEI, aMEIsistema };
});
