export default function Pastorius() {
  return (
    <section id="pastorius" className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20 reveal">
          <p className="mono text-[10px] tracking-[0.5em] uppercase text-[var(--gold)] mb-5">Dvasinis Vadovas</p>
          <h2 className="cinzel text-5xl md:text-7xl font-light text-[var(--star)]">Vyriausiasis Pastorius</h2>
          <div className="gold-line mt-6" />
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Photo */}
          <div className="reveal flex justify-center">
            <div className="relative">
              {/* Glow rings behind photo */}
              <div className="absolute inset-0 rounded-full" style={{
                background: "radial-gradient(circle, rgba(196,169,107,0.15) 0%, transparent 70%)",
                transform: "scale(1.4)",
                filter: "blur(20px)"
              }} />
              {/* Pulse rings */}
              <div className="absolute inset-0 rounded-full border border-[rgba(196,169,107,0.2)] pulse-ring" />
              <div className="absolute inset-0 rounded-full border border-[rgba(196,169,107,0.1)] pulse-ring"
                style={{animationDelay:"1s"}} />

              {/* Photo frame */}
              <div className="relative w-72 h-96 md:w-80 md:h-[440px] overflow-hidden"
                style={{clipPath:"polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)"}}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="pastorius.png"
                  alt="Vyriausiasis Pastorius"
                  className="w-full h-full object-cover object-top"
                  style={{filter:"saturate(0.8) contrast(1.05)"}}
                />
                {/* Overlay */}
                <div className="absolute inset-0" style={{
                  background:"linear-gradient(to bottom, transparent 50%, rgba(5,6,15,0.6) 100%)"
                }} />
              </div>

              {/* Badge */}
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-[#05060f] border border-[rgba(196,169,107,0.4)] px-5 py-2 text-center whitespace-nowrap">
                <p className="cinzel text-xs text-[var(--gold)] tracking-wider">Sanctus Maximus</p>
              </div>
            </div>
          </div>

          {/* Text */}
          <div className="reveal space-y-6" style={{transitionDelay:"150ms"}}>
            <blockquote>
              <p className="text-2xl md:text-3xl italic font-light text-[var(--mist)] leading-relaxed"
                style={{fontFamily:"Raleway"}}>
                &bdquo;Žmonija tūkstančius metų ieškojo atsakymų danguje.
                <span className="text-[var(--gold)]"> Aš jų ieškojau ant sofos — ir radau."</span>
              </p>
            </blockquote>

            <div className="border-l-2 border-[rgba(196,169,107,0.3)] pl-6 space-y-4">
              <p className="text-sm font-light text-[var(--mist)] leading-relaxed">
                Vyriausiasis Pastorius — Setoizmo religijos įkūrėjas ir pirmasis Šventasis Horizontalumo žemėje.
                Dešimtmečius tyrinėjo pasaulio filosofines tradicijas prieš atrandant pagrindinę tiesą:
                <em className="text-[var(--gold)]"> visos jos per daug stengiasi.</em>
              </p>
              <p className="text-sm font-light text-[var(--mist)] leading-relaxed">
                Jo dvasinis pažadinimas įvyko trečiojo snooze metu 2025-aisiais, kai jis suvokė,
                kad ramybė nėra tikslas — ji yra pradinė ir galutinė būsena.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-4">
              {[
                { n:"∞", l:"Snooze patirtis" },
                { n:"0", l:"Streso dienų" },
                { n:"I", l:"Nuodėmė (atleista)" },
              ].map(s => (
                <div key={s.l} className="text-center cosmic-border p-4" style={{background:"rgba(13,21,48,0.3)"}}>
                  <p className="cinzel text-2xl text-[var(--gold)] mb-1">{s.n}</p>
                  <p className="mono text-[9px] tracking-widest uppercase text-[var(--mist)] opacity-60">{s.l}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
