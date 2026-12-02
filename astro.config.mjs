import { defineConfig } from "astro/config"
import mdx from "@astrojs/mdx"
import tailwind from "@astrojs/tailwind"
import solidJs from "@astrojs/solid-js"
import sitemap from "@astrojs/sitemap"

// https://astro.build/config
export default defineConfig({
  site: "https://alexandreroussel.com",
  integrations: [
    mdx(),
    solidJs(),
    tailwind({ applyBaseStyles: false }),
    // /search is a client-side results page: no indexable content of its own.
    sitemap({ filter: (page) => !page.includes("/search/") }),
  ],
})