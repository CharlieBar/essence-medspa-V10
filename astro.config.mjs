// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://www.essence-medspa.com",
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [sitemap()],
});
