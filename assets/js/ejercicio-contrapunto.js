/* Ejercicios de contrapunto por especies, de la primera a la cuarta (necesita contrapunto.js, contrapunto-especies.js, tm-mei.js,
   tm-notacion.js y tm-piano-audio.js).
     <div class="tm-cpe" data-nivel="escribir" data-esp="1"></div>   el alumno escribe el contrapunto sobre un cantus firmus de Fux, en la
                                                                      especie que elija, y el corrector señala cada error y cada consejo
     <div class="tm-cpe" data-nivel="fallo" data-esp="1"></div>      un contrapunto con un fallo: ¿cuál es?
   Las soluciones de ejemplo y los contrapuntos de «¿Dónde está el fallo?» salen de los bancos (BANCO: primera especie; BANCO_ESP:
   segunda a cuarta), que genera y comprueba tools/verificar-contrapunto.js --banco. */
(function () {
  'use strict';
  var C = window.tmContrapunto; if (!C || !C.especies) return;
  var E = C.especies, T = C.T, nota = C.nota, nombre = C.nombre, esc = C.esc;

  /*BANCO*/var BANCO = {"dorico":{"arriba":["a/5 f/5 g/5 f/5 e/5 d/5 c/5 b/4 a/4 c#/5 d/5","a/5 f/5 g/5 f/5 e/5 d/5 c/5 b/4 d/5 c#/5 d/5","a/5 f/5 g/5 f/5 e/5 d/5 c/5 e/5 d/5 c#/5 d/5","d/5 c/5 e/5 f/5 e/5 d/5 c/5 b/4 d/5 c#/5 d/5","d/5 c/5 e/5 f/5 e/5 d/5 c/5 b/4 a/4 c#/5 d/5","d/5 c/5 g/5 f/5 e/5 d/5 c/5 b/4 a/4 c#/5 d/5","d/5 c/5 g/5 f/5 e/5 d/5 c/5 b/4 d/5 c#/5 d/5","d/4 a/4 g/4 a/4 b/4 d/5 c/5 b/4 a/4 c#/5 d/5"],"abajo":["d/3 a/3 g/3 f/3 e/3 d/3 f/3 g/3 a/3 c#/4 d/4","d/3 a/3 g/3 f/3 e/3 f/3 d/3 e/3 d/3 c#/3 d/3","d/4 a/3 c/4 b/3 g/3 a/3 f/3 g/3 a/3 c#/4 d/4","d/3 a/3 g/3 b/3 e/3 f/3 d/3 e/3 d/3 c#/3 d/3"]},"frigio":{"arriba":["e/4 g/4 f/4 e/4 f/4 c/5 b/4 c/5 d/5 e/5","b/4 a/4 b/4 c/5 e/5 c/5 b/4 c/5 d/5 e/5","e/4 a/4 f/4 e/4 f/4 c/5 b/4 c/5 d/5 e/5","e/4 g/4 f/4 g/4 f/4 c/5 b/4 c/5 d/5 e/5","b/4 a/4 b/4 c/5 e/5 f/5 e/5 g/5 d/5 e/5","e/4 g/4 f/4 a/4 f/4 c/5 b/4 c/5 d/5 e/5","b/4 a/4 f/4 e/4 f/4 c/5 b/4 e/5 d/5 e/5","e/4 a/4 f/4 a/4 f/4 c/5 b/4 c/5 d/5 e/5"],"abajo":["e/3 f/3 d/3 e/3 f/3 d/3 e/3 c/3 d/3 e/3","e/3 f/3 d/3 e/3 f/3 d/3 e/3 g/3 d/3 e/3","e/3 f/3 d/3 e/3 c/3 f/3 e/3 g/3 d/3 e/3","e/4 a/3 b/3 e/3 f/3 d/3 e/3 g/3 d/3 e/3","e/3 a/2 b/2 a/2 f/3 d/3 e/3 g/3 d/3 e/3"]},"lidio":{"arriba":["c/5 b/4 c/5 d/5 f/5 e/5 d/5 e/5 f/5 d/5 e/5 f/5","c/5 b/4 c/5 d/5 f/5 g/5 f/5 e/5 f/5 d/5 e/5 f/5","c/5 b/4 c/5 a/4 b/4 c/5 d/5 e/5 f/5 a/5 e/5 f/5","f/5 e/5 c/5 d/5 f/5 e/5 d/5 e/5 f/5 d/5 e/5 f/5","f/5 e/5 f/5 a/5 f/5 g/5 f/5 e/5 f/5 d/5 e/5 f/5","f/5 e/5 f/5 a/5 f/5 e/5 d/5 e/5 f/5 d/5 e/5 f/5","f/5 e/5 f/5 d/5 f/5 g/5 f/5 e/5 f/5 d/5 e/5 f/5","f/5 e/5 f/5 d/5 f/5 e/5 d/5 e/5 f/5 d/5 e/5 f/5"],"abajo":["f/3 e/3 f/3 a/3 b/3 c/4 a/3 e/4 c/4 d/4 e/4 f/4","f/4 e/4 c/4 d/4 b/3 c/4 a/3 e/4 c/4 d/4 e/4 f/4","f/3 e/3 f/3 d/3 f/3 g/3 f/3 a/3 f/3 a/3 e/3 f/3","f/3 e/3 f/3 a/3 f/3 g/3 f/3 a/3 f/3 a/3 e/3 f/3","f/3 e/3 f/3 a/3 b/3 a/3 f/3 a/3 f/3 a/3 e/3 f/3","f/3 e/3 f/3 a/3 b/3 c/4 d/4 c/4 d/4 d/3 e/3 f/3","f/3 e/3 f/3 d/3 f/3 e/3 d/3 a/3 f/3 a/3 e/3 f/3","f/3 e/3 f/3 a/3 b/3 g/3 a/3 f/3 a/3 d/3 e/3 f/3"]},"mixolidio":{"arriba":["g/4 e/4 d/4 e/4 a/4 g/4 a/4 b/4 g/4 a/4 f/4 g/4 f#/4 g/4","g/4 a/4 g/4 b/4 a/4 g/4 a/4 b/4 c/5 e/5 d/5 d/4 f#/4 g/4","d/4 e/4 d/4 e/4 a/4 g/4 a/4 b/4 c/5 e/5 d/5 d/4 f#/4 g/4","g/4 a/4 g/4 b/4 a/4 c/5 d/5 b/4 c/5 e/5 d/5 d/4 f#/4 g/4","g/4 a/4 g/4 b/4 a/4 c/5 d/5 e/5 c/5 e/5 d/5 d/4 f#/4 g/4","d/4 e/4 g/4 e/4 a/4 g/4 a/4 b/4 c/5 e/5 d/5 d/4 f#/4 g/4","g/4 a/4 b/4 d/5 e/5 c/5 d/5 e/5 c/5 e/5 d/5 d/4 f#/4 g/4","g/4 a/4 b/4 d/5 c/5 b/4 d/5 e/5 c/5 e/5 d/5 d/4 f#/4 g/4"],"abajo":["g/3 f/3 d/3 e/3 a/3 g/3 f/3 e/3 c/3 e/3 f/3 g/3 f#/3 g/3","g/2 a/2 b/2 c/3 e/3 c/3 d/3 e/3 c/3 e/3 f/3 g/3 f#/3 g/3","g/2 a/2 b/2 c/3 e/3 c/3 d/3 e/3 g/3 a/3 g/3 d/3 f#/3 g/3","g/2 a/2 g/2 b/2 a/2 c/3 b/2 b/3 g/3 a/3 d/3 e/3 f#/3 g/3","g/2 a/2 g/2 e/2 e/3 c/3 d/3 e/3 c/3 e/3 d/3 e/3 f#/3 g/3","g/2 a/2 g/2 e/2 e/3 c/3 d/3 e/3 g/3 e/3 d/3 e/3 f#/3 g/3"]},"eolio":{"arriba":["e/5 c/5 d/5 b/4 a/4 g/4 a/4 g/4 b/4 a/4 g#/4 a/4","e/4 a/4 g/4 f/4 a/4 g/4 a/4 g/4 a/4 e/4 g#/4 a/4","e/4 a/4 g/4 f/4 a/4 g/4 a/4 c/5 b/4 e/4 g#/4 a/4","e/5 c/5 d/5 b/4 a/4 g/4 a/4 g/4 a/4 e/4 g#/4 a/4","e/5 c/5 d/5 b/4 a/4 g/4 a/4 c/5 b/4 e/4 g#/4 a/4","a/4 g/4 d/5 b/4 a/4 g/4 a/4 g/4 a/4 e/4 g#/4 a/4","e/4 a/4 g/4 f/4 g/4 c/5 a/4 g/4 b/4 e/4 g#/4 a/4","e/4 a/4 g/4 b/4 c/5 b/4 a/4 g/4 a/4 e/4 g#/4 a/4"],"abajo":["a/3 f/3 g/3 f/3 a/3 g/3 a/3 g/3 b/3 a/3 g#/3 a/3","a/3 f/3 g/3 b/3 a/3 g/3 f/3 g/3 f/3 e/3 g#/3 a/3","a/3 f/3 g/3 f/3 e/3 c/3 d/3 c/3 d/3 e/3 g#/3 a/3","a/3 f/3 g/3 f/3 e/3 g/3 f/3 g/3 b/3 a/3 g#/3 a/3","a/3 f/3 g/3 f/3 e/3 g/3 f/3 g/3 f/3 e/3 g#/3 a/3","a/3 f/3 g/3 f/3 e/3 c/3 d/3 e/3 f/3 e/3 g#/3 a/3","a/3 f/3 g/3 f/3 e/3 c/3 d/3 e/3 f/3 a/3 g#/3 a/3","a/3 f/3 g/3 b/3 a/3 g/3 a/3 g/3 b/3 e/3 g#/3 a/3"]},"jonico":{"arriba":["g/5 e/5 d/5 e/5 g/5 f/5 e/5 g/5 a/5 b/5 b/4 c/5","c/5 b/4 a/4 b/4 c/5 f/5 e/5 g/5 a/5 b/5 b/4 c/5","g/5 c/5 d/5 e/5 g/5 f/5 e/5 g/5 a/5 b/5 b/4 c/5","c/5 b/4 d/5 e/5 g/5 f/5 e/5 g/5 a/5 b/5 b/4 c/5","g/5 e/5 d/5 b/4 c/5 f/5 e/5 g/5 a/5 b/5 b/4 c/5","g/5 e/5 d/5 e/5 g/5 f/5 g/5 b/5 a/5 b/5 b/4 c/5","c/5 b/4 d/5 e/5 g/5 e/5 g/5 c/5 d/5 e/5 b/4 c/5"],"abajo":["c/4 g/3 a/3 g/3 a/3 f/3 e/3 g/3 a/3 g/3 b/3 c/4","c/4 g/3 a/3 b/3 c/4 a/3 b/3 c/4 d/4 g/3 b/3 c/4","c/4 g/3 a/3 b/3 c/4 f/4 bb/3 c/4 a/3 g/3 b/3 c/4","c/3 g/3 f/3 e/3 g/3 f/3 e/3 c/3 bb/2 c/3 b/2 c/3","c/3 a/2 d/3 c/3 e/3 f/3 e/3 g/3 a/3 g/3 b/3 c/4","c/3 a/2 d/3 c/3 e/3 f/3 e/3 g/3 a/3 c/4 b/3 c/4","c/3 a/2 d/3 c/3 e/3 f/3 e/3 c/3 bb/2 c/3 b/2 c/3","c/3 a/2 d/3 c/3 e/3 d/3 e/3 c/3 d/3 e/3 b/2 c/3"]}};/*FIN-BANCO*/
  /*BANCO-ESP*/var BANCO_ESP = {"2":{"dorico":{"arriba":["d/5 c/5 a/4 g/4 a/4 b/4 d/5 e/5 g/5 a/5 g/5 f/5 e/5 g/5 e/5 d/5 a/4 b/4 c#/5 d/5","d/5 c/5 d/5 e/5 c/5 b/4 a/4 b/4 c/5 d/5 f/5 e/5 c/5 b/4 c/5 d/5 a/4 b/4 c#/5 d/5","d/5 c/5 a/4 g/4 a/4 b/4 d/5 e/5 d/5 f/5 d/5 c/5 a/4 b/4 c/5 d/5 a/4 b/4 c#/5 d/5","a/4 d/5 c/5 e/5 c/5 b/4 a/4 b/4 c/5 d/5 f/5 e/5 c/5 b/4 c/5 d/5 a/4 b/4 c#/5 d/5","d/5 c/5 d/5 e/5 g/5 f/5 e/5 d/5 b/4 a/4 f/4 c/5 a/4 b/4 c/5 d/5 a/4 b/4 c#/5 d/5"],"abajo":["d/4 a/3 b/3 c/4 e/4 b/3 d/4 c/4 b/3 a/3 g/3 f/3 a/3 b/3 e/3 f/3 g/3 a/3 c#/4 d/4","d/3 a/3 f/3 g/3 a/3 b/3 a/3 g/3 b/3 a/3 g/3 f/3 a/3 b/3 e/3 f/3 g/3 a/3 c#/4 d/4","d/3 a/3 f/3 g/3 a/3 b/3 a/3 g/3 e/3 d/3 e/3 f/3 a/3 b/3 e/3 f/3 g/3 a/3 c#/4 d/4","d/4 a/3 b/3 c/4 a/3 b/3 d/4 c/4 b/3 a/3 f/3 c/4 a/3 b/3 e/3 f/3 g/3 a/3 c#/4 d/4","d/3 a/3 f/3 g/3 e/3 f/3 g/3 e/3 b/3 a/3 g/3 f/3 a/3 b/3 e/3 f/3 g/3 a/3 c#/4 d/4"]},"frigio":{"arriba":["e/4 g/4 a/4 b/4 d/5 e/5 d/5 c/5 a/4 c/5 d/5 e/5 d/5 c/5 e/5 c/5 d/5 e/5","b/4 a/4 g/4 f/4 a/4 e/4 g/4 a/4 b/4 c/5 d/5 e/5 d/5 c/5 e/5 c/5 d/5 e/5","e/4 g/4 a/4 b/4 d/5 e/5 c/5 e/5 d/5 c/5 e/5 b/4 d/5 c/5 e/5 c/5 d/5 e/5","e/4 g/4 a/4 b/4 a/4 c/5 d/5 e/5 c/5 f/5 e/5 b/4 d/5 c/5 e/5 c/5 d/5 e/5","b/4 a/4 g/4 f/4 a/4 e/4 g/4 a/4 f/4 c/5 a/4 b/4 d/5 c/5 e/5 c/5 d/5 e/5"],"abajo":["e/3 f/3 e/3 d/3 b/2 a/2 c/3 d/3 e/3 f/3 a/3 b/3 a/3 g/3 e/3 a/3 d/3 e/3","e/3 f/3 e/3 d/3 b/2 a/2 b/2 c/3 d/3 f/3 d/3 e/3 f/3 g/3 e/3 a/3 d/3 e/3","e/3 f/3 e/3 d/3 f/3 e/3 d/3 c/3 a/2 f/3 d/3 e/3 f/3 g/3 e/3 a/3 d/3 e/3","e/3 f/3 a/3 b/3 g/3 a/3 g/3 f/3 e/3 d/3 f/3 e/3 g/3 a/3 c/4 d/4 d/3 e/3","e/4 a/3 c/4 b/3 g/3 a/3 c/4 f/3 a/3 f/3 c/4 b/3 a/3 g/3 e/3 a/3 d/3 e/3"]},"lidio":{"arriba":["f/5 e/5 d/5 f/5 g/5 a/5 f/5 a/5 f/5 e/5 g/5 a/5 f/5 e/5 g/5 f/5 e/5 d/5 f/5 d/5 e/5 f/5","c/5 b/4 g/4 c/5 b/4 a/4 g/4 f/4 a/4 g/4 b/4 a/4 f/5 e/5 g/5 f/5 e/5 d/5 f/5 d/5 e/5 f/5","f/5 e/5 d/5 c/5 b/4 a/4 g/4 f/4 a/4 g/4 b/4 a/4 a/5 g/5 e/5 f/5 e/5 d/5 f/5 d/5 e/5 f/5","c/5 b/4 d/5 c/5 b/4 a/4 g/4 f/4 a/4 g/4 b/4 a/4 a/5 g/5 a/5 f/5 e/5 d/5 f/5 d/5 e/5 f/5","f/5 e/5 d/5 c/5 b/4 a/4 g/4 f/4 a/4 g/4 b/4 a/4 a/5 g/5 a/5 f/5 e/5 d/5 f/5 d/5 e/5 f/5"],"abajo":["f/3 e/3 g/3 f/3 g/3 a/3 f/3 g/3 b/3 c/4 e/4 d/4 f/4 e/4 d/4 c/4 b/3 a/3 d/4 c/4 e/4 f/4","f/4 e/4 d/4 c/4 b/3 a/3 f/3 g/3 b/3 c/4 b/3 a/3 g/3 f/3 a/3 f/3 g/3 a/3 d/4 c/4 e/4 f/4","f/4 e/4 d/4 c/4 b/3 a/3 g/3 f/3 g/3 e/3 g/3 a/3 g/3 f/3 a/3 f/3 g/3 a/3 d/4 c/4 e/4 f/4","f/3 e/3 g/3 f/3 g/3 a/3 g/3 f/3 g/3 e/3 g/3 a/3 g/3 f/3 a/3 f/3 g/3 a/3 d/4 c/4 e/4 f/4","f/4 e/4 d/4 c/4 a/3 d/4 c/4 b/3 a/3 g/3 a/3 f/3 g/3 a/3 b/3 c/4 d/4 a/3 d/4 c/4 e/4 f/4"]},"mixolidio":{"arriba":["d/4 e/4 f/4 g/4 a/4 b/4 g/4 a/4 c/5 b/4 c/5 d/5 f/5 e/5 d/5 c/5 b/4 a/4 g/4 f/4 a/4 g/4 d/4 e/4 f#/4 g/4","d/4 e/4 f/4 g/4 a/4 b/4 g/4 a/4 b/4 c/5 b/4 d/5 c/5 b/4 a/4 g/4 f/4 e/4 g/4 f/4 a/4 g/4 d/4 e/4 f#/4 g/4","d/4 e/4 f/4 g/4 a/4 b/4 a/4 g/4 e/4 g/4 a/4 b/4 d/5 e/5 d/5 c/5 b/4 a/4 g/4 f/4 a/4 g/4 d/4 e/4 f#/4 g/4","d/4 e/4 f/4 g/4 a/4 b/4 g/4 a/4 b/4 c/5 b/4 d/5 c/5 b/4 g/4 b/4 c/5 e/5 c/5 b/4 a/4 g/4 d/4 e/4 f#/4 g/4","g/4 a/4 c/5 d/5 b/4 d/5 b/4 a/4 g/4 c/5 b/4 d/5 c/5 b/4 a/4 g/4 b/4 a/4 g/4 f/4 a/4 g/4 d/4 e/4 f#/4 g/4"],"abajo":["g/3 f/3 e/3 d/3 c/3 b/2 g/2 a/2 b/2 c/3 e/3 f/3 g/3 b/3 a/3 g/3 f/3 e/3 c/3 b/2 g/2 b/2 c/3 d/3 f#/3 g/3","g/2 a/2 c/3 d/3 e/3 b/2 c/3 a/2 b/2 c/3 e/3 f/3 g/3 b/3 a/3 g/3 f/3 e/3 c/3 b/2 g/2 b/2 c/3 d/3 f#/3 g/3","g/2 a/2 c/3 d/3 e/3 b/2 c/3 e/3 d/3 c/3 e/3 f/3 g/3 b/3 a/3 g/3 f/3 e/3 c/3 b/2 g/2 b/2 c/3 d/3 f#/3 g/3","g/2 a/2 c/3 d/3 e/3 b/2 c/3 e/3 f/3 g/3 e/3 f/3 g/3 b/3 a/3 g/3 f/3 e/3 c/3 b/2 g/2 b/2 c/3 d/3 f#/3 g/3","g/2 a/2 c/3 d/3 e/3 b/2 c/3 e/3 f/3 g/3 a/3 b/3 g/3 b/3 a/3 g/3 f/3 e/3 c/3 b/2 g/2 b/2 c/3 d/3 f#/3 g/3"]},"eolio":{"arriba":["a/4 g/4 e/4 d/4 e/4 f/4 g/4 a/4 b/4 c/5 e/5 d/5 c/5 e/5 c/5 b/4 a/4 c/5 a/4 g#/4 a/4","a/4 g/4 a/4 b/4 g/4 f/4 g/4 a/4 b/4 c/5 e/5 d/5 c/5 e/5 c/5 b/4 a/4 c/5 a/4 g#/4 a/4","e/4 a/4 g/4 b/4 g/4 f/4 d/4 e/4 f/4 g/4 b/4 a/4 f/4 g/4 a/4 b/4 a/4 c/5 a/4 g#/4 a/4","e/4 a/4 g/4 b/4 g/4 f/4 g/4 a/4 b/4 c/5 e/5 d/5 c/5 e/5 c/5 b/4 a/4 c/5 a/4 g#/4 a/4","a/4 g/4 e/4 d/4 e/4 f/4 g/4 a/4 g/4 c/5 b/4 a/4 f/4 g/4 a/4 b/4 a/4 c/5 a/4 g#/4 a/4"],"abajo":["a/3 f/3 e/3 d/3 c/3 b/2 d/3 e/3 f/3 g/3 e/3 d/3 f/3 g/3 a/3 b/3 b/2 c/3 d/3 e/3 g#/3 a/3","a/3 f/3 e/3 d/3 c/3 b/2 d/3 e/3 f/3 g/3 a/3 f/3 g/3 a/3 c/4 b/3 b/2 c/3 d/3 e/3 g#/3 a/3","a/3 f/3 e/3 d/3 c/3 b/2 d/3 e/3 f/3 g/3 a/3 f/3 g/3 a/3 g/3 b/3 b/2 c/3 d/3 e/3 g#/3 a/3","a/3 f/3 e/3 d/3 c/3 b/2 d/3 e/3 c/3 g/3 e/3 d/3 f/3 g/3 a/3 b/3 b/2 c/3 d/3 e/3 g#/3 a/3","a/2 e/3 c/3 d/3 e/3 f/3 d/3 e/3 f/3 g/3 a/3 f/3 g/3 a/3 c/4 b/3 b/2 c/3 d/3 e/3 g#/3 a/3"]},"jonico":{"arriba":["c/5 b/4 c/5 d/5 f/5 e/5 d/5 c/5 b/4 c/5 a/4 b/4 g/4 b/4 c/5 a/4 b/4 c/5 g/4 a/4 b/4 c/5","c/5 b/4 g/4 a/4 c/5 b/4 a/4 g/4 e/4 c/5 a/4 b/4 d/5 c/5 b/4 a/4 f/4 c/5 g/4 a/4 b/4 c/5","g/4 c/5 b/4 d/5 c/5 b/4 a/4 g/4 e/4 c/5 a/4 b/4 d/5 c/5 b/4 a/4 f/4 c/5 g/4 a/4 b/4 c/5","g/4 c/5 b/4 a/4 c/5 b/4 a/4 g/4 e/4 c/5 a/4 b/4 d/5 c/5 b/4 a/4 f/4 c/5 g/4 a/4 b/4 c/5","c/5 b/4 g/4 a/4 c/5 b/4 a/4 g/4 e/4 c/5 a/4 b/4 g/4 c/5 b/4 a/4 f/4 c/5 g/4 a/4 b/4 c/5"],"abajo":["c/4 a/3 g/3 a/3 f/3 e/3 g/3 a/3 b/3 c/4 d/4 e/4 d/4 c/4 b/3 a/3 d/3 e/3 f/3 g/3 b/3 c/4","c/4 a/3 g/3 f/3 a/3 b/3 c/4 g/3 a/3 c/4 d/4 e/4 d/4 c/4 b/3 a/3 d/3 e/3 f/3 g/3 b/3 c/4","c/4 a/3 g/3 a/3 f/3 e/3 f/3 g/3 a/3 c/4 d/4 e/4 d/4 c/4 b/3 a/3 d/3 e/3 f/3 g/3 b/3 c/4","c/3 g/3 e/3 d/3 f/3 e/3 g/3 a/3 b/3 c/4 d/4 e/4 d/4 c/4 b/3 a/3 d/3 e/3 f/3 g/3 b/3 c/4","c/4 a/3 g/3 f/3 d/3 e/3 f/3 g/3 a/3 c/4 d/4 b/3 a/3 g/3 e/3 d/3 f/3 g/3 a/3 b/3 b/2 c/3"]}},"3":{"dorico":{"arriba":["a/4 g/4 f/4 g/4 a/4 b/4 c/5 d/5 e/5 f/5 g/5 e/5 f/5 d/5 e/5 f/5 e/5 d/5 b/4 c/5 d/5 e/5 f/5 d/5 c/5 b/4 a/4 c/5 b/4 a/4 g/4 b/4 c/5 d/5 e/5 f/5 g/5 e/5 d/5 c#/5 d/5","d/5 e/5 f/5 d/5 c/5 d/5 e/5 f/5 g/5 e/5 f/5 g/5 f/5 e/5 d/5 c/5 b/4 a/4 g/4 b/4 a/4 c/5 d/5 e/5 f/5 e/5 d/5 c/5 b/4 a/4 b/4 c/5 d/5 e/5 f/5 a/5 g/5 f/5 e/5 c#/5 d/5","d/5 f/5 e/5 d/5 c/5 b/4 a/4 c/5 g/4 a/4 b/4 c/5 d/5 e/5 f/5 d/5 e/5 f/5 g/5 e/5 f/5 g/5 a/5 f/5 e/5 f/5 g/5 a/5 b/5 g/5 a/5 b/5 a/5 g/5 f/5 a/5 g/5 f/5 e/5 c#/5 d/5","a/4 b/4 c/5 d/5 a/4 b/4 c/5 d/5 e/5 c/5 b/4 g/4 f/4 a/4 b/4 c/5 b/4 a/4 g/4 b/4 a/4 g/4 a/4 b/4 c/5 d/5 e/5 f/5 g/5 a/5 g/5 e/5 d/5 c/5 b/4 a/4 g/4 a/4 b/4 c#/5 d/5","d/5 e/5 f/5 e/5 d/5 c/5 b/4 a/4 g/4 f/4 g/4 a/4 b/4 c/5 b/4 a/4 b/4 c/5 d/5 e/5 f/5 g/5 a/5 f/5 e/5 c/5 b/4 a/4 b/4 c/5 d/5 e/5 f/5 g/5 a/5 f/5 g/5 e/5 d/5 c#/5 d/5"],"abajo":["d/4 c/4 b/3 g/3 a/3 b/3 a/3 f/3 g/3 a/3 b/3 c/4 b/3 a/3 g/3 f/3 e/3 f/3 g/3 e/3 d/3 f/3 g/3 a/3 f/3 g/3 a/3 b/3 c/4 d/4 e/4 c/4 d/4 e/4 f/4 d/4 c/4 b/3 a/3 c#/4 d/4","d/3 f/3 g/3 b/3 a/3 g/3 f/3 d/3 c/3 e/3 f/3 g/3 b/3 c/4 d/4 b/3 e/4 d/4 c/4 b/3 a/3 g/3 a/3 b/3 c/4 d/4 e/4 d/4 b/3 a/3 g/3 e/3 f/3 g/3 a/3 b/3 c/4 a/3 b/3 c#/4 d/4","d/3 e/3 f/3 g/3 a/3 g/3 f/3 d/3 c/3 e/3 d/3 c/3 b/2 c/3 d/3 f/3 e/3 g/3 f/3 e/3 d/3 e/3 f/3 g/3 f/3 a/3 g/3 f/3 e/3 f/3 g/3 e/3 f/3 g/3 a/3 b/3 c/4 a/3 b/3 c#/4 d/4","d/4 c/4 b/3 c/4 d/4 e/4 f/4 d/4 c/4 b/3 g/3 f/3 g/3 a/3 b/3 c/4 b/3 a/3 g/3 e/3 d/3 e/3 f/3 g/3 f/3 a/3 b/3 c/4 b/3 g/3 f/3 e/3 d/3 f/3 g/3 a/3 c/4 b/3 a/3 c#/4 d/4","d/3 e/3 f/3 g/3 a/3 b/3 c/4 d/4 c/4 b/3 c/4 e/4 b/3 c/4 d/4 b/3 e/4 d/4 b/3 c/4 d/4 e/4 f/4 d/4 c/4 b/3 a/3 f/3 g/3 b/3 c/4 e/4 d/4 c/4 b/3 a/3 g/3 a/3 b/3 c#/4 d/4"]},"frigio":{"arriba":["e/4 f/4 g/4 e/4 g/4 a/4 b/4 c/5 b/4 a/4 g/4 f/4 e/4 d/4 c/4 e/4 f/4 g/4 a/4 b/4 c/5 e/5 d/5 c/5 b/4 a/4 g/4 b/4 c/5 d/5 e/5 c/5 d/5 a/4 c/5 d/5 e/5","b/4 a/4 g/4 f/4 e/4 d/4 c/4 e/4 f/4 a/4 b/4 d/5 e/5 d/5 c/5 b/4 c/5 a/4 b/4 a/4 c/5 b/4 a/4 c/5 b/4 a/4 g/4 b/4 c/5 d/5 e/5 c/5 d/5 a/4 c/5 d/5 e/5","e/5 d/5 c/5 b/4 a/4 g/4 f/4 e/4 f/4 g/4 a/4 b/4 c/5 a/4 b/4 c/5 e/5 c/5 b/4 a/4 c/5 b/4 a/4 c/5 b/4 a/4 b/4 d/5 e/5 f/5 g/5 e/5 d/5 f/5 e/5 d/5 e/5","e/4 f/4 g/4 b/4 a/4 g/4 f/4 e/4 f/4 e/4 d/4 f/4 e/4 d/4 c/4 e/4 f/4 a/4 b/4 a/4 c/5 d/5 e/5 c/5 d/5 e/5 d/5 b/4 c/5 d/5 e/5 c/5 d/5 a/4 c/5 d/5 e/5","e/5 f/5 g/5 f/5 e/5 d/5 c/5 e/5 f/5 d/5 e/5 f/5 e/5 c/5 b/4 a/4 c/5 b/4 a/4 f/4 c/5 b/4 a/4 c/5 b/4 a/4 g/4 b/4 c/5 d/5 e/5 g/5 a/5 f/5 e/5 d/5 e/5"],"abajo":["e/4 d/4 c/4 b/3 a/3 g/3 f/3 e/3 d/3 f/3 e/3 d/3 e/3 f/3 g/3 a/3 f/3 e/3 f/3 g/3 f/3 a/3 g/3 f/3 e/3 g/3 a/3 b/3 c/4 d/4 e/4 c/4 d/4 e/4 f/4 d/4 e/4","e/4 d/4 c/4 b/3 a/3 g/3 f/3 e/3 d/3 c/3 d/3 f/3 e/3 d/3 c/3 e/3 f/3 g/3 a/3 f/3 c/4 b/3 a/3 c/4 b/3 a/3 g/3 f/3 g/3 a/3 b/3 c/4 a/3 g/3 f/3 d/3 e/3","e/4 d/4 c/4 b/3 a/3 g/3 a/3 g/3 f/3 e/3 d/3 e/3 f/3 e/3 c/3 d/3 c/3 d/3 e/3 f/3 d/3 e/3 f/3 a/3 b/3 c/4 d/4 e/4 c/4 b/3 a/3 g/3 a/3 b/3 c/4 d/4 e/4","e/4 d/4 c/4 e/4 a/3 b/3 c/4 a/3 b/3 c/4 d/4 b/3 a/3 g/3 f/3 e/3 f/3 g/3 a/3 g/3 f/3 a/3 g/3 f/3 e/3 f/3 g/3 a/3 g/3 f/3 e/3 c/3 d/3 e/3 f/3 d/3 e/3","e/3 f/3 g/3 a/3 e/3 f/3 g/3 a/3 b/3 c/4 d/4 b/3 a/3 g/3 f/3 e/3 f/3 g/3 a/3 f/3 c/4 b/3 a/3 c/4 b/3 a/3 b/3 c/4 g/3 a/3 b/3 c/4 d/4 e/4 f/4 d/4 e/4"]},"lidio":{"arriba":["f/4 g/4 a/4 c/5 b/4 d/5 e/5 f/5 e/5 d/5 c/5 b/4 a/4 g/4 f/4 a/4 b/4 c/5 d/5 b/4 c/5 b/4 a/4 g/4 a/4 b/4 c/5 d/5 e/5 f/5 g/5 a/5 f/5 e/5 d/5 c/5 a/4 g/4 f/4 a/4 b/4 c/5 d/5 e/5 f/5","c/5 d/5 e/5 d/5 b/4 c/5 d/5 e/5 f/5 g/5 a/5 b/5 a/5 g/5 f/5 e/5 f/5 d/5 e/5 f/5 g/5 e/5 d/5 c/5 a/4 b/4 c/5 d/5 e/5 f/5 g/5 a/5 c/6 b/5 a/5 f/5 a/5 g/5 f/5 a/5 b/5 g/5 f/5 e/5 f/5","c/5 d/5 e/5 f/5 e/5 d/5 c/5 b/4 c/5 d/5 e/5 f/5 a/5 g/5 a/5 f/5 a/5 g/5 f/5 d/5 c/5 b/4 a/4 g/4 a/4 b/4 c/5 d/5 e/5 f/5 g/5 a/5 f/5 e/5 c/5 b/4 a/4 g/4 f/4 a/4 b/4 c/5 d/5 e/5 f/5","c/5 d/5 e/5 f/5 e/5 d/5 c/5 b/4 c/5 d/5 c/5 b/4 a/4 g/4 f/4 a/4 b/4 c/5 d/5 b/4 c/5 d/5 e/5 c/5 d/5 e/5 f/5 d/5 e/5 f/5 g/5 a/5 f/5 g/5 a/5 f/5 a/5 g/5 f/5 e/5 d/5 c/5 d/5 e/5 f/5","c/5 d/5 e/5 f/5 e/5 g/5 f/5 e/5 f/5 g/5 a/5 c/6 a/5 g/5 f/5 e/5 f/5 d/5 e/5 f/5 g/5 e/5 f/5 g/5 a/5 f/5 g/5 a/5 g/5 f/5 e/5 d/5 c/5 b/4 a/4 c/5 d/5 e/5 f/5 a/5 b/5 g/5 f/5 e/5 f/5"],"abajo":["f/4 e/4 d/4 c/4 b/3 a/3 g/3 b/3 c/4 d/4 f/4 e/4 d/4 c/4 a/3 g/3 f/3 e/3 d/3 f/3 e/3 d/3 e/3 g/3 a/3 b/3 c/4 d/4 e/4 f/4 e/4 d/4 c/4 b/3 a/3 f/3 a/3 g/3 f/3 a/3 b/3 c/4 d/4 e/4 f/4","f/4 e/4 d/4 c/4 b/3 c/4 e/4 d/4 c/4 b/3 a/3 g/3 a/3 b/3 c/4 d/4 b/3 a/3 g/3 f/3 e/3 d/3 e/3 g/3 a/3 b/3 a/3 g/3 a/3 b/3 c/4 e/4 f/4 d/4 c/4 b/3 a/3 g/3 f/3 a/3 b/3 c/4 d/4 e/4 f/4","f/3 a/3 g/3 f/3 e/3 g/3 f/3 e/3 f/3 g/3 a/3 b/3 a/3 g/3 f/3 e/3 f/3 g/3 a/3 b/3 c/4 d/4 e/4 c/4 d/4 e/4 f/4 d/4 e/4 f/4 g/4 f/4 c/4 d/4 e/4 f/4 d/4 e/4 f/4 d/4 e/4 f/4 g/4 e/4 f/4","f/4 d/4 c/4 d/4 e/4 f/4 e/4 d/4 c/4 b/3 a/3 g/3 a/3 b/3 c/4 d/4 b/3 c/4 d/4 b/3 c/4 d/4 e/4 c/4 d/4 e/4 d/4 f/4 e/4 d/4 e/4 f/4 c/4 d/4 c/4 b/3 a/3 g/3 f/3 a/3 b/3 a/3 g/3 e/3 f/3","f/3 e/3 d/3 f/3 e/3 g/3 f/3 e/3 f/3 g/3 a/3 b/3 a/3 g/3 f/3 e/3 f/3 g/3 a/3 b/3 c/4 d/4 e/4 c/4 d/4 e/4 f/4 d/4 e/4 f/4 e/4 d/4 c/4 b/3 a/3 g/3 a/3 g/3 f/3 a/3 b/3 c/4 b/3 e/3 f/3"]},"mixolidio":{"arriba":["d/4 c/4 b/3 d/4 e/4 f/4 g/4 e/4 d/4 c/4 b/3 d/4 e/4 f/4 g/4 b/4 a/4 g/4 f/4 e/4 g/4 a/4 g/4 e/4 f/4 g/4 a/4 d/5 b/4 a/4 g/4 b/4 c/5 d/5 c/5 b/4 a/4 c/5 b/4 a/4 f/4 e/4 d/4 e/4 d/4 c/4 b/3 d/4 e/4 f/4 g/4 f#/4 g/4","d/4 e/4 f/4 g/4 a/4 b/4 c/5 e/5 d/5 c/5 b/4 g/4 b/4 a/4 g/4 e/4 a/4 g/4 e/4 f/4 g/4 a/4 b/4 c/5 b/4 a/4 g/4 a/4 b/4 c/5 d/5 e/5 c/5 d/5 e/5 f/5 e/5 d/5 c/5 a/4 b/4 c/5 d/5 b/4 d/5 c/5 b/4 d/5 c/5 b/4 a/4 f#/4 g/4","g/4 a/4 b/4 g/4 a/4 b/4 c/5 a/4 g/4 f/4 e/4 d/4 e/4 g/4 f/4 e/4 a/4 g/4 f/4 e/4 g/4 f/4 e/4 g/4 a/4 b/4 d/5 c/5 b/4 a/4 b/4 d/5 c/5 b/4 g/4 f/4 e/4 f/4 g/4 a/4 b/4 c/5 d/5 e/5 d/5 c/5 b/4 g/4 f/4 a/4 g/4 f#/4 g/4","d/4 e/4 f/4 g/4 a/4 b/4 c/5 e/5 d/5 b/4 c/5 d/5 b/4 a/4 g/4 b/4 a/4 g/4 f/4 e/4 g/4 f/4 g/4 a/4 b/4 c/5 d/5 e/5 d/5 c/5 b/4 a/4 g/4 f/4 e/4 g/4 a/4 g/4 a/4 b/4 a/4 f/4 e/4 d/4 g/4 f/4 d/4 e/4 f/4 g/4 a/4 f#/4 g/4","g/4 f/4 e/4 d/4 e/4 f/4 g/4 a/4 g/4 f/4 d/4 c/4 b/3 d/4 e/4 f/4 e/4 g/4 a/4 b/4 c/5 d/5 c/5 b/4 d/5 c/5 b/4 a/4 b/4 c/5 d/5 b/4 c/5 d/5 c/5 b/4 a/4 g/4 a/4 b/4 a/4 g/4 f/4 e/4 d/4 c/4 b/3 d/4 c/4 d/4 e/4 f#/4 g/4"],"abajo":["g/3 e/3 d/3 c/3 a/2 b/2 c/3 d/3 e/3 f/3 g/3 f/3 e/3 d/3 c/3 b/2 a/2 c/3 b/2 a/2 c/3 d/3 e/3 f/3 g/3 a/3 b/3 c/4 b/3 a/3 g/3 f/3 g/3 a/3 b/3 c/4 a/3 g/3 f/3 e/3 d/3 b/2 c/3 d/3 e/3 f/3 g/3 e/3 f/3 g/3 a/3 f#/3 g/3","g/2 b/2 a/2 g/2 a/2 b/2 c/3 d/3 e/3 g/3 f/3 e/3 b/2 c/3 d/3 e/3 c/3 d/3 e/3 f/3 g/3 a/3 b/3 a/3 f/3 e/3 d/3 f/3 e/3 g/3 f/3 e/3 g/3 a/3 g/3 f/3 e/3 d/3 c/3 e/3 f/3 g/3 a/3 b/3 g/3 a/3 b/3 g/3 f/3 e/3 d/3 f#/3 g/3","g/3 f/3 e/3 d/3 e/3 f/3 g/3 a/3 g/3 f/3 e/3 d/3 b/2 a/2 g/2 b/2 a/2 c/3 b/2 a/2 c/3 d/3 e/3 g/3 f/3 g/3 f/3 d/3 e/3 f/3 g/3 a/3 g/3 f/3 e/3 d/3 e/3 f/3 g/3 a/3 b/3 a/3 g/3 f/3 d/3 e/3 f/3 g/3 f/3 e/3 d/3 f#/3 g/3","g/3 f/3 e/3 d/3 e/3 f/3 g/3 a/3 g/3 f/3 e/3 d/3 b/2 a/2 g/2 b/2 a/2 c/3 d/3 e/3 g/3 f/3 e/3 g/3 f/3 e/3 d/3 b/2 e/3 d/3 e/3 f/3 g/3 a/3 b/3 a/3 e/3 f/3 g/3 a/3 b/3 g/3 f/3 e/3 d/3 c/3 d/3 b/2 c/3 d/3 e/3 f#/3 g/3","g/2 a/2 b/2 c/3 a/2 b/2 c/3 d/3 e/3 f/3 g/3 f/3 e/3 d/3 e/3 f/3 e/3 d/3 c/3 a/2 c/3 d/3 e/3 f/3 g/3 a/3 b/3 g/3 b/3 a/3 g/3 e/3 g/3 f/3 e/3 d/3 e/3 f/3 g/3 a/3 b/3 g/3 f/3 e/3 d/3 b/2 c/3 d/3 c/3 d/3 e/3 f#/3 g/3"]},"eolio":{"arriba":["a/4 g/4 f/4 e/4 a/4 g/4 f/4 e/4 d/4 c/4 d/4 e/4 f/4 g/4 a/4 b/4 c/5 d/5 e/5 c/5 b/4 a/4 g/4 b/4 a/4 g/4 f/4 a/4 g/4 f/4 g/4 a/4 b/4 c/5 d/5 b/4 a/4 c/5 d/5 e/5 d/5 c/5 b/4 g#/4 a/4","a/4 b/4 c/5 b/4 a/4 g/4 f/4 e/4 d/4 c/4 d/4 e/4 f/4 g/4 a/4 b/4 c/5 e/5 d/5 c/5 b/4 c/5 d/5 e/5 d/5 c/5 b/4 a/4 g/4 f/4 e/4 g/4 a/4 b/4 c/5 d/5 e/5 c/5 d/5 e/5 d/5 c/5 b/4 g#/4 a/4","a/4 g/4 f/4 e/4 a/4 g/4 f/4 e/4 d/4 c/4 d/4 e/4 f/4 g/4 a/4 b/4 c/5 d/5 e/5 c/5 b/4 a/4 g/4 e/4 a/4 g/4 f/4 a/4 g/4 f/4 e/4 g/4 a/4 b/4 c/5 d/5 e/5 d/5 c/5 e/5 d/5 c/5 b/4 g#/4 a/4","e/4 f/4 g/4 a/4 e/4 f/4 g/4 a/4 b/4 c/5 d/5 b/4 a/4 g/4 f/4 d/4 e/4 f/4 g/4 a/4 c/5 b/4 a/4 g/4 a/4 b/4 c/5 d/5 e/5 f/5 e/5 c/5 b/4 a/4 b/4 d/5 e/5 c/5 d/5 e/5 d/5 c/5 b/4 g#/4 a/4","a/4 b/4 c/5 a/4 g/4 f/4 e/4 g/4 d/4 e/4 f/4 g/4 f/4 a/4 b/4 a/4 c/5 d/5 e/5 d/5 c/5 b/4 g/4 b/4 a/4 g/4 f/4 a/4 g/4 f/4 e/4 g/4 a/4 b/4 c/5 d/5 e/5 c/5 d/5 e/5 d/5 c/5 b/4 g#/4 a/4"],"abajo":["a/2 c/3 d/3 f/3 e/3 d/3 c/3 e/3 d/3 c/3 b/2 d/3 b/2 c/3 d/3 b/2 a/2 c/3 d/3 e/3 c/3 d/3 e/3 g/3 a/3 f/3 g/3 a/3 g/3 f/3 e/3 c/3 b/2 d/3 c/3 b/2 a/2 b/2 c/3 e/3 d/3 c/3 b/2 g#/2 a/2","a/3 g/3 f/3 g/3 a/3 b/3 c/4 a/3 g/3 f/3 e/3 d/3 b/2 c/3 d/3 e/3 f/3 g/3 a/3 b/3 c/4 d/4 c/4 b/3 a/3 g/3 f/3 a/3 g/3 f/3 e/3 c/3 b/2 d/3 e/3 f/3 e/3 d/3 e/3 f/3 g/3 a/3 b/3 g#/3 a/3","a/3 g/3 f/3 d/3 e/3 f/3 g/3 a/3 g/3 f/3 d/3 c/3 b/2 d/3 c/3 b/2 a/2 b/2 c/3 e/3 c/3 d/3 e/3 c/3 d/3 e/3 f/3 g/3 a/3 b/3 c/4 a/3 b/3 c/4 b/3 g/3 a/3 b/3 c/4 a/3 g/3 f/3 e/3 g#/3 a/3","a/3 f/3 g/3 f/3 e/3 d/3 c/3 a/2 g/2 a/2 b/2 d/3 b/2 c/3 d/3 f/3 e/3 d/3 c/3 a/2 c/3 d/3 e/3 c/3 d/3 e/3 f/3 a/3 g/3 f/3 e/3 c/3 b/2 d/3 c/3 b/2 a/2 b/2 c/3 d/3 e/3 g/3 a/3 g#/3 a/3","a/2 b/2 c/3 d/3 e/3 f/3 g/3 a/3 g/3 f/3 e/3 d/3 b/2 c/3 d/3 e/3 f/3 a/3 g/3 f/3 e/3 c/3 d/3 e/3 d/3 f/3 e/3 d/3 c/3 d/3 e/3 g/3 f/3 e/3 d/3 e/3 f/3 g/3 a/3 f/3 g/3 a/3 b/3 g#/3 a/3"]},"jonico":{"arriba":["c/5 d/5 e/5 c/5 b/4 a/4 g/4 b/4 a/4 g/4 f/4 a/4 b/4 c/5 d/5 e/5 g/5 f/5 e/5 c/5 f/5 e/5 d/5 c/5 b/4 a/4 g/4 b/4 c/5 e/5 d/5 c/5 a/4 g/4 f/4 a/4 g/4 e/4 f/4 g/4 b/4 c/5 d/5 b/4 c/5","g/4 a/4 b/4 c/5 g/5 f/5 e/5 d/5 c/5 b/4 a/4 c/5 b/4 a/4 g/4 b/4 c/5 d/5 e/5 g/5 f/5 e/5 d/5 c/5 b/4 a/4 g/4 b/4 c/5 d/5 e/5 c/5 d/5 e/5 f/5 a/5 g/5 f/5 e/5 g/5 f/5 e/5 d/5 b/4 c/5","g/4 a/4 b/4 c/5 g/4 b/4 a/4 g/4 a/4 b/4 c/5 a/4 b/4 c/5 d/5 e/5 g/5 f/5 e/5 d/5 c/5 b/4 a/4 c/5 b/4 g/4 a/4 b/4 c/5 d/5 e/5 c/5 d/5 e/5 f/5 a/5 g/5 f/5 e/5 c/5 b/4 a/4 d/5 b/4 c/5","g/4 f/4 e/4 f/4 g/4 a/4 b/4 g/4 a/4 b/4 c/5 d/5 e/5 f/5 g/5 e/5 g/5 f/5 e/5 d/5 c/5 b/4 a/4 c/5 b/4 a/4 g/4 a/4 b/4 c/5 d/5 c/5 d/5 e/5 f/5 d/5 c/5 b/4 a/4 g/4 f/4 g/4 a/4 b/4 c/5","c/5 d/5 e/5 d/5 c/5 b/4 a/4 g/4 a/4 b/4 c/5 d/5 e/5 f/5 g/5 a/5 g/5 f/5 e/5 d/5 c/5 e/5 f/5 e/5 g/5 f/5 e/5 d/5 c/5 b/4 a/4 g/4 a/4 b/4 c/5 d/5 c/5 b/4 g/4 a/4 b/4 c/5 d/5 b/4 c/5"],"abajo":["c/4 b/3 a/3 f/3 g/3 a/3 b/3 c/4 d/4 e/4 f/4 d/4 e/4 f/4 e/4 d/4 c/4 b/3 a/3 g/3 f/3 a/3 g/3 f/3 e/3 g/3 a/3 b/3 c/4 d/4 c/4 b/3 a/3 g/3 a/3 b/3 c/4 d/4 e/4 c/4 b/3 a/3 g/3 b/3 c/4","c/4 b/3 a/3 c/4 g/3 a/3 c/4 b/3 a/3 g/3 f/3 a/3 b/3 c/4 d/4 e/4 c/4 b/3 g/3 a/3 c/4 d/4 e/4 f/4 e/4 d/4 c/4 b/3 g/3 a/3 c/4 b/3 a/3 g/3 f/3 d/3 e/3 f/3 g/3 a/3 f/3 g/3 a/3 b/3 c/4","c/4 b/3 a/3 f/3 g/3 a/3 b/3 c/4 d/4 e/4 f/4 d/4 e/4 f/4 e/4 d/4 c/4 b/3 c/4 b/3 a/3 f/3 g/3 a/3 b/3 c/4 d/4 e/4 c/4 d/4 e/4 c/4 d/4 e/4 f/4 d/4 c/4 b/3 a/3 g/3 f/3 g/3 a/3 b/3 c/4","c/4 b/3 a/3 b/3 c/4 d/4 e/4 c/4 d/4 e/4 f/4 d/4 e/4 f/4 e/4 d/4 c/4 b/3 a/3 g/3 f/3 a/3 b/3 c/4 e/4 d/4 e/4 d/4 c/4 b/3 a/3 g/3 f/3 d/3 e/3 f/3 g/3 a/3 b/3 c/4 b/3 a/3 g/3 b/3 c/4","c/3 d/3 e/3 f/3 g/3 a/3 c/4 b/3 a/3 g/3 f/3 d/3 e/3 f/3 g/3 b/3 c/4 d/4 e/4 d/4 c/4 a/3 b/3 c/4 e/4 d/4 c/4 b/3 g/3 f/3 e/3 g/3 a/3 b/3 c/4 d/4 c/4 b/3 c/4 e/4 b/3 c/4 d/4 b/3 c/4"]}},"4":{"dorico":{"arriba":["a/4 d/5 c/5 b/4 b/5 a/5 f/5 e/5 d/5 c#/5 d/5","a/4 d/5 c/5 b/4 d/5 a/5 f/5 e/5 d/5 c#/5 d/5","a/5 d/5 c/5 b/4 b/5 a/5 f/5 e/5 d/5 c#/5 d/5","a/5 d/5 c/5 b/4 d/5 a/5 f/5 e/5 d/5 c#/5 d/5"],"abajo":["d/4 a/3 c/4 b/3 e/4 d/4 f/4 e/4 d/4 c#/4 d/4","d/3 d/4 c/4 b/3 e/4 d/4 f/4 e/4 d/4 c#/4 d/4","d/4 a/3 c/4 b/3 e/3 d/3 f/3 e/3 d/3 c#/3 d/3","d/3 d/4 c/4 b/3 e/3 d/3 f/3 e/3 d/3 c#/3 d/3","d/3 a/2 c/3 b/2 e/3 d/3 f/3 e/3 d/3 c#/3 d/3"]},"frigio":{"arriba":["e/5 g/5 f/5 e/5 c/5 f/5 e/5 c/5 d/5 e/5","b/4 a/4 b/4 a/4 e/5 c/5 b/4 e/5 d/5 e/5","e/5 g/5 f/5 e/5 c/5 e/5 b/4 e/5 d/5 e/5","b/4 a/4 f/5 e/5 c/5 f/5 e/5 c/5 d/5 e/5","e/5 a/4 b/4 a/4 e/5 c/5 b/4 e/5 d/5 e/5"],"abajo":["e/3 f/3 f/2 c/3 d/3 f/3 e/3 a/3 d/3 e/3","e/3 f/3 f/2 a/2 f/2 f/3 e/3 a/3 d/3 e/3","e/3 f/3 f/2 f/3 c/3 f/3 e/3 a/3 d/3 e/3","e/3 f/3 f/2 c/3 f/2 f/3 e/3 a/3 d/3 e/3","e/3 f/3 f/2 f/3 f/2 f/3 e/3 a/3 d/3 e/3"]},"lidio":{"arriba":["c/6 b/5 a/5 d/5 a/5 g/5 f/5 e/5 f/5 d/5 e/5 f/5","f/5 e/5 a/4 c/5 b/4 g/5 f/5 e/5 f/5 d/5 e/5 f/5","f/5 e/5 a/5 d/5 a/5 g/5 f/5 e/5 f/5 d/5 e/5 f/5","c/6 b/5 a/5 d/5 a/5 g/5 f/5 e/5 a/5 d/5 e/5 f/5","f/5 e/5 a/4 d/5 b/4 g/5 f/5 e/5 f/5 d/5 e/5 f/5"],"abajo":["f/4 e/4 d/4 d/3 b/3 a/3 f/4 e/4 d/4 f/4 e/4 f/4","f/4 e/4 d/4 d/3 b/3 a/3 f/3 a/3 d/3 f/3 e/3 f/3","f/4 e/4 d/4 d/3 b/3 a/3 f/3 e/3 d/3 f/3 e/3 f/3","f/4 e/4 d/4 d/3 b/3 a/3 f/3 f/4 f/3 f/4 e/4 f/4"]},"mixolidio":{"arriba":["g/4 e/4 d/4 e/4 e/5 c/5 b/4 d/5 c/5 a/4 b/4 g/4 f#/4 g/4","g/4 a/4 g/4 e/4 e/5 c/5 b/4 d/5 c/5 a/4 b/4 g/4 f#/4 g/4","g/4 e/4 d/4 e/4 e/5 c/5 b/4 g/4 b/4 a/4 b/4 g/4 f#/4 g/4","g/4 a/4 g/4 e/4 e/5 c/5 b/4 g/4 b/4 a/4 b/4 g/4 f#/4 g/4","g/4 e/4 d/4 e/4 e/5 c/5 b/4 g/4 c/5 a/4 b/4 g/4 f#/4 g/4"],"abajo":[]},"eolio":{"arriba":["a/4 e/5 d/5 f/5 e/5 c/5 d/5 c/5 b/4 a/4 g#/4 a/4","a/4 g/4 b/4 a/4 e/5 c/5 d/5 c/5 b/4 a/4 g#/4 a/4","a/4 e/5 d/5 a/4 e/5 c/5 d/5 c/5 b/4 a/4 g#/4 a/4","e/4 e/5 d/5 f/5 e/5 c/5 d/5 c/5 b/4 a/4 g#/4 a/4","a/4 g/4 d/5 a/4 e/5 c/5 d/5 c/5 b/4 a/4 g#/4 a/4"],"abajo":["a/2 e/3 d/3 b/2 a/2 e/3 d/3 c/3 b/2 a/2 g#/2 a/2","a/3 e/3 d/3 b/2 a/2 e/3 d/3 c/3 b/2 a/2 g#/2 a/2","a/2 a/3 g/3 b/3 a/3 e/3 d/3 c/3 b/2 a/2 g#/2 a/2","a/2 e/3 d/3 f/3 e/3 a/2 d/3 c/3 b/2 a/2 g#/2 a/2","a/2 e/3 d/3 f/3 e/3 a/3 d/3 c/3 b/2 a/2 g#/2 a/2"]},"jonico":{"arriba":["c/5 g/5 f/5 e/5 g/5 f/5 e/5 c/5 d/5 c/5 b/4 c/5","g/5 e/5 d/5 e/5 g/5 f/5 e/5 c/5 d/5 c/5 b/4 c/5","c/5 g/5 f/5 e/5 c/5 f/5 e/5 c/5 d/5 c/5 b/4 c/5","g/5 e/5 d/5 e/5 c/5 f/5 e/5 c/5 d/5 c/5 b/4 c/5","g/5 c/5 f/5 e/5 g/5 f/5 e/5 c/5 d/5 c/5 b/4 c/5"],"abajo":["c/4 a/3 f/3 e/3 g/3 f/3 e/3 e/4 d/4 c/4 b/3 c/4","c/4 a/3 d/4 c/4 g/3 f/3 e/3 e/4 d/4 c/4 b/3 c/4","c/3 a/3 f/3 e/3 g/3 f/3 e/3 e/4 d/4 c/4 b/3 c/4","c/4 a/3 f/3 e/3 g/3 f/3 e/3 a/2 d/3 c/3 b/2 c/3","c/4 a/3 f/3 e/3 g/3 f/3 e/3 a/3 d/3 c/3 b/2 c/3"]}}};/*FIN-BANCO-ESP*/

  var ROJO = '#b3261e', DORADO = '#8b6914';
  var CSS = [
    '.tm-cpe{background:#fff;border:1px solid #d8d0b8;border-radius:12px;padding:20px;position:relative;box-shadow:0 10px 30px rgba(0,0,0,.05);margin:24px 0;color:#1a1a1a}',
    '.tm-cpe::before{content:"";position:absolute;top:0;left:0;right:0;height:4px;background:#8b6914;border-radius:12px 12px 0 0}',
    '.tm-cpe-grupo{margin:10px 0 4px;font-size:.9rem;font-weight:700}',
    '.tm-cpe-fila{display:flex;flex-wrap:wrap;gap:8px}',
    '.tm-cpe-btn{font:inherit;font-size:.95rem;font-weight:700;min-width:44px;min-height:44px;padding:8px 12px;border:1px solid #d8d0b8;background:#f5f2ea;color:#1a1a1a;border-radius:6px;cursor:pointer}',
    '.tm-cpe-btn:hover:not(:disabled){border-color:#8b6914}',
    '.tm-cpe-btn:disabled{opacity:.45;cursor:default}',
    '.tm-cpe-btn[aria-pressed="true"]{background:#8b6914;border-color:#8b6914;color:#fff}',
    '.tm-cpe-btn.tm-cpe-prim{background:#8b6914;border-color:#8b6914;color:#fff}',
    '.tm-cpe-btn.tm-cpe-neg{background:#1a1a1a;border-color:#1a1a1a;color:#fff}',
    '.tm-cpe button:focus-visible,.tm-cpe-pent:focus-visible{outline:3px solid #1f5fa6;outline-offset:2px}',
    '.tm-cpe-ayuda{font-size:.95rem;color:#333;margin:12px 0 0}',
    '.tm-cpe-aviso{font-size:.92rem;color:#5c4a10;background:#faf6ea;border-left:3px solid #8b6914;padding:6px 10px;margin:10px 0 0}',
    '.tm-cpe-scroll{overflow-x:auto;-webkit-overflow-scrolling:touch;margin:12px 0 0}',
    '.tm-cpe-pent{position:relative;background:#fdfcf9;border:1px solid #e8e0cc;border-radius:8px;min-height:230px;display:flex;justify-content:center;align-items:center;overflow:hidden;touch-action:none;cursor:crosshair;user-select:none;-webkit-user-select:none}',
    '.tm-cpe-pent svg{max-width:100%;height:auto;display:block}',
    '.tm-cpe-sel{position:absolute;background:rgba(139,105,20,.12);border:2px solid rgba(139,105,20,.55);border-radius:6px;pointer-events:none;display:none}',
    '.tm-cpe-linea{position:absolute;height:2px;background:rgba(139,105,20,.55);pointer-events:none;display:none}',
    '.tm-cpe-lupa{position:fixed;display:none;pointer-events:none;z-index:9999;background:#fdfcf9;border:2px solid #333;border-radius:12px;padding:4px 8px 6px;box-shadow:0 8px 28px rgba(0,0,0,.35);transform:translate(-50%,calc(-100% - 18px));text-align:center}',
    '.tm-cpe-lupa b{display:block;font-size:1rem;color:#1a1a1a}',
    '.tm-cpe-nums{position:relative;height:24px;margin:4px 0 0;font-size:.9rem;font-weight:700;color:#5c4a10}',
    '.tm-cpe-nums.tm-cpe-chicos{font-size:.78rem}',
    '.tm-cpe-nums span{position:absolute;top:2px;transform:translateX(-50%);white-space:nowrap}',
    '.tm-cpe-nums span.tm-cpe-mal{color:#b3261e}',
    '.tm-cpe-desliza{display:none;font-size:.85rem;color:#555;margin:4px 0 0}',
    '.tm-cpe-res{margin:14px 0 0;font-size:1rem}',
    '.tm-cpe-res h4{margin:12px 0 6px;font-size:1rem}',
    '.tm-cpe-res ol{margin:0;padding-left:1.4em}.tm-cpe-res li{margin:4px 0}',
    '.tm-cpe-ok{color:#1e6b33;font-weight:800}',
    '.tm-cpe-err{color:#b3261e;font-weight:800}',
    '.tm-cpe-sol{margin:16px 0 0;border-top:1px solid #e8e0cc;padding-top:12px}',
    '.tm-cpe-pent2{display:flex;justify-content:center;min-height:150px;align-items:center}',
    '.tm-cpe-pent2 svg{max-width:100%;height:auto}',
    '.tm-cpe-preg{font-size:1.05rem;font-weight:700;margin:14px 0 8px}',
    '.tm-cpe-opts{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:8px}',
    '.tm-cpe-opts .tm-cpe-btn.tm-bien{background:#1e6b33;border-color:#1e6b33;color:#fff}',
    '.tm-cpe-opts .tm-cpe-btn.tm-malo{background:#b3261e;border-color:#b3261e;color:#fff}',
    '.tm-cpe-cuenta{font-size:.95rem;color:#444;margin:8px 0 0}',
    '@media(max-width:520px){.tm-cpe{padding:14px}.tm-cpe-pent{min-height:190px}.tm-cpe-btn{padding:8px 8px;font-size:.9rem}}'
  ].join('');
  function estilos() {
    if (document.querySelector('style[data-tm-cpe]')) return;
    var st = document.createElement('style'); st.setAttribute('data-tm-cpe', ''); st.textContent = CSS; document.head.appendChild(st);
  }

  var TOP_D = { sol: 38, fa: 26 };   // la línea superior del pentagrama: Fa5 en clave de sol, La3 en clave de fa
  var ANCHO_COMPAS = { 1: 0, 2: 60, 3: 92, 4: 60 };   // ancho mínimo de cada compás (px) para que se lea en el móvil
  function claveDe(keys) { var m = keys.reduce(function (a, k) { return a + nota(k).d; }, 0) / keys.length; return m >= 27 ? 'sol' : 'fa'; }
  function azar(a) { return a[Math.floor(Math.random() * a.length)]; }
  function barajar(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function pos2txt(pos) { return pos === 'arriba' ? T('arriba', 'above') : T('abajo', 'below'); }
  var ESP_TXT = { 1: T('1.ª especie', '1st species'), 2: T('2.ª especie', '2nd species'), 3: T('3.ª especie', '3rd species'), 4: T('4.ª especie', '4th species') };
  var ESP_AYUDA = {
    1: T('Una redonda contra cada redonda del cantus firmus. Todos los intervalos, consonantes.', 'One whole note against each whole note of the cantus firmus. Every interval consonant.'),
    2: T('Dos blancas por compás (el primero empieza con silencio de blanca). La primera, consonante; la segunda puede ser disonante si es nota de paso.', 'Two half notes per measure (the first measure starts with a half rest). The first is consonant; the second may be dissonant if it is a passing tone.'),
    3: T('Cuatro negras por compás. La primera, consonante; las demás pueden ser notas de paso, bordaduras o la cambiata.', 'Four quarter notes per measure. The first is consonant; the others may be passing tones, neighbor tones or the cambiata.'),
    4: T('Síncopas: escribe la blanca de la parte débil, que se liga sola a la parte fuerte del compás siguiente. Si allí queda disonante, la nota siguiente tiene que bajar un grado a una consonancia.', 'Syncopations: write the half note on the weak beat; it is tied automatically to the strong beat of the next measure. If it is dissonant there, the next note must step down to a consonance.')
  };
  var cuenta = 0;

  /* ---------- especie, ritmo, análisis y bancos ---------- */
  function conf(esp, cfId, pos) {
    var o = esp === 1 ? { penRedonda: false, sinSolucion: false } : E.opciones(esp, cfId, pos), n = C.CF[cfId].notas.length;
    return { esp: esp, cfId: cfId, pos: pos, cf: C.CF[cfId].notas, n: n, pr: o.penRedonda, sinSolucion: o.sinSolucion, rit: E.ritmo(esp, n, o.penRedonda), L: E.libres(esp, n, o.penRedonda).length };
  }
  function tiposDe(esp) { return esp === 1 ? C.TIPOS : E.TIPOS; }
  /* análisis con la misma forma para todas las especies: { errores [{ tipo, cols, notas, texto }], consejos, cabezas [{ j, iv }], faltan } */
  function analizarGen(k, notas, op) {
    op = op || {};
    if (k.esp === 1) {
      var r = C.analizar(k.cf, notas, k.pos, op.hasta != null ? { hasta: op.hasta } : {});
      var adapta = function (e) { return { tipo: e.tipo, cols: e.cols, notas: e.cols, texto: e.texto }; };
      var cab = []; notas.forEach(function (x, i) { if (x && r.intervalos[i]) cab.push({ j: i, m: i, iv: r.intervalos[i] }); });
      return { errores: r.errores.map(adapta), consejos: r.consejos.map(adapta), cabezas: cab, faltan: r.faltan };
    }
    return E.analizarEspecie(k.esp, k.cf, notas, k.pos, { penRedonda: k.pr, hasta: op.hasta });
  }
  function soluciones(k) {
    var l = k.esp === 1 ? ((BANCO[k.cfId] || {})[k.pos] || []) : (((BANCO_ESP[k.esp] || {})[k.cfId] || {})[k.pos] || []);
    return l.map(function (s) { return s.split(' '); });
  }

  /* dibuja el sistema cantus firmus + contrapunto; devuelve una promesa con la geometría */
  function dibujarSistema(cont, k, notas, op) {
    op = op || {};
    var claveCP = k.pos === 'arriba' ? 'sol' : 'fa';
    var vCF = { clave: claveDe(k.cf), compases: k.cf.map(function (x) { return [{ k: x, d: 'w' }]; }) };
    var vCP = { clave: claveCP, compases: E.compasesCP(k.esp, k.n, notas, op.colores || [], k.pr) };
    var voces = k.pos === 'arriba' ? [vCP, vCF] : [vCF, vCP];
    var son = E.sonidosCP(k.esp, k.n, notas, k.pr);
    var alt = T('Pentagrama: cantus firmus ', 'Staff: cantus firmus ') + k.cf.map(nombre).join(', ') + T('; contrapunto ', '; counterpoint ') + pos2txt(k.pos) + ': ' +
      (son.length ? son.map(function (s) { return nombre(s.k); }).join(', ') : T('vacío', 'empty'));
    return window.tmNotacion.dibujar(cont, C.sistema(voces), { escala: op.escala || 1, separacion: 0.5, noLineal: 0.1, id: op.id, alt: alt });
  }
  /* el SVG no se encoge por debajo de un ancho legible: el pentagrama se desliza dentro de su caja */
  function ajustarAncho(svg, caja, k, aviso) {
    var nat = +svg.getAttribute('width') || svg.getBoundingClientRect().width, cont = caja.clientWidth;
    var ancho = Math.min(nat, Math.max(cont, ANCHO_COMPAS[k.esp] * k.n));
    var hijo = caja.firstElementChild;
    if (ancho > cont + 1) { hijo.style.width = ancho + 'px'; svg.style.width = ancho + 'px'; svg.style.maxWidth = 'none'; }
    else { hijo.style.width = ''; svg.style.width = ''; svg.style.maxWidth = '100%'; }
    if (aviso) aviso.style.display = caja.scrollWidth > caja.clientWidth + 2 ? 'block' : 'none';
    return ancho > cont + 1;
  }
  function ponerNumeros(nums, svg, cab, malos, cpStaff, esp) {
    var heads = C.cabezasPorPentagrama(svg, nums)[cpStaff] || [];
    nums.classList.toggle('tm-cpe-chicos', esp === 3);
    nums.innerHTML = heads.map(function (h, i) {
      var c = cab[i]; if (!c) return '';
      return '<span' + (malos.indexOf(c.j) >= 0 ? ' class="tm-cpe-mal"' : '') + ' style="left:' + h.x.toFixed(1) + 'px">' + (c.iv.cruce ? '×' : c.iv.num) + '</span>';
    }).join('');
  }
  function sonar(k, notas, b, estado) {
    if (!window.tmPiano) return;
    var restaurar = function (solo) { if (!solo && window.tmPiano.stopAll) window.tmPiano.stopAll(); estado.n++; b.removeAttribute('data-sonando'); b.textContent = b.getAttribute('data-txt'); };
    if (b.getAttribute('data-sonando')) { restaurar(); return; }
    if (window.tmPiano.stopAll) window.tmPiano.stopAll();
    var g = ++estado.n; b.setAttribute('data-sonando', '1'); b.textContent = '■ ' + T('Parar', 'Stop');
    var voces = [k.cf.map(function (x, i) { return { k: x, t: i * 4, dur: 4 }; }), E.sonidosCP(k.esp, k.n, notas, k.pr)];
    C.tocarVoces(voces, k.esp === 3 ? 0.26 : 0.3).then(function (t) { setTimeout(function () { if (g === estado.n) restaurar(true); }, (t || 0) * 1000); });
  }
  function botonesEspecie(esp) {
    return '<div class="tm-cpe-grupo">' + esc(T('Especie', 'Species')) + '</div><div class="tm-cpe-fila">' +
      [1, 2, 3, 4].map(function (e) { return '<button type="button" class="tm-cpe-btn" data-esp="' + e + '" aria-pressed="' + (e === esp) + '">' + esc(ESP_TXT[e]) + '</button>'; }).join('') + '</div>';
  }

  /* ================= Escribe el contrapunto ================= */
  function montarEscribir(el) {
    var uid = 'tmcpe' + (++cuenta);
    var est = { esp: +(el.getAttribute('data-esp') || 1), cf: 'dorico', pos: 'arriba', notas: [], sel: 0, ultima: null, revisado: null, solucion: null };
    var botonesCF = Object.keys(C.CF).map(function (id) { return '<button type="button" class="tm-cpe-btn" data-cf="' + id + '">' + esc(C.CF[id].nombre) + '</button>'; }).join('');
    el.innerHTML = botonesEspecie(est.esp) +
      '<div class="tm-cpe-grupo">' + esc(T('Cantus firmus (de Fux)', 'Cantus firmus (from Fux)')) + '</div><div class="tm-cpe-fila">' + botonesCF + '</div>' +
      '<div class="tm-cpe-grupo">' + esc(T('Contrapunto', 'Counterpoint')) + '</div><div class="tm-cpe-fila">' +
      '<button type="button" class="tm-cpe-btn" data-pos="arriba">' + esc(T('Arriba', 'Above')) + '</button><button type="button" class="tm-cpe-btn" data-pos="abajo">' + esc(T('Abajo', 'Below')) + '</button></div>' +
      '<p class="tm-cpe-ayuda tm-cpe-especie"></p><p class="tm-cpe-aviso" hidden></p>' +
      '<p class="tm-cpe-ayuda">' + esc(T('Toca el pentagrama del contrapunto en el sitio de cada nota (o arrastra para afinar la altura). Al soltar, el cursor pasa a la nota siguiente que falta. Para un sostenido o un bemol, pulsa ♯ o ♭ justo después de poner la nota (o selecciónala con ◀ ▶). También puedes usar las flechas del teclado.',
        'Tap the counterpoint staff where each note goes (or drag to fine-tune the pitch). When you let go, the cursor moves to the next missing note. For a sharp or a flat, press ♯ or ♭ right after placing the note (or select it with ◀ ▶). You can also use the arrow keys.')) + '</p>' +
      '<div class="tm-cpe-scroll"><div><div class="tm-cpe-pent" tabindex="0" role="application" aria-label="' + esc(T('Pentagrama para escribir el contrapunto. Flechas izquierda y derecha: nota anterior o siguiente; arriba y abajo: altura; Supr: borrar.', 'Staff for writing the counterpoint. Left and right arrows: previous or next note; up and down: pitch; Delete: erase.')) + '">' +
      '<span class="tm-cp-cargando">' + esc(T('Cargando el pentagrama…', 'Loading the staff…')) + '</span><div class="tm-cpe-sel"></div><div class="tm-cpe-linea"></div></div>' +
      '<div class="tm-cpe-nums" aria-hidden="true"></div></div></div>' +
      '<p class="tm-cpe-desliza">' + esc(T('Desliza el pentagrama hacia los lados para verlo entero.', 'Swipe the staff sideways to see all of it.')) + '</p>' +
      '<div class="tm-cpe-lupa" aria-hidden="true"><div class="tm-cpe-lstaff"></div><b></b></div>' +
      '<div class="tm-cpe-fila" style="margin-top:6px">' +
      '<button type="button" class="tm-cpe-btn" data-a="izq" aria-label="' + esc(T('Nota anterior', 'Previous note')) + '">◀</button>' +
      '<button type="button" class="tm-cpe-btn" data-a="der" aria-label="' + esc(T('Nota siguiente', 'Next note')) + '">▶</button>' +
      '<button type="button" class="tm-cpe-btn" data-a="sube" aria-label="' + esc(T('Subir la nota', 'Raise the note')) + '">▲</button>' +
      '<button type="button" class="tm-cpe-btn" data-a="baja" aria-label="' + esc(T('Bajar la nota', 'Lower the note')) + '">▼</button>' +
      '<button type="button" class="tm-cpe-btn" data-alt="1" aria-label="' + esc(T('Sostenido', 'Sharp')) + '">♯</button>' +
      '<button type="button" class="tm-cpe-btn" data-alt="-1" aria-label="' + esc(T('Bemol', 'Flat')) + '">♭</button>' +
      '<button type="button" class="tm-cpe-btn" data-alt="0" aria-label="' + esc(T('Becuadro', 'Natural')) + '">♮</button>' +
      '<button type="button" class="tm-cpe-btn" data-a="borrar">' + esc(T('Borrar', 'Erase')) + '</button></div>' +
      '<p class="tm-cpe-cuenta" aria-live="polite"></p>' +
      '<div class="tm-cpe-fila" style="margin-top:10px">' +
      '<button type="button" class="tm-cpe-btn tm-cpe-prim" data-a="comprobar">' + esc(T('Comprobar', 'Check')) + '</button>' +
      '<button type="button" class="tm-cpe-btn tm-cpe-neg" data-a="tocar" data-txt="▶ ' + esc(T('Escuchar', 'Listen')) + '">▶ ' + esc(T('Escuchar', 'Listen')) + '</button>' +
      '<button type="button" class="tm-cpe-btn" data-a="solucion">' + esc(T('Ver una solución', 'Show a solution')) + '</button>' +
      '<button type="button" class="tm-cpe-btn" data-a="vaciar">' + esc(T('Empezar de nuevo', 'Start over')) + '</button></div>' +
      '<div class="tm-cpe-res" aria-live="polite"></div><div class="tm-cpe-sol" hidden></div>';
    var pent = el.querySelector('.tm-cpe-pent'), caja = el.querySelector('.tm-cpe-scroll'), nums = el.querySelector('.tm-cpe-nums'), res = el.querySelector('.tm-cpe-res');
    var solBox = el.querySelector('.tm-cpe-sol'), cuentaTxt = el.querySelector('.tm-cpe-cuenta'), selBox = el.querySelector('.tm-cpe-sel'), linea = el.querySelector('.tm-cpe-linea');
    var lupa = el.querySelector('.tm-cpe-lupa'), lstaff = el.querySelector('.tm-cpe-lstaff'), lnom = lupa.querySelector('b');
    var ayudaEsp = el.querySelector('.tm-cpe-especie'), aviso = el.querySelector('.tm-cpe-aviso'), desliza = el.querySelector('.tm-cpe-desliza');
    var svgActual = null, geo = null, sonido = { n: 0 }, K = null;
    var cpStaff = function () { return est.pos === 'arriba' ? 0 : 1; };
    var claveCP = function () { return est.pos === 'arriba' ? 'sol' : 'fa'; };

    function reiniciar() {
      K = conf(est.esp, est.cf, est.pos);
      est.notas = new Array(K.L).fill(null); est.sel = 0; est.ultima = null; est.revisado = null; est.solucion = null;
      solBox.hidden = true; solBox.innerHTML = ''; res.innerHTML = '';
    }
    function refrescarBotones() {
      el.querySelectorAll('[data-esp]').forEach(function (b) { b.setAttribute('aria-pressed', String(+b.getAttribute('data-esp') === est.esp)); });
      el.querySelectorAll('[data-cf]').forEach(function (b) {
        var id = b.getAttribute('data-cf'), sin = est.esp > 1 && E.opciones(est.esp, id, est.pos).sinSolucion;
        b.disabled = sin; b.title = sin ? T('Con el contrapunto abajo, este cantus firmus no tiene solución en cuarta especie sin romper una síncopa.', 'With the counterpoint below, this cantus firmus has no fourth-species solution without breaking a syncopation.') : '';
        b.setAttribute('aria-pressed', String(id === est.cf));
      });
      el.querySelectorAll('[data-pos]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-pos') === est.pos)); });
      ayudaEsp.textContent = ESP_AYUDA[est.esp];
      var av = '';
      if (K.pr) av = T('Con este cantus firmus y el contrapunto arriba, el penúltimo compás es una redonda, como permite Fux: con dos blancas no hay cadencia posible.', 'With this cantus firmus and the counterpoint above, the next-to-last measure is a whole note, as Fux allows: with two half notes no cadence is possible.');
      if (est.esp > 1 && E.opciones(est.esp, 'mixolidio', 'abajo').sinSolucion && est.pos === 'abajo') av = (av ? av + ' ' : '') + T('Sol mixolidio no está disponible aquí: con el contrapunto abajo y todas las síncopas ligadas no tiene solución (Fux rompería una síncopa).', 'G Mixolydian is not available here: with the counterpoint below and every syncopation tied it has no solution (Fux would break one syncopation).');
      aviso.hidden = !av; aviso.textContent = av;
      var hay = est.notas.filter(Boolean).length, c = K.rit.filter(function (x) { return x.j === est.sel && x.tipo === 'libre'; })[0];
      cuentaTxt.textContent = T('Compás ' + (c.m + 1) + ' de ' + K.n + ' · llevas ' + hay + ' de ' + K.L + ' notas.', 'Measure ' + (c.m + 1) + ' of ' + K.n + ' · ' + hay + ' of ' + K.L + ' notes written.');
    }
    /* geometría de cada casilla: desde la cabeza del cantus firmus de su compás hasta el final del compás */
    function cajas() {
      if (!geo) return [];
      var cfHeads = C.cabezasPorPentagrama(svgActual, pent)[1 - cpStaff()] || [];
      return K.rit.map(function (c) {
        var comp = geo.compases[c.m], h = cfHeads[c.m]; if (!comp || !h) return null;
        var ini = h.x - 12, W = comp.der - ini, off = c.t - c.m * 4, dur = C.DUR[c.d];
        return { c: c, izq: ini + off / 4 * W, der: ini + (off + dur) / 4 * W };
      });
    }
    function cajaDe(j) { var cs = cajas(); for (var i = 0; i < cs.length; i++) if (cs[i] && cs[i].c.tipo === 'libre' && cs[i].c.j === j) return cs[i]; return null; }
    function colocarMarcas() {
      if (!svgActual) return;
      geo = C.lineasPorPentagrama(svgActual, pent);
      var b = cajaDe(est.sel), l = geo.lineas[cpStaff()];
      if (b && l && l.length === 5) {
        var sp = (l[4] - l[0]) / 4;
        selBox.style.display = 'block'; selBox.style.left = (b.izq + 1) + 'px'; selBox.style.width = Math.max(10, b.der - b.izq - 2) + 'px';
        selBox.style.top = (l[0] - 3.5 * sp) + 'px'; selBox.style.height = (11 * sp) + 'px';
        if (b.izq < caja.scrollLeft + 8 || b.der > caja.scrollLeft + caja.clientWidth - 8) caja.scrollLeft = Math.max(0, b.izq - caja.clientWidth / 3);
      }
      var malos = est.revisado ? [].concat.apply([], est.revisado.errores.map(function (e) { return e.notas; })) : [];
      ponerNumeros(nums, svgActual, analizarGen(K, est.notas).cabezas, malos, cpStaff(), est.esp);
    }
    function dibujar() {
      var malos = est.revisado ? [].concat.apply([], est.revisado.errores.map(function (e) { return e.notas; })) : [];
      var colores = est.notas.map(function (x, i) { return i === est.sel ? DORADO : malos.indexOf(i) >= 0 ? ROJO : undefined; });
      var hijos = [selBox, linea];
      return dibujarSistema(pent, K, est.notas, { colores: colores, id: uid }).then(function (r) {
        svgActual = r.elemento; hijos.forEach(function (h) { pent.appendChild(h); });
        var ancho = ajustarAncho(svgActual, caja, K, desliza);
        pent.style.touchAction = ancho ? 'pan-x' : 'none';
        colocarMarcas();
      }).catch(function () { pent.innerHTML = '<span class="tm-cp-cargando">' + esc(T('No se ha podido dibujar el pentagrama.', 'The staff could not be drawn.')) + '</span>'; });
    }
    var redibujar = window.tmNotacion.diferido(dibujar);
    function cambiar(sinRevisar) { if (!sinRevisar) est.revisado = null; refrescarBotones(); redibujar(); }

    /* ---- alturas desde el ratón o el dedo ---- */
    function filaDesdeY(clientY) {
      if (!geo) return null;
      var l = geo.lineas[cpStaff()]; if (!l || l.length !== 5) return null;
      var r0 = pent.getBoundingClientRect(), sp = (l[4] - l[0]) / 4;
      var Lr = Math.round(((clientY - r0.top) - l[0]) / sp * 2) / 2;
      Lr = Math.max(-3.5, Math.min(7.5, Lr));
      return { L: Lr, d: TOP_D[claveCP()] - Lr * 2, y: l[0] + Lr * sp };
    }
    function libreDesdeX(clientX) {
      var cs = cajas(); if (!cs.length) return est.sel;
      var x = clientX - pent.getBoundingClientRect().left, mejor = null, dist = 1e9;
      cs.forEach(function (b) {
        if (!b || b.c.tipo === 'silencio') return;
        var dd = x >= b.izq && x <= b.der ? 0 : Math.min(Math.abs(x - b.izq), Math.abs(x - b.der));
        if (dd < dist) { dist = dd; mejor = b.c.j; }
      });
      return mejor == null ? est.sel : mejor;
    }
    var ultimaLupa = null;
    function verLupa(f, cx, cy) {
      var k = C.desdeD(f.d, 0);
      lupa.style.display = 'block'; lupa.style.transform = ''; lupa.style.left = cx + 'px'; lupa.style.top = cy + 'px';
      lnom.textContent = nombre(k);
      if (ultimaLupa !== k) {
        ultimaLupa = k;
        var LG = window.tmNotacion.lupaGeom(1, -3.5, 7.5);
        lstaff.style.height = LG.alto + 'px';
        try {
          var r = window.tmNotacion.dibujarAlineado(lstaff, { clave: claveCP(), compases: [[{ key: k, d: 'w', color: DORADO }]], sinBarraFinal: true }, { escala: LG.escala, separacion: 0.15, noLineal: 0.25, margenIzq: 10, top: LG.top, id: uid + 'l', alt: '' });
          r.elemento.style.maxWidth = 'none';
        } catch (e) { lstaff.innerHTML = ''; }
      }
      var lr = lupa.getBoundingClientRect(), pad = 8;
      if (lr.left < pad) lupa.style.left = (cx - lr.left + pad) + 'px';
      else if (lr.right > window.innerWidth - pad) lupa.style.left = (cx - (lr.right - window.innerWidth + pad)) + 'px';
      if (lr.top < pad) lupa.style.transform = 'translate(-50%,18px)';
    }
    var arrastre = null;
    function previa(e) {
      var f = filaDesdeY(e.clientY); if (!f) return null;
      var j = arrastre ? arrastre.j : libreDesdeX(e.clientX), b = cajaDe(j); if (!b) return null;
      linea.style.display = 'block';
      linea.style.left = (b.izq + 1) + 'px'; linea.style.width = Math.max(10, b.der - b.izq - 2) + 'px'; linea.style.top = (f.y - 1) + 'px';
      if (e.pointerType !== 'mouse' || arrastre) verLupa(f, e.clientX, e.clientY); else lupa.style.display = 'none';
      return { j: j, f: f };
    }
    function ocultar() { linea.style.display = 'none'; lupa.style.display = 'none'; }
    pent.addEventListener('pointerdown', function (e) {
      if (!geo) return;
      if (e.pointerType === 'mouse') e.preventDefault();
      pent.focus({ preventScroll: true });
      arrastre = { j: libreDesdeX(e.clientX) };
      if (e.pointerType === 'mouse') { try { pent.setPointerCapture(e.pointerId); } catch (x) {} }
      arrastre.ult = previa(e);
    });
    pent.addEventListener('pointermove', function (e) {
      if (!geo) return;
      if (arrastre) arrastre.ult = previa(e) || arrastre.ult;
      else if (e.pointerType === 'mouse') previa(e);
    });
    pent.addEventListener('pointerleave', function () { if (!arrastre) ocultar(); });
    function soltar() {
      if (!arrastre) return;
      var u = arrastre.ult; arrastre = null; ocultar();
      if (!u) return;
      est.notas[u.j] = C.desdeD(u.f.d, 0);
      est.sel = u.j; est.ultima = u.j;
      for (var i = 1; i <= est.notas.length; i++) { var c = (u.j + i) % est.notas.length; if (!est.notas[c]) { est.sel = c; break; } }
      cambiar();
    }
    pent.addEventListener('pointerup', soltar);
    pent.addEventListener('pointercancel', function () { arrastre = null; ocultar(); });

    /* ---- edición con botones y teclado ---- */
    function notaPorDefecto(i) {
      var base = est.notas[i - 1] || est.notas[i + 1];
      if (base) return base;
      var m = K.rit.filter(function (c) { return c.j === i && c.tipo === 'libre'; })[0].m;
      return C.desdeD(nota(K.cf[m]).d + (est.pos === 'arriba' ? 7 : -7), 0);
    }
    function mover(paso) {
      var i = est.sel, k = est.notas[i];
      if (!k) { est.notas[i] = notaPorDefecto(i); cambiar(); return; }
      est.notas[i] = C.desdeD(nota(k).d + paso, 0); cambiar();
    }
    function alterar(a) {
      var i = est.sel, k = est.notas[i];
      // recién escrita una nota, el cursor ya está en la siguiente: la alteración va a esa nota
      if (!k && est.ultima != null && est.notas[est.ultima]) { i = est.sel = est.ultima; k = est.notas[i]; }
      if (!k) return;
      var n = nota(k); est.notas[i] = C.clave(n.l, a, n.o); cambiar();
    }
    function irA(i) { est.ultima = null; est.sel = (i + est.notas.length) % est.notas.length; cambiar(true); }
    pent.addEventListener('keydown', function (e) {
      var k = e.key;
      if (k === 'ArrowLeft') irA(est.sel - 1); else if (k === 'ArrowRight') irA(est.sel + 1);
      else if (k === 'ArrowUp') mover(1); else if (k === 'ArrowDown') mover(-1);
      else if (k === 'Delete' || k === 'Backspace') { est.notas[est.sel] = null; cambiar(); }
      else return;
      e.preventDefault();
    });

    function comprobar() {
      var r = analizarGen(K, est.notas);
      est.revisado = r;
      var h = '', TP = tiposDe(est.esp);
      if (r.faltan === K.L) { res.innerHTML = '<p>' + esc(T('Todavía no hay ninguna nota: toca el pentagrama en el sitio de la primera nota del contrapunto.', 'There are no notes yet: tap the staff where the first note of the counterpoint goes.')) + '</p>'; return; }
      if (r.faltan) h += '<p>' + esc(T('Faltan ' + r.faltan + (r.faltan === 1 ? ' nota' : ' notas') + ' por escribir. Lo que ya está escrito:', r.faltan + (r.faltan === 1 ? ' note is' : ' notes are') + ' still missing. What you have so far:')) + '</p>';
      if (!r.errores.length) h += '<p class="tm-cpe-ok">' + esc(r.faltan ? T('De momento, sin errores.', 'No errors so far.') : T('¡Sin errores! El contrapunto cumple las reglas de la ' + E.NOMBRE_ESPECIE[est.esp] + ' especie.', 'No errors! The counterpoint follows the rules of ' + E.NOMBRE_ESPECIE[est.esp] + ' species.')) + '</p>';
      else h += '<h4 class="tm-cpe-err">' + esc(T(r.errores.length === 1 ? '1 error' : r.errores.length + ' errores', r.errores.length === 1 ? '1 error' : r.errores.length + ' errors')) + '</h4><ol>' +
        r.errores.map(function (e) { return '<li><strong>' + esc(TP[e.tipo]) + (est.esp === 1 && e.cols.length ? ' · ' + esc(T('compás ', 'measure ')) + e.cols.map(function (c) { return c + 1; }).join('–') : '') + '.</strong> ' + esc(e.texto) + '</li>'; }).join('') + '</ol>';
      if (r.consejos.length) h += '<h4>' + esc(T('Consejos de estilo', 'Style tips')) + '</h4><ol>' + r.consejos.map(function (c) { return '<li>' + esc(c.texto) + '</li>'; }).join('') + '</ol>';
      else if (!r.faltan && !r.errores.length) h += '<p>' + esc(T('Y sin nada que el estilo estricto evite.', 'And nothing the strict style avoids.')) + '</p>';
      res.innerHTML = h;
      refrescarBotones(); redibujar();
    }
    function verSolucion() {
      var lista = soluciones(K);
      if (!lista.length) { solBox.hidden = false; solBox.textContent = T('No hay soluciones guardadas para este cantus firmus.', 'There are no saved solutions for this cantus firmus.'); return; }
      var otra = lista.filter(function (s) { return s.join(' ') !== est.solucion; });
      var sol = azar(otra.length ? otra : lista); est.solucion = sol.join(' ');
      solBox.hidden = false;
      solBox.innerHTML = '<p class="tm-cpe-grupo">' + esc(T('Una solución posible (hay muchas):', 'One possible solution (there are many):')) + '</p>' +
        '<div class="tm-cpe-scroll"><div><div class="tm-cpe-pent2"></div><div class="tm-cpe-nums" aria-hidden="true"></div></div></div>' +
        '<div class="tm-cpe-fila"><button type="button" class="tm-cpe-btn tm-cpe-neg" data-a="tocarSol" data-txt="▶ ' + esc(T('Escuchar la solución', 'Play the solution')) + '">▶ ' + esc(T('Escuchar la solución', 'Play the solution')) + '</button>' +
        '<button type="button" class="tm-cpe-btn" data-a="solucion">' + esc(T('Otra solución', 'Another solution')) + '</button></div>';
      var p2 = solBox.querySelector('.tm-cpe-pent2'), n2 = solBox.querySelector('.tm-cpe-nums'), c2 = solBox.querySelector('.tm-cpe-scroll');
      dibujarSistema(p2, K, sol, { escala: 0.85, id: uid + 's' }).then(function (r) {
        ajustarAncho(r.elemento, c2, K);
        ponerNumeros(n2, r.elemento, analizarGen(K, sol).cabezas, [], cpStaff(), est.esp);
      }).catch(function () {});
    }

    el.addEventListener('click', function (ev) {
      var b = ev.target.closest('button'); if (!b || !el.contains(b) || b.disabled) return;
      if (b.hasAttribute('data-esp')) { est.esp = +b.getAttribute('data-esp'); if (est.esp > 1 && E.opciones(est.esp, est.cf, est.pos).sinSolucion) est.cf = 'dorico'; reiniciar(); cambiar(); }
      else if (b.hasAttribute('data-cf')) { est.cf = b.getAttribute('data-cf'); reiniciar(); cambiar(); }
      else if (b.hasAttribute('data-pos')) { est.pos = b.getAttribute('data-pos'); if (est.esp > 1 && E.opciones(est.esp, est.cf, est.pos).sinSolucion) est.cf = 'dorico'; reiniciar(); cambiar(); }
      else if (b.hasAttribute('data-alt')) alterar(+b.getAttribute('data-alt'));
      else {
        var a = b.getAttribute('data-a');
        if (a === 'izq') irA(est.sel - 1); else if (a === 'der') irA(est.sel + 1);
        else if (a === 'sube') mover(1); else if (a === 'baja') mover(-1);
        else if (a === 'borrar') { est.notas[est.sel] = null; cambiar(); }
        else if (a === 'vaciar') { reiniciar(); cambiar(); }
        else if (a === 'comprobar') window.tmNotacion.trasPintar(comprobar);
        else if (a === 'tocar') sonar(K, est.notas, b, sonido);
        else if (a === 'tocarSol') sonar(K, est.solucion.split(' '), b, sonido);
        else if (a === 'solucion') window.tmNotacion.trasPintar(verSolucion);
      }
    });
    window.addEventListener('resize', function () { if (svgActual) { ajustarAncho(svgActual, caja, K, desliza); colocarMarcas(); } });

    reiniciar(); refrescarBotones();
    var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) { if (es.some(function (e) { return e.isIntersecting; })) { io.disconnect(); dibujar(); } }, { rootMargin: '300px' }) : null;
    if (io) io.observe(el); else dibujar();
  }

  /* ================= ¿Dónde está el fallo? ================= */
  var TIPOS_FALLO = {
    1: ['quintas', 'octavas', 'directas', 'disonancia', 'unisono', 'salto', 'cadencia', 'cruce'],
    2: ['quintas', 'octavas', 'directas', 'disonancia', 'unisono', 'salto', 'cadencia', 'cruce'],
    3: ['quintas', 'octavas', 'directas', 'disonancia', 'unisono', 'salto', 'cadencia', 'cruce'],
    4: ['quintas', 'octavas', 'retardo', 'unisono', 'salto', 'cadencia', 'cruce']
  };
  /* un contrapunto del banco con UNA nota cambiada que produce errores de un solo tipo (el que se pregunta) */
  function generarFallo(esp) {
    esp = esp || 1;
    for (var intento = 0; intento < 60; intento++) {
      var cfId = azar(Object.keys(C.CF)), pos = azar(['arriba', 'abajo']), k = conf(esp, cfId, pos);
      var lista = soluciones(k); if (!lista.length) continue;
      var base = azar(lista), tipo = azar(TIPOS_FALLO[esp]);
      var js = barajar(base.map(function (_, i) { return i; }));
      for (var ji = 0; ji < js.length; ji++) {
        var j = js[ji], n0 = nota(base[j]);
        var cands = barajar([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5].map(function (p) { return C.desdeD(n0.d + p, n0.a === -1 ? -1 : 0); }));
        if (n0.a === 1) cands.push(C.desdeD(n0.d, 0));   // la sensible sin alterar
        for (var c = 0; c < cands.length; c++) {
          var cp = base.slice(); cp[j] = cands[c];
          var r = analizarGen(k, cp);
          if (!r.errores.length) continue;
          var tipos = r.errores.map(function (e) { return e.tipo; }).filter(function (t, i, a) { return a.indexOf(t) === i; });
          if (tipos.length === 1 && tipos[0] === tipo && r.errores.length <= 2) return { esp: esp, cfId: cfId, cf: k.cf, pos: pos, k: k, cp: cp, tipo: tipo, r: r, j: j };
        }
      }
    }
    return null;
  }
  function montarFallo(el) {
    var uid = 'tmcpf' + (++cuenta), est = { esp: +(el.getAttribute('data-esp') || 1), item: null, aciertos: 0, hechas: 0, contestada: false }, sonido = { n: 0 };
    el.innerHTML = botonesEspecie(est.esp) + '<p class="tm-cpe-preg"></p><div class="tm-cpe-scroll"><div><div class="tm-cpe-pent2" style="min-height:200px"><span class="tm-cp-cargando">' + esc(T('Preparando…', 'Preparing…')) + '</span></div><div class="tm-cpe-nums" aria-hidden="true"></div></div></div>' +
      '<p class="tm-cpe-desliza">' + esc(T('Desliza el pentagrama hacia los lados para verlo entero.', 'Swipe the staff sideways to see all of it.')) + '</p>' +
      '<div class="tm-cpe-fila"><button type="button" class="tm-cpe-btn tm-cpe-neg" data-a="tocar" data-txt="▶ ' + esc(T('Escuchar', 'Listen')) + '">▶ ' + esc(T('Escuchar', 'Listen')) + '</button></div>' +
      '<p class="tm-cpe-preg">' + esc(T('¿Qué fallo tiene?', 'What is the mistake?')) + '</p><div class="tm-cpe-opts"></div>' +
      '<div class="tm-cpe-res" aria-live="polite"></div>' +
      '<div class="tm-cpe-fila" style="margin-top:10px"><button type="button" class="tm-cpe-btn tm-cpe-prim" data-a="otra" hidden>' + esc(T('Siguiente', 'Next')) + '</button></div>' +
      '<p class="tm-cpe-cuenta" aria-live="polite"></p>';
    var cab = el.querySelectorAll('.tm-cpe-preg')[0], p2 = el.querySelector('.tm-cpe-pent2'), nums = el.querySelector('.tm-cpe-nums'), caja = el.querySelector('.tm-cpe-scroll');
    var opts = el.querySelector('.tm-cpe-opts'), res = el.querySelector('.tm-cpe-res'), sig = el.querySelector('[data-a="otra"]'), cuentaTxt = el.querySelector('.tm-cpe-cuenta'), desliza = el.querySelector('.tm-cpe-desliza');
    function malosDe(it) { return [].concat.apply([], it.r.errores.map(function (e) { return e.notas; })); }
    function pintar() {
      var it = est.item, malos = est.contestada ? malosDe(it) : [];
      var colores = it.cp.map(function (_, i) { return malos.indexOf(i) >= 0 ? ROJO : undefined; });
      return dibujarSistema(p2, it.k, it.cp, { escala: 0.95, id: uid, colores: colores }).then(function (r) {
        ajustarAncho(r.elemento, caja, it.k, desliza);
        // los números se enseñan al contestar: antes delatarían el fallo (un 1 en medio, un 4 o un 7)
        if (est.contestada) ponerNumeros(nums, r.elemento, it.r.cabezas, malos, it.pos === 'arriba' ? 0 : 1, it.esp); else nums.innerHTML = '';
      }).catch(function () { p2.innerHTML = '<span class="tm-cp-cargando">' + esc(T('No se ha podido dibujar el pentagrama.', 'The staff could not be drawn.')) + '</span>'; });
    }
    function nueva() {
      el.querySelectorAll('[data-esp]').forEach(function (b) { b.setAttribute('aria-pressed', String(+b.getAttribute('data-esp') === est.esp)); });
      var it = generarFallo(est.esp); if (!it) { cab.textContent = T('No se ha podido preparar el ejercicio.', 'The exercise could not be prepared.'); return; }
      est.item = it; est.contestada = false; res.innerHTML = ''; sig.hidden = true;
      cab.textContent = T(ESP_TXT[it.esp] + '. Cantus firmus en ' + C.CF[it.cfId].nombre + ', contrapunto ' + pos2txt(it.pos) + '. Este contrapunto tiene un fallo.', ESP_TXT[it.esp] + '. Cantus firmus in ' + C.CF[it.cfId].nombre + ', counterpoint ' + pos2txt(it.pos) + '. This counterpoint has one mistake.');
      var TP = tiposDe(it.esp);
      var otras = barajar(TIPOS_FALLO[it.esp].filter(function (t) { return t !== it.tipo; })).slice(0, 3);
      opts.innerHTML = barajar(otras.concat([it.tipo])).map(function (t) { return '<button type="button" class="tm-cpe-btn" data-t="' + t + '">' + esc(TP[t]) + '</button>'; }).join('');
      cuentaTxt.textContent = est.hechas ? T('Aciertos: ' + est.aciertos + ' de ' + est.hechas + '.', 'Score: ' + est.aciertos + ' of ' + est.hechas + '.') : '';
      pintar();
    }
    function contestar(t, b) {
      if (est.contestada) return;
      est.contestada = true; est.hechas++;
      var it = est.item, bien = t === it.tipo, TP = tiposDe(it.esp);
      if (bien) est.aciertos++;
      opts.querySelectorAll('button').forEach(function (x) { x.disabled = true; if (x.getAttribute('data-t') === it.tipo) x.classList.add('tm-bien'); });
      if (!bien) b.classList.add('tm-malo');
      res.innerHTML = '<p class="' + (bien ? 'tm-cpe-ok' : 'tm-cpe-err') + '">' + esc(bien ? T('¡Bien!', 'Correct!') : T('No: es «' + TP[it.tipo] + '».', 'No: it is “' + TP[it.tipo] + '.”')) + '</p>' +
        '<p>' + it.r.errores.map(function (e) { return esc(e.texto); }).join('<br>') + '</p>';
      sig.hidden = false;
      cuentaTxt.textContent = T('Aciertos: ' + est.aciertos + ' de ' + est.hechas + '.', 'Score: ' + est.aciertos + ' of ' + est.hechas + '.');
      pintar();
      sig.focus({ preventScroll: true });
    }
    el.addEventListener('click', function (ev) {
      var b = ev.target.closest('button'); if (!b || !el.contains(b) || b.disabled) return;
      if (b.hasAttribute('data-esp')) { est.esp = +b.getAttribute('data-esp'); window.tmNotacion.trasPintar(nueva); }
      else if (b.hasAttribute('data-t')) contestar(b.getAttribute('data-t'), b);
      else if (b.getAttribute('data-a') === 'otra') window.tmNotacion.trasPintar(nueva);
      else if (b.getAttribute('data-a') === 'tocar' && est.item) sonar(est.item.k, est.item.cp, b, sonido);
    });
    var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) { if (es.some(function (e) { return e.isIntersecting; })) { io.disconnect(); nueva(); } }, { rootMargin: '300px' }) : null;
    if (io) io.observe(el); else nueva();
  }

  function iniciar() {
    estilos(); if (C.estilos) C.estilos();
    Array.prototype.forEach.call(document.querySelectorAll('.tm-cpe'), function (el) {
      if (el.getAttribute('data-nivel') === 'fallo') montarFallo(el); else montarEscribir(el);
    });
  }
  window.tmContrapuntoEjercicio = { generarFallo: generarFallo, conf: conf, analizarGen: analizarGen, BANCO: function () { return BANCO; }, BANCO_ESP: function () { return BANCO_ESP; } };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
