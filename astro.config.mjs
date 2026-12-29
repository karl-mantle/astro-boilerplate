// @ts-check
import { defineConfig } from "astro/config";
import { loadEnv } from "vite";
import { siteOptions } from "./src/site.config";
import favicons from "astro-favicons";
import icon from "astro-icon";
import mdx from "@astrojs/mdx";
import partytown from "@astrojs/partytown";
import robotsTxt from "astro-robots-txt";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

const env = loadEnv(process.env.NODE_ENV ?? "development", process.cwd(), "");

// https://astro.build/config
export default defineConfig({
  site: env.SITE_URL ?? "http://localhost:4321",
  trailingSlash: "always",
  integrations: [
    favicons({
      name: siteOptions.name,
      name_localized: {
        "zh-CN": "Astro 骨架模板",
        ar: {
          value: "قالب هيكل Astro",
          dir: "rtl",
          lang: "ar",
        },
      },
      short_name: siteOptions.shortName,
      short_name_localized: {
        "zh-CN": "骨架模板",
        ar: "هيكل Astro",
      },
      appleStatusBarStyle: "black-translucent",
      themes: ["#fafafa", "#0a0a0a"],
      background: "#fff",
      manifest: {
        start_url: env.SITE_URL ?? "http://localhost:4321",
        orientation: "any",
        display: "standalone",
        display_override: ["window-controls-overlay", "minimal-ui"],
      },
      icons: {
        favicons: true,
        android: true,
        appleIcon: true,
        appleStartup: true,
        windows: true,
        yandex: true,
      },
      loadManifestWithCredentials: false,
      manifestRelativePaths: false,
      manifestMaskable: false,
      cacheBustingQueryParam: null,
      pixel_art: false,
      output: {
        images: true,
        files: true,
        html: true,
      },
      version: "1.0.0",
    }),
    icon({
      iconDir: "src/assets/icons",
      // add used icons here https://www.astroicon.dev/reference/configuration
      include: {
        "material-symbols": ["*"],
      },
    }),
    mdx(),
    partytown(),
    robotsTxt({
      policy: [
        {
          userAgent: "*",
          disallow: "/",
        },
      ],
    }),
    sitemap(),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
