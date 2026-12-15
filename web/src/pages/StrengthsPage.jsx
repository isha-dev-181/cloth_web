import PageHero from '../components/PageHero.jsx';
import CtaBanner from '../components/CtaBanner.jsx';
import ScrollReveal from '../components/ScrollReveal.jsx';

const STRENGTHS = [
  {
    index: '01',
    tag: 'TECHNOLOGY',
    title: 'Modern weaving & sampling infrastructure',
    description:
      'Our manufacturing operations combine water-jet and rapier weaving capabilities with dedicated fabric sampling and modern equipment for responsive product development.',
    image: '/images/fabrics/strength-technology.png',
    imageAlt: 'A loom weaving pale cloth',
  },
  {
    index: '02',
    tag: 'QUALITY',
    title: 'Testing discipline & specification control',
    description:
      'Our R&D approach places testing methods and customer quality specifications at the centre of every batch—ensuring consistency from greige to finished fabric.',
    image: '/images/fabrics/strength-quality.png',
    imageAlt: 'Fabric being examined in a textile quality lab',
  },
  {
    index: '03',
    tag: 'PARTNERSHIP',
    title: 'Collaborative development & customer support',
    description:
      'We aim to understand the intended application deeply and work collaboratively with apparel brands, converters and furnishing houses towards practical fabric directions.',
    image: '/images/fabrics/strength-partnership.png',
    imageAlt: 'Fabric swatches reviewed collaboratively at a worktable',
  },
];

export default function StrengthsPage() {
  return (
    <>
      <PageHero
        eyebrow="The Ashima difference"
        indexLabel="04 / 06"
        title="Capability in"
        italicTitle="every detail."
        description="A considered approach to manufacturing, quality and customer relationships—built around the fundamentals that matter."
        image="/images/fabrics/illustrative-loom.png"
        imageAlt="Illustrative loom weaving a wide roll of ivory fabric"
        caption="Strong foundations · Steady progress"
        stamp="SURAT INFRASTRUCTURE"
        primaryCta={{ label: 'Explore capabilities', href: '#strengths-list' }}
        secondaryCta={{ label: 'Browse swatches', to: '/business#fabric-catalog' }}
        stats={[
          { value: 'Water-Jet', label: '& Rapier Looms' },
          { value: 'Lab Tested', label: 'Every Batch' },
          { value: 'Custom R&D', label: 'Sampling Desk' },
        ]}
      />

      <section id="strengths-list" className="container section-pad" style={{ paddingBottom: 20 }}>
        <ScrollReveal>
          <span className="eyebrow">Our strengths</span>
          <h2 style={{ marginTop: 10 }}>Strong foundations. Steady progress.</h2>
          <p className="lead-copy" style={{ maxWidth: 700, marginTop: 12 }}>
            Our strengths are expressed through the way we approach our work: investing in
            manufacturing knowledge, keeping quality at the centre and working closely with
            customers to understand their needs.
          </p>
        </ScrollReveal>
      </section>

      <section className="container strength-detail-list">
        {STRENGTHS.map((item, idx) => {
          const isReversed = idx % 2 === 1;
          return (
            <ScrollReveal key={item.index}>
              <div className="strength-detail">
                <div className="strength-detail-inner">
                  <div className="strength-index tabular">{item.index}</div>
                  <div
                    className="strength-detail-copy"
                    style={isReversed ? { order: 3 } : undefined}
                  >
                    <span className="eyebrow">Core strength / {item.tag}</span>
                    <h3>{item.title}</h3>
                    <p className="lead-copy">{item.description}</p>
                  </div>
                  <div className="strength-art-wrap" style={isReversed ? { order: 2 } : undefined}>
                    <div className="strength-art-backing" aria-hidden="true" />
                    <div className="strength-art">
                      <img src={item.image} alt={item.imageAlt} loading="lazy" />
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          );
        })}
      </section>

      <section className="manifesto-band">
        <ScrollReveal className="container">
          <span className="eyebrow eyebrow-light">Our point of view</span>
          <h2>
            “The strength of a fabric business is built in the details—and in the people behind
            them.”
          </h2>
        </ScrollReveal>
      </section>

      <CtaBanner title="Let’s build something together." />
    </>
  );
}
