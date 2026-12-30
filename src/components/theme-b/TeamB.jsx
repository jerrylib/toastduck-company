import { useEffect, useRef, useState } from "react";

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
    name: "Ferris",
    role: "Founder & CEO",
    photo: "/images/avator1.png",
    socials: [
      { type: "facebook", href: "https://www.facebook.com/share/1HX98Ym3K1/" },
      { type: "x", href: "https://x.com/ferrislee911" },
      {
        type: "linkedin",
        href: "https://www.linkedin.com/company/%E5%A4%9A%E5%A3%AB%E9%81%94%E5%9C%8B%E9%9A%9B%E5%95%86%E5%8B%99%E6%9C%89%E9%99%90%E5%85%AC%E5%8F%B8/?viewAsMember=true",
      },
      { type: "youtube", href: "https://www.youtube.com/@ferris-gogogo" },
      { type: "whatsapp", href: "https://wa.me/8617605010609" },
    ],
  },
  {
    name: "Mike",
    role: "CTO",
    photo:
      "https://images.toastduck.com/headshotmaster_image_1798607103720.png",
    socials: [],
  },
  {
    name: "Cassie",
    role: "Marketing Manager",
    photo: "/images/avator2.jpg",
    socials: [
      {
        type: "facebook",
        href: "https://www.facebook.com/profile.php?id=61588692832933",
      },
      {
        type: "linkedin",
        href: "https://www.linkedin.com/in/cassie-huang-791537323/",
      },
      { type: "whatsapp", href: "https://wa.me/8613859190905" },
    ],
  },
  {
    name: "Jenny",
    role: "E-commerce Operations Manager",
    photo: "/images/avator3.png",
    socials: [
      {
        type: "facebook",
        href: "https://www.facebook.com/profile.php?id=100092165776596",
      },
      { type: "whatsapp", href: "https://wa.me/8613720881796" },
    ],
  },
];

const members = import.meta.env.DEV ? [...team] : team;

const autoplayGap = 100;
const pixelsPerSecond = 24;

function advance(el, direction) {
  el.classList.remove("auto-moving", "free-scroll");
  const stride = el.children[1].offsetLeft - el.children[0].offsetLeft;
  if (direction < 0 && el.scrollLeft < 1) {
    el.scrollTo({ left: stride * members.length, behavior: "instant" });
  }
  el.scrollBy({ left: direction * stride });
}

