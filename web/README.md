# Agro Asistente I27 — PWA de Asistencia Agropecuaria

Aplicación web instalable (**PWA**) para productores agropecuarios de Puno: reúne convocatorias
oficiales verificadas, deja marcar los requisitos que ya se tienen, lee en voz alta el aviso y la
lista, y genera una cartilla A4 para imprimir. Funciona sin conexión y sin escribir nada.

Trabajo académico del curso **Interacción Humano-Computador** (Universidad Nacional del Altiplano,
Puno, 2026). El entregable vigente es esta PWA; reemplaza al APK de demostración anterior.

## Pantallas y rutas

| Vista | Ruta | Para qué sirve | Pestaña |
|---|---|---|---|
| Inicio | `#/inicio` | Escanear el QR con la cámara o una imagen, cargar un archivo y ver el estado del catálogo | — |
| Convocatorias | `#/convocatorias` | Tarjetas con estado del plazo, fechas, monto, referencia y fuente oficial | Convocatorias |
| Requisitos | `#/requisitos` · `#/requisitos/eemri-2026` | Marcar lo que ya se tiene y ver cuánto falta | Requisitos |
| Escuchar | `#/escuchar/eemri-2026/notice` · `/list` | Oír el aviso o la lista de requisitos | Requisitos |
| Cartilla | `#/cartilla/eemri-2026` | Hoja A4 (una página) para imprimir o guardar en PDF | Requisitos |
| Mi avance | `#/avance` | Ver lo marcado, la señal real, compartir/copiar/descargar el avance y actualizar en línea | Mi avance |
| Agencia | `#/agencia` | Ficha del catálogo, fuentes oficiales y bitácora local (solo lectura) | Agencia |

Códigos del catálogo oficial: `eemri-2026`, `procompite-puno-2026`, `becas-psea-inia-2026`,
`procompite-carabaya-2026`.

## Cómo abrir

- **PWA completa (instalable y sin conexión):** servir la carpeta `web/` por **HTTPS** o en
  **localhost**:

  ```powershell
  cd web
  python -m http.server 8081 --bind 127.0.0.1
  # abrir http://127.0.0.1:8081/ en Edge o Chrome
  ```

  Al cargar se registra `sw.js` (alcance `./`) y se guarda el armazón en caché. Si el navegador
  ofrece `beforeinstallprompt`, aparece el botón «Instalar aplicación»; si no, la app explica cómo
  instalarla desde el menú. En publicación real basta cualquier alojamiento estático con HTTPS
  (GitHub Pages aún no está activado en este repositorio).
- **Como página suelta (`file://`):** doble clic en `index.html`. Funciona el catálogo, las
  marcas, la voz, la cartilla, el escaneo de una imagen QR, la carga de `.json` y la actualización
  en línea. No hay service worker ni instalación (la app lo explica), y la cámara depende del
  navegador.

## Funciones reales (sin simulación)

### Catálogo oficial y estado del plazo

- Catálogo embebido en `js/datos.js` (`I27.CATALOGO_BASE`), generado a partir de
  `datos/catalogo.json`: **4 convocatorias oficiales verificadas al 17 de diciembre de 2026** en
  portales gob.pe. Cada una lleva `inicio` y `cierre` reales, `entidad`, `lugar`, `referencia`,
  `monto`, `nota`, `fuente` (obligatoria) y `fuentes[]` (enlaces adicionales).
- El estado se calcula con la fecha real del dispositivo: **Abierta** / **Cierra hoy** /
  **Cerrada** / **Aún no abre**. Al corte (17 dic 2026) las cuatro figuran **Cerrada** con su
  fecha y fuente: no se encontró una convocatoria oficial abierta verificable.
- Origen visible en la interfaz: «Datos oficiales» (copia embebida), «Actualizado en línea» o
  «Cargado desde archivo». El encabezado ya no promete convocatorias «vigentes».

### Actualización en línea

- Fuente: `https://raw.githubusercontent.com/SZapana/Asistencia_Agropecuaria/main/web/datos/catalogo.json`
  (`fetch` con `cache: "no-store"`). El service worker no intercepta peticiones a otros orígenes.
