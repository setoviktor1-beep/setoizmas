"use client";
import { useState, useEffect } from "react";

const links = [
  { href: "#kosmologija", label: "Kosmologija" },
  { href: "#filosofija", label: "Filosofija" },
  { href: "#desniaj", label: "Dėsniai" },
  { href: "#pastorius", label: "Pastorius" },
  { href: "#ritualai", label: "Ritualai" },
  { href: "#hierarchija", label: "Hierarchija" },
  { href: "#evangelijos", label: "Evangelijos" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
      scrolled ? "bg-[#05060f]/80 backdrop-blur-xl border-b border-[rgba(196,169,107,0.1)]" : ""
    }`}>
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className="cinzel text-sm tracking-[0.3em] text-[var(--gold)] uppercase">
          SETOIZMAS
        </a>
        <ul className="hidden md:flex items-center gap-8">
          {links.map(l => (
            <li key={l.href}>
              <a href={l.href} className="text-[10px] tracking-[0.35em] uppercase text-[var(--mist)] hover:text-[var(--gold)] transition-colors duration-300">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a href="#stok" className="hidden md:inline-flex text-[10px] tracking-[0.3em] uppercase border border-[rgba(196,169,107,0.4)] text-[var(--gold)] px-5 py-2 hover:bg-[rgba(196,169,107,0.1)] transition-all duration-300">
          Tapk Setoistu
        </a>
        <button onClick={() => setOpen(!open)} className="md:hidden flex flex-col gap-1.5 p-2">
          <span className={`block w-5 h-px bg-[var(--gold)] transition-all ${open ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block w-5 h-px bg-[var(--gold)] ${open ? "opacity-0" : ""}`} />
          <span className={`block w-5 h-px bg-[var(--gold)] transition-all ${open ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </nav>
      {open && (
        <div className="md:hidden bg-[#05060f]/95 border-t border-[rgba(196,169,107,0.1)] px-6 py-6 flex flex-col gap-5">
          {links.map(l => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}
              className="text-[11px] tracking-[0.35em] uppercase text-[var(--mist)]">{l.label}</a>
          ))}
        </div>
      )}
    </header>
  );
}
