import { PRODUCT_CATALOG } from "./product-catalog.js";
import { SITE_URL, getProductSEO } from "./product-seo.js";
import storeLinks from "./store-links.json" with { type: "json" };

const store = "https://www.toastduck.com/cn";
const products = getProductSEO();

export const brands = Object.entries(PRODUCT_CATALOG).map(([name, items]) => {
  const slug = name.toLowerCase();
  const types = [...new Set(items.map(item => item.type))].join(", ");
  return {
    name, slug,
    url: `${SITE_URL}/brands/${slug}/`,
    title: `${name} Product Series & Specifications | Toastduck`,
    description: `Compare ${items.length} ${name} series including ${items.slice(0, 3).map(item => item.model).join(", ")}. Check specifications and reference prices before requesting a quote.`,
    types,
    links: [
      ...items.map(({ model, type }) => ({ url: products[model].url, label: `${model} – ${type}` })),
      { url: `${store}/brands/${slug}`, label: `Shop ${name} models` },
    ],
  };
});

export const brandLinks = brands.map(({ name, url }) => ({ label: name, url }));

export function seriesLinks(model) {
  const current = products[model];
  if (!current) return [];
  const brand = brands.find(entry => entry.name === current.brand);
  const related = PRODUCT_CATALOG[current.brand]
    .filter(item => item.model !== model)
    .sort((a, b) => Number(b.type === current.type) - Number(a.type === current.type))
    .slice(0, 5);
  return [
    { url: `${SITE_URL}/products/`, label: "All products" },
    { url: brand.url, label: current.brand },
    ...related.map(item => ({ url: products[item.model].url, label: item.model })),
    ...(storeLinks[model]?.sku || []).slice(0, 2).map(id => ({
      url: `${store}/products/${id}`, label: `Shop ${id.toUpperCase()}`,
    })),
    { url: `${store}/store?q=${encodeURIComponent(model)}`, label: `Search store for ${model}` },
  ];
}

export function storeItemUrl(series, item) {
  const handles = storeLinks[series]?.sku;
  const id = [item.orderId, item.model].filter(Boolean)
    .map(value => String(value).trim().toLowerCase())
    .find(value => handles?.includes(value));
  return id
    ? `${store}/products/${id}`
    : `${store}/store?q=${encodeURIComponent(item.orderId || item.model)}`;
}
