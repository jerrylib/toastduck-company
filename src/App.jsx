import { BrandPage } from "./components/CatalogLinks";
import { brands } from "./config/catalog-links";
import WhatsApp from "./components/theme-b/WhatsApp";
import { lazy, Suspense, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import {
  Home,
  NavB,
  FooterB,
  NewsList,
  NewsDetail,
  Modal,
  ProductList,
  PcPartsList,
  PcPartsDetail,
} from "./components";
import { renderSku } from "./components/sku";

import SeoSync from "./components/SeoSync";
import "./App.css";
import "./styles/theme-b.css";
import "./styles/theme-b-inner.css";

import { HashRedirect } from "./HashRedirect";

const ProductSeriesDetail = lazy(() => import("./components/ProductSeriesDetail"));
// 让 /#services 这类带锚点的地址在刷新、直达、前进后退时都能滚到对应区块；
// 不带锚点的页面切换则回到顶部。
function ScrollToHash() {
  const location = useLocation();

  useEffect(() => {
    const { hash } = location;

    if (!hash) {
      window.scrollTo({ top: 0, behavior: "auto" });
      return undefined;
    }

    const id = decodeURIComponent(hash.slice(1));
    let tries = 0;
    const timer = window.setInterval(() => {
      const element = document.getElementById(id);
      tries += 1;
      if (element) {
        window.clearInterval(timer);
        element.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
      } else if (tries > 20) {
        window.clearInterval(timer);
      }
    }, 80);

    return () => window.clearInterval(timer);
  }, [location]);

  return null;
}

function App() {
  // 内页统一套一层 .tb-inner，让 theme-b-inner.css 只在子页面里生效
  const inner = (element) => <div className="tb-inner">{element}</div>;

  return (
    <Router>
      <SeoSync />
      <ScrollToHash />
      <div className="page tb w-full m-0 p-0">
        <NavB />
        <HashRedirect />
        <Routes>
          <Route path="/" element={<Home />} />
          {brands.map(({ slug }) => (
            <Route key={slug} path={`/brands/${slug}/`} element={inner(<BrandPage slug={slug} />)} />
          ))}
          <Route path="/news" element={inner(<NewsList />)} />
          <Route path="/news/:id" element={inner(<NewsDetail />)} />
          <Route path="/products" element={inner(<ProductList />)} />
          {import.meta.env.FEATURED.map(sku => (
            <Route key={sku.url} path={new URL(sku.url).pathname} element={inner(renderSku(sku))} />
          ))}
          <Route path="/products/:type" element={inner(<Suspense fallback={<p role="status">Loading products…</p>}><ProductSeriesDetail /></Suspense>)} />
          <Route path="/pc-parts" element={inner(<PcPartsList />)} />
          <Route path="/pc-parts/:model" element={inner(<PcPartsDetail />)} />
          {/* 未知路径不再白屏，回首页 */}
          <Route path="*" element={inner(<main className="missing wrap"><span className="eyebrow">404</span><h1>Page not found</h1><a className="text-link" href="/">Return home →</a></main>)} />
        </Routes>
        <FooterB />
        <WhatsApp />
      </div>
      <Modal />
      <div className="snackbars" id="form-output-global"></div>

    </Router>
  );
}

export default App;
