import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, ArrowUpRight } from 'lucide-react';
import { api } from '../api/client.js';
import PageHero from '../components/PageHero.jsx';
import CtaBanner from '../components/CtaBanner.jsx';
import FabricModal from '../components/FabricModal.jsx';
import ScrollReveal from '../components/ScrollReveal.jsx';

const COMPOSITIONS = ['all', 'Polyester', 'Cationic', 'Nylon'];

export default function BusinessPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';

  const [categories, setCategories] = useState([]);
  const [fabrics, setFabrics] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedComposition, setSelectedComposition] = useState('all');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [activeFabric, setActiveFabric] = useState(null);

  useEffect(() => {
    api
      .getCategories()
      .then((res) => setCategories(res.data || []))
      .catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    api
      .getFabrics({
        category: selectedCategory,
        composition: selectedComposition,
        search,
      })
      .then((res) => setFabrics(res.data || []))
      .catch(() => setFabrics([]))
      .finally(() => setLoading(false));
  }, [selectedCategory, selectedComposition, search]);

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
        title="Fabrics shaped around how you create."
        description="A fabric-focused business spanning home furnishing, fancy dress material, shirting and a broader range of textile requirements."
        image="/images/products/textile-range.png"
        imageAlt="A range of woven textile samples"
        caption="A world of fabric possibilities"
      />

      <section className="container section-pad" style={{ paddingBottom: 40 }}>
        <span className="eyebrow">Fabric categories</span>
        <h2 style={{ marginTop: 10, marginBottom: 14 }}>Four core directions.</h2>
        <p className="lead-copy" style={{ maxWidth: 680 }}>
          Our business is centred on understanding fabric requirements and developing the right
          construction, yarn denier and finish for each application.
        </p>
      </section>

      <section className="container business-categories">
        {categories.map((cat, idx) => {
          const isReversed = idx % 2 === 1;
          return (
            <ScrollReveal key={cat.slug}>
              <div className="business-row">
                <div className="business-number tabular">{cat.number}</div>
                <div className="business-weave" style={isReversed ? { order: 3 } : undefined}>
                  <img src={cat.businessImage || cat.image} alt={cat.title} loading="lazy" />
                </div>
                <div className="business-copy" style={isReversed ? { order: 2 } : undefined}>
                  <span className="eyebrow">Product category / {cat.number}</span>
                  <h3 style={{ marginTop: 8 }}>{cat.title}</h3>
                  <p>{cat.description}</p>
                  <div className="rd-points" style={{ marginTop: 0, marginBottom: 18 }}>
                    {(cat.applications || []).map((app) => (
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
            </ScrollReveal>
          );
        })}
      </section>

      <section id="fabric-catalog" className="container catalog-section">
        <div className="section-header-row" style={{ marginBottom: 10 }}>
          <div>
            <span className="eyebrow">Interactive Swatch Explorer · Live from MongoDB</span>
            <h2>Explore fabric specifications &amp; request samples.</h2>
          </div>
          <span className="tag-pill tabular">
            {loading ? 'Loading...' : `${fabrics.length} swatches`}
          </span>
        </div>

        <div className="catalog-toolbar">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div className="filter-pills">
              <button
                type="button"
                className={`filter-pill${selectedCategory === 'all' ? ' active' : ''}`}
                onClick={() => handleCategorySelect('all')}
              >
                All Categories
              </button>
              {categories.map((cat) => (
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

            <div className="filter-pills">
              {COMPOSITIONS.map((comp) => (
                <button
                  key={comp}
                  type="button"
                  className={`filter-pill${selectedComposition === comp ? ' active' : ''}`}
                  style={{ fontSize: 11.5, padding: '6px 14px' }}
                  onClick={() => setSelectedComposition(comp)}
                >
                  {comp === 'all' ? 'All Fibres' : comp}
                </button>
              ))}
            </div>
          </div>

          <div className="search-box">
            <Search size={16} color="#786b61" />
            <input
              type="text"
              placeholder="Search weave, composition, code..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {loading ? (
          <p className="lead-copy">Loading fabric catalog...</p>
        ) : fabrics.length === 0 ? (
          <p className="lead-copy">No matching fabric swatches found. Try clearing your filter.</p>
        ) : (
          <div className="fabric-grid">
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

                  <button
                    type="button"
                    className="button button-outline"
                    style={{ marginTop: 12, width: '100%' }}
                    onClick={() => setActiveFabric(item)}
                  >
                    Inspect &amp; Request Swatch <ArrowUpRight size={15} />
                  </button>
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
            <div className="spec-card">
              <h3>Composition</h3>
              <p>
                Polyester, polyester blends, cationic blends and nylon blends tailored for colour
                depth, strength and handfeel.
              </p>
            </div>
            <div className="spec-card">
              <h3>Denier &amp; GSM</h3>
              <p>
                Fine-tuned yarn denier and fabric weight specifications matched to your end
                application—from airy 70 GSM to heavy 380 GSM.
              </p>
            </div>
            <div className="spec-card">
              <h3>Weaving &amp; Sampling</h3>
              <p>
                Supported by water-jet and rapier loom infrastructure with dedicated fabric
                sampling and development support.
              </p>
            </div>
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
