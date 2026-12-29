import Arrow from './Arrow';
import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const NavB = () => {
  const [open, setOpen] = useState(false);
  const [products, setProducts] = useState(false);
  const header = useRef(null);
  const toggle = useRef(null);
  const productButton = useRef(null);
  const location = useLocation();

  const active = location.pathname === '/' ? location.hash : location.pathname;
  const inCatalogue = /^(#products|\/(products|brands|pc-parts)\/)/.test(active);

  function close() {
    setOpen(false);
    setProducts(false);
  }

  useEffect(close, [location]);
  useEffect(() => {
    if (!open && !products) return;
    const outside = event => {
      if (!header.current.contains(event.target)) close();
    };
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, [open, products]);

  function onKeyDown(event) {
    if (event.key !== 'Escape') return;
    if (products) {
      setProducts(false);
      productButton.current.focus();
    } else if (open) {
      close();
      toggle.current.focus();
    }
  }

  return (
    <header className="site-header" ref={header} onKeyDown={onKeyDown}
      onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) close(); }}>
      <div className="wrap nav-in">
        <Link className="brand" to="/#home">
          <img src="/images/brand-duck.png" alt="" width="44" height="44" />
          <span>Toastduck<small>International Business</small></span>
        </Link>
        <button type="button" ref={toggle} className="nav-toggle" aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open} aria-controls="main-links" onClick={() => open ? close() : setOpen(true)}>
          <span /><span /><span />
        </button>
        <nav id="main-links" aria-label="Main" className={open ? 'is-open' : ''}>
          <Link to="/#about" aria-current={active === '#about' ? 'location' : undefined}>About</Link>
          <Link to="/#services" aria-current={active === '#services' ? 'location' : undefined}>Services</Link>
          <div className="product-menu" onBlur={e => {
            if (!e.currentTarget.contains(e.relatedTarget)) setProducts(false);
          }}>
            <button type="button" ref={productButton} aria-current={inCatalogue ? 'location' : undefined} aria-expanded={products} aria-controls="product-links"
              onClick={() => setProducts(!products)}>Products
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16"><path d="M3 6l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
            </button>
            <div id="product-links" hidden={!products}>
              <Link to="/products/">Electrical products</Link>
              <Link to="/#products">Brands we supply</Link>
              <Link to="/pc-parts/">PC parts</Link>
              <a href="https://www.toastduck.com" target="_blank" rel="noopener noreferrer">Online store <Arrow direction="external" /></a>
            </div>
          </div>
          <Link to="/news/" aria-current={active.startsWith('/news') ? 'page' : undefined}>News</Link>
        </nav>
        <Link className="btn btn-primary" to="/#contacts">Contact us <Arrow direction="down" /></Link>
      </div>
    </header>
  );
};

export default NavB;
