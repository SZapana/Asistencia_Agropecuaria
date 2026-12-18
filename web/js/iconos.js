/* I27 · Iconos SVG propios (trazo redondo, sin emojis) y marca de la app */
(function () {
  "use strict";
  const I27 = (window.I27 = window.I27 || {});

  I27.ICONOS = {
    "hoja": '<path d="M19.5 4.5C11 4.5 5 9.5 5 17c0 .9.1 1.6.2 2.2C12 20 18.5 15 19.5 4.5z"/><path d="M5.2 19.2C8.5 14 12 10.8 16.5 8"/>',
    "lista": '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 9h8M8 13h8M8 17h5"/>',
    "cartilla": '<path d="M7 3h7.5L19 7.5V21H7z"/><path d="M14.5 3v4.5H19"/><path d="M10 12.5h6M10 16.5h4"/>',
    "check-cuadro": '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 12.5l2.7 2.7L16 9.5"/>',
    "guardado": '<path d="M4 8h16v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><path d="M8 4h8v4H8z"/><path d="M9 14l2.2 2.2 4.3-4.6"/>',
    "agencia": '<path d="M4 20h16M6 20V9l6-4 6 4v11"/><path d="M10 12h1.6M12.4 12H14M10 16h1.6M12.4 16H14"/>',
    "ubicacion": '<path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11z"/><circle cx="12" cy="10" r="2.6"/>',
    "check": '<path d="M5 12.5l4.5 4.5L19 7"/>',
    "alerta": '<circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5"/><circle cx="12" cy="16.3" r="1.1" fill="currentColor" stroke="none"/>',
    "altavoz": '<path d="M4 9.5v5h3.5L12 18V6L7.5 9.5z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>',
    "play": '<path d="M8 5.5v13l10-6.5z" fill="currentColor"/>',
    "pausa": '<rect x="7" y="5" width="3.6" height="14" rx="1.2" fill="currentColor" stroke="none"/><rect x="13.4" y="5" width="3.6" height="14" rx="1.2" fill="currentColor" stroke="none"/>',
    "reiniciar": '<path d="M4.5 12a7.5 7.5 0 1 0 2.4-5.5"/><path d="M4.5 4.5V9H9"/>',
    "imprimir": '<path d="M7 8V4h10v8"/><rect x="4" y="9" width="16" height="8" rx="2"/><path d="M7 14h10v6H7z"/>',
    "atras": '<path d="M14.5 5.5L8 12l6.5 6.5"/>',
    "flecha": '<path d="M5 12h14M13 6l6 6-6 6"/>',
    "subir": '<path d="M12 16V5M8 9l4-4 4 4"/><path d="M5 15v3a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-3"/>',
    "actualizar": '<path d="M20 12a8 8 0 1 1-2.6-5.9"/><path d="M20 4v5h-5"/>',
    "escudo": '<path d="M12 3l7 3v6c0 4.4-3 7.6-7 9-4-1.4-7-4.6-7-9V6z"/><path d="M8.8 12.2l2.2 2.2 4.2-4.4"/>',
    "info": '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5"/><circle cx="12" cy="7.8" r="1.1" fill="currentColor" stroke="none"/>',
    "reloj": '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    "calendario": '<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    "toque": '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3.2" fill="currentColor" stroke="none"/>',
    "nube": '<path d="M7 18h10a4 4 0 0 0 .8-7.9A6 6 0 0 0 6.2 9 4.5 4.5 0 0 0 7 18z"/>',
    "equipo": '<rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M10.5 18.5h3"/>',
    "archivo": '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/>',
    "camara": '<path d="M4 8.5h3l1.5-2h7L17 8.5h3v10H4z"/><circle cx="12" cy="13.5" r="3.2"/>',
    "escaneo": '<path d="M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8M20 16v2.5a1.5 1.5 0 0 1-1.5 1.5H16M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16"/><path d="M4 12h16"/>',
    "candado": '<rect x="5" y="10" width="14" height="10" rx="2.5"/><path d="M8.5 10V7.5a3.5 3.5 0 0 1 7 0V10"/>',
    "senal": '<path d="M4 9a12 12 0 0 1 16 0M7 12.5a7.5 7.5 0 0 1 10 0"/><circle cx="12" cy="16.5" r="1.4" fill="currentColor" stroke="none"/>',
    "sin-senal": '<path d="M4 9a12 12 0 0 1 5.2-2.6M14.8 6.4A12 12 0 0 1 20 9M7 12.5a7.5 7.5 0 0 1 3-1.8M14 10.7a7.5 7.5 0 0 1 3 1.8"/><circle cx="12" cy="16.5" r="1.4" fill="currentColor" stroke="none"/><path d="M4 4l16 16"/>',
    "destello": '<path d="M12 2.5l2.1 6.3 6.4 2.2-6.4 2.2L12 19.5l-2.1-6.3L3.5 11l6.4-2.2z"/><path d="M18.5 16.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z"/>',
    "contacto": '<circle cx="12" cy="8" r="3.6"/><path d="M5 20c.8-3.6 3.5-5.5 7-5.5s6.2 1.9 7 5.5"/>',
    "compartir": '<circle cx="18" cy="5.5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="18.5" r="2.5"/><path d="M8.2 10.8l7.6-4.1M8.2 13.2l7.6 4.1"/>',
    "instalar": '<rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M12 7v6M9.5 10.5L12 13l2.5-2.5"/><path d="M10.5 18.2h3"/>',
    "fuente": '<path d="M13 5h6v6"/><path d="M19 5l-8 8"/><path d="M11 7H7a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-4"/>',
    "copiar": '<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
    "descargar": '<path d="M12 4v11M8 11l4 4 4-4"/><path d="M5 19h14"/>',
    "imagen": '<rect x="3.5" y="5" width="17" height="14" rx="2.5"/><circle cx="8.8" cy="9.8" r="1.5"/><path d="M4.8 17l4.6-4.4 3.3 3.1 2.5-2.2 4 3.7"/>',
    "brote": '<path d="M12 21v-8"/><path d="M12 13C12 8.6 8.4 5 4 5c0 4.4 3.6 8 8 8z"/><path d="M12 13c0-4 3.3-7.2 7.3-7.2C19.3 9.8 16 13 12 13z"/>'
  };

  I27.ico = function (nombre, extra) {
    const cuerpo = I27.ICONOS[nombre] || "";
    return '<svg class="ico' + (extra ? " " + extra : "") + '" data-ico="' + nombre + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + cuerpo + "</svg>";
  };

  /** Marca de la app: brote de dos hojas (verde profundo y menta) sobre fondo claro. */
  I27.LOGO_SVG = '<svg viewBox="0 0 44 44" focusable="false" aria-hidden="true">' +
    '<path d="M22 37c0-9 .4-15 1.2-21" fill="none" stroke="#0C4A38" stroke-width="2.8" stroke-linecap="round"/>' +
    '<path d="M22.4 20.6C22.4 12.3 16 5.8 7.6 5.8c0 8.3 6.4 14.8 14.8 14.8z" fill="#1E7A5A"/>' +
    '<path d="M23.8 20c0-7.6 6.1-13.7 13.7-13.7 0 7.6-6.1 13.7-13.7 13.7z" fill="#7FC6A4"/>' +
    '</svg>';

  I27.logoHTML = function (clase) {
    return '<span class="marca-sello' + (clase ? " " + clase : "") + '" aria-hidden="true">' + I27.LOGO_SVG + '</span>';
  };
})();
