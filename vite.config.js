import fs from "node:fs";
import path from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Absolute URL used for canonical, Open Graph, JSON-LD, robots and sitemap.
// Netlify injects URL (and DEPLOY_PRIME_URL on previews); CI can set SITE_URL.
// The fallback is the GitHub Pages project URL.
const siteUrl = (
  process.env.URL ||
  process.env.DEPLOY_PRIME_URL ||
  process.env.SITE_URL ||
  "https://zeuskevin6.github.io/surya-tasty-catering"
).replace(/\/+$/, "");

const withSiteUrl = () => ({
  name: "with-site-url",
  transformIndexHtml(html) {
    return html.replaceAll("%SITE_URL%", siteUrl);
  },
  closeBundle() {
    const outDir = path.resolve("dist");
    const files = {
      "robots.txt": [
        [/Sitemap: \S+/g, `Sitemap: ${siteUrl}/sitemap.xml`],
      ],
      "sitemap.xml": [[/<loc>[^<]+<\/loc>/g, `<loc>${siteUrl}/</loc>`]],
    };
    for (const [file, rules] of Object.entries(files)) {
      const target = path.join(outDir, file);
      if (!fs.existsSync(target)) continue;
      let text = fs.readFileSync(target, "utf8");
      for (const [pattern, replacement] of rules) {
        text = text.replace(pattern, replacement);
      }
      fs.writeFileSync(target, text);
    }
  },
});

export default defineConfig({
  plugins: [react(), tailwindcss(), withSiteUrl()],
  base: "./",
});
