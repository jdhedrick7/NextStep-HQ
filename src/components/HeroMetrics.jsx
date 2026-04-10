function SegmentedBar({ filled, total }) {
  return (
    <div className="seg-bar">
      {Array.from({ length: total }, (_, i) => (
        <div key={i} className={`seg ${i < filled ? 'filled-green' : ''}`} />
      ))}
    </div>
  );
}

function HeroMetrics() {
  return (
    <div className="hero">
      <div className="hero-metric hero-metric-lead">
        <span className="hero-label">MILESTONE 1</span>
        <span className="hero-value">10%</span>
        <SegmentedBar filled={1} total={10} />
        <span className="hero-sub">1 / 10 PROFESSORS</span>
      </div>
      <div className="hero-metric">
        <span className="hero-label">SCHOOLS WITH PRESENCE</span>
        <span className="hero-value-sm">1<span style={{ color: '#666', fontSize: 20 }}>/34</span></span>
        <span className="hero-sub">SOUTH PUGET SOUND CC</span>
      </div>
      <div className="hero-metric">
        <span className="hero-label">PROFESSORS ADOPTED</span>
        <span className="hero-value-sm">1<span style={{ color: '#666', fontSize: 20 }}>/135</span></span>
        <SegmentedBar filled={1} total={40} />
      </div>
    </div>
  );
}

export default HeroMetrics;
