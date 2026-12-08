// PC parts catalog (brand -> items) for the /pc-parts page.
// Rendering style mirrors src/components/ProductList.jsx: brand tabs + a
// Model / Type table, where the model cell is clickable and carries the number
// of variants behind it.
//
// A row whose model also exists in PC_PARTS_DETAILS links to
// /pc-parts/<model>, which lists every variant with its reference price — the
// same "index table -> variant list" pattern used by /products/:type.

export const PC_PARTS_CATALOG = {
  "Brand-new & Original": [
    { model: "RAM", type: "DDR4 2133-3200MHz · DDR5 on request" },
    { model: "SSD", type: "SSD SATA" },
    { model: "CPU", type: "Intel Core i3/i5/i7/i9" },
    { model: "AMD", type: "AMD Ryzen 3/5/7/9" },
    { model: "Graphics Card", type: "" },
    { model: "CPU cooling fan", type: "" },
  ],
  Used: [
    { model: "SSD SATA", type: "120GB - 640GB" },
    { model: "SSD NVMe", type: "Capacity on request" },
  ],
};

// Variants behind each merged row, keyed by the row model above.
// `price` is CNY per piece; leave it out (or null) when quoted on request.
// `image` is optional (remote URL or a file under /public): it renders as the
// row thumbnail on /pc-parts/<model> and opens in the lightbox on click. A
// model-level `image` on the detail object is used when an item has none.
// Items with no image (or a broken one) fall back to the site default image.
export const PC_PARTS_DETAILS = {
  RAM: {
    title: "RAM",
    subtitle: "Kingston HyperX DDR4 memory modules",
    condition: "Brand-new & Original",
    // image: "/images/pc-parts/kingston-hyperx-ddr4.jpg",
    items: [
      { model: "Kingston HyperX", spec: "8GB 2133MHz", price: 215, url: "" },
      { model: "Kingston HyperX", spec: "8GB 2400MHz", price: 220, url: "" },
      { model: "Kingston HyperX", spec: "8GB 2666MHz", price: 230, url: "" },
      { model: "Kingston HyperX", spec: "8GB 3200MHz", price: 285, url: "" },
      { model: "Kingston HyperX", spec: "16GB 2133MHz", price: 420, url: "" },
      { model: "Kingston HyperX", spec: "16GB 2400MHz", price: 430, url: "" },
      { model: "Kingston HyperX", spec: "16GB 2666MHz", price: 440, url: "" },
      { model: "Kingston HyperX", spec: "16GB 3200MHz", price: 520, url: "" },
    ],
  },
  "SSD SATA": {
    title: "SSD SATA",
    subtitle: "Used SATA solid state drives",
    condition: "Used",
    items: [
      { model: "SSD SATA", spec: "120GB", price: 85, url: "" },
      { model: "SSD SATA", spec: "128GB", price: 90, url: "" },
      { model: "SSD SATA", spec: "160GB", price: 108, url: "" },
      { model: "SSD SATA", spec: "240GB", price: 150, url: "" },
      { model: "SSD SATA", spec: "256GB", price: 160, url: "" },
      { model: "SSD SATA", spec: "360GB", price: 208, url: "" },
      { model: "SSD SATA", spec: "480GB", price: 280, url: "" },
      { model: "SSD SATA", spec: "512GB", price: 300, url: "" },
      { model: "SSD SATA", spec: "640GB", price: 330, url: "" },
    ],
  },
};

const SITE_URL = "https://company.toastduck.com";

// Per-model SEO for /pc-parts/:model, consumed by SeoSync (frontend) and by
// scripts/postbuild.mjs (prerender + sitemap).
export const PC_PARTS_DETAIL_SEO = Object.entries(PC_PARTS_DETAILS).reduce(
  (map, [model, detail]) => {
    map[model] = {
      url: `${SITE_URL}/pc-parts/${encodeURIComponent(model)}`,
      title: `${detail.title} Price List | ${detail.subtitle} | Toastduck`,
      description: `Reference prices for ${detail.subtitle.toLowerCase()} (${detail.condition}) supplied by Toastduck International. ${detail.items.length} variants listed; contact us for bulk quotes.`,
    };
    return map;
  },
  {},
);

export const PC_PARTS_INDEX_SEO = {
  url: `${SITE_URL}/pc-parts`,
  title: "PC Parts Catalog | Used SSD, RAM, CPU | Toastduck",
  description:
    "Browse PC parts supplied by Toastduck International: new Kingston HyperX DDR4 memory (8GB/16GB, 2133-3200MHz) and used SATA SSDs from 120GB to 640GB, with reference prices in CNY. Also DDR5 modules, NVMe SSDs, CPUs and graphics cards.",
};
