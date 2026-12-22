import { useState } from 'react';
import { Phone, Mail, MapPin, Send, CheckCircle2, Copy, Check } from 'lucide-react';
import PageHero from '../components/PageHero.jsx';
import ScrollReveal from '../components/ScrollReveal.jsx';

const LOCATIONS = {
  office: {
    label: '01 · OFFICE',
    title: 'Ashima House, Katargam',
    address:
      'Ashima House, Plot No. 20, Kailashdham Co.Op. Hou. Society Ltd, Opp. Mahavir Nagar Society, Near Venus Building, Minaxi Wadi, Katargam, Surat - 395004, Gujarat',
    coords: '21.2266° N, 72.8312° E',
  },
  factory: {
    label: '02 · FACTORY',
    title: 'Jay Ambey Industrial Estate, Sayan',
    address: 'P-1 to 4, Jay Ambey Industrial Estate, Near Delad Gam, Sayan, Surat, Gujarat',
    coords: '21.3095° N, 72.9310° E',
  },
};

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    fabricCategory: '',
    requestType: 'general',
    subject: 'Fabric enquiry',
    message: '',
  });
  const [feedback, setFeedback] = useState(null);
  const [copied, setCopied] = useState('');
  const [activeLoc, setActiveLoc] = useState('office');

  function copyValue(key, text) {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopied(key);
    setTimeout(() => setCopied(''), 1800);
  }

  function handleSubmit(e) {
    e.preventDefault();
    const referenceId = `ASH-${Date.now().toString(36).toUpperCase()}`;
    const body = [
      `Reference ID: ${referenceId}`,
      `Enquiry Type: ${form.requestType}`,
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      form.phone ? `Phone: ${form.phone}` : null,
      form.fabricCategory ? `Category: ${form.fabricCategory}` : null,
      '',
      form.message,
    ]
      .filter(Boolean)
      .join('\n');

    window.location.href = `mailto:inquiry.ashima@gmail.com?subject=${encodeURIComponent(
      form.subject || 'Fabric enquiry'
    )}&body=${encodeURIComponent(body)}`;

    setFeedback({
      message: 'Your email application should open with the enquiry prepared.',
      referenceId,
    });
    setForm({
      name: '',
      email: '',
      phone: '',
      company: '',
      fabricCategory: '',
      requestType: 'general',
      subject: 'Fabric enquiry',
      message: '',
    });
  }

  const currentLoc = LOCATIONS[activeLoc];

  return (
    <>
      <PageHero
        eyebrow="Contact Ashima Fabrics"
        indexLabel="06 / 06"
        title="Let’s create something together."
        description="Tell us about your fabric requirement, application or enquiry. We look forward to hearing from you."
        image="/images/fabrics/contact-swatches.png"
        imageAlt="Illustrative display of fabric sample books and folded textiles"
        caption="We’re here to start a conversation"
      />

      <section className="container section-pad contact-layout">
        <ScrollReveal className="contact-details">
          <div>
            <span className="eyebrow">Direct channels</span>
            <h2 style={{ marginTop: 10, marginBottom: 18 }}>
              We’re here to start a conversation.
            </h2>
          </div>

          <div className="contact-block">
            <small>
              <Phone size={12} style={{ verticalAlign: 'middle', marginRight: 6 }} />
              Call us
            </small>
            <p>
              <a href="tel:+919712340452">+91 97123 40452</a>
              <button
                type="button"
                className="copy-btn"
                onClick={() => copyValue('phone', '+91 97123 40452')}
              >
                {copied === 'phone' ? <Check size={12} /> : <Copy size={12} />}
                {copied === 'phone' ? 'Copied' : 'Copy'}
              </button>
            </p>
            <p style={{ marginTop: 6 }}>
              <a href="tel:+916352557924">+91 63525 57924</a>
              <button
                type="button"
                className="copy-btn"
                onClick={() => copyValue('phone2', '+91 63525 57924')}
              >
                {copied === 'phone2' ? <Check size={12} /> : <Copy size={12} />}
                {copied === 'phone2' ? 'Copied' : 'Copy'}
              </button>
            </p>
          </div>

          <div className="contact-block">
            <small>
              <Mail size={12} style={{ verticalAlign: 'middle', marginRight: 6 }} />
              Write to us
            </small>
            <p>
              <a href="mailto:inquiry.ashima@gmail.com">inquiry.ashima@gmail.com</a>
              <button
                type="button"
                className="copy-btn"
                onClick={() => copyValue('email', 'inquiry.ashima@gmail.com')}
              >
                {copied === 'email' ? <Check size={12} /> : <Copy size={12} />}
                {copied === 'email' ? 'Copied' : 'Copy'}
              </button>
            </p>
          </div>

          <div className="contact-block">
            <small>
              <MapPin size={12} style={{ verticalAlign: 'middle', marginRight: 6 }} />
              Office
            </small>
            <p>
              Ashima House, Plot No. 20, Kailashdham Co.Op. Hou. Society Ltd, Opp. Mahavir Nagar
              Society, Near Venus Building, Minaxi Wadi, Katargam, Surat - 395004, Gujarat, India
            </p>
          </div>

          <div className="contact-block" style={{ borderBottom: 0 }}>
            <small>
              <MapPin size={12} style={{ verticalAlign: 'middle', marginRight: 6 }} />
              Factory
            </small>
            <p>
              P-1 to 4, Jay Ambey Industrial Estate, Near Delad Gam, Sayan, Surat, Gujarat, India
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={80}>
          <form className="enquiry-form" onSubmit={handleSubmit}>
          <span className="eyebrow">Send an enquiry</span>
          <h3 style={{ marginTop: 8 }}>How can we help?</h3>
          <p style={{ fontSize: 13.5, color: 'var(--muted)', marginTop: 4 }}>
            Prepare your enquiry below to send directly to our Surat team via email.
          </p>

          <div className="intent-tabs" role="group" aria-label="Enquiry type">
            {[
              { id: 'general', label: 'General Enquiry' },
              { id: 'swatch', label: 'Swatch Request' },
              { id: 'bulk', label: 'Bulk Order' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={`intent-tab${form.requestType === tab.id ? ' active' : ''}`}
                onClick={() => setForm({ ...form, requestType: tab.id })}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="form-grid">
            <div className="form-field">
              <label htmlFor="name">Your name *</label>
              <input
                id="name"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Name"
              />
            </div>

            <div className="form-field">
              <label htmlFor="email">Email address *</label>
              <input
                id="email"
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@company.com"
              />
            </div>

            <div className="form-field">
              <label htmlFor="phone">Phone number</label>
              <input
                id="phone"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+91 98..."
              />
            </div>

            <div className="form-field">
              <label htmlFor="category">Fabric category</label>
              <select
                id="category"
                value={form.fabricCategory}
                onChange={(e) => setForm({ ...form, fabricCategory: e.target.value })}
              >
                <option value="">Select category (optional)</option>
                <option value="Home furnishing">Home furnishing</option>
                <option value="Fancy dress material">Fancy dress material</option>
                <option value="Shirting">Shirting</option>
                <option value="Fabrics">Fabrics (Greige / Custom)</option>
              </select>
            </div>

            <div className="form-field full">
              <label htmlFor="subject">Subject</label>
              <input
                id="subject"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                placeholder="Fabric enquiry"
              />
            </div>

            <div className="form-field full">
              <label htmlFor="message">Your message *</label>
              <textarea
                id="message"
                rows={4}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell us a little about your requirement (composition, GSM, quantity)..."
              />
            </div>
          </div>

          {feedback && (
            <div className="form-feedback">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 600 }}>
                <CheckCircle2 size={18} /> {feedback.message}
              </div>
              <p style={{ marginTop: 4 }}>
                Reference ID: <strong>{feedback.referenceId}</strong>
              </p>
            </div>
          )}

          <button type="submit" className="button button-dark" style={{ marginTop: 20, width: '100%' }}>
            Prepare Enquiry <Send size={15} />
          </button>
          </form>
        </ScrollReveal>
      </section>

      <section className="contact-map-band">
        <div className="container map-band-inner">
          <div>
            <span className="eyebrow">Find us in Surat</span>
            <h2 style={{ marginTop: 10, marginBottom: 14 }}>
              Connected to the textile heart of India.
            </h2>
            <p className="lead-copy" style={{ marginBottom: 20 }}>
              Our commercial office in Katargam and weaving facility in Sayan Industrial Estate
              are positioned within Surat’s primary textile corridor.
            </p>
            <div className="filter-pills">
              <button
                type="button"
                className={`filter-pill${activeLoc === 'office' ? ' active' : ''}`}
                onClick={() => setActiveLoc('office')}
              >
                Office · Katargam
              </button>
              <button
                type="button"
                className={`filter-pill${activeLoc === 'factory' ? ' active' : ''}`}
                onClick={() => setActiveLoc('factory')}
              >
                Factory · Sayan
              </button>
            </div>
          </div>

          <div className="map-art">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="eyebrow">SURAT · GUJARAT</span>
              <span className="tabular" style={{ fontSize: 12, color: 'var(--muted)' }}>
                {currentLoc.coords}
              </span>
            </div>
            <div style={{ marginBlock: 24, borderTop: '1px dashed var(--bronze)', paddingTop: 18 }}>
              <span className="eyebrow" style={{ fontSize: 10 }}>
                {currentLoc.label}
              </span>
              <h3 style={{ marginTop: 6, marginBottom: 8 }}>{currentLoc.title}</h3>
              <p style={{ fontSize: 14, color: 'var(--muted)' }}>{currentLoc.address}</p>
            </div>
            <span style={{ fontSize: 11, letterSpacing: '0.14em', color: 'var(--bronze)' }}>
              OFFICE &amp; FACTORY LOCATIONS LISTED SEPARATELY
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
