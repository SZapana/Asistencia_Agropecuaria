# Agro Asistente I27 — Sitio web

Versión web clara y sencilla del asistente de requisitos para productores agropecuarios de Puno
(Unidad I–II). Cada cosa está en su propia vista, con rutas separadas y navegación siempre a la
vista: enlaces superiores en escritorio y una barra inferior de cuatro pestañas en el celular:

| Vista | Ruta | Para qué sirve | Pestaña |
|---|---|---|---|
| Cargar convocatoria | `#/inicio` | Escanear el código (simulado) o cargar el archivo de la convocatoria | — |
| Convocatorias vigentes | `#/convocatorias` | Ver las convocatorias con su plazo, lugar y estado | Convocatorias |
| Requisitos | `#/requisitos` · `#/requisitos/c014` | Marcar lo que ya se tiene y ver cuánto falta | Requisitos |
| Escuchar | `#/escuchar/c014/notice` · `#/escuchar/c014/list` | Oír el aviso o la lista de requisitos | Requisitos |
| Cartilla | `#/cartilla/c014` | Vista previa de la hoja A4 para imprimir o guardar | Requisitos |
| Mi avance | `#/avance` | Ver lo marcado, la señal simulada y los controles de demostración | Mi avance |
| Vista de la agencia | `#/agencia` | Ficha del catálogo publicado y bitácora local (solo lectura) | Agencia |

Sitio de demostración académica del curso **Interacción Humano-Computador** (Universidad Nacional
del Altiplano, Puno). Los datos del catálogo son ficticios y no corresponden a convocatorias reales.

## Cómo abrir

No requiere instalación, compilación ni servidor de datos.

- **Doble clic** en `index.html` (funciona con `file://` en Edge/Chrome actuales), o
- servidor local desde esta carpeta:

  ```powershell
  python -m http.server 8081 --bind 127.0.0.1
  # abrir http://127.0.0.1:8081/
  ```

Funciona sin conexión una vez cargada la página. No usa service worker, manifest ni peticiones
externas; tampoco es una PWA instalable.

## Cómo se usa

1. **Inicio (`#/inicio`)** explica cómo llega la convocatoria en tres pasos: código en la
   convocatoria, archivo enviado al celular y sin escribir nada. Dos acciones: «Escanear el código»
   (lectura simulada de 1,6 s + 0,7 s, cancelable al cambiar de vista) y «Cargar desde un archivo»
   (abre el selector de archivos del sistema; no hay campos de escritura ni teclado). La portada
   lleva una foto local de flores de papa y, al pie, los créditos de las seis fotos.
2. **Convocatorias (`#/convocatorias`)** muestra tarjetas tipo póster, una por convocatoria, con una
   foto temática si pertenece al catálogo de ejemplo (las importadas llevan una portada gráfica con
   su número), insignia «N.º 014», título, entidad, «Dónde acudir: <lugar>», bloque de plazo con el
   día en grande, días restantes y una etiqueta de estado con icono y palabra (requisitos completos /
   falta 1 / faltan N). Cada tarjeta lleva a **Requisitos** o al reproductor de **Escuchar aviso**.
3. **Requisitos (`#/requisitos/:id`)** abre con una cabecera índigo y el plazo destacado; debajo, una
   barra de resumen dinámica que nombra lo que falta («Le falta 1 requisito» + «Falta: Copia de RUC»
   / «Requisitos completos») y filas grandes marcables de un toque con casilla, número y píldora
   **OK** o **FALTA** (color + icono + palabra). Las marcas quedan en este celular al instante.
4. **Escuchar (`#/escuchar/:id/notice` o `/list`)** es un reproductor en tarjeta índigo con barras
   animadas al reproducir, duración estimada, barra de avance, tiempo, botón principal grande
   «Escuchar» / «Pausar», botón «Volver a empezar» y la lista de segmentos con la marca «Leyendo
   ahora» en el párrafo activo.
5. **Cartilla (`#/cartilla/:id`)** muestra la hoja A4 con cabecera de marca, requisitos numerados con
   casillas para marcar a mano, fecha límite, «Dónde acudir» y sede. «Imprimir o guardar la hoja»
   imprime solo la hoja.
6. **Mi avance (`#/avance`)** recuerda que todo queda guardado en el celular, abre con una banda
   fotográfica de un campo de quinua en Perú y muestra lo marcado
   por convocatoria, el estado con señal / sin señal (simulado) y los controles de demostración:
   simular sin/con señal, borrar las marcas y, si el catálogo fue importado, restablecer el catálogo
   de ejemplo.
7. **Vista de la agencia (`#/agencia`)** es de solo lectura, abre con una banda fotográfica de
   agricultores golpeando quinua camino a Puno y muestra la convocatoria publicada, la entidad, la
   versión, el origen del catálogo y la bitácora local de hasta 12 eventos.

