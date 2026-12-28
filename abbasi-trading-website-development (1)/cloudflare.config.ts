import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig({
  worker: defineWorker({
    name: "abbasi-trading-website-v2",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-12-28",
    observability: {
      enabled: true,
      traces: {
        enabled: true,
      },
    },
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*", "!/img/*"],
    },
    env: {
      ASSETS: bindings.assets(),
    },
  }),
});
