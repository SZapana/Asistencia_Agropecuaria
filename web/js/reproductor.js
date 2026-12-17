/* I27 · Reproductor de voz del dispositivo (SpeechSynthesis) con modo guiado de respaldo.
   - Con voz instalada: lee cada segmento en voz alta (castellano) y avanza con eventos reales.
   - Sin voz disponible o si falla: muestra el texto a ritmo de lectura y lo indica con claridad. */
(function () {
  "use strict";
  const I27 = (window.I27 = window.I27 || {});

  const sintesis = "speechSynthesis" in window ? window.speechSynthesis : null;
  let voces = [];
  function cargarVoces() {
    if (!sintesis) return;
    try { voces = sintesis.getVoices() || []; } catch (e) { voces = []; }
  }
  cargarVoces();
  if (sintesis && typeof sintesis.addEventListener === "function") {
    sintesis.addEventListener("voiceschanged", cargarVoces);
  }
  // Algunos navegadores cargan las voces de forma asíncrona.
  setTimeout(cargarVoces, 300);

  function vozEspanol() {
    if (!voces.length) cargarVoces();
    if (!voces.length) return null;
    const es = voces.filter((v) => /^es([-_]|$)/i.test(v.lang || ""));
    if (!es.length) return null;
    return es.find((v) => /es[-_]PE/i.test(v.lang)) || es.find((v) => /es[-_](MX|US|419|AR|CO|CL)/i.test(v.lang)) || es[0];
  }

  function estimar(texto) {
    const palabras = String(texto).trim().split(/\s+/).filter(Boolean).length;
    return Math.max(2600, 1200 + palabras * 370);
  }

  function mmss(seg) {
    const s = Math.max(0, Math.floor(seg));
    return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
  }

  const Reproductor = {
    activo: false,
    segmentos: [],
    dur: [],
    total: 0,
    idx: 0,
    transSeg: 0,      // ms transcurridos en el segmento actual
    totalPrev: 0,     // ms estimados de segmentos anteriores
    sonando: false,
    terminado: false,
    modo: "guia",     // "voz" | "guia"
    voz: null,
    utt: null,
    timer: null,
    ultimoPintado: -1,
    alCambiar: null,  // callback de la app (recibe {estado, idx})
    alTerminar: null,

    /** Prepara una lectura. segmentos: array de cadenas. */
    cargar(segmentos) {
      this.detener();
      this.segmentos = segmentos.slice();
      this.dur = this.segmentos.map(estimar);
      this.total = this.dur.reduce((a, b) => a + b, 0);
      this.idx = 0; this.transSeg = 0; this.totalPrev = 0;
      this.sonando = false; this.terminado = false;
      this.voz = vozEspanol();
      this.modo = this.voz ? "voz" : "guia";
      this.activo = true;
      this.ultimoPintado = -1;
      this.avisar();
    },

    nombreVoz() {
      if (this.modo === "voz" && this.voz) return this.voz.name + " (" + this.voz.lang + ")";
      return "";
    },

    /** Descripción honesta de cómo se está leyendo. */
    descripcion() {
      if (this.modo === "voz" && this.voz) {
        return "Voz del dispositivo: " + this.voz.name + " · castellano. Se lee en voz alta sin conexión.";
      }
      if (sintesis && !this.voz) {
        return "Este dispositivo no tiene una voz en castellano instalada. Por ahora se muestra el texto a ritmo de lectura.";
      }
      if (!sintesis) {
        return "Este navegador no ofrece lectura en voz alta. Por ahora se muestra el texto a ritmo de lectura.";
      }
      return "Se muestra el texto a ritmo de lectura.";
    },

    avisar() {
      if (typeof this.alCambiar === "function") {
        this.alCambiar({ sonando: this.sonando, idx: this.idx, terminado: this.terminado, modo: this.modo });
      }
    },

    progresoMs() {
      const dentro = Math.min(this.transSeg, this.dur[this.idx] || 0);
      return Math.min(this.total, this.totalPrev + dentro);
    },

    porcentaje() {
      if (!this.total) return 0;
      if (this.terminado) return 100;
      return Math.max(0, Math.min(100, Math.round((this.progresoMs() / this.total) * 100)));
    },

    tiempoTexto() {
      const seg = this.terminado ? this.total : this.progresoMs();
      return mmss(seg / 1000) + " / " + mmss(this.total / 1000);
    },

    _iniciarReloj() {
      clearInterval(this.timer);
      this.timer = setInterval(() => {
        if (!this.sonando) return;
        this.transSeg += 100;
        if (this.modo === "voz" && this.transSeg > (this.dur[this.idx] || 0) + 1800) {
          // La voz del dispositivo no respondió a tiempo: se continúa en modo guiado.
          this.modo = "guia";
          this.avisar();
        }
        if (this.modo === "guia" && this.transSeg >= this.dur[this.idx]) {
          this._siguiente();
          return;
        }
        this.avisar();
      }, 100);
    },

    /** Segmento guiado: avanza al siguiente o termina. */
    _siguiente() {
      if (this.idx >= this.segmentos.length - 1) {
        this._finalizar();
        return;
      }
      this.totalPrev += this.dur[this.idx];
      this.idx += 1;
      this.transSeg = 0;
      if (this.modo === "voz") this._hablarActual();
      this.avisar();
    },

    _hablarActual() {
      if (!sintesis || this.modo !== "voz") return;
      try { sintesis.cancel(); } catch (e) {}
      const texto = this.segmentos[this.idx] || "";
      const u = new SpeechSynthesisUtterance(texto);
      u.lang = (this.voz && this.voz.lang) || "es-PE";
      if (this.voz) u.voice = this.voz;
      u.rate = 0.95;
      u.pitch = 1;
      const miIdx = this.idx;
      u.onend = () => {
        if (this.utt !== u) return;
        if (!this.sonando || this.modo !== "voz" || this.idx !== miIdx) return;
        this._siguiente();
      };
      u.onerror = () => {
        if (this.utt !== u) return;
        // Si la voz falla, continuar en modo guiado sin interrumpir al usuario.
        if (this.modo === "voz" && this.sonando) {
          this.modo = "guia";
          this.avisar();
        }
      };
      this.utt = u;
      try { sintesis.speak(u); } catch (e) { this.modo = "guia"; }
    },

    reproducir() {
      if (!this.activo || !this.segmentos.length) return;
      if (this.terminado) { this.reiniciar(); }
      if (this.sonando) return;
      if (this.modo === "voz" && !this.voz) { this.voz = vozEspanol(); this.modo = this.voz ? "voz" : "guia"; }
      this.sonando = true;
      if (this.modo === "voz") {
        if (sintesis && sintesis.paused) {
          try { sintesis.resume(); } catch (e) {}
        } else {
          this._hablarActual();
        }
      }
      this._iniciarReloj();
      this.avisar();
    },

    pausar() {
      if (!this.sonando) return;
      this.sonando = false;
      clearInterval(this.timer); this.timer = null;
      if (this.modo === "voz" && sintesis) { try { sintesis.pause(); } catch (e) {} }
      this.avisar();
    },

    alternar() { if (this.sonando) this.pausar(); else this.reproducir(); },

    reiniciar() {
      this.detener();
      this.idx = 0; this.transSeg = 0; this.totalPrev = 0;
      this.terminado = false; this.sonando = false;
      this.avisar();
    },

    _finalizar() {
      this.sonando = false; this.terminado = true;
      clearInterval(this.timer); this.timer = null;
      this.avisar();
      if (typeof this.alTerminar === "function") this.alTerminar();
    },

    /** Detiene la voz y los temporizadores (al salir de la pantalla). */
    detener() {
      clearInterval(this.timer); this.timer = null;
      this.sonando = false;
      this.utt = null;
      if (sintesis) { try { sintesis.cancel(); } catch (e) {} }
    },

    desactivar() {
      this.detener();
      this.activo = false;
    }
  };

  I27.Reproductor = Reproductor;
  I27.mmss = mmss;
})();
