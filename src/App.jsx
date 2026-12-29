import { BrandPage, CatalogLinks } from "./components/CatalogLinks";
import { brands, brandLinks } from "./config/catalog-links";
import PropTypes from "prop-types";
import { lazy, Suspense, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
  useNavigate,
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
import { track } from "./analytics";
import SeoSync from "./components/SeoSync";
import "./App.css";
import "./styles/theme-b.css";
import "./styles/theme-b-inner.css";

import { HashRedirect } from "./HashRedirect";

const ProductSeriesDetail = lazy(() => import("./components/ProductSeriesDetail"));
WhatsappButton.propTypes = {
  number: PropTypes.string.isRequired,
  name: PropTypes.string,
  passClassName: PropTypes.string,
};

function ProductsButton() {
  const navigate = useNavigate();
  return (
    <button
      onClick={() => navigate("/products/")}
      className="ui-to-top-products"
      aria-label="Go to Products"
      title="Products"
    >
      {/* Miniature circuit breaker (MCB): body + angled toggle + terminal stubs */}
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="6.5" y="3" width="11" height="18" rx="2" />
        <path d="M9.2 14.2l5.6-5.6" strokeWidth="2.5" />
        <path d="M6.5 16.8h11" />
        <path d="M9 1v2M15 1v2M9 21v2M15 21v2" />
      </svg>
    </button>
  );
}

// PC parts shortcut: in-app route /pc-parts, using a RAM module icon so it is
// visually distinct from the circuit-breaker Products button above it.
function PcPartsButton() {
  const navigate = useNavigate();
  return (
    <button
      onClick={() => navigate("/pc-parts/")}
      className="ui-to-top-pcparts"
      aria-label="Go to PC Parts"
      title="PC Parts"
    >
      {/* Memory module (DIMM): PCB bar + chips + contact pins */}
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="2" y="6.5" width="20" height="9" rx="1.5" />
        <rect x="5.5" y="9" width="3" height="3" rx="0" />
        <rect x="10.5" y="9" width="3" height="3" rx="0" />
        <rect x="15.5" y="9" width="3" height="3" rx="0" />
        <path d="M5 15.5v3M8.5 15.5v3M12 15.5v3M15.5 15.5v3M19 15.5v3" />
      </svg>
    </button>
  );
}

// Floating WhatsApp shortcut. The wrapper carries the fixed position so the
// contact name can sit in a label to the left of the icon; leave `name` empty
// to show the icon alone.
function WhatsappButton(props) {
  const WHATSAPP_NUMBER = props.number;
  const WHATSAPP_NAME = props.name || "";

  const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;
  return (
    <div className={`ui-whatsapp ${props.passClassName || ""}`}>
      {WHATSAPP_NAME ? (
        <span className="ui-whatsapp-name" aria-hidden="true">
          {WHATSAPP_NAME}
        </span>
      ) : null}
      <button
        title={`Chat on WhatsApp${WHATSAPP_NAME ? ` – ${WHATSAPP_NAME}` : ""}: ${WHATSAPP_NUMBER}`}
        onClick={() => {
          track("whatsapp_click", "floating");
          window.open(WHATSAPP_URL, "_blank", "noopener,noreferrer");
        }}
        className="ui-to-top-whatsapp"
        aria-label={`Chat on WhatsApp${WHATSAPP_NAME ? ` with ${WHATSAPP_NAME}` : ""}`}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
          <path
            d="M16.5 14.5s-1.5 1-2.5 0-3-2-3-3 1-2.5 1-2.5-.5-1.5-1.5-1.5c-1.2 0-2 .8-2 2 0 2.5 4 6.5 6.5 6.5 1.2 0 2-.8 2-2 0-1-1.5-1.5-1.5-1.5z"
            fill="currentColor"
            stroke="none"
          />
        </svg>
      </button>
    </div>
  );
}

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
        element.scrollIntoView({ behavior: "smooth", block: "start" });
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
          <Route path="/" element={<><Home /><CatalogLinks links={brandLinks} label="Brands" /></>} />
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
          <Route path="*" element={inner(<main><h1>Page not found</h1><a href="/">Return home</a></main>)} />
        </Routes>
        <FooterB />
      </div>
      <Modal />
      <div className="snackbars" id="form-output-global"></div>
      {/* `name` renders on the label left of the icon; empty = icon only.
          WhatsApp 8613859190905 belongs to Cassie (Marketing Manager). */}
      <WhatsappButton
        number="8613459831691"
        name="Doris"
        passClassName="ui-whatsapp-doris"
      />
      <WhatsappButton number="8613859190905" name="Cassie" />
      <ProductsButton />
      <PcPartsButton />
    </Router>
  );
}

export default App;
