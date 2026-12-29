// Post-build: prerender /products, /products/:type and /news routes into dist/
// so GitHub Pages returns HTTP 200 with correct per-route SEO meta AND real
// static body content (not just an empty SPA shell). Also generates
// dist/sitemap.xml with all product + news child routes.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  SITE_URL,
  getProductSEO,
  PRODUCTS_INDEX_SEO,
  SALES_BRANDS,
  SALES_CATEGORIES,
} from "../src/config/product-seo.js";
import { PAGE_SIZE, skuLinks } from "../src/config/series.js";
import { featured } from "./featured.mjs";
import { renderToStaticMarkup } from "react-dom/server";
import { renderSku } from "../src/components/sku.js";
import PRODUCTS from "../src/config/products.js";
import { brands, brandLinks, seriesLinks, storeItemUrl } from "../src/config/catalog-links.js";
import { PRODUCT_CATALOG } from "../src/config/product-catalog.js";
import {
  PC_PARTS_INDEX_SEO,
  PC_PARTS_DETAILS,
  PC_PARTS_DETAIL_SEO,
} from "../src/config/pc-parts-catalog.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const distDir = join(__dirname, "..", "dist");

function renderLinks(links) {
  return `<ul>${links.map(({ url, label }) =>
    `<li><a href="${escapeHtml(url)}">${escapeHtml(label)}</a></li>`
  ).join("")}</ul>`;
}

function escapeHtml(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Replace a specific <link rel="canonical" href="..."> in the HTML.
function setCanonical(html, url) {
  return html.replace(
    /<link rel="canonical" href="[^"]*"\s*\/>/,
    `<link rel="canonical" href="${url}" />`,
  );
}

function setTitle(html, title) {
  return html.replace(/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`);
}

function setMetaDescription(html, desc) {
  return html.replace(
    /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="description" content="${escapeHtml(desc)}" />`,
  );
}

