import { useNavigate } from "react-router-dom";
import { Heart, Radio, Music, Sparkles } from "lucide-react";

export default function Success() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#0d0d0f] flex items-center justify-center px-4 relative overflow-hidden">
      {/* Grid background */}
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.012) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.012) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Broad amber ambient glow */}
      <div
        className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] pointer-events-none z-0 opacity-60"
        style={{ background: 'radial-gradient(circle, rgba(232,160,32,0.05) 0%, transparent 70%)' }}
      />

      <div className="relative z-10 w-full max-w-[420px] animate-in fade-in slide-in-from-bottom-4 duration-700">
        
        {/* MAIN CARD */}
        <div className="bg-[#161618]/90 backdrop-blur-xl border border-white/[0.06] rounded-[32px] p-8 shadow-2xl shadow-black/50 relative overflow-hidden">
          
          {/* Subtle top light edge */}
          <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-amber-400/20 to-transparent" />

          {/* ICON PLATFORM */}
          <div className="flex justify-center mb-8">
            <div className="relative">
              <div className="absolute inset-0 bg-amber-400/20 blur-3xl rounded-full animate-pulse duration-3000" />
              
              {/* Concentric pulsing rings */}
              <div className="absolute -inset-3 rounded-full border border-amber-400/5 animate-ping opacity-25 duration-1000" />
              
              <div className="relative w-24 h-24 rounded-full bg-gradient-to-b from-amber-400/15 to-amber-400/5 border border-amber-400/20 flex items-center justify-center shadow-inner">
                <Radio className="w-10 h-10 text-amber-400 drop-shadow-[0_0_8px_rgba(232,160,32,0.5)]" />
                <Heart className="w-5 h-5 text-amber-400 fill-amber-400 absolute bottom-1 right-1 drop-shadow-md" />
              </div>
            </div>
          </div>

          {/* EMOTIVE COPY */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-1.5 bg-amber-400/10 border border-amber-400/20 rounded-full px-3 py-1 mb-4">
              <Sparkles className="w-3 h-3 text-amber-400" />
              <span className="font-mono text-[10px] font-bold tracking-[0.2em] uppercase text-amber-400">
                Thank You / እናመሰግናለን
              </span>
            </div>
            
            <h1 className="text-2xl font-black tracking-tight text-[#f0ece4] mb-3 bg-gradient-to-b from-white to-[#f0ece4]/70 bg-clip-text text-transparent">
              You kept the signal alive.
            </h1>
            
            <p className="font-mono text-[12px] leading-relaxed text-white/50 max-w-[300px] mx-auto">
              Your contribution fuels the frequencies. Because of you,{" "}
              <span className="text-amber-400 font-semibold tracking-wide">Habesha Radio</span>{" "}
              continues streaming beautiful melodies, timeless cultural rhythms, and home directly to Everyone.
            </p>
          </div>

          {/* ACTION BUTTON */}
          <button
            onClick={() => navigate('/')}
            className="w-full h-13 py-3 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 text-[#0d0d0f] text-xs font-black uppercase tracking-[0.15em] shadow-lg shadow-amber-500/10 transition-all hover:from-amber-300 hover:to-amber-400 hover:scale-[1.01] active:scale-[0.98]"
          >
            Return Home
          </button>
        </div>

        {/* ECOSYSTEM FOOTNOTE */}
        <p className="text-center font-mono text-[9px] text-white/20 mt-6 tracking-[0.1em] uppercase">
          Proudly backed by the Lumi runtime
        </p>

      </div>

      {/* Injecting Tailwind Keyframe Utility Classes directly to handle the waves */}
      <style>{`
        @keyframes wave {
          0%, 100% { height: 25%; }
          50% { height: 100%; }
        }
        .animate-wave-slow { animation: wave 1.2s ease-in-out infinite; }
        .animate-wave-normal { animation: wave 0.8s ease-in-out infinite; }
        .animate-wave-fast { animation: wave 0.5s ease-in-out infinite; }
      `}</style>
    </div>
  );
}