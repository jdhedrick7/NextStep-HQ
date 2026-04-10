'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import Globe from 'react-globe.gl';
import { globalSchools } from '../data/colleges';

function GlobeView() {
  const globeRef = useRef();
  const containerRef = useRef();
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  const handleResize = useCallback(() => {
    if (containerRef.current) {
      setDimensions({
        width: containerRef.current.clientWidth,
        height: containerRef.current.clientHeight,
      });
    }
  }, []);

  useEffect(() => {
    handleResize();
    const observer = new ResizeObserver(handleResize);
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [handleResize]);

  useEffect(() => {
    if (globeRef.current) {
      const controls = globeRef.current.controls();
      controls.autoRotate = true;
      controls.autoRotateSpeed = 0.5;
      controls.enableZoom = true;
      controls.minDistance = 150;
      controls.maxDistance = 500;
      globeRef.current.pointOfView({ lat: 39.6, lng: -98.5, altitude: 2.2 }, 1000);
    }
  }, [dimensions]);

  return (
    <div className="panel globe-panel">
      <div className="p-head">
        <span className="p-title">GLOBAL REACH</span>
        <span className="p-meta">{globalSchools.length} ACTIVE</span>
      </div>
      <div className="globe-wrap" ref={containerRef}>
        {dimensions.width > 0 && (
          <Globe
            ref={globeRef}
            width={dimensions.width}
            height={dimensions.height}
            globeImageUrl="//unpkg.com/three-globe/example/img/earth-night.jpg"
            backgroundColor="rgba(0,0,0,0)"
            pointsData={globalSchools}
            pointLat="lat"
            pointLng="lng"
            pointColor={(d) => d.color}
            pointAltitude={0.06}
            pointRadius="size"
            pointLabel={(d) =>
              `<div style="font-family:'Space Mono',monospace;font-size:11px;background:#111;padding:4px 8px;border:1px solid #333;color:#e8e8e8">${d.name}</div>`
            }
            atmosphereColor="#333333"
            atmosphereAltitude={0.12}
            animateIn={true}
          />
        )}
      </div>
    </div>
  );
}

export default GlobeView;