function setOgMeta(html, { url, title, description }) {
  let out = html;
  out = out.replace(
    /<meta property="og:url" content="[^"]*"\s*\/>/,
    `<meta property="og:url" content="${url}" />`,
  );
  out = out.replace(
    /<meta\s+property="og:title"\s+content="[\s\S]*?"\s*\/>/,
    `<meta property="og:title" content="${escapeHtml(title)}" />`,
  );
  out = out.replace(
    /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta property="og:description" content="${escapeHtml(description)}" />`,
  );
  out = out.replace(
    /<meta name="twitter:url" content="[^"]*"\s*\/>/,
    `<meta name="twitter:url" content="${url}" />`,
  );
  out = out.replace(
    /<meta\s+name="twitter:title"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="twitter:title" content="${escapeHtml(title)}" />`,
  );
  out = out.replace(
    /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="twitter:description" content="${escapeHtml(description)}" />`,
  );
  return out;
}

// 生成产品页静态正文（含 H1、简介、产品表格），注入 <div id="root">。
function renderStaticProductBody({ brand, model, type, items }) {
  const typeLong =
    {
      "Molded case circuit breaker": "molded case circuit breakers (MCCB)",
      "Miniature circuit breaker": "miniature circuit breakers (MCB)",
      "Residual Current Circuit Breaker": "residual current circuit breakers (RCBO)",
      VFD: "variable frequency drives (VFD)",
      Contactor: "contactors",
      "AC contactor": "AC contactors",
      "Power Contactor": "power contactors",
      "Contactor Relay": "contactor relays",
      PLC: "PLC programmable logic controllers",
      touchscreen: "HMI touch panels",
      "Servo motor": "servo motors and drives",
    }[type] || type;

  const rows = (items || []).slice(0, PAGE_SIZE);
  const specs = {};
  for (const it of rows) {
    if (!it.remark) continue;
    for (const part of String(it.remark).split("|")) {
      const m = part.match(/^\s*([^:：]+)[:：]\s*(.+?)\s*$/);
      if (m && !specs[m[1].trim()]) specs[m[1].trim()] = m[2].trim();
    }
  }
  const specKeys = Object.keys(specs).slice(0, 12);

  const links = skuLinks(featured, model);
  const tableRows = rows
    .map((it) => {
      const spec = String(it.remark || "")
        .split("|")
        .map((s) => escapeHtml(s.trim()))
        .filter(Boolean)
        .join("<br>");
      return `<tr><td><a href="${escapeHtml(storeItemUrl(model, it))}">${escapeHtml(it.orderId)}</a></td><td>${escapeHtml(
        it.model,
      )}</td><td>${spec || "Request specifications"}</td><td>${escapeHtml(it.showPrice || it.price || "Request a quote")}</td></tr>`;
    })
    .join("\n");

  const specsHtml = specKeys.length
    ? `<h2>${escapeHtml(brand)} ${escapeHtml(model)} Specifications</h2>
  <ul>
${specKeys.map((k) => `    <li><strong>${escapeHtml(k)}:</strong> ${escapeHtml(specs[k])}</li>`).join("\n")}
  </ul>`
    : "";

  const tableHtml = rows.length
    ? `<h2>${escapeHtml(brand)} ${escapeHtml(model)} Price List</h2>
  <p>The table below shows reference prices for select ${escapeHtml(
    model,
  )} models. Prices are indicative only; contact us for a firm quotation.</p>
  <table>
    <thead><tr><th>Order ID</th><th>Model</th><th>Specification</th><th>Price (CNY/pcs)</th></tr></thead>
    <tbody>
${tableRows}
    </tbody>
  </table>`
    : "";

  return `
  <div id="root">
    <h1>${escapeHtml(brand)} ${escapeHtml(model)} ${escapeHtml(
      type,
    )} – Products &amp; Price List</h1>
    <p>Browse genuine ${escapeHtml(brand)} ${escapeHtml(
      model,
    )} ${escapeHtml(typeLong)} with reference prices and specifications. Toastduck International is a Hong Kong-based supplier of industrial electrical components, serving global clients since 2023.</p>
    <nav aria-label="Related series and store models">${renderLinks(seriesLinks(model))}</nav>
${links.length ? `<nav aria-label="Model specifications">${renderLinks(links)}</nav>` : ""}
${specsHtml}
${tableHtml}
    <h2>Order ${escapeHtml(model)} from Toastduck</h2>
    <p>Request a quote or datasheet for ${escapeHtml(brand)} ${escapeHtml(
      model,
    )}: email <a href="mailto:info@toastduck.com">info@toastduck.com</a> or contact us via the website contact form.</p>
  </div>`;
}

function renderStaticProductsIndexBody() {
  const brandList = SALES_BRANDS.map((brand) => {
    const entry = brands.find(item => brand.toLowerCase().startsWith(item.slug));
    return entry ? `<li><a href="${entry.url}">${escapeHtml(brand)}</a></li>` : `<li>${escapeHtml(brand)}</li>`;
  }).join("\n");
  const categorySections = SALES_CATEGORIES.map((category) => {
    const models = category.types
      ? Object.entries(PRODUCT_CATALOG).flatMap(([brand, products]) =>
          products
            .filter((product) => category.types.includes(product.type))
            .map((product) => ({ brand, ...product })),
        )
      : [];
    const modelLinks = models.length
      ? `<ul>\n${models
          .map(
            ({ brand, model }) =>
              `      <li><a href="${SITE_URL}/products/${encodeURIComponent(model)}/">${escapeHtml(brand)} ${escapeHtml(model)}</a></li>`,
          )
          .join("\n")}\n    </ul>`
      : `<p>Contact us with your required brand and model for availability, specifications and a quotation.</p>`;
    return `  <section>\n    <h2>${escapeHtml(category.name)}</h2>\n    <p>${escapeHtml(category.terms)}.</p>\n    ${modelLinks}\n  </section>`;
  }).join("\n");

  return `
  <div id="root">
    <h1>Industrial Electrical Products and Automation Components</h1>
    <p>Source PLCs, HMIs, VFDs and inverters, soft starters, circuit breakers, isolators, changeover switches, contactors, relays and limit switches. Browse model specifications and indicative prices or request a quotation from Toastduck International.</p>
    <h2>Brands we supply</h2>
    <p>We support sourcing and product inquiries across leading industrial electrical and automation brands:</p>
    <ul>${brandList}</ul>
${categorySections}
    <p>For an accurate quote, include the brand, complete model number, required quantity and destination.</p>
  </div>`;
}

// 生成产品页 Product JSON-LD，插入 </head> 前。
// image 必填（Google Product 富媒体结果要求），优先用首张产品图，无则回退品牌 banner。
function renderProductJsonLd({ brand, model, type, url, description, price, image }) {
  const imageUrl = image || `${SITE_URL}/images/toastduck_banner_3x_black.png`;
  const data = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${brand} ${model} ${type}`,
    description,
    image: [imageUrl],
    brand: { "@type": "Brand", name: brand },
    sku: model,
    url,
    ...(price ? { offers: {
      "@type": "Offer",
      priceCurrency: "CNY",
      price,
      url,
    } } : {}),
  };
  return `<script type="application/ld+json">\n${JSON.stringify(
    data,
    null,
    2,
  )}\n</script>`;
}

