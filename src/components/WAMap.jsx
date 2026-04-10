'use client';

import { useEffect } from 'react';
import { MapContainer, TileLayer, CircleMarker, Tooltip, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { waColleges } from '../data/colleges';

function MapController() {
  const map = useMap();
  useEffect(() => {
    map.attributionControl.setPosition('bottomleft');
  }, [map]);
  return null;
}

function WAMap() {
  const active = waColleges.filter((c) => c.active).length;
  const total = waColleges.length;

  return (
    <div className="panel">
      <div className="p-head">
        <span className="p-title">WASHINGTON STATE</span>
        <span className="p-meta">
          <span className="dot dot-green" />{active} ACTIVE
          <span className="dot dot-red" style={{ marginLeft: 8 }} />{total - active} TARGET
        </span>
      </div>
      <div className="map-wrap">
        <MapContainer
          center={[47.4, -120.8]}
          zoom={7}
          style={{ height: '100%', width: '100%' }}
          zoomControl={false}
          scrollWheelZoom={true}
        >
          <MapController />
          <TileLayer
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
            attribution='&copy; OSM &copy; CARTO'
          />
          {waColleges.map((c) => (
            <CircleMarker
              key={c.id}
              center={[c.lat, c.lng]}
              radius={c.active ? 7 : 4}
              fillColor={c.active ? '#4A9E5C' : '#D71921'}
              color={c.active ? '#4A9E5C' : '#D71921'}
              fillOpacity={c.active ? 1 : 0.7}
              weight={c.active ? 2 : 1}
            >
              <Tooltip className="tt" direction="top" offset={[0, -6]}>
                <strong>{c.name}</strong><br />
                <span style={{ opacity: 0.5 }}>{c.city}</span><br />
                <span style={{ color: c.active ? '#4A9E5C' : '#D71921' }}>
                  {c.active ? 'ACTIVE' : 'TARGET'}
                </span>
              </Tooltip>
            </CircleMarker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
}

export default WAMap;
