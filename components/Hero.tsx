"use client";
import { useEffect, useRef } from "react";

export default function Hero() {
  const ringRef = useRef<SVGCircleElement>(null);

  useEffect(() => {
    let t = 0, raf: number;
    const tick = () => {
      t += 0.008;
      if (ringRef.current) {
        ringRef.current.setAttribute("r", String(210 + Math.sin(t) * 10));
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Cosmic ring SVG */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <svg width="700" height="700" viewBox="0 0 700 700" className="opacity-20">
          <circle ref={ringRef} cx="350" cy="350" r="210" fill="none"
            stroke="url(#goldGrad)" strokeWidth="1" />
          {Array.from({ length: 60 }).map((_, i) => {
            const a = (i * 6 * Math.PI) / 180;
            const major = i % 10 === 0;
            const r1 = 280, r2 = r1 - (major ? 20 : 8);
            return (
              <line key={i}
                x1={350 + Math.cos(a) * r1} y1={350 + Math.sin(a) * r1}
                x2={350 + Math.cos(a) * r2} y2={350 + Math.sin(a) * r2}
                stroke={major ? "#c4a96b" : "#3a4a70"} strokeWidth={major ? 1 : 0.5} />
            );
          })}
          <circle cx="350" cy="350" r="320" fill="none" stroke="#1a2a50" strokeWidth="0.5" strokeDasharray="3 9" />
          <circle cx="350" cy="350" r="160" fill="none" stroke="#1a2a50" strokeWidth="0.5" />
          <defs>
            <radialGradient id="goldGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#c4a96b" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#c4a96b" stopOpacity="0.1" />
            </radialGradient>
          </defs>
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto pt-20">
        <div className="inline-flex items-center gap-4 mb-10 opacity-0 animate-[fadeIn_1s_0.3s_ease_forwards]">
          <div className="w-10 h-px bg-[var(--gold)] opacity-50" />
          <span className="mono text-[10px] tracking-[0.5em] uppercase text-[var(--gold)]">Est. MMXXV · Oficiali Religija</span>
          <div className="w-10 h-px bg-[var(--gold)] opacity-50" />
        </div>

        <h1 className="cinzel text-[clamp(56px,12vw,130px)] font-light leading-none tracking-tight text-[var(--star)] text-glow mb-4
          opacity-0 animate-[fadeUp_1.2s_0.5s_ease_forwards]">
          SETOIZMAS
        </h1>

        <p className="text-4xl my-6 float-slow opacity-0 animate-[fadeIn_1s_0.9s_ease_forwards]">¯\_(ツ)_/¯</p>

        <p className="text-base md:text-xl font-light italic text-[var(--mist)] mb-4
          opacity-0 animate-[fadeUp_1s_1.1s_ease_forwards]" style={{fontFamily:"Raleway"}}>
          Ramybės ir Sąmoningo Pofigizmo Religija
        </p>
        <p className="mono text-[10px] tracking-[0.4em] uppercase text-[var(--sage)] mb-14
          opacity-0 animate-[fadeIn_1s_1.3s_ease_forwards]">
          Pasaulis sukosi iki tavęs · Suksis po tavęs
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center
          opacity-0 animate-[fadeUp_1s_1.5s_ease_forwards]">
          <a href="#filosofija"
            className="px-10 py-4 bg-[var(--gold)] text-[var(--void)] text-[10px] tracking-[0.3em] uppercase font-medium hover:bg-[var(--gold-pale)] transition-all duration-500">
            Išpažink Tikėjimą
          </a>
          <a href="#pastorius"
            className="px-10 py-4 border border-[rgba(196,169,107,0.4)] text-[var(--gold)] text-[10px] tracking-[0.3em] uppercase hover:bg-[rgba(196,169,107,0.07)] transition-all duration-500">
            Pastorius Kalba
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2
          opacity-0 animate-[fadeIn_1s_2.2s_ease_forwards]">
          <span className="mono text-[9px] tracking-widest uppercase text-[var(--mist)] opacity-40">scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-[var(--gold)] to-transparent opacity-40" />
        </div>
      </div>
    </section>
  );
}
