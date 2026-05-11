import React, { useState } from 'react';
import StationList from './components/StationList.jsx';
import NowPlaying from './components/NowPlaying.jsx';

export default function App() {
  const [currentStation, setCurrentStation] = useState(null);

  const handleSelect = (station) => {
    setCurrentStation(station);
  };

  const handleBack = () => {
    setCurrentStation(null);
  };

  return (
    <div style={{ height: '100vh', overflow: 'hidden', background: 'var(--bg)' }}>
      {/* Subtle grid background */}
      <div style={{
        position: 'fixed',
        inset: 0,
        backgroundImage: `
          linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)
        `,
        backgroundSize: '60px 60px',
        pointerEvents: 'none',
        zIndex: 0,
      }} />

      <div style={{ position: 'relative', zIndex: 1 }}>
        {currentStation ? (
          <NowPlaying
            key={currentStation.id}
            station={currentStation}
            onBack={handleBack}
          />
        ) : (
          <StationList onSelect={handleSelect} />
        )}
      </div>
    </div>
  );
}
