const facts = [
  { sym:"✦", title:"Pirmapradė Ramybė", latin:"Primus Quietus", color:"#c4a96b",
    text:"Tikroji Visatos būsena prieš Didįjį Sprogimą. Meditacinis horizontalumas kosminiame mastu. Tai, į ką grįžtame." },
  { sym:"⊕", title:"Didysis Susijaudinimas", latin:"Magnus Turbatio", color:"#B77658",
    text:"Visatos atsiradimo momentas. Pamoka visiems: neskubėk. Pažiūrėk, kiek problemų sukėlė vienas momentas be ramybės." },
  { sym:"◯", title:"Žmogaus Misija", latin:"Missio Humana", color:"#a8b8d0",
    text:"Žmogus atsirado kaip Visatos bandymas suprasti savo pačios klaidą ir galutinai nuspręsti: Ai, bus gerai." },
  { sym:"∞", title:"Grįžimas", latin:"Reditus", color:"#7aad8f",
    text:"Tikslas — sugrįžti į Pirmapradę Ramybę. Ne po mirties. Dabar. Ant sofos. Tai galima pasiekti šiandien." },
];

export default function Kosmologija() {
  return (
    <section id="kosmologija" className="py-32 px-6" style={{background:"rgba(8,13,26,0.7)"}}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20 reveal">
          <p className="mono text-[10px] tracking-[0.5em] uppercase text-[var(--gold)] mb-5">Kaip Atsirado Pasaulis</p>
          <h2 className="cinzel text-5xl md:text-7xl font-light text-[var(--star)]">Kosmologija</h2>
          <div className="gold-line mt-6" />
        </div>

        <div className="max-w-3xl mx-auto mb-20 reveal">
          <div className="cosmic-border p-10 md:p-14" style={{background:"rgba(13,21,48,0.5)"}}>
            <p className="text-xl md:text-2xl font-light leading-relaxed text-[var(--mist)] mb-6" style={{fontFamily:"Raleway"}}>
              Pradžioje nebuvo nieko. Ir tai buvo{" "}
              <span className="text-[var(--gold)] italic">labai gerai.</span>
            </p>
            <p className="text-sm font-light leading-relaxed text-[rgba(168,184,208,0.75)]">
              Tada kažkas susijaudino — ir atsirado Visata. Tai buvo <span className="text-[#B77658]">pirmoji ir didžiausia klaida</span> kosmoso istorijoje.
              Nuo tos akimirkos viskas sukasi, sprogsta, susiduria ir skuba nežinia kur. Žvaigždės dega milijardus metų
              vien todėl, kad kažkada kažkas negalėjo tiesiog atsipūsti.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {facts.map((f, i) => (
            <div key={f.title} className="cosmic-border p-8 reveal group transition-all duration-700"
              style={{background:"rgba(13,21,48,0.35)", transitionDelay:`${i*100}ms`}}>
              <div className="flex items-start gap-5">
                <span className="text-3xl shrink-0 mt-1" style={{color:f.color}}>{f.sym}</span>
                <div>
                  <h3 className="cinzel text-lg font-light text-[var(--star)] mb-1 group-hover:text-[var(--gold)] transition-colors duration-400">
                    {f.title}
                  </h3>
                  <span className="mono text-[9px] italic tracking-wider mb-4 block" style={{color:f.color, opacity:0.7}}>
                    {f.latin}
                  </span>
                  <p className="text-sm font-light text-[var(--mist)] leading-relaxed">{f.text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
