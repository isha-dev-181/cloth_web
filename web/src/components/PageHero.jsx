import { useRef } from 'react';
import { gsap, useGSAP } from '../lib/gsap.js';

export default function PageHero({
  eyebrow,
  indexLabel,
  title,
  description,
  image,
  imageAlt,
  caption,
}) {
  const heroRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.subhero-stagger', {
          y: 26,
          opacity: 0,
          duration: 0.75,
          stagger: 0.09,
          ease: 'power3.out',
        });

        gsap.fromTo(
          '.page-hero-visual img',
          { scale: 1.07 },
          {
            scale: 1,
            duration: 1.15,
            ease: 'power2.out',
          }
        );
      });
    },
    { scope: heroRef }
  );

  return (
    <section ref={heroRef} className="page-hero container">
      <div className="page-hero-body">
        <div className="page-hero-copy">
          <span className="eyebrow subhero-stagger tabular">
            {eyebrow} · {indexLabel}
          </span>
          <h1 className="subhero-stagger">{title}</h1>
          <p className="subhero-stagger">{description}</p>
        </div>
        <figure className="page-hero-visual subhero-stagger">
          <img src={image} alt={imageAlt} />
          {caption && <figcaption>{caption}</figcaption>}
        </figure>
      </div>
      <hr className="hero-rule" />
    </section>
  );
}
