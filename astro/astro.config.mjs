import { unified } from "@astrojs/markdown-remark";
import mdx from "@astrojs/mdx";
import { defineConfig } from "astro/config";
import { fileURLToPath } from "node:url";

const repoRoot = fileURLToPath(new URL("../", import.meta.url));

export default defineConfig({
  integrations: [mdx({ processor: unified() })],
  output: "static",
  vite: {
    server: {
      fs: {
        allow: [repoRoot],
      },
    },
  },
});
