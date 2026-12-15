import { useState } from 'react';
import { X, CheckCircle2 } from 'lucide-react';
import { api } from '../api/client.js';

export default function FabricModal({ fabric, onClose }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: `Requesting a physical swatch / specification sheet for ${fabric.name} (${fabric.code}).`,
  });
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  if (!fabric) return null;

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const res = await api.submitInquiry({
        ...form,
        subject: `Swatch Request: ${fabric.name} (${fabric.code})`,
        fabricCategory: fabric.categoryName,
        fabricItem: `${fabric.name} (${fabric.code})`,
        requestType: 'swatch',
      });
      setResult(res);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close" aria-label="Close modal" onClick={onClose}>
          <X size={18} />
        </button>

        <div className="modal-visual">
          <img src={fabric.image} alt={fabric.name} />
        </div>

        <div className="modal-body">
          <span className="eyebrow">
            {fabric.categoryName} · {fabric.code}
          </span>
          <h3 style={{ marginTop: 8, marginBottom: 10, fontSize: 26 }}>{fabric.name}</h3>
          <p style={{ fontSize: 14, color: 'var(--muted)' }}>{fabric.description}</p>

          <div className="modal-spec-table">
            <div>
              <small className="eyebrow">Composition</small>
              <div>{fabric.composition}</div>
            </div>
            <div>
              <small className="eyebrow">Weave</small>
              <div>{fabric.weaveType}</div>
            </div>
            <div>
              <small className="eyebrow">Weight / GSM</small>
              <div>{fabric.gsm}</div>
            </div>
            <div>
              <small className="eyebrow">Denier</small>
              <div>{fabric.denier}</div>
            </div>
            <div>
              <small className="eyebrow">Width</small>
              <div>{fabric.width}</div>
            </div>
            <div>
              <small className="eyebrow">Finish</small>
              <div>{fabric.finish}</div>
            </div>
          </div>

          {result ? (
            <div className="form-feedback">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 600 }}>
                <CheckCircle2 size={18} /> Swatch Request Recorded
              </div>
              <p style={{ marginTop: 6 }}>
                Reference ID: <strong>{result.data?.referenceId}</strong>. Our Surat textile team
                will reach out shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <h4 style={{ fontSize: 16, marginBottom: 10 }}>Request Swatch / Sample</h4>
              <div className="form-grid" style={{ marginTop: 8 }}>
                <div className="form-field">
                  <label>Your name *</label>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Full name"
                  />
                </div>
                <div className="form-field">
                  <label>Email *</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@company.com"
                  />
                </div>
                <div className="form-field">
                  <label>Phone</label>
                  <input
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 ..."
                  />
                </div>
                <div className="form-field">
                  <label>Company</label>
                  <input
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    placeholder="Brand / Mill"
                  />
                </div>
                <div className="form-field full">
                  <label>Notes *</label>
                  <textarea
                    rows={2}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                  />
                </div>
              </div>
              {error && <div className="form-feedback error">{error}</div>}
              <button
                type="submit"
                disabled={submitting}
                className="button button-dark"
                style={{ marginTop: 14, width: '100%' }}
              >
                {submitting ? 'Submitting...' : 'Send Swatch Request'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