### Reglas de navegación

- Una ruta desconocida (`#/loquesea`) vuelve a `#/inicio`.
- `#/requisitos/c999` (convocatoria inexistente) vuelve a `#/convocatorias`.
- `#/requisitos`, `#/cartilla` o `#/escuchar` sin código abren la última convocatoria consultada
  o, si no hay, la primera del catálogo.
- El logo de la cabecera lleva a `#/inicio`. «Atrás» desde Escuchar o Cartilla vuelve a
  `#/requisitos/:id`.
- Al cambiar de vista el foco pasa a `#contenido`; la pestaña o enlace activo lleva
  `aria-current="page"`. En escritorio la cabecera muestra cinco enlaces (Inicio, Convocatorias,
  Requisitos, Mi avance y Agencia) y la barra inferior se oculta; en el celular la barra inferior
  ocupa cuatro pestañas: Convocatorias, Requisitos, Mi avance y Agencia.
- El selector de idioma (Castellano / Quechua / Aimara) está en la cabecera y conserva la vista
  actual. En quechua y aimara aparece un aviso coral corto arriba del contenido.

## Carga e importación (sin servidor)

- **Importación directa desde Inicio:** el botón «Cargar desde un archivo» activa el único campo
  del sitio, `#fileImport` (tipo archivo, oculto). El archivo se lee en el propio navegador.
- Límite: **512 KB** y texto UTF-8. Mensajes en lenguaje llano para archivo vacío, archivo mayor a
  512 KB, archivo ilegible y datos inválidos (código propio, título, fecha de cierre, requisitos,
  aviso y lista).
- Si el catálogo es válido se guarda en `ihc.i27.catalogo`, se muestra la etiqueta «Catálogo
  importado» y se abre `#/convocatorias`.
- **Escaneo simulado:** «Escanear el código» no abre la cámara ni lee un código real. Muestra
  «Leyendo el código…», luego «Convocatoria cargada» y carga el catálogo de ejemplo. Si se cambia de
  vista durante la espera, el escaneo se cancela.

## Límites y avisos (importante)

- **Sin backend.** No hay servidor ni envío real de datos. La señal y el envío a la agencia son
  **simulados** y así se indica en «Mi avance», en la bitácora y en los créditos. La interfaz evita
  tecnicismos en pantalla (no aparecen «backend», «servidor», «JSON», «URL», «API» ni
  «localStorage»).
- **Datos de ejemplo.** El catálogo embebido (versión 2: convocatorias ficticias 014, 015 y 016) se
  marca como «Catálogo de ejemplo»; la nota de que es ficticio aparece en Inicio, en la cartilla y en
  los créditos.
- **Quechua y aimara.** No hay traducciones auténticas revisadas por hablantes nativos. Al elegir un
  idioma distinto del castellano se muestra un aviso coral, todo el texto pendiente se muestra en
  castellano con el marcador «¹» (también los datos del catálogo y los encabezados) y
  `<html lang="es">` se mantiene a propósito. Los únicos textos que no se traducen son los nombres
  de los idiomas.
- **Audio.** Se usa la voz del dispositivo mediante `SpeechSynthesis` en castellano; no hay
  grabaciones ni archivos de audio. Si el dispositivo no tiene voz en castellano, el reproductor
  pasa a un modo guiado por tiempo que resalta cada segmento. El aviso del modo de lectura está en
  el propio reproductor.
- **Escaneo de código.** Es una espera simulada, no usa la cámara.
- **Sin service worker ni PWA.** No hay registro de service worker, caché offline ni manifest.
- **Fotos locales con licencia libre.** Seis fotos en `img/` (WebP, recortadas y ajustadas para la
  web) ilustran la portada, las tres convocatorias de ejemplo, Mi avance y la vista de la agencia.
  Son ilustrativas y no corresponden a las convocatorias ficticias; cada una lleva autor, licencia
  y enlace a la fuente en los créditos de Inicio (CC0 1.0 o CC BY-SA 3.0 / 4.0). Los enlaces a
  Wikimedia Commons, StockSnap y Creative Commons son la única salida a sitios externos y solo se
  abren si se pulsan: la página no carga recursos externos. Se usan además las fuentes locales
  Bricolage Grotesque y Manrope y los iconos SVG propios.

## Estructura

