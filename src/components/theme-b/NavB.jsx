import { useState } from 'react';
import { Link } from 'react-router-dom';

const navItems = [
  { label: 'Home', href: '/#home' },
  { label: 'Store', href: 'https://www.toastduck.com', external: true },
  { label: 'Services', href: '/#services' },
  { label: 'About', href: '/#about' },
  { label: 'Products', href: '/#products' },
  { label: 'Team', href: '/#team' },
  { label: 'News', href: '/#news' },
  { label: 'Contacts', href: '/#contacts' },
];

const NavB = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="nav">
      <div className="wrap nav-in">
        <Link className="brand" to="/" onClick={() => setOpen(false)}>
          <span className="logo-mark">
            <img src="/images/brand-duck.png" alt="Toastduck" width="40" height="40" />
          </span>
          <span className="brand-txt">
            Toastduck<em>International Business</em>
          </span>
        </Link>

        <nav className={`nav-links${open ? '' : ' is-collapsed'}`}>
          {navItems.map((item) =>
            item.external ? (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ) : (
              <Link key={item.label} to={item.href} onClick={() => setOpen(false)}>
                {item.label}
              </Link>
            )
          )}
        </nav>

        <button
          type="button"
          className="nav-toggle"
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>

        <div className="nav-cta">
          <Link className="btn btn-primary" to="/#contacts">
            Get a quote
          </Link>
        </div>
      </div>
    </header>
  );
};

export default NavB;