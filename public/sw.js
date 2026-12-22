// Online-first: never cache private learning data or authentication responses.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', event => {
  if (event.request.mode !== 'navigate' || new URL(event.request.url).origin !== self.location.origin) return;
  event.respondWith(fetch(event.request).catch(() => new Response('<!doctype html><html lang="en"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Mon Français</title><body style="font-family:system-ui;padding:2rem;background:#F7F8FC;color:#1E293B"><h1>Mon Français</h1><p>You are offline. Reconnect to access your private learning data.</p><a href="/">Try again</a></body></html>', {headers:{'Content-Type':'text/html; charset=utf-8'}})));
});
