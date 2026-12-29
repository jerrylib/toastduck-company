import Arrow from './Arrow';
const features = [
  {
    title: 'Export experience',
    text: 'Our Hong Kong team coordinates customs paperwork and international shipping.',
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c2.6 2.6 2.6 15.4 0 18M12 3c-2.6 2.6-2.6 15.4 0 18" />
      </svg>
    ),
  },
  {
    title: 'Clear quotations',
    text: 'Compare prices, lead times and shipping options before placing your order.',
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
        <path d="M20.6 13.6 13.6 20.6a2 2 0 0 1-2.8 0l-7.4-7.4V4h9.2l6 6a2 2 0 0 1 .4 3.6z" />
        <circle cx="8" cy="8" r="1.4" />
      </svg>
    ),
  },
  {
    title: 'Order checks',
    text: 'We match model numbers and quantities to your purchase order.',
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
        <path d="M12 3l7.5 3v5.4c0 4.4-3 8.1-7.5 9.6-4.5-1.5-7.5-5.2-7.5-9.6V6L12 3z" />
        <path d="M8.8 12.2l2.2 2.2 4.2-4.4" />
      </svg>
    ),
  },
  {
    title: 'Direct support',
    text: 'Reach the team by email or WhatsApp before and after delivery.',
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
        <path d="M4 13a8 8 0 0 1 16 0" />
        <rect x="3" y="13" width="4" height="6" rx="1.6" />
        <rect x="17" y="13" width="4" height="6" rx="1.6" />
        <path d="M12 21h3" />
      </svg>
    ),
  },
];

const WhyB = () => (
  <section className="sec why" id="why">
    <div className="wrap why-in">
      <div className="why-copy">
        <span className="kicker">Why Toastduck</span>
        <h2>One team for your order</h2>
        <p>When a specification changes or a delivery date moves, you can speak directly to the people handling your order.</p>
        <a className="text-link" href="#contacts">Talk to us <Arrow direction="right" /></a>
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