- Se ejecuta al pulsar «Buscar actualización en línea», en silencio 500 ms después de abrir si hay
  conexión y al recuperar la conexión. Se compara `version` + `convocatorias`; si cambia, se
  guarda en `ihc.i27.catalogo` y se repinta la vista; si no cambia, se informa «Al día».
- Si falla la red o el JSON no es válido, se muestra el motivo y **se conserva** el catálogo
  guardado. Mientras está sin conexión se indica que se usa el catálogo guardado.

### Escaneo QR real

- **Cámara:** `getUserMedia` (cámara trasera si existe) + `jsQR` local sobre un `<canvas>` cada
  200 ms (máx. 720 px de lado). Requiere contexto seguro (https o localhost). Botón «Detener
  cámara»; la cámara se apaga al leer un código, al cambiar de vista y al cerrar la página.
  Permiso denegado, cámara ausente o contexto no seguro se explican en lenguaje llano.
- **Respaldo por imagen:** `<input id="qrImage" type="file" accept="image/*">`; decodifica la
  imagen (intenta también invertida) y alimenta el mismo intérprete de códigos.
- **Qué se lee:**
  - catálogo JSON completo (o una convocatoria suelta con `titulo` y `cierre`): se valida y se
    guarda con origen «archivo»;
  - enlace interno (`https://<host>/.../#/requisitos/...`): navega a esa ruta (valida que la
    convocatoria exista en el catálogo guardado);
  - URL del catálogo (`raw.githubusercontent.com/.../web/datos/catalogo.json`, la misma ruta en
    el origen o en `file://`): lo descarga y actualiza con origen «red»;
  - otro enlace `http(s)`: se muestra como enlace abierto en pestaña nueva
    (`rel="noopener noreferrer"`, solo `http`/`https`);
  - cualquier otra cosa: aviso «no contiene una convocatoria ni un enlace válido».

### Importar un archivo `.json`

- `<input id="fileImport" type="file" accept=".json,application/json">`, lectura local UTF-8,
  máximo **512 KB**. Mensajes claros para archivo vacío, demasiado grande, ilegible o inválido.
- El validador (`I27.validarCatalogo`) exige versión entera ≥ 1, al menos una convocatoria, `id`
  único, `titulo`, fechas `AAAA-MM-DD` reales con `cierre >= inicio`, `entidad`, `lugar`, al menos
  un requisito con `id` único y `nombre`, textos no vacíos de `aviso` y `lista`, y `fuente`
  http/https válida; normaliza `fuentes[]` opcional. Un archivo importado nunca se marca como
  «oficial» sino como «Cargado desde archivo».

### Mi avance: marcar, compartir, señal

- Marcar un requisito lo guarda al instante en `ihc.i27.marcas.<id>` y registra el evento en la
  bitácora; el resumen, el chip y la tarjeta se repintan.
- «Compartir mi avance» usa `navigator.share` con un resumen de texto real; si no está disponible
  (o falla), copia el resumen con `navigator.clipboard` o, si tampoco, descarga
  `mi-avance-asistencia-agropecuaria.txt`. Nunca se envía nada a un servidor.
- La señal es real: `navigator.onLine` y eventos `online` / `offline`; se informa el estado y se
  registra en la bitácora.
- Bitácora local: máximo 12 eventos reales (marcas, QR leído, catálogo actualizado o importado,
  conexión, compartir/copiar/descargar). Empieza vacía; no hay eventos ficticios.

### PWA

- `manifest.webmanifest`: `name` «Asistencia Agropecuaria», `short_name` «Agro I27»,
  `start_url` `./index.html`, `scope` `./`, `display` `standalone`, colores `#0C4A38` y `#F6F6F0`,
  iconos PNG 192 y 512, más máscara 512.
- `sw.js` (versión `v4-2026-12-17`): precarga el armazón (HTML, CSS, JS, fuentes, fotos, iconos,
  `js/vendor/jsQR.js` y `datos/catalogo.json`); navegación «red primero» con respaldo en
  `index.html`; recursos del mismo origen «caché primero»; limpia cachés `i27-*` anteriores.
  **Al cambiar archivos del armazón, suba `VERSION` en `sw.js`** para renovar la caché.
