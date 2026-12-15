import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowUp } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand-col">
          <strong>Ashima Fabrics</strong>
          <div className="footer-tagline">CHANGE. CONVERT. CREATE.</div>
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
          <p>
            <a href="tel:+919712340452">+91 97123 40452</a>
          </p>
          <p>
            <a href="mailto:inquiry.ashima@gmail.com">inquiry.ashima@gmail.com</a>
          </p>
          <div style={{ marginTop: 18 }}>
            <Link
              to="/contact"
              className="button button-light"
              style={{ padding: '10px 18px', fontSize: 12 }}
            >
              Start a conversation <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>

        <div className="footer-contact footer-location">
          <span className="footer-label">Surat, Gujarat</span>
          <p>
            <strong>Office:</strong> B-238, RJD Business Hub, B/h Bada Ganesh, Opp. Kasanagar,
            Katargam, Surat
          </p>
          <p style={{ marginTop: 10 }}>
            <strong>Factory:</strong> P-1 to 4, Jay Ambey Industrial Estate, Near Delad Gam, Sayan,
            Surat
          </p>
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
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          style={{
            background: 'transparent',
            border: '1px solid rgba(216, 206, 194, 0.24)',
            color: '#d8cec2',
            padding: '7px 14px',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            cursor: 'pointer',
            fontSize: 12,
          }}
        >
          Back to top <ArrowUp size={13} />
        </button>
      </div>
    </footer>
  );
}
