/* I27 · Iconos SVG propios (trazo de 2 px, sin emojis) */
(function () {
  "use strict";
  const I27 = (window.I27 = window.I27 || {});

  I27.ICONOS = {
    "hoja": '<path d="M19.5 4.5C11 4.5 5 9.5 5 17c0 .9.1 1.6.2 2.2C12 20 18.5 15 19.5 4.5z"/><path d="M5.2 19.2C8.5 14 12 10.8 16.5 8"/>',
    "lista": '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 9h8M8 13h8M8 17h5"/>',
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
    "subir": '<path d="M12 16V5M8 9l4-4 4 4"/><path d="M5 15v3a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-3"/>',
    "actualizar": '<path d="M20 12a8 8 0 1 1-2.6-5.9"/><path d="M20 4v5h-5"/>',
    "escudo": '<path d="M12 3l7 3v6c0 4.4-3 7.6-7 9-4-1.4-7-4.6-7-9V6z"/><path d="M8.8 12.2l2.2 2.2 4.2-4.4"/>',
    "info": '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5"/><circle cx="12" cy="7.8" r="1.1" fill="currentColor" stroke="none"/>',
    "reloj": '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    "toque": '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3.2" fill="currentColor" stroke="none"/>',
    "nube": '<path d="M7 18h10a4 4 0 0 0 .8-7.9A6 6 0 0 0 6.2 9 4.5 4.5 0 0 0 7 18z"/>',
    "equipo": '<rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M10.5 18.5h3"/>',
    "archivo": '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/>',
    "camara": '<path d="M4 8.5h3l1.5-2h7L17 8.5h3v10H4z"/><circle cx="12" cy="13.5" r="3.2"/>',
    "senal": '<path d="M4 9a12 12 0 0 1 16 0M7 12.5a7.5 7.5 0 0 1 10 0"/><circle cx="12" cy="16.5" r="1.4" fill="currentColor" stroke="none"/>',
    "sin-senal": '<path d="M4 9a12 12 0 0 1 5.2-2.6M14.8 6.4A12 12 0 0 1 20 9M7 12.5a7.5 7.5 0 0 1 3-1.8M14 10.7a7.5 7.5 0 0 1 3 1.8"/><circle cx="12" cy="16.5" r="1.4" fill="currentColor" stroke="none"/><path d="M4 4l16 16"/>'
  };

  I27.ico = function (nombre, extra) {
    const cuerpo = I27.ICONOS[nombre] || "";
    return '<svg class="ico' + (extra ? " " + extra : "") + '" data-ico="' + nombre + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + cuerpo + "</svg>";
  };
})();
