const CACHE_VERSION = "idlequest-pwa-v1";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./game.js",
  "./pwa.js",
  "./manifest.webmanifest",
  "./icons/apple-touch-icon.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "../GameResources/app_icon_source.png",
  "../GameResources/title_screen.png",
  "../GameResources/coin_icon.png",
  "../GameResources/diamond_icon.png",
  "../GameResources/spirit_shard_icon.png",
  "../GameResources/hero_walk_0.png",
  "../GameResources/hero_walk_1.png",
  "../GameResources/hero_walk_2.png",
  "../GameResources/hero_walk_3.png",
  "../GameResources/hero_attack_0.png",
  "../GameResources/hero_attack_1.png",
  "../GameResources/hero_attack_2.png",
  "../GameResources/hero_attack_3.png",
  "../GameResources/monster_idle_0.png",
  "../GameResources/monster_idle_1.png",
  "../GameResources/monster_hit_0.png",
  "../GameResources/monster_hit_1.png",
  "../GameResources/boss_idle_0.png",
  "../GameResources/boss_idle_1.png",
  "../GameResources/boss_attack_0.png",
  "../GameResources/boss_attack_1.png",
  "../GameResources/hit_effect_0.png",
  "../GameResources/hit_effect_1.png",
  "../GameResources/hit_effect_2.png",
  "../GameResources/hit_effect_3.png",
  "../GameResources/battle_background_far.png",
  "../GameResources/battle_midground.png",
  "../GameResources/ground_tile_long.png",
  "../GameResources/tab_character_icon.png",
  "../GameResources/tab_attributes_icon.png",
  "../GameResources/tab_equipment_icon.png",
  "../GameResources/tab_fairy_icon.png",
  "../GameResources/tab_lottery_icon.png",
  "../GameResources/activity_icon.png",
  "../GameResources/activity_rift_icon.png",
  "../GameResources/bounty_order_icon.png",
  "../GameResources/daily_chest_icon.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION).then((cache) => cache.addAll(CORE_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.map((key) => (key === CACHE_VERSION ? null : caches.delete(key))))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE_VERSION).then((cache) => cache.put("./index.html", copy));
          return response;
        })
        .catch(() => caches.match("./index.html"))
    );
    return;
  }

  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;

      return fetch(request).then((response) => {
        if (!response || response.status !== 200 || response.type !== "basic") return response;

        const copy = response.clone();
        caches.open(CACHE_VERSION).then((cache) => cache.put(request, copy));
        return response;
      });
    })
  );
});
