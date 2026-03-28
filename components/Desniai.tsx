const laws = [
  { num:"01", name:"Šventasis &bdquo;Ai, bus gerai"",     tag:"Ramybė",  desc:"Panika niekada neišsprendė problemos — tik sugadino nuotaiką. Viskas galiausiai išsispręs." },
  { num:"02", name:"Nepersistengimo Principas",      tag:"Energija", desc:"Jei darbą gali padaryti rytoj, atidėk poryt. Minimalios pastangos — maksimalus dvasinis komfortas." },
  { num:"03", name:"Dramų Atsižadėjimas",            tag:"Apsauga",  desc:"Dalyvavimas svetimose dramose yra erezija. Oficialus atsakymas: &bdquo;Mhm, aišku."" },
  { num:"04", name:"Šventoji Asmeninė Erdvė",       tag:"Ribos",    desc:"Tavo ramybės zona neliečiama. Tavo &bdquo;ne" nereikalauja jokių paaiškinimų. &bdquo;Ne" yra pilnas sakinys." },
  { num:"05", name:"Meditacinis Horizontalumas",     tag:"Praktika", desc:"Kasdienis pagulėjimas — tiesiog egzistuojant, ne produktyviai — yra giliausia dvasinė praktika." },
];

export default function Desniai() {
  return (
    <section id="desniaj" className="py-32 px-6" style={{background:"rgba(8,13,26,0.8)"}}>
      <div className="max-w-5xl mx-auto">
        <div className="mb-20 reveal">
          <p className="mono text-[10px] tracking-[0.5em] uppercase text-[var(--gold)] mb-5">Penki Šventieji</p>
          <h2 className="cinzel text-5xl md:text-7xl font-light text-[var(--star)]">Setoizmo Dėsniai</h2>
        </div>

        <div>
          {laws.map((l, i) => (
            <div key={l.num} className="reveal border-t border-[rgba(196,169,107,0.1)] py-10 flex flex-col md:flex-row gap-6 md:gap-12 group
              hover:bg-[rgba(196,169,107,0.03)] -mx-6 px-6 transition-colors duration-500"
              style={{ transitionDelay: `${i * 80}ms` }}>
              <span className="cinzel text-5xl font-light text-[rgba(196,169,107,0.15)] group-hover:text-[var(--gold)] transition-colors duration-500 w-16 shrink-0">
                {l.num}
              </span>
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-4 mb-2">
                  <h3 className="cinzel text-xl font-light text-[var(--star)]">{l.name}</h3>
                  <span className="mono text-[9px] tracking-widest uppercase text-[var(--gold)] border border-[rgba(196,169,107,0.3)] px-2 py-0.5">
                    {l.tag}
                  </span>
                </div>
                <p className="text-sm font-light text-[var(--mist)] leading-relaxed max-w-xl">{l.desc}</p>
              </div>
              <span className="text-[rgba(196,169,107,0.2)] group-hover:text-[var(--gold)] group-hover:translate-x-1 transition-all duration-400 hidden md:block text-lg">→</span>
            </div>
          ))}
          <div className="border-t border-[rgba(196,169,107,0.1)]" />
        </div>

        {/* Sins */}
        <div className="mt-20 grid sm:grid-cols-3 gap-4 reveal">
          {[
            { l:"Mirtinos Nuodėmės",    c:"#B77658", items:["Hiperpersistengimas","Savanoriškas stresas","Lyginimasis su kitais"] },
            { l:"Paprastosios Nuodėmės", c:"#c4a96b", items:["Atsakyti be resursų","Įlįsti į svetimą dramą","Pažadėti &bdquo;tuoj pat""] },
            { l:"Atleidžiamos Silpnybės",c:"#7aad8f", items:["Susijaudinti ≤7 min.","Du snooze vietoje trijų","Trumpam pamiršti"] },
          ].map(b => (
            <div key={b.l} className="cosmic-border p-6" style={{background:"rgba(13,21,48,0.3)"}}>
              <p className="mono text-[9px] tracking-widest uppercase mb-5" style={{color:b.c}}>{b.l}</p>
              <ul className="space-y-3">
                {b.items.map(item => (
                  <li key={item} className="flex gap-3 text-xs font-light text-[var(--mist)]">
                    <span style={{color:b.c}}>·</span>{item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
