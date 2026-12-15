import { Link } from 'react-router-dom';
import { ArrowUpRight, Droplets, Recycle, Leaf, ShieldCheck } from 'lucide-react';
import ScrollReveal from './ScrollReveal.jsx';
import './ResponsibilitySection.css';

const CSR_PILLARS = [
  { icon: Droplets, label: 'Water Care', detail: 'Controlled usage' },
  { icon: Recycle, label: 'Waste Discipline', detail: 'Cleaner floor' },
  { icon: Leaf, label: 'Eco Control', detail: 'Resource respect' },
  { icon: ShieldCheck, label: 'Compliance', detail: 'Workplace care' },
];

export default function ResponsibilitySection() {
  return (
    <section className="csr-strip" aria-labelledby="responsibility-heading">
      <div className="container csr-strip-inner">
        <ScrollReveal className="csr-copy">
          <div className="csr-eyebrow-row">
            <span className="eyebrow">05 — Responsibility</span>
            <span className="csr-eyebrow-rule" aria-hidden="true" />
          </div>

          <h2 id="responsibility-heading">
            Progress <span className="serif-italic">with purpose.</span>
          </h2>

          <p className="csr-lead">
            We believe responsible manufacturing begins with awareness, care for resources and
            respect for the communities around us.
          </p>

          <div className="csr-pillars-mini" aria-label="Responsibility pillars">
            {CSR_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="csr-mini-card">
                  <span className="csr-mini-icon" aria-hidden="true">
                    <Icon size={16} />
                  </span>
                  <div>
                    <strong>{item.label}</strong>
                    <small>{item.detail}</small>
                  </div>
                </div>
              );
            })}
          </div>

          <Link to="/csr" className="underlined-link">
            Our approach to CSR <ArrowUpRight size={15} />
          </Link>
        </ScrollReveal>

        <ScrollReveal delay={100} className="csr-visual-wrap">
          <div className="csr-visual-backing" aria-hidden="true" />
          <div className="csr-strip-visual">
            <img
              src="/images/fabrics/resource-care.png"
              alt="Illustrative textile facility with greenery and water treatment channel"
              loading="lazy"
            />
            <span className="csr-visual-badge tabular">SUSTAINABLE OPERATIONS · SURAT</span>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
