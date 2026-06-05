import { Coffee, Pizza, Heart, ArrowLeft, Radio, SmileIcon } from 'lucide-react'
import Lumi from "@rafael_et/lumi-sdk";
import { useNavigate } from 'react-router-dom';

const PACKAGES = [
  {
    id: import.meta.env.VITE_CARD_PKG_ID,
    name: 'ባለ 10-ካርድ',
    price: '10',
    description: "This won't make us rich, but enough 10 Birrs might stop us from crying over server bills",
    icon: <SmileIcon size={20} />,
    iconBg: 'bg-amber-500/10 text-amber-400',
  },
  {
    id: import.meta.env.VITE_COFFEE_PKG_ID,
    name: 'ቡና መጠጫ',
    price: '100',
    description: 'One coffee for the developer, a few new features for everyone else. Fair trade, right?',
    icon: <Coffee size={20} />,
    iconBg: 'bg-amber-500/10 text-amber-400',
    popular: true,
  },
  {
    id: import.meta.env.VITE_LUNCH_PKG_ID,
    name: 'የምሳ ግብዣ',
    price: '500',
    description: "A proper lunch for the developer and a big boost for growing Habesha Radio's music library",
    icon: <Pizza size={20} />,
    iconBg: 'bg-amber-500/10 text-amber-400',
  },
]

const WaveBars = () => (
  <div className="flex items-end gap-[3px] h-5 mb-1">
    {[8, 14, 6, 18, 10].map((h, i) => (
      <span
        key={i}
        className="w-[3px] rounded-sm bg-amber-400 opacity-50 animate-pulse"
        style={{ height: `${h}px`, animationDelay: `${i * 0.2}s` }}
      />
    ))}
  </div>
)

export default function SupportPage() {
  const lumi = new Lumi();
  const navigate = useNavigate();

  const handlePayment = async (packageId) => {
    try {
      const result = await lumi.pay({ packageId });

      if (result.status !== "success") {
        navigate('/');
      }
    } catch (error) {
      alert(error);
    }
  };

  return (
    <div className="min-h-screen bg-[#0d0d0f] text-[#f0ece4] font-sans flex flex-col relative overflow-hidden">

      {/* Grid background */}
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Amber glow */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[500px] h-[260px] pointer-events-none z-0"
        style={{ background: 'radial-gradient(ellipse, rgba(232,160,32,0.08) 0%, transparent 70%)' }}
      />

      {/* Header */}
      <header className="relative z-10 h-14 flex items-center px-6">
        <a
          href="/"
          className="flex items-center gap-2 text-xs font-mono tracking-widest uppercase text-white/40 hover:text-white/80 transition-colors"
        >
          <ArrowLeft size={14} />
          Back
        </a>
      </header>

      {/* Main */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 py-14">
        <div className="w-full max-w-3xl">

          {/* Header copy */}
          <WaveBars />
          <p className="font-mono text-[11px] tracking-[0.15em] uppercase text-amber-400 mb-2">
            Support Habesha Radio
          </p>
          <h1 className="text-4xl font-extrabold tracking-tight leading-none mb-4">
            ሃበሻ ሬድዮን ይደግፉ
          </h1>
          <p className="font-mono text-[12px] text-white/40 leading-relaxed max-w-xl mb-10">
            የሀበሻ ሬድዮ አገልግሎቶች ሙሉ በሙሉ ነፃ ሲሆኑ ፕሮጀክቱን ማስቀጠል እንድንችል እገዛዎን ያድርጉ።
          </p>

          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {PACKAGES.map((pkg) => (
              <div
                key={pkg.id}
                className={`relative flex flex-col rounded-xl p-5 border transition-transform hover:-translate-y-1 duration-200 ${
                  pkg.popular
                    ? 'bg-[#181610] border-amber-400/70'
                    : 'bg-[#161618] border-white/[0.07] hover:border-white/[0.14]'
                }`}
              >
                {pkg.popular && (
                  <span className="absolute -top-[11px] left-1/2 -translate-x-1/2 bg-amber-400 text-[#0d0d0f] font-mono text-[9px] font-semibold tracking-[0.12em] uppercase px-3 py-[3px] rounded-full whitespace-nowrap">
                    Most Popular
                  </span>
                )}

                {/* Icon */}
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center mb-4 ${pkg.iconBg}`}>
                  {pkg.icon}
                </div>

                <p className="text-sm font-bold tracking-wide mb-3">{pkg.name}</p>

                <div className="flex items-baseline gap-1 mb-3">
                  <span className="text-3xl font-extrabold leading-none">{pkg.price}</span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-white/40">Birr</span>
                </div>

                <p className="font-mono text-[10.5px] text-white/35 leading-relaxed flex-1 mb-5">
                  {pkg.description}
                </p>

                <button
                  onClick={() => handlePayment(pkg.id)}
                  className={`w-full py-2.5 rounded-lg text-xs font-bold tracking-wide transition-all active:scale-[0.97] ${
                    pkg.popular
                      ? 'bg-amber-400 text-[#0d0d0f] hover:bg-amber-300'
                      : 'bg-white/[0.06] text-white hover:bg-white/10'
                  }`}
                >
                  Support
                </button>
              </div>
            ))}
          </div>

          {/* Footer note */}
          <p className="font-mono text-[10px] text-white/25 text-center mt-10 tracking-wide">
            Secure payments via Chapa · Lumi &nbsp;·&nbsp;
          </p>
        </div>
      </main>
    </div>
  )
}