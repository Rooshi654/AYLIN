import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import './Navbar.css';

const NAV_ITEMS = [
  { label: 'Collections', path: '/collections' },
  { label: 'The Bride', path: '/bridal' },
  { label: 'Accessories', path: '/accessories' },
  { label: 'Lookbook', path: '/lookbook' },
  { label: 'Atelier', path: '/atelier' },
];

export default function Navbar({ onAuthOpen }) {
  const { cartCount, user, logout, wishlist } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const location = useLocation();
  const userRef = useRef();

  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClick = (e) => {
      if (userRef.current && !userRef.current.contains(e.target)) setUserMenuOpen(false);
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [location]);

  const navClass = `navbar ${scrolled || !isHome ? 'scrolled' : ''} ${menuOpen ? 'menu-open' : ''}`;

  return (
    <>
      <nav className={navClass}>
        <div className="nav-inner">
          {/* Left links */}
          <div className="nav-links nav-left">
            {NAV_ITEMS.slice(0, 3).map(item => (
              <Link key={item.path} to={item.path} className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}>
                {item.label}
              </Link>
            ))}
          </div>

          {/* Logo */}
          <Link to="/" className="nav-logo">AYLIN</Link>

          {/* Right links */}
          <div className="nav-links nav-right">
            {NAV_ITEMS.slice(3).map(item => (
              <Link key={item.path} to={item.path} className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}>
                {item.label}
              </Link>
            ))}

            {/* Wishlist */}
            <Link to="/wishlist" className="nav-icon" title="Wishlist">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
              {wishlist.length > 0 && <span className="icon-badge">{wishlist.length}</span>}
            </Link>

            {/* Cart */}
            <Link to="/cart" className="nav-icon" title="Cart">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 01-8 0" />
              </svg>
              {cartCount > 0 && <span className="icon-badge">{cartCount}</span>}
            </Link>

            {/* User */}
            <div className="user-menu-wrap" ref={userRef}>
              <button className="nav-icon user-btn" onClick={() => user ? setUserMenuOpen(p => !p) : onAuthOpen()}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
                  <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
                {user && <span className="user-dot" />}
              </button>
              {user && userMenuOpen && (
                <div className="user-dropdown">
                  <div className="user-dropdown-name">{user.name}</div>
                  <div className="user-dropdown-email">{user.email}</div>
                  <div className="user-dropdown-divider" />
                  <Link to="/wishlist" className="user-dropdown-item" onClick={() => setUserMenuOpen(false)}>Wishlist</Link>
                  <Link to="/orders" className="user-dropdown-item" onClick={() => setUserMenuOpen(false)}>Orders</Link>
                  <button className="user-dropdown-item user-dropdown-logout" onClick={() => { logout(); setUserMenuOpen(false); }}>Sign Out</button>
                </div>
              )}
            </div>
          </div>

          {/* Mobile hamburger */}
          <button className="hamburger" onClick={() => setMenuOpen(p => !p)}>
            <span /><span /><span />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        <div className="mobile-menu-inner">
          {NAV_ITEMS.map(item => (
            <Link key={item.path} to={item.path} className="mobile-nav-link">
              {item.label}
            </Link>
          ))}
          <div className="mobile-divider" />
          <Link to="/cart" className="mobile-nav-link">Cart ({cartCount})</Link>
          <Link to="/wishlist" className="mobile-nav-link">Wishlist ({wishlist.length})</Link>
          {user
            ? <button className="mobile-nav-link mobile-logout" onClick={logout}>Sign Out ({user.name})</button>
            : <button className="mobile-nav-link mobile-signin" onClick={onAuthOpen}>Sign In</button>
          }
        </div>
      </div>
    </>
  );
}
