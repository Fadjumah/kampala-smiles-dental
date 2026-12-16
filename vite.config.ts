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

const isGitHubPagesBuild = process.env.GITHUB_ACTIONS === "true";

export default defineConfig({
  // GitHub Pages serves this project from /kampala-smiles-dental/.
  // Keep local development at the normal root URL.
  vite: {
    base: isGitHubPagesBuild ? "/kampala-smiles-dental/" : "/",
  },
  // GitHub Pages cannot run a Nitro server. In CI, emit a prerendered static
  // site instead; Lovable retains its existing Nitro-backed build locally.
  nitro: isGitHubPagesBuild ? false : undefined,
  tanstackStart: {
    server: { entry: "server" },
    prerender: {
      enabled: isGitHubPagesBuild,
      crawlLinks: true,
      failOnError: true,
    },
    pages: isGitHubPagesBuild ? [{ path: "/" }, { path: "/treatments" }, { path: "/clinic" }, { path: "/patient-care" }, { path: "/contact" }] : [],
  },
});
