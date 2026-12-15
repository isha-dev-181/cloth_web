import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { gsap, useGSAP } from '../lib/gsap.js';
import ScrollReveal from './ScrollReveal.jsx';
import './OurVentureSection.css';

const VENTURE_SPECS = [
  { label: 'Weaving', value: 'Water-jet & Rapier' },
  { label: 'Sampling', value: 'Dedicated Lab' },
  { label: 'Output', value: 'Greige to Finished' },
];

export default function OurVentureSection() {
  const sectionRef = useRef(null);
  const imgRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.to(imgRef.current, {
          yPercent: -10,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="venture-section" aria-labelledby="our-venture-heading">
      <div className="container venture-grid">
        <ScrollReveal className="venture-visual-wrap">
          <div className="venture-backing" aria-hidden="true" />
          <div className="venture-image">
            <img
              ref={imgRef}
              src="/images/fabrics/illustrative-loom.png"
              alt="Illustrative loom weaving a wide roll of ivory fabric"
              loading="lazy"
            />
            <div className="venture-image-caption">
              <span>Surat Weaving Floor</span>
              <small>Yarn Denier to Surface Finish</small>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={80} className="venture-copy">
          <div className="venture-eyebrow-row">
            <span className="eyebrow">03 — Our venture</span>
            <span className="venture-eyebrow-rule" aria-hidden="true" />
          </div>

          <h2 id="our-venture-heading">
            Where ideas <span className="serif-italic">become fabric.</span>
          </h2>

          <p className="venture-lead">
            Our manufacturing journey is supported by weaving infrastructure and the experience of
            people who understand the details behind a finished fabric—from yarn denier and
            construction to surface finish.
          </p>

          <div className="venture-specs" aria-label="Manufacturing capabilities">
            {VENTURE_SPECS.map((spec) => (
              <div key={spec.label} className="venture-spec-item">
                <small>{spec.label}</small>
                <strong>{spec.value}</strong>
              </div>
            ))}
          </div>

          <Link to="/strengths" className="underlined-link">
            Explore our strengths <ArrowUpRight size={15} />
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
