import Arrow from './Arrow';
const AboutB = () => (
  <section id="about" className="sec about">
    <div className="wrap split">
      <img src="/images/slide-2.jpg" loading="lazy" width="900" height="600" alt="" />
      <div>
        <span className="kicker">About Toastduck</span>
        <h2>Based in Hong Kong.<br />Working across borders.</h2>
        <p>Toastduck International Business Co., Limited is a trading company in Kwun Tong, Hong Kong. We help overseas buyers source electrical components for industrial projects and equipment maintenance.</p>
        <p>Send us a single part number or a full project list. Our team checks the details with you and coordinates the order through to shipment.</p>
        <a className="text-link" href="#team">Meet our team <Arrow direction="down" /></a>
      </div>
    </div>
  </section>
);

export default AboutB;
