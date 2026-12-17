/* I27 · Arranque, estado local, rutas y funciones reales de Asistencia Agropecuaria
   ---------------------------------------------------------------------------
   - Funciona sin servidor: se puede abrir index.html con doble clic (file://).
   - Catálogo: copia oficial embebida (4 convocatorias verificadas al 17 dic
     2026), actualización en línea desde el repositorio del proyecto e
     importación desde archivo .json o código QR.
   - Escaneo QR real con la cámara (getUserMedia + jsQR) y respaldo con una
     imagen; la cámara solo está disponible en https o localhost.
   - Señal real: navigator.onLine + eventos online/offline.
   - Compartir el avance con la hoja del sistema (Web Share); si no está
     disponible, copia el resumen o descarga un .txt. Nada se envía a un servidor.
   - PWA: manifest, service worker (https o localhost) e instalación cuando el
     navegador lo permite.
   --------------------------------------------------------------------------- */
(function () {
  "use strict";
  const I27 = window.I27;
  const $ = function (sel, raiz) { return (raiz || document).querySelector(sel); };
  const $$ = function (sel, raiz) { return Array.prototype.slice.call((raiz || document).querySelectorAll(sel)); };

  const LS = { lang: "ihc.i27.lang", cat: "ihc.i27.catalogo", bit: "ihc.i27.bitacora" };
  const RUTAS = ["inicio", "convocatorias", "requisitos", "escuchar", "cartilla", "avance", "agencia"];
  const MAX_ARCHIVO = 512 * 1024;
  const CATALOGO_URL = "https://raw.githubusercontent.com/SZapana/Asistencia_Agropecuaria/main/web/datos/catalogo.json";

  const estado = {
    lang: "es",
    online: navigator.onLine !== false,
    catalogo: null,
    conv: null,
    ruta: { nombre: "inicio", params: [] },
    bitacora: [],
    actualizacion: { estado: "inicial", ts: null, version: null, n: 0, motivo: "" },
    instalacion: { disponible: false, instalada: false, sw: "iniciando" },
    escaneo: { activo: false }
  };
  I27.estado = estado;

  let streamCamara = null;
  let rafEscaneo = 0;
  let ultimoEscaneo = 0;
  let promptInstalar = null;
  let toastTimer = null;
  let ultimoEstadoRepro = null;
  let ultimoModoRepro = null;

  /* ---------- almacenamiento local ---------- */
  function leer(k, def) { try { const v = localStorage.getItem(k); return v === null ? def : v; } catch (e) { return def; } }
  function guardar(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* sin espacio: se sigue en memoria */ } }
  function keyMarcas(id) { return "ihc.i27.marcas." + id; }

  /* ---------- catálogo ---------- */
  function clonarBase() {
    const base = JSON.parse(JSON.stringify(I27.CATALOGO_BASE));
    base.origen = "oficial";
    return base;
  }

  function cargarCatalogo() {
    const raw = leer(LS.cat, "");
    if (raw) {
      try {
        const obj = JSON.parse(raw);
        const or = obj && (obj.origen === "red" || obj.origen === "archivo") ? obj.origen : "archivo";
        const res = I27.validarCatalogo(obj, or);
        if (res.ok) return res.catalogo;
      } catch (e) { /* catálogo guardado dañado: se usa la copia oficial embebida */ }
    }
    return clonarBase();
  }

  function guardarCatalogo(cat) { guardar(LS.cat, JSON.stringify(cat)); }

  function conv(id) {
    const cs = estado.catalogo ? estado.catalogo.convocatorias : [];
    for (let i = 0; i < cs.length; i++) if (cs[i].id === id) return cs[i];
    return null;
  }

  /* ---------- marcas de requisitos (sin valores iniciales ficticios) ---------- */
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
    c.requisitos.forEach(function (r) {
      if (typeof m[r.id] !== "boolean") m[r.id] = false;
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

  I27.App = {
    catalogo: function () { return estado.catalogo; },
    estado: function () { return estado; },
    conv: conv,
    marcasDe: marcasDe,
    hechosDe: hechosDe,
    bitacora: function () { return estado.bitacora || []; }
  };

  /* ---------- bitácora local (solo eventos reales, máximo 12) ---------- */
  function inicializarBitacora() {
    let arr = [];
    const raw = leer(LS.bit, "");
    if (raw) {
      try {
        const p = JSON.parse(raw);
        if (Array.isArray(p)) {
          arr = p.filter(function (e) { return e && typeof e === "object" && typeof e.clave === "string" && typeof e.ts === "string"; });
        }
      } catch (e) { arr = []; }
    }
    estado.bitacora = arr.slice(0, 12);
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
    toastTimer = setTimeout(function () { toast.classList.remove("visible"); }, 3000);
  }

  /* ---------- textos fijos (cabecera, pestañas y banner) ---------- */
  function pintarEstaticos() {
    document.documentElement.setAttribute("data-idioma", estado.lang);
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
    cerrarScanBox();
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
      else html = I27.vistas.escuchar(c.id, r.params[1] === "list" ? "list" : "notice");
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

    actualizarInstalacionUI();
    actualizarUpdateUI();
    actualizarSenalUI();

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

  /* ---------- PWA: service worker, instalación y señal ---------- */
  function esStandalone() {
    try {
      return (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) || window.navigator.standalone === true;
    } catch (e) { return false; }
  }

  function actualizarInstalacionUI() {
    if (!I27.vistas || typeof I27.vistas.instalarHTML !== "function") return;
    $$("[data-instalar-host]").forEach(function (el) { el.innerHTML = I27.vistas.instalarHTML(); });
  }

  function actualizarUpdateUI() {
    if (!I27.vistas || typeof I27.vistas.actualizacionHTML !== "function") return;
    $$("[data-actualizar-host]").forEach(function (el) { el.innerHTML = I27.vistas.actualizacionHTML(); });
  }

  function actualizarSenalUI() {
    if (!I27.vistas || typeof I27.vistas.senalHTML !== "function") return;
    $$("[data-senal-host]").forEach(function (el) { el.innerHTML = I27.vistas.senalHTML(); });
  }

  function registrarSW() {
    if (!("serviceWorker" in navigator)) { estado.instalacion.sw = "no-soportado"; return; }
    const seguro = location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1";
    if (!seguro) { estado.instalacion.sw = "no-seguro"; return; }
    navigator.serviceWorker.register("sw.js", { scope: "./" }).then(function () {
      estado.instalacion.sw = "activo";
      actualizarInstalacionUI();
    }).catch(function () {
      estado.instalacion.sw = "error";
      actualizarInstalacionUI();
    });
  }

  window.addEventListener("beforeinstallprompt", function (ev) {
    ev.preventDefault();
    promptInstalar = ev;
    estado.instalacion.disponible = true;
    actualizarInstalacionUI();
  });

  window.addEventListener("appinstalled", function () {
    promptInstalar = null;
    estado.instalacion.disponible = false;
    estado.instalacion.instalada = true;
    actualizarInstalacionUI();
    mostrarAviso("instOk");
  });

  function instalarApp() {
    if (!promptInstalar) { actualizarInstalacionUI(); return; }
    const ev = promptInstalar;
    promptInstalar = null;
    estado.instalacion.disponible = false;
    let resultado;
    try { resultado = ev.prompt(); } catch (e) { resultado = null; }
    Promise.resolve(resultado).then(function () {
      return ev.userChoice;
    }).then(function (eleccion) {
      if (eleccion && eleccion.outcome === "accepted") {
        estado.instalacion.instalada = true;
        mostrarAviso("instOk");
      } else {
        mostrarAviso("instCancel");
      }
    }).catch(function () {
      mostrarAviso("instErr");
    }).then(function () {
      estado.instalacion.instalada = estado.instalacion.instalada || esStandalone();
      actualizarInstalacionUI();
    });
  }

  /* ---------- actualización en línea del catálogo ---------- */
  function actualizarCatalogo(opts) {
    opts = opts || {};
    const url = opts.url || CATALOGO_URL;
    const esScan = opts.motivo === "scan";
    const silencioso = !!opts.silencioso;

    if (estado.actualizacion.estado === "cargando" && !esScan) return Promise.resolve();
    if (!estado.online) {
      estado.actualizacion = { estado: "offline", ts: new Date().toISOString(), version: null, n: 0, motivo: "" };
      actualizarUpdateUI();
      if (esScan) mostrarScan("warn", "updOffline");
      else if (!silencioso) mostrarAviso("updOffline");
      return Promise.resolve();
    }

    estado.actualizacion = { estado: "cargando", ts: estado.actualizacion.ts || null, version: null, n: 0, motivo: "" };
    actualizarUpdateUI();

    return fetch(url, { cache: "no-store" }).then(function (res) {
      if (!res.ok) throw new Error("respuesta " + res.status);
      return res.json();
    }).then(function (obj) {
      const res = I27.validarCatalogo(obj, "red");
      if (!res.ok) throw new Error(res.error);
      const nuevo = res.catalogo;
      nuevo.actualizado = new Date().toISOString();
      const antes = JSON.stringify([estado.catalogo.version, estado.catalogo.convocatorias]);
      const despues = JSON.stringify([nuevo.version, nuevo.convocatorias]);
      const cambio = antes !== despues;
      const ts = new Date().toISOString();
      const n = nuevo.convocatorias.length;

      if (cambio) {
        estado.catalogo = nuevo;
        guardarCatalogo(nuevo);
        estado.conv = null;
        estado.actualizacion = { estado: "ok", ts: ts, version: nuevo.version, n: n, motivo: "" };
        if (esScan) {
          registrarBitacora("logScan", ["Código QR leído", "Catálogo en línea · versión " + nuevo.version + " · " + n + " convocatorias"]);
          mostrarAviso("catScanUpd", { n: n });
          location.hash = "#/convocatorias";
          return;
        }
        registrarBitacora("logCatalogo", ["Versión " + nuevo.version + " · " + n + " convocatorias", "Origen: repositorio del proyecto en GitHub"]);
        if (!silencioso) mostrarAviso("updOk", { v: nuevo.version, n: n });
        const r = parseHash();
        if (r && ["requisitos", "escuchar", "cartilla"].indexOf(r.nombre) >= 0 && r.params[0] && !conv(r.params[0])) {
          location.replace("#/convocatorias");
        } else {
          manejarRuta(false);
        }
        return;
      }

      estado.actualizacion = { estado: "igual", ts: ts, version: estado.catalogo.version, n: n, motivo: "" };
      actualizarUpdateUI();
      if (esScan) {
        registrarBitacora("logScan", ["Código QR leído", "Catálogo en línea · versión " + nuevo.version + " (sin cambios)"]);
        mostrarAviso("catScanSame", { n: n });
        location.hash = "#/convocatorias";
      } else if (!silencioso) {
        mostrarAviso("updSame", { v: nuevo.version });
      }
    }).catch(function (err) {
      const m = err && err.message ? String(err.message) : "";
      let motivo = "sin respuesta del servidor";
      if (/^respuesta \d+/.test(m)) motivo = m;
      else if (/Failed to fetch|NetworkError|Load failed|fetch/i.test(m)) motivo = "sin conexión con el servidor";
      else if (m) motivo = m;
      estado.actualizacion = { estado: "error", ts: new Date().toISOString(), version: null, n: 0, motivo: motivo };
      actualizarUpdateUI();
      if (esScan) mostrarScanTexto("warn", I27.txt("updError", { motivo: motivo }));
      else if (!silencioso) mostrarAviso("updError", { motivo: motivo });
    });
  }

  /* ---------- escaneo real de códigos QR ---------- */
  function mostrarScan(tipo, key, vars) {
    const msg = document.getElementById("scanMsg");
    const box = document.getElementById("scanBox");
    if (box && key !== "scanApunta" && key !== "scanBuscando") box.hidden = false;
    if (!msg) return;
    msg.className = "scan-msg" + (tipo === "ok" ? " ok" : (tipo === "warn" ? " warn" : ""));
    const ico = tipo === "ok" ? "check" : (tipo === "warn" ? "alerta" : "camara");
    msg.innerHTML = I27.ico(ico) + "<span>" + I27.html(key, vars) + "</span>";
  }

  function mostrarScanTexto(tipo, texto) {
    const msg = document.getElementById("scanMsg");
    const box = document.getElementById("scanBox");
    if (box) box.hidden = false;
    if (!msg) return;
    msg.className = "scan-msg" + (tipo === "ok" ? " ok" : (tipo === "warn" ? " warn" : ""));
    const ico = tipo === "ok" ? "check" : (tipo === "warn" ? "alerta" : "info");
    msg.innerHTML = I27.ico(ico) + "<span>" + I27.htmlDato(texto) + "</span>";
  }

  function mostrarScanEnlace(url) {
    const msg = document.getElementById("scanMsg");
    const box = document.getElementById("scanBox");
    if (box) box.hidden = false;
    if (!msg) return;
    const segura = I27.urlSegura(url);
    msg.className = "scan-msg";
    msg.innerHTML = I27.ico("fuente") + "<span>" + I27.html("scanEnlace") + " " +
      '<a class="scan-enlace" href="' + I27.escapar(segura) + '" target="_blank" rel="noopener noreferrer">' +
      I27.escapar(I27.hostDe(segura)) + "</a></span>";
  }

  function habilitarBotonesScan(activo) {
    const bs = document.getElementById("btnScan");
    if (bs) bs.disabled = false;
    const bi = document.getElementById("btnScanImg");
    if (bi) bi.disabled = false;
  }

  function detenerCamara() {
    if (rafEscaneo) { cancelAnimationFrame(rafEscaneo); rafEscaneo = 0; }
    if (streamCamara) {
      try { streamCamara.getTracks().forEach(function (t) { t.stop(); }); } catch (e) {}
      streamCamara = null;
    }
    estado.escaneo.activo = false;
    const video = document.getElementById("qrVideo");
    if (video) {
      try { video.pause(); } catch (e) {}
      video.srcObject = null;
      video.hidden = true;
    }
    const box = document.getElementById("scanBox");
    if (box) box.setAttribute("aria-busy", "false");
    const stop = document.getElementById("btnScanStop");
    if (stop) stop.hidden = true;
    habilitarBotonesScan(false);
  }

  function cerrarScanBox() {
    detenerCamara();
    const box = document.getElementById("scanBox");
    if (box) box.hidden = true;
  }

  function leerQRDe(fuente, w, h, intentarInvertido) {
    if (typeof window.jsQR !== "function") return null;
    if (!w || !h) return null;
    const canvas = document.getElementById("qrCanvas");
    if (!canvas) return null;
    let ctx;
    try { ctx = canvas.getContext("2d", { willReadFrequently: true }); } catch (e) { ctx = canvas.getContext("2d"); }
    if (!ctx) return null;
    const max = 720;
    const escala = Math.min(1, max / Math.max(w, h));
    const cw = Math.max(1, Math.round(w * escala));
    const ch = Math.max(1, Math.round(h * escala));
    canvas.width = cw;
    canvas.height = ch;
    try { ctx.drawImage(fuente, 0, 0, cw, ch); } catch (e) { return null; }
    let img;
    try { img = ctx.getImageData(0, 0, cw, ch); } catch (e) { return null; }
    try {
      const r = window.jsQR(img.data, cw, ch, { inversionAttempts: intentarInvertido ? "attemptBoth" : "dontInvert" });
      return r && r.data ? String(r.data) : null;
    } catch (e) { return null; }
  }

  function tickCamara(ts) {
    if (!estado.escaneo.activo || !streamCamara) return;
    if (ts - ultimoEscaneo >= 200) {
      ultimoEscaneo = ts;
      const video = document.getElementById("qrVideo");
      if (video && video.readyState >= 2 && video.videoWidth > 0) {
        const codigo = leerQRDe(video, video.videoWidth, video.videoHeight, false);
        if (codigo) { alLeerCodigo(codigo); return; }
      }
    }
    rafEscaneo = requestAnimationFrame(tickCamara);
  }

  function escanear() {
    const box = document.getElementById("scanBox"), msg = document.getElementById("scanMsg");
    if (!box || !msg) return;
    if (estado.escaneo.activo) return;
    box.hidden = false;
    if (!navigator.mediaDevices || typeof navigator.mediaDevices.getUserMedia !== "function") {
      mostrarScan("warn", "scanSinCamara");
      return;
    }
    mostrarScan("warn", "scanBuscando");
    box.setAttribute("aria-busy", "true");
    habilitarBotonesScan(true);
    navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: "environment" } }, audio: false }).then(function (stream) {
      if (!document.getElementById("scanBox")) { stream.getTracks().forEach(function (t) { t.stop(); }); return; }
      streamCamara = stream;
      estado.escaneo.activo = true;
      const video = document.getElementById("qrVideo");
      if (!video) { detenerCamara(); return; }
      video.hidden = false;
      video.muted = true;
      video.setAttribute("playsinline", "");
      video.srcObject = stream;
      const stop = document.getElementById("btnScanStop");
      if (stop) stop.hidden = false;
      const bs = document.getElementById("btnScan");
      if (bs) bs.disabled = true;
      box.setAttribute("aria-busy", "true");
      mostrarScan("info", "scanApunta");
      const promesa = video.play();
      if (promesa && typeof promesa.catch === "function") promesa.catch(function () {});
      ultimoEscaneo = 0;
      rafEscaneo = requestAnimationFrame(tickCamara);
    }).catch(function (err) {
      estado.escaneo.activo = false;
      if (box) box.setAttribute("aria-busy", "false");
      habilitarBotonesScan(false);
      const nombre = err && err.name ? err.name : "";
      if (nombre === "NotAllowedError" || nombre === "SecurityError" || nombre === "PermissionDeniedError") mostrarScan("warn", "scanPermiso");
      else if (nombre === "NotFoundError" || nombre === "DevicesNotFoundError" || nombre === "OverconstrainedError") mostrarScan("warn", "scanNoCamara");
      else mostrarScan("warn", "scanSinCamara");
    });
  }

  function alLeerCodigo(texto) {
    detenerCamara();
    const box = document.getElementById("scanBox");
    if (box) box.hidden = false;
    procesarCodigoQR(texto);
  }

  function esUrlCatalogo(url) {
    try {
      const u = new URL(url);
      if (/^raw\.githubusercontent\.com$/i.test(u.hostname) && /\/Asistencia_Agropecuaria\/(main|master)\/web\/datos\/catalogo\.json$/i.test(u.pathname)) return true;
      if (u.origin === location.origin && /\/datos\/catalogo\.json$/i.test(u.pathname)) return true;
      if (location.protocol === "file:" && /\/datos\/catalogo\.json$/i.test(decodeURIComponent(u.pathname).replace(/\\/g, "/"))) return true;
      return false;
    } catch (e) { return false; }
  }

  function procesarCodigoQR(texto) {
    const bruto = String(texto || "").trim();
    if (!bruto) { mostrarScan("warn", "scanNoValido"); return false; }

    if (bruto.charAt(0) === "{" || bruto.charAt(0) === "[") {
      let obj;
      try { obj = JSON.parse(bruto); } catch (e) { mostrarScan("warn", "scanNoValido"); return false; }
      let catObj = null;
      if (obj && !Array.isArray(obj) && Array.isArray(obj.convocatorias)) catObj = obj;
      else if (obj && !Array.isArray(obj) && obj.titulo && obj.cierre) {
        catObj = { nombre: "Convocatoria leída de código", version: 1, generado: I27.hoyISO(), nota: "", convocatorias: [obj] };
      }
      if (!catObj) { mostrarScan("warn", "scanNoValido"); return false; }
      const res = I27.validarCatalogo(catObj, "archivo");
      if (!res.ok) { mostrarScanTexto("warn", res.error); return false; }
      importarCatalogo(res.catalogo, "scan");
      return true;
    }

    if (/^https?:\/\//i.test(bruto)) {
      const url = I27.urlSegura(bruto);
      if (!url) { mostrarScan("warn", "scanNoValido"); return false; }
      if (esUrlCatalogo(url)) {
        mostrarScan("info", "scanDescargando");
        actualizarCatalogo({ url: url, motivo: "scan" });
        return true;
      }
      let u;
      try { u = new URL(url); } catch (e) { mostrarScan("warn", "scanNoValido"); return false; }
      if (u.hash && u.hash.indexOf("#/") === 0) {
        const limpio = u.hash.slice(2).split("?")[0];
        const partes = limpio.split("/").filter(Boolean).map(function (p) {
          try { return decodeURIComponent(p); } catch (e) { return p; }
        });
        const nombre = partes[0] || "inicio";
        const params = partes.slice(1);
        if (RUTAS.indexOf(nombre) < 0) { mostrarScan("warn", "scanNoValido"); return false; }
        if (["requisitos", "escuchar", "cartilla"].indexOf(nombre) >= 0 && params[0] && !conv(params[0])) {
          mostrarScan("warn", "scanNoConv");
          return false;
        }
        registrarBitacora("logScan", ["Código QR leído", "Enlace interno: #/" + limpio]);
        location.hash = "#/" + limpio;
        return true;
      }
      mostrarScanEnlace(url);
      return false;
    }

    mostrarScan("warn", "scanNoValido");
    return false;
  }

  function alSeleccionarQRImagen(ev) {
    const input = ev.target;
    const file = input.files && input.files[0];
    if (!file) return;
    const box = document.getElementById("scanBox");
    if (box) { box.hidden = false; box.setAttribute("aria-busy", "true"); }
    mostrarScan("info", "scanLeyendoImagen");
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = function () {
      URL.revokeObjectURL(url);
      const w = img.naturalWidth || img.width;
      const h = img.naturalHeight || img.height;
      let codigo = leerQRDe(img, w, h, true);
      if (box) box.setAttribute("aria-busy", "false");
      input.value = "";
      if (!codigo) { mostrarScan("warn", "scanImagenErr"); return; }
      alLeerCodigo(codigo);
    };
    img.onerror = function () {
      URL.revokeObjectURL(url);
      input.value = "";
      if (box) box.setAttribute("aria-busy", "false");
      mostrarScan("warn", "scanImagenErr");
    };
    img.src = url;
  }

  /* ---------- importar catálogo desde archivo .json ---------- */
  function mensajeImport(texto, esError) {
    const host = document.getElementById("importMsg");
    if (!host) return;
    host.innerHTML = '<p class="mensaje ' + (esError ? "error" : "ok") + '" role="' + (esError ? "alert" : "status") + '">' +
      I27.ico(esError ? "alerta" : "check") + " " + I27.htmlDato(texto) + "</p>";
  }

  function importarCatalogo(nuevo, motivo) {
    estado.catalogo = nuevo;
    guardarCatalogo(nuevo);
    estado.conv = null;
    const n = nuevo.convocatorias.length;
    if (motivo === "scan") {
      registrarBitacora("logScan", ["Código QR leído", "Versión " + nuevo.version + " · " + n + " convocatorias"]);
      mostrarAviso("catScanOk", { n: n });
    } else {
      registrarBitacora("logImport", ["Versión " + nuevo.version + " · " + n + " convocatorias"]);
      mostrarAviso("catImportOk", { n: n });
    }
    const actual = parseHash();
    if (actual && actual.nombre === "convocatorias") manejarRuta(true);
    else location.hash = "#/convocatorias";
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
    if (file.size === 0) { mensajeImport(I27.txt("fileEmpty"), true); input.value = ""; return; }
    if (file.size > MAX_ARCHIVO) {
      mensajeImport(I27.txt("fileBig"), true);
      input.value = "";
      return;
    }
    leerArchivoComoTexto(file).then(function (texto) {
      let obj;
      try { obj = JSON.parse(texto); } catch (e) { mensajeImport(I27.txt("importErr"), true); return; }
      const res = I27.validarCatalogo(obj, "archivo");
      if (!res.ok) { mensajeImport(res.error || I27.txt("importErr"), true); return; }
      res.catalogo.actualizado = new Date().toISOString();
      importarCatalogo(res.catalogo, "archivo");
    }).catch(function () {
      mensajeImport(I27.txt("importErr"), true);
    }).then(function () {
      input.value = "";
    });
  }

  /* ---------- compartir / copiar / descargar mi avance ---------- */
  function textoAvance() {
    const cat = estado.catalogo;
    const cab = [
      "Asistencia Agropecuaria — mi avance",
      "Fecha: " + I27.fechaHoraCorta(new Date().toISOString()),
      "Catálogo: " + cat.nombre + " (versión " + cat.version + ")",
      ""
    ];
    const claves = { abierta: "estadoAbierta", "cierra-hoy": "estadoCierraHoy", cerrada: "estadoCerrada", proxima: "estadoProxima" };
    let totalOk = 0, totalReq = 0;
    const cuerpo = [];
    cat.convocatorias.forEach(function (c) {
      const m = marcasDe(c);
      const total = c.requisitos.length;
      const marcados = c.requisitos.filter(function (r) { return !!m[r.id]; });
      totalOk += marcados.length;
      totalReq += total;
      cuerpo.push("- " + c.numero + " — " + c.titulo);
      cuerpo.push("  " + marcados.length + " de " + total + " requisitos marcados · " + I27.txt(claves[I27.estadoConv(c)]) + " · cierre: " + I27.fechaLarga(c.cierre));
      if (marcados.length) cuerpo.push("  Marcados: " + marcados.map(function (r) { return r.nombre; }).join(" "));
    });
    return cab.concat([
      "Total: " + totalOk + " de " + totalReq + " requisitos marcados.",
      ""
    ], cuerpo, [
      "",
      "Resumen generado en este dispositivo. No se envió a ninguna entidad."
    ]).join("\n");
  }

  function descargarAvance() {
    try {
      const texto = textoAvance();
      const blob = new Blob([texto], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "mi-avance-asistencia-agropecuaria.txt";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
      registrarBitacora("logDescarga", ["Resumen de avance descargado como archivo de texto"]);
      mostrarAviso("downloadOk");
    } catch (e) {
      mostrarAviso("shareErr");
    }
  }

  function copiarTexto(texto) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(texto).then(function () {
        registrarBitacora("logCopiar", ["Resumen de avance copiado al portapapeles"]);
        mostrarAviso("copyOk");
      }).catch(function () {
        descargarAvance();
      });
      return;
    }
    descargarAvance();
  }

  function compartirAvance() {
    const texto = textoAvance();
    if (navigator.share) {
      navigator.share({ title: "Mi avance — Asistencia Agropecuaria", text: texto }).then(function () {
        registrarBitacora("logCompartir", ["Resumen de avance compartido con la hoja del sistema"]);
        mostrarAviso("shareOk");
      }).catch(function (err) {
        if (err && err.name === "AbortError") return;
        copiarTexto(texto);
      });
      return;
    }
    copiarTexto(texto);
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

    btn.classList.toggle("ok", nuevo);
    btn.setAttribute("aria-pressed", nuevo ? "true" : "false");
    const caja = btn.querySelector(".req-caja");
    if (caja) caja.innerHTML = nuevo ? I27.ico("check") : "";
    const est = btn.querySelector(".req-estado");
    if (est) {
      est.innerHTML = I27.ico(nuevo ? "check" : "alerta") + "<span>" + I27.html(nuevo ? "stateOk" : "stateFalta") + "</span>";
    }

    I27.pintarResumen(document.getElementById("resumenReq"), c, m);

    const chipHost = document.getElementById("chipConv");
    if (chipHost) chipHost.innerHTML = I27.chipConv(c, hechos, total);

    registrarBitacora("logAvance", ["Convocatoria " + c.numero + " — " + c.titulo, hechos + " de " + total + " requisitos marcados"]);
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
    else if (accion === "escanear-imagen") {
      const inp = document.getElementById("qrImage");
      if (inp) { inp.value = ""; inp.click(); }
    }
    else if (accion === "detener-camara") {
      detenerCamara();
      mostrarScan("info", "scanDetenida");
    }
    else if (accion === "archivo") {
      const inp = document.getElementById("fileImport");
      if (inp) { inp.value = ""; inp.click(); }
    }
    else if (accion === "toggle-req") alternarRequisito(el);
    else if (accion === "reproducir") I27.Reproductor.alternar();
    else if (accion === "reiniciar") I27.Reproductor.reiniciar();
    else if (accion === "imprimir") imprimirCartilla();
    else if (accion === "actualizar") actualizarCatalogo({});
    else if (accion === "instalar") instalarApp();
    else if (accion === "compartir") compartirAvance();
    else if (accion === "descargar") descargarAvance();
  }

  /* ---------- señal real (online / offline) ---------- */
  function alCambiarSenal(online) {
    if (estado.online === online) return;
    estado.online = online;
    if (online) {
      registrarBitacora("logOnline", ["El dispositivo recuperó la conexión"]);
      actualizarSenalUI();
      mostrarAviso("onlineOk");
      actualizarCatalogo({ silencioso: true });
    } else {
      registrarBitacora("logOffline", ["El dispositivo quedó sin conexión; se usa el catálogo guardado"]);
      actualizarSenalUI();
      mostrarAviso("offlineOk");
    }
  }

  function enlazarEventos() {
    window.addEventListener("hashchange", function () { manejarRuta(true); });
    window.addEventListener("online", function () { alCambiarSenal(true); });
    window.addEventListener("offline", function () { alCambiarSenal(false); });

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
    const qrInput = document.getElementById("qrImage");
    if (qrInput) qrInput.addEventListener("change", alSeleccionarQRImagen);

    window.addEventListener("pagehide", function () {
      I27.Reproductor.detener();
      detenerCamara();
    });
  }

  /* ---------- inicio ---------- */
  function iniciar() {
    const lg = leer(LS.lang, "es");
    estado.lang = ["es", "qu", "ay"].indexOf(lg) >= 0 ? lg : "es";
    estado.online = navigator.onLine !== false;
    estado.catalogo = cargarCatalogo();
    estado.conv = null;
    estado.instalacion.instalada = esStandalone();
    inicializarBitacora();

    I27.Reproductor.alCambiar = function () { actualizarReproductor(); };
    I27.Reproductor.alTerminar = function () {};

    pintarEstaticos();
    enlazarEventos();

    if (!location.hash || location.hash === "#" || location.hash === "#/" || location.hash.indexOf("#/") !== 0) {
      history.replaceState(null, "", "#/inicio");
    }
    manejarRuta(false);
    registrarSW();
    actualizarInstalacionUI();

    if (estado.online) {
      setTimeout(function () { actualizarCatalogo({ silencioso: true }); }, 500);
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar);
  else iniciar();
})();
