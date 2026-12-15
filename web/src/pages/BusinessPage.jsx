import { useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, ArrowUpRight } from 'lucide-react';
import { gsap, useGSAP } from '../lib/gsap.js';
import { STATIC_CATEGORIES, STATIC_FABRICS } from '../data/fabricsData.js';
import PageHero from '../components/PageHero.jsx';
import CtaBanner from '../components/CtaBanner.jsx';
import FabricModal from '../components/FabricModal.jsx';
import ScrollReveal from '../components/ScrollReveal.jsx';
import './BusinessPage.css';

const COMPOSITIONS = ['all', 'Polyester', 'Cationic', 'Nylon'];

export default function BusinessPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedComposition, setSelectedComposition] = useState('all');
  const [search, setSearch] = useState('');
  const [activeFabric, setActiveFabric] = useState(null);
  const categoriesRef = useRef(null);
  const gridRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(max-width: 860px) and (prefers-reduced-motion: no-preference)', () => {
        const rows = gsap.utils.toArray('.business-row');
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
    { scope: categoriesRef }
  );

  const fabrics = useMemo(() => {
    const q = search.trim().toLowerCase();
    return STATIC_FABRICS.filter((item) => {
      if (selectedCategory !== 'all' && item.categorySlug !== selectedCategory) return false;
      if (
        selectedComposition !== 'all' &&
        !item.composition.toLowerCase().includes(selectedComposition.toLowerCase())
      ) {
        return false;
      }
      if (q) {
        const haystack = [
          item.name,
          item.code,
          item.categoryName,
          item.composition,
          item.weaveType,
          item.useCase,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [selectedCategory, selectedComposition, search]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const cards = gsap.utils.toArray('.fabric-card');
        if (!cards.length) return;
        gsap.fromTo(
          cards,
          { y: 16, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.4,
            stagger: 0.05,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
          }
        );
      });
    },
    { scope: gridRef, dependencies: [selectedCategory, selectedComposition, search] }
  );

  const hasActiveFilters =
    selectedCategory !== 'all' || selectedComposition !== 'all' || search.trim() !== '';

  function clearFilters() {
    handleCategorySelect('all');
    setSelectedComposition('all');
    setSearch('');
  }

  function handleCategorySelect(slug) {
    setSelectedCategory(slug);
    if (slug === 'all') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', slug);
    }
    setSearchParams(searchParams, { replace: true });
  }

  return (
    <>
      <PageHero
        eyebrow="Our business"
        indexLabel="03 / 06"
        title="Fabrics shaped around"
        italicTitle="how you create."
        description="A fabric-focused business spanning home furnishing, fancy dress material, shirting and custom greige or finished textile requirements."
        image="/images/products/textile-range.png"
        imageAlt="A range of woven textile samples"
        caption="A world of fabric possibilities"
        stamp="4 CORE LINES · SURAT"
        primaryCta={{ label: 'Explore swatches', href: '#fabric-catalog' }}
        secondaryCta={{ label: 'Request custom weave', to: '/contact' }}
        stats={[
          { value: '04', label: 'Core Fabric Lines' },
          { value: '08', label: 'Curated Swatches' },
          { value: '65–380', label: 'GSM Range' },
        ]}
      />

      <section className="container section-pad" style={{ paddingBottom: 40 }}>
        <ScrollReveal>
          <span className="eyebrow">Fabric categories</span>
          <h2 style={{ marginTop: 10, marginBottom: 14 }}>Four core directions.</h2>
          <p className="lead-copy" style={{ maxWidth: 680 }}>
            Our business is centred on understanding fabric requirements and developing the right
            construction, yarn denier and finish for each application.
          </p>
        </ScrollReveal>
      </section>

      <section ref={categoriesRef} className="container business-categories">
        {STATIC_CATEGORIES.map((cat, idx) => {
          const isReversed = idx % 2 === 1;
          return (
            <div key={cat.slug} className="business-row">
              <div className="business-number tabular">{cat.number}</div>
              <div
                className="business-weave-wrap"
                style={isReversed ? { order: 3 } : undefined}
              >
                <div className="business-weave-backing" aria-hidden="true" />
                <div className="business-weave">
                  <span className="business-mobile-no tabular">{cat.number}</span>
                  <img src={cat.businessImage || cat.image} alt={cat.title} loading="lazy" />
                </div>
              </div>
              <div className="business-copy" style={isReversed ? { order: 2 } : undefined}>
                <span className="eyebrow">Product category / {cat.number}</span>
                <h3 style={{ marginTop: 8 }}>{cat.title}</h3>
                <p>{cat.description}</p>

                <div className="business-range-strip">
                  <div>
                    <span>Weight</span>
                    <strong className="tabular">{cat.gsmRange}</strong>
                  </div>
                  <div>
                    <span>Denier</span>
                    <strong className="tabular">{cat.denierRange}</strong>
                  </div>
                </div>

                <div className="rd-points" style={{ marginTop: 0, marginBottom: 18 }}>
                  {cat.applications.map((app) => (
                    <span key={app} className="tag-pill">
                      {app}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  className="text-link"
                  style={{
                    background: 'none',
                    borderTop: 0,
                    borderLeft: 0,
                    borderRight: 0,
                    cursor: 'pointer',
                    paddingInline: 0,
                  }}
                  onClick={() => {
                    handleCategorySelect(cat.slug);
                    document
                      .getElementById('fabric-catalog')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  Browse {cat.title.toLowerCase()} swatches <ArrowUpRight size={15} />
                </button>
              </div>
            </div>
          );
        })}
      </section>

      <section id="fabric-catalog" className="container catalog-section">
        <div className="section-header-row" style={{ marginBottom: 14 }}>
          <div>
            <div className="catalog-eyebrow-row">
              <span className="eyebrow">Interactive Swatch Explorer</span>
              <span className="catalog-count-pill tabular">{fabrics.length} swatches</span>
            </div>
            <h2>Explore fabric specifications &amp; request samples.</h2>
          </div>
          {hasActiveFilters && (
            <button type="button" className="catalog-reset-btn" onClick={clearFilters}>
              Reset filters
            </button>
          )}
        </div>

        <div className="catalog-toolbar">
          <div className="catalog-toolbar-top">
            <div className="search-box">
              <Search size={16} color="#786b61" />
              <input
                type="text"
                placeholder="Search weave, composition, code..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <span className="catalog-showing tabular">
              Showing {fabrics.length} of {STATIC_FABRICS.length} fabrics
            </span>
          </div>

          <div className="catalog-filter-groups">
            <div className="catalog-filter-group">
              <span className="catalog-filter-label">Category</span>
              <div className="filter-pills">
                <button
                  type="button"
                  className={`filter-pill${selectedCategory === 'all' ? ' active' : ''}`}
                  onClick={() => handleCategorySelect('all')}
                >
                  All Categories
                </button>
                {STATIC_CATEGORIES.map((cat) => (
                  <button
                    key={cat.slug}
                    type="button"
                    className={`filter-pill${selectedCategory === cat.slug ? ' active' : ''}`}
                    onClick={() => handleCategorySelect(cat.slug)}
                  >
                    {cat.title}
                  </button>
                ))}
              </div>
            </div>

            <div className="catalog-filter-group">
              <span className="catalog-filter-label">Fibre</span>
              <div className="filter-pills filter-pills-fibres">
                {COMPOSITIONS.map((comp) => (
                  <button
                    key={comp}
                    type="button"
                    className={`filter-pill${selectedComposition === comp ? ' active' : ''}`}
                    onClick={() => setSelectedComposition(comp)}
                  >
                    {comp === 'all' ? 'All' : comp}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {fabrics.length === 0 ? (
          <p className="lead-copy">No matching fabric swatches found. Try clearing your filter.</p>
        ) : (
          <div ref={gridRef} className="fabric-grid">
            {fabrics.map((item) => (
              <article key={item._id} className="fabric-card">
                <div className="fabric-card-img">
                  <img src={item.image} alt={item.name} loading="lazy" />
                  <span className="fabric-code">{item.code}</span>
                </div>
                <div className="fabric-card-body">
                  <small>{item.categoryName}</small>
                  <h3>{item.name}</h3>
                  <p style={{ fontSize: 13.5, color: 'var(--muted)' }}>{item.useCase}</p>

                  <div className="fabric-specs-mini">
                    <div>
                      <strong className="tabular">{item.gsm}</strong>
                      <span>Weight</span>
                    </div>
                    <div>
                      <strong className="tabular">{item.denier}</strong>
                      <span>Denier</span>
                    </div>
                  </div>

                  {/* <button
                    type="button"
                    className="button button-outline"
                    style={{ marginTop: 12, width: '100%' }}
                    onClick={() => setActiveFabric(item)}
                  >
                    Inspect &amp; Request Swatch <ArrowUpRight size={15} />
                  </button> */}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="spec-band">
        <div className="container">
          <span className="eyebrow">Technical foundations</span>
          <h2 style={{ marginTop: 10 }}>Details that shape the fabric.</h2>
          <p className="lead-copy" style={{ maxWidth: 680, marginTop: 10 }}>
            Fabric development involves a tailored combination of fibre composition, construction
            and performance requirements.
          </p>

          <div className="spec-grid">
            <ScrollReveal>
              <div className="spec-card">
                <h3>Composition</h3>
                <p>
                  Polyester, polyester blends, cationic blends and nylon blends tailored for colour
                  depth, strength and handfeel.
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={80}>
              <div className="spec-card">
                <h3>Denier &amp; GSM</h3>
                <p>
                  Fine-tuned yarn denier and fabric weight specifications matched to your end
                  application—from airy 70 GSM to heavy 380 GSM.
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={160}>
              <div className="spec-card">
                <h3>Weaving &amp; Sampling</h3>
                <p>
                  Supported by water-jet and rapier loom infrastructure with dedicated fabric
                  sampling and development support.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <CtaBanner
        title="Need a custom fabric specification?"
        description="Share your application, composition, GSM or denier requirements with our Surat development team."
      />

      {activeFabric && <FabricModal fabric={activeFabric} onClose={() => setActiveFabric(null)} />}
    </>
  );
}
