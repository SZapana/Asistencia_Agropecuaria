/* I27 · Arranque, estado local, rutas y eventos del asistente
   ---------------------------------------------------------------------------
   - Funciona sin servidor: se puede abrir index.html con doble clic (file://).
   - Los datos del catálogo, las marcas, el idioma, la señal simulada y la
     bitácora quedan en localStorage de este dispositivo.
   - Rutas con hash (#/inicio, #/convocatorias, #/requisitos/c014, ...).
   - La señal y el envío a la agencia son SIMULADOS en esta demostración:
     no hay servidor de datos. La interfaz lo dice en «Mi avance» y en la bitácora.
   --------------------------------------------------------------------------- */
(function () {
  "use strict";
  const I27 = window.I27;
  const $ = function (sel, raiz) { return (raiz || document).querySelector(sel); };
  const $$ = function (sel, raiz) { return Array.prototype.slice.call((raiz || document).querySelectorAll(sel)); };

  const LS = { lang: "ihc.i27.lang", senal: "ihc.i27.senal", cat: "ihc.i27.catalogo", bit: "ihc.i27.bitacora" };
  const RUTAS = ["inicio", "convocatorias", "requisitos", "escuchar", "cartilla", "avance", "agencia"];
  const MAX_ARCHIVO = 512 * 1024;
  const SEMILLAS = {
    c014: { req1: true, req2: false, req3: true },
    c015: { req1: true, req2: false, req3: true, req4: false }
  };

  const estado = { lang: "es", senal: true, catalogo: null, conv: null, ruta: { nombre: "inicio", params: [] }, bitacora: [] };
  I27.estado = estado;

  let scanT1 = null, scanT2 = null, toastTimer = null;
  let ultimoEstadoRepro = null, ultimoModoRepro = null;

  /* ---------- almacenamiento local ---------- */
  function leer(k, def) { try { const v = localStorage.getItem(k); return v === null ? def : v; } catch (e) { return def; } }
  function guardar(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* sin espacio: se sigue en memoria */ } }
  function borrar(k) { try { localStorage.removeItem(k); } catch (e) {} }
  function keyMarcas(id) { return "ihc.i27.marcas." + id; }

  /* ---------- catálogo ---------- */
  function normalizarBase() {
    const base = JSON.parse(JSON.stringify(I27.CATALOGO_BASE));
    base.origen = "ejemplo";
    return base;
  }

  function cargarCatalogo() {
    const raw = leer(LS.cat, "");
    if (raw) {
      try {
        const res = I27.validarCatalogo(JSON.parse(raw));
        if (res.ok) { res.catalogo.origen = "importado"; return res.catalogo; }
      } catch (e) { /* catálogo guardado dañado: se usa el de ejemplo */ }
    }
    return normalizarBase();
  }

  function conv(id) {
    const cs = estado.catalogo ? estado.catalogo.convocatorias : [];
    for (let i = 0; i < cs.length; i++) if (cs[i].id === id) return cs[i];
    return null;
  }

  /* ---------- marcas de requisitos ---------- */
  function marcasDe(c) {
    const m = {};
    const raw = leer(keyMarcas(c.id), "");
    if (raw) {
      raw.split(";").forEach(function (par) {
        const i = par.indexOf("=");
        if (i > 0) {
          const k = par.slice(0, i), v = par.slice(i + 1);
          if (v === "1" || v === "0") m[k] = v === "1";
        }
      });
    }
    const semilla = SEMILLAS[c.id];
    c.requisitos.forEach(function (r) {
      if (typeof m[r.id] !== "boolean") m[r.id] = !!(semilla && semilla[r.id]);
    });
    return m;
  }

  function guardarMarcas(c, m) {
    guardar(keyMarcas(c.id), Object.keys(m).map(function (k) { return k + "=" + (m[k] ? "1" : "0"); }).join(";"));
  }

  function hechosDe(c) {
    const m = marcasDe(c);
    let n = 0;
    c.requisitos.forEach(function (r) { if (m[r.id]) n += 1; });
    return n;
  }

  function totalMarcas() {
    let n = 0;
    estado.catalogo.convocatorias.forEach(function (c) { n += hechosDe(c); });
    return n;
  }

  I27.App = {
    catalogo: function () { return estado.catalogo; },
    estado: function () { return estado; },
    conv: conv,
    marcasDe: marcasDe,
    hechosDe: hechosDe,
    bitacora: function () { return estado.bitacora || []; }
  };

  /* ---------- bitácora (registro local de la vista de agencia) ---------- */
  function inicializarBitacora() {
    let arr = null;
    const raw = leer(LS.bit, "");
    if (raw) {
      try { const p = JSON.parse(raw); if (Array.isArray(p)) arr = p; } catch (e) { /* se regenera */ }
    }
    if (!arr || !arr.length) {
      arr = [];
      const cs = estado.catalogo.convocatorias;
      const ult = cs[cs.length - 1];
      arr.unshift({
        ts: new Date().toISOString(),
        clave: "logPublicada",
        detalles: ["Convocatoria " + ult.numero + " — " + ult.titulo, ult.entidad]
      });
      guardar(LS.bit, JSON.stringify(arr));
    }
    estado.bitacora = arr;
  }

  function registrarBitacora(clave, detalles) {
    estado.bitacora.unshift({ ts: new Date().toISOString(), clave: clave, detalles: detalles || [] });
    estado.bitacora = estado.bitacora.slice(0, 12);
    guardar(LS.bit, JSON.stringify(estado.bitacora));
  }

  /* ---------- aviso flotante ---------- */
  function mostrarAviso(key, vars) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    const r = I27.api(key, vars);
    toast.textContent = r.txt + (r.pend ? " ¹" : "");
    toast.classList.add("visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove("visible"); }, 2800);
  }

  /* ---------- textos fijos (cabecera, pestañas y banner) ---------- */
  function pintarEstaticos() {
    document.documentElement.setAttribute("data-idioma", estado.lang);
    /* <html lang="es"> se mantiene a propósito: lo visible sigue en castellano
       (pendiente de traducción) y así el lector de pantalla lo pronuncia bien. */
    $$("[data-t]").forEach(function (el) { el.innerHTML = I27.html(el.getAttribute("data-t")); });
    $$("[data-t-noloc]").forEach(function (el) { el.textContent = I27.txt(el.getAttribute("data-t-noloc")); });
    $$("[data-t-aria]").forEach(function (el) { el.setAttribute("aria-label", I27.txt(el.getAttribute("data-t-aria"))); });
    $$(".lang button").forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-lang") === estado.lang ? "true" : "false");
    });
    const banner = document.getElementById("pendBanner");
    const ptxt = document.getElementById("pendTexto");
    if (banner && ptxt) {
      if (estado.lang !== "es") { ptxt.textContent = I27.txt("pendBanner"); banner.hidden = false; }
      else { banner.hidden = true; }
    }
  }

  /* ---------- rutas ---------- */
  function parseHash() {
    const h = location.hash || "";
    if (!h || h === "#" || h === "#/") return { nombre: "inicio", params: [] };
    if (h.indexOf("#/") !== 0) return null;
    const limpio = h.slice(2).split("?")[0];
    const partes = limpio.split("/").filter(Boolean).map(function (p) {
      try { return decodeURIComponent(p); } catch (e) { return p; }
    });
    return { nombre: partes[0] || "inicio", params: partes.slice(1) };
  }

  function manejarRuta(moverFoco) {
    let r = parseHash();
    if (!r || RUTAS.indexOf(r.nombre) < 0) {
      history.replaceState(null, "", "#/inicio");
      r = { nombre: "inicio", params: [] };
    }
    estado.ruta = r;
    render(moverFoco ? "#contenido" : null);
  }

  /* ---------- pintar la vista actual ---------- */
  function render(enfocar) {
    cancelarEscaneo();
    I27.Reproductor.detener();

    const r = estado.ruta;
    const main = document.getElementById("contenido");
    if (!main) return;
    const cat = estado.catalogo;
    let html = "", tab = "";

    if (r.nombre === "inicio") {
      html = I27.vistas.inicio();
    } else if (r.nombre === "convocatorias") {
      html = I27.vistas.convocatorias(); tab = "convocatorias";
    } else if (r.nombre === "requisitos" || r.nombre === "escuchar" || r.nombre === "cartilla") {
      let c = null;
      if (r.params[0]) {
        c = conv(r.params[0]);
        if (!c) { location.replace("#/convocatorias"); return; }
      } else {
        c = (estado.conv && conv(estado.conv)) || cat.convocatorias[0];
      }
      estado.conv = c.id;
      tab = "requisitos";
      if (r.nombre === "requisitos") html = I27.vistas.requisitos(c.id);
      else if (r.nombre === "cartilla") html = I27.vistas.cartilla(c.id);
      else {
        const modo = r.params[1] === "list" ? "list" : "notice";
        html = I27.vistas.escuchar(c.id, modo);
      }
    } else if (r.nombre === "avance") {
      html = I27.vistas.avance(); tab = "avance";
    } else if (r.nombre === "agencia") {
      html = I27.vistas.agencia(); tab = "agencia";
    }

    main.innerHTML = html;
    window.scrollTo(0, 0);
    main.scrollTop = 0;

    $$(".tabbar a").forEach(function (a) {
      if (a.getAttribute("data-tab") === tab) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    const navActiva = tab || (r.nombre === "inicio" ? "inicio" : "");
    $$(".nav-top a").forEach(function (a) {
      if (a.getAttribute("data-nav") === navActiva) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });

    const printRoot = document.getElementById("printRoot");
    if (printRoot) {
      if (r.nombre === "cartilla" && estado.conv && conv(estado.conv)) {
        printRoot.innerHTML = I27.hojaHTML(conv(estado.conv), cat);
      } else {
        printRoot.innerHTML = "";
      }
    }

    if (r.nombre === "escuchar") {
      const c = conv(estado.conv);
      if (c) iniciarReproductor(c, r.params[1] === "list" ? "list" : "notice");
    }

    if (enfocar) {
      const el = enfocar === "#contenido" ? main : document.querySelector(enfocar);
      const destino = el && typeof el.focus === "function" ? el : main;
      try { destino.focus({ preventScroll: destino === main }); } catch (e) { destino.focus(); }
    }
  }

  /* ---------- escaneo simulado (S0) ---------- */
  function cancelarEscaneo() {
    if (scanT1) { clearTimeout(scanT1); scanT1 = null; }
    if (scanT2) { clearTimeout(scanT2); scanT2 = null; }
  }

  function escanear() {
    if (scanT1) return;
    const box = document.getElementById("scanBox"), msg = document.getElementById("scanMsg");
    const bs = document.getElementById("btnScan"), bf = document.getElementById("btnFile");
    if (!box || !msg) return;
    box.hidden = false;
    box.setAttribute("aria-busy", "true");
    msg.className = "mensaje warn";
    msg.innerHTML = I27.ico("reloj") + " " + I27.html("s0scanning");
    if (bs) bs.disabled = true;
    if (bf) bf.disabled = true;
    scanT1 = setTimeout(function () {
      scanT1 = null;
      box.setAttribute("aria-busy", "false");
      msg.className = "mensaje ok";
      msg.innerHTML = I27.ico("check") + " " + I27.html("s0loaded");
      scanT2 = setTimeout(function () {
        scanT2 = null;
        const c = estado.catalogo.convocatorias[0];
        registrarBitacora("logScan", ["Convocatoria " + c.numero + " — " + c.titulo]);
        if (estado.ruta.nombre === "inicio") location.hash = "#/convocatorias";
      }, 700);
    }, 1600);
  }

  /* ---------- importar catálogo desde archivo .json ---------- */
  function mensajeImport(texto, esError) {
    const host = document.getElementById("importMsg");
    if (!host) return;
    host.innerHTML = '<p class="mensaje ' + (esError ? "error" : "ok") + '" role="' + (esError ? "alert" : "status") + '">' +
      I27.ico(esError ? "alerta" : "check") + " " + I27.htmlDato(texto) + "</p>";
  }

  function importarCatalogo(nuevo) {
    estado.catalogo = nuevo;
    guardar(LS.cat, JSON.stringify(nuevo));
    estado.conv = null;
    registrarBitacora("logImport", ["Versión " + nuevo.version + " · " + nuevo.convocatorias.length + " convocatorias"]);
    const actual = parseHash();
    if (actual && actual.nombre === "convocatorias" && location.hash === "#/convocatorias") {
      manejarRuta(true);
    } else {
      location.hash = "#/convocatorias";
    }
    mostrarAviso("catImportOk", { n: nuevo.convocatorias.length });
  }

  function leerArchivoComoTexto(file) {
    return new Promise(function (resolve, reject) {
      const reader = new FileReader();
      reader.onload = function () { resolve(String(reader.result)); };
      reader.onerror = function () { reject(new Error("No se pudo leer el archivo")); };
      reader.readAsText(file, "utf-8");
    });
  }

  function alSeleccionarArchivo(ev) {
    const input = ev.target;
    const file = input.files && input.files[0];
    if (!file) return;
    if (file.size === 0) { mensajeImport("El archivo está vacío.", true); input.value = ""; return; }
    if (file.size > MAX_ARCHIVO) {
      mensajeImport("El archivo ocupa más de 512 KB. Use el archivo de ejemplo o uno más liviano.", true);
      input.value = "";
      return;
    }
    leerArchivoComoTexto(file).then(function (texto) {
      let obj;
      try { obj = JSON.parse(texto); } catch (e) { mensajeImport(I27.txt("importErr"), true); return; }
      const res = I27.validarCatalogo(obj);
      if (!res.ok) { mensajeImport(res.error || I27.txt("importErr"), true); return; }
      importarCatalogo(res.catalogo);
    }).catch(function () {
      mensajeImport(I27.txt("importErr"), true);
    }).then(function () {
      input.value = "";
    });
  }

  /* ---------- requisitos: marcar / desmarcar sin perder el foco ---------- */
  function alternarRequisito(btn) {
    const convId = btn.getAttribute("data-conv");
    const reqId = btn.getAttribute("data-req");
    const c = conv(convId);
    if (!c) return;
    const m = marcasDe(c);
    const nuevo = !m[reqId];
    m[reqId] = nuevo;
    guardarMarcas(c, m);

    const hechos = hechosDe(c);
    const total = c.requisitos.length;
    const falta = total - hechos;

    btn.classList.toggle("ok", nuevo);
    btn.setAttribute("aria-pressed", nuevo ? "true" : "false");
    const est = btn.querySelector(".req-estado");
    if (est) {
      est.innerHTML = '<span aria-hidden="true">' + I27.ico(nuevo ? "check" : "alerta") + '</span>' +
        I27.html(nuevo ? "stateOk" : "stateFalta");
    }

    const res = document.getElementById("resumenReq");
    if (res) {
      const ok = falta <= 0;
      res.classList.toggle("ok", ok);
      const icoHost = document.getElementById("resumenIco");
      if (icoHost) icoHost.innerHTML = I27.ico(ok ? "check-cuadro" : "alerta");
      const tx = document.getElementById("resumenTexto");
      if (tx) tx.innerHTML = I27.html(ok ? "resumenOk" : (falta === 1 ? "resumenFaltaUno" : "resumenFaltaVarios"), { n: Math.max(0, falta) });
      const sb = document.getElementById("resumenSub");
      if (sb) sb.innerHTML = I27.html(ok ? "resumenSubOk" : "resumenSubFalta");
    }

    const chipHost = document.getElementById("chipConv");
    if (chipHost) chipHost.innerHTML = I27.chipConv(c, hechos, total);

    if (estado.senal) {
      registrarBitacora("logAvance", ["Convocatoria " + c.numero + " — " + c.titulo, hechos + " de " + total + " requisitos marcados"]);
    }
  }

  /* ---------- controles de demostración (Mi avance) ---------- */
  function alternarSenal() {
    estado.senal = !estado.senal;
    guardar(LS.senal, estado.senal ? "1" : "0");
    if (estado.senal) {
      registrarBitacora("logSync", ["Se sincronizaron " + totalMarcas() + " marcas guardadas en este celular (demostración)."]);
      mostrarAviso("demoConOk");
    } else {
      mostrarAviso("signalNote");
    }
    render('[data-action="senal"]');
  }

  function borrarMarcas() {
    estado.catalogo.convocatorias.forEach(function (c) { borrar(keyMarcas(c.id)); });
    registrarBitacora("logReset", []);
    mostrarAviso("demoResetOk");
    render('[data-action="reset-marcas"]');
  }

  function restablecerCatalogo() {
    borrar(LS.cat);
    estado.catalogo = normalizarBase();
    estado.conv = null;
    registrarBitacora("logResetCat", []);
    mostrarAviso("demoCatOk");
    if (estado.ruta.nombre === "avance") render("main");
    else if (parseHash() && parseHash().nombre === "convocatorias") manejarRuta(true);
    else location.hash = "#/convocatorias";
  }

  /* ---------- reproductor (voz del dispositivo o lectura guiada) ---------- */
  function iniciarReproductor(c, modo) {
    const segs = (modo === "list" ? c.lista : c.aviso).slice();
    ultimoEstadoRepro = null;
    ultimoModoRepro = null;
    I27.Reproductor.cargar(segs);
    actualizarReproductor();
  }

  function actualizarReproductor() {
    if (estado.ruta.nombre !== "escuchar") return;
    const R = I27.Reproductor;
    const bar = document.getElementById("pBar");
    if (!bar) return;
    const prog = document.getElementById("pProgreso");
    const tiempo = document.getElementById("pTime");
    const pct = Math.max(0, Math.min(100, R.porcentaje()));
    bar.style.width = pct + "%";
    if (prog) {
      prog.setAttribute("aria-valuenow", String(Math.round(pct)));
      prog.setAttribute("aria-valuetext", R.tiempoTexto());
    }
    if (tiempo) tiempo.textContent = R.tiempoTexto();

    const pSub = document.getElementById("pSub");
    if (pSub) pSub.innerHTML = I27.html("s3playerSub", { s: Math.max(1, Math.floor((R.total || 0) / 1000)) });

    const btn = document.getElementById("btnPlay");
    if (btn) {
      const claveBtn = R.sonando ? "on" : "off";
      if (btn.getAttribute("data-estado") !== claveBtn) {
        btn.setAttribute("data-estado", claveBtn);
        btn.setAttribute("aria-pressed", R.sonando ? "true" : "false");
        btn.innerHTML = I27.ico(R.sonando ? "pausa" : "play") + '<span id="btnPlayTxt">' +
          I27.html(R.sonando ? "pause" : "play") + "</span>";
      }
    }

    const bocina = document.getElementById("bocina");
    if (bocina) bocina.setAttribute("data-sonando", R.sonando ? "1" : "0");

    const modo = document.getElementById("pModo");
    if (modo) {
      const desc = R.descripcion();
      const claveModo = estado.lang + "|" + desc;
      if (claveModo !== ultimoModoRepro) {
        ultimoModoRepro = claveModo;
        modo.innerHTML = I27.htmlDato(desc);
      }
    }

    $$("#pSegmentos li").forEach(function (li, i) {
      li.classList.toggle("activo", !R.terminado && i === R.idx);
      li.classList.toggle("leido", R.terminado || i < R.idx);
    });

    const st = document.getElementById("pEstado");
    const clave = R.terminado ? "end" : (R.sonando ? "play" : "pause");
    if (st && clave !== ultimoEstadoRepro) {
      ultimoEstadoRepro = clave;
      st.innerHTML = I27.html(clave === "end" ? "s3EstadoEnd" : (clave === "play" ? "s3EstadoPlay" : "s3EstadoPause"));
    }
  }

  function imprimirCartilla() {
    if (estado.ruta.nombre === "cartilla") {
      const id = estado.ruta.params[0] || estado.conv;
      const c = id ? conv(id) : null;
      const pr = document.getElementById("printRoot");
      if (c && pr) pr.innerHTML = I27.hojaHTML(c, estado.catalogo);
    }
    window.print();
  }

  /* ---------- acciones (delegación de clics) ---------- */
  function ejecutarAccion(el) {
    const accion = el.getAttribute("data-action");
    if (accion === "escanear") escanear();
    else if (accion === "archivo") {
      const inp = document.getElementById("fileImport");
      if (inp) { inp.value = ""; inp.click(); }
    }
    else if (accion === "toggle-req") alternarRequisito(el);
    else if (accion === "reproducir") I27.Reproductor.alternar();
    else if (accion === "reiniciar") I27.Reproductor.reiniciar();
    else if (accion === "imprimir") imprimirCartilla();
    else if (accion === "senal") alternarSenal();
    else if (accion === "reset-marcas") borrarMarcas();
    else if (accion === "reset-catalogo") restablecerCatalogo();
  }

  function enlazarEventos() {
    window.addEventListener("hashchange", function () { manejarRuta(true); });

    document.addEventListener("click", function (ev) {
      const t = ev.target;
      const el = t && t.closest ? t.closest("[data-action]") : null;
      if (!el || el.disabled) return;
      ejecutarAccion(el);
    });

    const saltar = document.querySelector(".saltar");
    if (saltar) {
      saltar.addEventListener("click", function (ev) {
        ev.preventDefault();
        const main = document.getElementById("contenido");
        if (main) main.focus();
      });
    }

    $$(".lang button").forEach(function (b) {
      b.addEventListener("click", function () {
        const lg = b.getAttribute("data-lang");
        if (lg === estado.lang) return;
        estado.lang = lg;
        guardar(LS.lang, estado.lang);
        pintarEstaticos();
        render(null);
      });
    });

    const fileInput = document.getElementById("fileImport");
    if (fileInput) fileInput.addEventListener("change", alSeleccionarArchivo);

    window.addEventListener("pagehide", function () { I27.Reproductor.detener(); });
  }

  /* ---------- inicio ---------- */
  function iniciar() {
    const lg = leer(LS.lang, "es");
    estado.lang = ["es", "qu", "ay"].indexOf(lg) >= 0 ? lg : "es";
    estado.senal = leer(LS.senal, "1") !== "0";
    estado.catalogo = cargarCatalogo();
    estado.conv = null;
    inicializarBitacora();

    I27.Reproductor.alCambiar = function () { actualizarReproductor(); };
    I27.Reproductor.alTerminar = function () {};

    pintarEstaticos();
    enlazarEventos();

    if (!location.hash || location.hash === "#" || location.hash === "#/" || location.hash.indexOf("#/") !== 0) {
      history.replaceState(null, "", "#/inicio");
    }
    manejarRuta(false);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar);
  else iniciar();
})();
