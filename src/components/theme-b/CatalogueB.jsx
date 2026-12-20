import { Link } from 'react-router-dom';

const products = [
  { brand: 'ABB SACE Tmax', model: 'T1N 160', img: 'https://images.toastduck.com/product1.webp', alt: 'ABB SACE Tmax T1N 160' },
  { brand: 'ABB Residual Current', model: 'RCBO 4P', img: 'https://images.toastduck.com/product2.webp', alt: 'ABB Residual Current RCBO 4P' },
  { brand: 'ABB XT Series', model: 'MCCB', img: 'https://images.toastduck.com/product3.webp', alt: 'ABB XT Series MCCB' },
  { brand: 'Schneider Vigi', model: 'Leakage 63A', img: 'https://images.toastduck.com/product4.webp', alt: 'Schneider Vigi Leakage 63A' },
  { brand: 'ABB F200 Series', model: 'RCCB 40A', img: 'https://images.toastduck.com/product5.webp', alt: 'ABB F200 Series RCCB 40A' },
  { brand: 'Siemens SIRIUS', model: '3RT2 Contactor', img: 'https://images.toastduck.com/product6.png', alt: 'Siemens SIRIUS 3RT2 Contactor' },
];

const CatalogueB = () => (
  <section className="sec products" id="products">
    <div className="wrap">
      <div className="sec-head">
        <span className="kicker">02 — Catalogue</span>
        <h2>Selected lines from stock</h2>
        <p>
          ABB, Schneider Electric and Siemens industrial components, photographed as they ship —
          not rendered.
        </p>
      </div>

      <div className="prod-grid">
        {products.map((item) => (
          <Link className="prod" to="/products/" key={item.brand + item.model}>
            <div className="prod-ph">
              <img src={item.img} alt={item.alt} width="360" height="480" />
            </div>
            <div className="prod-meta">
              <b>{item.brand}</b>
              <span>{item.model}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  </section>
);

export default CatalogueB;