- Instalación: `beforeinstallprompt` → botón «Instalar aplicación»; `appinstalled` y
  `display-mode: standalone` → estado instalado. En `file://` o sin HTTPS se explica que abierta
  así funciona como página web.

### Escuchar (voz del dispositivo)

`js/reproductor.js` usa `SpeechSynthesis` en castellano (prefiere `es-PE`; si no hay, otra voz
`es-*`). Sin voz en castellano instalada, o si la voz no responde a tiempo, pasa a **modo guiado**
a ritmo de lectura y lo explica en el propio reproductor. No hay grabaciones de audio. En quechua
o aimara el texto leído es el castellano marcado como pendiente.

### Idiomas

Selector Castellano / Quechua / Aimara en la cabecera; se guarda en `ihc.i27.lang`. Quechua y
aimara no tienen traducción revisada por hablantes nativos: se muestra un aviso coral, todo el
texto pendiente (incluidos los datos del catálogo) sale en castellano dentro de `<em>` con el
marcador «¹» y `<html lang="es">` se mantiene a propósito. No se inventan palabras.

## Estructura

```
web/
├── index.html                  Marco común: cabecera, selector de idioma, contenido, barra móvil e iconos
├── estilos.css                 Sistema visual «Campo claro», responsive, foco, movimiento reducido e impresión
├── manifest.webmanifest        Manifest de la PWA
├── sw.js                       Service worker (armazón sin conexión, versión de caché)
├── favicon.svg                 Hoja verde bosque con dos hojas (menta y verde claro)
├── iconos/
│   ├── icon-192.png            Icono de la app (192)
│   ├── icon-512.png            Icono de la app (512)
│   ├── icon-maskable-512.png   Icono adaptable (512, zona segura)
│   └── apple-touch-icon.png    Icono para iOS
├── js/
│   ├── iconos.js               Iconos SVG de trazo propio + helpers I27.ico / I27.logoHTML
│   ├── datos.js                Catálogo base embebido, fechas, escape, URL seguras y validador
│   ├── vistas.js               Textos T_ES (quechua/aimara pendientes) y vistas HTML
│   ├── reproductor.js          SpeechSynthesis + modo guiado
│   ├── vendor/jsQR.js          jsQR 1.4.0 (Apache-2.0), lector de códigos QR local
│   └── app.js                  Rutas, estado, almacenamiento, actualización, QR, PWA y eventos
├── datos/
│   └── catalogo.json           Catálogo oficial verificado (versión 3, 4 convocatorias, fuentes)
├── fuentes/
│   ├── bricolage-grotesque-var.woff2
│   └── manrope-var.woff2
└── img/
    ├── hero-campo.webp         Portada y tarjeta de PROCOMPITE Carabaya
    ├── conv-pasto.webp         Tarjeta de PROCOMPITE Puno
    ├── conv-fertilizante.webp  Tarjeta de EEMRI
    ├── conv-abono.webp         Tarjeta de BECAS PSEA
    ├── avance-quinua.webp      Mi avance
    └── agencia-quinua.webp     Agencia
```

`datos/catalogo.json` y la copia embebida `I27.CATALOGO_BASE` de `js/datos.js` deben mantenerse
iguales: si se actualiza el catálogo, se edita el JSON y se regenera `js/datos.js`; después se
sube `VERSION` en `sw.js`.

## Almacenamiento local

| Clave | Contenido |
|---|---|
| `ihc.i27.lang` | Idioma elegido (`es`, `qu`, `ay`) |
| `ihc.i27.catalogo` | Catálogo actualizado en línea o importado (JSON); ausente si se usa la copia oficial embebida |
| `ihc.i27.marcas.<id>` | Marcas de requisitos por convocatoria (`req1=1;req2=0;…`); sin valores iniciales ficticios |
| `ihc.i27.bitacora` | Últimos eventos reales de este dispositivo (máximo 12) |

Las claves antiguas de la demostración (`ihc.i27.senal`) se ignoran. No hay cuentas ni envío de
datos.

## Formato del catálogo JSON

El archivo se valida antes de reemplazar el catálogo (máximo 512 KB, UTF-8). Ejemplo de formato
(catálogo de prueba):

