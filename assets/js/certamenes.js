/* Certámenes de bandas (/blog/certamenes/): fachada de vídeo de YouTube y filtro de la lista de obras.
   Sin dependencias. El iframe no existe hasta que la persona pulsa el vídeo: antes no se pide nada a YouTube ni a Google, ni siquiera la miniatura. */
(function () {
  'use strict';

  var ID_VALIDO = /^[A-Za-z0-9_-]{6,20}$/;

  function abrirVideo(boton) {
    var id = boton.getAttribute('data-yt') || '';
    if (!ID_VALIDO.test(id)) return;
    var marco = document.createElement('div');
    marco.className = 'ce-video-marco';
    var f = document.createElement('iframe');
    var ini = boton.getAttribute('data-inicio') || '';
    f.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1' + (/^[0-9]{1,6}$/.test(ini) ? '&start=' + parseInt(ini, 10) : '');
    f.title = (boton.getAttribute('aria-label') || 'Vídeo de la actuación').replace(/^Reproducir el v/, 'V').replace(/ \(se carga YouTube\)$/, '');
    f.setAttribute('allow', 'autoplay; encrypted-media; picture-in-picture');
    f.setAttribute('allowfullscreen', '');
    f.setAttribute('loading', 'lazy');
    marco.appendChild(f);
    boton.parentNode.replaceChild(marco, boton);
    f.focus();
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('.ce-video') : null;
    if (b) abrirVideo(b);
  });

  /* Filtro de la lista de obras: sin JavaScript la tabla completa sigue visible. */
  function plano(t) {
    return String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  }

  function filtroObras() {
    var sec = document.getElementById('obras');
    if (!sec) return;
    var tabla = sec.nextElementSibling;
    while (tabla && !(tabla.classList && tabla.classList.contains('ce-tabla'))) {
      if (/^H[1-6]$/.test(tabla.tagName)) return;
      tabla = tabla.nextElementSibling;
    }
    if (!tabla) return;
    var filas = tabla.querySelectorAll('tbody tr');
    if (!filas.length) return;

    var etiqueta = document.createElement('label');
    etiqueta.className = 'ce-filtro';
    etiqueta.setAttribute('for', 'ce-filtro-obras');
    etiqueta.textContent = 'Filtrar obras o compositores';
    var campo = document.createElement('input');
    campo.type = 'search';
    campo.id = 'ce-filtro-obras';
    campo.autocomplete = 'off';
    campo.placeholder = 'Ej.: Gotkovsky';
    etiqueta.appendChild(campo);
    var estado = document.createElement('p');
    estado.className = 'ce-filtro__estado';
    estado.setAttribute('role', 'status');
    tabla.parentNode.insertBefore(etiqueta, tabla);
    tabla.parentNode.insertBefore(estado, tabla);

    var textos = [];
    for (var i = 0; i < filas.length; i++) textos.push(plano(filas[i].textContent));

    campo.addEventListener('input', function () {
      var q = plano(campo.value).trim();
      var n = 0;
      for (var i = 0; i < filas.length; i++) {
        var ver = !q || textos[i].indexOf(q) !== -1;
        filas[i].hidden = !ver;
        if (ver) n++;
      }
      estado.textContent = q ? (n === 0 ? 'Ninguna obra coincide.' : n + ' de ' + filas.length + ' obras.') : '';
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', filtroObras);
  else filtroObras();
})();
