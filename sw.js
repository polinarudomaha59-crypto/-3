const VERSION = "v4"; // Обязательно поднимите версию, чтобы браузер увидел изменения
const SCOPE = self.registration.scope;
const CACHE_PREFIX = "ecopunkt-v25:";
const CACHE_NAME = CACHE_PREFIX + VERSION;

// Список файлов, которые ТОЧНО есть в вашем проекте
const FILES = [
    "./",
    "./index.html",
    "./catalog.html",
    "./form.html",
    "./style.css",
    "./catalog-page.js",
    "./catalog.js",
    "./form.js",
    "./manifest.webmanifest"
];

// 1. Установка (скачиваем и сохраняем в кэш)
self.addEventListener("install", (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            const requests = FILES.map((path) => new Request(new URL(path, SCOPE)));
            return cache.addAll(requests);
        })
    );
});

// 2. Активация (удаляем старые версии кэша)
self.addEventListener("activate", (event) => {
    event.waitUntil(
        caches.keys().then((names) => {
            const promises = [];
            for (let i = 0; i < names.length; i++) {
                if (names[i].startsWith(CACHE_PREFIX) && names[i] !== CACHE_NAME) {
                    promises.push(caches.delete(names[i]));
                }
            }
            return Promise.all(promises);
        })
    );
});

// 3. Перехват запросов (отдаем из кэша)
self.addEventListener("fetch", (event) => {
    if (event.request.method !== "GET" || !event.request.url.startsWith(SCOPE)) return;

    event.respondWith(
        caches.match(event.request).then((savedResponse) => {
            if (savedResponse) {
                return savedResponse;
            }
            return fetch(event.request);
        })
    );
});