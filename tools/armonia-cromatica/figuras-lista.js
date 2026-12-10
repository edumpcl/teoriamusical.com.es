'use strict';
/* Partituras fijas de las páginas de armonía cromática: [plantilla, tonalidad]. Las dibuja tools/gen-armonia-cromatica.js. */
module.exports = [
  // dominantes secundarias
  ['V7-V', 'C'], ['V65-V', 'C'], ['V7-II', 'C'], ['V7-VI', 'C'], ['V7-IV', 'C'], ['VII7-V', 'C'], ['m-V7-IV', 'am'],
  // acordes prestados
  ['iv', 'C'], ['bVI', 'C'], ['iio6', 'C'], ['viio7', 'C'], ['bVII', 'C'], ['picardia', 'am'],
  // sexta napolitana
  ['N6-m', 'am'], ['N6-64-m', 'am'], ['N6-M', 'C'],
  // sextas aumentadas
  ['It6', 'am'], ['Fr6', 'am'], ['Al6', 'am'],
];
