# Asistencia Agropecuaria (I27)

Aplicación web instalable (**PWA**) para que un productor agropecuario de Puno revise
convocatorias oficiales, marque los requisitos que ya tiene, escuche el aviso y la lista, y se
lleve una cartilla impresa. Funciona sin conexión y sin escribir nada.

Trabajo académico del curso **Interacción Humano-Computador** (Universidad Nacional del Altiplano,
Puno, 2026).

> **Estado al 17 de diciembre de 2026.** El entregable vigente es la PWA de `web/`, con datos
> oficiales verificados. Sustituye al APK de demostración anterior: la carpeta `android/` queda
> solo como antecedente y no forma parte de la entrega ni se recompila. Las cuatro convocatorias
> del catálogo son reales, con norma y fuente oficial; a esa fecha todas figuraban con el plazo
> **cerrado** y la app lo indica con la fecha real.

## Estructura

| Ruta | Qué es |
|---|---|
| `web/` | PWA completa: siete pantallas, manifest, service worker, iconos, catálogo oficial, lector QR local y fuentes |
| `android/` | Proyecto Android de la etapa anterior (demo sin permiso de INTERNET). No es parte del entregable |
| `web/README.md` | Detalle de la PWA: pantallas, actualización, escaneo QR, almacenamiento, accesibilidad y límites |

Los informes, capturas y evaluaciones del curso no se suben al repositorio.

## Cómo abrir y probar

### Como PWA instalable (recomendado)

Para instalar la aplicación y tener modo sin conexión automático hace falta servirla por
**HTTPS** o en **localhost**.

- En la computadora, desde `web/`:

  ```powershell
  python -m http.server 8081 --bind 127.0.0.1
  # abrir http://127.0.0.1:8081/ en Edge o Chrome
  ```

  Luego use el botón «Instalar aplicación» (si el navegador ofrece el diálogo) o el menú del
  navegador («Instalar aplicación» / «Agregar a la pantalla de inicio»).
- En línea: publique la carpeta `web/` en cualquier alojamiento estático con HTTPS (por ejemplo,
  GitHub Pages). El catálogo se actualiza desde
  `https://raw.githubusercontent.com/SZapana/Asistencia_Agropecuaria/main/web/datos/catalogo.json`.
  Nota: **GitHub Pages aún no está activado** en este repositorio al 17 de diciembre de 2026.

### Como página suelta (`file://`)

Abra `web/index.html` con doble clic (Chrome o Edge). Sin servidor funcionan el catálogo, las
marcas, la lectura en voz alta, la cartilla, el escaneo de una **imagen** QR, la carga de un
`.json` y la actualización en línea. No se registra el service worker, no se ofrece instalación
y la cámara puede estar restringida según el navegador.

### Recorrido

1. **Inicio** → «Escanear el código QR» (cámara), «Escanear una imagen» o «Cargar desde un archivo».
2. **Convocatorias** → tarjetas con el estado calculado con la fecha real (Abierta / Cierra hoy /
   Cerrada / Aún no abre), inicio y cierre, monto, referencia y enlace a la fuente oficial.
3. **Requisitos** → toque cada requisito que ya tenga; queda guardado al instante en el celular.
4. **Escuchar** → aviso y lista en voz alta con la voz del dispositivo; si no hay voz en
   castellano, pasa a modo guiado a ritmo de lectura y lo explica.
5. **Cartilla** → hoja A4 de una página para imprimir o guardar en PDF.
6. **Mi avance** → lo marcado por convocatoria, estado real de la conexión, compartir / copiar /
   descargar el avance (.txt) y revisar actualización en línea.
7. **Agencia** → ficha del catálogo publicado, fuentes oficiales y bitácora local de hasta 12
   eventos reales (solo lectura).

## Qué incluye

