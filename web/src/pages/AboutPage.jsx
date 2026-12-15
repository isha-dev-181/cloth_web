import { useRef } from 'react';
import { gsap, useGSAP } from '../lib/gsap.js';
import PageHero from '../components/PageHero.jsx';
import CtaBanner from '../components/CtaBanner.jsx';
import ScrollReveal from '../components/ScrollReveal.jsx';
import OpeningSwatchFolio from '../components/OpeningSwatchFolio.jsx';
import AnimatedCounter from '../components/AnimatedCounter.jsx';

export default function AboutPage() {
  const timelineRef = useRef(null);
  const fillRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.to(fillRef.current, {
          height: '100%',
          ease: 'none',
          scrollTrigger: {
            trigger: timelineRef.current,
            start: 'top 72%',
            end: 'bottom 65%',
            scrub: true,
          },
        });
      });
    },
    { scope: timelineRef }
  );

  return (
    <>
      <PageHero
        eyebrow="The Ashima story"
        indexLabel="02 / 06"
        title="A legacy woven through time."
        description="A family-led textile journey shaped by enterprise, experience and a continuing ambition to grow."
        image="/images/fabrics/fabric-textures.png"
        imageAlt="Illustrative woven fabrics and yarn in warm natural colors"
        caption="A closer look at Ashima Fabrics"
      />

      <section className="container about-lead section-pad">
        <ScrollReveal>
          <span className="eyebrow">History &amp; progression</span>
          <h2>From a small textile unit to a growing enterprise.</h2>
          <p className="lead-copy">
            Growing on foundations laid by a closely knit family, Ashima Fabrics is a textile
            enterprise based in Surat, the textile hub of India. The founders, including Sanjay
            Mangukiya, arrived in Surat in 1989 and established a small textile unit.
          </p>
          <p className="lead-copy">
            With a vision to build an integrated textile enterprise and the support of its
            workforce, the business expanded into grey fabrics, weaving, finished fabrics and
            industrial infrastructure.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <div className="about-lead-mark">
            <strong>
              <AnimatedCounter target={1989} />
            </strong>
            <span>Surat · Gujarat · India</span>
          </div>
        </ScrollReveal>
      </section>

      <OpeningSwatchFolio />

      <section ref={timelineRef} className="timeline-section">
        <div className="container timeline-grid">
          <ScrollReveal>
            <span className="eyebrow">A journey in progress</span>
            <h2 style={{ marginTop: 12 }}>Milestones in manufacturing &amp; craft.</h2>
            <p className="lead-copy" style={{ marginTop: 16 }}>
              Every stage of our growth has been anchored in practical textile knowledge and
              long-term customer relationships.
            </p>
          </ScrollReveal>

          <div className="timeline">
            <div className="timeline-track" aria-hidden="true">
              <div ref={fillRef} className="timeline-fill" />
            </div>

            <ScrollReveal>
              <div className="timeline-item">
                <div className="timeline-year tabular">1989</div>
                <div>
                  <h3>The beginning</h3>
                  <p className="lead-copy" style={{ fontSize: 14.5, marginTop: 6 }}>
                    A small textile unit is established in Surat, laying the foundation for a
                    family-driven textile enterprise.
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={80}>
              <div className="timeline-item">
                <div className="timeline-year">Growth</div>
                <div>
                  <h3>Expanding capabilities</h3>
                  <p className="lead-copy" style={{ fontSize: 14.5, marginTop: 6 }}>
                    Development across grey fabrics, modern weaving looms and finished fabrics
                    serving diverse apparel and furnishing markets.
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={160}>
              <div className="timeline-item">
                <div className="timeline-year">Today</div>
                <div>
                  <h3>Looking ahead</h3>
                  <p className="lead-copy" style={{ fontSize: 14.5, marginTop: 6 }}>
                    Continuing to build on manufacturing knowledge, customer understanding and
                    custom fabric development.
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="container section-pad r-and-d-grid">
        <ScrollReveal>
          <span className="eyebrow">Research &amp; development</span>
          <h2 style={{ marginTop: 12, marginBottom: 18 }}>
            Quality is not an afterthought.{' '}
            <span className="serif-italic">It is the starting point.</span>
          </h2>
          <p className="lead-copy">
            Product quality is of supreme importance at Ashima. Our investment in R&amp;D
            infrastructure, testing methods and disciplined processes ensures adherence to customer
            specifications.
          </p>
          <p className="lead-copy" style={{ marginTop: 12 }}>
            Our development approach combines modern equipment with a team that stays informed about
            evolving textile technology through technical seminars, industry visits and guidance
            from experienced professionals.
          </p>
          <div className="rd-points">
            <span className="tag-pill">Testing methods</span>
            <span className="tag-pill">Quality specifications</span>
            <span className="tag-pill">Design &amp; development</span>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <div className="page-hero-visual" style={{ height: 360 }}>
            <img
              src="/images/fabrics/fabric-inspection.png"
              alt="Illustrative textile quality inspection"
              loading="lazy"
            />
            <figcaption>Quality inspection &amp; testing discipline</figcaption>
          </div>
        </ScrollReveal>
      </section>

      <section className="founder-band">
        <div className="container founder-inner">
          <div className="founder-monogram">SM</div>
          <div style={{ maxWidth: 680 }}>
            <span className="eyebrow">Leadership &amp; legacy</span>
            <h2 style={{ marginTop: 8, marginBottom: 10 }}>Guided by experience.</h2>
            <p className="lead-copy">
              The founding journey in Surat began with <strong>Sanjay Mangukiya</strong> and family,
              whose entrepreneurial commitment shaped Ashima Fabrics into a trusted textile
              manufacturer.
            </p>
          </div>
        </div>
      </section>

      <CtaBanner
        title="Be part of the next chapter."
        description="Connect with our team to discuss your fabric specifications, sampling or long-term manufacturing needs."
      />
    </>
  );
}
