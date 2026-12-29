import { useState } from "react";
import { Link } from "react-router-dom";
import { PRODUCT_CATALOG } from "../config/product-catalog";
import ProductPageNotice from "./ProductPageNotice";
import { SALES_BRANDS, SALES_CATEGORIES } from "../config/product-seo";

const PRODUCTS = import.meta.env.SERIES;

const ProductList = () => {
  const brands = [
    "ABB",
    "Schneider",
    "Chint",
    "DELIXI",
    "Siemens",
    "Panasonic",
  ];

  // 从 sessionStorage 恢复上次选中的标签，校验合法性后回退到默认值
  const STORAGE_KEY = "productList.activeTab";
  const [activeTab, setActiveTab] = useState(() => {
    const saved = sessionStorage.getItem(STORAGE_KEY);
    return brands.includes(saved) ? saved : "ABB";
  });
  const handleTabClick = (brand) => {
    setActiveTab(brand);
    sessionStorage.setItem(STORAGE_KEY, brand);
  };

  return (
    <section>
      <div className="container">
        <header className="tbx-head">
          <span className="eyebrow">Catalogue</span>
          <h1>Industrial Electrical Products</h1>
          <p>
            Source industrial electrical components and automation products by brand,
            category or model. Browse specifications and indicative prices for listed models,
            or contact us for a quote on other requirements.
          </p>
        </header>

        <ProductPageNotice />

        <details className="catalog-info">
          <summary>Supported brands and product categories</summary>
          <section className="mb-8" aria-labelledby="brands-we-supply">
            <h2 id="brands-we-supply" className="text-xl font-semibold mb-2">
              Brands we supply
            </h2>
            <p className="text-gray-600">
              Ask us to confirm model availability, specifications and current pricing for
              these brands.
            </p>
            <ul className="mt-3 flex flex-wrap gap-2" aria-label="Supported brands">
              {SALES_BRANDS.map((brand) => (
                <li key={brand} className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-700">
                  {brand === "Schneider" ? "Schneider Electric" : brand}
                </li>
              ))}
            </ul>
          </section>

          <section className="mb-8" aria-labelledby="product-categories">
            <h2 id="product-categories" className="text-xl font-semibold mb-3">
              Industrial product categories
            </h2>
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {SALES_CATEGORIES.map((category) => (
                <li key={category.name} className="rounded-lg border border-gray-200 p-3">
                  <h3 className="font-medium text-gray-900">{category.name}</h3>
                  <p className="mt-1 text-sm text-gray-600">{category.terms}</p>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-gray-600">
              Looking for PLC, HMI, VFD or inverter prices, a soft starter, circuit breaker,
              isolator, changeover switch, contactor, relay or limit switch? Send us the brand
              and model number for availability and a quotation.
            </p>
          </section>
        </details>

        {/* 品牌切换 */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {brands.map((brand) => (
            <button
              key={brand}
              aria-pressed={activeTab === brand}
              onClick={() => handleTabClick(brand)}
              className={`px-5 py-2.5 text-sm font-medium rounded-full transition-all duration-200 ${
                activeTab === brand
                  ? "bg-sky-700 text-white shadow"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {brand}
            </button>
          ))}
        </div>

        {/* 型号表 */}
        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th>Model</th>
                <th>Type</th>
              </tr>
            </thead>
            <tbody>
              {PRODUCT_CATALOG[activeTab].map((product) => (
                <tr key={product.model}>
                  <td
                    className={
                      PRODUCTS[product.model]
                        ? "text-blue-600 cursor-pointer font-medium"
                        : "text-gray-800"
                    }
                  >
                    <Link to={`/products/${encodeURIComponent(product.model)}/`}>{product.model}</Link> (
                    <span className="text-red-400 text-sm">
                      {PRODUCTS[product.model]?.count || 0}
                    </span>
                    )
                  </td>
                  <td className="text-gray-600">{product.type}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-center text-gray-500 text-sm mt-6">
          Looking for an industrial electrical component by model, specification or brand?
          Contact Toastduck for availability, datasheets and a quotation.
        </p>
      </div>
    </section>
  );
};

export default ProductList;
