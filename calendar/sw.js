// Device preview only. The app does not subscribe anyone to remote push.
self.addEventListener('notificationclick', event => {
  event.notification.close();
  const url = new URL('./#mine', self.registration.scope).href;
  event.waitUntil(clients.openWindow(url));
});
