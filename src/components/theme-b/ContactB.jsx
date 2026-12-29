import { track } from "../../analytics";
import { useState } from 'react';

const ENDPOINT = 'https://formspree.io/f/xqeyzqze';
const MAP_QUERY = '22.31065,114.22656';

const ContactB = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState(null);
  const [sending, setSending] = useState(false);

  const onChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    setSending(true);
    setStatus(null);
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error('failed');
      track("generate_lead", "homepage");
      setStatus('success');
      setForm({ name: '', email: '', message: '' });
    } catch {
      setStatus('error');
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="cta pb-12" id="contacts">
      <div className="wrap">
        <div className="cta-in">
          <div>
            <h2>Get high-quality ABB &amp; Schneider Electric components for your projects.</h2>
            <p>
              Send your bill of materials and target price. You will get a quotation, lead time and
              shipping options within one working day.
            </p>
          </div>
          <a className="btn btn-primary" href="#contact-form">
            Contact Us
          </a>
        </div>

        <div className="contact-row">
          <div className="contact-item">
            <b>Hong Kong office</b>
            <span>
              RM B, Unit 9, 7/F, Wah Shing Centre, 11–13 Shing Yip Street, Kwun Tong, Hong Kong
            </span>
          </div>
          <div className="contact-item">
            <b>WhatsApp</b>
            <span>
              <a href="https://wa.me/8617605010609" target="_blank" rel="noopener noreferrer">
                (+86) 176 0501 0609
              </a>
            </span>
          </div>
          <div className="contact-item">
            <b>E-mail</b>
            <span>
              <a href="mailto:ferrislee2024@163.com">ferrislee2024@163.com</a>
            </span>
          </div>
        </div>

        <div className="map-card">
          <div className="map-copy">
            <b>Find us</b>
            <h3>7/F, Wah Shing Centre, Kwun Tong</h3>
            <p>
              RM B, Unit 9, 7/F, Wah Shing Centre (華成工商中心), 11–13 Shing Yip Street, Kwun Tong,
              Hong Kong. Two minutes from Kwun Tong MTR, visits by appointment.
            </p>
            <a
              className="btn btn-line"
              href={`https://www.google.com/maps/search/?api=1&query=${MAP_QUERY}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open in Google Maps
            </a>
          </div>
          <div className="map-frame">
            <div className="map-fallback">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11z" />
                <circle cx="12" cy="10" r="2.6" />
              </svg>
              <b>Wah Shing Centre, Kwun Tong</b>
              <span>
                11–13 Shing Yip Street · 22.31065, 114.22656
                <br />
                Map loads from Google Maps
              </span>
            </div>
            <iframe
              src={`https://maps.google.com/maps?q=${MAP_QUERY}&z=17&output=embed`}
              title="Toastduck office location on Google Maps"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              loading="lazy"
            />
          </div>
        </div>

        <form className="enquiry" id="contact-form" onSubmit={onSubmit}>
          <div className="enquiry-head">
            <b>Request a quotation</b>
            <span>We reply within one working day, Monday to Friday.</span>
          </div>
          <div className="enquiry-grid">
            <label>
              <span>Your name</span>
              <input
                name="name"
                value={form.name}
                onChange={onChange}
                required
                placeholder="Jane Doe"
              />
            </label>
            <label>
              <span>E-mail</span>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={onChange}
                required
                placeholder="you@company.com"
              />
            </label>
          </div>
          <label className="enquiry-msg">
            <span>What do you need?</span>
            <textarea
              name="message"
              value={form.message}
              onChange={onChange}
              required
              rows="4"
              placeholder="Model, quantity, target price, destination port…"
            />
          </label>
          <div className="enquiry-foot">
            <button className="btn btn-primary" type="submit" disabled={sending}>
              {sending ? 'Sending…' : 'Send enquiry'}
            </button>
            {status === 'success' && (
              <span className="enquiry-note ok">Thank you — your message is on its way.</span>
            )}
            {status === 'error' && (
              <span className="enquiry-note err">
                Sending failed. Please try WhatsApp or e-mail instead.
              </span>
            )}
          </div>
        </form>
      </div>
    </section>
  );
};

export default ContactB;