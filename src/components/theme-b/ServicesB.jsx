import { Link } from 'react-router-dom';

const services = [
  {
    no: '01 / Service',
    title: 'ABB Products Export',
    text: "Circuit breakers, relays, contactors and automation components from ABB's industrial range — sourced, checked and exported.",
    img: 'https://images.toastduck.com/service-1-652x491.jpg',
    alt: 'ABB Products Export',
  },
  {
    no: '02 / Service',
    title: 'Schneider Electric',
    text: 'Power distribution, industrial automation and building management equipment, matched to your bill of materials.',
    img: 'https://images.toastduck.com/service-2-652x491.jpg',
    alt: 'Schneider Electric',
  },
  {
    no: '03 / Service',
    title: 'Global Shipping & Logistics',
    text: 'Freight, customs clearance and door-to-door delivery to more than fifty countries, with export documents prepared for you.',
    img: 'https://images.toastduck.com/service-3-652x491.jpg',
    alt: 'Global Shipping & Logistics',
  },
];

const ServicesB = () => (
  <section className="sec services" id="services">
    <div className="wrap">
      <div className="sec-head">
        <span className="kicker">01 — Services</span>
        <h2>Three things we do, done properly</h2>
        <p>
          Sourcing, verification and export logistics under one roof — so a single point of
          contact is enough to move an order from enquiry to container.
        </p>
      </div>

      <div className="cards">
        {services.map((item) => (
          <article className="card" key={item.title}>
            <div className="card-media">
              <img src={item.img} alt={item.alt} width="652" height="491" />
            </div>
            <div className="card-body">
              <span className="num">{item.no}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <Link className="link" to="/products/">
                Explore →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesB;