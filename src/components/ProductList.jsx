import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import PRODUCTS from "../config/products";
import { PRODUCT_CATALOG } from "../config/product-catalog";
import ProductPageNotice from "./ProductPageNotice";

const ProductList = () => {
  const brands = [
    "Chint",
    "DELIXI",
    "ABB",
    "Schneider",
    "Siemens",
    "Panasonic",
  ];

  // 从 sessionStorage 恢复上次选中的标签，校验合法性后回退到默认值
  const STORAGE_KEY = "productList.activeTab";
  const [activeTab, setActiveTab] = useState(() => {
    const saved = sessionStorage.getItem(STORAGE_KEY);
    return brands.includes(saved) ? saved : "Chint";
  });
  const navigate = useNavigate();

  const handleClick = (model) => {
    if (model) {
      // 必须在当前路由后面追加型号，相对路径会被 React Router 解析成 /型号
      navigate(`/products/${encodeURIComponent(model)}`);
    }
  };

  const handleTabClick = (brand) => {
    setActiveTab(brand);
    sessionStorage.setItem(STORAGE_KEY, brand);
  };

  return (
    <section>
      <div className="container">
        <header className="tbx-head">
          <span className="eyebrow">Catalogue</span>
          <h1>Product index</h1>
          <p>
            Browse industrial electrical products by brand and model. The catalogue includes
            circuit breakers, variable frequency drives, PLCs, contactors and related products.
          </p>
        </header>

        <ProductPageNotice />

        {/* 品牌切换 */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {brands.map((brand) => (
            <button
              key={brand}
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
                    onClick={() => handleClick(product.model)}
                  >
                    {product.model} (
                    <span className="text-red-400 text-sm">
                      {PRODUCTS[product.model]?.length || 0}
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
          For more product information, please contact us.
        </p>
      </div>
    </section>
  );
};

export default ProductList;