// 生成 news 文章静态正文，注入 <div id="root">。
function renderStaticNewsBody(article) {
  return `
  <div id="root">
    <h1>${escapeHtml(article.title)}</h1>
    <p><time datetime="${escapeHtml(article.publishedAt || "")}">${escapeHtml(
      (article.publishedAt || "").slice(0, 10),
    )}</time></p>
    ${article.content || ""}
    <p><a href="${SITE_URL}/news/">Back to all news</a></p>
  </div>`;
}

// 生成 /pc-parts/:model 的静态正文：型号、规格、参考价表格。
// 只要该型号有一张图，就在静态表格里带上 Image 列，方便图片搜索抓取。
function renderStaticPcPartsBody({
  title,
  subtitle,
  condition,
  items,
  image: modelImage,
}) {
  const hasImage = Boolean(modelImage) || items.some((it) => it.image || it.url);
  const rows = items
    .map((it) => {
      const src = it.image || it.url || modelImage || "";
      const imageCell = hasImage
        ? `<td>${src ? `<img src="${escapeHtml(src)}" alt="${escapeHtml(`${it.model} ${it.spec}`)}" width="96">` : "&mdash;"}</td>`
        : "";
      return `<tr>${imageCell}<td>${escapeHtml(it.model)}</td><td>${escapeHtml(
        it.spec,
      )}</td><td>${it.price == null || it.price === "" ? "On request" : escapeHtml(it.price)}</td></tr>`;
    })
    .join("\n");
  const imageHead = hasImage ? "<th>Image</th>" : "";
  return `
  <div id="root">
    <h1>${escapeHtml(title)} – ${escapeHtml(subtitle)}</h1>
    <p>${escapeHtml(condition)} ${escapeHtml(
      title,
    )} supplied by Toastduck International. The table below lists every variant with a reference price in CNY per piece.</p>
    <table>
      <thead><tr>${imageHead}<th>Model</th><th>Specification</th><th>Price (CNY/pcs)</th></tr></thead>
      <tbody>
${rows}
      </tbody>
    </table>
    <p>Prices are for reference only. For an actual quote, email <a href="mailto:info@toastduck.com">info@toastduck.com</a> or use the website contact form.</p>
    <p><a href="${SITE_URL}/pc-parts/">Back to all PC parts</a></p>
  </div>`;
}

