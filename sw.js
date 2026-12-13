// Service worker mínimo (13/12/2026): solo existe para que Chrome deje "Instalar app".
// No guarda nada en el aparato ni cambia lo que se carga: cada página se pide siempre al internet, como antes.
// Solo atiende la apertura de páginas de /team/; las peticiones al Apps Script, fotos, letras, etc. no pasan por aquí.
// Si no hay internet, muestra un aviso en lugar de la pantalla de error de Chrome.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  var r = e.request;
  if (r.mode !== 'navigate' || new URL(r.url).origin !== self.location.origin) return;
  e.respondWith(fetch(r).catch(function () {
    return new Response('<!DOCTYPE html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
      '<title>Sin internet · Yiyi Pash</title><body style="margin:0;min-height:100vh;display:grid;place-items:center;background:#f5f5f7;color:#18181b;' +
      'font:16px system-ui,sans-serif;text-align:center;padding:24px"><div><h1 style="font-size:22px">No hay internet</h1>' +
      '<p>Revisa la conexión y vuelve a intentar.</p><button onclick="location.reload()" style="font:inherit;font-weight:700;border:none;border-radius:12px;' +
      'background:#c42a6e;color:#fff;padding:12px 20px">Volver a intentar</button></div></body></html>',
      { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
  }));
});
