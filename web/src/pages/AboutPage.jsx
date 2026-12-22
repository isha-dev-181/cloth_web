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
                <div className="timeline-year tabular">1989–90</div>
                <div>
                  <h3>The beginning in Surat</h3>
                  <p className="lead-copy" style={{ fontSize: 14.5, marginTop: 6 }}>
                    Rooted in Surat, India’s textile hub, our journey began with a passion for
                    textiles—establishing a family-driven unit built on craft and enterprise.
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={70}>
              <div className="timeline-item">
                <div className="timeline-year">Growth</div>
                <div>
                  <h3>Grey fabrics &amp; home furnishing</h3>
                  <p className="lead-copy" style={{ fontSize: 14.5, marginTop: 6 }}>
                    Expanded into grey fabrics, modern weaving looms and home furnishing products
                    including dohars, comforters, pillow covers and bed sheets.
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={140}>
              <div className="timeline-item">
                <div className="timeline-year tabular">2021</div>
                <div>
                  <h3>The next generation joins</h3>
                  <p className="lead-copy" style={{ fontSize: 14.5, marginTop: 6 }}>
                    Manav Mangukiya joined the business, bringing a fresh, forward-looking approach to
                    manufacturing, production and finishing processes.
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={210}>
              <div className="timeline-item">
                <div className="timeline-year tabular">2025</div>
                <div>
                  <h3>Garment manufacturing &amp; amofii</h3>
                  <p className="lead-copy" style={{ fontSize: 14.5, marginTop: 6 }}>
                    Took our fabric expertise one step further by entering garment manufacturing and
                    in-house finishing—giving birth to <strong>amofii</strong>, connecting textile
                    heritage with fashion.
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={280}>
              <div className="timeline-item">
                <div className="timeline-year">Today</div>
                <div>
                  <h3>From fabric to fashion</h3>
                  <p className="lead-copy" style={{ fontSize: 14.5, marginTop: 6 }}>
                    Moving forward with experience, precision and integrated manufacturing—from
                    greige and home furnishing textiles to finished garments.
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="about-heritage-band">
        <div className="container">
          <div className="section-header-row" style={{ marginBottom: 32 }}>
            <div>
              <span className="eyebrow">Our textile heritage</span>
              <h2>Grey fabrics &amp; home furnishing range.</h2>
            </div>
            <Link to="/business" className="underlined-link">
              View fabric catalog <ArrowUpRight size={15} />
            </Link>
          </div>
          <p className="lead-copy" style={{ maxWidth: 720, marginBottom: 28 }}>
            Our foundation lies in textile manufacturing, with deep experience in grey fabrics and
            home furnishing materials that shaped our understanding of production and quality at
            every stage.
          </p>
          <div className="about-product-grid">
            {[
              { no: '01', name: 'Dohars', note: 'Lightweight quilted layers' },
              { no: '02', name: 'Comforters', note: 'Layered bedding warmth' },
              { no: '03', name: 'Pillow Covers', note: 'Considered finishes' },
              { no: '04', name: 'Bed Sheets', note: 'Everyday comfort' },
              { no: '05', name: 'Grey Fabrics', note: 'Home furnishing base' },
            ].map((item) => (
              <div key={item.no} className="about-product-card">
                <span className="eyebrow tabular">{item.no}</span>
                <h3>{item.name}</h3>
                <p>{item.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container section-pad r-and-d-grid">
        <ScrollReveal>
          <span className="eyebrow">Our approach to manufacturing</span>
          <h2 style={{ marginTop: 12, marginBottom: 18 }}>
            Quality is not an afterthought.{' '}
            <span className="serif-italic">It is the starting point.</span>
          </h2>
          <p className="lead-copy">
            We believe the journey of a product matters as much as the finished result—combining
            in-house finishing, disciplined testing and process oversight across every batch.
          </p>
          <div className="about-approach-list">
            {[
              ['Manufacturing', 'Bringing experience and production capabilities together.'],
              ['In-House Finishing', 'Taking care of the finishing process within our operations.'],
              ['Quality', 'Giving attention to the quality of the finished product.'],
              ['Process Control', 'Maintaining oversight throughout the manufacturing journey.'],
              ['Precision', 'Paying attention to the details that shape the final product.'],
            ].map(([title, desc]) => (
              <div key={title} className="about-approach-item">
                <strong>{title}</strong>
                <span>{desc}</span>
              </div>
            ))}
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
            <figcaption>Quality inspection &amp; in-house finishing</figcaption>
          </div>
        </ScrollReveal>
      </section>

      <section className="about-philosophy-band">
        <div className="container about-philosophy-inner">
          <span className="eyebrow eyebrow-light">From Fabric to Fashion · The Birth of amofii</span>
          <h2>“Wear What You Love.”</h2>
          <p>
            In 2025, our vision evolved beyond fabrics—bringing together decades of Surat textile
            experience and a fresh perspective on garment manufacturing and finishing through{' '}
            <strong>amofii</strong>.
          </p>
        </div>
      </section>

      <section className="founder-band">
        <div className="container">
          <div style={{ marginBottom: 28 }}>
            <span className="eyebrow">Leadership &amp; legacy</span>
            <h2 style={{ marginTop: 8 }}>Guided by experience. Carrying the legacy forward.</h2>
          </div>

          <div className="about-leadership-grid">
            <ScrollReveal className="about-founder-card">
              <figure className="about-founder-portrait">
                <img
                  src="/images/company/founder-sanjay-mangukiya.jpg"
                  alt="Sanjay Mangukiya, Founder of Ashima Fabrics"
                  loading="lazy"
                />
              </figure>
              <div>
                <span className="eyebrow">Founder · Est. 1989</span>
                <h3 style={{ marginTop: 6, marginBottom: 10 }}>Sanjay Mangukiya</h3>
                <p className="lead-copy" style={{ fontSize: 14.5 }}>
                  Whose entrepreneurial vision and commitment to textile excellence laid the
                  foundations of Ashima Fabrics in Surat and continue to guide the enterprise
                  forward.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={90} className="about-founder-card">
              <figure className="about-founder-portrait">
                <img
                  src="/images/company/founder-manav.jpg"
                  alt="Manav Mangukiya, Next-Generation Leadership at Ashima Fabrics and amofii"
                  loading="lazy"
                />
              </figure>
              <div>
                <span className="eyebrow">Carrying the Legacy Forward · Joined 2021</span>
                <h3 style={{ marginTop: 6, marginBottom: 10 }}>Manav Mangukiya</h3>
                <p className="lead-copy" style={{ fontSize: 14.5 }}>
                  Joining in 2021 with active involvement in manufacturing, production and finishing,
                  he helped strengthen the move from textiles into garment production and the
                  development of <strong>amofii</strong>—uniting textile heritage with contemporary
                  fashion.
                </p>
              </div>
            </ScrollReveal>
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
