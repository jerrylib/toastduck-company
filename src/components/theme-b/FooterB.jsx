import Arrow from './Arrow';
import { Link } from 'react-router-dom';
import { socialLinks } from '../../config/social';

const ICONS = {
  'fa-facebook': (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M13.5 21v-8h2.7l.4-3.1h-3.1V7.9c0-.9.25-1.5 1.55-1.5H16.7V3.6c-.29-.04-1.3-.13-2.47-.13-2.45 0-4.13 1.5-4.13 4.24V9.9H7.4V13h2.7v8h3.4z" />
    </svg>
  ),
  'fa-twitter': (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.6 3h3.2l-7 8 7.6 10h-5.9l-4.6-6.1L5.6 21H2.4l7.4-8.5L2.5 3h6l4.3 5.7L17.6 3zm-1.1 16h1.8L7.6 4.9H5.7L16.5 19z" />
    </svg>
  ),
  'fa-linkedin': (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6.94 8.5H3.6V21h3.34V8.5zM5.27 3a1.94 1.94 0 1 0 0 3.88 1.94 1.94 0 0 0 0-3.88zM21 14.2c0-3.5-1.87-5.13-4.36-5.13-2 0-2.9 1.1-3.4 1.87V8.5H9.9V21h3.34v-6.5c0-1.5.6-2.4 1.83-2.4 1.2 0 1.66.9 1.66 2.4V21H21v-6.8z" />
    </svg>
  ),
  'fa-youtube': (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M21.6 7.6a2.6 2.6 0 0 0-1.83-1.84C18.16 5.3 12 5.3 12 5.3s-6.16 0-7.77.46A2.6 2.6 0 0 0 2.4 7.6C2 9.2 2 12 2 12s0 2.8.4 4.4a2.6 2.6 0 0 0 1.83 1.84C5.84 18.7 12 18.7 12 18.7s6.16 0 7.77-.46a2.6 2.6 0 0 0 1.83-1.84C22 14.8 22 12 22 12s0-2.8-.4-4.4zM10 15.2V8.8L15.5 12 10 15.2z" />
    </svg>
  ),
  'fa-whatsapp': (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.05 2.2A9.7 9.7 0 0 0 3.7 16.9L2.3 21.7l4.94-1.3a9.7 9.7 0 0 0 4.8 1.26h.01a9.73 9.73 0 0 0 0-19.46zM12.05 20a8.1 8.1 0 0 1-4.12-1.13l-.3-.18-3.06.8.82-3-.19-.3a8.09 8.09 0 1 1 7.16 3.8zm4.46-6.05c-.24-.12-1.45-.71-1.67-.79-.23-.08-.39-.12-.55.12-.16.25-.63.8-.77.96-.14.16-.28.18-.52.06a6.6 6.6 0 0 1-1.96-1.21 7.4 7.4 0 0 1-1.36-1.69c-.14-.25-.02-.38.11-.5.12-.11.25-.28.37-.42.12-.14.16-.25.24-.41.08-.16.04-.31-.02-.43-.06-.12-.55-1.33-.75-1.82-.2-.47-.4-.41-.55-.42h-.47c-.16 0-.43.06-.65.3-.22.25-.85.83-.85 2.02s.87 2.35 1 2.51c.12.16 1.72 2.63 4.17 3.69.58.25 1.04.4 1.4.51.58.19 1.11.16 1.53.1.47-.07 1.45-.59 1.65-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.46-.28z" />
    </svg>
  ),
};

const FooterB = () => (
  <footer className="foot">
    <div className="wrap">
      <div className="foot-grid">
        <div className="fbrand">
          <Link className="fbrand-top" to="/">
            <span className="logo-mark">
              <img src="/images/brand-duck.png" alt="" width="44" height="44" />
            </span>
            <span className="fbrand-txt">
              Toastduck<em>International Business Co., Limited</em>
            </span>
          </Link>
          <p>
            A Hong Kong trading company specialising in industrial electrical components for overseas buyers.
          </p>
          <div className="foot-social">
            {socialLinks.map((social) => (
              <a
                key={social.icon}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
              >
                {ICONS[social.icon]}
              </a>
            ))}
          </div>
        </div>

        <div className="fcol">
          <h4>Company</h4>
          <Link to="/#home">Home</Link>
          <Link to="/#services">Services</Link>
          <Link to="/#about">About</Link>
          <Link to="/#team">Team</Link>
          <Link to="/news/">News</Link>
        </div>

        <div className="fcol">
          <h4>Products</h4>
          <Link to="/products/">Electrical products</Link>
          <Link to="/brands/abb/">ABB</Link>
          <Link to="/brands/schneider/">Schneider Electric</Link>
          <a href="https://www.toastduck.com">Online store <Arrow direction="external" /></a>
          <Link to="/pc-parts/">PC parts</Link>
        </div>

        <div className="fcol">
          <h4>Contact</h4>
          <span>Kwun Tong, Hong Kong</span>
          <a href="https://wa.me/8617605010609" target="_blank" rel="noopener noreferrer">
            WhatsApp (+86) 176 0501 0609
          </a>
          <a href="mailto:ferrislee2024@163.com">ferrislee2024@163.com</a>
          <span>Mon–Fri, 8am–10pm (UTC+8)</span>
        </div>
      </div>

      <div className="foot-bottom">
        <span>© {new Date().getFullYear()} Toastduck International Business Co., Limited</span>
        <Link to="/#home">Back to home <Arrow direction="up" /></Link>
      </div>
    </div>
  </footer>
);

export default FooterB;