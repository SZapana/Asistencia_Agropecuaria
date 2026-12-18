/* I27 · Service worker de Asistencia Agropecuaria
   ---------------------------------------------------------------------------
   - Guarda el armazón de la aplicación (HTML, CSS, JS, fuentes, iconos, fotos
     y el catálogo oficial) para abrirla sin conexión.
   - Solo intercepta peticiones GET del mismo origen. Las actualizaciones del
     catálogo van a raw.githubusercontent.com y las maneja la app con fetch
     directo (cache: "no-store"); aquí no se tocan.
   - Navegación: red primero y, si no hay conexión, index.html guardado.
   - Recursos estáticos: caché primero y se completa en línea.
   --------------------------------------------------------------------------- */
"use strict";

const VERSION = "v4-2026-12-17";
const CACHE = "i27-agro-" + VERSION;

const SHELL = [
  "./",
  "./index.html",
  "./estilos.css",
  "./manifest.webmanifest",
  "./favicon.svg",
  "./iconos/icon-192.png",
  "./iconos/icon-512.png",
  "./iconos/icon-maskable-512.png",
  "./iconos/apple-touch-icon.png",
  "./fuentes/bricolage-grotesque-var.woff2",
  "./fuentes/manrope-var.woff2",
  "./img/hero-campo.webp",
  "./img/conv-pasto.webp",
  "./img/conv-fertilizante.webp",
  "./img/conv-abono.webp",
  "./img/avance-quinua.webp",
  "./img/agencia-quinua.webp",
  "./js/iconos.js",
  "./js/datos.js",
  "./js/vistas.js",
  "./js/reproductor.js",
  "./js/app.js",
  "./js/vendor/jsQR.js",
  "./datos/catalogo.json"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return cache.addAll(SHELL);
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        if (k.indexOf("i27-") === 0 && k !== CACHE) return caches.delete(k);
        return null;
      }));
    }).then(function () {
      return self.clients.claim();
    })
  );
});

self.addEventListener("message", function (event) {
  if (event.data && event.data.type === "SKIP_WAITING") self.skipWaiting();
});

self.addEventListener("fetch", function (event) {
  const req = event.request;
  if (req.method !== "GET") return;

  let url;
  try { url = new URL(req.url); } catch (e) { return; }
  if (url.origin !== self.location.origin) return;

  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req).then(function (res) {
        if (res && res.ok) {
          const copia = res.clone();
          caches.open(CACHE).then(function (cache) { cache.put("./index.html", copia); });
        }
        return res;
      }).catch(function () {
        return caches.match("./index.html").then(function (hit) {
          return hit || caches.match("./") || Response.error();
        });
      })
    );
    return;
  }

  event.respondWith(
    caches.match(req).then(function (hit) {
      if (hit) return hit;
      return fetch(req).then(function (res) {
        if (res && res.ok && res.type === "basic") {
          const copia = res.clone();
          caches.open(CACHE).then(function (cache) { cache.put(req, copia); });
        }
        return res;
      });
    })
  );
});
