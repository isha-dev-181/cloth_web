import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { api } from '../api/client.js';
import { gsap, useGSAP } from '../lib/gsap.js';
import CtaBanner from '../components/CtaBanner.jsx';
import ScrollReveal from '../components/ScrollReveal.jsx';
import LoomMarquee from '../components/LoomMarquee.jsx';
import HeroSection from '../components/HeroSection.jsx';

const FALLBACK_CATEGORIES = [
  {
    slug: 'home-furnishing',
    number: '01',
    title: 'Home furnishing',
    shortTitle: 'Furnishing fabrics',
    description: 'Fabric possibilities for considered interiors and everyday living.',
    applications: ['Curtains & Drapery', 'Sofa Upholstery'],
    image: '/images/products/home-furnishings.png',
    imageAlt: 'Home furnishing fabric in a warm interior',
    gsmRange: '180 – 380 GSM',
  },
  {
    slug: 'fancy-dress-material',
    number: '02',
    title: 'Fancy dress material',
    shortTitle: 'Fashion fabrics',
    description: 'Expressive fabric directions for distinctive apparel and occasion wear.',
    applications: ['Festive Wear', 'Boutique Apparel'],
    image: '/images/products/occasion-fabrics.png',
    imageAlt: 'Decorative fabric for occasion wear',
    gsmRange: '70 – 165 GSM',
  },
  {
    slug: 'shirting',
    number: '03',
    title: 'Shirting',
    shortTitle: 'Shirting fabrics',
    description: 'A versatile fabric category shaped around comfort, finish and use.',
    applications: ['Formal Shirting', 'Smart Casuals'],
    image: '/images/products/shirting-fabrics.png',
    imageAlt: 'Pale blue and white shirting fabric',
    gsmRange: '105 – 155 GSM',
  },
  {
    slug: 'fabrics',
    number: '04',
    title: 'Fabrics',
    shortTitle: 'Custom textile range',
    description: 'A broad textile offering developed around customer requirements.',
    applications: ['Custom Greige', 'Export Garmenting'],
    image: '/images/products/textile-range.png',
    imageAlt: 'A range of woven textile samples',
    gsmRange: '65 – 300 GSM',
  },
];

const APPROACH_PILLARS = [
  {
    number: '01',
    title: 'Technology & manufacturing',
    description:
      'Infrastructure and process knowledge across water-jet and rapier weaving systems with dedicated fabric sampling.',
    image: '/images/fabrics/strength-technology.png',
    imageAlt: 'A loom weaving pale cloth',
  },
  {
    number: '02',
    title: 'Quality commitment',
    description:
      'Product quality is central to our approach, with attention to testing methods and customer specifications.',
    image: '/images/fabrics/strength-quality.png',
    imageAlt: 'Fabric being examined in a textile quality lab',
  },
  {
    number: '03',
    title: 'Customer support',
    description:
      'A collaborative approach helps us understand requirements and work towards practical fabric solutions.',
    image: '/images/fabrics/strength-partnership.png',
    imageAlt: 'Fabric swatches reviewed collaboratively at a worktable',
  },
];

