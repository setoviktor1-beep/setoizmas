const pillars = [
  { n: "I",   icon: "✦", title: "Kosmologija",         color: "#c4a96b",
    text: "Pradžioje nebuvo nieko — ir tai buvo labai gerai. Tada kažkas susijaudino ir atsirado Visata. Žmogus atsirado kaip Visatos bandymas suprasti savo klaidą ir nuspręsti: &bdquo;Ai, bus gerai."" },
  { n: "II",  icon: "◎", title: "Šventasis Egoizmas",   color: "#7aad8f",
    text: "Tavo pirmoji ir vienintelė pareiga esi tu pats. Ne iš savanaudiškumo — iš išminties. Negalima pilti iš tuščio indo. Pirmiausia užpildyk savą." },
  { n: "III", icon: "◈", title: "Tefloninė Sąmonė",    color: "#a8b8d0",
    text: "Svetima kritika nuslysta nepalikdama žymių. Ne abejingumas — tai dvasinė apsauga. Kiekvienas yra savo paties streso kalvis. Svetimos problemos — svetimi batai." },
  { n: "IV",  icon: "❋", title: "Setoistinė Nirvana",  color: "#c4a96b",
    text: "Laimė nėra kova. Ji ateina kai nustoji sukti galvą dėl nesąmonių ir leidi sau tiesiog būti. Nirvaną galima pasiekti dabar. Ant sofos." },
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

        <blockquote className="mt-20 text-center reveal">
          <p className="text-2xl md:text-3xl italic font-light text-[var(--mist)] max-w-2xl mx-auto leading-relaxed"
            style={{fontFamily:"Raleway"}}>
            &bdquo;Pasaulis sukosi iki tavęs. Suksis po tavęs.<br/>
            <span className="text-[var(--gold)]">Tavo užduotis — gerai praleisti laiką tarp tų dviejų faktų."</span>
          </p>
          <footer className="mt-6 mono text-[10px] tracking-widest uppercase text-[var(--sage)]">
            — Setoizmo Pirmasis Postularas
          </footer>
        </blockquote>
      </div>
    </section>
  );
}
