// O painel (ARKO-WEB) morava neste domínio e registrava um service worker em /sw.js.
// Ele foi para app.arkohealth.com.br. Quando o navegador de quem usava o painel aqui
// procurar uma atualização, recebe este arquivo, que limpa o cache antigo e se desregistra.
// A landing não usa service worker; pode apagar este arquivo depois de alguns meses.
self.addEventListener("install", () => self.skipWaiting());

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const nomes = await caches.keys();
      await Promise.all(nomes.map((nome) => caches.delete(nome)));
      await self.registration.unregister();
    })(),
  );
});
