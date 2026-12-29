import PropTypes from "prop-types";
import { brands } from "../config/catalog-links";

export function CatalogLinks({ links, label }) {
  return (
    <nav aria-label={label} className="container flex flex-wrap gap-4 py-5 text-sm">
      {links.map(({ label, url }) => (
        <a className="text-sky-700 underline" key={url} href={url}>{label}</a>
      ))}
    </nav>
  );
}

export function BrandPage({ slug }) {
  const brand = brands.find(item => item.slug === slug);
  return (
    <main className="container py-12">
      <header className="tbx-head">
        <a href="/products/">All products</a>
        <h1>{brand.name === "Schneider" ? "Schneider Electric" : brand.name} product series</h1>
        <p>{brand.description}</p>
        <p>{brand.types}</p>
      </header>
      <nav className="series-index" aria-label="Browse series">
        {brand.links.map(({ label, url }) => <a key={url} href={url}>{label}</a>)}
      </nav>
    </main>
  );
}

CatalogLinks.propTypes = {
  links: PropTypes.arrayOf(PropTypes.shape({
    label: PropTypes.string.isRequired,
    url: PropTypes.string.isRequired,
  })).isRequired,
  label: PropTypes.string.isRequired,
};
BrandPage.propTypes = { slug: PropTypes.string.isRequired };