- **Cuatro convocatorias oficiales verificadas** en portales del Estado peruano (gob.pe) al
  17 de diciembre de 2026, cada una con norma de referencia, monto, fechas y fuentes enlazadas:
  - **EEMRI 2026** — MIDAGRI · Programa AGROIDEAS (RDE N.° D000076-2026-MIDAGRI-AGROIDEAS-DE).
  - **PROCOMPITE Puno 2026** — Gobierno Regional de Puno (RER N.° 150-2026-GR-PUNO).
  - **BECAS PSEA 2026** — MIDAGRI · INIA – PRED (Convocatoria N.° 01-2026-BECASPEA-PRED-INIA).
  - **PROCOMPITE Carabaya 2026** — Municipalidad Provincial de Carabaya (R.A. N.° 178-2026-MPC-M/A).
- **Escaneo QR real** con la cámara (`getUserMedia` + jsQR local) y respaldo con una imagen:
  lee enlaces internos, enlaces oficiales, la URL del catálogo o un catálogo JSON completo.
- **Actualización en línea** del catálogo desde el repositorio, con versión, fecha, origen
  («Datos oficiales», «Actualizado en línea», «Cargado desde archivo») y aviso si falla la red.
- **Modo sin conexión** con service worker al servirla por HTTPS o localhost (navegación
  «red primero», recursos desde caché y catálogo guardado).
- **Compartir mi avance** con la hoja del sistema (Web Share); si no está disponible, copia al
  portapapeles o descarga un `.txt`. Nada se envía a ningún servidor.
- **Señal real** con `navigator.onLine` y los eventos `online` / `offline`.
- **Selector Castellano / Quechua / Aimara** persistente. Quechua y aimara están pendientes de
  revisión con hablantes nativos: se muestra un aviso y el texto en castellano se marca con «¹».
  No se inventan traducciones.
- **Accesibilidad:** sin campos de escritura (solo selectores de archivo e imagen), objetivos
  táctiles de 48 px o más, sin scroll horizontal desde 320 px y 0 violaciones de axe-core.

## Límites (honestos)

- **Convocatorias cerradas al corte.** Al 17 de diciembre de 2026 no se encontró una convocatoria
  oficial abierta y verificable; las cuatro del catálogo figuran «Cerrada». Si se publica una
  nueva, se actualiza `web/datos/catalogo.json` y la copia embebida `web/js/datos.js`.
- **Cámara solo en contexto seguro** (https o localhost). En `file://` o sin permiso se explica y
  se ofrece «Escanear una imagen» o «Cargar desde un archivo».
- **Idiomas.** Quechua y aimara pendientes de traducción revisada por hablantes nativos.
- **Voz.** Usa las voces instaladas en el dispositivo; no hay grabaciones de audio.
- **Sin backend.** No hay cuentas, servidor ni envío de datos: todo se guarda en el propio
  dispositivo (localStorage).
- **Instalación.** Depende del navegador y exige HTTPS o localhost; si el navegador no ofrece el
  diálogo, la app explica cómo instalarla desde el menú.
- **GitHub Pages** no está activado; el repositorio público sirve el catálogo por
  `raw.githubusercontent.com`, pero para instalar la app debe servirse por HTTPS.

## Equipo y créditos

- **Equipo:** Ramos Castillo Jefry Edinson · Chambilla Chipana Hernan · Zapana Ccari Samuel Antony.
- **Docente:** Ruelas Acero Donia Alizandra.
- **Curso:** Interacción Humano-Computador — Universidad Nacional del Altiplano, Puno, 2026.
- **Datos:** portales oficiales del Estado peruano (gob.pe); cada convocatoria enlaza su norma y
  sus fuentes dentro de la app y en `web/datos/catalogo.json`.
- **Tipografías:** Bricolage Grotesque y Manrope (SIL Open Font License), locales en `web/fuentes/`.
- **Iconos:** SVG de trazo propio; iconos PNG de la app generados a partir del mismo sello.
- **jsQR 1.4.0** (Apache-2.0), copia local en `web/js/vendor/jsQR.js`.
- **Fotografías:** locales en `web/img/` con licencia libre (detalle y autoría en `web/README.md`).

## Documentación

- `web/README.md`: detalle de la PWA (pantallas, funciones reales, datos, almacenamiento,
  formato del catálogo, accesibilidad, verificación y créditos de las fotos).
