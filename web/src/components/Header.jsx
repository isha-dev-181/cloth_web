import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import './Header.css';

const NAV_ITEMS = [
  { number: '01', label: 'Home', to: '/' },
  { number: '02', label: 'About Us', to: '/about' },
  { number: '03', label: 'Business', to: '/business' },
  { number: '04', label: 'Strengths', to: '/strengths' },
  { number: '05', label: 'CSR', to: '/csr' },
  { number: '06', label: 'Contact', to: '/contact' },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const { pathname } = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === 'Escape') setMenuOpen(false);
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    function onScroll() {
      const top = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      setScrolled(top > 24);
      setProgress(docHeight > 0 ? Math.min(100, (top / docHeight) * 100) : 0);
    }

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="header-inner container">
        <Link
          to="/"
          className="brand"
          aria-label="Ashima Fabrics home"
          onClick={() => setMenuOpen(false)}
        >
          <img src="/images/company/ashima-logo.png" alt="Ashima Fabrics emblem" />
          <div className="brand-copy">
            <strong>Ashima Fabrics</strong>
            <small>Change · Convert · Create</small>
          </div>
        </Link>

        <nav className="main-nav" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="header-actions">
          <Link to="/contact" className="button button-dark nav-enquiry">
            Enquire <ArrowUpRight size={14} />
          </Link>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      <div className="scroll-progress-track" aria-hidden="true">
        <div className="scroll-progress-bar" style={{ width: `${progress}%` }} />
      </div>

      <div
        className={`mobile-drawer-backdrop${menuOpen ? ' is-open' : ''}`}
        aria-hidden="true"
        onClick={() => setMenuOpen(false)}
      />

      <div
        className={`mobile-drawer${menuOpen ? ' is-open' : ''}`}
        role="dialog"
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
        inert={!menuOpen ? '' : undefined}
      >
        <nav className="mobile-drawer-list" aria-label="Mobile links">
          {NAV_ITEMS.map((item, idx) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              style={{ '--item-index': idx }}
              className={({ isActive }) => `mobile-drawer-link${isActive ? ' active' : ''}`}
              onClick={() => setMenuOpen(false)}
            >
              <span className="mobile-drawer-link-left">
                <span className="mobile-drawer-num tabular">{item.number}</span>
                <span className="mobile-drawer-label">{item.label}</span>
              </span>
              <ArrowUpRight size={16} color="var(--bronze)" />
            </NavLink>
          ))}
        </nav>

        <div className="mobile-drawer-footer">
          <div className="mobile-drawer-actions" style={{ gridTemplateColumns: '1fr' }}>
            {/* <Link
              to="/admin"
              className="button button-outline"
              onClick={() => setMenuOpen(false)}
            >
              Inquiry Desk
            </Link> */}
            <Link
              to="/contact"
              className="button button-dark"
              onClick={() => setMenuOpen(false)}
            >
              Enquire <ArrowUpRight size={14} />
            </Link>
          </div>
          <span className="mobile-drawer-note">Surat, Gujarat · Est. 1989</span>
        </div>
      </div>
    </header>
  );
}
