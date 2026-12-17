/* I27 · Catálogo oficial verificado (corte 17 dic 2026), fechas, estado y validación
   ---------------------------------------------------------------------------
   - I27.CATALOGO_BASE es la copia embebida del catálogo oficial publicado en
     datos/catalogo.json. Cada convocatoria incluye su fuente oficial (gob.pe).
   - El estado (abierta / cierra hoy / cerrada / aún no abre) se calcula con la
     fecha local del dispositivo a partir de "inicio" y "cierre".
   - validarCatalogo() revisa los catálogos que llegan de la red o de un archivo
     antes de reemplazar el catálogo guardado.
   --------------------------------------------------------------------------- */
(function () {
  "use strict";
  const I27 = (window.I27 = window.I27 || {});

  I27.CATALOGO_BASE = {
  "nombre": "Convocatorias oficiales verificadas al 17 de diciembre de 2026",
  "version": 3,
  "generado": "2026-12-17",
  "origen": "oficial",
  "nota": "Cuatro convocatorias oficiales verificadas en portales del Estado peruano (gob.pe) al 17 de diciembre de 2026. A esa fecha todas figuraban con el plazo cerrado; cada una incluye el enlace a su fuente.",
  "convocatorias": [
    {
      "id": "eemri-2026",
      "numero": "EEMRI 2026",
      "titulo": "Estrategia de Emprendimiento de la Mujer Rural e Indígena (EEMRI) 2026",
      "entidad": "MIDAGRI · Programa AGROIDEAS",
      "lugar": "Mesa de partes de AGROIDEAS (Unidad Regional o sede central), presentación física",
      "inicio": "2026-02-23",
      "cierre": "2026-03-13",
      "monto": "Hasta S/ 137 500 (25 UIT) por plan; financia hasta el 90 % del PEMRI",
      "referencia": "RDE N.° D000076-2026-MIDAGRI-AGROIDEAS-DE",
      "fuente": "https://www.gob.pe/83894-acceder-a-la-subvencion-economica-estrategia-de-emprendimiento-de-la-mujer-rural-e-indigena-eemri",
      "fuentes": [
        {
          "titulo": "Página oficial del trámite (gob.pe)",
          "url": "https://www.gob.pe/83894-acceder-a-la-subvencion-economica-estrategia-de-emprendimiento-de-la-mujer-rural-e-indigena-eemri"
        },
        {
          "titulo": "RDE N.° D000076-2026-MIDAGRI-AGROIDEAS-DE (amplía la inscripción)",
          "url": "https://www.gob.pe/institucion/agroideas/normas-legales/7848587-d000076-2026-midagri-agroideas-de"
        },
        {
          "titulo": "Nota: más de 4 mil mujeres emprendedoras participan (gob.pe)",
          "url": "https://www.gob.pe/institucion/agroideas/noticias/1366820-midagri-mas-de-4-mil-mujeres-emprendedoras-participan-de-convocatoria-eemri-2026-para-obtener-subvenciones"
        },
        {
          "titulo": "Nota: 739 mujeres rurales e indígenas con S/ 10 millones (gob.pe)",
          "url": "https://www.gob.pe/institucion/agroideas/noticias/1461411-gobierno-impulsa-emprendimientos-de-739-mujeres-rurales-e-indigenas-con-s-10-millones-de-financiamiento"
        }
      ],
      "nota": "Inscripción del 23 de febrero al 13 de marzo de 2026 (plazo ampliado). El 15 de octubre de 2026 se publicaron 78 planes ganadores: 739 productoras y S/ 10 millones.",
      "requisitos": [
        {
          "id": "req1",
          "nombre": "Personería jurídica inscrita en SUNARP y actividad productiva agraria."
        },
        {
          "id": "req2",
          "nombre": "RUC activo y habido, sin deudas coactivas ante SUNAT."
        },
        {
          "id": "req3",
          "nombre": "Calificación crediticia normal o CPP de la organización y sus representantes."
        },
        {
          "id": "req4",
          "nombre": "Al menos 70 % de socias mujeres y 50 % de mujeres en la directiva, con presidenta y tesorera."
        },
        {
          "id": "req5",
          "nombre": "Mínimo 8 mujeres productoras con representante legal con mandato vigente en SUNARP."
        },
        {
          "id": "req6",
          "nombre": "Predios inscritos en SUNARP o posesión formal, sin cargas que afecten el convenio."
        },
        {
          "id": "req7",
          "nombre": "Título habilitante vigente si la actividad es forestal."
        },
        {
          "id": "req8",
          "nombre": "Empadronadas en el Padrón de Productores Agrarios (PPA)."
        },
        {
          "id": "req9",
          "nombre": "Emprendimiento o negocio en marcha; si es cooperativa, inscrita en el RNCA."
        },
        {
          "id": "req10",
          "nombre": "Presidenta y/o gerente con facultades para suscribir convenios."
        },
        {
          "id": "req11",
          "nombre": "Presidenta y tesorera con facultades registradas en SUNARP para la cuenta mancomunada."
        },
        {
          "id": "req12",
          "nombre": "Formatos EEMRI 01–03 firmados por la representante legal."
        }
      ],
      "aviso": [
        "Convocatoria EEMRI 2026, del programa AGROIDEAS del MIDAGRI.",
        "La inscripción estuvo abierta del 23 de febrero al 13 de marzo de 2026; el plazo ya cerró.",
        "Entrega una subvención de hasta 137 mil 500 soles, que cubre hasta el 90 por ciento del plan de negocio.",
        "La presentación es física, en la mesa de partes de AGROIDEAS.",
        "Revise la lista de requisitos y la fuente oficial en esta aplicación."
      ],
      "lista": [
        "Requisitos de la convocatoria EEMRI 2026.",
        "Primero: personería jurídica inscrita en SUNARP y actividad productiva agraria.",
        "Segundo: RUC activo y habido, sin deudas coactivas ante SUNAT.",
        "Tercero: calificación crediticia normal o CPP de la organización y sus representantes.",
        "Cuarto: al menos 70 por ciento de socias mujeres y 50 por ciento de mujeres en la directiva, con presidenta y tesorera.",
        "Quinto: mínimo 8 mujeres productoras con representante legal con mandato vigente en SUNARP.",
        "Sexto: predios inscritos en SUNARP o posesión formal, sin cargas que afecten el convenio.",
        "Séptimo: título habilitante vigente si la actividad es forestal.",
        "Octavo: empadronadas en el Padrón de Productores Agrarios, PPA.",
        "Noveno: emprendimiento o negocio en marcha; si es cooperativa, inscrita en el RNCA.",
        "Décimo: presidenta y/o gerente con facultades para suscribir convenios.",
        "Décimo primero: presidenta y tesorera con facultades registradas en SUNARP para la cuenta mancomunada.",
        "Décimo segundo: formatos EEMRI 01 al 03 firmados por la representante legal."
      ]
    },
    {
      "id": "procompite-puno-2026",
      "numero": "PROCOMPITE PUNO 2026",
      "titulo": "PROCOMPITE Puno 2026",
      "entidad": "Gobierno Regional Puno · Gerencia Regional de Desarrollo Económico",
      "lugar": "SIPROCOMPITE (en línea) y Jr. Carabaya N.° 351, Puno",
      "inicio": "2026-07-04",
      "cierre": "2026-09-27",
      "monto": "S/ 9 000 000 en total; por plan: Cat. A S/ 80 000–160 000 y Cat. B S/ 80 000–350 000",
      "referencia": "RER N.° 150-2026-GR-PUNO",
      "fuente": "https://www.gob.pe/institucion/regionpuno/normas-legales/8543447-150-2026-gr-puno",
      "fuentes": [
        {
          "titulo": "RER N.° 150-2026-GR-PUNO (gob.pe)",
          "url": "https://www.gob.pe/institucion/regionpuno/normas-legales/8543447-150-2026-gr-puno"
        },
        {
          "titulo": "Bases del proceso concursable (PDF oficial)",
          "url": "https://cdn.www.gob.pe/uploads/document/file/10546046/8543447-r-e-r-no-150-2026-gr-puno.pdf"
        },
        {
          "titulo": "Nota: más de 29,5 millones para planes de negocio (gob.pe)",
          "url": "https://www.gob.pe/institucion/regionpuno/noticias/1483350-mas-de-29-5-millones-de-soles-para-planes-de-negocio-de-toda-la-region"
        }
      ],
      "nota": "Registro de participantes del 4 de julio al 9 de agosto de 2026; planes de negocio en SIPROCOMPITE del 22 de agosto al 27 de setiembre de 2026 (11:59 p.m.). El 1 de diciembre de 2026 se reconoció a 39 ganadores con S/ 7,7 millones.",
      "requisitos": [
        {
          "id": "req1",
          "nombre": "Personería jurídica del AEO y representante legal con poder vigente."
        },
        {
          "id": "req2",
          "nombre": "Cuenta del AEO registrada en PRODUCE VIRTUAL."
        },
        {
          "id": "req3",
          "nombre": "Ficha RUC y declaraciones juradas de los Anexos 02–04."
        },
        {
          "id": "req4",
          "nombre": "DNI de los miembros del AEO."
        },
        {
          "id": "req5",
          "nombre": "Poder del representante legal con antigüedad máxima de 30 días."
        },
        {
          "id": "req6",
          "nombre": "Plan de negocio registrado en SIPROCOMPITE dentro del plazo."
        },
        {
          "id": "req7",
          "nombre": "Cat. A: al menos 10 miembros; Cat. B: al menos 1 año de existencia."
        },
        {
          "id": "req8",
          "nombre": "Contrapartida: Cat. A 20 % (5 % monetaria); Cat. B 30 % (10 % monetaria)."
        },
        {
          "id": "req9",
          "nombre": "Resolución de licencia o carné de CONADIS (de corresponder)."
        },
        {
          "id": "req10",
          "nombre": "No estar inhabilitado ni ser deudor alimentario moroso (REDAM)."
        }
      ],
      "aviso": [
        "Convocatoria PROCOMPITE Puno 2026, del Gobierno Regional de Puno.",
        "El plazo para presentar el plan de negocio cerró el 27 de setiembre de 2026; ya cerró.",
        "Financia planes de negocio con hasta 350 mil soles y un fondo total de 9 millones de soles.",
        "El registro fue en línea y los planes se presentaron por SIPROCOMPITE.",
        "Consulte las bases y la fuente oficial en esta aplicación."
      ],
      "lista": [
        "Requisitos de la convocatoria PROCOMPITE Puno 2026.",
        "Primero: personería jurídica del AEO y representante legal con poder vigente.",
        "Segundo: cuenta del AEO registrada en PRODUCE VIRTUAL.",
        "Tercero: ficha RUC y declaraciones juradas de los Anexos 02 al 04.",
        "Cuarto: DNI de los miembros del AEO.",
        "Quinto: poder del representante legal con antigüedad máxima de 30 días.",
        "Sexto: plan de negocio registrado en SIPROCOMPITE dentro del plazo.",
        "Séptimo: categoría A, al menos 10 miembros; categoría B, al menos 1 año de existencia.",
        "Octavo: contrapartida del 20 por ciento en categoría A, con 5 por ciento monetaria; y del 30 por ciento en categoría B, con 10 por ciento monetaria.",
        "Noveno: resolución de licencia o carné de CONADIS, de corresponder.",
        "Décimo: no estar inhabilitado ni ser deudor alimentario moroso."
      ]
    },
    {
      "id": "becas-psea-inia-2026",
      "numero": "BECAS PSEA 2026",
      "titulo": "Becas de formación y acreditación para Proveedores del Servicio de Extensión Agropecuaria (PSEA) 2026",
      "entidad": "MIDAGRI · INIA – PRED",
      "lugar": "Postulación virtual por correo de la agencia agraria; en Puno, EEA Illpa (Paucarcolla)",
      "inicio": "2026-10-07",
      "cierre": "2026-10-13",
      "monto": "510 becas integrales en 12 cursos; 90 becas para Puno (50 en quinua y 40 en rebaño mixto ovino–alpaca)",
      "referencia": "Convocatoria N.° 01-2026-BECASPEA-PRED-INIA",
      "fuente": "https://www.gob.pe/institucion/inia/noticias/1452275-inia-lanza-concurso-de-becas-de-formacion-y-acreditacion-para-profesionales-y-tecnicos-agropecuarios",
      "fuentes": [
        {
          "titulo": "Nota oficial del lanzamiento (gob.pe)",
          "url": "https://www.gob.pe/institucion/inia/noticias/1452275-inia-lanza-concurso-de-becas-de-formacion-y-acreditacion-para-profesionales-y-tecnicos-agropecuarios"
        },
        {
          "titulo": "Bases Integradas v2.0 (gob.pe)",
          "url": "https://www.gob.pe/institucion/inia/informes-publicaciones/8691299-convocatoria-n-01-2026-becaspea-pred-inia-bases-integradas"
        },
        {
          "titulo": "Portal del INIA (gob.pe)",
          "url": "https://www.gob.pe/inia"
        }
      ],
      "nota": "Postulación virtual del 6 al 13 de octubre de 2026; resultados el 19 de octubre. Fase virtual del 2 al 6 de noviembre y fase presencial desde el 16 de noviembre de 2026.",
      "requisitos": [
        {
          "id": "req1",
          "nombre": "Persona natural peruana o extranjera residente en el país."
        },
        {
          "id": "req2",
          "nombre": "Bachiller o título en ciencias agrarias, Medicina Veterinaria o Ciencias Biológicas inscrito en SUNEDU, o bachiller/técnico en producción agropecuaria y afines."
        },
        {
          "id": "req3",
          "nombre": "Al menos 2 años de experiencia en extensión agropecuaria."
        },
        {
          "id": "req4",
          "nombre": "Experiencia en el cultivo o crianza priorizada de la sede."
        },
        {
          "id": "req5",
          "nombre": "Formación complementaria de al menos 9 horas en temas afines."
        },
        {
          "id": "req6",
          "nombre": "Usuario con competencias digitales básicas (C2) y dominio del español."
        },
        {
          "id": "req7",
          "nombre": "Sin antecedentes penales ni judiciales."
        },
        {
          "id": "req8",
          "nombre": "No estar inhabilitado para contratar con el Estado ni ser deudor alimentario moroso (REDAM)."
        },
        {
          "id": "req9",
          "nombre": "Compromiso de participar en las fases virtual y presencial."
        },
        {
          "id": "req10",
          "nombre": "Anexos 1–5 en PDF, uno por archivo de hasta 10 MB, enviados al correo departamental."
        }
      ],
      "aviso": [
        "Convocatoria de Becas PSEA 2026, del INIA del MIDAGRI.",
        "La postulación virtual cerró el 13 de octubre de 2026; el plazo ya cerró.",
        "Ofrece 510 becas en 12 cursos; 90 becas son para Puno, en la Estación Experimental Illpa.",
        "La formación es gratuita, con fase virtual y fase presencial.",
        "Revise los requisitos y la fuente oficial en esta aplicación."
      ],
      "lista": [
        "Requisitos de la convocatoria Becas PSEA 2026.",
        "Primero: persona natural peruana o extranjera residente en el país.",
        "Segundo: bachiller o título en ciencias agrarias, Medicina Veterinaria o Ciencias Biológicas inscrito en SUNEDU, o bachiller o técnico en producción agropecuaria y afines.",
        "Tercero: al menos 2 años de experiencia en extensión agropecuaria.",
        "Cuarto: experiencia en el cultivo o crianza priorizada de la sede.",
        "Quinto: formación complementaria de al menos 9 horas en temas afines.",
        "Sexto: competencias digitales básicas, nivel C2, y dominio del español.",
        "Séptimo: no tener antecedentes penales ni judiciales.",
        "Octavo: no estar inhabilitado para contratar con el Estado ni ser deudor alimentario moroso.",
        "Noveno: compromiso de participar en las fases virtual y presencial.",
        "Décimo: anexos 1 al 5 en PDF, uno por archivo de hasta 10 megabytes, enviados al correo departamental."
      ]
    },
    {
      "id": "procompite-carabaya-2026",
      "numero": "PROCOMPITE CARABAYA 2026",
      "titulo": "PROCOMPITE Carabaya 2026",
      "entidad": "Municipalidad Provincial de Carabaya · Macusani",
      "lugar": "SIPROCOMPITE y mesa de partes de la Municipalidad Provincial de Carabaya (Plaza 28 de Julio N.° 401, Macusani)",
      "inicio": "2026-05-28",
      "cierre": "2026-06-22",
      "monto": "S/ 650 000 en total; por plan: Cat. A S/ 80 000–160 000 y Cat. B S/ 80 000–350 000",
      "referencia": "R.A. N.° 178-2026-MPC-M/A",
      "fuente": "https://www.gob.pe/institucion/municarabaya/informes-publicaciones/8191538-bases-del-proceso-concursable-procompite-carabaya-2026",
      "fuentes": [
        {
          "titulo": "Ficha oficial de las bases (gob.pe)",
          "url": "https://www.gob.pe/institucion/municarabaya/informes-publicaciones/8191538-bases-del-proceso-concursable-procompite-carabaya-2026"
        },
        {
          "titulo": "Bases PROCOMPITE Carabaya 2026 (PDF oficial)",
          "url": "https://cdn.www.gob.pe/uploads/document/file/10051879/8191538-bases-procompite-carabaya-2026.pdf"
        },
        {
          "titulo": "Cronograma del proceso concursable (PDF oficial)",
          "url": "https://cdn.www.gob.pe/uploads/document/file/10051880/8191538-cronograma-del-proceso-concursable-procompite-carabaya-2026.pdf"
        },
        {
          "titulo": "Resolución de Alcaldía N.° 178-2026-MPC-M/A (PDF oficial)",
          "url": "https://cdn.www.gob.pe/uploads/document/file/10051878/8191538-resolucion-de-alcaldia-n-178-2026-mpc-m-a.pdf"
        }
      ],
      "nota": "Registro del 28 de mayo al 3 de junio de 2026; presentación del plan de negocio del 12 al 22 de junio de 2026; resolución de ganadores el 16 de julio de 2026.",
      "requisitos": [
        {
          "id": "req1",
          "nombre": "Vigencia de poder del representante legal con antigüedad no mayor a 30 días."
        },
        {
          "id": "req2",
          "nombre": "Declaración jurada de trabajo conjunto y aporte del AEO."
        },
        {
          "id": "req3",
          "nombre": "Declaración jurada de antecedentes del representante legal."
        },
        {
          "id": "req4",
          "nombre": "DNI de los miembros del AEO."
        },
        {
          "id": "req5",
          "nombre": "RUC activo y habido; socios y directivos sin calificación «A Pérdida» ni más del 20 % en esa condición."
        },
        {
          "id": "req6",
          "nombre": "Opinión favorable si el AEO fue beneficiario de PROCOMPITE (de corresponder)."
        },
        {
          "id": "req7",
          "nombre": "Resolución o carné de CONADIS (de corresponder)."
        },
        {
          "id": "req8",
          "nombre": "Plan de negocio registrado en SIPROCOMPITE del 12 al 22 de junio de 2026."
        },
        {
          "id": "req9",
          "nombre": "Cat. A: al menos 10 miembros; Cat. B: al menos 2 miembros y 1 año inscrito en RR.PP."
        },
        {
          "id": "req10",
          "nombre": "Contrapartida: Cat. A 20 % (5 % monetaria); Cat. B 30 % (10 % monetaria)."
        },
        {
          "id": "req11",
          "nombre": "Mínimo 3 cotizaciones a nombre de la Municipalidad con antigüedad máxima de 30 días."
        },
        {
          "id": "req12",
          "nombre": "Documentos del plan foliados y visados (Formato N.° 10, TDR, estatutos y sustentos)."
        }
      ],
      "aviso": [
        "Convocatoria PROCOMPITE Carabaya 2026, de la Municipalidad Provincial de Carabaya.",
        "El plazo para presentar el plan de negocio cerró el 22 de junio de 2026; ya cerró.",
        "Financia planes de negocio con hasta 350 mil soles y un fondo total de 650 mil soles.",
        "La presentación fue en SIPROCOMPITE y en la mesa de partes de la municipalidad, en Macusani.",
        "Consulte las bases y la fuente oficial en esta aplicación."
      ],
      "lista": [
        "Requisitos de la convocatoria PROCOMPITE Carabaya 2026.",
        "Primero: vigencia de poder del representante legal con antigüedad no mayor a 30 días.",
        "Segundo: declaración jurada de trabajo conjunto y aporte del AEO.",
        "Tercero: declaración jurada de antecedentes del representante legal.",
        "Cuarto: DNI de los miembros del AEO.",
        "Quinto: RUC activo y habido; socios y directivos sin calificación A Pérdida ni más del 20 por ciento en esa condición.",
        "Sexto: opinión favorable si el AEO fue beneficiario de PROCOMPITE, de corresponder.",
        "Séptimo: resolución o carné de CONADIS, de corresponder.",
        "Octavo: plan de negocio registrado en SIPROCOMPITE del 12 al 22 de junio de 2026.",
        "Noveno: categoría A, al menos 10 miembros; categoría B, al menos 2 miembros y 1 año inscrito en registros públicos.",
        "Décimo: contrapartida del 20 por ciento en categoría A, con 5 por ciento monetaria; y del 30 por ciento en categoría B, con 10 por ciento monetaria.",
        "Décimo primero: mínimo 3 cotizaciones a nombre de la Municipalidad con antigüedad máxima de 30 días.",
        "Décimo segundo: documentos del plan foliados y visados, formato 10, términos de referencia, estatutos y sustentos."
      ]
    }
  ]
};

  const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
  const DIAS = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
  const MESES_CORTOS = ["ENE", "FEB", "MAR", "ABR", "MAY", "JUN", "JUL", "AGO", "SEP", "OCT", "NOV", "DIC"];

  I27.fechaISOValida = function (iso) {
    if (typeof iso !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return false;
    const [a, m, d] = iso.split("-").map(Number);
    if (m < 1 || m > 12 || d < 1 || d > 31) return false;
    const f = new Date(a, m - 1, d);
    return f.getFullYear() === a && f.getMonth() === m - 1 && f.getDate() === d;
  };

  /** Fecha de hoy en formato AAAA-MM-DD según el reloj local. */
  I27.hoyISO = function () {
    const f = new Date();
    const p = function (n) { return String(n).padStart(2, "0"); };
    return f.getFullYear() + "-" + p(f.getMonth() + 1) + "-" + p(f.getDate());
  };

  /** "2026-03-13" -> "13 de marzo de 2026" */
  I27.fechaLarga = function (iso) {
    const [a, m, d] = String(iso).split("-").map(Number);
    return d + " de " + MESES[m - 1] + " de " + a;
  };

  /** "2026-03-13" -> "viernes 13 de marzo" (para el aviso hablado) */
  I27.fechaConDia = function (iso) {
    const [a, m, d] = String(iso).split("-").map(Number);
    const f = new Date(a, m - 1, d);
    return DIAS[f.getDay()] + " " + d + " de " + MESES[m - 1];
  };

  /** Días desde hoy (0 = hoy) hasta la fecha ISO indicada; negativo si ya pasó. */
  I27.diasHasta = function (iso) {
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);
    const [a, m, d] = String(iso).split("-").map(Number);
    const f = new Date(a, m - 1, d);
    return Math.round((f - hoy) / 86400000);
  };

  /**
   * Estado real de la convocatoria según la fecha de hoy:
   * "proxima" | "abierta" | "cierra-hoy" | "cerrada".
   */
  I27.estadoConv = function (conv) {
    if (!conv) return "cerrada";
    const hCierre = I27.diasHasta(conv.cierre);
    const hInicio = I27.diasHasta(conv.inicio || conv.cierre);
    if (hCierre < 0) return "cerrada";
    if (hInicio > 0) return "proxima";
    if (hCierre === 0) return "cierra-hoy";
    return "abierta";
  };

  I27.textoDias = function (iso) {
    const n = I27.diasHasta(iso);
    if (n > 1) return "Faltan " + n + " días";
    if (n === 1) return "Falta 1 día";
    if (n === 0) return "Cierra hoy";
    return "Cerró el " + I27.fechaLarga(iso);
  };

  I27.textoInicio = function (iso) {
    const n = I27.diasHasta(iso);
    if (n > 1) return "Abre en " + n + " días";
    if (n === 1) return "Abre mañana";
    if (n === 0) return "Abre hoy";
    return "Abrió el " + I27.fechaLarga(iso);
  };

  /** "2026-03-13" -> { dia: "13", mes: "marzo", mesCorto: "MAR", anio: "2026" } */
  I27.partesFecha = function (iso) {
    const [a, m, d] = String(iso).split("-").map(Number);
    return { dia: String(d), mes: MESES[m - 1], mesCorto: MESES_CORTOS[m - 1], anio: String(a) };
  };

  I27.fechaHoraCorta = function (valor) {
    const f = valor ? new Date(valor) : new Date();
    if (isNaN(f.getTime())) return String(valor || "");
    const p = function (n) { return String(n).padStart(2, "0"); };
    return p(f.getDate()) + "/" + p(f.getMonth() + 1) + "/" + f.getFullYear() + ", " + p(f.getHours()) + ":" + p(f.getMinutes());
  };

  I27.escapar = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };

  /** Devuelve la URL si es http o https válida; si no, "". */
  I27.urlSegura = function (url) {
    try {
      const u = new URL(String(url));
      return u.protocol === "http:" || u.protocol === "https:" ? u.href : "";
    } catch (e) { return ""; }
  };

  I27.hostDe = function (url) {
    try { return new URL(String(url)).host.replace(/^www\./, ""); } catch (e) { return ""; }
  };

  /**
   * Valida un catálogo recibido (de la red o de un archivo) y lo normaliza.
   * origenPorDefecto: "red" o "archivo" (un archivo nunca se marca como "oficial").
   * Devuelve { ok: true, catalogo } o { ok: false, error } en lenguaje llano.
   */
  I27.validarCatalogo = function (obj, origenPorDefecto) {
    if (!obj || typeof obj !== "object" || Array.isArray(obj)) return { ok: false, error: "El archivo no contiene un catálogo válido." };
    const version = Number(obj.version);
    if (!Number.isInteger(version) || version < 1) return { ok: false, error: "El catálogo no indica su versión (un número entero mayor que cero)." };
    if (!Array.isArray(obj.convocatorias) || obj.convocatorias.length === 0) return { ok: false, error: "El catálogo no contiene convocatorias." };
    const vistos = new Set();
    const convs = [];
    const texto = function (v) { return typeof v === "string" ? v.trim() : ""; };
    const listaTexto = function (arr) { return Array.isArray(arr) ? arr.map(texto).filter(Boolean) : []; };

    for (let i = 0; i < obj.convocatorias.length; i++) {
      const c = obj.convocatorias[i];
      const n = i + 1;
      if (!c || typeof c !== "object" || Array.isArray(c)) return { ok: false, error: "La convocatoria " + n + " no tiene datos válidos." };
      const id = texto(c.id);
      if (!id) return { ok: false, error: "La convocatoria " + n + " no tiene un código propio." };
      if (vistos.has(id)) return { ok: false, error: "La convocatoria " + n + " repite el código de otra convocatoria." };
      vistos.add(id);
      const titulo = texto(c.titulo);
      if (!titulo) return { ok: false, error: "La convocatoria " + n + " no tiene título." };
      if (!I27.fechaISOValida(c.inicio)) return { ok: false, error: "La convocatoria «" + titulo + "» tiene una fecha de inicio inválida." };
      if (!I27.fechaISOValida(c.cierre)) return { ok: false, error: "La convocatoria «" + titulo + "» tiene una fecha de cierre inválida. Revise el día, el mes y el año." };
      if (c.cierre < c.inicio) return { ok: false, error: "La convocatoria «" + titulo + "» cierra antes de la fecha de inicio." };
      const entidad = texto(c.entidad);
      const lugar = texto(c.lugar);
      if (!entidad) return { ok: false, error: "La convocatoria «" + titulo + "» no indica la entidad que convoca." };
      if (!lugar) return { ok: false, error: "La convocatoria «" + titulo + "» no indica dónde acudir." };
      if (!Array.isArray(c.requisitos) || c.requisitos.length === 0) return { ok: false, error: "La convocatoria «" + titulo + "» no tiene requisitos." };
      const reqs = [];
      const reqVistos = new Set();
      for (const r of c.requisitos) {
        if (!r || typeof r !== "object") return { ok: false, error: "La convocatoria «" + titulo + "» tiene un requisito incompleto." };
        const rid = texto(r.id);
        const nombre = texto(r.nombre);
        if (!rid || !nombre) return { ok: false, error: "La convocatoria «" + titulo + "» tiene un requisito sin código o sin nombre." };
        if (reqVistos.has(rid)) return { ok: false, error: "La convocatoria «" + titulo + "» repite el código de un requisito." };
        reqVistos.add(rid);
        reqs.push({ id: rid, nombre: nombre });
      }
      const aviso = listaTexto(c.aviso);
      const lista = listaTexto(c.lista);
      if (!aviso.length) return { ok: false, error: "La convocatoria «" + titulo + "» no trae el texto del aviso hablado." };
      if (!lista.length) return { ok: false, error: "La convocatoria «" + titulo + "» no trae el texto de la lista hablada." };
      const fuente = I27.urlSegura(texto(c.fuente));
      if (!fuente) return { ok: false, error: "La convocatoria «" + titulo + "» no indica una fuente oficial válida (dirección http o https)." };
      let fuentes = [];
      if (Array.isArray(c.fuentes)) {
        for (const f of c.fuentes) {
          if (!f || typeof f !== "object") return { ok: false, error: "La convocatoria «" + titulo + "» tiene una fuente incompleta." };
          const ft = texto(f.titulo);
          const fu = I27.urlSegura(texto(f.url));
          if (!ft || !fu) return { ok: false, error: "La convocatoria «" + titulo + "» tiene una fuente sin título o con dirección inválida." };
          fuentes.push({ titulo: ft, url: fu });
        }
      }
      convs.push({
        id: id,
        numero: texto(c.numero) || id,
        titulo: titulo,
        entidad: entidad,
        lugar: lugar,
        inicio: c.inicio,
        cierre: c.cierre,
        monto: texto(c.monto),
        referencia: texto(c.referencia),
        fuente: fuente,
        fuentes: fuentes,
        nota: texto(c.nota),
        requisitos: reqs,
        aviso: aviso,
        lista: lista
      });
    }

    const origenPedido = texto(obj.origen);
    let origen = "archivo";
    if (origenPorDefecto === "red") origen = "red";
    else if (origenPorDefecto === "archivo") origen = "archivo";
    else if (origenPedido === "red" || origenPedido === "archivo") origen = origenPedido;

    const actualizado = typeof obj.actualizado === "string" && !isNaN(Date.parse(obj.actualizado)) ? obj.actualizado : "";
    return {
      ok: true,
      catalogo: {
        nombre: texto(obj.nombre) || "Catálogo recibido",
        origen: origen,
        version: version,
        generado: I27.fechaISOValida(texto(obj.generado)) ? texto(obj.generado) : "",
        actualizado: actualizado,
        nota: texto(obj.nota),
        convocatorias: convs
      }
    };
  };
})();
