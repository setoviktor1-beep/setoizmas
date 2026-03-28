const ev = [
  { nr:"I",   t:"Apie Žinutę",      txt:"Ir atėjo pas jį mokinys, susijaudinęs, ir tarė: &bdquo;Mokytojau, ji matė žinutę ir neatsakė." Ir Mokytojas užsimerkė, giliai įkvėpė, ir tarė: &bdquo;O tu atsakei sau?" Ir mokinys suprato." },
  { nr:"II",  t:"Apie Susirinkimą", txt:"Buvo sušauktas susirinkimas, kuris galėjo būti el. laiškas. Ir visi sėdėjo, ir kalbėjo, ir niekas nežinojo, kodėl jie ten. Ir Išmintingasis tarė: &bdquo;Ar tai mano reikalas?" Ir pamatęs, kad ne — išėjo viduje." },
  { nr:"III", t:"Apie Rytą",        txt:"Ir suskambo žadintuvas pirmą kartą — ir tai buvo tik pasiūlymas. Ir antrą — diskusija. Ir trečią — tik tada Setoistas atsimerkė, ne iš pareigos, o iš vidinio pasiruošimo." },
  { nr:"IV",  t:"Apie Problemas",   txt:"Atėjo diena sunki. Setoistas paklausė: &bdquo;Ar tai išsispręs savaime?" Atsakymas — taip. &bdquo;Ar mano nerimas padės?" Atsakymas — ne. Ir gulėjo ramiai." },
];

export default function Evangelijos() {
  return (
    <section id="evangelijos" className="py-32 px-6" style={{background:"rgba(8,13,26,0.8)"}}>
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-20 reveal">
          <p className="mono text-[10px] tracking-[0.5em] uppercase text-[var(--gold)] mb-5">Šventieji Raštai</p>
          <h2 className="cinzel text-5xl md:text-7xl font-light text-[var(--star)]">Evangelijos</h2>
          <div className="gold-line mt-6" />
        </div>

        <div className="space-y-14">
          {ev.map((e, i) => (
            <article key={e.nr} className="reveal border-t border-[rgba(196,169,107,0.1)] pt-10"
              style={{transitionDelay:`${i*100}ms`}}>
              <header className="flex items-baseline gap-5 mb-5">
                <span className="mono text-[10px] tracking-widest uppercase text-[var(--gold)]">EVANGELIJA {e.nr}</span>
                <h3 className="cinzel text-lg font-light italic text-[var(--mist)]">{e.t}</h3>
              </header>
              <blockquote>
                <p className="text-lg font-light italic leading-relaxed text-[rgba(168,184,208,0.8)]"
                  style={{fontFamily:"Raleway"}}>&bdquo;{e.txt}"</p>
              </blockquote>
            </article>
          ))}
        </div>

        <div className="mt-24 text-center reveal">
          <div className="cosmic-border p-12" style={{background:"rgba(13,21,48,0.4)"}}>
            <p className="mono text-[10px] tracking-[0.5em] uppercase text-[var(--gold)] mb-7">Šventoji Mantra</p>
            <p className="text-3xl md:text-4xl italic font-light leading-relaxed" style={{fontFamily:"Raleway"}}>
              &bdquo;Tai ne mano cirkas<br/>
              <span className="text-[var(--sage)]">ir ne mano beždžionės."</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
