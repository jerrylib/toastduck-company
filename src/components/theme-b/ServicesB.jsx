const services = [
  ['Product sourcing', 'Share your part numbers, quantities and specifications. We check availability and prepare a quotation.'],
  ['Order management', 'We confirm the order details and lead times with you, then check the items against your list before dispatch.'],
  ['Global logistics', 'We review shipping options for your destination and coordinate packing, export documents and delivery.'],
];

const ServicesB = () => (
  <section className="sec services" id="services">
    <div className="wrap">
      <span className="kicker">Our services</span>
      <h2>From sourcing to shipment</h2>
      <div className="three-up">
        {services.map(([title, text], index) => (
          <article key={title}>
            <img src={`/images/service-${index + 1}-652x491.jpg`} width="652" height="491" loading="lazy" alt="" />
            <h3><span>0{index + 1}</span>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesB;
