// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// Never set ssr.external or resolve.external: the Worker has no runtime module resolution, so
// the build fails. Never add compression (compressPublicAssets, vite-plugin-compression):
// hosting already compresses at the edge.
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// GitHub Pages build (set by .github/workflows/deploy.yml): static files only, served from
// https://<user>.github.io/Yolvera/. Without the switch the build is the Lovable one.
const staticHosting = process.env["VITE_STATIC_HOSTING"] === "true";
const pagesBase = "/Yolvera/";

export default defineConfig(
  staticHosting
    ? {
        // No server bundle: the output is dist/client.
        nitro: false,
        vite: { base: pagesBase },
        tanstackStart: {
          router: { basepath: pagesBase.replace(/\/$/, "") },
          // SPA mode: one prerendered shell, every route renders in the browser.
          spa: { enabled: true, prerender: { outputPath: "/index.html" } },
        },
      }
    : {
        tanstackStart: {
          // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
          // nitro/vite builds from this
          server: { entry: "server" },
        },
      },
);
