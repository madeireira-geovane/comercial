/* Acompanhamento Comercial — service worker: mostra os avisos e abre o app ao tocar neles. */
try { importScripts('https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js'); } catch (e) {}   // avisos com o app fechado (OneSignal)
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('notificationclick', e => {
  if (!String(e.notification.tag || '').startsWith('geo-')) return;   // avisos do OneSignal: ele mesmo abre o app
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(lista => {
    for (const c of lista) if ('focus' in c) return c.focus();
    return self.clients.openWindow('./');
  }));
});
self.addEventListener('fetch', () => {});
