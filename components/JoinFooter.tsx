export function JoinSection() {
  return (
    <section id="stok" className="py-32 px-6">
      <div className="max-w-3xl mx-auto text-center reveal">
        <p className="mono text-[10px] tracking-[0.5em] uppercase text-[var(--gold)] mb-6">Pradėk Kelionę</p>
        <h2 className="cinzel text-5xl md:text-6xl font-light text-[var(--star)] mb-6 leading-tight">
          Tapk Setoizmo<br/><span className="italic text-[var(--mist)]">Išpažinėju</span>
        </h2>
        <p className="text-sm font-light text-[var(--mist)] leading-relaxed mb-12 max-w-lg mx-auto">
          Nereikia registracijos, mokesčių ar susirinkimų.
          Pakanka tiesiog nuspręsti nestresuoti. Nuo šiol tu esi Setoistas.
        </p>

        <div className="cosmic-border p-10 mb-10 text-left" style={{background:"rgba(13,21,48,0.4)"}}>
          <p className="mono text-[10px] tracking-widest uppercase text-[var(--gold)] mb-8 text-center">
            Greitas Savęs Įvertinimas
          </p>
          {[
            "Ar šiandien sakei &bdquo;ne" be jokių paaiškinimų?",
            "Ar palikau bent vieną žinutę neskaitytos laisvai?",
            "Ar vengiau bent vienos dramos sąmoningai?",
            "Ar leidau sau nieko neveikti bent 10 minučių?",
          ].map((q, i) => (
            <div key={i} className="flex items-center gap-4 py-4 border-b border-[rgba(196,169,107,0.08)] last:border-0">
              <div className="w-4 h-4 border border-[rgba(196,169,107,0.3)] shrink-0" />
              <p className="text-sm font-light text-[var(--mist)]">{q}</p>
            </div>
          ))}
          <p className="mono text-[10px] text-[var(--gold)] mt-6 text-center">
            Jei pažymėjai bent vieną — šiandien buvai Setoistas.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="px-10 py-4 bg-[var(--gold)] text-[var(--void)] text-[10px] tracking-[0.3em] uppercase font-medium hover:bg-[var(--gold-pale)] transition-all duration-500">
            Esu pasiruošęs ¯\_(ツ)_/¯
          </button>
          <button className="px-10 py-4 border border-[rgba(196,169,107,0.3)] text-[var(--mist)] text-[10px] tracking-[0.3em] uppercase hover:border-[var(--gold)] hover:text-[var(--gold)] transition-all duration-500">
            Pagalvosiu rytoj
          </button>
        </div>
        <p className="mt-4 mono text-[9px] text-[rgba(168,184,208,0.3)] tracking-widest">* Abu atsakymai yra teisingi</p>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-[rgba(196,169,107,0.1)] py-12 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <p className="cinzel text-base text-[var(--star)]">Setoizmas</p>
          <p className="mono text-[10px] text-[var(--gold)] tracking-widest mt-1">Est. MMXXV · Ramybės ir Sąmoningo Pofigizmo Religija</p>
        </div>
        <p className="text-2xl text-[var(--gold)] opacity-40">¯\_(ツ)_/¯</p>
        <div className="text-right">
          <p className="mono text-[10px] text-[rgba(168,184,208,0.4)] tracking-wider">Jokių autorių teisių</p>
          <p className="mono text-[9px] text-[rgba(196,169,107,0.3)] mt-1">Pasiimk, naudok, gulėk ramiai</p>
        </div>
      </div>
    </footer>
  );
}
