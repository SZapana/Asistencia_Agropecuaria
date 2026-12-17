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
    navHome: "Inicio",
    navCalls: "Convocatorias",
    navReq: "Requisitos",
    navMine: "Mi avance",
    navAgency: "Agencia",
    back: "Atrás",
    backCalls: "Volver a convocatorias",
    backReq: "Volver a requisitos",
    convLabel: "Convocatoria",
    s2dl: "Fecha límite",
    s1where: "Dónde acudir",

    /* Inicio */
    offBadge: "Funciona sin conexión",
    heroKicker: "Su cartilla de bolsillo",
    s0titleA: "Sepa qué le piden,",
    s0titleB: "antes de salir de casa.",
    s0lead: "Convocatorias, requisitos y cartilla para llevar en su celular. Todo claro, sin conexión y sin escribir nada.",
    s0scan: "Escanear el código",
    s0file: "Cargar desde un archivo",
    s0demo: "Demostración: «Escanear el código» simula la lectura y abre el catálogo cargado; no usa la cámara.",
    s0scanning: "Leyendo el código…",
    s0loaded: "Código leído. Convocatoria cargada.",
    s0howKicker: "Sin conexión y sin teclado",
    s0how: "Cómo llega la convocatoria",
    s0howSub: "Tres pasos, sin teclado y sin conexión.",
    s0how1t: "Código en la convocatoria",
    s0how1: "La agencia se lo entrega impreso. Se lee con la cámara del celular.",
    s0how2t: "Archivo para el celular",
    s0how2: "Si se lo enviaron, ábralo con «Cargar desde un archivo».",
    s0how3t: "Cero teclado",
    s0how3: "No hace falta escribir letras ni números: todo se resuelve tocando.",
    s0foot: "Todo funciona sin conexión. Lo cargado queda guardado en este celular.",
    catTitle: "Catálogo cargado",
    catVersion: "Versión {v}",
    catConvs: "{n} convocatorias",
    catExample: "Catálogo de ejemplo",
    catImported: "Catálogo importado",
    catImportOk: "Catálogo importado: {n} convocatorias.",
    importErr: "El archivo no contiene un catálogo válido.",
    s0view: "Ver convocatorias",

    /* Créditos */
    credTitle: "Demostración académica",
    credSchool: "Interacción Humano-Computador · Universidad Nacional del Altiplano, Puno.",
    credTeam: "Equipo: Ramos Castillo Jefry Edinson · Chambilla Chipana Hernan · Zapana Ccari Samuel Antony.",
    credTeacher: "Docente: Ruelas Acero Donia Alizandra.",
    credSim: "La señal, el envío a la agencia y el escaneo de código son simulados.",
    credFont: "Tipografías Bricolage Grotesque y Manrope (SIL Open Font License) e iconos SVG propios.",
    credPhotos: "Fotos ilustrativas con licencia libre:",
    credPhotosNota: "No corresponden a las convocatorias ficticias; se recortaron y ajustaron para la web.",
    fotoAvance: "Campo de quinua en Perú. Foto: Crops for the Future (CC BY-SA 3.0).",
    fotoAgencia: "Agricultores golpeando quinua camino a Puno. Foto: Michael Hermann (CC BY-SA 3.0).",

    /* Convocatorias */
    s1kicker: "Catálogo en este celular",
    s1: "Convocatorias vigentes",
    s1hint: "Elija una convocatoria para revisar qué le piden. La etiqueta indica si ya tiene todo.",
    s1footer: "Mostrando lo último guardado en este celular.",
    signalNote: "Sin señal. Se muestra lo último guardado en el celular.",
    chipComplete: "Requisitos completos",
    chipMissingOne: "Falta 1 requisito",
    chipMissingMany: "Faltan {n} requisitos",
    btnMark: "Marcar requisitos",
    btnListen: "Escuchar aviso",
    s0more: "Cargar otra convocatoria",

    /* Requisitos */
    s2kicker: "Detalle de la convocatoria",
    s2list: "Lo que le piden",
    s2tip: "Toque cada requisito cuando ya lo tenga. Se guarda al instante en este celular.",
    stateOk: "OK",
    stateFalta: "FALTA",
    resumenOk: "Requisitos completos",
    resumenFaltaUno: "Le falta 1 requisito",
    resumenFaltaVarios: "Le faltan {n} requisitos",
    resumenSubOk: "Ya tiene todo para presentarse en la agencia.",
    resumenCuenta: "{ok} de {total} OK",
    faltaUnoPrefijo: "Falta:",
    faltaVariosPrefijo: "Faltan:",
    btnListenList: "Escuchar la lista",
    btnCartilla: "Ver la cartilla",
    s2note: "Su marca es solo una ayuda para usted; la agencia revisa los documentos originales.",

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
    s3sim: "Demostración: se lee el texto en castellano con la voz del dispositivo. Aún no hay grabación revisada en quechua ni aimara.",
    s3note: "La grabación final se hará con voz humana en dos tandas, una en quechua y otra en aimara, revisadas por un hablante nativo.",
    s3EstadoPlay: "Reproduciendo la lectura.",
    s3EstadoPause: "Lectura en pausa.",
    s3EstadoEnd: "Lectura terminada.",

    /* Cartilla */
    s4kicker: "Para llevar en papel",
    s4t: "Cartilla para imprimir",
    s4lead: "Esta hoja sale del mismo listado. Márquela a lápiz y llévela a la oficina.",
    s4assoc: "Asistencia Agropecuaria · I27",
    s4sheetTitle: "Cartilla de requisitos",
    s4sheetSub: "Requisitos de la convocatoria",
    s4num: "Convocatoria N.º {n}",
    s4markAtHome: "Marque a mano lo que ya tiene.",
    s4print: "Imprimir o guardar la hoja",
    s4printHint: "Solo se imprime la hoja, sin botones ni menús del celular.",
    s4sede: "Sede:",
    s4contact: "AGRO RURAL — Dirección Zonal Puno. Atiende el técnico de campo.",
    s4dl: "Fecha límite",
    s4preview: "Vista previa de la hoja",
    s4langNote: "La hoja imprimible está en castellano; su versión en quechua y aimara está pendiente de revisión.",
    s4includes: "Su hoja incluye",
    s4inc1: "Requisitos numerados",
    s4inc2: "Casillas para marcar a mano",
    s4inc3: "Fecha límite y dónde acudir",
    s4inc4: "Sede de la agencia",

    /* Mi avance */
    s5kicker: "Guardado en este celular",
    s5t: "Mi avance",
    s5saved: "Su avance está guardado en este celular. Aunque no haya señal.",
    s5savedSub: "No hace falta apretar «Guardar»: cada marca queda registrada al instante.",
    s5noTrip: "Ya no tiene que viajar a la ciudad solo para preguntar qué le falta.",
    s5list: "Lo que ya marcó",
    s5empty: "Todavía no marcó ningún requisito.",
    s5emptySub: "Entre a una convocatoria y toque los requisitos que ya tiene. Aquí verá su avance.",
    s5with: "Enviado a la agencia",
    s5withSub: "En esta demostración el envío es simulado; su avance sigue guardado en este celular.",
    s5without: "Sin señal. Nada se pierde.",
    s5withoutSub: "Su avance sigue guardado aquí. En esta demostración, el envío se simula al volver la señal.",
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
    demo: "Controles de demostración",
    demoTag: "Solo para la exposición",
    demoHint: "Sirven para mostrar en clase cómo cambia el avance sin conexión. No son funciones reales de envío.",
    demoToWithout: "Simular sin señal",
    demoToWith: "Simular con señal",
    demoReset: "Borrar las marcas",
    demoResetCat: "Restablecer catálogo de ejemplo",
    demoResetOk: "Marcas borradas. Quedan los valores iniciales de ejemplo.",
    demoCatOk: "Catálogo de ejemplo restablecido.",
    demoConOk: "Con señal (demostración).",

    /* Vista de la agencia */
    s6kicker: "Panel del técnico de campo",
    s6t: "Vista de la agencia",
    s6lead: "Lo que está publicado y la bitácora de cambios. Es una vista de solo lectura.",
    s6readonly: "Solo lectura",
    s6pub: "Convocatoria publicada",
    s6entity: "Entidad",
    s6ver: "Versión publicada",
    s6origen: "Origen del catálogo",
    s6generado: "Generado",
    s6convs: "Convocatorias en el catálogo",
    s6log: "Bitácora de publicaciones",
    s6emptyLog: "Sin actividad registrada todavía.",
    s6demoNote: "Los registros de esta bitácora son de demostración y se guardan solo en este celular.",
    logPublicada: "Publicación registrada",
    logImport: "Catálogo importado",
    logScan: "Convocatoria cargada por escaneo",
    logAvance: "Avance actualizado (demostración)",
    logSync: "Avance sincronizado (demostración)",
    logReset: "Marcas borradas en este celular",
    logResetCat: "Catálogo de ejemplo restablecido"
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

  /** Hoja imprimible: es el documento para la oficina, siempre en castellano. */
  function hojaHTML(conv, cat) {
    const items = conv.requisitos.map(function (r, i) {
      return '<li><span class="hoja-n" aria-hidden="true">' + (i + 1) + '.</span>' +
        '<span class="hoja-caja" aria-hidden="true"></span>' +
        '<span class="hoja-req">' + I27.escapar(r.nombre) + '</span></li>';
    }).join("");
    const nota = cat && cat.nota ? '<p class="hoja-ejemplo">' + I27.escapar(cat.nota) + '</p>' : "";
    return '<article class="hoja">' +
      '<header class="hoja-cab">' +
        '<div class="hoja-marca">' + I27.logoHTML("hoja-logo") +
          '<div><p class="hoja-entidad">' + I27.escapar(T_ES.s4assoc) + '</p>' +
          '<p class="hoja-subtit">' + I27.escapar(T_ES.s4sheetTitle) + '</p></div>' +
        '</div>' +
        '<p class="hoja-kicker">' + I27.escapar(T_ES.s4sheetSub) + '</p>' +
        '<p class="hoja-num">' + I27.escapar(T_ES.s4num.replace("{n}", conv.numero)) + '</p>' +
        '<h3>' + I27.escapar(conv.titulo) + '</h3>' +
        '<p class="hoja-meta">' + I27.escapar(conv.entidad) + '</p>' +
      '</header>' +
      '<div class="hoja-datos">' +
        '<div class="hoja-dato hoja-dato--plazo"><span>' + I27.escapar(T_ES.s4dl) + '</span><b>' + I27.escapar(I27.fechaLarga(conv.cierre)) + '</b></div>' +
        '<div class="hoja-dato"><span>' + I27.escapar(T_ES.s1where) + '</span><b>' + I27.escapar(conv.lugar) + '</b></div>' +
      '</div>' +
      '<p class="hoja-nota">' + I27.ico("toque") + '<span>' + I27.escapar(T_ES.s4markAtHome) + '</span></p>' +
      '<ol class="hoja-lista">' + items + '</ol>' +
      '<footer class="hoja-pie">' +
        '<p class="hoja-sede"><b>' + I27.escapar(T_ES.s4sede) + '</b> ' + I27.escapar(T_ES.s4contact) + '</p>' + nota +
      '</footer>' +
      '</article>';
  }
  I27.hojaHTML = hojaHTML;

  function idUrl(id) {
    return encodeURIComponent(String(id));
  }

  function pillCatalogo(cat) {
    return cat.origen === "importado"
      ? '<span class="pill pill-importado">' + I27.ico("archivo") + I27.html("catImported") + '</span>'
      : '<span class="pill pill-ejemplo">' + I27.ico("info") + I27.html("catExample") + '</span>';
  }

  function fechaGenerada(iso) {
    return I27.htmlDato(I27.fechaLarga(iso));
  }

  /** Fotos temáticas por convocatoria (solo para el catálogo de ejemplo). */
  const FOTOS_CONV = {
    c014: { src: "img/conv-pasto.webp", alt: "Colinas cubiertas de pasto verde.", w: 800, h: 533 },
    c015: { src: "img/conv-fertilizante.webp", alt: "Plantas de papa en hileras sobre tierra de cultivo.", w: 800, h: 600 },
    c016: { src: "img/conv-abono.webp", alt: "Flores rosadas y hojas verdes de una planta.", w: 800, h: 600 }
  };

  /** Créditos de las fotos locales (autor, licencia y fuente). */
  const CREDITOS_FOTOS = [
    { titulo: "Potato Flower on the field", autor: "Ezhuttukari", uso: "Portada", lic: "CC BY-SA 3.0", licUrl: "https://creativecommons.org/licenses/by-sa/3.0/", fuente: "https://commons.wikimedia.org/wiki/File:Potato_Flower_on_the_field.jpg" },
    { titulo: "Green Hills", autor: "Matt Bango", uso: "Convocatoria 014", lic: "CC0 1.0", licUrl: "https://creativecommons.org/publicdomain/zero/1.0/", fuente: "https://stocksnap.io/photo/green-hills-ZHEWN9GFT7" },
    { titulo: "Potato plantations in Phobjikha", autor: "Phuentsho", uso: "Convocatoria 015", lic: "CC BY-SA 3.0", licUrl: "https://creativecommons.org/licenses/by-sa/3.0/", fuente: "https://commons.wikimedia.org/wiki/File:Potato_plantations_in_Phobjikha.jpg" },
    { titulo: "Melochia corchorifolia by kadavoor", autor: "Jeevan Jose", uso: "Convocatoria 016", lic: "CC BY-SA 4.0", licUrl: "https://creativecommons.org/licenses/by-sa/4.0/", fuente: "https://commons.wikimedia.org/wiki/File:Melochia_corchorifolia_by_kadavoor.jpg" },
    { titulo: "Peru Chenopodium quinoa", autor: "Crops for the Future", uso: "Mi avance", lic: "CC BY-SA 3.0", licUrl: "https://creativecommons.org/licenses/by-sa/3.0/", fuente: "https://commons.wikimedia.org/wiki/File:Peru_Chenopodium_quinoa.jpg" },
    { titulo: "Camino a Puno golpeando quinoa", autor: "Michael Hermann", uso: "Vista de la agencia", lic: "CC BY-SA 3.0", licUrl: "https://creativecommons.org/licenses/by-sa/3.0/", fuente: "https://commons.wikimedia.org/wiki/File:Camino_a_Puno_Golpeando_quinoa.JPG" }
  ];

  function creditosFotosHTML() {
    const items = CREDITOS_FOTOS.map(function (f) {
      return '<li class="cred-foto">' +
        '<a class="cred-chip" href="' + f.fuente + '" rel="noopener"><span>' + I27.escapar(f.titulo) + ' · ' + I27.escapar(f.autor) +
          '<span class="cred-uso"> — ' + I27.escapar(f.uso) + '</span></span></a>' +
        '<a class="cred-chip cred-lic" href="' + f.licUrl + '" rel="noopener license">' + I27.escapar(f.lic) + '</a>' +
        '</li>';
    }).join("");
    return '<div class="cred-fotos">' +
      '<p class="cred-fotos-t">' + I27.html("credPhotos") + '</p>' +
      '<ul class="cred-fotos-lista">' + items + '</ul>' +
      '<p class="cred-fotos-nota">' + I27.html("credPhotosNota") + '</p>' +
      '</div>';
  }

  /* ======================================================================
     INICIO
     ====================================================================== */
  function vistaInicio() {
    const cat = I27.App.catalogo();
    const generado = cat.generado && I27.fechaISOValida(cat.generado) ? ' · ' + fechaGenerada(cat.generado) : "";
    const nombreCat = cat.origen === "importado" && cat.nombre ? ' <span class="catalogo-nombre">· ' + I27.escapar(cat.nombre) + '</span>' : "";

    return '<section class="pantalla pantalla-inicio" aria-labelledby="tInicio">' +
      '<div class="hero">' +
        '<div class="hero-intro">' +
          '<p class="hero-sello">' + I27.ico("escudo") + I27.html("offBadge") + '</p>' +
          '<p class="hero-kicker">' + I27.ico("destello") + I27.html("heroKicker") + '</p>' +
          '<h1 id="tInicio">' + I27.html("s0titleA") + ' <span class="resalte">' + I27.html("s0titleB") + '</span></h1>' +
          '<p class="hero-lead">' + I27.html("s0lead") + '</p>' +
          '<div class="hero-acciones">' +
            '<button type="button" class="btn btn-amarillo btn-grande" id="btnScan" data-action="escanear">' + I27.ico("escaneo") + '<span>' + I27.html("s0scan") + '</span></button>' +
            '<button type="button" class="btn btn-claro btn-grande" id="btnFile" data-action="archivo">' + I27.ico("archivo") + '<span>' + I27.html("s0file") + '</span></button>' +
          '</div>' +
          '<p class="hero-demo">' + I27.ico("info") + '<span>' + I27.html("s0demo") + '</span></p>' +
          '<div id="scanBox" class="scan-box" hidden>' +
            '<div class="scan-visual" aria-hidden="true"><span class="scan-codigo"></span><span class="scan-laser"></span></div>' +
            '<p class="scan-msg" id="scanMsg" role="status"></p>' +
          '</div>' +
          '<div id="importMsg" aria-live="assertive"></div>' +
        '</div>' +
        '<div class="hero-arte" aria-hidden="true">' +
          '<span class="hero-sol"></span>' +
          '<span class="hero-sol-anillo"></span>' +
          '<figure class="hero-foto"><img src="img/hero-campo.webp" alt="" width="1400" height="932" decoding="async" fetchpriority="high"></figure>' +
          '<span class="hero-sticker">' + I27.ico("escudo") + '<span>Sin conexión</span></span>' +
          '<div class="hero-mini">' +
            '<div class="hero-mini-top"><span class="hero-mini-num">014</span><span class="hero-mini-tit">Semilla de pasto</span></div>' +
            '<div class="hero-mini-row ok">' + I27.ico("check") + '<span>Copia de DNI</span><b>OK</b></div>' +
            '<div class="hero-mini-row falta">' + I27.ico("alerta") + '<span>Copia de RUC</span><b>FALTA</b></div>' +
            '<div class="hero-mini-row ok">' + I27.ico("check") + '<span>Comprobante</span><b>OK</b></div>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="franja-andina" aria-hidden="true"></div>' +

      '<section class="bloque" aria-labelledby="tComo">' +
        '<div class="seccion-cab">' +
          '<p class="kicker">' + I27.html("s0howKicker") + '</p>' +
          '<h2 id="tComo">' + I27.html("s0how") + '</h2>' +
          '<p class="seccion-sub">' + I27.html("s0howSub") + '</p>' +
        '</div>' +
        '<ol class="pasos">' +
          '<li class="paso"><span class="paso-n" aria-hidden="true">1</span><div class="paso-cuerpo"><h3>' + I27.html("s0how1t") + '</h3><p>' + I27.html("s0how1") + '</p></div><span class="paso-ico paso-ico--1" aria-hidden="true">' + I27.ico("escaneo") + '</span></li>' +
          '<li class="paso"><span class="paso-n" aria-hidden="true">2</span><div class="paso-cuerpo"><h3>' + I27.html("s0how2t") + '</h3><p>' + I27.html("s0how2") + '</p></div><span class="paso-ico paso-ico--2" aria-hidden="true">' + I27.ico("archivo") + '</span></li>' +
          '<li class="paso"><span class="paso-n" aria-hidden="true">3</span><div class="paso-cuerpo"><h3>' + I27.html("s0how3t") + '</h3><p>' + I27.html("s0how3") + '</p></div><span class="paso-ico paso-ico--3" aria-hidden="true">' + I27.ico("toque") + '</span></li>' +
        '</ol>' +
      '</section>' +

      '<div class="catalogo-tira">' +
        '<span class="catalogo-ico" aria-hidden="true">' + I27.ico("archivo") + '</span>' +
        '<div class="catalogo-txt">' +
          '<p class="catalogo-kicker">' + I27.html("catTitle") + '</p>' +
          '<p class="catalogo-titulo">' + pillCatalogo(cat) + nombreCat + '</p>' +
          '<p class="catalogo-meta">' + I27.html("catVersion", { v: cat.version }) + ' · ' + I27.html("catConvs", { n: cat.convocatorias.length }) + generado + '</p>' +
        '</div>' +
        '<a class="btn btn-sm" href="#/convocatorias">' + I27.html("s0view") + I27.ico("flecha") + '</a>' +
      '</div>' +
      '<p class="nota-pie nota-centro">' + I27.ico("info") + '<span>' + I27.html("s0foot") + '</span></p>' +

      '<footer class="creditos">' +
        '<p class="cred-titulo">' + I27.html("credTitle") + '</p>' +
        '<p>' + I27.html("credSchool") + '</p>' +
        '<p>' + I27.html("credTeam") + '</p>' +
        '<p>' + I27.html("credTeacher") + '</p>' +
        '<p>' + I27.html("credSim") + '</p>' +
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
      const num = I27.escapar(c.numero);
      const portada = foto
        ? '<div class="conv-portada"><img src="' + foto.src + '" alt="' + I27.escapar(foto.alt) + '" width="' + foto.w + '" height="' + foto.h + '" loading="lazy" decoding="async"><span class="conv-num-badge">N.º ' + num + '</span></div>'
        : '<div class="conv-portada conv-portada--generica" aria-hidden="true"><span class="conv-num-gigante">' + num + '</span></div>';

      return '<article class="conv" data-conv="' + I27.escapar(c.id) + '">' +
        portada +
        '<div class="conv-cuerpo">' +
          '<p class="conv-entidad">' + I27.htmlDato(c.entidad) + '</p>' +
          '<h2>' + I27.htmlDato(c.titulo) + '</h2>' +
          '<div class="conv-estado">' + I27.chipConv(c, hechos, total) + '</div>' +
          '<div class="conv-plazo">' +
            '<span class="plazo-dia" aria-hidden="true"><b>' + pf.dia + '</b><small>' + pf.mesCorto + '</small></span>' +
            '<div class="plazo-datos">' +
              '<span class="plazo-lbl">' + I27.html("s2dl") + '</span>' +
              '<b class="plazo-completa">' + I27.htmlDato(I27.fechaLarga(c.cierre)) + '</b>' +
              '<span class="plazo-dias">' + I27.htmlDato(I27.textoDias(c.cierre)) + '</span>' +
            '</div>' +
          '</div>' +
          '<p class="conv-lugar">' + I27.ico("ubicacion") + '<span><b>' + I27.html("s1where") + ':</b> ' + I27.htmlDato(c.lugar) + '</span></p>' +
          '<div class="conv-acciones">' +
            '<a class="btn btn-amarillo btn-sm" href="#/requisitos/' + id + '">' + I27.ico("check-cuadro") + '<span>' + I27.html("btnMark") + '</span></a>' +
            '<a class="btn btn-sm" href="#/escuchar/' + id + '/notice">' + I27.ico("altavoz") + '<span>' + I27.html("btnListen") + '</span></a>' +
          '</div>' +
        '</div>' +
        '</article>';
    }).join("");

    const aviso = st.senal ? "" : '<p class="mensaje warn" role="status">' + I27.ico("nube") + '<span>' + I27.html("signalNote") + '</span></p>';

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
      '<p class="fila-volver"><a class="btn btn-sm" href="#/inicio">' + I27.ico("subir") + I27.html("s0more") + '</a></p>' +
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
      '<p class="fila-volver"><a class="btn btn-sm" href="#/convocatorias">' + I27.ico("atras") + I27.html("backCalls") + '</a></p>' +
      '<div class="detalle-cabecera">' +
        '<div class="detalle-info">' +
          '<div class="detalle-top">' +
            '<span class="conv-num-badge conv-num-badge--estatica">' + I27.html("convLabel") + ' N.º ' + I27.escapar(conv.numero) + '</span>' +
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
            '<span class="detalle-plazo-dias">' + I27.htmlDato(I27.textoDias(conv.cierre)) + '</span>' +
          '</div>' +
        '</div>' +
      '</div>' +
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
            '<a class="btn btn-turquesa btn-bloque" href="#/escuchar/' + id + '/list">' + I27.ico("altavoz") + '<span>' + I27.html("btnListenList") + '</span></a>' +
            '<a class="btn btn-amarillo btn-bloque" href="#/cartilla/' + id + '">' + I27.ico("imprimir") + '<span>' + I27.html("btnCartilla") + '</span></a>' +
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
      '<p class="fila-volver"><a class="btn btn-sm" href="#/requisitos/' + id + '">' + I27.ico("atras") + I27.html("backReq") + '</a></p>' +
      '<div class="pagina-cab">' +
        '<div><p class="kicker">' + I27.html("s3kicker") + '</p>' +
        '<h1 id="tEsc">' + I27.html("s3t") + '</h1></div>' +
      '</div>' +
      '<p class="entradilla">' + I27.html("convLabel") + ' ' + I27.escapar(conv.numero) + ' · ' + I27.htmlDato(conv.titulo) + '</p>' +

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
            '<button type="button" class="btn btn-amarillo btn-play" id="btnPlay" data-action="reproducir" aria-pressed="false">' +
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
            '<a class="btn btn-sm" href="#/requisitos/' + id + '">' + I27.ico("check-cuadro") + '<span>' + I27.html("btnMark") + '</span></a>' +
            '<a class="btn btn-amarillo btn-sm" href="#/cartilla/' + id + '">' + I27.ico("imprimir") + '<span>' + I27.html("btnCartilla") + '</span></a>' +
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
    const cat = I27.App.catalogo();
    const id = idUrl(conv.id);
    const avisoIdioma = idioma() === "es" ? "" :
      '<p class="mensaje warn">' + I27.ico("info") + '<span>' + I27.html("s4langNote") + '</span></p>';
    return '<section class="pantalla" aria-labelledby="tCart">' +
      '<p class="fila-volver"><a class="btn btn-sm" href="#/requisitos/' + id + '">' + I27.ico("atras") + I27.html("backReq") + '</a></p>' +
      '<div class="pagina-cab"><div><p class="kicker">' + I27.html("s4kicker") + '</p>' +
      '<h1 id="tCart">' + I27.html("s4t") + '</h1></div></div>' +
      '<p class="entradilla">' + I27.html("s4lead") + '</p>' + avisoIdioma +
      '<div class="cartilla-grid">' +
        '<div class="cartilla-preview">' +
          '<h2 class="subtitulo" id="tPrev">' + I27.html("s4preview") + '</h2>' +
          '<div class="hoja-previa" role="region" aria-labelledby="tPrev">' + hojaHTML(conv, cat) + '</div>' +
        '</div>' +
        '<aside class="cartilla-lado">' +
          '<div class="cartilla-caja">' +
            '<button type="button" class="btn btn-amarillo btn-bloque btn-grande" data-action="imprimir">' + I27.ico("imprimir") + '<span>' + I27.html("s4print") + '</span></button>' +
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
    const st = I27.App.estado();
    const cat = I27.App.catalogo();
    let totalOk = 0, totalReq = 0, listas = 0;

    const grupos = cat.convocatorias.map(function (c) {
      const m = I27.App.marcasDe(c);
      const total = c.requisitos.length;
      const hechos = c.requisitos.filter(function (r) { return !!m[r.id]; }).length;
      const faltan = c.requisitos.filter(function (r) { return !m[r.id]; });
      totalOk += hechos; totalReq += total;
      const completo = faltan.length === 0;
      if (completo) listas += 1;
      const id = idUrl(c.id);
      const pct = total ? Math.round((hechos / total) * 100) : 0;
      const marcados = c.requisitos.filter(function (r) { return !!m[r.id]; });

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
          '<a class="btn btn-sm" href="#/requisitos/' + id + '">' + I27.html(marcados.length ? "s5btnComplete" : "s5btnStart") + I27.ico("flecha") + '</a>' +
          '</div>';
      }

      return '<article class="grupo-avance" data-conv="' + I27.escapar(c.id) + '">' +
        '<div class="grupo-cab">' +
          '<div class="grupo-tit">' +
            '<span class="conv-num-badge conv-num-badge--estatica">N.º ' + I27.escapar(c.numero) + '</span>' +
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
        '<a class="btn btn-amarillo" href="#/convocatorias">' + I27.ico("lista") + '<span>' + I27.html("btnMark") + '</span></a></div>'
      : '';

    const sync = st.senal
      ? '<div class="sync ok">' + I27.ico("senal") +
          '<div class="sync-cuerpo"><b>' + I27.html("s5with") + '</b><span>' + I27.html("s5withSub") + '</span></div></div>'
      : '<div class="sync falta">' + I27.ico("sin-senal") +
          '<div class="sync-cuerpo"><b>' + I27.html("s5without") + '</b><span>' + I27.html("s5withoutSub") + '</span></div></div>';

    const resetCat = cat.origen === "importado"
      ? '<button type="button" class="btn btn-bloque" data-action="reset-catalogo">' + I27.ico("actualizar") + '<span>' + I27.html("demoResetCat") + '</span></button>'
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
      sync +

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
        '<aside class="demo-caja" aria-labelledby="tDemo">' +
          '<span class="demo-tag">' + I27.html("demoTag") + '</span>' +
          '<h2 id="tDemo">' + I27.html("demo") + '</h2>' +
          '<p class="demo-hint">' + I27.html("demoHint") + '</p>' +
          '<div class="demo-acciones">' +
            '<button type="button" class="btn btn-bloque" data-action="senal">' + I27.ico(st.senal ? "sin-senal" : "senal") + '<span>' + I27.html(st.senal ? "demoToWithout" : "demoToWith") + '</span></button>' +
            '<button type="button" class="btn btn-bloque" data-action="reset-marcas">' + I27.ico("reiniciar") + '<span>' + I27.html("demoReset") + '</span></button>' +
            resetCat +
          '</div>' +
        '</aside>' +
      '</div>' +
      '</section>';
  }

  /* ======================================================================
     VISTA DE LA AGENCIA
     ====================================================================== */
  function iconoLog(clave) {
    const mapa = {
      logPublicada: "check-cuadro", logImport: "archivo", logScan: "escaneo",
      logAvance: "toque", logSync: "senal", logReset: "reiniciar", logResetCat: "actualizar"
    };
    return mapa[clave] || "info";
  }

  function vistaAgencia() {
    const cat = I27.App.catalogo();
    const convs = cat.convocatorias;
    const ult = convs[convs.length - 1];
    const log = I27.App.bitacora();
    const generado = cat.generado && I27.fechaISOValida(cat.generado) ? fechaGenerada(cat.generado) : "—";

    const registros = log.length ? log.map(function (e) {
      const detalles = (e.detalles || []).map(function (d) { return '<li>' + I27.escapar(d) + '</li>'; }).join("");
      const clave = T_ES[e.clave] !== undefined ? e.clave : "logPublicada";
      return '<li class="registro">' +
        '<span class="registro-ico" aria-hidden="true">' + I27.ico(iconoLog(clave)) + '</span>' +
        '<div class="registro-cuerpo">' +
          '<div class="registro-top"><b>' + I27.html(clave) + '</b><time datetime="' + I27.escapar(e.ts) + '">' +
            I27.escapar(I27.fechaHoraCorta(e.ts)) + '</time></div>' +
          (detalles ? '<ul class="registro-det">' + detalles + '</ul>' : '') +
        '</div>' +
        '</li>';
    }).join("") : '<li class="cargando">' + I27.html("s6emptyLog") + '</li>';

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
            '<span class="conv-num-badge conv-num-badge--estatica">' + I27.html("convLabel") + ' N.º ' + I27.escapar(ult.numero) + '</span>' +
            '<h2>' + I27.htmlDato(ult.titulo) + '</h2>' +
            '<p class="ficha-entidad">' + I27.ico("agencia") + '<span>' + I27.htmlDato(ult.entidad) + '</span></p>' +
          '</div>' +
          '<dl class="ficha-datos">' +
            '<div><dt>' + I27.html("s6ver") + '</dt><dd class="ficha-version">v' + I27.escapar(cat.version) + '</dd></div>' +
            '<div><dt>' + I27.html("s6origen") + '</dt><dd>' + pillCatalogo(cat) + '</dd></div>' +
            '<div><dt>' + I27.html("s6convs") + '</dt><dd>' + I27.escapar(convs.length) + '</dd></div>' +
            '<div><dt>' + I27.html("s6generado") + '</dt><dd>' + generado + '</dd></div>' +
          '</dl>' +
          '<figure class="foto-banda">' +
            '<img src="img/agencia-quinua.webp" alt="Agricultores golpeando quinua en un campo soleado." width="1280" height="960" loading="lazy" decoding="async">' +
            '<figcaption>' + I27.html("fotoAgencia") + '</figcaption>' +
          '</figure>' +
        '</article>' +

        '<section class="agencia-log" aria-labelledby="tLog">' +
          '<h2 class="subtitulo" id="tLog">' + I27.html("s6log") + '</h2>' +
          '<ol class="lista-registros" role="list">' + registros + '</ol>' +
          '<p class="nota-pie">' + I27.ico("info") + '<span>' + I27.html("s6demoNote") + '</span></p>' +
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
    agencia: vistaAgencia
  };
})();