```json
{
  "nombre": "Catálogo de prueba",
  "version": 1,
  "generado": "2026-12-17",
  "nota": "Ejemplo solo para probar la importación.",
  "convocatorias": [
    {
      "id": "prueba-2027",
      "numero": "PRUEBA 2027",
      "titulo": "Convocatoria de prueba 2027",
      "entidad": "Entidad de prueba",
      "lugar": "Oficina de prueba",
      "inicio": "2027-01-10",
      "cierre": "2027-02-28",
      "monto": "Opcional",
      "referencia": "Opcional",
      "fuente": "https://www.gob.pe/",
      "fuentes": [{ "titulo": "Portal oficial", "url": "https://www.gob.pe/" }],
      "nota": "Opcional",
      "requisitos": [
        { "id": "req1", "nombre": "Requisito de prueba uno" },
        { "id": "req2", "nombre": "Requisito de prueba dos" }
      ],
      "aviso": ["Aviso hablado de prueba."],
      "lista": ["Lista hablada de prueba.", "Requisito de prueba uno."]
    }
  ]
}
```

- Obligatorios: `version`, `convocatorias`, y por convocatoria `id`, `titulo`, `inicio`,
  `cierre`, `entidad`, `lugar`, `requisitos[]` (con `id` y `nombre`), `aviso[]`, `lista[]` y
  `fuente` (http/https).
- Opcionales: `nombre`, `generado`, `nota`; por convocatoria `numero`, `monto`, `referencia`,
  `nota`, `fuentes[]`.

## Diseño y accesibilidad

- **Sistema visual «Campo claro»:** fondo crema (`#F6F6F0`) con halos suaves de menta y arena,
  tarjetas blancas con radios de 24 a 28 px y sombras suaves; verde bosque (`#0C4A38` / `#093B2D`)
  para botones principales, bandas y cabecera; verde (`#167A58`) para resaltes; menta (`#E6F1E9`) y
  arena (`#F7F0E2`) en fondos, chips y etiquetas; tinta (`#14201A`) y verde grisáceo (`#4B5B52`)
  en el texto. Botones, chips y estados en forma de píldora; fotos en marcos orgánicos.
- **Tipografías locales:** Bricolage Grotesque (títulos y cifras) y Manrope 400–800 (texto), en
  `fuentes/`. La cartilla usa la misma pareja.
- **Toque y tamaño:** cuerpo 17 px; botones de 48 a 54 px de alto; filas de requisitos de 62 px
  como mínimo; pestañas inferiores de 56 px; todos los controles visibles miden 48 × 48 px o más.
- **Doble codificación:** cada estado usa color + icono + palabra, y el plazo se muestra con día,
  fechas completas y días restantes.
- **Responsive:** una columna en móvil, sin scroll horizontal desde 320 px; navegación superior
  desde 960 px y barra inferior de cuatro pestañas por debajo.
- **Foco visible** y `prefers-reduced-motion`; al cambiar de vista el foco pasa a `#contenido` y
  la pestaña o enlace activo lleva `aria-current="page"`.
- **Impresión:** `@media print` imprime solo `#printRoot .hoja`, en A4 y en **una página**, sin
  botones ni menús (ajustada para los 12 requisitos más largos).
- **Sin campos de escritura:** no hay `input` de texto, `textarea` ni `contenteditable`; solo
  `#fileImport` (`.json`) e `#qrImage` (`image/*`), ocultos y activados por botón, más `#qrCanvas`.

## Límites y avisos (importante)

- **Datos oficiales verificados al 17 dic 2026.** Las cuatro convocatorias existen en portales
  gob.pe y están enlazadas; a esa fecha todas figuraban cerradas. La app no inventa convocatorias
  abiertas: muestra «Cerrada» con fechas y fuente reales.
- **GitHub Pages no está activado.** El catálogo se publica por `raw.githubusercontent.com`; para
  instalar la PWA y usar el modo sin conexión hay que servir `web/` por HTTPS o localhost.
- **Cámara solo en contexto seguro** (https o localhost) y con permiso del usuario. En `file://`,
  sin permiso o sin cámara se indica y quedan «Escanear una imagen» y «Cargar desde un archivo».
