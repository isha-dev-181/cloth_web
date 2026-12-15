import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import ScrollReveal from './ScrollReveal.jsx';
import './CtaBanner.css';

export default function CtaBanner({
  eyebrow = 'A conversation starts here',
  title = 'Have a fabric requirement?',
  description = 'Tell us what you have in mind. We’ll help you find the right next step across home furnishing, apparel, shirting or custom grey fabric.',
  buttonLabel = 'Get in touch',
  to = '/contact',
  secondaryLabel = 'Browse swatches',
  secondaryTo = '/business#fabric-catalog',
}) {
  return (
    <section className="cta-section">
      <div className="container">
        <div className="cta-card">
          <ScrollReveal className="cta-copy">
            <div className="cta-eyebrow-row">
              <span className="eyebrow eyebrow-light">{eyebrow}</span>
              <span className="cta-eyebrow-rule" aria-hidden="true" />
            </div>
            <h2>{title}</h2>
            <p>{description}</p>
          </ScrollReveal>

          <ScrollReveal delay={80} className="cta-actions-wrap">
            <div className="cta-actions">
              <Link to={to} className="button button-light">
                {buttonLabel} <ArrowUpRight size={16} />
              </Link>
              <Link to={secondaryTo} className="button cta-btn-outline">
                {secondaryLabel}
              </Link>
            </div>
            <span className="cta-note">Surat Development Team · Est. 1989</span>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
