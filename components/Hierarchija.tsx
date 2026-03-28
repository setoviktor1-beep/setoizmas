const ranks = [
  { r:"I",   title:"Naujokas",                   latin:"Novitius",               dots:1, desc:"Žino, kad stresas kenkia, bet dar neišmoko ignoruoti." },
  { r:"II",  title:"Praktikuojantysis",           latin:"Practicus",              dots:2, desc:"Reguliariai sako &bdquo;ne" be paaiškinimų." },
  { r:"III", title:"Adeptas",                     latin:"Adeptus",                dots:3, desc:"Mato dramą ir sąmoningai praeina pro šalį." },
  { r:"IV",  title:"Setoistinis Vienuolis",       latin:"Monachus Setoisticus",   dots:4, desc:"Žinutė skaityta. Atsakyta, kai buvo noro." },
  { r:"V",   title:"Didysis Ramybės Saugotojas",  latin:"Custos Magnus Quietis",  dots:5, desc:"Niekada nedalyvauja susirinkimuose, kurie galėjo būti laiškai." },
  { r:"VI",  title:"Šventasis",                   latin:"Sanctus",                dots:6, desc:"Paskutinį kartą susistresavo — neprisimena kada." },
];

export default function Hierarchija() {
  return (
    <section id="hierarchija" className="py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-20 reveal">
          <p className="mono text-[10px] tracking-[0.5em] uppercase text-[var(--gold)] mb-5">Bažnyčios Struktūra</p>
          <h2 className="cinzel text-5xl md:text-7xl font-light text-[var(--star)]">Hierarchija</h2>
          <div className="gold-line mt-6" />
        </div>

        <div className="space-y-3">
          {ranks.slice().reverse().map((r, i) => {
            const w = Math.min(45 + i * 10, 100);
            return (
              <div key={r.r} className="reveal mx-auto group cursor-default"
                style={{width:`${w}%`, transitionDelay:`${i*70}ms`}}>
                <div className="cosmic-border px-6 py-5 flex items-center gap-5 transition-all duration-500"
                  style={{background:"rgba(13,21,48,0.4)"}}>
                  <span className="cinzel text-xl font-light text-[var(--gold)] w-7 shrink-0">{r.r}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-baseline gap-3 mb-1">
                      <h3 className="cinzel text-base font-light text-[var(--star)] group-hover:text-[var(--gold)] transition-colors duration-400">{r.title}</h3>
                      <span className="mono text-[9px] italic text-[var(--gold)] opacity-50 hidden sm:inline">{r.latin}</span>
                    </div>
                    <p className="text-xs font-light text-[var(--mist)] leading-relaxed">{r.desc}</p>
                  </div>
                  <div className="hidden sm:flex gap-1 shrink-0">
                    {Array.from({length:6}).map((_,j) => (
                      <div key={j} className="w-1.5 h-1.5 rounded-full"
                        style={{background: j < r.dots ? "var(--gold)" : "rgba(196,169,107,0.15)"}} />
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
