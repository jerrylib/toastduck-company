import { useMemo, useEffect, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { PC_PARTS_DETAILS } from "../config/pc-parts-catalog";

// Variant list for one /pc-parts model. Presentation is deliberately mirrored
// from the /products/:type page (Tmax.jsx) so both catalogs feel identical:
// notice -> Back + search -> Model/Specification/Price table -> pager -> note.
//
// Data stays fully separated from Tmax: this page reads PC_PARTS_DETAILS and
// nothing from PRODUCTS / the electrical product files. Columns specific to
// the electrical catalog (Thumbnail, OrderId) are omitted because loose PC
// parts carry neither.
const PAGE_SIZE = 20;

// 站点默认图：没有配置图片、或自定义图片加载失败时使用
const DEFAULT_IMAGE =
  "https://images.toastduck.com/default-01KPA529T747DE7ZV6D72A56TX.png";

const formatPrice = (price) => {
  if (price == null || price === "") {
    return <span className="text-gray-400">On request</span>;
  }
  return (
    <span className="font-bold text-rose-600">
      {Number(price).toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}
    </span>
  );
};

// 没有图片时的占位块，尺寸与 Tmax 的缩略图列一致（96px 宽），避免表格跳动
const ThumbPlaceholder = () => (
  <div className="w-24 h-16 rounded border border-dashed border-gray-300 bg-gray-50 flex flex-col items-center justify-center text-gray-400">
    <svg
      className="w-5 h-5"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14M4 6h16a1 1 0 011 1v10a1 1 0 01-1 1H4a1 1 0 01-1-1V7a1 1 0 011-1z"
      />
    </svg>
    <span className="text-[10px] mt-0.5">No image</span>
  </div>
);

// 模糊匹配：关键词可用空格分隔多个词（AND 关系），命中 model / spec / 价格任一即可
const matchesKeyword = (item, keyword) => {
  const terms = (keyword || "").toLowerCase().split(/\s+/).filter(Boolean);
  if (!terms.length) return true;
  const haystacks = [item.model || "", item.spec || "", String(item.price ?? "")]
    .map((text) => text.toLowerCase());
  return terms.every((term) => haystacks.some((text) => text.includes(term)));
};

const PcPartsDetail = () => {
  const { model } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const [keyword, setKeyword] = useState(
    () => searchParams.get("keyword") || ""
  );
  // 图片放大预览（与 Tmax 相同的交互）；null 表示关闭
  const [previewUrl, setPreviewUrl] = useState(null);
  // 加载失败的图片地址，失败后回退到占位块，避免出现浏览器的碎图图标
  const [failedImages, setFailedImages] = useState({});

  // 型号在路由里经过 encodeURIComponent（如 "SSD SATA" -> "SSD%20SATA"），
  // 这里同时兼容已解码/未解码、大小写不一致的情况，避免手改地址栏出空白页。
  const candidates = [String(model)];
  try {
    candidates.push(decodeURIComponent(String(model)));
  } catch {
    // 非法转义序列，忽略即可
  }
  const key = Object.keys(PC_PARTS_DETAILS).find((name) =>
    candidates.some((c) => c === name || c.toLowerCase() === name.toLowerCase())
  );
  const detail = key ? PC_PARTS_DETAILS[key] : null;

  // 与 Tmax 一致：keyword 写回 URL，方便刷新 / 分享后保持筛选；
  // 做幂等判断，避免挂载时把地址栏已有的 ?page=N 抹掉。
  useEffect(() => {
    const kw = keyword.trim();
    const urlKw = (searchParams.get("keyword") || "").trim();
    if (urlKw === kw) return;
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (kw) {
          next.set("keyword", kw);
        } else {
          next.delete("keyword");
        }
        next.delete("page");
        return next;
      },
      { replace: true }
    );
  }, [keyword, searchParams, setSearchParams]);

  const searched = useMemo(() => {
    const all = detail?.items || [];
    const kw = keyword.trim().toLowerCase();
    if (!kw) return all;
    return all.filter((item) => matchesKeyword(item, kw));
  }, [detail, keyword]);

  // 从 URL 读取当前页码（?page=N），无参数或非法值时默认第 1 页
  const parsedPage = parseInt(searchParams.get("page"), 10);
  const urlPage =
    Number.isInteger(parsedPage) && parsedPage >= 1 ? parsedPage : 1;

  const totalPages = Math.max(1, Math.ceil(searched.length / PAGE_SIZE));
  const currentPage = Math.min(urlPage, totalPages);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentPage]);

  const currentData = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return searched.slice(start, start + PAGE_SIZE);
  }, [searched, currentPage]);

  // 分页链接：保留关键词，第 1 页不带 ?page=
  const basePath = `/pc-parts/${encodeURIComponent(key || model || "")}/`;
  const getPageUrl = (page) => {
    const p = Math.max(1, page);
    const kw = keyword.trim();
    const params = new URLSearchParams();
    if (kw) params.set("keyword", kw);
    if (p > 1) params.set("page", String(p));
    const qs = params.toString();
    return qs ? `${basePath}?${qs}` : basePath;
  };

  const visiblePages = useMemo(() => {
    if (totalPages <= 1) return [];
    const startPage = Math.max(1, currentPage - 3);
    const endPage = Math.min(totalPages, currentPage + 8);
    const pages = [];
    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }
    return pages;
  }, [totalPages, currentPage]);

  const openPreview = (url) => setPreviewUrl(url);
  const closePreview = () => setPreviewUrl(null);

  if (!detail) {
    return (
      <section className="section-lg bg-default mt-[30px]">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-500 mb-4">No data available.</p>
          <Link
            to="/pc-parts/"
            className="text-sm font-medium text-sky-700 hover:text-sky-900 hover:underline"
          >
            Back to PC Parts
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="section-lg bg-default mt-[30px]">
      <div className="container mx-auto px-4">
        {/* 页面标题（B 版内页统一样式） */}
        <header className="tbx-head">
          <span className="eyebrow">PC parts</span>
          <h1>{decodeURIComponent(model || "Models")}</h1>
          <p>
            Condition, specification and reference price for each listing — ask us on
            WhatsApp if you need a bulk quote.
          </p>
        </header>

        {/* Header：Back 按钮靠左，搜索框居中，同一行（与 Tmax 相同） */}
        <div className="relative mb-4 flex items-center justify-center">
          <Link
            to="/pc-parts/"
            className="absolute left-0 flex items-center text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors"
          >
            <svg
              className="w-4 h-4 mr-1.5 transition-transform duration-200 group-hover:-translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            Back
          </Link>
          <div className="relative w-full max-w-md">
            <svg
              className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M21 21l-4.35-4.35M17 10a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <input
              type="text"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="Search by Model / Specification..."
              className="w-full pl-10 pr-9 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
            />
            {keyword && (
              <button
                type="button"
                onClick={() => setKeyword("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 flex items-center justify-center w-5 h-5 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
                aria-label="Clear search"
              >
                &times;
              </button>
            )}
          </div>
        </div>

        {/* 型号与来源说明：/products 用面包屑体现型号，这里用一行小字补齐上下文 */}
        <p className="mb-3 text-center text-xs md:text-sm text-gray-500">
          {detail.title} · {detail.subtitle} · {detail.condition}
        </p>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse bg-white shadow-lg rounded-lg overflow-hidden">
            <thead>
              <tr className="bg-sky-700 text-white">
                <th className="px-3 py-2 text-left text-xs md:text-sm font-semibold">
                  Thumbnail
                </th>
                <th className="px-3 py-2 text-left text-xs md:text-sm font-semibold">
                  Model
                </th>
                <th className="px-3 py-2 text-left text-xs md:text-sm font-semibold">
                  Specification
                </th>
                <th className="px-3 py-2 text-right text-xs md:text-sm font-semibold whitespace-nowrap">
                  Price (CNY/pcs)
                </th>
              </tr>
            </thead>
            <tbody>
              {currentData.length > 0 ? (
                currentData.map((item, index) => {
                  // 单条优先，其次型号级主图（detail.image）；都没有或加载失败
                  // 时回退到站点默认图，默认图本身也失败才显示占位块。
                  const own = item.image || item.url || detail.image || "";
                  const useDefault = !own || failedImages[own];
                  const src = useDefault ? DEFAULT_IMAGE : own;
                  const showImage = !(useDefault && failedImages[DEFAULT_IMAGE]);
                  return (
                    <tr
                      key={`${item.model}-${item.spec}-${index}`}
                      className={`border-b border-gray-100 ${
                        index % 2 === 0 ? "bg-gray-50" : "bg-white"
                      } hover:bg-sky-50 transition-colors duration-150`}
                    >
                      <td className="px-3 py-1.5">
                        {showImage ? (
                          <button
                            type="button"
                            onClick={() => openPreview(src)}
                            className="block cursor-zoom-in focus:outline-none"
                            title="Click to enlarge"
                          >
                            <img
                              className="max-w-24 max-h-32 h-auto w-auto object-contain rounded border border-gray-200"
                              src={src}
                              alt={`${item.model} ${item.spec}`}
                              loading="lazy"
                              onError={() =>
                                setFailedImages((prev) => ({
                                  ...prev,
                                  [src]: true,
                                }))
                              }
                            />
                          </button>
                        ) : (
                          <ThumbPlaceholder />
                        )}
                      </td>
                      <td className="px-3 py-1.5 text-xs md:text-sm font-semibold text-gray-800 whitespace-nowrap">
                        {item.model}
                      </td>
                      <td className="px-3 py-1.5 text-xs md:text-sm text-gray-600 font-mono">
                        <div className="whitespace-nowrap">{item.spec}</div>
                      </td>
                      {/* <td className="px-3 py-1.5 text-xs md:text-sm text-right whitespace-nowrap">
                        {formatPrice(item.price)}
                      </td> */}
                      <td className="px-3 py-1.5 text-xs md:text-sm text-right whitespace-nowrap ">
                        <a target="__blank" href="https://www.toastduck.com/cn/categories/pc-parts" className="text-blue-600 cursor-pointer">View</a>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={4} className="text-center py-8 text-gray-400">
                    No data available
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* 可点击选择的分页栏（与 Tmax 同一套交互与样式） */}
        {totalPages > 1 && (
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-gray-200 bg-white px-4 py-3 mt-4 rounded-lg shadow-sm">
            <div className="text-sm text-gray-700">
              Showing{" "}
              <span className="font-medium">
                {(currentPage - 1) * PAGE_SIZE + 1}
              </span>{" "}
              to{" "}
              <span className="font-medium">
                {Math.min(currentPage * PAGE_SIZE, searched.length)}
              </span>{" "}
              of <span className="font-medium">{searched.length}</span> results
            </div>

            <div className="flex items-center flex-wrap gap-1">
              {currentPage > 1 ? (
                <Link
                  to={getPageUrl(currentPage - 1)}
                  rel="prev"
                  className="px-2.5 py-1 text-sm font-medium border border-gray-300 rounded-md transition-colors hover:bg-gray-100"
                >
                  &lt;
                </Link>
              ) : (
                <span className="px-2.5 py-1 text-sm font-medium border border-gray-300 rounded-md opacity-40 cursor-not-allowed">
                  &lt;
                </span>
              )}

              {visiblePages[0] > 1 && (
                <>
                  <Link
                    to={getPageUrl(1)}
                    className="min-w-[34px] h-[34px] p-2 text-center text-sm font-medium border border-gray-300 rounded-md transition-colors hover:bg-gray-100"
                  >
                    1
                  </Link>
                  {visiblePages[0] > 2 && (
                    <span className="px-1 text-gray-400">...</span>
                  )}
                </>
              )}

              {visiblePages.map((page) => {
                const isActive = page === currentPage;
                return (
                  <Link
                    key={page}
                    to={getPageUrl(page)}
                    aria-current={isActive ? "page" : undefined}
                    className={`min-w-[34px] h-[34px] p-2 text-center text-sm font-medium rounded-md transition-colors ${
                      isActive
                        ? "bg-sky-700 text-white shadow-sm"
                        : "border border-gray-300 text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    {page}
                  </Link>
                );
              })}

              {visiblePages[visiblePages.length - 1] < totalPages && (
                <>
                  {visiblePages[visiblePages.length - 1] < totalPages - 1 && (
                    <span className="px-1 text-gray-400">...</span>
                  )}
                  <Link
                    to={getPageUrl(totalPages)}
                    className="min-w-[34px] h-[34px] p-2 text-sm font-medium border border-gray-300 rounded-md transition-colors hover:bg-gray-100"
                  >
                    {totalPages}
                  </Link>
                </>
              )}

              {currentPage < totalPages ? (
                <Link
                  to={getPageUrl(currentPage + 1)}
                  rel="next"
                  className="px-2.5 py-1 text-sm font-medium border border-gray-300 rounded-md transition-colors hover:bg-gray-100"
                >
                  &gt;
                </Link>
              ) : (
                <span className="px-2.5 py-1 text-sm font-medium border border-gray-300 rounded-md opacity-40 cursor-not-allowed">
                  &gt;
                </span>
              )}
            </div>
          </div>
        )}

        <p className="text-center text-gray-500 text-xs md:text-sm mt-6 pt-4">
          Prices are for reference only. For actual quotes, please contact us.
        </p>
      </div>

      {/* 图片放大预览 Lightbox（与 Tmax 相同） */}
      {previewUrl && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          onClick={closePreview}
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            onClick={closePreview}
            className="absolute top-4 right-4 flex items-center justify-center w-10 h-10 rounded-full bg-white/20 text-white text-2xl leading-none hover:bg-white/40 transition-colors"
            aria-label="Close"
          >
            &times;
          </button>
          <img
            src={previewUrl}
            alt="preview"
            className="max-h-[90vh] max-w-[90vw] object-contain rounded-lg shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
};

export default PcPartsDetail;