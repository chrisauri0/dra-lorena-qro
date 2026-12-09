import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  // TODO: dominio definitivo. Mientras no exista, usa la URL que te dé Netlify (xxx.netlify.app)
  site: "https://ginecolaga-qro-laparascopia-endocrinologia.com",
  trailingSlash: "never",
  build: { format: "file" },
  integrations: [sitemap()],
});
