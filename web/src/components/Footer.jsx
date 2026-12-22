import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowUp, Phone, Mail, MapPin } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand-col">
          <div className="footer-brand-head">
            <div className="footer-logo-badge">
              <img src="/images/company/ashima-logo.png" alt="Ashima Fabrics emblem" />
            </div>
            <div>
              <strong>Ashima Fabrics</strong>
              <div className="footer-tagline">CHANGE · CONVERT · CREATE</div>
            </div>
          </div>
          <p>
            A textile enterprise rooted in Surat, bringing together experience, manufacturing
            knowledge and a commitment to fabric quality.
          </p>
        </div>

        <div>
          <span className="footer-label">Navigation</span>
          <div className="footer-links">
            <Link to="/">Home</Link>
            <Link to="/about">About Us</Link>
            <Link to="/business">Business &amp; Catalog</Link>
            <Link to="/strengths">Strengths</Link>
            <Link to="/csr">CSR</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/admin">Inquiry Desk</Link>
          </div>
        </div>

        <div className="footer-contact">
          <span className="footer-label">Contact</span>
          <div className="footer-contact-item">
            <Phone size={14} />
            <a href="tel:+919712340452">+91 97123 40452</a>
          </div>
          <div className="footer-contact-item">
            <Phone size={14} />
            <a href="tel:+916352557924">+91 63525 57924</a>
          </div>
          <div className="footer-contact-item">
            <Mail size={14} />
            <a href="mailto:inquiry.ashima@gmail.com">inquiry.ashima@gmail.com</a>
          </div>
          <Link to="/contact" className="button button-light footer-cta-btn">
            Start a conversation <ArrowUpRight size={14} />
          </Link>
        </div>

        <div className="footer-location">
          <span className="footer-label">Surat, Gujarat</span>
          <div className="footer-address-stack">
            <div className="footer-address-card">
              <small>
                <MapPin size={11} /> Office
              </small>
              <p>
                Ashima House, Plot No. 20, Kailashdham Co.Op. Hou. Society Ltd, Opp. Mahavir Nagar
                Society, Near Venus Building, Minaxi Wadi, Katargam, Surat - 395004
              </p>
            </div>
            <div className="footer-address-card">
              <small>
                <MapPin size={11} /> Factory
              </small>
              <p>P-1 to 4, Jay Ambey Industrial Estate, Near Delad Gam, Sayan, Surat</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="footer-watermark" aria-hidden="true">
          ASHIMA FABRICS
        </div>
      </div>

      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Ashima Fabrics. All rights reserved.</span>
        <button
          type="button"
          className="footer-top-btn"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          Back to top <ArrowUp size={13} />
        </button>
      </div>
    </footer>
  );
}