```
web/
├── index.html                  Marco común: cabecera índigo, selector de idioma, contenido, barra móvil
├── estilos.css                 Sistema visual «Sol y tierra», responsive, foco, movimiento reducido e impresión
├── favicon.svg                 Sello amarillo con palomita sobre tinta índigo
├── js/
│   ├── iconos.js               Iconos SVG de trazo propio + helpers I27.ico / I27.logoHTML
│   ├── datos.js                Catálogo base, fechas, escape y validador del catálogo importado
│   ├── vistas.js               Textos T_ES y vistas HTML de las siete pantallas
│   ├── reproductor.js          Reproductor con SpeechSynthesis + modo guiado por tiempo
│   └── app.js                  Rutas hash, estado, almacenamiento, importación, escaneo y eventos
├── datos/
│   └── convocatorias_v2_ejemplo.json   Catálogo de ejemplo (3 convocatorias) para probar la carga
├── fuentes/
│   ├── bricolage-grotesque-var.woff2   Bricolage Grotesque variable (SIL Open Font License)
│   └── manrope-var.woff2               Manrope variable 400–800 (SIL Open Font License)
└── img/
    ├── hero-campo.webp         Portada (flores de papa)
    ├── conv-pasto.webp         Convocatoria 014 (colinas con pasto)
    ├── conv-fertilizante.webp  Convocatoria 015 (plantas de papa)
    ├── conv-abono.webp         Convocatoria 016 (flores y hojas)
    ├── avance-quinua.webp      Mi avance (campo de quinua en Perú)
    └── agencia-quinua.webp     Vista de la agencia (quinua camino a Puno)
```

## Almacenamiento local

| Clave | Contenido |
|---|---|
| `ihc.i27.lang` | Idioma elegido (`es`, `qu`, `ay`) |
| `ihc.i27.senal` | Señal simulada (`1` con señal, `0` sin señal) |
| `ihc.i27.catalogo` | Catálogo importado o escaneado; ausente si se usa el de ejemplo |
| `ihc.i27.marcas.<id>` | Marcas de requisitos de cada convocatoria (`req1=1;req2=0;…`) |
| `ihc.i27.bitacora` | Últimos movimientos de la agencia (máximo 12) |

Las marcas iniciales de ejemplo son: convocatoria 014 → req1 y req3 marcados; convocatoria 015 →
req1 y req3 marcados; convocatoria 016 → ninguno. Los controles de demostración de «Mi avance»
permiten simular sin/con señal, **borrar las marcas** (vuelve a los valores iniciales de ejemplo) y
**restablecer el catálogo de ejemplo** cuando se importó otro.

## Formato del JSON de importación

El archivo se valida antes de reemplazar el catálogo (máximo 512 KB, UTF-8). Cada convocatoria
necesita al menos un requisito y frases de aviso y de lista; el validador comprueba fechas reales
(`AAAA-MM-DD`), identificadores únicos y campos obligatorios. Ejemplo mínimo:

```json
{
  "nombre": "Catálogo de ejemplo · versión 3",
  "version": 3,
  "generado": "2026-12-16",
  "nota": "Datos ficticios de demostración.",
  "convocatorias": [
    {
      "id": "c099",
      "numero": "099",
      "titulo": "Riego tecnificado 2027",
      "cierre": "2027-06-30",
      "entidad": "Municipalidad Provincial de Puno",
      "lugar": "Agencia Agraria Puno",
      "requisitos": [
        { "id": "req1", "nombre": "Solicitud firmada" },
        { "id": "req2", "nombre": "Plano de riego" }
      ],
      "aviso": ["Convocatoria 099. Riego tecnificado 2027.", "El plazo cierra el 30 de junio."],
      "lista": ["Requisitos de la convocatoria 099.", "Solicitud firmada.", "Plano de riego."]
    }
  ]
}
```

Para una prueba rápida puede usarse `datos/convocatorias_v2_ejemplo.json` (tres convocatorias).

## Diseño y accesibilidad

- **Concepto «Sol y tierra» (editorial andino contemporáneo):** tinta índigo (`#17123F`) en
  cabecera, héroe, reproductor, panel de agencia y barra inferior; fondo lavanda claro (`#F2F0FA`);
  tarjetas blancas con borde de 2 px y **sombra dura desplazada** (sin desenfoques); amarillo sol
  (`#FFC83D`) para la acción principal y el plazo; turquesa (`#0A756B` / `#19C3AE`) para enlaces,
  acentos y lo completado; coral (`#FF7A59` / `#C9462C`) para lo que falta. Radios de 16 a 28 px.
  Portada con titular grande, foto en arco con sol amarillo, sello «Sin conexión» y una
  mini-tarjeta de muestra OK/FALTA; franja de escalones de color bajo el héroe. Es una identidad
  nueva, sin relación con el prototipo anterior ni con el tema verde anterior.
- **Fotos:** portada en arco dentro del héroe; foto de cabecera en las tres tarjetas de ejemplo;
  bandas fotográficas con pie de crédito en Mi avance y en la vista de la agencia. Todas son
  locales, con ancho y alto declarados, texto alternativo descriptivo (vacío solo en la portada,
  que es decorativa) y carga diferida salvo la portada.
