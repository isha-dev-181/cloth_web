import { Droplets, Recycle, Leaf, ShieldCheck } from 'lucide-react';
import PageHero from '../components/PageHero.jsx';
import CtaBanner from '../components/CtaBanner.jsx';
import ScrollReveal from '../components/ScrollReveal.jsx';

const PILLARS = [
  {
    number: '01',
    icon: Droplets,
    title: 'Water management',
    description:
      'Awareness around water use and responsible water management is an important part of a more considered manufacturing approach.',
  },
  {
    number: '02',
    icon: Recycle,
    title: 'Waste management',
    description:
      'Thoughtful handling of waste and attention to process practices contribute to a cleaner and more responsible workplace.',
  },
  {
    number: '03',
    icon: Leaf,
    title: 'Environmental care',
    description:
      'Environmental protection and pollution control are core priorities guiding how we operate and maintain our facilities.',
  },
  {
    number: '04',
    icon: ShieldCheck,
    title: 'Compliance & responsibility',
    description:
      'Operating with attention to applicable requirements, workplace practices and the responsibilities that come with textile manufacturing.',
  },
];

export default function CsrPage() {
  return (
    <>
      <PageHero
        eyebrow="Corporate social responsibility"
        indexLabel="05 / 06"
        title="Progress with"
        italicTitle="responsibility."
        description="We believe responsible manufacturing begins with awareness, care for resources and respect for the environment around us."
        image="/images/fabrics/resource-care.png"
        imageAlt="Illustrative textile facility with greenery and water treatment channel"
        caption="Care in the way we move forward"
        stamp="SUSTAINABLE OPERATIONS"
        primaryCta={{ label: 'Our pillars', href: '#csr-pillars' }}
        secondaryCta={{ label: 'Contact our team', to: '/contact' }}
        stats={[
          { value: 'Water', label: 'Responsible Use' },
          { value: 'Waste', label: 'Clean Handling' },
          { value: '100%', label: 'Norm Compliance' },
        ]}
      />

      <section className="container section-pad">
        <ScrollReveal>
          <span className="eyebrow">A thoughtful approach</span>
          <h2 style={{ marginTop: 10, marginBottom: 16 }}>
            Creating value <span className="serif-italic">with care.</span>
          </h2>
          <p className="lead-copy" style={{ maxWidth: 740 }}>
            Our manufacturing mindset prioritises water management, waste management, environmental
            protection, pollution control and legal compliance—treating responsibility as an
            everyday operational discipline.
          </p>
        </ScrollReveal>
      </section>

      <section id="csr-pillars" className="csr-pillars">
        <div className="container">
          <span className="eyebrow">Our responsibility pillars</span>
          <h2 style={{ marginTop: 10 }}>Care in the way we move forward.</h2>

          <div className="csr-pillar-grid">
            {PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <ScrollReveal key={pillar.number} delay={idx * 60}>
                  <div className="csr-card">
                    <div className="csr-icon-box">
                      <Icon size={20} />
                    </div>
                    <div style={{ marginBottom: 6 }}>
                      <span className="eyebrow tabular">Pillar {pillar.number}</span>
                    </div>
                    <h3>{pillar.title}</h3>
                    <p>{pillar.description}</p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="container section-pad">
        <div className="commitment-grid">
          <ScrollReveal>
            <span className="eyebrow">A continuing commitment</span>
            <h2 style={{ marginTop: 10, marginBottom: 14 }}>
              Better practices are built step by step.
            </h2>
            <p className="lead-copy">
              We recognise that responsible operations are an ongoing journey. We continue to value
              awareness, compliance and steady improvements in the way resources are used and
              managed.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={100} className="commitment-wrap">
            <div className="commitment-backing" aria-hidden="true" />
            <div className="commitment-steps">
              <div className="commitment-step">
                <span className="eyebrow tabular">01</span>
                <div>
                  <strong>Resource Awareness</strong>
                  <p style={{ fontSize: 13.5, color: 'var(--muted)' }}>
                    Monitoring water and energy usage across daily weaving operations.
                  </p>
                </div>
              </div>
              <div className="commitment-step">
                <span className="eyebrow tabular">02</span>
                <div>
                  <strong>Process Care</strong>
                  <p style={{ fontSize: 13.5, color: 'var(--muted)' }}>
                    Clean workplace standards and structured waste handling.
                  </p>
                </div>
              </div>
              <div className="commitment-step">
                <span className="eyebrow tabular">03</span>
                <div>
                  <strong>Ongoing Compliance</strong>
                  <p style={{ fontSize: 13.5, color: 'var(--muted)' }}>
                    Alignment with applicable environmental and textile industry norms.
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <CtaBanner
        title="Let’s shape a thoughtful future."
        description="For questions about our approach and current company practices, please get in touch with our team."
      />
    </>
  );
}
