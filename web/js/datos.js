/* I27 · Catálogo de ejemplo (datos ficticios), utilidades de fecha y validación */
(function () {
  "use strict";
  const I27 = (window.I27 = window.I27 || {});

  I27.CATALOGO_BASE = {
    nombre: "Catálogo de ejemplo",
    origen: "ejemplo",
    version: 2,
    generado: "2026-12-10",
    nota: "Catálogo ficticio de ejemplo para probar la recepción de convocatorias. No corresponde a convocatorias reales.",
    convocatorias: [
      {
        id: "c014",
        numero: "014",
        titulo: "Semilla de pasto 2026",
        cierre: "2027-03-15",
        entidad: "AGRO RURAL · Dirección Zonal Puno",
        lugar: "Agencia Agraria Puno",
        requisitos: [
          { id: "req1", nombre: "Copia de DNI" },
          { id: "req2", nombre: "Copia de RUC" },
          { id: "req3", nombre: "Comprobante de la asociación" }
        ],
        aviso: [
          "Convocatoria 014. Semilla de pasto 2026.",
          "El plazo cierra el 15 de marzo.",
          "Presente su solicitud en la agencia. No olvide llevar sus documentos."
        ],
        lista: [
          "Requisitos de la convocatoria 014, Semilla de pasto 2026.",
          "Primero: copia de DNI.",
          "Segundo: copia de RUC.",
          "Tercero: comprobante de la asociación."
        ]
      },
      {
        id: "c015",
        numero: "015",
        titulo: "Fertilizante 2026",
        cierre: "2027-03-28",
        entidad: "AGRO RURAL · Dirección Zonal Puno",
        lugar: "Agencia Agraria Puno",
        requisitos: [
          { id: "req1", nombre: "Copia de DNI" },
          { id: "req2", nombre: "Copia de RUC" },
          { id: "req3", nombre: "Comprobante de la asociación" },
          { id: "req4", nombre: "Croquis del terreno" }
        ],
        aviso: [
          "Convocatoria 015. Fertilizante 2026.",
          "El plazo cierra el 28 de marzo.",
          "Presente su solicitud en la agencia. No olvide llevar sus documentos."
        ],
        lista: [
          "Requisitos de la convocatoria 015, Fertilizante 2026.",
          "Primero: copia de DNI.",
          "Segundo: copia de RUC.",
          "Tercero: comprobante de la asociación.",
          "Cuarto: croquis del terreno."
        ]
      },
      {
        id: "c016",
        numero: "016",
        titulo: "Abono foliar 2027",
        cierre: "2027-04-20",
        entidad: "AGRO RURAL · Dirección Zonal Puno",
        lugar: "Agencia Agraria Puno",
        requisitos: [
          { id: "req1", nombre: "Copia de DNI" },
          { id: "req2", nombre: "Comprobante de la asociación" },
          { id: "req3", nombre: "Croquis del terreno" }
        ],
        aviso: [
          "Convocatoria 016. Abono foliar 2027.",
          "El plazo cierra el 20 de abril.",
          "Presente su solicitud en la agencia. No olvide llevar sus documentos."
        ],
        lista: [
          "Requisitos de la convocatoria 016, Abono foliar 2027.",
          "Primero: copia de DNI.",
          "Segundo: comprobante de la asociación.",
          "Tercero: croquis del terreno."
        ]
      }
    ]
  };

  const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
  const DIAS = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];

  I27.fechaISOValida = function (iso) {
    if (typeof iso !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return false;
    const [a, m, d] = iso.split("-").map(Number);
    if (m < 1 || m > 12 || d < 1 || d > 31) return false;
    const f = new Date(a, m - 1, d);
    return f.getFullYear() === a && f.getMonth() === m - 1 && f.getDate() === d;
  };

  /** "2027-03-15" -> "15 de marzo de 2027" */
  I27.fechaLarga = function (iso) {
    const [a, m, d] = iso.split("-").map(Number);
    return d + " de " + MESES[m - 1] + " de " + a;
  };

  /** "2027-03-15" -> "lunes 15 de marzo" (para el aviso hablado) */
  I27.fechaConDia = function (iso) {
    const [a, m, d] = iso.split("-").map(Number);
    const f = new Date(a, m - 1, d);
    return DIAS[f.getDay()] + " " + d + " de " + MESES[m - 1];
  };

  I27.diasHasta = function (iso) {
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);
    const [a, m, d] = iso.split("-").map(Number);
    const f = new Date(a, m - 1, d);
    return Math.round((f - hoy) / 86400000);
  };

  I27.textoDias = function (iso) {
    const n = I27.diasHasta(iso);
    if (n > 1) return "Faltan " + n + " días";
    if (n === 1) return "Falta 1 día";
    if (n === 0) return "Cierra hoy";
    return "El plazo ya cerró";
  };

  const MESES_CORTOS = ["ENE", "FEB", "MAR", "ABR", "MAY", "JUN", "JUL", "AGO", "SEP", "OCT", "NOV", "DIC"];

  /** "2027-03-15" -> { dia: "15", mes: "marzo", mesCorto: "MAR", anio: "2027" } */
  I27.partesFecha = function (iso) {
    const [a, m, d] = iso.split("-").map(Number);
    return { dia: String(d), mes: MESES[m - 1], mesCorto: MESES_CORTOS[m - 1], anio: String(a) };
  };

  I27.fechaHoraCorta = function (valor) {
    const f = valor ? new Date(valor) : new Date();
    if (isNaN(f.getTime())) return String(valor || "");
    const p = (n) => String(n).padStart(2, "0");
    return p(f.getDate()) + "/" + p(f.getMonth() + 1) + "/" + f.getFullYear() + ", " + p(f.getHours()) + ":" + p(f.getMinutes());
  };

  I27.escapar = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  };

  /**
   * Valida un catálogo recibido (archivo de ejemplo) y lo normaliza.
   * Devuelve { ok: true, catalogo } o { ok: false, error } con mensajes en lenguaje llano.
   */
  I27.validarCatalogo = function (obj) {
    if (!obj || typeof obj !== "object" || Array.isArray(obj)) return { ok: false, error: "El archivo no contiene un catálogo válido." };
    const version = Number(obj.version);
    if (!Number.isInteger(version) || version < 1) return { ok: false, error: "El archivo no indica la versión del catálogo (un número entero mayor que cero)." };
    if (!Array.isArray(obj.convocatorias) || obj.convocatorias.length === 0) return { ok: false, error: "El archivo no contiene convocatorias." };
    const vistos = new Set();
    const convs = [];
    for (let i = 0; i < obj.convocatorias.length; i++) {
      const c = obj.convocatorias[i];
      const n = i + 1;
      if (!c || typeof c !== "object") return { ok: false, error: "La convocatoria " + n + " no tiene datos válidos." };
      const id = String(c.id || "").trim();
      if (!id) return { ok: false, error: "La convocatoria " + n + " no tiene un código propio." };
      if (vistos.has(id)) return { ok: false, error: "La convocatoria " + n + " repite el código de otra convocatoria." };
      vistos.add(id);
      const titulo = String(c.titulo || "").trim();
      if (!titulo) return { ok: false, error: "La convocatoria " + n + " no tiene título." };
      if (!I27.fechaISOValida(String(c.cierre || ""))) return { ok: false, error: "La convocatoria «" + titulo + "» tiene una fecha de cierre inválida. Revise el día, el mes y el año." };
      if (!Array.isArray(c.requisitos) || c.requisitos.length === 0) return { ok: false, error: "La convocatoria «" + titulo + "» no tiene requisitos." };
      const reqs = [];
      const reqVistos = new Set();
      for (const r of c.requisitos) {
        if (!r || typeof r !== "object") return { ok: false, error: "La convocatoria «" + titulo + "» tiene un requisito incompleto." };
        const rid = String(r.id || "").trim();
        const nombre = String(r.nombre || "").trim();
        if (!rid || !nombre) return { ok: false, error: "La convocatoria «" + titulo + "» tiene un requisito sin código o sin nombre." };
        if (reqVistos.has(rid)) return { ok: false, error: "La convocatoria «" + titulo + "» repite el código de un requisito." };
        reqVistos.add(rid);
        reqs.push({ id: rid, nombre: nombre });
      }
      const texto = (arr) => (Array.isArray(arr) ? arr.map((x) => String(x || "").trim()).filter(Boolean) : []);
      const aviso = texto(c.aviso);
      const lista = texto(c.lista);
      if (!aviso.length) return { ok: false, error: "La convocatoria «" + titulo + "» no trae el texto del aviso hablado." };
      if (!lista.length) return { ok: false, error: "La convocatoria «" + titulo + "» no trae el texto de la lista hablada." };
      convs.push({
        id: id,
        numero: String(c.numero || "").trim() || id,
        titulo: titulo,
        cierre: String(c.cierre),
        entidad: String(c.entidad || "").trim() || "AGRO RURAL",
        lugar: String(c.lugar || "").trim() || "Agencia Agraria",
        requisitos: reqs,
        aviso: aviso,
        lista: lista
      });
    }
    return {
      ok: true,
      catalogo: {
        nombre: String(obj.nombre || "Catálogo recibido").trim() || "Catálogo recibido",
        origen: "importado",
        version: version,
        generado: I27.fechaISOValida(String(obj.generado || "")) ? String(obj.generado) : "",
        nota: String(obj.nota || "").trim(),
        convocatorias: convs
      }
    };
  };
})();
