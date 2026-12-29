import { brands } from "../config/catalog-links";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import {
  getProductSEO,
  PRODUCTS_INDEX_SEO,
  SITE_URL,
} from "../config/product-seo";
import {
  PC_PARTS_INDEX_SEO,
  PC_PARTS_DETAIL_SEO,
} from "../config/pc-parts-catalog";

const HOME_SEO = {
  url: `${SITE_URL}/`,
  title: "Industrial Electrical Components Supplier | Toastduck International",
  description:
    "Explore ABB, Schneider Electric and Siemens industrial electrical components, including circuit breakers, PLCs, variable frequency drives and contactors. Contact Toastduck International for product information.",
};

const NEWS_SEO = {
  url: `${SITE_URL}/news/`,
  title: "News & Updates | Toastduck International",
  description:
    "Latest news, product updates and company announcements from Toastduck International, Hong Kong.",
};

function setMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setCanonical(url) {
  let el = document.head.querySelector('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", url);
}

function applySEO({ url, title, description }) {
  document.title = title;
  setMeta("name", "description", description);
  setMeta("property", "og:url", url);
  setMeta("property", "og:title", title);
  setMeta("property", "og:description", description);
  setMeta("name", "twitter:url", url);
  setMeta("name", "twitter:title", title);
  setMeta("name", "twitter:description", description);
  setCanonical(url);
}

// Match /products and /products/:type
function parseProductsPath(pathname) {
  const clean = pathname.replace(/\/+$/, "") || "/";
  if (clean === "/products") return { kind: "productsIndex" };
  const m = clean.match(/^\/products\/(.+)$/);
  if (m) return { kind: "productDetail", type: decodeURIComponent(m[1]) };
  return null;
}

const productSEO = getProductSEO();

export default function SeoSync() {
  const location = useLocation();

  useEffect(() => {
    const sku = import.meta.env.FEATURED.find(s => new URL(s.url).pathname === location.pathname.replace(/\/+$/, "") + "/");
    if (sku) return applySEO(sku);
    const brand = brands.find(item => new URL(item.url).pathname === location.pathname.replace(/\/+$/, "") + "/");
    if (brand) {
      applySEO(brand);
      return;
    }
    const p = parseProductsPath(location.pathname);
    if (p) {
      if (p.kind === "productsIndex") {
        applySEO(PRODUCTS_INDEX_SEO);
      } else if (p.kind === "productDetail" && productSEO[p.type]) {
        applySEO(productSEO[p.type]);
      }
      return;
    }
    const newsDetail = location.pathname.match(/^\/news\/([^/]+)\/*$/);
    if (newsDetail) {
      let active = true;
      fetch("/news/data.json")
        .then((response) => response.ok ? response.json() : null)
        .then((data) => {
          const article = data?.articles?.find((item) => encodeURIComponent(item.url) === newsDetail[1] || item.url === newsDetail[1]);
          if (!active || !article) return;
          applySEO({
            url: `${SITE_URL}/news/${encodeURIComponent(article.url)}/`,
            title: `${article.title} | Toastduck`,
            description: (article.description || article.title).slice(0, 160),
          });
        })
        .catch(() => {});
      return () => { active = false; };
    }
    if (location.pathname.startsWith("/news")) {
      applySEO(NEWS_SEO);
      return;
    }
    if (location.pathname.replace(/\/+$/, "") === "/pc-parts") {
      applySEO(PC_PARTS_INDEX_SEO);
      return;
    }
    // /pc-parts/:model，如 /pc-parts/RAM
    const pcPartsDetail = location.pathname.match(/^\/pc-parts\/(.+?)\/*$/);
    if (pcPartsDetail) {
      let name = pcPartsDetail[1];
      try {
        name = decodeURIComponent(name);
      } catch {
        // 非法转义序列，按原样比对
      }
      const key = Object.keys(PC_PARTS_DETAIL_SEO).find(
        (k) => k.toLowerCase() === name.toLowerCase()
      );
      if (key) {
        applySEO(PC_PARTS_DETAIL_SEO[key]);
        return;
      }
    }
    // default: home
    applySEO(HOME_SEO);
  }, [location.pathname]);

  return null;
}
