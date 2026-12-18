/* I27 · Textos de la interfaz y vistas HTML de Asistencia Agropecuaria
   ---------------------------------------------------------------------------
   HONESTIDAD DE IDIOMAS
   No existe todavía traducción revisada al quechua ni al aimara. Por eso:
   - T.es contiene todo el texto de la interfaz en castellano.
   - T.qu y T.ay dejan en null todo lo que está pendiente; las únicas claves
     que no se traducen son los nombres de los idiomas (NO_TRADUCIR).
   - Cuando faltan traducciones, la interfaz muestra el castellano en cursiva
     con el marcador «¹» y el aviso superior. No se inventan palabras.
   - Los textos que vienen del catálogo son datos: en quechua/aimara también
     se marcan como pendientes con ¹.
   - La cartilla imprimible sale en castellano porque es el documento que la
     oficina ya usa; el aviso lo indica cuando el idioma no es castellano.
   --------------------------------------------------------------------------- */
(function () {
  "use strict";
  const I27 = (window.I27 = window.I27 || {});

  const NO_TRADUCIR = ["langEs", "langQu", "langAy"];

  const T_ES = {
    /* cabecera y navegación */
    brand: "Asistencia Agropecuaria",
    brandSub: "Guía de requisitos · I27",
    homeAria: "Asistencia Agropecuaria — Ir al inicio",
    langGroup: "Idioma de la interfaz",
    langEs: "Castellano",
    langQu: "Quechua",
    langAy: "Aimara",
    pendBanner: "Los textos de este idioma aún no están revisados por un hablante nativo; se muestra el castellano marcado con ¹.",
    pendLegend: "¹ término pendiente de revisión con un hablante nativo.",
    navAria: "Navegación principal",
    navTabAria: "Navegación inferior",
    navHome: "Inicio",
    navCalls: "Convocatorias",
    navReq: "Requisitos",
    navMine: "Mi avance",
    navAgency: "Agencia",
    back: "Atrás",
    backCalls: "Volver a convocatorias",
    backReq: "Volver a requisitos",
    convLabel: "Convocatoria",
    s2dl: "Cierre de postulación",
    s1where: "Dónde acudir",
    s1inicio: "Inicio de postulación",

    /* estados del plazo (calculados con la fecha real) */
    estadoAbierta: "Abierta",
    estadoCierraHoy: "Cierra hoy",
    estadoCerrada: "Cerrada",
    estadoProxima: "Aún no abre",

    /* Inicio */
    offBadge: "Funciona sin conexión",
    heroKicker: "Su cartilla de bolsillo",
    s0titleA: "Sepa qué le piden,",
    s0titleB: "antes de salir de casa.",
    s0lead: "Convocatorias oficiales verificadas, requisitos, aviso hablado y cartilla para llevar en su celular. Sin escribir nada.",
    s0scan: "Escanear el código QR",
    s0scanImg: "Escanear una imagen",
    s0file: "Cargar desde un archivo",
    s0scanNote: "La cámara lee el código QR de un papel o de la pantalla. Si no puede abrir la cámara, elija una imagen con el código o cargue el archivo de la convocatoria.",
    s0scanStop: "Detener cámara",
    scanVideoAria: "Vista de la cámara para leer el código QR",
    scanBuscando: "Abriendo la cámara…",
    scanApunta: "Apunte la cámara al código QR.",
    scanDetenida: "Cámara detenida. Puede elegir una imagen o cargar un archivo.",
    scanSinCamara: "Esta forma de abrir la página no permite usar la cámara. Use «Escanear una imagen» o «Cargar desde un archivo»; la cámara funciona al abrir la página con https o en localhost.",
    scanPermiso: "No se dio permiso para usar la cámara. Habilítelo en el navegador o use «Escanear una imagen».",
    scanNoCamara: "No se encontró una cámara en este dispositivo. Use «Escanear una imagen» o «Cargar desde un archivo».",
    scanNoValido: "El código no contiene una convocatoria ni un enlace válido.",
    scanNoConv: "La convocatoria de este código no está en el catálogo guardado.",
    scanEnlace: "El código contiene un enlace oficial. Ábralo para revisar la convocatoria:",
    scanDescargando: "Código leído. Descargando el catálogo en línea…",
    scanLeyendoImagen: "Leyendo la imagen…",
    scanImagenErr: "No se encontró un código QR legible en la imagen. Pruebe con una foto más nítida o cargue el archivo de la convocatoria.",
    s0howKicker: "Datos oficiales del Estado peruano",
    s0how: "Cómo llega la convocatoria",
    s0howSub: "Tres pasos, sin teclado. La información sale de portales oficiales (gob.pe).",
    s0how1t: "Código QR en la convocatoria",
    s0how1: "La entidad imprime el código. Apunte la cámara del celular y la convocatoria se abre.",
    s0how2t: "Imagen o archivo",
    s0how2: "Si se lo enviaron, ábralo con «Escanear una imagen» o «Cargar desde un archivo».",
    s0how3t: "Cero teclado",
    s0how3: "No hace falta escribir letras ni números: todo se resuelve tocando.",
    s0foot: "El catálogo se actualiza en línea desde el repositorio del proyecto. Sin conexión se muestra lo último guardado en este celular.",
    stickerOffline: "Sin conexión",
    heroMiniTitle: "Catálogo en el celular",
    heroMiniFuente: "Fuente oficial",
    heroMiniAbiertas: "Plazos abiertos",
    statConvs: "Convocatorias oficiales",
    statReq: "Requisitos en total",
    statOpen: "Plazos abiertos",
    statVersion: "Versión del catálogo",
    catTitle: "Catálogo en este celular",
    catVersion: "Versión {v}",
    catConvs: "{n} convocatorias",
    catOficial: "Datos oficiales",
    catRed: "Actualizado en línea",
    catArchivo: "Cargado desde archivo",
    catImportOk: "Catálogo cargado: {n} convocatorias.",
    catScanOk: "Código leído. Catálogo cargado: {n} convocatorias.",
    catScanUpd: "Código leído. Catálogo actualizado: {n} convocatorias.",
    catScanSame: "Código leído. Catálogo al día: {n} convocatorias.",
    importErr: "El archivo no contiene un catálogo válido.",
    fileEmpty: "El archivo está vacío.",
    fileBig: "El archivo ocupa más de 512 KB. Use un catálogo más liviano.",
    s0view: "Ver convocatorias",

    /* Inicio · fila de servicios */
    servKicker: "Tres formas, cero teclado",
    servTitle: "Elija cómo quiere cargar su convocatoria",
    servQrTxt: "Apunte la cámara al código QR del papel o de la pantalla.",
    servImgTxt: "¿Le mandaron una foto del código? Ábrela y la leemos por usted.",
    servFileTxt: "Tenga a mano el archivo que le entregó la entidad.",
    servVerTxt: "Las cuatro convocatorias oficiales con sus requisitos, una por una.",

    /* Inicio · sobre los datos */
    aboutKicker: "De dónde salen los datos",
    aboutTitle: "Portales oficiales, revisados uno por uno",
    aboutText: "Cada convocatoria sale de páginas oficiales del Estado peruano (gob.pe) y conserva su enlace y su norma. Si el plazo está cerrado, se muestra cerrado: nada se inventa.",
    why1t: "Funciona sin conexión",
    why1: "Último catálogo guardado en el celular, incluso sin internet.",
    why2t: "Sin escribir nada",
    why2: "Ni letras ni números: todo se resuelve tocando.",
    why3t: "Aviso hablado",
    why3: "Escuche cada requisito en voz alta antes de salir.",
    why4t: "Cartilla para llevar",
    why4: "Descargue sus requisitos en una sola página A4.",

    /* Banda final de inicio */
    ctaKicker: "Empiece por una convocatoria",
    ctaTitle: "Lleve su cartilla lista antes de salir",
    ctaText: "Elija una convocatoria, marque lo que ya tiene y revise qué le falta. Todo queda guardado en este celular.",
    ctaBtn: "Ver convocatorias",

    /* Actualización en línea */
    updateBtn: "Buscar actualización en línea",
    btnUpdate: "Buscar actualización en línea",
    updNever: "Aún no se revisó en línea en esta apertura.",
    updChecking: "Revisando en línea…",
    updOk: "Catálogo actualizado: versión {v} · {n} convocatorias",
    updSame: "Al día: versión {v}",
    updOffline: "Sin conexión. Se muestra el catálogo guardado en este celular.",
    updError: "No se pudo actualizar en línea ({motivo}). Se mantiene el catálogo guardado.",
    updSaved: "Última actualización en línea: {fecha}.",

    /* Instalación como aplicación */
    instTitle: "Instalar la aplicación",
    instInstalled: "Aplicación instalada en este dispositivo. Se abre desde su propia pantalla.",
    instBtn: "Instalar aplicación",
    instHow: "Su navegador permite instalarla: pulse el botón y confirme.",
    instMenu: "Para instalarla, abra el menú del navegador y elija «Instalar aplicación» o «Agregar a la pantalla de inicio».",
    instFile: "Para instalarla y usarla sin conexión, abra esta página desde una dirección https o en localhost. Abierta como archivo, funciona como página web.",
    instHttp: "Para instalarla y usar el modo sin conexión, abra esta página con https o en localhost.",
    swActivo: "Funciona sin conexión (service worker activo).",
    swInactivo: "El modo sin conexión automático necesita https o localhost.",
    instOk: "Aplicación instalada.",
    instCancel: "No se instaló. Puede intentarlo de nuevo desde el menú del navegador.",
    instErr: "No se pudo abrir la instalación. Use el menú del navegador.",

    /* Señal y compartir */
    onlineOk: "Conexión recuperada.",
    offlineOk: "Sin conexión. Sus datos guardados siguen disponibles.",
    shareTitle: "Compartir mi avance",
    btnShare: "Compartir mi avance",
    btnDownload: "Descargar mi avance (.txt)",
    shareNote: "Se abre la hoja de compartir de su dispositivo; si no está disponible, se copia el resumen o se descarga un archivo de texto. La aplicación no envía datos a ningún servidor.",
    shareOk: "Avance compartido.",
    copyOk: "Avance copiado al portapapeles.",
    downloadOk: "Avance descargado como archivo de texto.",
    shareErr: "No se pudo compartir el avance en este navegador.",

    /* Créditos */
    credTitle: "Trabajo académico",
    credSchool: "Interacción Humano-Computador · Universidad Nacional del Altiplano, Puno, 2026.",
    credTeam: "Equipo: Ramos Castillo Jefry Edinson · Chambilla Chipana Hernan · Zapana Ccari Samuel Antony.",
    credTeacher: "Docente: Ruelas Acero Donia Alizandra.",
    credData: "Las cuatro convocatorias provienen de páginas oficiales del Estado peruano (gob.pe), verificadas al 17 de diciembre de 2026; cada una indica su fuente y su norma.",
    credTech: "Funciona sin conexión mediante tecnología PWA (service worker) al abrirse por https o en localhost.",
    credFont: "Tipografías Bricolage Grotesque y Manrope (SIL Open Font License) e iconos SVG propios.",
    credPhotos: "Fotos ilustrativas con licencia libre:",
    credPhotosNota: "Son fotos de campo recortadas y ajustadas para la web; no corresponden a las convocatorias del catálogo.",
    fotoAvance: "Campo de quinua en Perú. Foto: Crops for the Future (CC BY-SA 3.0).",
    fotoAgencia: "Agricultores golpeando quinua camino a Puno. Foto: Michael Hermann (CC BY-SA 3.0).",

    /* Convocatorias */
    s1kicker: "Catálogo en este celular",
    s1: "Convocatorias",
    s1hint: "Elija una convocatoria para revisar qué le piden. El estado del plazo se calcula con la fecha de hoy.",
    s1footer: "Datos verificados en portales oficiales del Estado peruano. Cada tarjeta enlaza a su fuente.",
    signalNote: "Sin conexión. Se muestra el catálogo guardado en este celular.",
    chipComplete: "Requisitos completos",
    chipMissingOne: "Falta 1 requisito",
    chipMissingMany: "Faltan {n} requisitos",
    btnMark: "Marcar requisitos",
    btnListen: "Escuchar aviso",
    s0more: "Volver al inicio",
    fuenteVer: "Ver fuente oficial",
    datosTitle: "Datos y fuentes oficiales",
    montoLabel: "Monto",
    refLabel: "Referencia",
    fuentesTitle: "Fuentes oficiales",

    /* Requisitos */
    s2kicker: "Detalle de la convocatoria",
    s2list: "Lo que le piden",
    s2tip: "Toque cada requisito cuando ya lo tenga. Se guarda al instante en este celular.",
    stateOk: "OK",
    stateFalta: "FALTA",
    resumenOk: "Requisitos completos",
    resumenFaltaUno: "Le falta 1 requisito",
    resumenFaltaVarios: "Le faltan {n} requisitos",
    resumenSubOk: "Ya tiene todo para presentarse ante la entidad.",
    resumenCuenta: "{ok} de {total} OK",
    faltaUnoPrefijo: "Falta:",
    faltaVariosPrefijo: "Faltan:",
    btnListenList: "Escuchar la lista",
    btnCartilla: "Ver la cartilla",
    s2note: "Su marca es solo una ayuda para usted; la entidad revisa los documentos originales.",

    /* Escuchar */
    s3kicker: "Aviso y lista en voz alta",
    s3t: "Escuchar",
    s3playerSub: "Duración estimada: {s} s",
    pNotice: "Aviso de la convocatoria",
    pList: "Lista de requisitos",
    tabNotice: "Aviso",
    tabList: "Lista de requisitos",
    play: "Escuchar",
    pause: "Pausar",
    restart: "Volver a empezar",
    s3trans: "Lo que se lee",
    s3transSub: "Se resalta el párrafo que se está leyendo.",
    s3Leyendo: "Leyendo ahora",
    s3progreso: "Avance de la lectura",
    s3sim: "La lectura usa la voz en castellano instalada en este dispositivo. No hay grabaciones de audio.",
    s3note: "Los textos están en castellano; la versión en quechua y aimara está pendiente de revisión con hablantes nativos.",
    s3EstadoPlay: "Reproduciendo la lectura.",
    s3EstadoPause: "Lectura en pausa.",
    s3EstadoEnd: "Lectura terminada.",

    /* Cartilla */
    s4kicker: "Para llevar en papel",
    s4t: "Cartilla para imprimir",
    s4lead: "Esta hoja sale del mismo listado. Márquela a lápiz y llévela a la entidad.",
    s4assoc: "Asistencia Agropecuaria · I27",
    s4sheetTitle: "Cartilla de requisitos",
    s4sheetSub: "Requisitos de la convocatoria",
    s4num: "Convocatoria {n}",
    s4markAtHome: "Marque a mano lo que ya tiene.",
    s4print: "Imprimir o guardar la hoja",
    s4printHint: "Solo se imprime la hoja, sin botones ni menús del celular.",
    s4sede: "Dónde acudir:",
    s4entidad: "Entidad:",
    s4inicio: "Inicio de postulación",
    s4monto: "Monto",
    s4fuente: "Fuente oficial:",
    s4dl: "Cierre de postulación",
    s4preview: "Vista previa de la hoja",
    s4langNote: "La hoja imprimible está en castellano; su versión en quechua y aimara está pendiente de revisión.",
    s4includes: "Su hoja incluye",
    s4inc1: "Requisitos numerados",
    s4inc2: "Casillas para marcar a mano",
    s4inc3: "Fecha de cierre y dónde acudir",
    s4inc4: "Entidad, monto y fuente oficial",

    /* Mi avance */
    s5kicker: "Guardado en este celular",
    s5t: "Mi avance",
    s5saved: "Su avance está guardado en este celular.",
    s5savedSub: "Aunque no haya señal, sus marcas siguen aquí. No hace falta apretar «Guardar».",
    s5noTrip: "Ya no tiene que viajar a la ciudad solo para preguntar qué le falta.",
    s5list: "Lo que ya marcó",
    s5empty: "Todavía no marcó ningún requisito.",
    s5emptySub: "Entre a una convocatoria y toque los requisitos que ya tiene. Aquí verá su avance.",
    s5with: "Con conexión",
    s5withSub: "La página está en línea. Sus marcas siguen guardadas en este celular.",
    s5without: "Sin conexión. Nada se pierde.",
    s5withoutSub: "Sus marcas y el catálogo guardado siguen disponibles en este celular.",
    s5statOk: "Requisitos marcados",
    s5statFalta: "Por completar",
    s5statListas: "Convocatorias listas",
    s5groupOk: "{ok} de {total} OK",
    s5groupFaltaUno: "Falta 1 requisito:",
    s5groupFaltaVarios: "Faltan {n} requisitos:",
    s5groupAllOk: "Lista para presentar",
    s5btnComplete: "Completar",
    s5btnStart: "Marcar requisitos",
    s5noMarksHere: "Aún no marcó ninguno de esta convocatoria.",
    toolsKicker: "En línea",
    toolsTitle: "Catálogo y respaldo",

    /* Vista de la agencia */
    s6kicker: "Catálogo publicado",
    s6t: "Vista de la agencia",
    s6lead: "Ficha del catálogo publicado en este celular y registro local de cambios. Es una vista de solo lectura.",
    s6readonly: "Solo lectura",
    s6pub: "Datos publicados",
    s6ver: "Versión del catálogo",
    s6origen: "Origen del catálogo",
    s6generado: "Fecha de verificación",
    s6convs: "Convocatorias en el catálogo",
    s6actualizado: "Última actualización en línea",
    s6nunca: "Sin actualización en línea",
    s6lista: "Convocatorias y fuentes",
    s6log: "Bitácora de este dispositivo",
    s6emptyLog: "Sin actividad registrada todavía.",
    s6logNote: "Esta bitácora guarda solo lo ocurrido en este celular (máximo 12 eventos). No se envía a ninguna entidad.",
    logImport: "Catálogo cargado desde archivo",
    logScan: "Código QR leído",
    logCatalogo: "Catálogo actualizado en línea",
    logAvance: "Avance guardado en este celular",
    logOnline: "Conexión recuperada",
    logOffline: "Sin conexión",
    logCompartir: "Avance compartido",
    logCopiar: "Avance copiado al portapapeles",
    logDescarga: "Avance descargado (.txt)",
    logActividad: "Actividad en este dispositivo"
  };

  function tablaPendiente() {
    const o = {};
    Object.keys(T_ES).forEach(function (k) {
      o[k] = NO_TRADUCIR.indexOf(k) >= 0 ? T_ES[k] : null;
    });
    return o;
  }

  const T = { es: T_ES, qu: tablaPendiente(), ay: tablaPendiente() };

  function idioma() {
    return (I27.estado && I27.estado.lang) || "es";
  }

  function interpolar(texto, vars) {
    return String(texto).replace(/\{(\w+)\}/g, function (m, k) {
      return vars && vars[k] !== undefined ? String(vars[k]) : m;
    });
  }

  I27.api = function (key, vars) {
    const es = T.es[key] !== undefined ? T.es[key] : "—";
    if (idioma() === "es" || NO_TRADUCIR.indexOf(key) >= 0) {
      return { txt: interpolar(es, vars), pend: false };
    }
    const traducido = T[idioma()] ? T[idioma()][key] : null;
    if (typeof traducido === "string" && traducido) {
      return { txt: interpolar(traducido, vars), pend: false };
    }
    return { txt: interpolar(es, vars), pend: true };
  };

  I27.txt = function (key, vars) {
    return I27.api(key, vars).txt;
  };

  I27.html = function (key, vars) {
    const r = I27.api(key, vars);
    if (!r.pend) return I27.escapar(r.txt);
    return '<em class="pendword" lang="es">' + I27.escapar(r.txt) + '</em><sup class="pend" title="' +
      I27.escapar(T.es.pendLegend) + '">¹</sup>';
  };

  /** Texto que viene del catálogo (dato): en quechua/aimara queda pendiente con ¹. */
  I27.htmlDato = function (texto) {
    const s = String(texto == null ? "" : texto);
    if (idioma() === "es") return I27.escapar(s);
    return '<em class="pendword" lang="es">' + I27.escapar(s) + '</em><sup class="pend" title="' +
      I27.escapar(T.es.pendLegend) + '">¹</sup>';
  };

  function idUrl(id) {
    return encodeURIComponent(String(id));
  }

  /** Etiqueta de estado de una convocatoria, calculada a partir de las marcas. */
  I27.chipConv = function (conv, hechos, total) {
    const falta = Math.max(0, total - hechos);
    if (falta <= 0) {
      return '<span class="chip chip-ok">' + I27.ico("check") + I27.html("chipComplete") + '</span>';
    }
    const clave = falta === 1 ? "chipMissingOne" : "chipMissingMany";
    return '<span class="chip chip-falta">' + I27.ico("alerta") + I27.html(clave, { n: falta }) + '</span>';
  };

  function datosResumen(conv, m) {
    const faltan = conv.requisitos.filter(function (r) { return !m[r.id]; });
    return { total: conv.requisitos.length, ok: conv.requisitos.length - faltan.length, faltan: faltan };
  }

  /** Contenido interno de la tarjeta de resumen (se actualiza al marcar). */
  function resumenHTML(conv, m) {
    const d = datosResumen(conv, m);
    const completo = d.faltan.length === 0;
    const clave = completo ? "resumenOk" : (d.faltan.length === 1 ? "resumenFaltaUno" : "resumenFaltaVarios");
    let sub;
    if (completo) {
      sub = I27.html("resumenSubOk");
    } else {
      const pref = I27.html(d.faltan.length === 1 ? "faltaUnoPrefijo" : "faltaVariosPrefijo");
      sub = pref + " " + d.faltan.map(function (r) { return I27.htmlDato(r.nombre); }).join(", ");
    }
    return '<span class="resumen-ico" id="resumenIco" aria-hidden="true">' + I27.ico(completo ? "check-cuadro" : "alerta") + '</span>' +
      '<div class="resumen-txt"><b id="resumenTexto">' + I27.html(clave, { n: d.faltan.length }) + '</b>' +
      '<span class="resumen-sub" id="resumenSub">' + sub + '</span></div>' +
      '<span class="resumen-cuenta" id="resumenCuenta">' + I27.html("resumenCuenta", { ok: d.ok, total: d.total }) + '</span>';
  }
  I27.resumenHTML = resumenHTML;

  /** Vuelve a pintar la tarjeta de resumen conservando el nodo con aria-live. */
  I27.pintarResumen = function (host, conv, m) {
    if (!host) return;
    const completo = conv.requisitos.every(function (r) { return !!m[r.id]; });
    host.classList.toggle("ok", completo);
    host.innerHTML = resumenHTML(conv, m);
  };

  /* ======================================================================
     PIEZAS COMPARTIDAS
     ====================================================================== */
  const CLASES_ESTADO = { abierta: "estado--abierta", "cierra-hoy": "estado--hoy", cerrada: "estado--cerrada", proxima: "estado--proxima" };
  const CLAVES_ESTADO = { abierta: "estadoAbierta", "cierra-hoy": "estadoCierraHoy", cerrada: "estadoCerrada", proxima: "estadoProxima" };
  const ICONOS_ESTADO = { abierta: "check-cuadro", "cierra-hoy": "reloj", cerrada: "candado", proxima: "calendario" };

  function estadoPill(conv) {
    const est = I27.estadoConv(conv);
    return '<span class="estado ' + CLASES_ESTADO[est] + '">' + I27.ico(ICONOS_ESTADO[est]) + '<span>' + I27.html(CLAVES_ESTADO[est]) + '</span></span>';
  }

  function pillCatalogo(cat) {
    if (cat.origen === "red") {
      return '<span class="pill pill-red">' + I27.ico("actualizar") + I27.html("catRed") + '</span>';
    }
    if (cat.origen === "archivo") {
      return '<span class="pill pill-archivo">' + I27.ico("archivo") + I27.html("catArchivo") + '</span>';
    }
    return '<span class="pill pill-oficial">' + I27.ico("check-cuadro") + I27.html("catOficial") + '</span>';
  }

  function fechaGenerada(iso) {
    return I27.htmlDato(I27.fechaLarga(iso));
  }

  function fuentesDe(conv) {
    const vistas = {};
    const out = [];
    const agregar = function (titulo, url) {
      const u = I27.urlSegura(url);
      if (!u || vistas[u]) return;
      vistas[u] = true;
      out.push({ titulo: titulo || ("Fuente oficial · " + I27.hostDe(u)), url: u });
    };
    agregar(I27.txt("fuenteVer"), conv.fuente);
    (conv.fuentes || []).forEach(function (f) { agregar(f.titulo, f.url); });
    return out;
  }

  function bloqueFuentes(conv, tituloTag) {
    const fs = fuentesDe(conv);
    if (!fs.length) return "";
    const tag = tituloTag || "h2";
    const links = fs.map(function (f) {
      return '<li><a class="fuente-link" href="' + I27.escapar(f.url) + '" target="_blank" rel="noopener noreferrer">' +
        I27.ico("fuente") + '<span class="fuente-txt"><b>' + I27.htmlDato(f.titulo) + '</b>' +
        '<small>' + I27.escapar(I27.hostDe(f.url)) + '</small></span></a></li>';
    }).join("");
    return '<div class="fuentes"><' + tag + ' class="fuentes-t">' + I27.html("fuentesTitle") + '</' + tag + '>' +
      '<ul class="fuentes-lista">' + links + '</ul></div>';
  }

  function linkFuente(conv, clase) {
    const url = I27.urlSegura(conv.fuente);
    if (!url) return "";
    return '<a class="' + (clase || "fuente-inline") + '" href="' + I27.escapar(url) + '" target="_blank" rel="noopener noreferrer">' +
      I27.ico("fuente") + '<span>' + I27.html("fuenteVer") + '</span><small>' + I27.escapar(I27.hostDe(url)) + '</small></a>';
  }

  /** Bloque de datos oficiales de una convocatoria: estado, monto, referencia, nota y fuentes. */
  function bloqueDatosConv(conv) {
    const chips = [];
    if (conv.monto) {
      chips.push('<p class="dato-chip"><span class="dato-lbl">' + I27.html("montoLabel") + '</span> <b>' + I27.htmlDato(conv.monto) + '</b></p>');
    }
    if (conv.referencia) {
      chips.push('<p class="dato-chip"><span class="dato-lbl">' + I27.html("refLabel") + '</span> <b>' + I27.htmlDato(conv.referencia) + '</b></p>');
    }
    const nota = conv.nota ? '<p class="conv-nota">' + I27.ico("info") + '<span>' + I27.htmlDato(conv.nota) + '</span></p>' : "";
    return '<section class="conv-datos" aria-label="' + I27.escapar(I27.txt("datosTitle")) + '">' +
      (chips.length ? '<div class="conv-chips">' + chips.join("") + '</div>' : '') +
      nota + bloqueFuentes(conv, "h2") +
      '</section>';
  }

  /** Hoja imprimible A4: es el documento para la oficina, siempre en castellano. */
  function hojaHTML(conv) {
    const items = conv.requisitos.map(function (r, i) {
      return '<li><span class="hoja-n" aria-hidden="true">' + (i + 1) + '.</span>' +
        '<span class="hoja-caja" aria-hidden="true"></span>' +
        '<span class="hoja-req">' + I27.escapar(r.nombre) + '</span></li>';
    }).join("");
    const meta = [conv.entidad];
    if (conv.referencia) meta.push(conv.referencia);
    const datos = [
      '<div class="hoja-dato hoja-dato--plazo"><span>' + I27.escapar(T_ES.s4dl) + '</span><b>' + I27.escapar(I27.fechaLarga(conv.cierre)) + '</b></div>',
      '<div class="hoja-dato"><span>' + I27.escapar(T_ES.s4inicio) + '</span><b>' + I27.escapar(I27.fechaLarga(conv.inicio)) + '</b></div>',
      '<div class="hoja-dato"><span>' + I27.escapar(T_ES.s1where) + '</span><b>' + I27.escapar(conv.lugar) + '</b></div>'
    ];
    if (conv.monto) {
      datos.push('<div class="hoja-dato"><span>' + I27.escapar(T_ES.s4monto) + '</span><b>' + I27.escapar(conv.monto) + '</b></div>');
    }
    return '<article class="hoja">' +
      '<header class="hoja-cab">' +
        '<div class="hoja-marca">' + I27.logoHTML("hoja-logo") +
          '<div><p class="hoja-entidad">' + I27.escapar(T_ES.s4assoc) + '</p>' +
          '<p class="hoja-subtit">' + I27.escapar(T_ES.s4sheetTitle) + '</p></div>' +
        '</div>' +
        '<p class="hoja-kicker">' + I27.escapar(T_ES.s4sheetSub) + '</p>' +
        '<p class="hoja-num">' + I27.escapar(T_ES.s4num.replace("{n}", conv.numero)) + '</p>' +
        '<h3>' + I27.escapar(conv.titulo) + '</h3>' +
        '<p class="hoja-meta">' + I27.escapar(meta.join(" · ")) + '</p>' +
      '</header>' +
      '<div class="hoja-datos">' + datos.join("") + '</div>' +
      '<p class="hoja-nota">' + I27.ico("toque") + '<span>' + I27.escapar(T_ES.s4markAtHome) + '</span></p>' +
      '<ol class="hoja-lista">' + items + '</ol>' +
      '<footer class="hoja-pie">' +
        '<p class="hoja-sede"><b>' + I27.escapar(T_ES.s4entidad) + '</b> ' + I27.escapar(conv.entidad) +
          ' · <b>' + I27.escapar(T_ES.s4sede) + '</b> ' + I27.escapar(conv.lugar) + '</p>' +
        '<p class="hoja-fuente"><b>' + I27.escapar(T_ES.s4fuente) + '</b> ' + I27.escapar(conv.fuente) + '</p>' +
      '</footer>' +
      '</article>';
  }
  I27.hojaHTML = hojaHTML;

  /** Fotos ilustrativas por convocatoria (locales, con licencia libre). */
  const FOTOS_CONV = {
    "eemri-2026": { src: "img/conv-fertilizante.webp", alt: "Plantas de papa en hileras sobre tierra de cultivo.", w: 800, h: 600 },
    "procompite-puno-2026": { src: "img/conv-pasto.webp", alt: "Colinas cubiertas de pasto verde.", w: 800, h: 533 },
    "becas-psea-inia-2026": { src: "img/conv-abono.webp", alt: "Flores rosadas y hojas verdes de una planta.", w: 800, h: 600 },
    "procompite-carabaya-2026": { src: "img/hero-campo.webp", alt: "Flores de papa en un campo de cultivo.", w: 1400, h: 932 }
  };

  /** Créditos de las fotos locales (autor, licencia y fuente). */
  const CREDITOS_FOTOS = [
    { titulo: "Potato Flower on the field", autor: "Ezhuttukari", uso: "Portada", lic: "CC BY-SA 3.0", licUrl: "https://creativecommons.org/licenses/by-sa/3.0/", fuente: "https://commons.wikimedia.org/wiki/File:Potato_Flower_on_the_field.jpg" },
    { titulo: "Green Hills", autor: "Matt Bango", uso: "Tarjeta de convocatoria", lic: "CC0 1.0", licUrl: "https://creativecommons.org/publicdomain/zero/1.0/", fuente: "https://stocksnap.io/photo/green-hills-ZHEWN9GFT7" },
    { titulo: "Potato plantations in Phobjikha", autor: "Phuentsho", uso: "Tarjeta de convocatoria", lic: "CC BY-SA 3.0", licUrl: "https://creativecommons.org/licenses/by-sa/3.0/", fuente: "https://commons.wikimedia.org/wiki/File:Potato_plantations_in_Phobjikha.jpg" },
    { titulo: "Melochia corchorifolia by kadavoor", autor: "Jeevan Jose", uso: "Tarjeta de convocatoria", lic: "CC BY-SA 4.0", licUrl: "https://creativecommons.org/licenses/by-sa/4.0/", fuente: "https://commons.wikimedia.org/wiki/File:Melochia_corchorifolia_by_kadavoor.jpg" },
    { titulo: "Peru Chenopodium quinoa", autor: "Crops for the Future", uso: "Mi avance", lic: "CC BY-SA 3.0", licUrl: "https://creativecommons.org/licenses/by-sa/3.0/", fuente: "https://commons.wikimedia.org/wiki/File:Peru_Chenopodium_quinoa.jpg" },
    { titulo: "Camino a Puno golpeando quinoa", autor: "Michael Hermann", uso: "Vista de la agencia", lic: "CC BY-SA 3.0", licUrl: "https://creativecommons.org/licenses/by-sa/3.0/", fuente: "https://commons.wikimedia.org/wiki/File:Camino_a_Puno_Golpeando_quinoa.JPG" }
  ];

  function creditosFotosHTML() {
    const items = CREDITOS_FOTOS.map(function (f) {
      return '<li class="cred-foto">' +
        '<a class="cred-chip" href="' + f.fuente + '" target="_blank" rel="noopener noreferrer"><span>' + I27.escapar(f.titulo) + ' · ' + I27.escapar(f.autor) +
          '<span class="cred-uso"> — ' + I27.escapar(f.uso) + '</span></span></a>' +
        '<a class="cred-chip cred-lic" href="' + f.licUrl + '" target="_blank" rel="noopener noreferrer license">' + I27.escapar(f.lic) + '</a>' +
        '</li>';
    }).join("");
    return '<div class="cred-fotos">' +
      '<p class="cred-fotos-t">' + I27.html("credPhotos") + '</p>' +
      '<ul class="cred-fotos-lista">' + items + '</ul>' +
      '<p class="cred-fotos-nota">' + I27.html("credPhotosNota") + '</p>' +
      '</div>';
  }

  /* ======================================================================
     BLOQUES DINÁMICOS QUE REPINTA app.js
     ====================================================================== */
  function senalHTML() {
    const st = I27.App.estado();
    if (st.online) {
      return '<div class="sync ok">' + I27.ico("senal") +
        '<div class="sync-cuerpo"><b>' + I27.html("s5with") + '</b><span>' + I27.html("s5withSub") + '</span></div></div>';
    }
    return '<div class="sync falta">' + I27.ico("sin-senal") +
      '<div class="sync-cuerpo"><b>' + I27.html("s5without") + '</b><span>' + I27.html("s5withoutSub") + '</span></div></div>';
  }

  function actualizacionHTML() {
    const st = I27.App.estado();
    const a = st.actualizacion || { estado: "inicial" };
    const cat = I27.App.catalogo();
    let texto = "", tipo = "", ico = "nube";
    if (!st.online) { texto = I27.html("updOffline"); tipo = "warn"; ico = "sin-senal"; }
    else if (a.estado === "cargando") { texto = I27.html("updChecking"); tipo = "info"; ico = "actualizar"; }
    else if (a.estado === "ok") {
      texto = I27.html("updOk", { v: a.version, n: a.n }) + " · " + I27.escapar(I27.fechaHoraCorta(a.ts));
      tipo = "ok"; ico = "check";
    }
    else if (a.estado === "igual") {
      texto = I27.html("updSame", { v: a.version }) + " · " + I27.escapar(I27.fechaHoraCorta(a.ts));
      tipo = "ok"; ico = "check";
    }
    else if (a.estado === "offline") { texto = I27.html("updOffline"); tipo = "warn"; ico = "sin-senal"; }
    else if (a.estado === "error") { texto = I27.html("updError", { motivo: a.motivo || "sin respuesta" }); tipo = "warn"; ico = "alerta"; }
    else { texto = I27.html("updNever"); ico = "nube"; }

    const guardado = cat && cat.actualizado
      ? '<p class="upd-guardado">' + I27.html("updSaved", { fecha: I27.fechaHoraCorta(cat.actualizado) }) + '</p>'
      : "";
    return '<p class="upd-estado ' + tipo + '">' + I27.ico(ico) + '<span>' + texto + '</span></p>' + guardado +
      '<button type="button" class="btn btn-contorno btn-bloque btn-sm" data-action="actualizar"' + (a.estado === "cargando" ? " disabled" : "") + '>' +
      I27.ico("actualizar") + '<span>' + I27.html("btnUpdate") + '</span></button>';
  }

  function instalarHTML() {
    const st = I27.App.estado();
    const inst = st.instalacion || {};
    const instalada = !!(inst.instalada || (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches));
    if (instalada) {
      return '<div class="instalar-caja instalada"><p class="instalar-tit">' + I27.ico("check-cuadro") + '<span>' + I27.html("instTitle") + '</span></p>' +
        '<p class="instalar-nota">' + I27.html("instInstalled") + '</p></div>';
    }
    let cuerpo = "";
    if (inst.disponible) {
      cuerpo = '<p class="instalar-nota">' + I27.html("instHow") + '</p>' +
        '<button type="button" class="btn btn-primario btn-bloque" data-action="instalar">' + I27.ico("instalar") + '<span>' + I27.html("instBtn") + '</span></button>';
    } else {
      let clave = "instMenu";
      if (location.protocol === "file:") clave = "instFile";
      else if (inst.sw === "no-seguro") clave = "instHttp";
      cuerpo = '<p class="instalar-nota">' + I27.html(clave) + '</p>';
    }
    let pie = "";
    if (inst.sw === "activo") {
      pie = '<p class="instalar-sw ok">' + I27.ico("check") + '<span>' + I27.html("swActivo") + '</span></p>';
    } else if (inst.sw === "no-seguro" || inst.sw === "no-soportado" || inst.sw === "error") {
      pie = '<p class="instalar-sw">' + I27.ico("info") + '<span>' + I27.html("swInactivo") + '</span></p>';
    }
    return '<div class="instalar-caja"><p class="instalar-tit">' + I27.ico("instalar") + '<span>' + I27.html("instTitle") + '</span></p>' +
      cuerpo + pie + '</div>';
  }

  /* ======================================================================
     INICIO
     ====================================================================== */
  function vistaInicio() {
    const cat = I27.App.catalogo();
    const st = I27.App.estado();
    const n = cat.convocatorias.length;
    const totalReq = cat.convocatorias.reduce(function (acum, c) { return acum + c.requisitos.length; }, 0);
    const abiertas = cat.convocatorias.filter(function (c) {
      const e = I27.estadoConv(c);
      return e === "abierta" || e === "cierra-hoy";
    }).length;
    const generado = cat.generado && I27.fechaISOValida(cat.generado) ? " · Verificado: " + fechaGenerada(cat.generado) : "";
    const actualizado = cat.origen !== "oficial" && cat.actualizado ? " · Actualizado: " + I27.htmlDato(I27.fechaHoraCorta(cat.actualizado)) : "";
    const nombreCat = cat.origen !== "oficial" && cat.nombre ? ' <span class="catalogo-nombre">· ' + I27.htmlDato(cat.nombre) + '</span>' : "";
    const filaAbiertas = abiertas > 0
      ? '<div class="hero-mini-row ok">' + I27.ico("check") + '<span>' + I27.html("heroMiniAbiertas") + '</span><b>' + abiertas + '</b></div>'
      : '<div class="hero-mini-row falta">' + I27.ico("alerta") + '<span>' + I27.html("heroMiniAbiertas") + '</span><b>0</b></div>';

    return '<section class="pantalla pantalla-inicio" aria-labelledby="tInicio">' +
      '<div class="hero">' +
        '<div class="hero-intro">' +
          '<p class="hero-badge">' + I27.ico("escudo") + '<span>' + I27.html("offBadge") + '</span></p>' +
          '<h1 id="tInicio">' + I27.html("s0titleA") + ' <span class="resalte">' + I27.html("s0titleB") + '</span></h1>' +
          '<p class="hero-lead">' + I27.html("s0lead") + '</p>' +
          '<div class="hero-acciones">' +
            '<a class="btn btn-primario btn-grande" href="#/convocatorias"><span>' + I27.html("s0view") + '</span>' + I27.ico("flecha") + '</a>' +
          '</div>' +
        '</div>' +
        '<div class="hero-arte" aria-hidden="true">' +
          '<figure class="hero-foto"><img src="img/hero-campo.webp" alt="" width="1400" height="932" decoding="async" fetchpriority="high"></figure>' +
          '<span class="hero-sticker">' + I27.ico("escudo") + '<span>' + I27.html("stickerOffline") + '</span></span>' +
          '<div class="hero-mini">' +
            '<div class="hero-mini-top"><span class="hero-mini-num">I27</span><span class="hero-mini-tit">' + I27.html("heroMiniTitle") + '</span></div>' +
            '<div class="hero-mini-row ok">' + I27.ico("check") + '<span>' + I27.html("heroMiniFuente") + '</span><b>gob.pe</b></div>' +
            filaAbiertas +
            '<div class="hero-mini-row ok">' + I27.ico("check") + '<span>' + I27.html("navCalls") + '</span><b>' + n + '</b></div>' +
          '</div>' +
        '</div>' +
      '</div>' +

      /* ---------- Fila de servicios: las cuatro formas de entrar ---------- */
      '<section class="servicios" aria-labelledby="tServ">' +
        '<div class="seccion-cab seccion-cab--centro">' +
          '<p class="kicker">' + I27.html("servKicker") + '</p>' +
          '<h2 id="tServ">' + I27.html("servTitle") + '</h2>' +
        '</div>' +
        '<ul class="serv-grid">' +
          '<li class="serv serv--qr">' +
            '<span class="serv-illo" aria-hidden="true">' + I27.ico("escaneo") + '</span>' +
            '<h3>' + I27.html("s0scan") + '</h3>' +
            '<p>' + I27.html("servQrTxt") + '</p>' +
            '<button type="button" class="serv-btn" id="btnScan" data-action="escanear" aria-label="' + I27.escapar(I27.txt("s0scan")) + '">' + I27.ico("flecha") + '</button>' +
          '</li>' +
          '<li class="serv serv--img">' +
            '<span class="serv-illo" aria-hidden="true">' + I27.ico("imagen") + '</span>' +
            '<h3>' + I27.html("s0scanImg") + '</h3>' +
            '<p>' + I27.html("servImgTxt") + '</p>' +
            '<button type="button" class="serv-btn" id="btnScanImg" data-action="escanear-imagen" aria-label="' + I27.escapar(I27.txt("s0scanImg")) + '">' + I27.ico("flecha") + '</button>' +
          '</li>' +
          '<li class="serv serv--file">' +
            '<span class="serv-illo" aria-hidden="true">' + I27.ico("archivo") + '</span>' +
            '<h3>' + I27.html("s0file") + '</h3>' +
            '<p>' + I27.html("servFileTxt") + '</p>' +
            '<button type="button" class="serv-btn" id="btnFile" data-action="archivo" aria-label="' + I27.escapar(I27.txt("s0file")) + '">' + I27.ico("flecha") + '</button>' +
          '</li>' +
          '<li class="serv serv--ver">' +
            '<span class="serv-illo" aria-hidden="true">' + I27.ico("lista") + '</span>' +
            '<h3>' + I27.html("s0view") + '</h3>' +
            '<p>' + I27.html("servVerTxt") + '</p>' +
            '<a class="serv-btn" href="#/convocatorias" aria-label="' + I27.escapar(I27.txt("s0view")) + '">' + I27.ico("flecha") + '</a>' +
          '</li>' +
        '</ul>' +
        '<div class="serv-panel">' +
          '<p class="hero-nota">' + I27.ico("info") + '<span>' + I27.html("s0scanNote") + '</span></p>' +
          '<div id="scanBox" class="scan-box" hidden>' +
            '<div class="scan-cuerpo">' +
              '<video id="qrVideo" class="scan-video" playsinline muted hidden aria-label="' + I27.escapar(I27.txt("scanVideoAria")) + '"></video>' +
              '<p class="scan-msg" id="scanMsg" role="status" aria-live="polite"></p>' +
              '<button type="button" class="btn btn-contorno btn-sm" id="btnScanStop" data-action="detener-camara" hidden>' + I27.ico("camara") + '<span>' + I27.html("s0scanStop") + '</span></button>' +
            '</div>' +
          '</div>' +
          '<div id="importMsg" aria-live="polite"></div>' +
        '</div>' +
      '</section>' +

      '<div class="franja-stats">' +
        '<div class="stat-item"><span class="stat-item-ico" aria-hidden="true">' + I27.ico("agencia") + '</span><div><b>' + n + '</b><span class="stat-item-txt">' + I27.html("statConvs") + '</span></div></div>' +
        '<div class="stat-item"><span class="stat-item-ico" aria-hidden="true">' + I27.ico("lista") + '</span><div><b>' + totalReq + '</b><span class="stat-item-txt">' + I27.html("statReq") + '</span></div></div>' +
        '<div class="stat-item"><span class="stat-item-ico" aria-hidden="true">' + I27.ico("calendario") + '</span><div><b>' + abiertas + '</b><span class="stat-item-txt">' + I27.html("statOpen") + '</span></div></div>' +
        '<div class="stat-item"><span class="stat-item-ico" aria-hidden="true">' + I27.ico("archivo") + '</span><div><b>v' + I27.escapar(cat.version) + '</b><span class="stat-item-txt">' + I27.html("statVersion") + '</span></div></div>' +
      '</div>' +

      /* ---------- Sobre los datos: foto + texto + mini-ventajas ---------- */
      '<section class="about" aria-labelledby="tAbout">' +
        '<div class="about-media">' +
          '<figure class="about-foto"><img src="img/agencia-quinua.webp" alt="" width="1280" height="960" loading="lazy" decoding="async"></figure>' +
          '<span class="about-sticker">' + I27.ico("check") + '<span>' + I27.html("catOficial") + '</span></span>' +
        '</div>' +
        '<div class="about-txt">' +
          '<p class="kicker">' + I27.html("aboutKicker") + '</p>' +
          '<h2 id="tAbout">' + I27.html("aboutTitle") + '</h2>' +
          '<p class="about-lead">' + I27.html("aboutText") + '</p>' +
          '<ul class="why">' +
            '<li><span class="why-ico" aria-hidden="true">' + I27.ico("nube") + '</span><div><b>' + I27.html("why1t") + '</b><p>' + I27.html("why1") + '</p></div></li>' +
            '<li><span class="why-ico" aria-hidden="true">' + I27.ico("toque") + '</span><div><b>' + I27.html("why2t") + '</b><p>' + I27.html("why2") + '</p></div></li>' +
            '<li><span class="why-ico" aria-hidden="true">' + I27.ico("altavoz") + '</span><div><b>' + I27.html("why3t") + '</b><p>' + I27.html("why3") + '</p></div></li>' +
            '<li><span class="why-ico" aria-hidden="true">' + I27.ico("cartilla") + '</span><div><b>' + I27.html("why4t") + '</b><p>' + I27.html("why4") + '</p></div></li>' +
          '</ul>' +
        '</div>' +
      '</section>' +

      '<section class="bloque" aria-labelledby="tComo">' +
        '<div class="seccion-cab">' +
          '<p class="kicker">' + I27.html("s0howKicker") + '</p>' +
          '<h2 id="tComo">' + I27.html("s0how") + '</h2>' +
          '<p class="seccion-sub">' + I27.html("s0howSub") + '</p>' +
        '</div>' +
        '<ol class="pasos">' +
          '<li class="paso paso--1"><span class="paso-n" aria-hidden="true">1</span><div class="paso-cuerpo"><h3>' + I27.html("s0how1t") + '</h3><p>' + I27.html("s0how1") + '</p></div><span class="paso-ico" aria-hidden="true">' + I27.ico("escaneo") + '</span></li>' +
          '<li class="paso paso--2"><span class="paso-n" aria-hidden="true">2</span><div class="paso-cuerpo"><h3>' + I27.html("s0how2t") + '</h3><p>' + I27.html("s0how2") + '</p></div><span class="paso-ico" aria-hidden="true">' + I27.ico("imagen") + '</span></li>' +
          '<li class="paso paso--3"><span class="paso-n" aria-hidden="true">3</span><div class="paso-cuerpo"><h3>' + I27.html("s0how3t") + '</h3><p>' + I27.html("s0how3") + '</p></div><span class="paso-ico" aria-hidden="true">' + I27.ico("toque") + '</span></li>' +
        '</ol>' +
      '</section>' +

      '<div class="catalogo-tira">' +
        '<div class="catalogo-info">' +
          '<span class="catalogo-ico" aria-hidden="true">' + I27.ico("archivo") + '</span>' +
          '<div class="catalogo-txt">' +
            '<p class="catalogo-kicker">' + I27.html("catTitle") + '</p>' +
            '<p class="catalogo-titulo">' + pillCatalogo(cat) + nombreCat + '</p>' +
            '<p class="catalogo-meta">' + I27.html("catVersion", { v: cat.version }) + ' · ' + I27.html("catConvs", { n: n }) + generado + actualizado + '</p>' +
          '</div>' +
        '</div>' +
        '<div class="catalogo-lado">' +
          '<div class="catalogo-upd" data-actualizar-host>' + actualizacionHTML() + '</div>' +
          '<a class="btn btn-contorno" href="#/convocatorias"><span>' + I27.html("s0view") + '</span>' + I27.ico("flecha") + '</a>' +
        '</div>' +
      '</div>' +
      '<div class="instalar-host" data-instalar-host>' + instalarHTML() + '</div>' +
      '<p class="nota-pie nota-centro">' + I27.ico("info") + '<span>' + I27.html("s0foot") + '</span></p>' +

      '<section class="cta-banda" aria-labelledby="tCta">' +
        '<div class="cta-txt">' +
          '<span class="cta-logo" aria-hidden="true">' + I27.ico("hoja") + '</span>' +
          '<div>' +
            '<p class="cta-kicker">' + I27.html("ctaKicker") + '</p>' +
            '<h2 id="tCta">' + I27.html("ctaTitle") + '</h2>' +
            '<p class="cta-lead">' + I27.html("ctaText") + '</p>' +
          '</div>' +
        '</div>' +
        '<a class="btn btn-blanco" href="#/convocatorias"><span>' + I27.html("ctaBtn") + '</span>' + I27.ico("flecha") + '</a>' +
      '</section>' +

      '<footer class="creditos">' +
        '<p class="cred-titulo">' + I27.html("credTitle") + '</p>' +
        '<p>' + I27.html("credSchool") + '</p>' +
        '<p>' + I27.html("credTeam") + '</p>' +
        '<p>' + I27.html("credTeacher") + '</p>' +
        '<p>' + I27.html("credData") + '</p>' +
        '<p>' + I27.html("credTech") + '</p>' +
        '<p>' + I27.html("credFont") + '</p>' +
        creditosFotosHTML() +
      '</footer>' +
      '</section>';
  }

  /* ======================================================================
     CONVOCATORIAS
     ====================================================================== */
  function vistaConvocatorias() {
    const st = I27.App.estado();
    const cat = I27.App.catalogo();
    const cards = cat.convocatorias.map(function (c) {
      const hechos = I27.App.hechosDe(c);
      const total = c.requisitos.length;
      const id = idUrl(c.id);
      const foto = FOTOS_CONV[c.id];
      const pf = I27.partesFecha(c.cierre);
      const est = I27.estadoConv(c);
      const num = I27.escapar(c.numero);
      const portada = foto
        ? '<div class="conv-portada"><img src="' + foto.src + '" alt="' + I27.escapar(foto.alt) + '" width="' + foto.w + '" height="' + foto.h + '" loading="lazy" decoding="async"><span class="conv-num-badge">' + num + '</span></div>'
        : '<div class="conv-portada conv-portada--generica" aria-hidden="true"><span class="conv-num-gigante">' + num + '</span><span class="conv-num-badge">' + num + '</span></div>';
      const lineaEstado = est === "cerrada" ? I27.textoDias(c.cierre)
        : (est === "proxima" ? I27.textoInicio(c.inicio) : I27.textoDias(c.cierre));

      return '<article class="conv" data-conv="' + I27.escapar(c.id) + '">' +
        portada +
        '<div class="conv-cuerpo">' +
          '<p class="conv-entidad">' + I27.htmlDato(c.entidad) + '</p>' +
          '<h2>' + I27.htmlDato(c.titulo) + '</h2>' +
          '<div class="conv-estado">' + estadoPill(c) + I27.chipConv(c, hechos, total) + '</div>' +
          '<div class="conv-plazo">' +
            '<span class="plazo-dia" aria-hidden="true"><b>' + pf.dia + '</b><small>' + pf.mesCorto + '</small></span>' +
            '<div class="plazo-datos">' +
              '<span class="plazo-lbl">' + I27.html("s2dl") + '</span>' +
              '<b class="plazo-completa">' + I27.htmlDato(I27.fechaLarga(c.cierre)) + '</b>' +
              '<span class="plazo-dias">' + I27.htmlDato(lineaEstado) + '</span>' +
            '</div>' +
          '</div>' +
          (c.monto ? '<p class="conv-monto">' + I27.ico("destello") + '<span><b>' + I27.html("montoLabel") + ':</b> ' + I27.htmlDato(c.monto) + '</span></p>' : '') +
          '<p class="conv-lugar">' + I27.ico("ubicacion") + '<span><b>' + I27.html("s1where") + ':</b> ' + I27.htmlDato(c.lugar) + '</span></p>' +
          '<p class="conv-lugar">' + I27.ico("calendario") + '<span><b>' + I27.html("s1inicio") + ':</b> ' + I27.htmlDato(I27.fechaLarga(c.inicio)) + '</span></p>' +
          linkFuente(c) +
          '<div class="conv-acciones">' +
            '<a class="btn btn-primario btn-sm" href="#/requisitos/' + id + '">' + I27.ico("check-cuadro") + '<span>' + I27.html("btnMark") + '</span></a>' +
            '<a class="btn btn-contorno btn-sm" href="#/escuchar/' + id + '/notice">' + I27.ico("altavoz") + '<span>' + I27.html("btnListen") + '</span></a>' +
          '</div>' +
        '</div>' +
        '</article>';
    }).join("");

    const aviso = st.online ? "" : '<p class="mensaje warn" role="status">' + I27.ico("nube") + '<span>' + I27.html("signalNote") + '</span></p>';

    return '<section class="pantalla" aria-labelledby="tConvs">' +
      '<div class="pagina-cab">' +
        '<div>' +
          '<p class="kicker">' + I27.html("s1kicker") + '</p>' +
          '<h1 id="tConvs">' + I27.html("s1") + '</h1>' +
        '</div>' +
        pillCatalogo(cat) +
      '</div>' +
      '<p class="entradilla">' + I27.html("s1hint") + '</p>' +
      aviso +
      '<div class="pila pila-conv">' + cards + '</div>' +
      '<p class="nota-pie">' + I27.ico("info") + '<span>' + I27.html("s1footer") + '</span></p>' +
      '<p class="fila-volver"><a class="btn btn-contorno btn-sm" href="#/inicio">' + I27.ico("atras") + I27.html("s0more") + '</a></p>' +
      '</section>';
  }

  /* ======================================================================
     REQUISITOS
     ====================================================================== */
  function vistaRequisitos(convId) {
    const conv = I27.App.conv(convId);
    const m = I27.App.marcasDe(conv);
    const total = conv.requisitos.length;
    const hechos = conv.requisitos.filter(function (r) { return !!m[r.id]; }).length;
    const completo = hechos === total;
    const pf = I27.partesFecha(conv.cierre);
    const id = idUrl(conv.id);
    const est = I27.estadoConv(conv);
    const lineaEstado = est === "cerrada" ? "Cerró el " + I27.fechaLarga(conv.cierre)
      : (est === "proxima" ? I27.textoInicio(conv.inicio) : I27.textoDias(conv.cierre));

    const reqs = conv.requisitos.map(function (r) {
      const ok = !!m[r.id];
      return '<button type="button" class="req' + (ok ? " ok" : "") + '" data-action="toggle-req" data-conv="' +
        I27.escapar(conv.id) + '" data-req="' + I27.escapar(r.id) + '" aria-pressed="' + (ok ? "true" : "false") + '">' +
        '<span class="req-caja" aria-hidden="true">' + (ok ? I27.ico("check") : "") + '</span>' +
        '<span class="req-nombre">' + I27.htmlDato(r.nombre) + '</span>' +
        '<span class="req-estado">' + I27.ico(ok ? "check" : "alerta") + '<span>' + I27.html(ok ? "stateOk" : "stateFalta") + '</span></span>' +
        '</button>';
    }).join("");

    return '<section class="pantalla" aria-labelledby="tReq">' +
      '<p class="fila-volver"><a class="btn btn-contorno btn-sm" href="#/convocatorias">' + I27.ico("atras") + I27.html("backCalls") + '</a></p>' +
      '<div class="detalle-cabecera">' +
        '<div class="detalle-info">' +
          '<div class="detalle-top">' +
            '<span class="conv-num-badge conv-num-badge--estatica">' + I27.htmlDato(conv.numero) + '</span>' +
            estadoPill(conv) +
            '<span id="chipConv">' + I27.chipConv(conv, hechos, total) + '</span>' +
          '</div>' +
          '<h1 id="tReq">' + I27.htmlDato(conv.titulo) + '</h1>' +
          '<p class="detalle-entidad">' + I27.ico("agencia") + '<span>' + I27.htmlDato(conv.entidad) + '</span></p>' +
          '<p class="detalle-lugar">' + I27.ico("ubicacion") + '<span><b>' + I27.html("s1where") + ':</b> ' + I27.htmlDato(conv.lugar) + '</span></p>' +
        '</div>' +
        '<div class="detalle-plazo">' +
          '<span class="detalle-plazo-dia" aria-hidden="true"><b>' + pf.dia + '</b><small>' + pf.mesCorto + '</small></span>' +
          '<div class="detalle-plazo-txt">' +
            '<span class="detalle-plazo-lbl">' + I27.html("s2dl") + '</span>' +
            '<b class="detalle-plazo-fecha">' + I27.htmlDato(I27.fechaLarga(conv.cierre)) + '</b>' +
            '<span class="detalle-plazo-dias">' + I27.htmlDato(lineaEstado) + '</span>' +
          '</div>' +
        '</div>' +
      '</div>' +
      bloqueDatosConv(conv) +
      '<div class="resumen-req' + (completo ? " ok" : "") + '" id="resumenReq" role="status" aria-live="polite" aria-atomic="true">' +
        resumenHTML(conv, m) +
      '</div>' +
      '<div class="detalle-grid">' +
        '<section class="detalle-lista" aria-labelledby="tLista">' +
          '<div class="lista-cab">' +
            '<h2 class="subtitulo" id="tLista">' + I27.html("s2list") + '</h2>' +
            '<p class="lista-tip">' + I27.ico("toque") + '<span>' + I27.html("s2tip") + '</span></p>' +
          '</div>' +
          '<div class="lista-req" role="group" aria-labelledby="tLista">' + reqs + '</div>' +
        '</section>' +
        '<aside class="detalle-lado">' +
          '<div class="lado-caja">' +
            '<a class="btn btn-blanco btn-bloque" href="#/escuchar/' + id + '/list">' + I27.ico("altavoz") + '<span>' + I27.html("btnListenList") + '</span></a>' +
            '<a class="btn btn-linea-clara btn-bloque" href="#/cartilla/' + id + '">' + I27.ico("imprimir") + '<span>' + I27.html("btnCartilla") + '</span></a>' +
          '</div>' +
          '<p class="nota-pie">' + I27.ico("info") + '<span>' + I27.html("s2note") + '</span></p>' +
        '</aside>' +
      '</div>' +
      '</section>';
  }

  /* ======================================================================
     ESCUCHAR
     ====================================================================== */
  function vistaEscuchar(convId, modo) {
    const conv = I27.App.conv(convId);
    const esLista = modo === "list";
    const segmentos = esLista ? conv.lista : conv.aviso;
    const id = idUrl(conv.id);
    const items = segmentos.map(function (s, i) {
      return '<li data-seg="' + i + '"><span class="seg-n" aria-hidden="true">' + (i + 1) + '</span>' +
        '<span class="seg-caja"><span class="seg-txt">' + I27.escapar(s) + '</span>' +
        '<span class="seg-ahora">' + I27.html("s3Leyendo") + '</span></span></li>';
    }).join("");

    return '<section class="pantalla" aria-labelledby="tEsc">' +
      '<p class="fila-volver"><a class="btn btn-contorno btn-sm" href="#/requisitos/' + id + '">' + I27.ico("atras") + I27.html("backReq") + '</a></p>' +
      '<div class="pagina-cab">' +
        '<div><p class="kicker">' + I27.html("s3kicker") + '</p>' +
        '<h1 id="tEsc">' + I27.html("s3t") + '</h1></div>' +
      '</div>' +
      '<p class="entradilla">' + I27.htmlDato(conv.numero) + ' · ' + I27.htmlDato(conv.titulo) + '</p>' +

      '<div class="modos" role="group" aria-label="' + I27.escapar(I27.txt("s3t")) + '">' +
        '<a href="#/escuchar/' + id + '/notice"' + (esLista ? '' : ' aria-current="page"') + '>' + I27.ico("altavoz") + '<span>' + I27.html("tabNotice") + '</span></a>' +
        '<a href="#/escuchar/' + id + '/list"' + (esLista ? ' aria-current="page"' : '') + '>' + I27.ico("lista") + '<span>' + I27.html("tabList") + '</span></a>' +
      '</div>' +

      '<div class="escuchar-grid">' +
        '<div class="reproductor">' +
          '<div class="rep-cab">' +
            '<span class="bocina" id="bocina" data-sonando="0" aria-hidden="true">' +
              '<span class="bocina-barras"><i></i><i></i><i></i><i></i><i></i></span>' +
              '<span class="bocina-ico">' + I27.ico("altavoz") + '</span>' +
            '</span>' +
            '<div class="rep-titulos">' +
              '<h2 id="pTitle">' + I27.html(esLista ? "pList" : "pNotice") + '</h2>' +
              '<p class="rep-sub" id="pSub"></p>' +
            '</div>' +
          '</div>' +
          '<div class="progreso" id="pProgreso" role="progressbar" aria-label="' + I27.escapar(I27.txt("s3progreso")) +
            '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" aria-valuetext="0:00 / 0:00"><i id="pBar"></i></div>' +
          '<p class="tiempo" id="pTime">0:00 / 0:00</p>' +
          '<div class="rep-botones">' +
            '<button type="button" class="btn btn-play" id="btnPlay" data-action="reproducir" aria-pressed="false">' +
              I27.ico("play") + '<span id="btnPlayTxt">' + I27.html("play") + '</span></button>' +
            '<button type="button" class="btn btn-reiniciar" id="btnRestart" data-action="reiniciar">' + I27.ico("reiniciar") + '<span>' + I27.html("restart") + '</span></button>' +
          '</div>' +
          '<p class="rep-modo" id="pModo" role="status" aria-live="polite"></p>' +
          '<p class="sr-only" id="pEstado" role="status" aria-live="polite"></p>' +
        '</div>' +

        '<div class="escuchar-lado">' +
          '<div class="lista-cab">' +
            '<h2 class="subtitulo" id="tTrans">' + I27.html("s3trans") + '</h2>' +
            '<p class="lista-tip">' + I27.ico("altavoz") + '<span>' + I27.html("s3transSub") + '</span></p>' +
          '</div>' +
          '<ol class="segmentos" id="pSegmentos" aria-labelledby="tTrans">' + items + '</ol>' +
          '<div class="notas-final">' +
            '<p class="nota-pie">' + I27.ico("info") + '<span>' + I27.html("s3sim") + '</span></p>' +
            '<p class="nota-pie">' + I27.ico("info") + '<span>' + I27.html("s3note") + '</span></p>' +
          '</div>' +
          '<div class="escuchar-acciones">' +
            '<a class="btn btn-primario btn-sm" href="#/requisitos/' + id + '">' + I27.ico("check-cuadro") + '<span>' + I27.html("btnMark") + '</span></a>' +
            '<a class="btn btn-contorno btn-sm" href="#/cartilla/' + id + '">' + I27.ico("imprimir") + '<span>' + I27.html("btnCartilla") + '</span></a>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '</section>';
  }

  /* ======================================================================
     CARTILLA
     ====================================================================== */
  function vistaCartilla(convId) {
    const conv = I27.App.conv(convId);
    const id = idUrl(conv.id);
    const avisoIdioma = idioma() === "es" ? "" :
      '<p class="mensaje warn">' + I27.ico("info") + '<span>' + I27.html("s4langNote") + '</span></p>';
    return '<section class="pantalla" aria-labelledby="tCart">' +
      '<p class="fila-volver"><a class="btn btn-contorno btn-sm" href="#/requisitos/' + id + '">' + I27.ico("atras") + I27.html("backReq") + '</a></p>' +
      '<div class="pagina-cab"><div><p class="kicker">' + I27.html("s4kicker") + '</p>' +
      '<h1 id="tCart">' + I27.html("s4t") + '</h1></div></div>' +
      '<p class="entradilla">' + I27.html("s4lead") + '</p>' + avisoIdioma +
      '<div class="cartilla-grid">' +
        '<div class="cartilla-preview">' +
          '<h2 class="subtitulo" id="tPrev">' + I27.html("s4preview") + '</h2>' +
          '<div class="hoja-previa" role="region" aria-labelledby="tPrev">' + hojaHTML(conv) + '</div>' +
        '</div>' +
        '<aside class="cartilla-lado">' +
          '<div class="cartilla-caja">' +
            '<button type="button" class="btn btn-primario btn-bloque btn-grande" data-action="imprimir">' + I27.ico("imprimir") + '<span>' + I27.html("s4print") + '</span></button>' +
            '<p class="nota-pie">' + I27.ico("info") + '<span>' + I27.html("s4printHint") + '</span></p>' +
          '</div>' +
          '<div class="cartilla-incluye">' +
            '<h2 class="lado-titulo">' + I27.html("s4includes") + '</h2>' +
            '<ul class="lista-check">' +
              '<li>' + I27.ico("check") + '<span>' + I27.html("s4inc1") + '</span></li>' +
              '<li>' + I27.ico("check") + '<span>' + I27.html("s4inc2") + '</span></li>' +
              '<li>' + I27.ico("check") + '<span>' + I27.html("s4inc3") + '</span></li>' +
              '<li>' + I27.ico("check") + '<span>' + I27.html("s4inc4") + '</span></li>' +
            '</ul>' +
          '</div>' +
        '</aside>' +
      '</div>' +
      '</section>';
  }

  /* ======================================================================
     MI AVANCE
     ====================================================================== */
  function vistaAvance() {
    const cat = I27.App.catalogo();
    let totalOk = 0, totalReq = 0, listas = 0;

    const grupos = cat.convocatorias.map(function (c) {
      const m = I27.App.marcasDe(c);
      const total = c.requisitos.length;
      const marcados = c.requisitos.filter(function (r) { return !!m[r.id]; });
      const faltan = c.requisitos.filter(function (r) { return !m[r.id]; });
      const hechos = marcados.length;
      totalOk += hechos;
      totalReq += total;
      const completo = faltan.length === 0;
      if (completo) listas += 1;
      const id = idUrl(c.id);
      const pct = total ? Math.round((hechos / total) * 100) : 0;

      const listaMarcados = marcados.length
        ? '<ul class="lista-marcas">' + marcados.map(function (r) {
            return '<li>' + I27.ico("check") + '<span>' + I27.htmlDato(r.nombre) + '</span></li>';
          }).join("") + '</ul>'
        : '<p class="grupo-vacio">' + I27.html("s5noMarksHere") + '</p>';

      let pie;
      if (completo) {
        pie = '<p class="grupo-listo">' + I27.ico("check-cuadro") + '<span>' + I27.html("s5groupAllOk") + '</span></p>';
      } else {
        const clave = faltan.length === 1 ? "s5groupFaltaUno" : "s5groupFaltaVarios";
        pie = '<div class="faltan-caja">' +
          '<p>' + I27.ico("alerta") + '<span><b>' + I27.html(clave, { n: faltan.length }) + '</b> ' +
          faltan.map(function (r) { return I27.htmlDato(r.nombre); }).join(", ") + '</span></p>' +
          '<a class="btn btn-contorno btn-sm" href="#/requisitos/' + id + '">' + I27.html(marcados.length ? "s5btnComplete" : "s5btnStart") + I27.ico("flecha") + '</a>' +
          '</div>';
      }

      return '<article class="grupo-avance" data-conv="' + I27.escapar(c.id) + '">' +
        '<div class="grupo-cab">' +
          '<div class="grupo-tit">' +
            '<span class="conv-num-badge conv-num-badge--estatica">' + I27.htmlDato(c.numero) + '</span>' +
            '<h3>' + I27.htmlDato(c.titulo) + '</h3>' +
          '</div>' +
          '<span class="grupo-cuenta">' + I27.html("s5groupOk", { ok: hechos, total: total }) + '</span>' +
        '</div>' +
        '<div class="barra-avance" role="img" aria-label="' + I27.escapar(I27.txt("s5groupOk", { ok: hechos, total: total })) + '"><i style="width:' + pct + '%"></i></div>' +
        listaMarcados +
        pie +
        '</article>';
    }).join("");

    const vacio = totalOk === 0
      ? '<div class="vacio"><span class="vacio-ico" aria-hidden="true">' + I27.ico("cartilla") + '</span>' +
        '<h3>' + I27.html("s5empty") + '</h3><p>' + I27.html("s5emptySub") + '</p>' +
        '<a class="btn btn-primario" href="#/convocatorias">' + I27.ico("lista") + '<span>' + I27.html("btnMark") + '</span></a></div>'
      : '';

    return '<section class="pantalla" aria-labelledby="tAvance">' +
      '<div class="pagina-cab"><div><p class="kicker">' + I27.html("s5kicker") + '</p>' +
      '<h1 id="tAvance">' + I27.html("s5t") + '</h1></div></div>' +
      '<p class="entradilla">' + I27.html("s5noTrip") + '</p>' +

      '<div class="aseguro">' +
        '<div class="aseguro-txt">' +
          '<span class="aseguro-ico" aria-hidden="true">' + I27.ico("guardado") + '</span>' +
          '<div><b>' + I27.html("s5saved") + '</b><p>' + I27.html("s5savedSub") + '</p></div>' +
        '</div>' +
        '<figure class="aseguro-foto"><img src="img/avance-quinua.webp" alt="" width="1280" height="960" loading="lazy" decoding="async"></figure>' +
      '</div>' +
      '<div data-senal-host>' + senalHTML() + '</div>' +

      '<div class="avance-stats">' +
        '<div class="stat stat-ok"><span class="stat-num">' + totalOk + '</span><span class="stat-lbl">' + I27.html("s5statOk") + '</span></div>' +
        '<div class="stat stat-falta"><span class="stat-num">' + (totalReq - totalOk) + '</span><span class="stat-lbl">' + I27.html("s5statFalta") + '</span></div>' +
        '<div class="stat stat-listas"><span class="stat-num">' + listas + '</span><span class="stat-lbl">' + I27.html("s5statListas") + '</span></div>' +
      '</div>' +

      '<div class="avance-grid">' +
        '<section class="avance-marcas" aria-labelledby="tMarcas">' +
          '<h2 class="subtitulo" id="tMarcas">' + I27.html("s5list") + '</h2>' +
          '<div class="grupos-marcas">' + vacio + grupos + '</div>' +
        '</section>' +
        '<aside class="avance-lado">' +
          '<section class="tools-caja" aria-labelledby="tTools">' +
            '<p class="tools-kicker">' + I27.html("toolsKicker") + '</p>' +
            '<h2 id="tTools">' + I27.html("toolsTitle") + '</h2>' +
            '<div class="upd-caja" data-actualizar-host>' + actualizacionHTML() + '</div>' +
            '<div class="share-caja">' +
              '<h3 class="share-tit">' + I27.html("shareTitle") + '</h3>' +
              '<button type="button" class="btn btn-primario btn-bloque" data-action="compartir">' + I27.ico("compartir") + '<span>' + I27.html("btnShare") + '</span></button>' +
              '<button type="button" class="btn btn-contorno btn-bloque" data-action="descargar">' + I27.ico("descargar") + '<span>' + I27.html("btnDownload") + '</span></button>' +
              '<p class="share-nota">' + I27.html("shareNote") + '</p>' +
            '</div>' +
          '</section>' +
          '<div class="instalar-host" data-instalar-host>' + instalarHTML() + '</div>' +
        '</aside>' +
      '</div>' +
      '</section>';
  }

  /* ======================================================================
     VISTA DE LA AGENCIA
     ====================================================================== */
  function iconoLog(clave) {
    const mapa = {
      logImport: "archivo", logScan: "escaneo", logCatalogo: "actualizar",
      logAvance: "toque", logOnline: "senal", logOffline: "sin-senal",
      logCompartir: "compartir", logCopiar: "copiar", logDescarga: "descargar",
      logActividad: "info"
    };
    return mapa[clave] || "info";
  }

  function vistaAgencia() {
    const cat = I27.App.catalogo();
    const convs = cat.convocatorias;
    const log = I27.App.bitacora();
    const generado = cat.generado && I27.fechaISOValida(cat.generado) ? fechaGenerada(cat.generado) : "—";
    const actualizado = cat.actualizado ? I27.htmlDato(I27.fechaHoraCorta(cat.actualizado)) : I27.html("s6nunca");

    const registros = log.length ? log.map(function (e) {
      const detalles = (e.detalles || []).map(function (d) { return '<li>' + I27.escapar(d) + '</li>'; }).join("");
      const clave = T_ES[e.clave] !== undefined ? e.clave : "logActividad";
      return '<li class="registro">' +
        '<span class="registro-ico" aria-hidden="true">' + I27.ico(iconoLog(clave)) + '</span>' +
        '<div class="registro-cuerpo">' +
          '<div class="registro-top"><b>' + I27.html(clave) + '</b><time datetime="' + I27.escapar(e.ts) + '">' +
            I27.escapar(I27.fechaHoraCorta(e.ts)) + '</time></div>' +
          (detalles ? '<ul class="registro-det">' + detalles + '</ul>' : '') +
        '</div>' +
        '</li>';
    }).join("") : '<li class="cargando">' + I27.html("s6emptyLog") + '</li>';

    const listaConvs = convs.map(function (c) {
      const url = I27.urlSegura(c.fuente);
      return '<li class="agencia-conv">' +
        '<div class="agencia-conv-top"><span class="conv-num-badge conv-num-badge--estatica">' + I27.htmlDato(c.numero) + '</span>' + estadoPill(c) + '</div>' +
        '<b>' + I27.htmlDato(c.titulo) + '</b>' +
        '<span class="agencia-conv-ent">' + I27.htmlDato(c.entidad) + '</span>' +
        '<a class="fuente-inline" href="' + I27.escapar(url) + '" target="_blank" rel="noopener noreferrer">' + I27.ico("fuente") +
          '<span>' + I27.html("fuenteVer") + '</span><small>' + I27.escapar(I27.hostDe(url)) + '</small></a>' +
        '</li>';
    }).join("");

    return '<section class="pantalla" aria-labelledby="tAg">' +
      '<div class="pagina-cab">' +
        '<div><p class="kicker">' + I27.html("s6kicker") + '</p>' +
        '<h1 id="tAg">' + I27.html("s6t") + '</h1></div>' +
        '<span class="pill pill-lectura">' + I27.ico("candado") + I27.html("s6readonly") + '</span>' +
      '</div>' +
      '<p class="entradilla">' + I27.html("s6lead") + '</p>' +

      '<div class="agencia-grid">' +
        '<article class="agencia-ficha">' +
          '<div class="ficha-cab">' +
            '<p class="ficha-kicker">' + I27.html("s6pub") + '</p>' +
            '<h2>' + I27.htmlDato(cat.nombre) + '</h2>' +
            '<p class="ficha-entidad">' + I27.ico("agencia") + '<span>' + I27.htmlDato(cat.nota) + '</span></p>' +
          '</div>' +
          '<dl class="ficha-datos">' +
            '<div><dt>' + I27.html("s6ver") + '</dt><dd class="ficha-version">v' + I27.escapar(cat.version) + '</dd></div>' +
            '<div><dt>' + I27.html("s6origen") + '</dt><dd>' + pillCatalogo(cat) + '</dd></div>' +
            '<div><dt>' + I27.html("s6convs") + '</dt><dd>' + I27.escapar(convs.length) + '</dd></div>' +
            '<div><dt>' + I27.html("s6generado") + '</dt><dd>' + generado + '</dd></div>' +
            '<div><dt>' + I27.html("s6actualizado") + '</dt><dd>' + actualizado + '</dd></div>' +
          '</dl>' +
          '<div class="agencia-convs">' +
            '<h3>' + I27.html("s6lista") + '</h3>' +
            '<ul class="agencia-convs-lista">' + listaConvs + '</ul>' +
          '</div>' +
          '<figure class="foto-banda">' +
            '<img src="img/agencia-quinua.webp" alt="" width="1280" height="960" loading="lazy" decoding="async">' +
            '<figcaption>' + I27.html("fotoAgencia") + '</figcaption>' +
          '</figure>' +
        '</article>' +

        '<section class="agencia-log" aria-labelledby="tLog">' +
          '<h2 class="subtitulo" id="tLog">' + I27.html("s6log") + '</h2>' +
          '<ol class="lista-registros" role="list">' + registros + '</ol>' +
          '<p class="nota-pie">' + I27.ico("info") + '<span>' + I27.html("s6logNote") + '</span></p>' +
        '</section>' +
      '</div>' +
      '</section>';
  }

  I27.vistas = {
    inicio: vistaInicio,
    convocatorias: vistaConvocatorias,
    requisitos: vistaRequisitos,
    escuchar: vistaEscuchar,
    cartilla: vistaCartilla,
    avance: vistaAvance,
    agencia: vistaAgencia,
    senalHTML: senalHTML,
    actualizacionHTML: actualizacionHTML,
    instalarHTML: instalarHTML
  };
})();
