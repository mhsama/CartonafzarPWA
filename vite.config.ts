import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    vue(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["icons/icon-192.png", "icons/icon-512.png"],
      manifest: {
        name: "Stable Ledger",
        short_name: "Stable Ledger",
        description: "Dashboard for reports, charts and quick edits over the Horse API.",
        theme_color: "#14110f",
        background_color: "#14110f",
        display: "standalone",
        orientation: "portrait",
        start_url: "/",
        scope: "/",
        icons: [
          { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
          { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
          {
            src: "/icons/icon-maskable-512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "maskable",
          },
        ],
      },
      workbox: {
        // Never cache API calls - reports must always be fresh.
        globIgnores: [
          "**/form-designer-*.js",
          "**/form-designer-*.css",
          "**/designer-*.js",
          "**/designer-*.css",
        ],
        runtimeCaching: [
          {
            urlPattern: /\/api\//,
            handler: "NetworkOnly",
          },
        ],
      },
    }),
  ],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (
            id.includes("/src/views/FormDesignerView.vue") ||
            id.includes("/src/views/DesignerFormsCatalogView.vue") ||
            id.includes("/src/views/DesignerModuleView.vue") ||
            id.includes("/src/stores/formDesigner.ts") ||
            id.includes("/src/services/formDesignerService.ts")
          ) {
            return "form-designer"
          }
          if (
            id.includes("/src/views/DesignerReportView.vue") ||
            id.includes("/src/services/designerReportService.ts")
          ) {
            return "designer-report"
          }
          if (
            id.includes("/src/views/DesignerGrantsView.vue") ||
            id.includes("/src/views/DesignerDataSourcesView.vue") ||
            id.includes("/src/views/DesignerVersionsView.vue") ||
            id.includes("/src/services/designerPlatformService.ts")
          ) {
            return "designer-governance"
          }
          return undefined
        },
      },
    },
  },
  server: {
    host: true,
    port: 5173,
  },
});
