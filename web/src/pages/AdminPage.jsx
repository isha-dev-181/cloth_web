import { useEffect, useMemo, useState } from 'react';
import { RefreshCw, Search } from 'lucide-react';
import { api } from '../api/client.js';

export default function AdminPage() {
  const [inquiries, setInquiries] = useState([]);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function loadInquiries() {
    setLoading(true);
    setError('');
    try {
      const res = await api.getInquiries(filter);
      setInquiries(res.data || []);
    } catch (err) {
      setError(err.message || 'Unable to load inquiries from MongoDB.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadInquiries();
  }, [filter]);

  async function handleStatusChange(id, status) {
    try {
      await api.updateInquiryStatus(id, status);
      setInquiries((prev) =>
        prev.map((item) => (item._id === id ? { ...item, status } : item))
      );
    } catch (err) {
      alert(err.message);
    }
  }

  const filtered = useMemo(() => {
    if (!search.trim()) return inquiries;
    const q = search.toLowerCase();
    return inquiries.filter(
      (i) =>
        i.name?.toLowerCase().includes(q) ||
        i.email?.toLowerCase().includes(q) ||
        i.referenceId?.toLowerCase().includes(q) ||
        i.fabricItem?.toLowerCase().includes(q)
    );
  }, [inquiries, search]);

  const counts = useMemo(
    () => ({
      total: inquiries.length,
      newCount: inquiries.filter((i) => i.status === 'new').length,
      responded: inquiries.filter((i) => i.status === 'responded').length,
    }),
    [inquiries]
  );

  return (
    <section className="container section-pad">
      <div className="section-header-row">
        <div>
          <span className="eyebrow">MongoDB Inquiry Desk</span>
          <h2>Customer &amp; Swatch Enquiries</h2>
        </div>
        <button type="button" className="button button-outline" onClick={loadInquiries}>
          <RefreshCw size={14} /> Refresh
        </button>
      </div>

      <div className="kpi-grid">
        <div className="kpi-card">
          <span className="eyebrow">Visible Enquiries</span>
          <strong className="tabular">{counts.total}</strong>
        </div>
        <div className="kpi-card">
          <span className="eyebrow">New</span>
          <strong className="tabular">{counts.newCount}</strong>
        </div>
        <div className="kpi-card">
          <span className="eyebrow">Responded</span>
          <strong className="tabular">{counts.responded}</strong>
        </div>
      </div>

      <div className="catalog-toolbar" style={{ marginTop: 0, marginBottom: 20 }}>
        <div className="filter-pills">
          {['all', 'new', 'reviewed', 'responded'].map((status) => (
            <button
              key={status}
              type="button"
              className={`filter-pill${filter === status ? ' active' : ''}`}
              onClick={() => setFilter(status)}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </button>
          ))}
        </div>

        <div className="search-box">
          <Search size={15} color="#786b61" />
          <input
            type="text"
            placeholder="Search name, email, ref ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {error && <div className="form-feedback error">{error}</div>}

      {loading ? (
        <p className="lead-copy">Loading enquiries from local MongoDB...</p>
      ) : filtered.length === 0 ? (
        <div className="form-feedback">No enquiries found for this filter yet.</div>
      ) : (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Ref ID</th>
                <th>Contact</th>
                <th>Type / Category</th>
                <th>Message</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((inq) => (
                <tr key={inq._id}>
                  <td>
                    <strong className="tabular">{inq.referenceId}</strong>
                    <div style={{ fontSize: 11, color: 'var(--muted)' }}>
                      {new Date(inq.createdAt).toLocaleDateString()}
                    </div>
                  </td>
                  <td>
                    <strong>{inq.name}</strong>
                    <div>{inq.email}</div>
                    {inq.phone && <div style={{ color: 'var(--muted)' }}>{inq.phone}</div>}
                    {inq.company && <div style={{ color: 'var(--bronze)' }}>{inq.company}</div>}
                  </td>
                  <td>
                    <span className={`status-badge status-${inq.status}`}>{inq.requestType}</span>
                    <div style={{ marginTop: 6 }}>
                      {inq.fabricItem || inq.fabricCategory || inq.subject}
                    </div>
                  </td>
                  <td style={{ maxWidth: 320 }}>{inq.message}</td>
                  <td>
                    <select
                      value={inq.status}
                      onChange={(e) => handleStatusChange(inq._id, e.target.value)}
                      style={{
                        padding: '6px 10px',
                        border: '1px solid var(--line)',
                        background: 'var(--paper)',
                      }}
                    >
                      <option value="new">New</option>
                      <option value="reviewed">Reviewed</option>
                      <option value="responded">Responded</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
