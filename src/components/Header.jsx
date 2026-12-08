import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { navigation, SITE_NAME } from '../data/site.js';
import Img from './Img.jsx';

/**
 * Ark theme "header-sticky" navbar: fixed, white, shrinks after scrolling,
 * hover dropdowns on desktop and a collapsible menu below 992px.
 */
export default function Header() {
  const [shrink, setShrink] = useState(false);
  const [open, setOpen] = useState(false);
  const [openSub, setOpenSub] = useState(null);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setShrink(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // close the mobile menu after navigating
  useEffect(() => {
    setOpen(false);
    setOpenSub(null);
  }, [pathname]);

  const isActive = (item) =>
    pathname === item.to || (item.children || []).some((c) => pathname === c.to);

  return (
    <header className={`ark-header${shrink ? ' header-shrink' : ''}`}>
      <nav className="navbar" aria-label="Main navigation">
        <div className="container">
          <div className="navbar-head">
            <Link className="navbar-logo" to="/" aria-label={SITE_NAME}>
              <Img asset="logo" alt={SITE_NAME} className="navbar-logo-img" loading="eager" />
            </Link>
            <button
              type="button"
              className={`navbar-toggle${open ? ' is-open' : ''}`}
              aria-expanded={open}
              aria-controls="main-menu"
              onClick={() => setOpen((v) => !v)}
            >
              <span className="sr-only">Toggle navigation</span>
              <span className="toggle-icon" />
            </button>
          </div>

          <div id="main-menu" className={`navbar-collapse${open ? ' in' : ''}`}>
            <ul className="navbar-nav">
              {navigation.map((item) => (
                <li
                  key={item.label}
                  className={`nav-item${item.children ? ' dropdown' : ''}${isActive(item) ? ' active' : ''}${
                    openSub === item.label ? ' open' : ''
                  }`}
                >
                  <NavLink to={item.to} end className="nav-item-child">
                    {item.label}
                  </NavLink>
                  {item.children && (
                    <>
                      <button
                        type="button"
                        className="dropdown-toggle"
                        aria-label={`Show ${item.label} submenu`}
                        aria-expanded={openSub === item.label}
                        onClick={() => setOpenSub((v) => (v === item.label ? null : item.label))}
                      />
                      <ul className="dropdown-menu">
                        {item.children.map((child) => (
                          <li key={child.to} className={pathname === child.to ? 'active' : ''}>
                            <NavLink to={child.to} className="dropdown-menu-item-child">
                              {child.label}
                            </NavLink>
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}
