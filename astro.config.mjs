import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  // ⚠️ À remplacer par le domaine final une fois choisi
  // (ex: https://entretien-sepultures.fr ou le sous-domaine Netlify)
  site: "https://mobilclean-sepultures.netlify.app",
  integrations: [react(), sitemap()],
});
