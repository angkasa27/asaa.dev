// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  site: "https://asaa.dev",
  integrations: [sitemap()],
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
