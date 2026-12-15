import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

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
      <div className="container cta-inner">
        <div className="cta-copy">
          <span className="eyebrow eyebrow-light">{eyebrow}</span>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
        <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
          <Link to={to} className="button button-light">
            {buttonLabel} <ArrowUpRight size={16} />
          </Link>
          <Link
            to={secondaryTo}
            className="button"
            style={{
              background: 'transparent',
              color: '#f5f1ea',
              borderColor: 'rgba(245, 241, 234, 0.28)',
            }}
          >
            {secondaryLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
