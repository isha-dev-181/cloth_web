import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { gsap, useGSAP } from '../lib/gsap.js';
import './WhatWeDoSection.css';

export default function WhatWeDoSection({ categories = [] }) {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference) and (min-width: 601px)', () => {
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
    { scope: sectionRef, dependencies: [categories.length] }
  );

  function handleTrackScroll() {
    const track = trackRef.current;
    if (!track) return;
    const cards = Array.from(track.children);
    if (!cards.length) return;

    const scrollLeft = track.scrollLeft;
    let closestIdx = 0;
    let minDiff = Infinity;

    cards.forEach((card, idx) => {
      const diff = Math.abs(card.offsetLeft - track.offsetLeft - scrollLeft);
      if (diff < minDiff) {
        minDiff = diff;
        closestIdx = idx;
      }
    });

    setActiveIndex(closestIdx);
  }

  function scrollToCard(idx) {
    const track = trackRef.current;
    const card = track?.children?.[idx];
    if (!track || !card) return;
    setActiveIndex(idx);
    track.scrollTo({
      left: card.offsetLeft - track.offsetLeft,
      behavior: 'smooth',
    });
  }

  return (
    <section ref={sectionRef} className="what-we-do-section section-pad container">
      <div className="section-header-row">
        <div>
          <span className="eyebrow">02 — What we do</span>
          <h2>A world of fabric possibilities.</h2>
        </div>
        <Link to="/business" className="underlined-link">
          Explore our fabrics <ArrowUpRight size={15} />
        </Link>
      </div>

      <div
        ref={trackRef}
        className="bento-grid"
        onScroll={handleTrackScroll}
        role="region"
        aria-label="Fabric categories"
      >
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

      {categories.length > 1 && (
        <div className="what-we-do-controls" aria-label="Fabric slide controls">
          <div className="what-we-do-dots" role="tablist">
            {categories.map((cat, idx) => (
              <button
                key={cat.slug}
                type="button"
                role="tab"
                aria-selected={activeIndex === idx}
                aria-label={`Show ${cat.title}`}
                className={`what-we-do-dot${activeIndex === idx ? ' is-active' : ''}`}
                onClick={() => scrollToCard(idx)}
              >
                <span className="tabular">{cat.number}</span>
              </button>
            ))}
          </div>
          <span className="what-we-do-swipe-hint">Swipe →</span>
        </div>
      )}
    </section>
  );
}
