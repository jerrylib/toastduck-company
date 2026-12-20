// Run from the company repo with the store checkout as an optional argument:
// node scripts/sync-store-links.mjs ../toastduck-web
import { writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { PRODUCT_CATALOG } from "../src/config/product-catalog.js";
import products from "../src/config/products.js";

const response = await fetch("https://www.toastduck.com/sitemap-cn.xml", {
  signal: AbortSignal.timeout(30000),
});
if (!response.ok) throw new Error(`Store sitemap returned ${response.status}`);
const xml = await response.text();
const handles = new Set(
  Array.from(xml.matchAll(/<loc>https:\/\/www\.toastduck\.com\/cn\/products\/([a-z0-9-]+)<\/loc>/g), match => match[1])
);
if (!handles.size || !xml.includes("</urlset>")) throw new Error("Incomplete store sitemap");

const links = {};
for (const [brand, series] of Object.entries(PRODUCT_CATALOG)) {
  for (const { model } of series) {
    const matches = products[model]
      .flatMap(item => [item.orderId, item.model])
      .filter(Boolean)
      .map(id => String(id).trim().toLowerCase())
      .filter(id => handles.has(id));
    if (matches.length) links[model] = { brand, sku: [...new Set(matches)] };
  }
}
if (!Object.keys(links).length) throw new Error("No matching models");
const json = JSON.stringify(links, null, 2) + "\n";
writeFileSync(new URL("../src/config/store-links.json", import.meta.url), json);
if (process.argv[2]) writeFileSync(resolve(process.argv[2], "src/lib/util/store-links.json"), json);
