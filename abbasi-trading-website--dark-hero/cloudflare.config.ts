import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig({
  worker: defineWorker({
    name: "abbasi-trading-dark-hero",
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
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*", "!/images/*"],
    },
    env: {
      ASSETS: bindings.assets(),
    },
  }),
});
