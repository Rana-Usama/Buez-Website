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

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), staticPages()],
});
