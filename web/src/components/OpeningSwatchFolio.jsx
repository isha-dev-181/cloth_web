import { useRef } from 'react';
import { gsap, useGSAP } from '../lib/gsap.js';

export default function OpeningSwatchFolio() {
  const sectionRef = useRef(null);
  const coverRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          coverRef.current,
          { rotateY: 0 },
          {
            rotateY: -150,
            ease: 'power2.inOut',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 75%',
              end: 'center 35%',
              scrub: 1,
            },
          }
        );
      });
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="folio-section">
      <div className="container folio-layout">
        <div>
          <span className="eyebrow">Heritage Lookbook · Interactive Archive</span>
          <h2 style={{ marginTop: 12, marginBottom: 16 }}>
            A family-led journey that began in 1989.
          </h2>
          <p className="lead-copy">
            As you scroll, open the Ashima archive folio—tracing our Surat textile roots from grey
            fabrics and home furnishing to our 2025 expansion into garment manufacturing, in-house
            finishing, and the birth of <strong>amofii</strong>.
          </p>
        </div>

        <div className="folio-stage">
          <div className="folio-book">
            <div className="folio-inside">
              <div className="folio-inside-img">
                <img
                  src="/images/factory/factory-weaving-floor.jpg"
                  alt="Original Ashima Fabrics weaving floor with rows of textile looms"
                  loading="lazy"
                />
              </div>
              <div className="folio-inside-copy">
                <div>
                  <span className="eyebrow">Surat · Gujarat</span>
                  <strong style={{ display: 'block', marginTop: 8 }}>1989</strong>
                </div>
                <p style={{ fontSize: 13, color: 'var(--muted)' }}>
                  Rooted in enterprise, loom craft and continuous progress across grey and finished
                  fabrics.
                </p>
                <span style={{ fontSize: 10, letterSpacing: '0.14em', color: 'var(--bronze)' }}>
                  CHANGE · CONVERT · CREATE
                </span>
              </div>
            </div>

            <div ref={coverRef} className="folio-cover">
              <div className="folio-cover-spine" aria-hidden="true" />
              <span className="eyebrow eyebrow-light">Ashima Archive · Vol. 01</span>
              <div>
                <h3 style={{ color: '#f5f1ea', fontSize: 28, marginBottom: 8 }}>
                  The Loom &amp; Swatch Folio
                </h3>
                <p style={{ fontSize: 13, color: '#cfc2b4' }}>
                  Scroll to open our Surat textile heritage
                </p>
              </div>
              <span style={{ fontSize: 10, letterSpacing: '0.18em', color: '#d2b293' }}>
                EST. 1989 · INDIA
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
