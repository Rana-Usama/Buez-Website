import fs from "node:fs";
import path from "node:path";
import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

// Standalone pages in public/<name>/index.html (privacy, terms).
const STATIC_PAGES = ["privacy", "terms"];

/**
 * The static pages' footer form needs the EmailJS ids, but public/ files are
 * not processed by Vite and these values live in .env (not committed). The
 * pages carry `%%VITE_…%%` placeholders, filled in here from the env.
 */
const fillEnvPlaceholders = (html, env) =>
  html.replace(/%%(VITE_[A-Z0-9_]+)%%/g, (match, key) => env[key] ?? "");

/**
 * Serve the standalone static pages at their clean URLs during `vite dev`
 * (with env placeholders filled in), and fill the placeholders in the copies
 * written to dist/ on build.
 *
 * Without the dev middleware the SPA fallback answers any extensionless path
 * with the React app, so `/privacy` renders the landing page while
 * `/privacy/` serves the real file. Production hosts resolve the directory
 * index correctly. `configureServer` middlewares run before Vite's internal
 * ones, so this gets first refusal on the request.
 */
const staticPages = () => {
  let config;
  let env = {};
  return {
    name: "static-pages",
    configResolved(resolved) {
      config = resolved;
      env = loadEnv(resolved.mode, resolved.envDir ?? resolved.root, "VITE_");
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const pathname = (req.url || "/").split("?")[0].replace(/\/(index\.html)?$/, "");
        const name = pathname.replace(/^\//, "");
        if (!STATIC_PAGES.includes(name)) return next();

        const file = path.join(server.config.publicDir, name, "index.html");
        if (!fs.existsSync(file)) return next();

        res.setHeader("Content-Type", "text/html; charset=utf-8");
        res.end(fillEnvPlaceholders(fs.readFileSync(file, "utf8"), env));
      });
    },
    closeBundle() {
      if (config.command !== "build") return;
      for (const name of STATIC_PAGES) {
        const file = path.resolve(config.root, config.build.outDir, name, "index.html");
        if (!fs.existsSync(file)) continue;
        fs.writeFileSync(file, fillEnvPlaceholders(fs.readFileSync(file, "utf8"), env));
      }
    },
  };
};

/**
 * Production builds serve every PNG under src/assets as WebP (quality 90,
 * transparency kept losslessly): about 80–85% smaller with no visible
 * difference (compared side by side before switching). The PNGs stay the
 * source of truth, so Figma exports can still be dropped in by name, and
 * `vite dev` keeps serving them as-is.
 *
 * Imports of those PNGs (plain or `?url`, including import.meta.glob) are
 * redirected to a converted copy in node_modules/.cache/buez-webp/, which
 * Vite then hashes and emits like any other asset. Copies are rebuilt only
 * when the PNG is newer. src/assets/glows/ is skipped: those smooth
 * gradients are drawn 8× larger, where lossy compression could show.
 */
const WEBP_QUALITY = 90;
const pngToWebp = () => {
  let root;
  let cacheDir;
  let assetsDir;
  return {
    name: "png-to-webp",
    apply: "build",
    enforce: "pre",
    configResolved(config) {
      root = config.root;
      assetsDir = path.resolve(root, "src/assets");
      cacheDir = path.resolve(root, "node_modules/.cache/buez-webp");
    },
    async resolveId(source, importer) {
      const [file, query] = source.split("?");
      if (!file.endsWith(".png") || !importer) return null;
      const abs = path.resolve(path.dirname(importer.split("?")[0]), file);
      const rel = path.relative(assetsDir, abs);
      if (rel.startsWith("..") || path.isAbsolute(rel) || rel.split(path.sep)[0] === "glows") return null;
      if (!fs.existsSync(abs)) return null;

      const out = path.join(cacheDir, rel.replace(/\.png$/, ".webp"));
      if (!fs.existsSync(out) || fs.statSync(out).mtimeMs < fs.statSync(abs).mtimeMs) {
        const { default: sharp } = await import("sharp");
        fs.mkdirSync(path.dirname(out), { recursive: true });
        await sharp(abs)
          .webp({ quality: WEBP_QUALITY, alphaQuality: 100, smartSubsample: true, effort: 6 })
          .toFile(out);
      }
      return query ? `${out}?${query}` : out;
    },
  };
};

/**
 * Start downloading the hero phone image (English or German) straight from
 * index.html, instead of waiting for the app script to load and render the
 * hero. The inline script picks the language like src/i18n.js does: the saved
 * choice (localStorage buez_lang), else the first English/German browser
 * language, else English.
 */
const preloadHeroImage = () => ({
  name: "preload-hero-image",
  transformIndexHtml: {
    order: "post",
    handler(html, ctx) {
      if (!ctx.bundle) return html; // dev server: nothing to preload
      const find = (re) => Object.keys(ctx.bundle).find((f) => re.test(f));
      const en = find(/^assets\/heroPhoneNew-[^/]+\.(png|webp)$/);
      const de = find(/^assets\/heroPhone-[^/]+\.(png|webp)$/);
      if (!en || !de) return html;
      const script = `(function(){try{var l=localStorage.getItem("buez_lang");if(!l){var n=navigator.languages||[navigator.language||"en"];for(var i=0;i<n.length;i++){if(/^(de|en)/i.test(n[i])){l=n[i];break}}}var k=document.createElement("link");k.rel="preload";k.as="image";k.setAttribute("fetchpriority","high");k.href=/^de/i.test(l||"")?"/${de}":"/${en}";document.head.appendChild(k)}catch(e){}})();`;
      return [{ tag: "script", children: script, injectTo: "head" }];
    },
  },
});

// https://vite.dev/config/
export default defineConfig({
  plugins: [pngToWebp(), react(), staticPages(), preloadHeroImage()],
});