export default function HomePage() {
  const [categories, setCategories] = useState(FALLBACK_CATEGORIES);
  const [activeApproach, setActiveApproach] = useState(0);
  const pageRef = useRef(null);
  const ventureImgRef = useRef(null);

  useEffect(() => {
    api
      .getCategories()
      .then((res) => {
        if (res.data?.length) setCategories(res.data);
      })
      .catch(() => {});
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.to(ventureImgRef.current, {
          yPercent: -10,
          ease: 'none',
          scrollTrigger: {
            trigger: '.venture-section',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });

        gsap.from('.bento-animate', {
          y: 28,
          opacity: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.bento-grid',
            start: 'top 82%',
            once: true,
          },
        });
      });
    },
    { scope: pageRef }
  );

  const currentApproach = APPROACH_PILLARS[activeApproach];

  return (
    <div ref={pageRef}>
      <HeroSection />

      <LoomMarquee />

      <section className="intro-band section-pad">
        <div className="container intro-grid">
          <ScrollReveal>
            <span className="eyebrow">01 — Who we are</span>
            <h2>
              Rooted in textile tradition.
              <br />
              <span className="serif-italic">Focused on what comes next.</span>
            </h2>
            <p className="lead-copy" style={{ marginBottom: 22 }}>
              Ashima Fabrics is a Surat-based textile enterprise built on the foundations of family
              experience, manufacturing knowledge and a belief in continuous progress.
            </p>
            <Link to="/about" className="underlined-link">
              Our story <ArrowUpRight size={15} />
            </Link>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <div className="intro-side-note">
              <small>Heritage &amp; Enterprise</small>
              <strong>A family-led journey that began in 1989</strong>
              <p>
                From a focused textile unit in Surat to integrated weaving, grey fabrics and
                finished textile solutions.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="section-pad container">
        <div className="section-header-row">
          <div>
            <span className="eyebrow">02 — What we do</span>
            <h2>A world of fabric possibilities.</h2>
          </div>
          <Link to="/business" className="underlined-link">
            Explore our fabrics <ArrowUpRight size={15} />
          </Link>
        </div>

        <div className="bento-grid">
          {categories.map((cat, idx) => {
            const spanClass = idx === 0 || idx === 3 ? 'bento-wide' : 'bento-narrow';
            return (
              <Link
                key={cat.slug}
                to={`/business?category=${cat.slug}`}
                className={`bento-card bento-animate ${spanClass}`}
              >
                <div className="bento-visual">
                  <span className="category-no tabular">{cat.number}</span>
                  <span className="bento-corner-arrow" aria-hidden="true">
                    <ArrowUpRight size={15} />
                  </span>
                  <img src={cat.image} alt={cat.imageAlt || cat.title} loading="lazy" />
                </div>
                <div className="category-info">
                  <small>{cat.shortTitle}</small>
                  <h3>{cat.title}</h3>
                  <p>{cat.description}</p>
                  {cat.applications?.length > 0 && (
                    <div className="bento-tags">
                      {cat.applications.slice(0, 2).map((tag) => (
                        <span key={tag} className="bento-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                  <div className="category-meta">
                    <span className="tabular">{cat.gsmRange || 'Custom GSM'}</span>
                    <span>View range →</span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="venture-section">
        <div className="container venture-grid">
          <div className="venture-image">
            <span className="image-index">OUR VENTURE / 01</span>
            <img
              ref={ventureImgRef}
              src="/images/fabrics/illustrative-loom.png"
              alt="Illustrative loom weaving a wide roll of ivory fabric"
              loading="lazy"
            />
          </div>

          <ScrollReveal delay={80}>
            <div className="venture-copy">
              <span className="eyebrow">03 — Our venture</span>
              <h2>
                Where ideas <span className="serif-italic">become fabric.</span>
              </h2>
              <p>
                Our manufacturing journey is supported by weaving infrastructure and the experience
                of people who understand the details behind a finished fabric—from yarn denier and
                construction to surface finish.
              </p>
              <Link to="/strengths" className="underlined-link">
                Explore our strengths <ArrowUpRight size={15} />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="section-pad container">
        <div className="strengths-preview">
          <ScrollReveal>
            <span className="eyebrow">04 — The Ashima approach</span>
            <h2>Built on the things that matter.</h2>
            <p className="lead-copy" style={{ marginBottom: 22 }}>
              Technology, quality and customer support are the foundations that guide our work
              every day on the loom and with our partners.
            </p>
            <Link to="/strengths" className="underlined-link">
              What makes us different <ArrowUpRight size={15} />
            </Link>

            <div className="approach-preview-card">
              <img src={currentApproach.image} alt={currentApproach.imageAlt} />
              <div className="photo-caption">
                {currentApproach.number} · {currentApproach.title}
              </div>
            </div>
          </ScrollReveal>

          <div className="strength-list">
            {APPROACH_PILLARS.map((item, idx) => (
              <div
                key={item.number}
                className={`strength-row${activeApproach === idx ? ' is-active' : ''}`}
                style={{ cursor: 'pointer' }}
                onMouseEnter={() => setActiveApproach(idx)}
                onClick={() => setActiveApproach(idx)}
              >
                <span className="tabular">{item.number}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="csr-strip">
        <div className="container csr-strip-inner">
          <ScrollReveal>
            <span className="eyebrow">05 — Responsibility</span>
            <h2>
              Progress <span className="serif-italic">with purpose.</span>
            </h2>
            <p>
              We believe responsible manufacturing begins with awareness, care for resources and
              respect for the communities around us.
            </p>
            <Link to="/csr" className="underlined-link">
              Our approach to CSR <ArrowUpRight size={15} />
            </Link>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <div className="csr-strip-visual">
              <img
                src="/images/fabrics/resource-care.png"
                alt="Illustrative textile facility with greenery and water treatment channel"
                loading="lazy"
              />
            </div>
          </ScrollReveal>
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
