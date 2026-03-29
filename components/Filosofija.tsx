const pillars = [
  { n: "I",   icon: "\u2605", title: "Šventasis Egoizmas",  color: "#c4a96b",
    text: "Tavo pirmoji ir vienintelė pareiga esi tu pats. Ne iš savanaudiškumo, o iš išminties. Negalima pilti iš tuščio indo. Pirmiausia užpildyk savą." },
  { n: "II",  icon: "\u25CB", title: "Tefloninė Sąmonė",   color: "#7aad8f",
    text: "Svetima kritika nuslysta nepalikdama žymių. Ne abejingumas — tai dvasinė apsauga. Kiekvienas yra savo paties streso kalvis. Svetimos problemos yra svetimi batai." },
  { n: "III", icon: "\u25A1", title: "Selektyvumas",        color: "#a8b8d0",
    text: "Energija yra šventasis išteklius. Dalyvavimas visuose reikaluose yra erezija. Gebėjimas rinktis, kam skirti dėmesį — aukščiausia setoistinė dorybė." },
  { n: "IV",  icon: "\u2665", title: "Setoistinė Nirvana",  color: "#c4a96b",
    text: "Laimė nėra kova. Ji ateina kai nustoji sukti galvą dėl nesąmonių ir leidi sau tiesiog būti. Nirvaną galima pasiekti dabar. Ant sofos." },
];

const virtues = [
  { v:"Ramumas",       desc:"Vidinis stabilumas nepriklausomai nuo aplinkybių", anti:"Panika dėl smulkmenų" },
  { v:"Lengvumas",     desc:"Gebėjimas nesureikšminti to, kas nesvarbu",        anti:"Dramatizavimas" },
  { v:"Autentiškumas", desc:"Daryti tai, ko iš tikrųjų nori",                  anti:"Kentėti iš mandagumo" },
  { v:"Selektyvumas",  desc:"Rinktis, kam skirti energiją",                     anti:"Dalyvavimas visuose reikaluose" },
  { v:"Kantrybė",      desc:"Leisti dalykams išsispręsti patiems",              anti:"Skubus kišimasis" },
];

export default function Filosofija() {
  return (
    <section id="filosofija" className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20 reveal">
          <p className="mono text-[10px] tracking-[0.5em] uppercase text-[var(--gold)] mb-5">Pamatų Pamatas</p>
          <h2 className="cinzel text-5xl md:text-7xl font-light text-[var(--star)] mb-6">Filosofija</h2>
          <div className="gold-line" />
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {pillars.map((p, i) => (
            <div key={p.n} className="cosmic-border p-10 reveal group transition-all duration-700"
              style={{ transitionDelay: `${i * 100}ms`, background: "rgba(13,21,48,0.4)" }}>
              <div className="flex items-start gap-6">
                <span className="cinzel text-5xl font-light leading-none" style={{ color: "rgba(196,169,107,0.2)" }}>
                  {p.n}
                </span>
                <div>
                  <span className="text-2xl block mb-3" style={{ color: p.color }}>{p.icon}</span>
                  <h3 className="cinzel text-xl font-light text-[var(--star)] mb-4 group-hover:text-[var(--gold)] transition-colors duration-500">
                    {p.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--mist)] font-light">{p.text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        {/* Virtues table */}
        <div className="mt-20 reveal">
          <p className="mono text-[10px] tracking-[0.5em] uppercase text-[var(--gold)] mb-8 text-center">Dorybių Kodeksas</p>
          <div className="cosmic-border overflow-hidden" style={{background:"rgba(13,21,48,0.4)"}}>
            <div className="hidden md:grid grid-cols-3 px-8 py-4 border-b border-[rgba(196,169,107,0.1)]">
              <span className="mono text-[9px] tracking-widest uppercase text-[var(--gold)] opacity-50">Dorybė</span>
              <span className="mono text-[9px] tracking-widest uppercase text-[var(--gold)] opacity-50">Aprašymas</span>
              <span className="mono text-[9px] tracking-widest uppercase text-[#B77658] opacity-50">Priešingybė (erezija)</span>
            </div>
            {virtues.map((v, i) => (
              <div key={v.v} className={`grid md:grid-cols-3 gap-2 px-8 py-5 ${i < virtues.length-1 ? "border-b border-[rgba(196,169,107,0.06)]" : ""} hover:bg-[rgba(196,169,107,0.03)] transition-colors duration-400`}>
                <span className="cinzel text-sm font-light text-[var(--gold)]">{v.v}</span>
                <span className="text-xs font-light text-[var(--mist)] leading-relaxed">{v.desc}</span>
                <span className="text-xs font-light text-[#B77658] leading-relaxed italic">{v.anti}</span>
              </div>
            ))}
          </div>
        </div>

        <blockquote className="mt-20 text-center reveal">
          <p className="text-2xl md:text-3xl italic font-light text-[var(--mist)] max-w-2xl mx-auto leading-relaxed"
            style={{fontFamily:"Raleway"}}>
            Pasaulis sukosi iki tavęs. Suksis po tavęs.{" "}
            <span className="text-[var(--gold)]">Tavo užduotis — gerai praleisti laiką tarp tų dviejų faktų.</span>
          </p>
          <footer className="mt-6 mono text-[10px] tracking-widest uppercase text-[var(--sage)]">
            — Setoizmo Pirmasis Postularas
          </footer>
        </blockquote>
      </div>
    </section>
  );
}
