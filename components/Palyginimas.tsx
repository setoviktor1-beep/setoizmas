const comparisons = [
  {
    name: "Stoicizmas",
    relation: "Brolis",
    color: "#c4a96b",
    good: "Priimk tai, ko nekontroliuoji",
    bad: "Per daug stengiasi. Reikalauja pastangų kiekvieną dieną.",
    verdict: "Setoizmas paėmė geriausią dalį ir išmetė likusį darbą.",
  },
  {
    name: "Budizmas",
    relation: "Kolega",
    color: "#7aad8f",
    good: "Nirvaną teisingai suprato",
    bad: "Kelias per ilgas. Metai meditacijos, kalnai, vienuolynai.",
    verdict: "Setoizmas siūlo nirvaną dabar, ant sofos.",
  },
  {
    name: "Egzistencializmas",
    relation: "Nervingas pažįstamas",
    color: "#a8b8d0",
    good: "Laisvė kurti savo prasmę",
    bad: "Per daug egzistencinio nerimo dėl egzistencijos.",
    verdict: "Egzistuok, bet nesuk galvos dėl egzistavimo.",
  },
  {
    name: "Minimalizmas",
    relation: "Geras, bet per daug darbo",
    color: "#B77658",
    good: "Mažiau – daugiau",
    bad: "Reikalauja aktyviai išmesti daiktus. Tai irgi pastangos.",
    verdict: "Setoizmas išmeta tik tai, kas savaime nulekia.",
  },
];

export default function Palyginimas() {
  return (
    <section id="palyginimas" className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20 reveal">
          <p className="mono text-[10px] tracking-[0.5em] uppercase text-[var(--gold)] mb-5">Kontekstas</p>
          <h2 className="cinzel text-5xl md:text-7xl font-light text-[var(--star)]">Setoizmas vs. Pasaulis</h2>
          <div className="gold-line mt-6" />
          <p className="mt-8 text-sm font-light text-[var(--mist)] max-w-xl mx-auto" style={{fontFamily:"Raleway"}}>
            Visos didžiosios filosofijos priartėjo prie tiesos. Kiekviena klydo skirtingai.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {comparisons.map((c, i) => (
            <div key={c.name} className="cosmic-border p-8 reveal group transition-all duration-700"
              style={{background:"rgba(13,21,48,0.4)", transitionDelay:`${i*100}ms`}}>
              <div className="flex items-baseline gap-4 mb-6">
                <h3 className="cinzel text-2xl font-light group-hover:text-[var(--gold)] transition-colors duration-400"
                  style={{color:c.color}}>{c.name}</h3>
                <span className="mono text-[9px] tracking-widest uppercase text-[var(--mist)] opacity-50">{c.relation}</span>
              </div>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <span className="text-[var(--sage)] shrink-0 mt-0.5">✓</span>
                  <p className="text-sm font-light text-[var(--mist)]">{c.good}</p>
                </div>
                <div className="flex gap-3">
                  <span className="text-[#B77658] shrink-0 mt-0.5">✗</span>
                  <p className="text-sm font-light text-[var(--mist)]">{c.bad}</p>
                </div>
                <div className="border-t border-[rgba(196,169,107,0.1)] pt-4">
                  <p className="text-sm italic font-light leading-relaxed" style={{color:c.color, fontFamily:"Raleway"}}>
                    {c.verdict}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
