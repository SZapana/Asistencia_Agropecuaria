/* I27 · Textos de la interfaz y vistas HTML del asistente
   ---------------------------------------------------------------------------
   HONESTIDAD DE IDIOMAS
   No existe todavía traducción revisada al quechua ni al aimara. Por eso:
   - T.es contiene todo el texto de la interfaz en castellano.
   - T.qu y T.ay dejan en null todo lo que está pendiente; las únicas claves
     que no se traducen son los nombres de los idiomas (NO_TRADUCIR).
   - Cuando faltan traducciones, la interfaz muestra el castellano en cursiva
     con el marcador «¹» y el aviso superior. No se inventan palabras.
   - Los textos que vienen del catálogo (títulos, requisitos, avisos) son
     datos: en quechua/aimara también se marcan como pendientes con ¹.
   - La cartilla imprimible sale en castellano porque es el documento que
     la oficina ya usa; el aviso lo indica cuando el idioma no es castellano.
   --------------------------------------------------------------------------- */
(function () {
  "use strict";
  const I27 = (window.I27 = window.I27 || {});

  const NO_TRADUCIR = ["langEs", "langQu", "langAy"];

  const T_ES = {
    /* cabecera y navegación */
    brand: "Asistente de requisitos",
    brandSub: "I27 · Productor agropecuario",
    homeAria: "Ir al inicio",
    langGroup: "Idioma de la interfaz",
    langEs: "Castellano",
    langQu: "Quechua",
    langAy: "Aimara",
    pendBanner: "Los textos de este idioma aún no están revisados por un hablante nativo; se muestra el castellano marcado con ¹.",
    pendLegend: "¹ término pendiente de revisión con un hablante nativo.",
    navAria: "Navegación principal",
    navHome: "Inicio",
    navCalls: "Convoca\u00ADtorias",
    navReq: "Requisitos",
    navMine: "Mi avance",
    navAgency: "Agencia",
    back: "Atrás",
    convLabel: "Convocatoria",
    s2dl: "Fecha límite",
    s1where: "Dónde acudir",

    /* Inicio */
    offBadge: "Funciona sin conexión",
    s0k: "Cargar la convocatoria",
    s0lead: "La agencia le entrega la convocatoria por un código o por un archivo. Léala con la cámara, sin escribir nada.",
    s0demo: "Demostración: «Escanear el código» simula la lectura y carga el catálogo de ejemplo.",
    s0how: "Cómo llega",
    s0how1t: "Código en la convocatoria",
    s0how1: "Se lee con la cámara del celular.",
    s0how2t: "Archivo enviado al celular",
    s0how2: "Se abre con «Cargar desde un archivo».",
    s0how3t: "Sin escribir nada",
    s0how3: "No hace falta teclear letras ni números.",
    s0scan: "Escanear el código",
    s0file: "Cargar desde un archivo",
    s0scanning: "Leyendo el código…",
    s0loaded: "Convocatoria cargada",
    s0foot: "Todo funciona sin conexión. Lo cargado queda guardado en este celular.",
    catTitle: "Catálogo cargado",
    catVersion: "versión {v}",
    catConvs: "{n} convocatorias",
    catExample: "Catálogo de ejemplo",
    catImported: "Catálogo importado",
    catImportOk: "Catálogo importado: {n} convocatorias.",
    importErr: "El archivo no contiene un catálogo válido.",
    s0more: "Cargar otra convocatoria",

    /* Créditos al pie de Inicio */
    credTitle: "Demostración académica",
    credSchool: "Interacción Humano-Computador · Universidad Nacional del Altiplano, Puno.",
    credTeam: "Equipo: Ramos Castillo Jefry Edinson · Chambilla Chipana Hernan · Zapana Ccari Samuel Antony.",
    credTeacher: "Docente: Ruelas Acero Donia Alizandra.",
    credSim: "La señal, el envío a la agencia y el escaneo de código son simulados.",
    credFont: "Tipografía Manrope (SIL Open Font License) e iconos SVG propios.",
    credPhotos: "Fotos ilustrativas con licencia libre:",
    credPhotosNota: "No corresponden a las convocatorias ficticias; se recortaron y ajustaron para la web.",
    fotoAvance: "Campo de quinua en Perú. Foto: Crops for the Future (CC BY-SA 3.0).",
    fotoAgencia: "Agricultores golpeando quinua camino a Puno. Foto: Michael Hermann (CC BY-SA 3.0).",

    /* Convocatorias */
    s1: "Convocatorias vigentes",
    s1hint: "La etiqueta indica si ya tiene todo.",
    s1footer: "Mostrando lo último guardado en este celular.",
    signalNote: "Sin señal. Se muestra lo último guardado en el celular.",
    chipComplete: "requisitos completos",
    chipMissingOne: "falta 1 requisito",
    chipMissingMany: "faltan {n} requisitos",
    btnMark: "Marcar requisitos",
    btnListen: "Escuchar aviso",

    /* Requisitos */
    s2list: "Requisitos",
    s2tip: "Marque lo que ya tiene. Se guarda en este celular.",
    stateOk: "ok",
    stateFalta: "falta",
    resumenOk: "Requisitos completos",
    resumenFaltaUno: "Le falta 1 requisito",
    resumenFaltaVarios: "Le faltan {n} requisitos",
    resumenSubOk: "Ya tiene todo para presentarse en la agencia.",
    resumenSubFalta: "Marque cada requisito cuando ya lo tenga.",
    btnListenList: "Escuchar la lista",
    btnCartilla: "Ver la cartilla",
    s2note: "Su marca es solo una ayuda para usted; la agencia revisa los documentos originales.",

    /* Escuchar */
    s3t: "Escuchar",
    s3playerSub: "Duración estimada: {s} s",
    pNotice: "Aviso de la convocatoria",
    pList: "Lista de requisitos",
    play: "Escuchar",
    pause: "Pausar",
    restart: "Volver a empezar",
    s3trans: "Lo que se lee",
    s3progreso: "Avance de la lectura",
    s3sim: "Demostración: se lee el texto en castellano con la voz del dispositivo. Aún no hay grabación revisada en quechua ni aimara.",
    s3note: "La grabación final se hará con voz humana en dos tandas, una en quechua y otra en aimara, revisadas por un hablante nativo.",
    s3EstadoPlay: "Reproduciendo la lectura.",
    s3EstadoPause: "Lectura en pausa.",
    s3EstadoEnd: "Lectura terminada.",

    /* Cartilla */
    s4t: "Cartilla para imprimir",
    s4lead: "Esta hoja sale del mismo listado. Se puede marcar a lápiz y llevar a la oficina.",
    s4assoc: "Asociación de productores de Conduriri",
    s4sheetTitle: "Requisitos de la convocatoria",
    s4markAtHome: "Marque a mano lo que ya tiene.",
    s4print: "Imprimir o guardar la hoja",
    s4printHint: "Solo se imprime la hoja, sin los botones del celular.",
    s4contact: "Sede AGRO RURAL — Dirección Zonal Puno. Atiende el técnico de campo.",
    s4dl: "Fecha límite",
    s4preview: "Vista previa de la hoja",
    s4langNote: "La hoja imprimible está en castellano; su versión en quechua y aimara está pendiente de revisión.",

    /* Mi avance */
    s5t: "Mi avance",
    s5saved: "Su avance está guardado en este celular.",
    s5noTrip: "Ya no tiene que viajar a la ciudad solo para preguntar qué le falta.",
    s5list: "Lo que ya marcó",
    s5empty: "Todavía no marcó ningún requisito.",
    s5with: "Con señal: su avance quedó listo para la agencia.",
    s5withSub: "En esta demostración el envío es simulado; su marca sigue guardada en el celular.",
    s5without: "Sin señal. En esta demostración no hay envío real; su marca sigue guardada en el celular.",
    s5withoutSub: "Se muestra lo último guardado en el celular.",
    demo: "Controles de demostración",
    demoHint: "solo para la demostración en clase",
    demoToWithout: "Simular sin señal",
    demoToWith: "Simular con señal",
    demoReset: "Borrar las marcas",
    demoResetCat: "Restablecer catálogo de ejemplo",
    demoResetOk: "Marcas borradas. Quedan los valores iniciales de ejemplo.",
    demoCatOk: "Catálogo de ejemplo restablecido.",
    demoConOk: "Con señal (demostración).",

    /* Vista de la agencia */
    s6t: "Vista de la agencia",
    s6lead: "Panel del técnico de campo. Solo lectura.",
    s6pub: "Convocatoria publicada",
    s6entity: "Entidad",
    s6ver: "Versión publicada",
    s6origen: "Origen del catálogo",
    s6log: "Bitácora",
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

  function resumenHTML(falta) {
    const ok = falta <= 0;
    const clave = ok ? "resumenOk" : (falta === 1 ? "resumenFaltaUno" : "resumenFaltaVarios");
    return '<div class="tarjeta resumen-req' + (ok ? " ok" : "") + '" id="resumenReq" role="status" aria-live="polite" aria-atomic="true">' +
      '<span class="resumen-ico" id="resumenIco">' + I27.ico(ok ? "check-cuadro" : "alerta") + '</span>' +
      '<div class="resumen-txt"><b id="resumenTexto">' + I27.html(clave, { n: Math.max(0, falta) }) + '</b>' +
      '<span class="sub" id="resumenSub">' + I27.html(ok ? "resumenSubOk" : "resumenSubFalta") + '</span></div>' +
      '</div>';
  }
  I27.resumenHTML = resumenHTML;

  /** Hoja imprimible: es el documento para la oficina, siempre en castellano. */
  function hojaHTML(conv, cat) {
    const items = conv.requisitos.map(function (r, i) {
      return '<li><span class="hoja-n" aria-hidden="true">' + (i + 1) + '.</span><span class="hoja-caja" aria-hidden="true"></span><span>' + I27.escapar(r.nombre) + '</span></li>';
    }).join("");
    const nota = cat && cat.nota ? '<p class="hoja-ejemplo">' + I27.escapar(cat.nota) + '</p>' : "";
    return '<article class="hoja">' +
      '<div class="hoja-cab">' +
        '<p class="hoja-entidad">' + I27.escapar(T_ES.s4assoc) + '</p>' +
        '<h3>' + I27.escapar(conv.titulo) + '</h3>' +
        '<p class="hoja-meta">' + I27.escapar(T_ES.s4sheetTitle) + ' · ' + I27.escapar(T_ES.convLabel) + ' ' + I27.escapar(conv.numero) + '</p>' +
        '<p class="hoja-plazo"><b>' + I27.escapar(T_ES.s4dl) + ':</b> ' + I27.escapar(I27.fechaLarga(conv.cierre)) + '</p>' +
        '<p class="hoja-plazo"><b>' + I27.escapar(T_ES.s1where) + ':</b> ' + I27.escapar(conv.lugar) + '</p>' +
      '</div>' +
      '<p class="hoja-nota">' + I27.escapar(T_ES.s4markAtHome) + '</p>' +
      '<ul class="hoja-lista">' + items + '</ul>' +
      '<div class="hoja-pie">' +
        '<p>' + I27.escapar(T_ES.s4contact) + '</p>' + nota +
      '</div>' +
      '</article>';
  }
  I27.hojaHTML = hojaHTML;

  function idUrl(id) {
    return encodeURIComponent(String(id));
  }

  /** Número de convocatoria con etiqueta pequeña y cifra editorial. */
  function numHTML(numero) {
    return '<span class="conv-num"><span class="conv-num-lbl">' + I27.html("convLabel") +
      '</span> <b class="conv-num-val">' + I27.escapar(numero) + '</b></span>';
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

  function vistaInicio() {
    const cat = I27.App.catalogo();
    const pill = cat.origen === "importado"
      ? '<span class="pill pill-importado">' + I27.ico("archivo") + I27.html("catImported") + '</span>'
      : '<span class="pill pill-ejemplo">' + I27.ico("info") + I27.html("catExample") + '</span>';
    const generado = cat.generado && I27.fechaISOValida(cat.generado) ? ' · ' + fechaGenerada(cat.generado) : "";
    return '<section class="pantalla pantalla-inicio" aria-labelledby="tInicio">' +
      '<div class="inicio-hero">' +
        '<div class="inicio-intro">' +
          '<img class="inicio-foto" src="img/hero-campo.webp" alt="" width="1400" height="932" decoding="async" fetchpriority="high">' +
          '<p class="sello">' + I27.ico("escudo") + I27.html("offBadge") + '</p>' +
          '<h1 id="tInicio">' + I27.html("s0k") + '</h1>' +
          '<p class="entradilla">' + I27.html("s0lead") + '</p>' +
          '<div class="acciones-pila inicio-acciones">' +
            '<button type="button" class="btn bloque" id="btnScan" data-action="escanear">' + I27.ico("camara") + I27.html("s0scan") + '</button>' +
            '<button type="button" class="btn sec bloque" id="btnFile" data-action="archivo">' + I27.ico("archivo") + I27.html("s0file") + '</button>' +
          '</div>' +
          '<p class="demo-nota">' + I27.html("s0demo") + '</p>' +
          '<div id="scanBox" class="scan-box" hidden><p class="mensaje warn" id="scanMsg" role="status"></p></div>' +
          '<div id="importMsg" aria-live="assertive"></div>' +
        '</div>' +
        '<aside class="inicio-lado">' +
          '<h2 class="subtitulo">' + I27.html("s0how") + '</h2>' +
          '<ol class="pasos">' +
            '<li><span class="paso-n" aria-hidden="true">1</span><div><b>' + I27.html("s0how1t") + '</b><span class="paso-desc">' + I27.html("s0how1") + '</span></div></li>' +
            '<li><span class="paso-n" aria-hidden="true">2</span><div><b>' + I27.html("s0how2t") + '</b><span class="paso-desc">' + I27.html("s0how2") + '</span></div></li>' +
            '<li><span class="paso-n" aria-hidden="true">3</span><div><b>' + I27.html("s0how3t") + '</b><span class="paso-desc">' + I27.html("s0how3") + '</span></div></li>' +
          '</ol>' +
          '<p class="nota-pie">' + I27.ico("info") + '<span>' + I27.html("s0foot") + '</span></p>' +
        '</aside>' +
      '</div>' +
      '<div class="nota-catalogo">' +
        '<div class="fila">' + pill +
          (cat.origen === "importado" && cat.nombre ? '<b>' + I27.escapar(cat.nombre) + '</b>' : '') +
        '</div>' +
        '<p>' + I27.html("catVersion", { v: cat.version }) + ' · ' + I27.html("catConvs", { n: cat.convocatorias.length }) + generado + '</p>' +
      '</div>' +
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

  function vistaConvocatorias() {
    const st = I27.App.estado();
    const cat = I27.App.catalogo();
    const cards = cat.convocatorias.map(function (c) {
      const hechos = I27.App.hechosDe(c);
      const total = c.requisitos.length;
      const id = idUrl(c.id);
      const foto = FOTOS_CONV[c.id];
      return '<article class="tarjeta conv" data-conv="' + I27.escapar(c.id) + '">' +
        (foto ? '<figure class="conv-foto"><img src="' + foto.src + '" alt="' + I27.escapar(foto.alt) + '" width="' + foto.w + '" height="' + foto.h + '" loading="lazy" decoding="async"></figure>' : '') +
        '<div class="conv-cuerpo">' +
        '<div class="conv-top">' +
          numHTML(c.numero) +
          I27.chipConv(c, hechos, total) +
        '</div>' +
        '<h2>' + I27.htmlDato(c.titulo) + '</h2>' +
        '<p class="conv-entidad">' + I27.htmlDato(c.entidad) + '</p>' +
        '<p class="conv-lugar">' + I27.ico("ubicacion") + '<span><b>' + I27.html("s1where") + ':</b> ' + I27.htmlDato(c.lugar) + '</span></p>' +
        '<div class="conv-plazo">' + I27.ico("reloj") +
          '<div class="conv-plazo-txt"><span class="conv-plazo-lbl">' + I27.html("s2dl") + '</span>' +
            '<b>' + I27.htmlDato(I27.fechaLarga(c.cierre)) + '</b></div>' +
          '<span class="conv-dias">' + I27.htmlDato(I27.textoDias(c.cierre)) + '</span>' +
        '</div>' +
        '<div class="conv-acciones">' +
          '<a class="btn sm" href="#/requisitos/' + id + '">' + I27.ico("check-cuadro") + '<span>' + I27.html("btnMark") + '</span></a>' +
          '<a class="btn sec sm" href="#/escuchar/' + id + '/notice">' + I27.ico("altavoz") + '<span>' + I27.html("btnListen") + '</span></a>' +
        '</div>' +
        '</div>' +
        '</article>';
    }).join("");

    const aviso = st.senal ? "" : '<p class="mensaje warn" role="status">' + I27.ico("nube") + I27.html("signalNote") + '</p>';
    const pill = cat.origen === "importado"
      ? '<span class="pill pill-importado">' + I27.ico("archivo") + I27.html("catImported") + '</span>'
      : '<span class="pill pill-ejemplo">' + I27.ico("info") + I27.html("catExample") + '</span>';

    return '<section class="pantalla" aria-labelledby="tConvs">' +
      '<div class="cab-pantalla">' +
        '<div class="cab-titulo"><h1 id="tConvs">' + I27.html("s1") + '</h1></div>' +
        pill +
      '</div>' +
      '<p class="entradilla">' + I27.html("s1hint") + '</p>' +
      aviso +
      '<div class="pila pila-conv">' + cards + '</div>' +
      '<p class="nota-pie">' + I27.ico("info") + '<span>' + I27.html("s1footer") + '</span></p>' +
      '<p class="fila-volver fila-inicio"><a class="btn ghost sm" href="#/inicio">' + I27.ico("subir") + I27.html("s0more") + '</a></p>' +
      '</section>';
  }

  function vistaRequisitos(convId) {
    const conv = I27.App.conv(convId);
    const m = I27.App.marcasDe(conv);
    const total = conv.requisitos.length;
    const hechos = conv.requisitos.filter(function (r) { return !!m[r.id]; }).length;
    const falta = total - hechos;
    const id = idUrl(conv.id);

    const reqs = conv.requisitos.map(function (r) {
      const ok = !!m[r.id];
      return '<button type="button" class="req' + (ok ? " ok" : "") + '" data-action="toggle-req" data-conv="' +
        I27.escapar(conv.id) + '" data-req="' + I27.escapar(r.id) + '" aria-pressed="' + (ok ? "true" : "false") + '">' +
        '<span class="req-caja" aria-hidden="true">' + I27.ico("check") + '</span>' +
        '<span class="req-nombre">' + I27.htmlDato(r.nombre) + '</span>' +
        '<span class="req-estado"><span aria-hidden="true">' + I27.ico(ok ? "check" : "alerta") + '</span>' +
          I27.html(ok ? "stateOk" : "stateFalta") + '</span>' +
        '</button>';
    }).join("");

    return '<section class="pantalla" aria-labelledby="tReq">' +
      '<p class="fila-volver"><a class="btn ghost sm" href="#/convocatorias">' + I27.ico("atras") + I27.html("back") + '</a></p>' +
      '<div class="req-grid">' +
        '<aside class="req-lado">' +
          '<div class="req-cab">' +
            '<div class="conv-meta">' +
              numHTML(conv.numero) +
              '<span id="chipConv">' + I27.chipConv(conv, hechos, total) + '</span>' +
            '</div>' +
            '<h1 id="tReq">' + I27.htmlDato(conv.titulo) + '</h1>' +
            '<p class="conv-entidad">' + I27.htmlDato(conv.entidad) + '</p>' +
            '<p class="conv-lugar">' + I27.ico("ubicacion") + '<span><b>' + I27.html("s1where") + ':</b> ' + I27.htmlDato(conv.lugar) + '</span></p>' +
          '</div>' +
          '<div class="plazo-barra">' + I27.ico("reloj") +
            '<div class="plazo-txt"><span class="mini-lbl">' + I27.html("s2dl") + '</span>' +
              '<b class="plazo-fecha">' + I27.htmlDato(I27.fechaLarga(conv.cierre)) + '</b></div>' +
            '<span class="cierre-dias">' + I27.htmlDato(I27.textoDias(conv.cierre)) + '</span>' +
          '</div>' +
          resumenHTML(falta) +
          '<div class="acciones-pila">' +
            '<a class="btn sec bloque" href="#/escuchar/' + id + '/list">' + I27.ico("altavoz") + I27.html("btnListenList") + '</a>' +
            '<a class="btn bloque" href="#/cartilla/' + id + '">' + I27.ico("imprimir") + I27.html("btnCartilla") + '</a>' +
          '</div>' +
          '<p class="nota-pie">' + I27.ico("info") + '<span>' + I27.html("s2note") + '</span></p>' +
        '</aside>' +
        '<div class="req-principal">' +
          '<div class="lista-cab">' +
            '<h2 class="subtitulo" id="tLista">' + I27.html("s2list") + '</h2>' +
            '<p class="indicacion">' + I27.ico("toque") + '<span>' + I27.html("s2tip") + '</span></p>' +
          '</div>' +
          '<div class="lista-req" role="group" aria-labelledby="tLista">' + reqs + '</div>' +
        '</div>' +
      '</div>' +
      '</section>';
  }

  function vistaEscuchar(convId, modo) {
    const conv = I27.App.conv(convId);
    const esLista = modo === "list";
    const segmentos = esLista ? conv.lista : conv.aviso;
    const id = idUrl(conv.id);
    const items = segmentos.map(function (s, i) {
      return '<li data-seg="' + i + '"><span class="seg-n" aria-hidden="true">' + (i + 1) + '</span><span>' +
        I27.escapar(s) + '</span></li>';
    }).join("");

    return '<section class="pantalla" aria-labelledby="tEsc">' +
      '<p class="fila-volver"><a class="btn ghost sm" href="#/requisitos/' + id + '">' + I27.ico("atras") + I27.html("back") + '</a></p>' +
      '<h1 id="tEsc">' + I27.html("s3t") + '</h1>' +
      '<p class="entradilla">' + I27.htmlDato(conv.titulo) + ' · ' + I27.html("convLabel") + ' ' + I27.escapar(conv.numero) + '</p>' +
      '<div class="escuchar-grid">' +
        '<div class="tarjeta reproductor">' +
          '<div class="rep-cab">' +
            '<span class="bocina" id="bocina" data-sonando="0" aria-hidden="true">' + I27.ico("altavoz") + '</span>' +
            '<div class="rep-titulos">' +
              '<h2 class="rep-titulo" id="pTitle">' + I27.html(esLista ? "pList" : "pNotice") + '</h2>' +
              '<p class="rep-sub" id="pSub"></p>' +
            '</div>' +
          '</div>' +
          '<div class="progreso" id="pProgreso" role="progressbar" aria-label="' + I27.escapar(I27.txt("s3progreso")) +
            '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" aria-valuetext="0:00 / 0:00"><i id="pBar"></i></div>' +
          '<p class="tiempo" id="pTime">0:00 / 0:00</p>' +
          '<div class="rep-botones">' +
            '<button type="button" class="btn btn-play" id="btnPlay" data-action="reproducir" aria-pressed="false">' +
              I27.ico("play") + '<span id="btnPlayTxt">' + I27.html("play") + '</span></button>' +
            '<button type="button" class="btn sec btn-icono" id="btnRestart" data-action="reiniciar" aria-label="' +
              I27.escapar(I27.txt("restart")) + '" title="' + I27.escapar(I27.txt("restart")) + '">' + I27.ico("reiniciar") + '</button>' +
          '</div>' +
          '<p class="nota-voz" id="pModo" role="status" aria-live="polite"></p>' +
          '<p class="sr-only" id="pEstado" role="status" aria-live="polite"></p>' +
        '</div>' +
        '<div class="escuchar-lado">' +
          '<h2 class="subtitulo" id="tTrans">' + I27.html("s3trans") + '</h2>' +
          '<ol class="segmentos" id="pSegmentos" aria-labelledby="tTrans">' + items + '</ol>' +
          '<div class="notas-final">' +
            '<p class="nota-pie">' + I27.ico("info") + '<span>' + I27.html("s3sim") + '</span></p>' +
            '<p class="nota-pie">' + I27.ico("info") + '<span>' + I27.html("s3note") + '</span></p>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '</section>';
  }

  function vistaCartilla(convId) {
    const conv = I27.App.conv(convId);
    const cat = I27.App.catalogo();
    const id = idUrl(conv.id);
    const avisoIdioma = idioma() === "es" ? "" :
      '<p class="mensaje warn">' + I27.ico("info") + I27.html("s4langNote") + '</p>';
    return '<section class="pantalla" aria-labelledby="tCart">' +
      '<p class="fila-volver"><a class="btn ghost sm" href="#/requisitos/' + id + '">' + I27.ico("atras") + I27.html("back") + '</a></p>' +
      '<h1 id="tCart">' + I27.html("s4t") + '</h1>' +
      '<p class="entradilla">' + I27.html("s4lead") + '</p>' + avisoIdioma +
      '<div class="cartilla-grid">' +
        '<div class="cartilla-preview">' +
          '<h2 class="subtitulo" id="tPrev">' + I27.html("s4preview") + '</h2>' +
          '<div class="hoja-previa" role="region" aria-labelledby="tPrev">' + hojaHTML(conv, cat) + '</div>' +
        '</div>' +
        '<aside class="cartilla-lado">' +
          '<div class="acciones-pila">' +
            '<button type="button" class="btn bloque" data-action="imprimir">' + I27.ico("imprimir") + I27.html("s4print") + '</button>' +
          '</div>' +
          '<p class="nota-pie">' + I27.ico("info") + '<span>' + I27.html("s4printHint") + '</span></p>' +
        '</aside>' +
      '</div>' +
      '</section>';
  }

  function vistaAvance() {
    const st = I27.App.estado();
    const cat = I27.App.catalogo();
    const grupos = [];
    cat.convocatorias.forEach(function (c) {
      const m = I27.App.marcasDe(c);
      const items = c.requisitos.filter(function (r) { return !!m[r.id]; });
      if (!items.length) return;
      grupos.push('<div class="grupo-avance">' +
        numHTML(c.numero) +
        '<h2>' + I27.htmlDato(c.titulo) + '</h2>' +
        '<ul class="lista-marcas">' + items.map(function (r) {
          return '<li>' + I27.ico("check") + '<span>' + I27.htmlDato(r.nombre) + '</span></li>';
        }).join("") + '</ul>' +
        '</div>');
    });

    const lista = grupos.length ? grupos.join("") :
      '<p class="tarjeta vacio">' + I27.html("s5empty") + '</p>';

    const sync = st.senal
      ? '<div class="tarjeta tarjeta-sync ok">' + I27.ico("senal") +
          '<div class="sync-cuerpo"><b>' + I27.html("s5with") + '</b><span class="sub">' + I27.html("s5withSub") + '</span></div></div>'
      : '<div class="tarjeta tarjeta-sync pend">' + I27.ico("sin-senal") +
          '<div class="sync-cuerpo"><b>' + I27.html("s5without") + '</b><span class="sub">' + I27.html("s5withoutSub") + '</span></div></div>';

    const resetCat = cat.origen === "importado"
      ? '<button type="button" class="btn ghost sm bloque" data-action="reset-catalogo">' + I27.ico("actualizar") + I27.html("demoResetCat") + '</button>'
      : '';

    return '<section class="pantalla" aria-labelledby="tAvance">' +
      '<div class="avance-cab">' +
        '<div class="avance-intro"><h1 id="tAvance">' + I27.html("s5t") + '</h1>' +
          '<p class="entradilla">' + I27.html("s5noTrip") + '</p></div>' +
        '<div class="aseguro">' + I27.ico("guardado") + '<div><b>' + I27.html("s5saved") + '</b></div></div>' +
      '</div>' +
      '<figure class="foto-banda foto-banda--avance">' +
        '<img src="img/avance-quinua.webp" alt="Productores reunidos en un campo de quinua con cerros al fondo." width="1280" height="960" loading="lazy" decoding="async">' +
        '<figcaption>' + I27.html("fotoAvance") + '</figcaption>' +
      '</figure>' +
      sync +
      '<div class="avance-grid">' +
        '<section class="avance-marcas" aria-labelledby="tMarcas">' +
          '<h2 class="subtitulo" id="tMarcas">' + I27.html("s5list") + '</h2>' +
          '<div class="grupos-marcas">' + lista + '</div>' +
        '</section>' +
        '<aside class="tarjeta demo-caja" aria-labelledby="tDemo">' +
          '<h2 id="tDemo">' + I27.html("demo") + '</h2>' +
          '<p class="demo-hint">' + I27.html("demoHint") + '</p>' +
          '<div class="acciones-pila demo-acciones">' +
            '<button type="button" class="btn sec sm bloque" data-action="senal">' +
              I27.ico(st.senal ? "sin-senal" : "senal") + I27.html(st.senal ? "demoToWithout" : "demoToWith") + '</button>' +
            '<button type="button" class="btn ghost sm bloque" data-action="reset-marcas">' + I27.ico("reiniciar") + I27.html("demoReset") + '</button>' +
            resetCat +
          '</div>' +
        '</aside>' +
      '</div>' +
      '</section>';
  }

  function vistaAgencia() {
    const cat = I27.App.catalogo();
    const convs = cat.convocatorias;
    const ult = convs[convs.length - 1];
    const log = I27.App.bitacora();
    const pill = cat.origen === "importado"
      ? '<span class="pill pill-importado">' + I27.ico("archivo") + I27.html("catImported") + '</span>'
      : '<span class="pill pill-ejemplo">' + I27.ico("info") + I27.html("catExample") + '</span>';

    const registros = log.length ? log.map(function (e) {
      const detalles = (e.detalles || []).map(function (d) { return '<li>' + I27.escapar(d) + '</li>'; }).join("");
      const clave = T_ES[e.clave] !== undefined ? e.clave : "logPublicada";
      return '<div class="registro">' +
        '<div class="registro-top"><b>' + I27.html(clave) + '</b><time datetime="' + I27.escapar(e.ts) + '">' +
          I27.escapar(I27.fechaHoraCorta(e.ts)) + '</time></div>' +
        (detalles ? '<ul>' + detalles + '</ul>' : '') +
        '</div>';
    }).join("") : '<p class="cargando">' + I27.html("s6emptyLog") + '</p>';

    return '<section class="pantalla" aria-labelledby="tAg">' +
      '<h1 id="tAg">' + I27.html("s6t") + '</h1>' +
      '<p class="entradilla">' + I27.html("s6lead") + '</p>' +
      '<figure class="foto-banda foto-banda--agencia">' +
        '<img src="img/agencia-quinua.webp" alt="Agricultores golpeando quinua en un campo soleado." width="1280" height="960" loading="lazy" decoding="async">' +
        '<figcaption>' + I27.html("fotoAgencia") + '</figcaption>' +
      '</figure>' +
      '<div class="agencia-grid">' +
        '<div class="agencia-ficha">' +
          '<div class="tarjeta ficha">' +
            '<div class="kv"><span>' + I27.html("s6pub") + '</span><b>' + I27.html("convLabel") + ' ' + I27.escapar(ult.numero) + ' — ' + I27.htmlDato(ult.titulo) + '</b></div>' +
            '<div class="kv"><span>' + I27.html("s6entity") + '</span><b>' + I27.htmlDato(ult.entidad) + '</b></div>' +
            '<div class="kv"><span>' + I27.html("s6ver") + '</span><b>' + I27.escapar(cat.version) + '</b></div>' +
            '<div class="kv"><span>' + I27.html("s6origen") + '</span><b>' + pill + '</b></div>' +
          '</div>' +
        '</div>' +
        '<div class="agencia-log">' +
          '<h2 class="subtitulo" id="tLog">' + I27.html("s6log") + '</h2>' +
          '<div class="tarjeta lista-registros" role="region" aria-labelledby="tLog">' + registros + '</div>' +
        '</div>' +
      '</div>' +
      '<p class="nota-pie">' + I27.ico("info") + '<span>' + I27.html("s6demoNote") + '</span></p>' +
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
