const morning = [
  { t:"06:00", txt:"Žadintuvas. Pirmas snooze. Tai ne kapituliacija — tai įžanga." },
  { t:"06:09", txt:"Antras snooze. Gilesnė meditacija." },
  { t:"06:18", txt:"Trečias snooze. Kulminacija." },
  { t:"06:27", txt:"Pabudimas. Lėtas. Be kaltės. Be plano." },
  { t:"06:30", txt:"Tyla. Jokių telefonų. Tiesiog egzistavimas." },
];
const daily = [
  { icon:"☀", t:"Rytinis Apsivalymas",    txt:"Prieš atidarant telefoną: &bdquo;Ar man reikia žinoti tai, kas ten?" Dažniausiai — ne." },
  { icon:"🍵", t:"Pietų Kontempliacija",   txt:"Valgyti ramiai, be ekrano, be sprendimų. Tik maistas ir buvimas." },
  { icon:"⚖", t:"Popietinis Filtras",      txt:"Kiekvienai užduočiai: &bdquo;Ar tai mano reikalas? Ar tai reikia dabar?" Eliminuoti atitinkamai." },
  { icon:"🌙", t:"Vakarinis Išjungimas",   txt:"20:00 — oficialus pasaulio gelbėjimo atidėjimas. Uždaryti viską ir pasakyti &bdquo;rytoj" be kaltės." },
  { icon:"📱", t:"Šventasis &bdquo;Seen"",       txt:"Perskaityti žinutę ir atrašyti tik tada, kai tam yra vidinių resursų. Arba niekada." },
  { icon:"🛋", t:"Didysis Horizontalumas", txt:"Savaitinis ritualas: visiškai nenaudinga veikla. Ne poilsis. Tiesiog buvimas." },
];

export default function Ritualai() {
  return (
    <section id="ritualai" className="py-32 px-6" style={{background:"rgba(8,13,26,0.6)"}}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20 reveal">
          <p className="mono text-[10px] tracking-[0.5em] uppercase text-[var(--gold)] mb-5">Kasdienė Praktika</p>
          <h2 className="cinzel text-5xl md:text-7xl font-light text-[var(--star)]">Ritualai</h2>
          <div className="gold-line mt-6" />
        </div>

        {/* Morning */}
        <div className="mb-20 reveal">
          <div className="flex items-baseline gap-6 mb-10">
            <h3 className="cinzel text-2xl font-light text-[var(--star)]">Rytinė Liturgija</h3>
            <span className="mono text-[10px] tracking-widest uppercase text-[var(--gold)] opacity-60">Neprivaloma · Pageidautina</span>
          </div>
          <div className="border-l border-[rgba(196,169,107,0.2)] pl-8 space-y-7">
            {morning.map((m, i) => (
              <div key={m.t} className="flex gap-8 reveal" style={{transitionDelay:`${i*80}ms`}}>
                <span className="mono text-xs text-[var(--gold)] shrink-0 mt-0.5">{m.t}</span>
                <p className="text-sm font-light text-[var(--mist)] leading-relaxed">{m.txt}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {daily.map((r, i) => (
            <div key={r.t} className="cosmic-border p-8 reveal group transition-all duration-500"
              style={{background:"rgba(13,21,48,0.35)", transitionDelay:`${i*80}ms`}}>
              <span className="text-3xl block mb-4">{r.icon}</span>
              <h4 className="cinzel text-lg font-light text-[var(--star)] mb-3 group-hover:text-[var(--gold)] transition-colors duration-400">{r.t}</h4>
              <p className="text-xs font-light text-[var(--mist)] leading-relaxed">{r.txt}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
