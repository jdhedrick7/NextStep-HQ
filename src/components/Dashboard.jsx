'use client';

import dynamic from 'next/dynamic';
import Header from './Header';
import HeroMetrics from './HeroMetrics';
import FocusSchools from './FocusSchools';

const WAMap = dynamic(() => import('./WAMap'), { ssr: false });
const GlobeView = dynamic(() => import('./GlobeView'), { ssr: false });

function Dashboard() {
  return (
    <div className="dashboard">
      <Header />
      <HeroMetrics />
      <main className="main-grid">
        <WAMap />
        <FocusSchools />
        <GlobeView />
      </main>
    </div>
  );
}

export default Dashboard;
