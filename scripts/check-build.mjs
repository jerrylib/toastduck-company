import assert from "node:assert/strict";
import { readFileSync, statSync } from "node:fs";
import { getProductSEO, SITE_URL } from "../src/config/product-seo.js";
import products from "../src/config/products.js";
import { PAGE_SIZE } from "../src/config/series.js";
import { featured } from "./featured.mjs";

const read = path => readFileSync(new URL("../dist" + path, import.meta.url), "utf8");
const sitemap = read("/sitemap.xml");
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
const pages = new Map();
assert.ok(urls.length);
for (const url of urls) {
  const { origin, pathname } = new URL(url);
  assert.equal(origin, new URL(SITE_URL).origin);
  assert(!pages.has(url), "Duplicate " + url);
  const html = read(decodeURIComponent(pathname) + "index.html");
  assert(html.includes('rel="canonical" href="' + url + '"'), "Canonical " + url);
  assert.match(html, /<title>[^<]+<\/title>/);
  assert.match(html, /<div id="root">\s*</);
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    JSON.parse(json);
  }
  pages.set(url, html);
}

const index = JSON.parse(read("/catalog/index.json"));
const escape = value => String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;").replaceAll('"', "&quot;");
for (const [name, rows] of Object.entries(products)) {
  assert.equal(index[name].count, rows.length);
  assert.equal(read(index[name].url), JSON.stringify(rows), name + " data mismatch");
}
const routes = Object.values(getProductSEO());
for (const { model, url } of routes) {
  const html = pages.get(url);
  assert(html, "Missing route " + url);
  const rows = products[model].slice(0, PAGE_SIZE);
  assert.equal((html.match(/<tr><td>/g) || []).length, rows.length, url);
  for (const row of rows) {
    assert(html.includes(">" + escape(row.orderId) + "</a>"), model + " missing " + row.orderId);
    assert(html.includes(">" + escape(row.showPrice || row.price) + "</td>"), model + " price");
  }
}
for (const { url, parent, store, item } of featured) {
  assert(pages.get(parent)?.includes(new URL(url).pathname), "Missing inbound link " + url);
  const page = pages.get(url);
  assert(page?.includes(store) && page.includes(item.orderId) && page.includes(item.showPrice), url);
}
const entry = read("/index.html").match(/src="(\/assets\/index-[^"]+\.js)"/)?.[1];
assert(entry && statSync(new URL("../dist" + entry, import.meta.url)).size < 500000, "Entry JS exceeds 500 KB or missing");
assert(read("/404.html").length);
console.log("Verified", pages.size, "pages,", routes.length, "series and", featured.length, "SKU pages.");
