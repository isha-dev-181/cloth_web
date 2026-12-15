import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import ScrollReveal from './ScrollReveal.jsx';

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
        <ScrollReveal className="cta-copy">
          <span className="eyebrow eyebrow-light">{eyebrow}</span>
          <h2>{title}</h2>
          <p>{description}</p>
        </ScrollReveal>
        <ScrollReveal delay={80} className="cta-actions">
          <Link to={to} className="button button-light">
            {buttonLabel} <ArrowUpRight size={16} />
          </Link>
          <Link to={secondaryTo} className="button cta-btn-outline">
            {secondaryLabel}
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
