// Shared product catalog metadata for SEO and build-time prerendering.
import { PRODUCT_CATALOG } from "./product-catalog.js";

export const SITE_URL = "https://company.toastduck.com";

const TYPE_LABELS = {
  "Molded case circuit breaker": { short: "MCCB", long: "molded case circuit breakers (MCCB)" },
  "Miniature circuit breaker": { short: "MCB", long: "miniature circuit breakers (MCB)" },
  "Residual Current Circuit Breaker": { short: "RCBO", long: "residual current circuit breakers" },
  "Motor circuit breaker": { short: "Motor Protection", long: "motor circuit breakers" },
  VFD: { short: "VFD", long: "variable frequency drives (VFD)" },
  Contactor: { short: "Contactor", long: "contactors" },
  "AC contactor": { short: "AC Contactor", long: "AC contactors" },
  "Power Contactor": { short: "Power Contactor", long: "power contactors" },
  "Contactor Relay": { short: "Contactor Relay", long: "contactor relays" },
  PLC: { short: "PLC", long: "PLC programmable logic controllers" },
  touchscreen: { short: "HMI", long: "HMI touch panels" },
  "Servo motor": { short: "Servo", long: "servo motors and drives" },
};

const TYPE_SEARCH_TERMS = {
  "Molded case circuit breaker": ["MCCB", "molded case breaker", "circuit breaker"],
  "Miniature circuit breaker": ["MCB", "miniature circuit breaker", "low-voltage breaker"],
  "Residual Current Circuit Breaker": ["residual current circuit breaker", "RCBO", "leakage protection breaker"],
  "Motor circuit breaker": ["motor circuit breaker", "motor protection breaker"],
  VFD: ["VFD", "variable frequency drive", "AC drive", "inverter drive"],
  Contactor: ["contactor", "magnetic contactor"],
  "AC contactor": ["AC contactor", "magnetic contactor"],
  "Power Contactor": ["power contactor", "motor contactor"],
  "Contactor Relay": ["contactor relay", "control relay"],
  PLC: ["PLC", "programmable logic controller", "industrial automation controller"],
  touchscreen: ["HMI", "industrial HMI", "operator panel", "touch panel"],
  "Servo motor": ["servo motor", "servo drive", "motion control"],
};

export const BRAND_PRODUCTS = Object.entries(PRODUCT_CATALOG).map(
  ([brand, items]) => ({ brand, items }),
);

// Commercial brands and product families the business supports. Some families
// are quote-led and do not yet have model-level records in PRODUCT_CATALOG.
export const SALES_BRANDS = [
  "ABB",
  "Schneider Electric",
  "Siemens",
  "Omron",
  "Eaton",
  "Mitsubishi Electric",
  "Delta",
  "Fluke",
  "CHINT",
  "Delixi",
  "Panasonic",
];

export const SALES_CATEGORIES = [
  { name: "PLC", terms: "programmable logic controllers", types: ["PLC"] },
  { name: "HMI", terms: "operator panels and touchscreens", types: ["touchscreen"] },
  { name: "VFDs and inverters", terms: "variable frequency drives and AC drives", types: ["VFD"] },
  { name: "Soft starters", terms: "motor soft starters" },
  { name: "Circuit breakers", terms: "MCCB, MCB and motor protection breakers", types: ["Molded case circuit breaker", "Miniature circuit breaker", "Motor circuit breaker", "Residual Current Circuit Breaker"] },
  { name: "Isolators", terms: "switch disconnectors and isolator switches" },
  { name: "Changeover switches", terms: "manual and automatic transfer switches" },
  { name: "Contactors", terms: "AC contactors, power contactors and contactor relays", types: ["Contactor", "AC contactor", "Power Contactor", "Contactor Relay"] },
  { name: "Relays", terms: "industrial control and protection relays", types: ["Contactor Relay"] },
  { name: "Limit switches", terms: "industrial position and travel limit switches" },
  { name: "Servo motors and drives", terms: "servo motors and motion control", types: ["Servo motor"] },
];

export function getProductSEO() {
  const map = {};
  for (const { brand, items } of BRAND_PRODUCTS) {
    for (const { model, type } of items) {
      if (!type) continue;
      const labels = TYPE_LABELS[type] || { short: type, long: type };
      const searchTerms = TYPE_SEARCH_TERMS[type] || [labels.short, labels.long];
      const url = `${SITE_URL}/products/${encodeURIComponent(model)}/`;
      map[model] = {
        model,
        brand,
        type,
        searchTerms,
        url,
        title: `${brand} ${model} ${labels.short} | Specs & Price | Toastduck`,
        description: `${brand} ${model} ${labels.long}: specifications and indicative CNY prices. Request a quote or datasheet from Toastduck International.`,
      };
    }
  }
  return map;
}

export const PRODUCTS_INDEX_SEO = {
  url: `${SITE_URL}/products/`,
  title: "Industrial Electrical Products & Automation | Toastduck",
  description:
    "Source PLCs, HMIs, VFDs, breakers, soft starters, isolators, changeover switches, contactors, relays and limit switches from leading brands. Request a quote.",
};
