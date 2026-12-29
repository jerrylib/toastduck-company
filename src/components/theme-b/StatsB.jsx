import { useEffect, useRef, useState } from 'react';

const stats = [
  { value: 50, unit: '+', label: 'Countries served' },
  { value: 5000, unit: '+', label: 'SKUs in catalogue' },
  { value: 10, unit: 'yrs', label: 'Cross-border trade' },
  { value: 24, unit: 'h', label: 'Quotation turnaround' },
];

const StatsB = () => {
  const section = useRef(null);
  const [progress, setProgress] = useState(1);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      function tick(now) {
        const t = Math.min(1, Math.max(0, (now - start) / 650));
        setProgress(1 - (1 - t) ** 3);
        if (t < 1) frame = requestAnimationFrame(tick);
      }
      frame = requestAnimationFrame(tick);
    });
    observer.observe(section.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
  <section className="stats" ref={section}>
    <div className="wrap stats-in">
      {stats.map((item) => (
        <div className="stat" key={item.label}>
          <b aria-hidden="true">{Math.round(item.value * progress).toLocaleString('en-US')}
            {item.unit === '+' ? '+' : <small> {item.unit}</small>}
          </b>
          <span className="stat-readable">{item.value} {item.unit} </span>
          <span>{item.label}</span>
        </div>
      ))}
    </div>
  </section>
);
};

export default StatsB;