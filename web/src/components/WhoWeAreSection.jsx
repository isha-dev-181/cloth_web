import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { gsap, useGSAP } from '../lib/gsap.js';
import AnimatedCounter from './AnimatedCounter.jsx';
import './WhoWeAreSection.css';

const HERITAGE_PILLARS = [
  {
    value: '1989',
    label: 'Founded in Surat',
    isCounter: false,
  },
  {
    value: 35,
    suffix: '+',
    label: 'Years of family craft',
    isCounter: true,
  },
  {
    value: 'Integrated',
    label: 'Grey to finished cloth',
    isCounter: false,
  },
];

export default function WhoWeAreSection() {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.who-reveal', {
          y: 26,
          opacity: 0,
          duration: 0.78,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            once: true,
          },
        });

        gsap.from('.who-dossier-wrap', {
          y: 34,
          opacity: 0,
          duration: 0.85,
          delay: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            once: true,
          },
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="who-band section-pad" aria-labelledby="who-we-are-heading">
      <div className="container who-grid">
        <div className="who-narrative">
          <div className="who-eyebrow-row who-reveal">
            <span className="eyebrow">01 — Who we are</span>
            <span className="who-eyebrow-rule" aria-hidden="true" />
          </div>

          <h2 id="who-we-are-heading" className="who-heading who-reveal">
            Rooted in textile tradition.
            <br />
            <span className="serif-italic">Focused on what comes next.</span>
          </h2>

          <p className="lead-copy who-lead who-reveal">
            Ashima Fabrics is a Surat-based textile enterprise built on the foundations of family
            experience, manufacturing knowledge and a belief in continuous progress.
          </p>

          <div className="who-pillars who-reveal" aria-label="Company heritage highlights">
            {HERITAGE_PILLARS.map((pillar) => (
              <div key={pillar.label} className="who-pillar">
                <strong className="who-pillar-value tabular">
                  {pillar.isCounter ? (
                    <AnimatedCounter target={pillar.value} suffix={pillar.suffix} />
                  ) : (
                    pillar.value
                  )}
                </strong>
                <span className="who-pillar-label">{pillar.label}</span>
              </div>
            ))}
          </div>

          <div className="who-actions who-reveal">
            <Link to="/about" className="underlined-link">
              Our story <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>

        <div className="who-dossier-wrap">
          <div className="who-dossier-backing" aria-hidden="true" />
          <Link to="/about" className="who-dossier-card">
            <div className="who-dossier-media">
              <img
                src="/images/fabrics/fabric-textures.png"
                alt="Close-up of woven textile textures crafted by Ashima Fabrics"
                loading="lazy"
              />
              <span className="who-dossier-stamp tabular">EST. 1989 · SURAT</span>
            </div>

            <div className="who-dossier-body">
              <small className="who-dossier-eyebrow">Heritage &amp; Enterprise</small>
              <h3 className="who-dossier-title">A family-led journey that began in 1989</h3>
              <p className="who-dossier-copy">
                From a focused textile unit in Surat to integrated weaving, grey fabrics and
                finished textile solutions.
              </p>

              <div className="who-dossier-footer">
                <span className="who-dossier-location">Surat, Gujarat</span>
                <span className="who-dossier-link">
                  Read our heritage <ArrowUpRight size={14} />
                </span>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
