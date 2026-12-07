const ICONS = {
  facebook: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M13.5 21v-8h2.7l.4-3.1h-3.1V7.9c0-.9.25-1.5 1.55-1.5H16.7V3.6c-.29-.04-1.3-.13-2.47-.13-2.45 0-4.13 1.5-4.13 4.24V9.9H7.4V13h2.7v8h3.4z" />
    </svg>
  ),
  x: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.6 3h3.2l-7 8 7.6 10h-5.9l-4.6-6.1L5.6 21H2.4l7.4-8.5L2.5 3h6l4.3 5.7L17.6 3zm-1.1 16h1.8L7.6 4.9H5.7L16.5 19z" />
    </svg>
  ),
  linkedin: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6.94 8.5H3.6V21h3.34V8.5zM5.27 3a1.94 1.94 0 1 0 0 3.88 1.94 1.94 0 0 0 0-3.88zM21 14.2c0-3.5-1.87-5.13-4.36-5.13-2 0-2.9 1.1-3.4 1.87V8.5H9.9V21h3.34v-6.5c0-1.5.6-2.4 1.83-2.4 1.2 0 1.66.9 1.66 2.4V21H21v-6.8z" />
    </svg>
  ),
  youtube: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M21.6 7.6a2.6 2.6 0 0 0-1.83-1.84C18.16 5.3 12 5.3 12 5.3s-6.16 0-7.77.46A2.6 2.6 0 0 0 2.4 7.6C2 9.2 2 12 2 12s0 2.8.4 4.4a2.6 2.6 0 0 0 1.83 1.84C5.84 18.7 12 18.7 12 18.7s6.16 0 7.77-.46a2.6 2.6 0 0 0 1.83-1.84C22 14.8 22 12 22 12s0-2.8-.4-4.4zM10 15.2V8.8L15.5 12 10 15.2z" />
    </svg>
  ),
  whatsapp: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.05 2.2A9.7 9.7 0 0 0 3.7 16.9L2.3 21.7l4.94-1.3a9.7 9.7 0 0 0 4.8 1.26h.01a9.73 9.73 0 0 0 0-19.46zM12.05 20a8.1 8.1 0 0 1-4.12-1.13l-.3-.18-3.06.8.82-3-.19-.3a8.09 8.09 0 1 1 7.16 3.8zm4.46-6.05c-.24-.12-1.45-.71-1.67-.79-.23-.08-.39-.12-.55.12-.16.25-.63.8-.77.96-.14.16-.28.18-.52.06a6.6 6.6 0 0 1-1.96-1.21 7.4 7.4 0 0 1-1.36-1.69c-.14-.25-.02-.38.11-.5.12-.11.25-.28.37-.42.12-.14.16-.25.24-.41.08-.16.04-.31-.02-.43-.06-.12-.55-1.33-.75-1.82-.2-.47-.4-.41-.55-.42h-.47c-.16 0-.43.06-.65.3-.22.25-.85.83-.85 2.02s.87 2.35 1 2.51c.12.16 1.72 2.63 4.17 3.69.58.25 1.04.4 1.4.51.58.19 1.11.16 1.53.1.47-.07 1.45-.59 1.65-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.46-.28z" />
    </svg>
  ),
};

const team = [
  {
    name: 'Ferris',
    role: 'Founder & CEO',
    photo: 'https://images.toastduck.com/avator1.png',
    socials: [
      { type: 'facebook', href: 'https://www.facebook.com/share/1HX98Ym3K1/' },
      { type: 'x', href: 'https://x.com/ferrislee911' },
      {
        type: 'linkedin',
        href: 'https://www.linkedin.com/company/%E5%A4%9A%E5%A3%AB%E9%81%94%E5%9C%8B%E9%9A%9B%E5%95%86%E5%8B%99%E6%9C%89%E9%99%90%E5%85%AC%E5%8F%B8/?viewAsMember=true',
      },
      { type: 'youtube', href: 'https://www.youtube.com/@ferris-gogogo' },
      { type: 'whatsapp', href: 'https://wa.me/8617605010609' },
    ],
  },
  {
    name: 'Jenny',
    role: 'E-commerce Operations Manager',
    photo: 'https://images.toastduck.com/avator3.png',
    socials: [
      { type: 'facebook', href: 'https://www.facebook.com/profile.php?id=100092165776596' },
      { type: 'whatsapp', href: 'https://wa.me/8613720881796' },
    ],
  },
  {
    name: 'Cassie',
    role: 'Marketing Manager',
    photo: 'https://images.toastduck.com/avator2.jpg',
    socials: [
      { type: 'facebook', href: 'https://www.facebook.com/profile.php?id=61588692832933' },
      { type: 'linkedin', href: 'https://www.linkedin.com/in/cassie-huang-791537323/' },
      { type: 'whatsapp', href: 'https://wa.me/8613859190905' },
    ],
  },
];

const TeamB = () => (
  <section className="sec team" id="team">
    <div className="wrap">
      <div className="sec-head">
        <span className="kicker">04 — Team</span>
        <h2>People you will actually talk to</h2>
        <p>No call centre. Three people, one shared inbox, and a WhatsApp line that answers.</p>
      </div>

      <div className="team-grid">
        {team.map((member) => (
          <article className="member" key={member.name}>
            <div className="member-photo">
              <img src={member.photo} alt={member.name} width="600" height="800" />
            </div>
            <div className="member-meta">
              <h3>{member.name}</h3>
              <span>{member.role}</span>
              <div className="member-social">
                {member.socials.map((social) => (
                  <a
                    key={social.type + social.href}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.type}
                  >
                    {ICONS[social.type]}
                  </a>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default TeamB;