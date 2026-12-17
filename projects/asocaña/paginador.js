/* Botones «← Anterior / Siguiente →» al pie de las páginas de ASOCAÑA.
   Orden fijo de recorrido; las rutas son relativas a la carpeta de este archivo. */
(function () {
  var PAGINAS = [
    ["index.html", "Inicio"],
    ["aves.html", "Aves · PACC"],
    ["insectos.html", "Insectos · PICC"],
    ["sonotipos/index.html", "Explorador de sonotipos"],
    ["ambos.html", "Ambos por punto"]
  ];
  var base = (document.currentScript && document.currentScript.src) || location.href;
  function ruta(u) {
    var p = decodeURIComponent(new URL(u, base).pathname);
    return /\/$/.test(p) ? p + "index.html" : p;
  }
  var aqui = ruta(location.href.split(/[?#]/)[0]);
  var i = -1;
  for (var k = 0; k < PAGINAS.length; k++) if (ruta(PAGINAS[k][0]) === aqui) i = k;
  if (i < 0) return;

  function boton(idx, texto, alinear) {
    if (idx < 0 || idx >= PAGINAS.length) return '<span style="flex:1"></span>';
    return '<a href="' + new URL(PAGINAS[idx][0], base).href + '" style="flex:1;text-align:' + alinear +
      ';color:inherit;text-decoration:none;padding:12px 16px;border:1px solid currentColor;border-radius:12px;opacity:.85">' +
      '<span style="display:block;font-size:12px;opacity:.7">' + texto + '</span>' +
      '<b>' + PAGINAS[idx][1] + '</b></a>';
  }
  var nav = document.createElement("nav");
  nav.setAttribute("aria-label", "Recorrido entre páginas");
  nav.style.cssText = "display:flex;gap:12px;align-items:stretch;max-width:1100px;margin:32px auto 24px;padding:0 max(4vw,16px);font:500 15px Inter,system-ui,sans-serif";
  nav.innerHTML = boton(i - 1, "← Anterior", "left") +
    (i > 0 ? '<a href="' + new URL("index.html", base).href + '" style="align-self:center;color:inherit;opacity:.8;padding:0 8px">Inicio</a>' : "") +
    boton(i + 1, "Siguiente →", "right");
  document.body.appendChild(nav);
})();