const TeamB = () => {
  const track = useRef(null);
  const drag = useRef(null);
  const [position, setPosition] = useState(0);
  const [visible, setVisible] = useState(1);
  const [paused, setPaused] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [touching, setTouching] = useState(false);
  const [inView, setInView] = useState(false);
  const looping = visible < 1;

  useEffect(() => {
    const el = track.current;
    const update = () => {
      const cycle = el.children[members.length]
        ? el.children[members.length].offsetLeft - el.children[0].offsetLeft
        : 0;
      const gap = parseFloat(getComputedStyle(el).columnGap);
      const width = cycle ? cycle - gap : el.scrollWidth;
      setVisible(el.clientWidth >= width - 1 ? 1 : el.clientWidth / width);
      setPosition(cycle ? (el.scrollLeft % cycle) / cycle : 0);
    };
    // Return to the matching original after crossing into the repeated cards.
    const wrap = () => {
      if (el.classList.contains("auto-moving")) return;
      const copy = el.children[members.length];
      if (!copy || drag.current !== null) return;
      const cycle = copy.offsetLeft - el.children[0].offsetLeft;
      if (el.scrollLeft >= cycle - 1) {
        el.scrollTo({
          left: Math.max(0, el.scrollLeft - cycle),
          behavior: "instant",
        });
      }
    };
    let wrapTimer;
    const onScroll = () => {
      update();
      clearTimeout(wrapTimer);
      wrapTimer = setTimeout(wrap, 150);
    };
    const viewport = new IntersectionObserver(([entry]) =>
      setInView(entry.isIntersecting),
    );
    viewport.observe(el);
    const observer = new ResizeObserver(update);
    observer.observe(el);
    el.addEventListener("scroll", onScroll);
    el.addEventListener("scrollend", wrap);
    update();
    return () => {
      observer.disconnect();
      viewport.disconnect();
      el.removeEventListener("scrollend", wrap);
      clearTimeout(wrapTimer);
      el.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!looping || paused || hovered || focused || touching || !inView) return;
    const el = track.current;
    let timer;
    let frame;
    const stop = () => {
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      el.classList.remove("auto-moving");
    };
    const move = () => {
      if (!el.children[members.length]) return;
      const cycle =
        el.children[members.length].offsetLeft - el.children[0].offsetLeft;
      const stride = cycle / members.length;
      const start = el.scrollLeft;
      const end = Math.round(Math.ceil((start + 1) / stride) * stride);
      const started = performance.now();
      el.classList.add("auto-moving", "free-scroll");
      const tick = (now) => {
        if (!el.classList.contains("auto-moving")) return;
        const left = Math.min(
          end,
          start + ((now - started) * pixelsPerSecond) / 1000,
        );
        el.scrollLeft = left >= cycle ? left - cycle : left;
        if (left < end) frame = requestAnimationFrame(tick);
        else timer = setTimeout(move, autoplayGap);
      };
      frame = requestAnimationFrame(tick);
    };
    const schedule = () => {
      stop();
      if (!document.hidden) timer = setTimeout(move, autoplayGap);
    };
    const manualScroll = () => {
      if (!el.classList.contains("auto-moving")) schedule();
    };
    schedule();
    el.addEventListener("scroll", manualScroll);
    document.addEventListener("visibilitychange", schedule);
    return () => {
      stop();
      el.removeEventListener("scroll", manualScroll);
      document.removeEventListener("visibilitychange", schedule);
    };
  }, [looping, paused, hovered, focused, touching, inView]);

  function startDrag(e) {
    if (e.pointerType !== "mouse" || e.button !== 0 || e.target.closest("a"))
      return;
    const el = e.currentTarget;
    e.preventDefault();
    el.setPointerCapture(e.pointerId);
    drag.current = e.clientX + el.scrollLeft;
    el.classList.add("dragging");
  }

  return (
    <section className="sec team" id="team">
      <div className="wrap">
        <div className="team-heading">
          <div className="sec-head">
            <span className="kicker">Our team</span>
            <h2>Meet the people at Toastduck</h2>
          </div>

          {looping && (
            <div className="team-controls">
              <button
                type="button"
                aria-label={paused ? "Play slideshow" : "Pause slideshow"}
                onClick={() => setPaused((value) => !value)}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path
                    d={
                      paused ? "M5 2L18 10 5 18Z" : "M4 3h4v14H4zM12 3h4v14h-4z"
                    }
                  />
                </svg>
              </button>
              {[-1, 1].map((dir) => (
                <button
                  key={dir}
                  type="button"
                  aria-label={
                    dir < 0 ? "Previous team member" : "Next team member"
                  }
                  onClick={() => advance(track.current, dir)}
                >
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    aria-hidden="true"
                  >
                    <path
                      transform={dir < 0 ? "rotate(180 12 12)" : undefined}
                      d="M3 12h17m-7-7 7 7-7 7"
                    />
                  </svg>
                </button>
              ))}
            </div>
          )}
        </div>
        <div
          className={
            members.length === 3 ? "team-track team-small" : "team-track"
          }
          ref={track}
          tabIndex={0}
          role="group"
          aria-label="Team members"
          onPointerEnter={(e) => {
            if (e.pointerType === "mouse") setHovered(true);
          }}
          onPointerLeave={() => setHovered(false)}
          onFocus={(e) => setFocused(e.target.matches(":focus-visible"))}
          onBlur={() => setFocused(false)}
          onTouchStart={() => setTouching(true)}
          onTouchEnd={() => setTouching(false)}
          onTouchCancel={() => setTouching(false)}
          onPointerDown={startDrag}
          onPointerMove={(e) => {
            if (drag.current !== null)
              e.currentTarget.scrollLeft = drag.current - e.clientX;
          }}
          onLostPointerCapture={(e) => {
            drag.current = null;
            e.currentTarget.classList.remove("dragging", "free-scroll");
          }}
        >
          {(looping ? members.concat(members) : members).map(
            (member, index) => (
              <article
                className="member"
                key={index}
                aria-hidden={index >= members.length || undefined}
              >
                <div className="member-photo">
                  {member.photo ? (
                    <img
                      draggable="false"
                      src={member.photo}
                      alt=""
                      loading="lazy"
                      width={member.width}
                      height={member.height}
                    />
                  ) : (
                    <svg viewBox="0 0 300 400" aria-hidden="true">
                      <circle cx="150" cy="145" r="62" />
                      <path d="M18 400Q23 236 150 236T282 400Z" />
                    </svg>
                  )}
                </div>
                <div className="member-meta">
                  <h3>{member.name}</h3>
                  <span>{member.role}</span>
                  <div className="member-social">
                    {member.socials.map((social) => (
                      <a
                        key={social.type + social.href}
                        href={social.href}
                        tabIndex={index >= members.length ? -1 : undefined}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={member.name + " on " + social.type}
                      >
                        {ICONS[social.type]}
                      </a>
                    ))}
                  </div>
                </div>
              </article>
            ),
          )}
        </div>
        {looping && (
          <div className="team-progress" aria-hidden="true">
            <div
              style={{
                width: 100 / members.length + "%",
                marginLeft:
                  Math.min(position, 1 - 1 / members.length) * 100 + "%",
              }}
            />
          </div>
        )}
      </div>
    </section>
  );
};

export default TeamB;
