import { useRef, useState } from 'react';
import { gsap, useGSAP } from '../lib/gsap.js';

export default function AnimatedCounter({ target, prefix = '', suffix = '', duration = 1.4 }) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(target);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const counter = { val: 0 };
        gsap.to(counter, {
          val: target,
          duration,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top 88%',
            once: true,
          },
          onUpdate: () => setDisplay(Math.round(counter.val)),
        });
      });
    },
    { scope: ref, dependencies: [target] }
  );

  return (
    <span ref={ref} className="tabular">
      {prefix}
      {display}
      {suffix}
    </span>
  );
}