- **Tipografía local:** Bricolage Grotesque variable para títulos y cifras, y Manrope variable
  (400–800) para el texto; ambas alojadas en `fuentes/`. La hoja de la cartilla usa la misma pareja
  para verse igual en pantalla y en papel.
- **Tamaños:** cuerpo 18 px, entradillas 19 px, títulos de 30 a 66 px según el ancho; etiquetas,
  píldoras y créditos entre 12,5 y 16,5 px.
- **Toque:** botones principales de 56 a 64 px; filas de requisitos de 74 px de alto; pestañas
  inferiores de 62 px; botones pequeños y selector de idioma de 48 px como mínimo.
- **Doble codificación:** cada estado usa color + icono + palabra (por ejemplo «OK» con visto y
  «FALTA» con alerta); el plazo se repite con día, mes, fecha completa y días restantes.
- **Una columna en móvil**, sin scroll horizontal desde 320 px; en escritorio la web ocupa todo el
  ancho con composiciones de dos o tres columnas y navegación superior. La barra inferior de cuatro
  pestañas solo aparece por debajo de 900 px.
- **Foco visible:** contorno azul `#1D4ED8` en superficies claras y amarillo `#FFC83D` en cabecera,
  héroe, reproductor y panel de agencia. `prefers-reduced-motion` desactiva animaciones y
  transiciones.
- **Impresión:** `@media print` oculta la app e imprime solo `#printRoot .hoja` en A4 (una página).
- **Sin campos de escritura:** el único control de formulario es `#fileImport` (tipo archivo,
  oculto). No hay `input` de texto, `textarea` ni `contenteditable`.

## Verificación

- Pruebas del rediseño con Edge + Playwright: las siete rutas a 1440, 390 y 360 px sin errores de
  consola ni scroll horizontal; a 320 y 360 px sin desbordes y con todos los controles visibles de
  48 px o más. Se probaron el escaneo simulado, la importación válida e inválida, las marcas
  persistentes, el resumen dinámico, el reproductor (Escuchar / Pausar / Volver a empezar), el
  selector de idioma, los controles de «Mi avance» y la bitácora.
- Auditoría **axe-core 4.14.1**: **0 violaciones** en **30 pantallas** (escritorio 1440 y móvil 390;
  nueve rutas, quechua, sin señal, catálogo importado y error de archivo). El chequeo
  `color-contrast` queda como «incompleto» en fondos con degradado; los pares de color se
  verificaron aparte (≥ 4.5:1 en texto normal y ≥ 3:1 en cifras grandes).
- La cartilla se exportó a PDF A4 de **una sola página** (794 × 1123 px a 96 ppp).
- Las evidencias de esas pruebas (capturas y PDF) se guardan fuera del repositorio.

## Créditos

- **Equipo:** Ramos Castillo Jefry Edinson · Chambilla Chipana Hernan · Zapana Ccari Samuel Antony.
- **Docente:** Ruelas Acero Donia Alizandra.
- **Curso:** Interacción Humano-Computador — Universidad Nacional del Altiplano, Puno, 2026.
- **Tipografías:** Bricolage Grotesque y Manrope (SIL Open Font License), servidas en local desde
  `fuentes/`.
- **Iconografía:** iconos SVG de trazo propio; el icono de la app y el favicon son un sello amarillo
  con palomita sobre tinta índigo y un punto turquesa.
- **Fotografías** (locales en `img/`, recortadas y convertidas a WebP; se conservan sus licencias):
  - «Potato Flower on the field» — [Ezhuttukari](https://commons.wikimedia.org/wiki/File:Potato_Flower_on_the_field.jpg), [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) (portada).
  - «Green Hills» — [Matt Bango](https://stocksnap.io/photo/green-hills-ZHEWN9GFT7), [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) (Convocatoria 014).
  - «Potato plantations in Phobjikha» — [Phuentsho](https://commons.wikimedia.org/wiki/File:Potato_plantations_in_Phobjikha.jpg), [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) (Convocatoria 015).
  - «Melochia corchorifolia by kadavoor» — [Jeevan Jose](https://commons.wikimedia.org/wiki/File:Melochia_corchorifolia_by_kadavoor.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) (Convocatoria 016).
  - «Peru Chenopodium quinoa» — [Crops for the Future](https://commons.wikimedia.org/wiki/File:Peru_Chenopodium_quinoa.jpg), [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) (Mi avance).
  - «Camino a Puno golpeando quinoa» — [Michael Hermann](https://commons.wikimedia.org/wiki/File:Camino_a_Puno_Golpeando_quinoa.JPG), [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) (Vista de la agencia).
