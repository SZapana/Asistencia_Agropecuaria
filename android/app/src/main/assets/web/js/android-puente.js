/* I27 · Puente Android para la web local (se inyecta solo en la copia que va dentro del APK).
   - Sustituye window.print por la impresión del sistema (Administrador de impresión).
   - Sustituye SpeechSynthesis por la voz nativa del dispositivo (TextToSpeech).
   - Si no existen los puentes nativos (por ejemplo, al abrir la web en un navegador), no hace nada. */
(function () {
  "use strict";

  /* ---------- impresión ---------- */
  if (window.AndroidPuente && typeof window.AndroidPuente.imprimir === "function") {
    window.print = function () {
      try { window.AndroidPuente.imprimir(); } catch (e) { /* sin impresión disponible */ }
    };
  }

  /* ---------- voz del dispositivo ---------- */
  if (!window.AndroidVoz) return;

  var oyentesVoces = [];
  var pendientes = {};
  var secuencia = 0;
  var actual = null;

  function leerVoces() {
    try {
      var crudo = window.AndroidVoz.voces();
      var lista = crudo ? JSON.parse(crudo) : [];
      if (Object.prototype.toString.call(lista) !== "[object Array]") return [];
      var salida = [];
      for (var i = 0; i < lista.length; i++) {
        var v = lista[i] || {};
        var nombre = String(v.name || "Voz del dispositivo");
        salida.push({
          name: nombre,
          lang: String(v.lang || "es"),
          voiceURI: nombre,
          default: i === 0,
          localService: true
        });
      }
      return salida;
    } catch (e) {
      return [];
    }
  }

  function Utterance(texto) {
    this.text = String(texto == null ? "" : texto);
    this.lang = "es-PE";
    this.voice = null;
    this.volume = 1;
    this.rate = 1;
    this.pitch = 1;
    this.onstart = null;
    this.onend = null;
    this.onerror = null;
    this.onpause = null;
    this.onresume = null;
    this._id = 0;
    this._oyentes = {};
  }
  Utterance.prototype.addEventListener = function (tipo, fn) {
    if (typeof fn !== "function") return;
    if (!this._oyentes[tipo]) this._oyentes[tipo] = [];
    this._oyentes[tipo].push(fn);
  };
  Utterance.prototype.removeEventListener = function (tipo, fn) {
    var l = this._oyentes[tipo];
    if (!l) return;
    var i = l.indexOf(fn);
    if (i >= 0) l.splice(i, 1);
  };

  function emitir(u, tipo) {
    var ev = { type: tipo, utterance: u, charIndex: 0, elapsedTime: 0 };
    if (tipo === "error") {
      ev.error = "synthesis-failed";
      ev.message = "La voz del dispositivo no pudo leer el texto.";
    }
    var prop = "on" + tipo;
    if (typeof u[prop] === "function") { try { u[prop](ev); } catch (e) {} }
    var l = (u._oyentes[tipo] || []).slice();
    for (var i = 0; i < l.length; i++) { try { l[i](ev); } catch (e) {} }
  }

  function recortarTexto(texto, palabrasLeidas) {
    var palabras = String(texto).split(/\s+/).filter(Boolean);
    if (!palabras.length) return "";
    var desde = Math.floor(palabrasLeidas);
    if (desde < 0) desde = 0;
    if (desde >= palabras.length) desde = palabras.length - 1;
    return palabras.slice(desde).join(" ");
  }

  function hablarNativo(u) {
    var voz = u.voice;
    var nombre = voz ? String(voz.voiceURI || voz.name || "") : "";
    var texto = u._textoActual == null ? u.text : u._textoActual;
    try {
      window.AndroidVoz.hablar(
        String(u._id), texto, u.lang || "es-PE", nombre,
        Number(u.rate) || 1, Number(u.pitch) || 1
      );
    } catch (e) {
      if (pendientes[u._id]) {
        delete pendientes[u._id];
        if (actual === u) actual = null;
        sintetizador.speaking = false;
        sintetizador.pending = false;
        emitir(u, "error");
      }
    }
  }

  var sintetizador = {
    speaking: false,
    pending: false,
    paused: false,
    getVoices: function () { return leerVoces(); },
    addEventListener: function (tipo, fn) {
      if (tipo === "voiceschanged" && typeof fn === "function") oyentesVoces.push(fn);
    },
    removeEventListener: function (tipo, fn) {
      if (tipo !== "voiceschanged") return;
      var i = oyentesVoces.indexOf(fn);
      if (i >= 0) oyentesVoces.splice(i, 1);
    },
    speak: function (u) {
      if (!u || !u.text) return;
      u._id = ++secuencia;
      u._textoActual = u.text;
      u._inicioMs = 0;
      pendientes[u._id] = u;
      actual = u;
      sintetizador.paused = false;
      sintetizador.speaking = true;
      sintetizador.pending = true;
      hablarNativo(u);
    },
    cancel: function () {
      actual = null;
      sintetizador.paused = false;
      sintetizador.speaking = false;
      sintetizador.pending = false;
      pendientes = {};
      try { window.AndroidVoz.detener(); } catch (e) {}
    },
    pause: function () {
      if (!sintetizador.speaking || !actual) return;
      var u = actual;
      if (u._inicioMs) {
        // La voz nativa no tiene pausa con posición: se anota cuánto se alcanzó a
        // leer para, al reanudar, hablar solo la parte que falta.
        var segundos = (Date.now() - u._inicioMs) / 1000;
        var ritmo = (Number(u.rate) || 1) * 2.7;
        u._textoActual = recortarTexto(u._textoActual == null ? u.text : u._textoActual,
          segundos * ritmo);
      }
      u._inicioMs = 0;
      sintetizador.paused = true;
      sintetizador.speaking = false;
      try { window.AndroidVoz.detener(); } catch (e) {}
    },
    resume: function () {
      if (!sintetizador.paused || !actual) return;
      // Al reanudar, la voz nativa tarda en arrancar; se descuenta esa latencia del
      // reloj estimado para que el vigilante de la web no pase a modo guiado antes de
      // que termine la parte que falta.
      try {
        var R = window.I27 && window.I27.Reproductor;
        if (R && typeof R.transSeg === "number") {
          R.transSeg = Math.max(0, R.transSeg - 1300);
        }
      } catch (e) {}
      sintetizador.paused = false;
      sintetizador.speaking = true;
      sintetizador.pending = true;
      actual._inicioMs = 0;
      hablarNativo(actual);
    }
  };

  /* Eventos que llegan desde MainActivity (voz nativa). */
  window.__vozEvento = function (id, tipo) {
    var u = pendientes[id];
    if (!u || actual !== u) return;
    // Eventos tardíos del motor al detener la voz en una pausa: se ignoran para
    // conservar el utterance y poder reanudarlo.
    if (sintetizador.paused) return;
    if (tipo === "start") {
      u._inicioMs = Date.now();
      sintetizador.pending = false;
      emitir(u, "start");
    } else if (tipo === "end") {
      delete pendientes[id];
      actual = null;
      sintetizador.speaking = false;
      sintetizador.pending = false;
      emitir(u, "end");
    } else {
      delete pendientes[id];
      actual = null;
      sintetizador.speaking = false;
      sintetizador.pending = false;
      emitir(u, "error");
    }
  };

  window.__vozLista = function () {
    var l = oyentesVoces.slice();
    for (var i = 0; i < l.length; i++) {
      try { l[i]({ type: "voiceschanged" }); } catch (e) {}
    }
  };

  window.SpeechSynthesisUtterance = Utterance;
  var definido = false;
  try {
    Object.defineProperty(window, "speechSynthesis", {
      configurable: true,
      enumerable: true,
      value: sintetizador
    });
    definido = window.speechSynthesis === sintetizador;
  } catch (e) { definido = false; }
  if (!definido) {
    try { window.speechSynthesis = sintetizador; } catch (e) { /* se queda el nativo si existe */ }
  }
})();
