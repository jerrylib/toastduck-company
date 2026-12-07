const stats = [
  { value: '50+', label: 'Countries served' },
  { value: '5,000+', label: 'SKUs in catalogue' },
  { value: '10 yrs', label: 'Cross-border trade' },
  { value: '24 h', label: 'Quotation turnaround' },
];

const StatsB = () => (
  <section className="stats">
    <div className="wrap stats-in">
      {stats.map((item) => (
        <div className="stat" key={item.label}>
          <b>{item.value}</b>
          <span>{item.label}</span>
        </div>
      ))}
    </div>
  </section>
);

export default StatsB;