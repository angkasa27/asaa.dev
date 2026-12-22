// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  site: "https://asaa.dev",
  // only Home is in search: the other pages have a noindex tag and stay out
  // of the sitemap too
  integrations: [sitemap({ filter: (page) => new URL(page).pathname === "/" })],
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
