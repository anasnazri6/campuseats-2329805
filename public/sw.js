// CampusEats Service Worker — Lab 9 B2
const VERSION = 'campuseats-v1'

const SHELL = [
  '/',
  '/index.html',
  '/manifest.webmanifest',
  '/favicon.svg',
  '/icons/pwa-192x192.png',
  '/icons/pwa-512x512.png',
  '/icons/maskable-512x512.png',
  '/icons/apple-touch-icon.png',
]

// INSTALL: Cache app shell and hashed assets
self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(VERSION)
      await cache.addAll(SHELL)

      const response = await fetch('/index.html', {
        cache: 'no-store',
      })

      const html = await response.text()
      const assets = [...html.matchAll(/\/assets\/[^"']+/g)]
        .map((match) => match[0])

      await cache.addAll(assets)
    })()
  )
})

// ACTIVATE: Delete old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys()

      await Promise.all(
        keys
          .filter((key) => key !== VERSION)
          .map((key) => caches.delete(key))
      )

      await self.clients.claim()
    })()
  )
})

// FETCH: Handle requests
self.addEventListener('fetch', (event) => {
  const { request } = event
  const url = new URL(request.url)

  if (request.method !== 'GET') return
  if (url.origin !== self.location.origin) return
  if (url.pathname.startsWith('/__/')) return

  // Pages: network first
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request).catch(() =>
        caches.match('/index.html', { ignoreVary: true })
      )
    )
    return
  }

  // Other files: cache first
  event.respondWith(
    caches.match(request, { ignoreVary: true }).then(
      (cached) =>
        cached ||
        fetch(request).then((response) => {
          if (response.ok) {
            const copy = response.clone()
            caches.open(VERSION).then((cache) =>
              cache.put(request, copy)
            )
          }
          return response
        })
    )
  )
})