function renderPage(template, { url, title, description, keywords = [] }) {
  let html = template;
  html = setCanonical(html, url);
  html = setTitle(html, title);
  html = setMetaDescription(html, description);
  html = setOgMeta(html, { url, title, description });
  html = html.replace(
    /<meta\s+name="keywords"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="keywords" content="${escapeHtml(keywords.join(", "))}" />`,
  );
  return html;
}

function injectBody(html, bodyHtml) {
  return html.replace(/<div id="root"><\/div>/, bodyHtml);
}

function injectJsonLd(html, ldHtml) {
  return html.replace(/<\/head>/, `${ldHtml}\n  </head>`);
}

function writeHtml(relativePath, html) {
  const abs = join(distDir, relativePath);
  mkdirSync(dirname(abs), { recursive: true });
  writeFileSync(abs, html, "utf-8");
  console.log("  wrote", relativePath);
}

function buildSitemap(productRoutes, newsRoutes, pcPartsRoutes = []) {
  const urls = [];
  urls.push({ loc: `${SITE_URL}/`, priority: "0.8", changefreq: "weekly" });
  urls.push({ loc: `${SITE_URL}/news/`, priority: "0.6", changefreq: "daily" });
  urls.push({ loc: `${SITE_URL}/products/`, priority: "0.7", changefreq: "weekly" });
  urls.push({ loc: `${SITE_URL}/pc-parts/`, priority: "0.7", changefreq: "weekly" });
  for (const r of [...productRoutes, ...featured]) {
    urls.push({ loc: r.url, priority: "0.8", changefreq: "weekly" });
  }
  for (const r of pcPartsRoutes) {
    urls.push({ loc: r.url, priority: "0.6", changefreq: "weekly" });
  }
  for (const r of newsRoutes || []) {
    urls.push({ loc: r.url, priority: "0.5", changefreq: "weekly" });
  }
  for (const brand of brands) urls.push({ loc: brand.url, priority: "0.7", changefreq: "weekly" });
  const body = urls
    .map(
      (u) => `  <url>
    <loc>${u.loc}</loc>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`,
    )
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
}

async function main() {
  const template = readFileSync(join(distDir, "index.html"), "utf-8");
  const productRoutes = Object.values(getProductSEO());

  // News article routes from public/news/data.json (source of truth).
  let newsRoutes = [];
  const publicNewsDataPath = join(__dirname, "..", "public", "news", "data.json");
  const distNewsDataPath = join(distDir, "news", "data.json");
  const newsDataPath = existsSync(publicNewsDataPath)
    ? publicNewsDataPath
    : distNewsDataPath;
  let newsData = { articles: [] };
  try {
    newsData = JSON.parse(readFileSync(newsDataPath, "utf-8"));
    newsRoutes = (newsData.articles || [])
      .map((a) => a.url)
      .filter(Boolean)
      .map((id) => ({ url: `${SITE_URL}/news/${encodeURIComponent(id)}/` }));
  } catch (err) {
    console.warn(`  Skipping news sitemap entries (${newsDataPath}): ${err.message}`);
  }

  console.log(`Prerendering ${productRoutes.length} product routes...`);

  const homeLinks = [
    { url: PRODUCTS_INDEX_SEO.url, label: "Electrical products" },
    { url: PC_PARTS_INDEX_SEO.url, label: "PC parts" },
    { url: `${SITE_URL}/news/`, label: "News" },
    { url: "https://www.toastduck.com/cn/store", label: "Shop by model" },
  ];
  writeHtml("index.html", injectBody(template, `<div id="root">
    <h1>Industrial Electrical Components Supplier</h1>
    <p>Toastduck International supplies circuit breakers, contactors, drives and PLCs from Hong Kong. Compare product series, specifications and reference prices.</p>
    ${renderLinks(homeLinks)}
    <h2>Browse by brand</h2>${renderLinks(brandLinks)}
    <p>For a quotation, email the model number, quantity and destination to <a href="mailto:info@toastduck.com">info@toastduck.com</a>.</p>
  </div>`));

  for (const brand of brands) {
    writeHtml(`brands/${brand.slug}/index.html`, injectBody(renderPage(template, brand),
      `<div id="root"><a href="/products/">All products</a>
      <h1>${escapeHtml(brand.name)} product series</h1>
      <p>${escapeHtml(brand.description)}</p><p>${escapeHtml(brand.types)}</p>
      ${renderLinks(brand.links)}</div>`));
  }

  // /products index page
  const productsIndexHtml = injectBody(
    renderPage(template, PRODUCTS_INDEX_SEO),
    renderStaticProductsIndexBody(),
  );
  writeHtml("products/index.html", productsIndexHtml);

  // /pc-parts index page
  const pcPartsIndexHtml = injectBody(renderPage(template, PC_PARTS_INDEX_SEO),
    `<div id="root"><h1>PC parts catalog</h1><p>${escapeHtml(PC_PARTS_INDEX_SEO.description)}</p>
    ${renderLinks(Object.entries(PC_PARTS_DETAIL_SEO).map(([label, { url }]) => ({ label, url })))}</div>`);
  writeHtml("pc-parts/index.html", pcPartsIndexHtml);

  // /pc-parts/:model pages（静态正文，列出该型号下所有规格与参考价）
  const pcPartsRoutes = Object.keys(PC_PARTS_DETAILS).map((model) => {
    const detail = PC_PARTS_DETAILS[model];
    let html = renderPage(template, PC_PARTS_DETAIL_SEO[model]);
    html = injectBody(html, renderStaticPcPartsBody(detail));
    writeHtml(`pc-parts/${model}/index.html`, html);
    return PC_PARTS_DETAIL_SEO[model];
  });

  // /products/:type pages (static body + Product schema)
  for (const route of productRoutes) {
    const items = PRODUCTS[route.model];
    if (!items?.length) throw new Error(`Missing data for ${route.model}`);
    const firstPrice = items[0].showPrice || items[0].price;
    // 首张产品图（item.url），供 Product schema 的 image 使用
    const firstImage = items.find((it) => it.url)?.url || "";
    let html = renderPage(template, {
      url: route.url,
      title: route.title,
      description: route.description,
      keywords: route.searchTerms,
    });
    html = injectBody(
      html,
      renderStaticProductBody({ ...route, items }),
    );
    html = injectJsonLd(html, `<script type="application/ld+json">${JSON.stringify({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Products", item: `${SITE_URL}/products/` },
        { "@type": "ListItem", position: 2, name: `${route.brand} ${route.model}`, item: route.url },
      ],
    }).replace(/</g, "\\u003c")}</script>`);
    html = injectJsonLd(
      html,
      renderProductJsonLd({ ...route, price: firstPrice, image: firstImage }),
    );
    writeHtml(`products/${route.model}/index.html`, html);
  }

  for (const sku of featured) {
    const { item } = sku;
    let html = renderPage(template, sku);
    html = injectBody(html, '<div id="root">' + renderToStaticMarkup(renderSku(sku)) + '</div>');
    html = injectJsonLd(html, renderProductJsonLd({
      ...sku, model: item.orderId, image: item.url, price: item.showPrice || item.price,
    }));
    writeHtml("products/" + sku.series + "/" + item.orderId + "/index.html", html);
  }

  // /news index page
  const newsIndexHtml = (() => {
    let html = renderPage(template, {
      url: `${SITE_URL}/news/`,
      title: "News & Updates | Toastduck International",
      description:
        "Latest news, product updates and company announcements from Toastduck International, Hong Kong.",
    });
    const list = (newsData.articles || [])
      .map(
        (a) =>
          `<li><a href="${SITE_URL}/news/${encodeURIComponent(
            a.url,
          )}/">${escapeHtml(a.title)}</a></li>`,
      )
      .join("\n");
    const body = `<div id="root"><h1>News &amp; Updates</h1><ul>\n${list}\n</ul></div>`;
    return injectBody(html, body);
  })();
  writeHtml("news/index.html", newsIndexHtml);

  // /news/:id pages (static body)
  for (const a of newsData.articles || []) {
    if (!a.url) continue;
    let html = renderPage(template, {
      url: `${SITE_URL}/news/${encodeURIComponent(a.url)}/`,
      title: `${a.title} | Toastduck`,
      description: (a.description || a.title || "").slice(0, 160),
    });
    if (a.ogImage) {
      html = html.replace(
        /((?:property="og:image"|name="twitter:image")\s+content=")[^"]*"/g,
        `$1${escapeHtml(new URL(a.ogImage, SITE_URL).href)}"`,
      );
    }
    html = injectBody(html, renderStaticNewsBody(a));
    writeHtml(`news/${a.url}/index.html`, html);
  }

  // sitemap.xml
  const sitemap = buildSitemap(productRoutes, newsRoutes, pcPartsRoutes);
  writeFileSync(join(distDir, "sitemap.xml"), sitemap, "utf-8");
  console.log(
    `  wrote sitemap.xml (${productRoutes.length + featured.length + pcPartsRoutes.length + brands.length + 4 + newsRoutes.length} URLs)`,
  );

  console.log("Post-build SEO prerender complete.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
