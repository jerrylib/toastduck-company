import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { createHash } from "node:crypto";
import { featured } from "./scripts/featured.mjs";
import products from "./src/config/products.js";

// Keep the full catalogue in Node. Aliases with identical rows share one URL.
const files = new Map();
const series = Object.fromEntries(Object.entries(products).map(([name, rows]) => {
  const json = JSON.stringify(rows);
  const hash = createHash("sha256").update(json).digest("hex").slice(0, 16);
  const url = "/catalog/" + hash + ".json";
  files.set(url, json);
  return [name, { url, count: rows.length }];
}));

export default defineConfig({
  server: { port: 5183 },
  define: {
    "import.meta.env.SERIES": JSON.stringify(series),
    "import.meta.env.FEATURED": JSON.stringify(featured),
  },
  plugins: [react(), {
    name: "series-data",
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const data = files.get(req.url.split("?")[0]);
        if (!data) return next();
        res.setHeader("Content-Type", "application/json");
        res.end(data);
      });
    },
    generateBundle() {
      for (const [url, source] of files) {
        this.emitFile({ type: "asset", fileName: url.slice(1), source });
      }
      this.emitFile({ type: "asset", fileName: "catalog/index.json", source: JSON.stringify(series) });
    },
  }],
});
