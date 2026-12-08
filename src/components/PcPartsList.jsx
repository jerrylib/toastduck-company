import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  PC_PARTS_CATALOG,
  PC_PARTS_DETAILS,
} from "../config/pc-parts-catalog";

// PC parts listing, mirroring the /products page layout (ProductList.jsx):
// brand tabs + a Model / Type table. Models that have variants registered in
// PC_PARTS_DETAILS show the variant count and link to /pc-parts/<model>.
const PcPartsList = () => {
  const brands = Object.keys(PC_PARTS_CATALOG);

  // 从 sessionStorage 恢复上次选中的标签，校验合法性后回退到默认值
  const STORAGE_KEY = "pcPartsList.activeTab";
  const [activeTab, setActiveTab] = useState(() => {
    const saved = sessionStorage.getItem(STORAGE_KEY);
    return brands.includes(saved) ? saved : brands[0];
  });
  const navigate = useNavigate();

  // 与 /products 一致：点击型号进入明细页，列出该型号下所有规格与报价
  const handleClick = (model) => {
    if (PC_PARTS_DETAILS[model]) {
      navigate(`/pc-parts/${encodeURIComponent(model)}`);
    }
  };

  const handleTabClick = (brand) => {
    setActiveTab(brand);
    sessionStorage.setItem(STORAGE_KEY, brand);
  };

  const items = PC_PARTS_CATALOG[activeTab] || [];

  return (
    <section className="section-lg bg-default mt-[30px]">
      <div className="container mx-auto px-4">
        {/* 页面标题（B 版内页统一样式） */}
        <header className="tbx-head">
          <span className="eyebrow">PC parts</span>
          <h1>Components &amp; upgrades</h1>
          <p>
            RAM, storage, processors and graphics cards — new or used, tested before
            dispatch. Click a category to see models and reference prices.
          </p>
        </header>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-8">
          {brands.map((brand) => (
            <button
              key={brand}
              onClick={() => handleTabClick(brand)}
              className={`px-4 py-2 md:px-6 md:py-3 text-sm md:text-base font-medium rounded transition-all duration-200 ${
                activeTab === brand
                  ? "bg-sky-700 text-white shadow-md"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {brand}
            </button>
          ))}
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse bg-white shadow-lg rounded-lg overflow-hidden">
            <thead>
              <tr className="bg-sky-700 text-white">
                <th className="px-4 py-3 text-left text-sm md:text-base font-semibold">
                  Model
                </th>
                <th className="px-4 py-3 text-left text-sm md:text-base font-semibold">
                  Type
                </th>
              </tr>
            </thead>
            <tbody>
              {items.map((product, index) => {
                const variants = PC_PARTS_DETAILS[product.model]?.items.length;
                return (
                  <tr
                    key={`${product.model}-${index}`}
                    className={`border-b border-gray-100 ${
                      index % 2 === 0 ? "bg-gray-50" : "bg-white"
                    } hover:bg-sky-50 transition-colors duration-150`}
                  >
                    <td
                      className={`px-4 py-3 text-sm md:text-base font-medium ${
                        variants
                          ? "text-blue-600 cursor-pointer underline"
                          : "text-gray-800"
                      }`}
                      onClick={() => handleClick(product.model)}
                    >
                      {product.model}
                      {variants ? (
                        <>
                          {" ("}
                          <span className="text-red-400 text-sm-0">
                            {variants}
                          </span>
                          {")"}
                        </>
                      ) : null}
                    </td>
                    <td className="px-4 py-3 text-sm md:text-base text-gray-600">
                      {product.type}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <p className="text-center text-gray-500 text-sm mt-6">
          Click a model to see all variants and reference prices. For more
          product information, please contact us.
        </p>
      </div>
    </section>
  );
};

export default PcPartsList;