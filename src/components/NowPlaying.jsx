import React, { useEffect, useRef, useState, useCallback } from 'react';

export default function NowPlaying({ station, onBack }) {
  const audioRef = useRef(null);
  const [status, setStatus] = useState('connecting'); // connecting | playing | error | stopped
  const [volume, setVolume] = useState(0.8);
  const [isMuted, setIsMuted] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const timerRef = useRef(null);
  const canvasRef = useRef(null);
  const animRef = useRef(null);
  const analyserRef = useRef(null);
  const audioCtxRef = useRef(null);

  // Setup audio
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = volume;
    audio.crossOrigin = 'anonymous';
    audio.src = station.streamUrl;

    const onPlay = () => {
      setStatus('playing');
      startTimer();
      trySetupAnalyser();
    };
    const onError = () => setStatus('error');
    const onWaiting = () => setStatus('connecting');

    audio.addEventListener('playing', onPlay);
    audio.addEventListener('error', onError);
    audio.addEventListener('waiting', onWaiting);

    audio.play().catch(() => setStatus('error'));

    return () => {
      audio.removeEventListener('playing', onPlay);
      audio.removeEventListener('error', onError);
      audio.removeEventListener('waiting', onWaiting);
      audio.pause();
      audio.src = '';
      stopTimer();
      if (animRef.current) cancelAnimationFrame(animRef.current);
      if (audioCtxRef.current) audioCtxRef.current.close().catch(() => {});
    };
  }, [station]);

  const trySetupAnalyser = useCallback(() => {
    try {
      const audio = audioRef.current;
      if (!audio || audioCtxRef.current) return;
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      audioCtxRef.current = ctx;
      const source = ctx.createMediaElementSource(audio);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);
      analyser.connect(ctx.destination);
      analyserRef.current = analyser;
      drawCanvas();
    } catch (e) {
      console.warn("Visualizer blocked (CORS)");
    }
  }, []);

  const drawCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    const analyser = analyserRef.current;
    if (!canvas || !analyser) return;

    const ctx = canvas.getContext('2d');
    const bufferLength = analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);
    const W = canvas.width;
    const H = canvas.height;

    const draw = () => {
      animRef.current = requestAnimationFrame(draw);
      analyser.getByteFrequencyData(dataArray);
      ctx.clearRect(0, 0, W, H);

      const barW = (W / bufferLength) * 2.5;
      let x = 0;
      for (let i = 0; i < bufferLength; i++) {
        const barH = (dataArray[i] / 255) * H;
        const alpha = 0.4 + (dataArray[i] / 255) * 0.6;
        ctx.fillStyle = `rgba(${hexToRgb(station.color)}, ${alpha})`;
        ctx.fillRect(x, H - barH, barW - 1, barH);
        x += barW;
      }
    };
    draw();
  }, [station.color]);

  const startTimer = () => {
    stopTimer();
    timerRef.current = setInterval(() => setElapsed(e => e + 1), 1000);
  };
  const stopTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
  };

  const formatTime = (s) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
  };

  const handleVolumeChange = (e) => {
    const v = parseFloat(e.target.value);
    setVolume(v);
    if (audioRef.current) audioRef.current.volume = v;
    setIsMuted(v === 0);
  };

  const toggleMute = () => {
    const newMuted = !isMuted;
    setIsMuted(newMuted);
    if (audioRef.current) audioRef.current.volume = newMuted ? 0 : volume;
  };

  const handleBack = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.src = '';
    }
    stopTimer();
    setStatus('stopped');
    onBack();
  };

  const isPlaying = status === 'playing';

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-6 bg-transparent">
      <audio ref={audioRef} />
      
      {/* Dynamic Keyframes */}
      <style>{`
        @keyframes pulse-ring {
          0% { transform: scale(0.8); opacity: 0.5; }
          50% { transform: scale(1.2); opacity: 0.2; }
          100% { transform: scale(0.8); opacity: 0.5; }
        }
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-5px); }
          100% { transform: translateY(0px); }
        }
        input[type=range]::-webkit-slider-thumb {
          appearance: none;
          height: 12px;
          width: 12px;
          border-radius: 50%;
          background: ${station.color};
          cursor: pointer;
          border: 2px solid var(--surface);
          box-shadow: 0 0 10px ${station.color}40;
        }
      `}</style>

      <div className="w-full max-w-lg">
        {/* Back Button Container */}
        <div className="mb-6">
          <button
            onClick={handleBack}
            className="flex items-center gap-2 mono text-[10px] font-bold tracking-widest transition-all"
            style={{ color: 'var(--muted)', background: 'none', border: 'none', cursor: 'pointer' }}
            onMouseEnter={e => e.currentTarget.style.color = station.color}
            onMouseLeave={e => e.currentTarget.style.color = 'var(--muted)'}
          >
            <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path d="M19 12H5M12 19l-7-7 7-7"/>
            </svg>
            EXIT PLAYER
          </button>
        </div>

        {/* Main Card */}
        <div
          className="relative flex flex-col overflow-hidden transition-transform duration-500 hover:scale-[1.01]"
          style={{
            background: `linear-gradient(165deg, ${station.color}08 0%, var(--surface) 40%, var(--bg) 100%)`,
            border: `1px solid ${station.color}20`,
            borderRadius: '28px',
            padding: '40px',
            boxShadow: `0 30px 80px -20px ${station.color}15, 0 0 0 1px rgba(255,255,255,0.05)`,
          }}
        >
          {/* Header Info */}
          <div className="flex items-start justify-between mb-10">
            <div className="flex items-center gap-5">
              <div style={{
                width: 72, height: 72,
                borderRadius: '18px',
                background: `${station.color}15`,
                border: `1.5px solid ${station.color}30`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 32,
                animation: isPlaying ? 'float 4s ease-in-out infinite' : 'none',
                boxShadow: isPlaying ? `0 10px 20px ${station.color}20` : 'none'
              }}>
                {station.emoji}
              </div>
              <div>
                <h2 className="text-3xl font-bold leading-none mb-2" style={{ letterSpacing: '-0.03em' }}>
                  {station.name}
                </h2>
                <div className="flex items-center gap-3">
                  <span className="mono text-[11px] font-black uppercase tracking-tighter" style={{ color: station.color }}>
                    {station.channel}
                  </span>
                  <div className="w-1 h-1 rounded-full bg-white/10" />
                  <span className="mono text-[11px] text-muted">FM / DIGITAL</span>
                </div>
              </div>
            </div>
            <StatusBadge status={status} color={station.color} />
          </div>

          {/* Visualizer Area */}
          <div className="mb-10 min-h-[60px] flex items-end">
            <canvas
              ref={canvasRef}
              width={500}
              height={60}
              style={{
                width: '100%',
                height: '60px',
                display: analyserRef.current ? 'block' : 'none',
                opacity: isPlaying ? 1 : 0.3,
                transition: 'opacity 0.5s ease'
              }}
            />
            {!analyserRef.current && (
               <div className="w-full h-px bg-white/5 relative">
                  {isPlaying && <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse" />}
               </div>
            )}
          </div>

          {/* Meta Information */}
          <div className="flex justify-between items-center mb-4">
            <span className="mono text-[10px] tracking-widest font-bold text-muted/60">
               {isPlaying ? 'NOW STREAMING' : 'IDLE'}
            </span>
            <span className="mono text-sm font-bold tabular-nums" style={{ color: isPlaying ? station.color : 'var(--muted)' }}>
              {isPlaying ? formatTime(elapsed) : '00:00'}
            </span>
          </div>

          <div className="mb-10">
            <div className="flex gap-2 mb-4">
               <span className="mono text-[10px] px-2 py-1 rounded bg-white/5 border border-white/10 text-muted/80">
                  {station.genre}
               </span>
               <span className="mono text-[10px] px-2 py-1 rounded bg-white/5 border border-white/10 text-muted/80">
                  320KBPS
               </span>
            </div>
            <p className="text-sm leading-relaxed text-muted/80">
              {station.description}
            </p>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-5 pt-8 border-t border-white/5">
            <button
              onClick={toggleMute}
              className="hover:scale-110 transition-transform active:scale-95"
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: isMuted ? station.color : 'var(--muted)', padding: 0 }}
            >
              {isMuted || volume === 0 ? (
                <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M11 5L6 9H2v6h4l5 4V5z"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/>
                </svg>
              ) : (
                <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
                  <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/>
                </svg>
              )}
            </button>
            
            <div className="flex-1">
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={isMuted ? 0 : volume}
                onChange={handleVolumeChange}
                style={{
                  width: '100%',
                  appearance: 'none',
                  height: '4px',
                  borderRadius: '2px',
                  background: `linear-gradient(to right, ${station.color} ${(isMuted ? 0 : volume) * 100}%, rgba(255,255,255,0.05) ${(isMuted ? 0 : volume) * 100}%)`,
                  outline: 'none',
                  cursor: 'pointer',
                }}
              />
            </div>
            
            <button
               onClick={handleBack}
               className="w-12 h-12 flex items-center justify-center rounded-full transition-all group"
               style={{ background: `${station.color}10`, border: `1px solid ${station.color}30`, color: station.color }}
            >
               <div className="w-3 h-3 bg-current rounded-sm group-hover:scale-125 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status, color }) {
  const config = {
    connecting: { dot: '#f39c12', label: 'CONNECTING' },
    playing: { dot: '#2ecc71', label: 'LIVE' },
    error: { dot: '#e74c3c', label: 'ERROR' },
    stopped: { dot: '#95a5a6', label: 'OFFLINE' },
  };
  const c = config[status] || config.stopped;

  return (
    <div className="flex items-center gap-2.5 mono text-[10px] font-bold px-3 py-1.5" style={{
      background: `${c.dot}10`,
      border: `1px solid ${c.dot}20`,
      borderRadius: '8px',
    }}>
      <div style={{
        width: 7, height: 7, borderRadius: '50%',
        background: c.dot,
        boxShadow: status === 'playing' ? `0 0 12px ${c.dot}` : 'none',
        position: 'relative'
      }}>
         {status === 'playing' && (
            <div className="absolute inset-0 rounded-full" style={{ border: `2px solid ${c.dot}`, animation: 'pulse-ring 2s infinite' }} />
         )}
      </div>
      <span style={{ color: c.dot, letterSpacing: '0.05em' }}>{c.label}</span>
    </div>
  );
}

function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`
    : '255, 255, 255';
}