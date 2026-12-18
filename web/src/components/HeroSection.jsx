import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { gsap, useGSAP } from '../lib/gsap.js';
import AnimatedCounter from './AnimatedCounter.jsx';
import './HeroSection.css';

const FLOATING_SWATCHES = [
  {
    slot: 'swatch-5',
    src: '/images/fabrics/illustrative-loom.png',
    alt: 'Illustrative loom weaving a wide roll of ivory fabric',
    label: 'Weaving Craft',
    meta: 'Water-jet & Rapier',
    to: '/strengths',
    floatY: -10,
    floatX: 6,
    duration: 4.6,
    parallax: -12,
  },
  {
    slot: 'swatch-2',
    src: '/images/products/occasion-fabrics.png',
    alt: 'Decorative fabric for occasion wear',
    label: 'Dress Material',
    meta: '70 – 165 GSM',
    to: '/business?category=fancy-dress-material',
    floatY: -14,
    floatX: -7,
    duration: 3.9,
    parallax: -18,
  },
  {
    slot: 'swatch-1',
    src: '/images/products/home-furnishings.png',
    alt: 'Home furnishing fabric in a warm interior',
    label: 'Home Furnishing',
    meta: '180 – 380 GSM',
    to: '/business?category=home-furnishing',
    floatY: -11,
    floatX: 5,
    duration: 4.4,
    parallax: -10,
  },
  {
    slot: 'swatch-3',
    src: '/images/products/shirting-fabrics.png',
    alt: 'Pale blue and white shirting fabric',
    label: 'Shirting',
    meta: '105 – 155 GSM',
    to: '/business?category=shirting',
    floatY: 12,
    floatX: -6,
    duration: 4.1,
    parallax: -22,
  },
  {
    slot: 'swatch-4',
    src: '/images/fabrics/fabric-textures.png',
    alt: 'Woven fabric texture',
    label: 'Custom Fabrics',
    meta: '65 – 300 GSM',
    to: '/business?category=fabrics',
    floatY: -13,
    floatX: 7,
    duration: 3.7,
    parallax: -26,
  },
];

export default function HeroSection() {
  const heroRef = useRef(null);
  const bgImgRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // 1. Editorial text & CTA entrance
        gsap.from('.hero-copy-stagger', {
          y: 34,
          opacity: 0,
          duration: 0.9,
          stagger: 0.1,
          ease: 'power3.out',
        });

        // 2. Sequential floating swatch reveal (one after another)
        const swatches = gsap.utils.toArray('.swatch-float');
        gsap.from(swatches, {
          y: 44,
          scale: 0.9,
          opacity: 0,
          duration: 0.85,
          stagger: 0.16,
          delay: 0.2,
          ease: 'power3.out',
          onComplete: () => {
            // 3. Continuous organic floating motion after sequential entrance
            swatches.forEach((el, idx) => {
              const cfg = FLOATING_SWATCHES[idx];
              gsap.to(el, {
                y: cfg.floatY,
                x: cfg.floatX,
                rotation: idx % 2 === 0 ? 1.1 : -1.1,
                duration: cfg.duration,
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut',
              });
            });
          },
        });

        // 4. Subtle scrubbed parallax on cinematic weaving floor backdrop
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

        // 5. Multi-depth scroll parallax on floating swatch frames
        swatches.forEach((el, idx) => {
          const cfg = FLOATING_SWATCHES[idx];
          gsap.to(el, {
            yPercent: cfg.parallax,
            ease: 'none',
            scrollTrigger: {
              trigger: heroRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          });
        });
      });
    },
    { scope: heroRef }
  );

  return (
    <section ref={heroRef} className="cinematic-hero">
      <div className="cinematic-hero-bg" aria-hidden="true">
        <img
          ref={bgImgRef}
          src="/images/factory/factory-weaving-floor.jpg"
          alt="Original Ashima Fabrics weaving floor with rows of textile looms"
        />
      </div>
      <div className="cinematic-hero-scrim" aria-hidden="true" />

      <div className="container cinematic-hero-inner">
        <div className="cinematic-hero-copy">
          <span className="eyebrow hero-copy-stagger">
            Textile manufacturing · Surat, India
          </span>
          <h1 className="cinematic-hero-title hero-copy-stagger">
            Crafting fabrics.
            <br />
            <span className="hero-italic">Creating possibilities.</span>
          </h1>
          <p className="cinematic-hero-desc hero-copy-stagger">
            Bringing together weaving heritage, quality discipline and collaborative fabric
            development from Surat.
          </p>

          <div className="cinematic-hero-actions hero-copy-stagger">
            <Link to="/business" className="button cinematic-btn-primary">
              Explore our business <ArrowUpRight size={16} />
            </Link>
            <Link to="/about" className="cinematic-link-secondary">
              Discover Ashima <ArrowUpRight size={15} />
            </Link>
          </div>

          <Link to="/about" className="hero-founder-badge hero-copy-stagger">
            <img
              src="/images/company/founder-sanjay-mangukiya.jpg"
              alt="Sanjay Mangukiya, Founder of Ashima Fabrics"
            />
            <div>
              <strong>Sanjay Mangukiya</strong>
              <span>Founder · Est. 1989, Surat</span>
            </div>
            <ArrowUpRight size={14} className="hero-founder-arrow" />
          </Link>

          <div className="cinematic-stats-row hero-copy-stagger">
            <div className="cinematic-stat">
              <strong>
                <AnimatedCounter target={1989} />
              </strong>
              <span>Founded in Surat</span>
            </div>
            <div className="cinematic-stat">
              <strong>
                <AnimatedCounter target={4} prefix="0" />
              </strong>
              <span>Core Fabric Lines</span>
            </div>
            <div className="cinematic-stat">
              <strong>
                <AnimatedCounter target={380} suffix=" GSM" />
              </strong>
              <span>Up to Heavy Weave</span>
            </div>
          </div>
        </div>

        <div className="cinematic-stage">
          <Link to="/business#fabric-catalog" className="cinematic-catalog-pill">
            <div>
              <small>Live Swatch Catalog</small>
              <strong>4 Lines · 65–380 GSM</strong>
            </div>
            <ArrowUpRight size={16} color="#5b4030" />
          </Link>

          {FLOATING_SWATCHES.map((item) => (
            <Link key={item.slot} to={item.to} className={`swatch-float ${item.slot}`}>
              <img src={item.src} alt={item.alt} />
              <span className="swatch-label">
                <span>{item.label}</span>
                <small className="swatch-meta tabular">{item.meta}</small>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
