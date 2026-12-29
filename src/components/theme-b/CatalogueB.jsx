import Arrow from './Arrow';
import { Link } from 'react-router-dom';
import { brands } from '../../config/catalog-links';

const ordered = ['ABB', 'Schneider', ...brands.map(({ name }) => name).filter(name => !['ABB', 'Schneider'].includes(name))];

const categories = [
  ['Molded case breakers', 'ABB Tmax', 'Tmax', 'product3.webp'],
  ['Miniature breakers', 'ABB S200', 'S200', 'product2.webp'],
  ['Power contactors', 'Siemens 3RT20', '3RT20', 'product6.png'],
];

const CatalogueB = () => (
  <>
  <section className="brand-strip" id="products">
    <div className="wrap">
      <h2 className="kicker">Brands we supply</h2>
      <nav aria-label="Brands">
        {ordered.map(name => (
          <Link key={name} to={`/brands/${name.toLowerCase()}/`}>
            {name === 'Schneider' ? 'Schneider Electric' : name}
          </Link>
        ))}
      </nav>
    </div>
  </section>
  <section className="wrap featured-products" aria-labelledby="featured-heading">
    <div className="featured-head">
      <h2 id="featured-heading">Our products</h2>
      <Link className="text-link" to="/products/">View all products <Arrow /></Link>
    </div>
    <div className="featured-grid">
      {categories.map(([category, series, model, image]) => (
        <Link key={model} to={`/products/${model}/`}>
          <div><img loading="lazy" src={`/images/${image}`} width="360" height="480" alt="" /></div>
          <h3>{category}</h3>
          <span>{series} <Arrow /></span>
        </Link>
      ))}
    </div>
  </section>
  </>
);

export default CatalogueB;
