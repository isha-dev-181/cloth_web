import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { gsap, useGSAP } from '../lib/gsap.js';
import './PageHero.css';

export default function PageHero({
  eyebrow,
  indexLabel,
  title,
  italicTitle,
  description,
  image,
  imageAlt,
  caption,
  stamp = 'EST. 1989 · SURAT',
  stats = [],
  primaryCta,
  secondaryCta,
}) {
  const heroRef = useRef(null);
  const bgImgRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.subhero-stagger', {
          y: 26,
          opacity: 0,
          duration: 0.8,
          stagger: 0.09,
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

  return (
    <section ref={heroRef} className="sub-hero">
      <div className="sub-hero-bg" aria-hidden="true">
        <img
          ref={bgImgRef}
          src="/images/factory/factory-weaving-floor.jpg"
          alt=""
        />
      </div>
      <div className="sub-hero-scrim" aria-hidden="true" />

      <div className="container sub-hero-inner">
        <div className="sub-hero-copy">
          <span className="eyebrow subhero-stagger tabular">
            {eyebrow} · {indexLabel}
          </span>
          <h1 className="sub-hero-title subhero-stagger">
            {title}
            {italicTitle && (
              <>
                {' '}
                <span className="hero-italic">{italicTitle}</span>
              </>
            )}
          </h1>
          <p className="sub-hero-desc subhero-stagger">{description}</p>

          {(primaryCta || secondaryCta) && (
            <div className="sub-hero-actions subhero-stagger">
              {primaryCta &&
                (primaryCta.href ? (
                  <a href={primaryCta.href} className="button cinematic-btn-primary">
                    {primaryCta.label} <ArrowUpRight size={16} />
                  </a>
                ) : (
                  <Link to={primaryCta.to} className="button cinematic-btn-primary">
                    {primaryCta.label} <ArrowUpRight size={16} />
                  </Link>
                ))}
              {secondaryCta && (
                <Link to={secondaryCta.to} className="cinematic-link-secondary">
                  {secondaryCta.label} <ArrowUpRight size={15} />
                </Link>
              )}
            </div>
          )}

          {stats.length > 0 && (
            <div className="sub-hero-stats subhero-stagger">
              {stats.map((stat) => (
                <div key={stat.label} className="sub-hero-stat">
                  <strong className="tabular">{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="sub-hero-visual subhero-stagger">
          <div className="sub-hero-backing" aria-hidden="true" />
          <figure className="sub-hero-card">
            <img src={image} alt={imageAlt} />
            {stamp && <span className="sub-hero-stamp tabular">{stamp}</span>}
            {caption && (
              <figcaption className="sub-hero-caption">
                <span>{caption}</span>
                <small>Ashima Fabrics</small>
              </figcaption>
            )}
          </figure>
        </div>
      </div>
    </section>
  );
}
