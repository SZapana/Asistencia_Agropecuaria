# Asistencia Agropecuaria (I27)

App para que un productor agropecuario de Puno sepa qué requisitos le pide una convocatoria de la
agencia agraria: los marca, los escucha y se lleva una cartilla impresa. Funciona sin conexión.

Demo académica del curso **Interacción Humano-Computador** (Universidad Nacional del Altiplano).
Las convocatorias del catálogo de ejemplo son ficticias; el escaneo y la señal son simulados.

## Estructura

| Ruta | Qué es |
|---|---|
| `dist/Asistencia_Agropecuaria.apk` | App Android lista para instalar. No necesita internet. |
| `android/` | Proyecto Android (Gradle + Java) que genera el APK. Se abre en Android Studio. |
| `web/` | La web que va dentro de la app; también se abre sola en el navegador. |

## Cómo probar

### En el celular

1. Copie `dist/Asistencia_Agropecuaria.apk` al teléfono (o conecte el teléfono y ejecute
   `adb install dist/Asistencia_Agropecuaria.apk`).
2. Si Android lo pide, permita instalar desde esa fuente.
3. Abra **Asistencia Agropecuaria**.

### En la computadora

Abra `web/index.html` con doble clic (Chrome o Edge). No necesita servidor ni instalación.

### Recorrido

1. **Inicio** → «Escanear el código» (simulado) o «Cargar desde un archivo» con un `.json` como
   `web/datos/convocatorias_v2_ejemplo.json`.
2. **Convocatorias** → elija una.
3. **Requisitos** → marque lo que ya tiene; queda guardado en el dispositivo.
4. **Escuchar** → oiga el aviso o la lista de requisitos.
5. **Cartilla** → imprima o guarde en PDF la hoja A4.
6. **Mi avance** y **Agencia** → lo marcado, la señal simulada y la bitácora.

## Qué incluye

- Siete pantallas: Inicio, Convocatorias, Requisitos, Escuchar, Cartilla, Mi avance y Agencia.
- Tres convocatorias de ejemplo (014, 015 y 016) e importación de catálogos `.json` (máximo 512 KB).
- Selector Castellano / Quechua / Aimara. Quechua y aimara aún no tienen traducción revisada: se
  muestra un aviso y el texto queda en castellano.
- Identidad visual propia («Sol y tierra»): tinta índigo, amarillo sol, turquesa y coral, con
  Bricolage Grotesque y Manrope locales, e icono de app a juego.
- Sin permiso de INTERNET: el HTML, CSS, JS, las fotos y las fuentes van dentro del APK.

## Límites

- **Demo:** no hay servidor, backend ni envío real de datos.
- **Escaneo:** es una espera simulada; no usa la cámara.
- **Voz:** usa el motor del teléfono. Si no hay voces en castellano instaladas, la app pasa a modo
  guiado (resalta el texto a ritmo de lectura).
- **Firma:** el APK está firmado con la clave de depuración estándar de Android. Sirve para instalar
  y probar; para publicar hay que firmar con una clave propia.

## Cómo se construye el APK

Requisitos: JDK 17 y Android SDK (platform 35 y build-tools 35).

```powershell
cd android
.\gradlew.bat assembleRelease
```

El APK queda en `android/app/build/outputs/apk/release/app-release.apk`. Para actualizar el de
entrega:

```powershell
Copy-Item android\app\build\outputs\apk\release\app-release.apk dist\Asistencia_Agropecuaria.apk
```

También puede abrir la carpeta `android/` en Android Studio y ejecutar «Run».

La tarea `prepararWeb` copia `web/` a los assets de la app y agrega el puente de Android
(`android/app/src/main/assets/web/js/android-puente.js`) antes de `js/reproductor.js`; la carpeta
`web/` no se modifica.

## Documentación

- `web/README.md`: detalle de la web (pantallas, almacenamiento, importación, accesibilidad y
  pruebas).
