const features = [
  {
    title: 'Global Business Expertise',
    text: 'Streamlined customs and logistics, built on years of cross-border trade from Hong Kong.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c2.6 2.6 2.6 15.4 0 18M12 3c-2.6 2.6-2.6 15.4 0 18" />
      </svg>
    ),
  },
  {
    title: 'Competitive Pricing',
    text: 'Factory-direct pricing on every line, quoted within 24 hours of your enquiry.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
        <path d="M20.6 13.6 13.6 20.6a2 2 0 0 1-2.8 0l-7.4-7.4V4h9.2l6 6a2 2 0 0 1 .4 3.6z" />
        <circle cx="8" cy="8" r="1.4" />
      </svg>
    ),
  },
  {
    title: 'Quality Assurance',
    text: 'Every unit checked against original manufacturer specifications before dispatch.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
        <path d="M12 3l7.5 3v5.4c0 4.4-3 8.1-7.5 9.6-4.5-1.5-7.5-5.2-7.5-9.6V6L12 3z" />
        <path d="M8.8 12.2l2.2 2.2 4.2-4.4" />
      </svg>
    ),
  },
  {
    title: 'Professional Support',
    text: 'One dedicated contact from quotation to after-sales, in your working hours.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
        <path d="M4 13a8 8 0 0 1 16 0" />
        <rect x="3" y="13" width="4" height="6" rx="1.6" />
        <rect x="17" y="13" width="4" height="6" rx="1.6" />
        <path d="M12 21h3" />
      </svg>
    ),
  },
];

const WhyB = () => (
  <section className="sec why" id="about">
    <div className="wrap why-in">
      <div className="why-copy">
        <span className="kicker">03 — Why Toastduck</span>
        <h2>A trading partner, not a marketplace listing</h2>
        <p>
          Founded in Hong Kong, we work across electronic components, hardware, apparel, bags and
          sports equipment. Industrial electrical parts are where we are strongest — and where our
          clients keep coming back.
        </p>
        <a className="btn btn-line" href="mailto:ferrislee2024@163.com" style={{ marginTop: 26 }}>
          About the company
        </a>
      </div>

      <div className="features">
        {features.map((item) => (
          <article className="feat" key={item.title}>
            <span className="feat-ico">{item.icon}</span>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default WhyB;