import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { gsap, useGSAP } from '../lib/gsap.js';
import CtaBanner from '../components/CtaBanner.jsx';
import ScrollReveal from '../components/ScrollReveal.jsx';
import OpeningSwatchFolio from '../components/OpeningSwatchFolio.jsx';
import AnimatedCounter from '../components/AnimatedCounter.jsx';
import './AboutPage.css';

export default function AboutPage() {
  const heroRef = useRef(null);
  const bgImgRef = useRef(null);
  const timelineRef = useRef(null);
  const fillRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.about-hero-stagger', {
          y: 28,
          opacity: 0,
          duration: 0.85,
          stagger: 0.1,
          ease: 'power3.out',
        });

        gsap.fromTo(
          bgImgRef.current,
          { scale: 1.08, yPercent: 0 },
          {
            scale: 1,
            yPercent: -8,
            ease: 'none',
            scrollTrigger: {
              trigger: heroRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });
    },
    { scope: heroRef }
  );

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
      <section ref={heroRef} className="about-hero">
        <div className="about-hero-bg" aria-hidden="true">
          <img
            ref={bgImgRef}
            src="/images/factory/factory-weaving-floor.jpg"
            alt="Original Ashima Fabrics weaving floor with rows of textile looms"
          />
        </div>
        <div className="about-hero-scrim" aria-hidden="true" />

        <div className="container about-hero-inner">
          <div className="about-hero-copy">
            <span className="eyebrow about-hero-stagger tabular">The Ashima story · 02 / 06</span>
            <h1 className="about-hero-title about-hero-stagger">
              A legacy <span className="hero-italic">woven through time.</span>
            </h1>
            <p className="about-hero-desc about-hero-stagger">
              A family-led textile journey from Surat—shaped by enterprise, manufacturing
              experience, and a continuing ambition to grow.
            </p>

            <div className="about-hero-actions about-hero-stagger">
              <a href="#about-story" className="button cinematic-btn-primary">
                Read our story <ArrowUpRight size={16} />
              </a>
              <Link to="/business" className="cinematic-link-secondary">
                Explore our fabrics <ArrowUpRight size={15} />
              </Link>
            </div>

            <div className="about-hero-stats about-hero-stagger">
              <div className="about-hero-stat">
                <strong>
                  <AnimatedCounter target={1989} />
                </strong>
                <span>Founded in Surat</span>
              </div>
              <div className="about-hero-stat">
                <strong>
                  <AnimatedCounter target={35} suffix="+" />
                </strong>
                <span>Years of Craft</span>
              </div>
              <div className="about-hero-stat">
                <strong>Surat</strong>
                <span>Gujarat, India</span>
              </div>
            </div>
          </div>

          <div className="about-hero-visual about-hero-stagger">
            <div className="about-hero-backing" aria-hidden="true" />
            <div className="about-hero-card">
              <img
                src="/images/fabrics/fabric-textures.png"
                alt="Illustrative woven fabrics and yarn in warm natural colors"
              />
              <span className="about-hero-stamp tabular">EST. 1989 · SURAT</span>
              <div className="about-hero-caption">
                <span>A closer look at Ashima Fabrics</span>
                <small>Change · Convert · Create</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div id="about-story">
        <OpeningSwatchFolio />
      </div>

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
            Investment in modern testing methods, disciplined inspection, and continuous technical
            learning ensures every batch meets exact customer specifications.
          </p>
          <div className="rd-points">
            <span className="tag-pill">Testing methods</span>
            <span className="tag-pill">Quality specifications</span>
            <span className="tag-pill">Design &amp; development</span>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={100} className="about-rd-visual-wrap">
          <div className="about-rd-backing" aria-hidden="true" />
          <div className="page-hero-visual">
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
        <div className="container">
          <ScrollReveal className="about-founder-card">
            <figure
              style={{
                margin: 0,
                width: 176,
                height: 224,
                borderRadius: 4,
                overflow: 'hidden',
                border: '1px solid var(--line)',
                boxShadow: 'var(--shadow-card)',
                flexShrink: 0,
                background: 'var(--cream)',
              }}
            >
              <img
                src="/images/company/founder-sanjay-mangukiya.jpg"
                alt="Sanjay Mangukiya, Founder of Ashima Fabrics"
                loading="lazy"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: 'center top',
                }}
              />
            </figure>
            <div style={{ maxWidth: 680 }}>
              <span className="eyebrow">Leadership &amp; legacy</span>
              <h2 style={{ marginTop: 8, marginBottom: 10 }}>Guided by experience.</h2>
              <p className="lead-copy">
                Led by <strong>Sanjay Mangukiya</strong> and family, whose entrepreneurial vision
                and commitment to textile excellence continue to guide Ashima Fabrics forward.
              </p>
              <p
                style={{
                  marginTop: 12,
                  fontSize: 12,
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: 'var(--bronze)',
                }}
              >
                Sanjay Mangukiya · Founder, Est. 1989
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <CtaBanner
        title="Be part of the next chapter."
        description="Connect with our team to discuss your fabric specifications, sampling or long-term manufacturing needs."
      />
    </>
  );
}
