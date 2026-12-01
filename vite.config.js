import fs from "node:fs";
import path from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

/**
 * Serve the standalone static pages in `public/<name>/index.html` (privacy,
 * terms) at their clean URLs during `vite dev`.
 *
 * Without this the dev server's SPA fallback answers any extensionless path
 * with the React app, so `/privacy` renders the landing page while
 * `/privacy/` serves the real file. Production hosts resolve the directory
 * index correctly, so this only exists to stop dev from disagreeing with it.
 *
 * `configureServer` middlewares run before Vite's internal ones, so this gets
 * first refusal on the request.
 */
const publicDirIndexPages = () => ({
  name: "public-dir-index-pages",
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      const pathname = (req.url || "/").split("?")[0];
      if (pathname === "/" || path.extname(pathname)) return next();

      const file = path.join(
        server.config.publicDir,
        pathname,
        "index.html"
      );
      if (!fs.existsSync(file)) return next();

      res.setHeader("Content-Type", "text/html; charset=utf-8");
      res.end(fs.readFileSync(file));
    });
  },
});

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), publicDirIndexPages()],
});
