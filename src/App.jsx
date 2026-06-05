import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { Heart } from 'lucide-react';
import StationList from './components/StationList.jsx';
import NowPlaying from './components/NowPlaying.jsx';
import SupportPage from './pages/Support.jsx';
import Success from './pages/Success.jsx';

// --- GLOBAL FLOATING SUPPORT BUTTON ---
function FloatingSupportButton() {
  const navigate = useNavigate();
  const location = useLocation();

  // If the user is on the support page, do not render the button
  if (location.pathname === '/support') return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <button
        onClick={() => navigate('/support')}
        className="flex items-center gap-2.5 bg-[#161618]/90 backdrop-blur-md border border-white/[0.08] hover:border-amber-400/40 text-white hover:text-amber-400 px-5 py-3 rounded-full text-xs font-semibold tracking-wide transition-all shadow-2xl shadow-black/80 hover:-translate-y-0.5 active:translate-y-0 group"
      >
        <Heart className="w-3.5 h-3.5 text-amber-400 fill-amber-400/10 group-hover:fill-amber-400/30 transition-all" />
        Support
      </button>
    </div>
  );
}

// --- MAIN WRAPPER INTERFACE VIEW ---
function Main({ currentStation, handleSelect, handleBack }) {
  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh', position: 'relative' }}>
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

      {/* Dynamic Interface Stack */}
      <div style={{ position: 'relative', zIndex: 1 }} className="pb-24">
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

// --- CORE APP CONTAINER ---
export default function App() {
  const [currentStation, setCurrentStation] = useState(null);

  const handleSelect = (station) => {
    setCurrentStation(station);
  };

  const handleBack = () => {
    setCurrentStation(null);
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route 
          path="/" 
          element={
            <Main 
              currentStation={currentStation} 
              handleSelect={handleSelect} 
              handleBack={handleBack} 
            />
          } 
        />
        <Route path="/support" element={<SupportPage />} />
        <Route path="/success" element={<Success />} />
      </Routes>
      
      {/* Placed outside Routes but inside BrowserRouter so it tracks location natively */}
      <FloatingSupportButton />
    </BrowserRouter>
  );
}