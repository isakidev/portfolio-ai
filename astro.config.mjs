import { defineConfig, envField } from "astro/config";

import vercelAdapter from "@astrojs/vercel";

import tailwindcss from "@tailwindcss/vite";

import expressiveCode from "astro-expressive-code";

import mermaid from "astro-mermaid";

// https://astro.build/config
export default defineConfig({
  prefetch: {
    prefetchAll: true,
    defaultStrategy: "viewport",
  },
  server: {
    host: true,
  },

  env: {
    schema: {
      GITHUB_TOKEN: envField.string({ context: "server", access: "secret" }),
      SPOTIFY_CLIENT_ID: envField.string({
        context: "server",
        access: "secret",
      }),
      SPOTIFY_CLIENT_SECRET: envField.string({
        context: "server",
        access: "secret",
      }),
      SPOTIFY_REFRESH_TOKEN: envField.string({
        context: "server",
        access: "secret",
      }),
    },
  },

  vite: {
    plugins: [tailwindcss()],
  },

  adapter: vercelAdapter(),

  integrations: [
    mermaid({
      theme: "default",
    }),
    expressiveCode({
      themes: ["vitesse-light", "vitesse-dark"],
      useDarkModeMediaQuery: false,
      themeCssSelector: (theme) =>
        theme.type === "dark" ? ".dark" : ":root:not(.dark)",
      styleOverrides: {
        borderWidth: "1px",
        borderColor: "var(--color-border)",

        frames: {
          shadowColor: "none",
        },
      },
    }),
  ],

  markdown: {
    syntaxHighlight: { excludeLangs: ["mermaid"] },
  },
});