- **Quechua y aimara pendientes** de revisión con hablantes nativos (marcador «¹» y aviso).
- **Sin backend**: no hay servidor propio, cuentas ni envío de datos; la actualización en línea
  lee un archivo estático del repositorio.
- **Voz**: depende de las voces instaladas en el dispositivo; sin voz en castellano se usa el modo
  guiado.
- **Instalación**: depende del navegador (botón o menú) y exige HTTPS o localhost.
- **Fotos locales con licencia libre:** son ilustrativas, no corresponden a las convocatorias; sus
  créditos aparecen en Inicio. Los enlaces externos (fuentes oficiales, créditos) solo se abren
  si se pulsan; la página no carga recursos de otros orígenes salvo la actualización del catálogo.

## Verificación

- **Edge + Playwright (17 dic 2026):** nueve rutas a 320 px y ocho a 1366 px sin errores de
  consola ni scroll horizontal; todos los controles visibles ≥ 48 × 48 px; **axe-core 4.14.1 con 0
  violaciones** en las vistas probadas (inicio, convocatorias, requisitos, escuchar, cartilla,
  mi avance y agencia, en 320 y 1366 px).
- **Funciones:** marcas persistentes, resumen y chip; bitácora limitada a 12; descargar/copiar/
  compartir avance; voz y modo guiado; cambio y persistencia de idioma con ¹ y aviso; actualizar
  en línea (cambios, «al día», fallo de red); importar `.json` válido, roto, con fechas
  incoherentes, vacío y mayor a 512 KB.
- **QR:** lectura de imágenes (sin QR, catálogo JSON, enlace interno, enlace oficial, URL del
  catálogo con y sin cambios), cámara con dispositivo falso Y4M (lee y detiene), botón «Detener
  cámara» y aviso sin permiso. `file://`: carga, marcas, QR por imagen, actualización en línea y
  aviso honesto de cámara e instalación.
- **PWA:** `Page.getInstallabilityErrors` sin errores; service worker activo controlando la
  página; recarga sin conexión en inicio y en ruta interna; vuelta en línea; instalación simulada
  (aceptar, cancelar, `appinstalled`).
- **Cartilla:** PDF A4 de **una página** en las cuatro convocatorias (595 × 842 pt).
- Las evidencias de estas pruebas se guardaron fuera del repositorio.

## Créditos

- **Equipo:** Ramos Castillo Jefry Edinson · Chambilla Chipana Hernan · Zapana Ccari Samuel Antony.
- **Docente:** Ruelas Acero Donia Alizandra.
- **Curso:** Interacción Humano-Computador — Universidad Nacional del Altiplano, Puno, 2026.
- **Datos:** portales oficiales del Estado peruano (gob.pe); normas y enlaces en
  `datos/catalogo.json` y en cada convocatoria.
- **Tipografías:** Bricolage Grotesque y Manrope (SIL Open Font License), locales en `fuentes/`.
- **Iconografía:** iconos SVG de trazo propio; iconos PNG de la app generados del mismo sello.
- **Lector QR:** jsQR 1.4.0, Copyright (c) Cosmo Wolfe y Jeff Nelson, licencia Apache-2.0
  (`js/vendor/jsQR.js`, con encabezado de licencia).
- **Fotografías** (locales en `img/`, recortadas y convertidas a WebP; se conservan sus licencias):
  - «Potato Flower on the field» — Ezhuttukari, CC BY-SA 3.0 (portada y tarjeta de Carabaya; `hero-campo.webp`).
  - «Green Hills» — Matt Bango, CC0 1.0 (tarjeta de Puno; `conv-pasto.webp`).
  - «Potato plantations in Phobjikha» — Phuentsho, CC BY-SA 3.0 (tarjeta de EEMRI; `conv-fertilizante.webp`).
  - «Melochia corchorifolia by kadavoor» — Jeevan Jose, CC BY-SA 4.0 (tarjeta de BECAS PSEA; `conv-abono.webp`).
  - «Peru Chenopodium quinoa» — Crops for the Future, CC BY-SA 3.0 (Mi avance; `avance-quinua.webp`).
  - «Camino a Puno golpeando quinoa» — Michael Hermann, CC BY-SA 3.0 (Agencia; `agencia-quinua.webp`).
