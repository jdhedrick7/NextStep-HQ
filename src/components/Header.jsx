'use client';

import { useState, useEffect } from 'react';

function Header() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const clock = (d) =>
    d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });

  return (
    <header className="header">
      <div className="h-left">
        <span className="h-brand">NEXTSTEP</span>
        <span className="h-time">{clock(time)}</span>
      </div>
      <div className="h-right">
        <span className="h-time">{time.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
      </div>
    </header>
  );
}

export default Header;
