import React, { useState } from 'react';
import { stations } from '../stations.js';

export default function StationList({ onSelect }) {
  const [hovered, setHovered] = useState(null);
  const [search, setSearch] = useState('');

  const filtered = stations.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.channel.toLowerCase().includes(search.toLowerCase()) ||
    s.genre.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen px-6 pb-20 max-w-[1200px] mx-auto">
      {/* Global Styles for Animations & Scrollbar */}
      <style>{`
        @keyframes pulse-ring {
          0% { transform: scale(0.95); opacity: 0.5; }
          50% { transform: scale(1.1); opacity: 0.8; }
          100% { transform: scale(0.95); opacity: 0.5; }
        }
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        ::placeholder { color: var(--muted); opacity: 0.5; }
        
        /* Custom Scrollbar for a premium feel */
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: var(--border); border-radius: 10px; }
        ::-webkit-scrollbar-thumb:hover { background: var(--muted); }
      `}</style>

      {/* Header Section */}
      <header className="pt-16 pb-12 animate-slide-up">
        <div className="flex items-center gap-3 mb-4">
          <div className="relative flex items-center justify-center">
            <div className="absolute w-4 h-4 rounded-full bg-[#2ecc71]/20 animate-ping" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#2ecc71] shadow-[0_0_10px_#2ecc71]" />
          </div>
          <span className="mono text-[10px] font-bold tracking-[0.2em] text-muted uppercase">
            Live from Addis Ababa
          </span>
        </div>

        <h1 className="text-5xl font-black mb-4 tracking-tighter leading-none">
          Habesha
          <span className="text-[var(--gold)]"> FM</span>
        </h1>
        <p className="text-lg text-muted max-w-md leading-relaxed font-medium">
          The lion's frequency. Experience Ethiopia’s premier digital broadcast collection.
        </p>

        <div className="mt-10 flex items-center gap-6">
          <div className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent" />
          <span className="mono text-[10px] font-bold text-muted/40 tracking-widest uppercase">
            {stations.length} Available Channels
          </span>
          <div className="h-px flex-1 bg-gradient-to-l from-white/10 to-transparent" />
        </div>
      </header>

      {/* Search Bar - Fixed to top on scroll if you decide to add that later */}
      <div className="mb-12 sticky top-6 z-10" style={{ animation: 'slide-up 0.6s ease 0.1s both' }}>
        <div className="relative group">
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search by name, frequency or genre..."
            className="w-full bg-[var(--surface)] border border-[var(--border)] rounded-2xl py-4 pl-14 pr-6 text-sm transition-all duration-300 focus:ring-2 focus:ring-[var(--gold)]/20 focus:border-[var(--gold)]/40 outline-none shadow-xl shadow-black/5"
          />
          <svg 
            className="absolute left-5 top-1/2 -translate-y-1/2 text-muted group-focus-within:text-[var(--gold)] transition-colors" 
            width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"
          >
            <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
          </svg>
        </div>
      </div>

      {/* Station Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
        {filtered.map((station, idx) => (
          <StationCard
            key={station.id}
            station={station}
            idx={idx}
            hovered={hovered === station.id}
            onHover={() => setHovered(station.id)}
            onLeave={() => setHovered(null)}
            onSelect={onSelect}
          />
        ))}
      </div>

      {/* Empty State */}
      {filtered.length === 0 && (
        <div className="flex flex-col items-center justify-center py-32 animate-fade-in">
          <div className="text-4xl mb-4 opacity-20">🦁</div>
          <p className="mono text-xs text-muted tracking-widest uppercase">No frequencies found for "{search}"</p>
        </div>
      )}

      {/* Footer Branding */}
      <footer className="mt-24 py-12 border-t border-[var(--border)] flex flex-col items-center gap-4">
        <p className="mono text-[10px] tracking-[0.4em] text-muted/40 uppercase">
          Digital Radio Broadcast — 2026
        </p>
      </footer>
    </div>
  );
}

function StationCard({ station, idx, hovered, onHover, onLeave, onSelect }) {
  return (
    <div
      onClick={() => onSelect(station)}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      className="group cursor-pointer relative p-6 rounded-3xl transition-all duration-500 overflow-hidden"
      style={{
        background: hovered 
          ? `linear-gradient(145deg, ${station.color}08 0%, var(--surface) 100%)` 
          : 'var(--surface)',
        border: `1px solid ${hovered ? station.color + '40' : 'var(--border)'}`,
        animation: `slide-up 0.5s ease ${idx * 0.05}s both`,
        transform: hovered ? 'translateY(-4px)' : 'translateY(0)',
        boxShadow: hovered ? `0 20px 40px -10px ${station.color}15` : 'none',
      }}
    >
      {/* Background Accent Glow */}
      <div 
        className="absolute -right-4 -top-4 w-24 h-24 rounded-full blur-3xl transition-opacity duration-500"
        style={{ background: station.color, opacity: hovered ? 0.1 : 0 }}
      />

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <div 
              className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl transition-all duration-500"
              style={{ 
                background: `${station.color}15`, 
                border: `1px solid ${station.color}20`,
                boxShadow: hovered ? `0 8px 20px ${station.color}20` : 'none'
              }}
            >
              {station.emoji}
            </div>
            <div>
              <h3 className="font-bold text-lg tracking-tight mb-1">{station.name}</h3>
              <div className="flex items-center gap-2">
                <span className="mono text-[11px] font-black uppercase" style={{ color: station.color }}>
                  {station.channel}
                </span>
                <span className="w-1 h-1 rounded-full bg-white/10" />
                <span className="mono text-[10px] text-muted font-bold tracking-wider">{station.location}</span>
              </div>
            </div>
          </div>

          {/* Action Icon */}
          <div 
            className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500"
            style={{ 
              background: hovered ? station.color : 'transparent',
              border: `1.5px solid ${hovered ? station.color : 'var(--border)'}`
            }}
          >
            <svg 
              width="12" height="14" viewBox="0 0 12 14" 
              fill={hovered ? "#000" : "currentColor"} 
              className={hovered ? "text-black" : "text-muted"}
            >
              <path d="M0 1L12 7L0 13V1Z" />
            </svg>
          </div>
        </div>

        <p className="text-[13px] leading-relaxed text-muted mb-6 line-clamp-2 font-medium">
          {station.description}
        </p>

        <div className="flex items-center justify-between">
          <span 
            className="mono text-[10px] font-bold px-3 py-1 rounded-lg uppercase tracking-widest"
            style={{ background: `${station.color}10`, color: station.accent || station.color }}
          >
            {station.genre}
          </span>
          
          {hovered && (
             <div className="flex gap-1 items-end h-3">
                {[1,2,3,4].map(i => (
                  <div 
                    key={i}
                    className="w-0.5 bg-current animate-pulse" 
                    style={{ 
                      height: `${Math.random() * 100}%`, 
                      backgroundColor: station.color,
                      animationDuration: `${0.5 + Math.random()}s`
                    }} 
                  />
                ))}
             </div>
          )}
        </div>
      </div>
      
      {/* Bottom Progress Trace */}
      <div 
        className="absolute bottom-0 left-0 h-[2px] transition-all duration-700 ease-in-out"
        style={{ 
          width: hovered ? '100%' : '0%', 
          background: `linear-gradient(90deg, transparent, ${station.color}, transparent)` 
        }} 
      />
    </div>
  );
}