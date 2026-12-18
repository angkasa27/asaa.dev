// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  site: "https://asaa.dev",
  // /about has a noindex tag, so it stays out of the sitemap too
  integrations: [
    sitemap({ filter: (page) => !new URL(page).pathname.startsWith("/about") }),
  ],
  output: "static",
  build: {
    inlineStylesheets: "always",
  },
  vite: {
    build: {
      minify: "esbuild",
      cssMinify: "esbuild",
    },
  },
});
