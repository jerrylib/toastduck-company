import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const scrollToAnchor = (anchor) => {
    const element = document.getElementById(anchor);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return true;
    }
    return false;
  };

  // 统一用真实 URL（/ # anchor），支持前进后退、刷新与分享
  const handleAnchorClick = (event, anchor) => {
    event.preventDefault();
    setIsMenuOpen(false);

    if (location.pathname !== '/') {
      navigate(`/#${anchor}`);
      // 等首页挂载后再滚动
      setTimeout(() => scrollToAnchor(anchor), 320);
      return;
    }

    // 同页：更新地址栏但不新增历史记录条目
    window.history.replaceState(null, '', `/#${anchor}`);
    scrollToAnchor(anchor);
  };

  const handleHomeClick = (event) => {
    event.preventDefault();
    setIsMenuOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
    } else {
      window.history.replaceState(null, '', '/');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const navItems = [
    { label: 'Home', anchor: 'home' },
    { href: 'https://www.toastduck.com', label: 'Store', external: true },
    { label: 'Services', anchor: 'services' },
    { label: 'About', anchor: 'about' },
    { label: 'Portfolio', anchor: 'gallery' },
    { label: 'Team', anchor: 'team' },
    { label: 'News', anchor: 'news' },
    { label: 'Clients', anchor: 'clients' },
    { label: 'Contacts', anchor: 'contacts' },
  ];

  return (
    <header
      className="page-header min-h-[70px] md:min-h-[80px] bg-white border-b border-gray-200 w-full m-0 p-0 fixed top-0 left-0 right-0 z-50"
      id="home"
    >
      <div className="container mx-auto px-4">
        <div className="rd-navbar-wrap w-full h-[70px] md:h-[100px] flex items-center justify-between">
          {/* Logo */}
          <div className="rd-navbar-brand flex-shrink-0">
            <Link className="brand-name block" to="/" onClick={handleHomeClick}>
              <img
                src="https://images.toastduck.com/toastduck_banner_3x_black.png"
                alt="Toastduck Logo"
                width="120"
                height="60"
                className="max-h-[45px] md:max-h-[60px] w-auto"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'inline';
                }}
              />
              <span className="hidden text-2xl font-bold text-gray-800">
                Toastduck Logo
              </span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-gray-600 hover:text-gray-900"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-4 lg:gap-8">
            <ul className="rd-navbar-nav flex m-0 p-0 gap-4 lg:gap-6">
              {navItems.map((item) => (
                <li key={item.label} className="flex">
                  {item.external ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-black content-center hover:text-sky-700 transition-colors duration-200 text-sm lg:text-base whitespace-nowrap"
                    >
                      {item.label}
                    </a>
                  ) : (
                    <a
                      href={`/#${item.anchor}`}
                      onClick={(event) =>
                        item.anchor === 'home'
                          ? handleHomeClick(event)
                          : handleAnchorClick(event, item.anchor)
                      }
                      className="text-black content-center hover:text-sky-400 transition-colors duration-200 text-sm lg:text-base whitespace-nowrap"
                    >
                      {item.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
            <div className="rd-navbar-nav-wrap__element">
              <a
                className="btn btn-gray-light-outline rd-none text-sm whitespace-nowrap"
                href="/#contacts"
                onClick={(event) => handleAnchorClick(event, 'contacts')}
              >
                Get a quote
              </a>
            </div>
          </div>

          {/* Mobile Navigation Menu */}
          <div
            className={`md:hidden fixed inset-0 top-[70px] bg-white z-40 transition-transform duration-300 ease-in-out ${
              isMenuOpen ? 'translate-x-0' : 'translate-x-full'
            }`}
            style={{ left: 'auto', right: 0, width: '280px' }}
          >
            <ul className="rd-navbar-nav flex flex-col p-6 gap-4">
              {navItems.map((item) => (
                <li key={item.label} className="flex border-b border-gray-100 pb-3">
                  {item.external ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-black hover:text-sky-700 transition-colors duration-200 text-lg"
                      onClick={closeMenu}
                    >
                      {item.label}
                    </a>
                  ) : (
                    <a
                      href={`/#${item.anchor}`}
                      onClick={(event) =>
                        item.anchor === 'home'
                          ? handleHomeClick(event)
                          : handleAnchorClick(event, item.anchor)
                      }
                      className="text-black hover:text-sky-400 transition-colors duration-200 text-lg text-left"
                    >
                      {item.label}
                    </a>
                  )}
                </li>
              ))}
              <li className="flex pt-3">
                <a
                  className="btn btn-gray-light-outline text-base"
                  href="/#contacts"
                  onClick={(event) => handleAnchorClick(event, 'contacts')}
                >
                  Get a quote
                </a>
              </li>
            </ul>
          </div>

          {/* Mobile Menu Overlay */}
          {isMenuOpen && (
            <div
              className="md:hidden fixed inset-0 top-[70px] bg-black/50 z-30"
              onClick={closeMenu}
            ></div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;