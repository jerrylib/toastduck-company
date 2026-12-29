import { createElement as h } from "react";

// The build and browser use the same React tree for SKU pages.
export function renderSku({ brand, series, type, item, parent, store }) {
  const name = brand + " " + item.orderId;
  const specs = item.remark.split("|").map(s => s.trim()).filter(s => !s.endsWith(": -"));
  return h("main", { className: "container py-12" },
    h("a", { href: new URL(parent).pathname }, "← All " + series + " models"),
    h("header", { className: "tbx-head" },
      h("h1", null, name),
      h("p", null, item.model === item.orderId ? type : item.model)),
    h("div", { className: "grid gap-8 md:grid-cols-2" },
      h("img", { src: item.url, alt: name, className: "w-full h-72 object-contain" }),
      h("section", { className: "space-y-4" },
        h("h2", null, "Specifications"),
        h("ul", null, specs.map(s => h("li", { key: s }, s))),
        h("p", null, "Reference price: CNY " + (item.showPrice || item.price)),
        h("p", null, "Send the quantity and destination for a current quote."),
        h("a", { className: "block underline", href: store }, "View in store"),
        h("a", { className: "block underline", href: "https://wa.me/8613459831691?text=" +
          encodeURIComponent("Please quote " + name) }, "Request a WhatsApp quote"))));
}
