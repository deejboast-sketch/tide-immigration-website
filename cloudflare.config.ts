// Cloudflare settings for the Tide Immigration website (read by `cf deploy site`).
export default {
  worker: {
    name: "tide-immigration",
    compatibilityDate: "2026-11-27",
    domains: ["tideimmigration.com", "www.tideimmigration.com"],
    assets: { notFoundHandling: "404-page" },
    workersDev: true,
  },
};
