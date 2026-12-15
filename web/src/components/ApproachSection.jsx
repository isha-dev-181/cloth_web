import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap.js';
import ScrollReveal from './ScrollReveal.jsx';
import './ApproachSection.css';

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

export default function ApproachSection() {
  const [activeApproach, setActiveApproach] = useState(0);
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const rows = gsap.utils.toArray('.strength-row');
      rows.forEach((row, idx) => {
        ScrollTrigger.create({
          trigger: row,
          start: 'top 58%',
          end: 'bottom 42%',
          onEnter: () => setActiveApproach(idx),
          onEnterBack: () => setActiveApproach(idx),
        });
      });

      const mm = gsap.matchMedia();
      mm.add('(max-width: 960px) and (prefers-reduced-motion: no-preference)', () => {
        rows.forEach((row, idx) => {
          const nextRow = rows[idx + 1];
          if (!nextRow) return;
          gsap.to(row, {
            scale: 0.94,
            opacity: 0.86,
            ease: 'none',
            scrollTrigger: {
              trigger: nextRow,
              start: 'top 78%',
              end: 'top 22%',
              scrub: true,
            },
          });
        });
      });
    },
    { scope: sectionRef }
  );

  const currentApproach = APPROACH_PILLARS[activeApproach];

  return (
    <section
      ref={sectionRef}
      className="section-pad container"
      aria-labelledby="ashima-approach-heading"
    >
      <div className="strengths-preview">
        <div className="approach-sticky">
          <ScrollReveal>
            <span className="eyebrow">04 — The Ashima approach</span>
            <h2 id="ashima-approach-heading">Built on the things that matter.</h2>
            <p className="lead-copy approach-lead">
              Technology, quality and customer support are the foundations that guide our work
              every day on the loom and with our partners.
            </p>
            <Link to="/strengths" className="underlined-link">
              What makes us different <ArrowUpRight size={15} />
            </Link>

            <div className="approach-preview-card" aria-live="polite">
              {APPROACH_PILLARS.map((item, idx) => (
                <img
                  key={item.number}
                  src={item.image}
                  alt={item.imageAlt}
                  className={activeApproach === idx ? 'is-visible' : ''}
                />
              ))}
              <div className="photo-caption tabular">
                {currentApproach.number} · {currentApproach.title}
              </div>
            </div>
          </ScrollReveal>
        </div>

        <div className="strength-list">
          {APPROACH_PILLARS.map((item, idx) => (
            <div
              key={item.number}
              className={`strength-row${activeApproach === idx ? ' is-active' : ''}`}
              onMouseEnter={() => setActiveApproach(idx)}
              onClick={() => setActiveApproach(idx)}
            >
              <div className="strength-mobile-img">
                <img src={item.image} alt={item.imageAlt} loading="lazy" />
              </div>
              <div className="strength-row-content">
                <span className="strength-row-no tabular">{item.number}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
