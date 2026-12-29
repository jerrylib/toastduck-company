export const PAGE_SIZE = 20;

export function skuLinks(featured, series) {
  return featured.filter(s => s.series === series).map(({ url, item }) => ({
    label: item.orderId + " specifications",
    url: new URL(url).pathname,
  }));
}
