import Arrow from './Arrow';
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
    <section className="sec contact" id="contacts">
      <div className="wrap split">
        <div>
          <span className="kicker">Contact us</span>
          <h2>Let’s work together.</h2>
          <p>Tell us about your project or send a list of parts. For a quotation, include model numbers, quantities and the destination.</p>
          <address>
            <strong>Hong Kong office</strong>
            RM B, Unit 9, 7/F, Wah Shing Centre, 11–13 Shing Yip Street, Kwun Tong, Hong Kong
            {/* <a href={`https://www.google.com/maps/search/?api=1&query=${MAP_QUERY}`} target="_blank" rel="noopener noreferrer">Open in Google Maps <Arrow direction="external" /></a> */}
          </address>
          <a href="mailto:ferrislee2024@163.com">ferrislee2024@163.com</a>
          <a href="https://wa.me/8617605010609" target="_blank" rel="noopener noreferrer">WhatsApp · (+86) 176 0501 0609</a>
        </div>
        <iframe
          className="office-map"
          src={`https://maps.google.com/maps?q=${MAP_QUERY}&z=17&output=embed`}
          title="Toastduck Hong Kong office at Wah Shing Centre, Kwun Tong"
          loading="lazy"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
        <form className="enquiry" id="contact-form" onSubmit={onSubmit}>
          <div className="enquiry-head">
            <b>Send an enquiry</b>
            <span>We reply within one working day, Monday to Friday.</span>
          </div>
          <div className="enquiry-grid">
            <label>
              <span>Your name</span>
              <input
                name="name" autoComplete="name"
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
                name="email" autoComplete="email"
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
              placeholder="How can we help?"
            />
          </label>
          <div className="enquiry-foot">
            <button className="btn btn-primary" type="submit" disabled={sending}>
              {sending ? 'Sending…' : 'Send enquiry'}
            </button>
            {status === 'success' && (
              <span role="status" className="enquiry-note ok">Thank you — your message is on its way.</span>
            )}
            {status === 'error' && (
              <span role="alert" className="enquiry-note err">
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
