import { useState, useEffect } from 'react';

function useCounter(target, duration = 1800) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    const t0 = performance.now();
    const tick = (now) => {
      const p = Math.min((now - t0) / duration, 1);
      setVal(Math.floor(p * p * target));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [target, duration]);
  return val;
}

function Metric({ label, value, suffix = '', accent = false }) {
  const n = useCounter(typeof value === 'number' ? value : 0);
  return (
    <div className="metric">
      <span className="metric-label">{label}</span>
      <span className={`metric-value ${accent ? 'metric-accent' : ''}`}>
        {typeof value === 'number' ? n.toLocaleString() : value}
        {suffix && <span className="metric-suffix">{suffix}</span>}
      </span>
    </div>
  );
}

function StatsPanel() {
  return (
    <div className="panel stats-panel">
      <div className="p-head">
        <span className="p-title">PLATFORM TELEMETRY</span>
      </div>
      <div className="metrics-grid">
        <Metric label="ACTIVE TODAY" value={23} accent />
        <Metric label="SESSIONS / WEEK" value={342} />
        <Metric label="AVG SESSION" value="12:34" />
        <Metric label="STUDENT REACH" value={156} />
        <Metric label="RETENTION" value={68} suffix="%" />
        <Metric label="STATES REACHED" value={1} />
      </div>
      <div className="stats-status">
        <span className="h-status-dot" />
        ALL SYSTEMS OPERATIONAL
      </div>
    </div>
  );
}

export default StatsPanel;
