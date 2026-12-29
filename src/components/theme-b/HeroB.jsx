import { Link } from 'react-router-dom';

import Arrow from './Arrow';



const HeroB = () => (

  <section className="hero" id="home">

    <div className="wrap hero-in">

      <div className="hero-copy">

        <span className="eyebrow">Hong Kong · Global trade</span>

        <h1>Your Global Partner for <em>Electrical Supply.</em></h1>

        <p>We ship industrial components from ABB and Schneider Electric worldwide.</p>

        <div className="hero-actions">

          <Link className="btn btn-primary" to="/#contact-form">Request a Quote <Arrow direction="down" /></Link>

          <Link className="btn btn-outline" to="/products/">Explore Products <Arrow /></Link>

        </div>

      </div>

      <figure className="hero-photo">

        <img src="https://images.toastduck.com/slide-1.jpg" alt="ABB SACE Tmax molded case circuit breaker" width="360" height="480" />

        <figcaption>Effective Communication</figcaption>

      </figure>

    </div>

  </section>

);



export default HeroB;

