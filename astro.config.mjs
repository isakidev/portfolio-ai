import { defineConfig, envField } from "astro/config";

import vercelAdapter from "@astrojs/vercel";
import mdx from "@astrojs/mdx";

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
        borderColor: "var(--color-border)",
        borderRadius: "0.5rem",
        borderWidth: "1px",
        codeBackground: "var(--color-card)",
        codeFontFamily: "var(--font-mono)",
        uiFontFamily: "var(--font-sans)",
        focusBorder: "var(--color-ring)",
        frames: {
          shadowColor: "transparent",
          frameBoxShadowCssValue: "none",

          // Editor / code frame
          editorBackground: "var(--color-card)",
          editorTabBarBackground: "var(--color-secondary)",
          editorActiveTabBackground: "var(--color-card)",
          editorActiveTabForeground: "var(--color-foreground)",
          editorActiveTabIndicatorBottomColor: "var(--color-primary)",
          editorActiveTabIndicatorTopColor: "transparent",
          editorTabBarBorderBottomColor: "var(--color-border)",
          editorTabBorderRadius: "0.375rem",

          // Terminal frame
          terminalBackground: "var(--color-card)",
          terminalTitlebarBackground: "var(--color-secondary)",
          terminalTitlebarForeground: "var(--color-muted-foreground)",
          terminalTitlebarBorderBottomColor: "var(--color-border)",
          terminalTitlebarDotsForeground: "var(--color-border)",
          terminalTitlebarDotsOpacity: "1",

          // Copy button / tooltip
          inlineButtonForeground: "var(--color-muted-foreground)",
          inlineButtonBorder: "var(--color-border)",
          tooltipSuccessBackground: "var(--color-primary)",
          tooltipSuccessForeground: "var(--color-primary-foreground)",
        },
      },
    }),
    mdx(),
  ],

  markdown: {
    syntaxHighlight: { excludeLangs: ["mermaid"] },
  },
});
