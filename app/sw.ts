import { defaultCache } from '@serwist/turbopack/worker';
import type { PrecacheEntry } from 'serwist';
import { Serwist } from 'serwist';

declare const self: ServiceWorkerGlobalScope & {
  __SW_MANIFEST: (PrecacheEntry | string)[] | undefined;
};

const serwist = new Serwist({
  precacheEntries: self.__SW_MANIFEST,
  skipWaiting: true,
  clientsClaim: true,
  navigationPreload: true,
  runtimeCaching: [
    ...defaultCache,
    // {
    //   urlPattern: /^https:\/\/api\.yourdomain\.com\/.*$/i,
    //   handler: 'NetworkFirst' as RouteHandler<"network">,
    //   options: {
    //     cacheName: 'api-cache',
    //     expiration: {
    //       maxEntries: 50,
    //       maxAgeSeconds: 60 * 60 * 24 // 24 hours
    //     }
    //   }
    // },
    // {
    //   // cache images
    //   urlPattern: /\.(?:png|jpg|jpeg|svg|gif|webp)$/i,
    //   handler: 'CacheFirst',
    //   options: {
    //     cacheName: 'images-cache',
    //     expiration: {
    //       maxEntries: 200,
    //       maxAgeSeconds: 60 * 60 * 24 * 30, // 30 days
    //     },
    //   },
    // },
    // {
    //   // cache font resources
    //   urlPattern: /\.(?:woff|woff2|ttf|otf|eot)$/i,
    //   handler: 'CacheFirst',
    //   options: {
    //     cacheName: 'fonts-cache',
    //     expiration: {
    //       maxEntries: 50,
    //       maxAgeSeconds: 60 * 60 * 24 * 365, // 1 year
    //     },
    //   },
    // }
  ],
  fallbacks: {
    entries: [
      {
        url: '/offline.html',
        matcher({ request }) {
          return request.destination === 'document';
        },
      },
    ],
  },
});

// // add specific network listener
// self.addEventListener('fetch', (event) => {
//   // Specific processing logic...
// });

// // add PUSH notification support
// self.addEventListener('push', (event) => {
//   const data = event.data?.json() ?? {};
//   const title = data.title || 'Default Title';
//   const options = {
//     body: data.body || 'You have a new notification',
//     icon: '/icons/push-notification.png',
//     badge: '/icons/badge.png',
//     data
//   };

//   event.waitUntil(
//     self.registration.showNotification(title, options)
//   );
// });

// // notification click handler
// self.addEventListener('notificationclick', (event) => {
//   event.notification.close();

//   event.waitUntil(
//     clients.openWindow(event.notification.data.url || '/')
//   );
// });

serwist.addEventListeners();
