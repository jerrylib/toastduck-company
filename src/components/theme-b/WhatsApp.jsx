import Arrow from './Arrow';
import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { track } from '../../analytics';

const contacts = [
  ['Doris', '8613459831691'],
  ['Cassie', '8613859190905'],
];

export default function WhatsApp() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    setHidden(false);
    const narrow = window.matchMedia('(max-width: 1320px)');
    const visible = new Set();
    const update = () => setHidden([...visible].some(node => node.id === 'contacts' || narrow.matches));
    narrow.addEventListener('change', update);
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      update();
    });
    document.querySelectorAll('.stats, #contacts').forEach(node => observer.observe(node));
    return () => {
      observer.disconnect();
      narrow.removeEventListener('change', update);
    };
  }, [pathname]);
  const panel = useRef(null);
  const trigger = useRef(null);

  useEffect(() => {
    if (!open) return;
    function dismiss(event) {
      if (!panel.current.contains(event.target)) setOpen(false);
    }
    document.addEventListener('pointerdown', dismiss);
    return () => document.removeEventListener('pointerdown', dismiss);
  }, [open]);

  return (
    <div className="chat" data-obstructing={hidden && !open} ref={panel}
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}
      onKeyDown={event => {
        if (event.key === 'Escape') {
          setOpen(false);
          trigger.current.focus();
        }
      }}>
      <button type="button" ref={trigger} aria-label="Chat on WhatsApp" aria-expanded={open}
        aria-controls="chat-contacts" onClick={() => setOpen(!open)}>
        <svg width="27" height="27" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <path d="M21 12a9 9 0 0 1-13.5 7.8L3 21l1.2-4.5A9 9 0 1 1 21 12Z" />
          <path fill="currentColor" stroke="none" d="M8 7q-2 1-1 4t6 6q4 1 4-2l-3-2-1.5 1.5-3-3L11 10 9 7Z" />
        </svg>
      </button>
      <div id="chat-contacts" hidden={!open}>
        <strong>Chat on WhatsApp</strong>
        {contacts.map(([name, number]) => (
          <a key={number} href={'https://wa.me/' + number} target="_blank" rel="noopener noreferrer"
            onClick={() => { setOpen(false); track('whatsapp_click', 'floating'); }}>
            {name} <Arrow direction="external" />
          </a>
        ))}
      </div>
    </div>
  );
}
