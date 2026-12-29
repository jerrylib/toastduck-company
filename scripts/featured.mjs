import products from "../src/config/products.js";
import { getProductSEO } from "../src/config/product-seo.js";
import { storeItemUrl } from "../src/config/catalog-links.js";

const selection = { GV2: ["GV2L05", "GV2LE32", "GV2LE14"], ATV320: ["ATV320U07N4B"] };
const routes = getProductSEO();
export const featured = Object.entries(selection).flatMap(([series, ids]) =>
  ids.map(id => {
    const matches = products[series].filter(row => row.orderId === id);
    const item = matches[0];
    if (matches.length !== 1 || !item.url || !item.remark || !/^[A-Za-z0-9-]+$/.test(id)) {
      throw new Error("Invalid featured product " + id);
    }
    const { brand, type, url } = routes[series];
    const store = storeItemUrl(series, item);
    if (!store.includes("/products/")) throw new Error("Missing store match " + id);
    return {
      brand, type, series, item, store, parent: url,
      url: url + id + "/",
      title: brand + " " + id + " " + type + " | Toastduck",
      description: (brand + " " + id + " specifications and reference price. " + item.remark).slice(0, 160),
    };
  })
);
