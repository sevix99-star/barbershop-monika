import { useFadeIn } from '../hooks/useFadeIn.js'

/** About section — one-person salon story, Monika's personality */
export default function AboutSection() {
  const fadeRef = useFadeIn()

  return (
    <section
      ref={fadeRef}
      id="o-nas"
      aria-labelledby="about-heading"
      className="section-padding fade-in-section"
      style={{ background: 'var(--paper-dk)', borderBottom: '2px solid var(--ink)' }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        {/* Header — Wanted style */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <p className="text-eyebrow" style={{ letterSpacing: '0.4em' }}>
            ★ ★ POSZUKIWANA ★ ★
          </p>
          <h2 id="about-heading" className="text-section-title">
            MONIKA MAŁEK
          </h2>
          <p className="text-script" style={{ fontSize: '1.2rem', color: 'var(--red)', margin: '0.25rem 0 0.75rem' }}>
            za najlepsze strzyżenie w promieniu 30 km
          </p>
          <hr className="rule-double" style={{ maxWidth: '300px', margin: '0.75rem auto' }} />
        </div>

        {/* Editorial columns */}
        <div className="grid-about">

          {/* Wanted Poster portrait */}
          <div className="wanted-poster">
            <p className="text-caption" style={{ letterSpacing: '0.35em', fontSize: '0.65rem', marginBottom: '0.5rem' }}>
              REWARD — NAGRODA
            </p>
            <div style={{
              width: '120px',
              height: '140px',
              border: '3px solid var(--ink)',
              borderRadius: '2px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'var(--paper-dk)',
              marginBottom: '0.75rem',
              fontSize: '3rem',
            }} aria-hidden="true">
              ✂
            </div>
            <p className="font-numeral" style={{
              fontSize: '2rem',
              fontWeight: 900,
              color: 'var(--red)',
              margin: '0 0 0.1rem',
              lineHeight: 1,
            }}>
              50 ZŁ
            </p>
            <p className="text-caption" style={{ letterSpacing: '0.15em', margin: '0 0 0.75rem', fontSize: '0.65rem' }}>
              ZA PIERWSZE STRZYŻENIE
            </p>
            <div style={{ width: '100%', borderTop: '1px solid var(--ink-lt)', paddingTop: '0.75rem' }}>
              <p className="text-caption" style={{ letterSpacing: '0.2em', marginBottom: '0.2rem', fontSize: '0.6rem' }}>
                OSTATNIO WIDZIANA
              </p>
              <p className="text-body-sm" style={{ color: 'var(--ink)', margin: 0, fontWeight: 700, letterSpacing: '0.05em' }}>
                TYCHÓW NOWY 137
              </p>
            </div>
          </div>

          {/* Column 1 — personal story */}
          <div style={{ padding: '2rem', background: 'var(--paper)' }}>
            <h3 className="text-subheading">
              Jednoosobowa Armia
            </h3>
            <p className="text-body" style={{ margin: '0 0 1rem' }}>
              Hej, tu Monika — właścicielka, fryzjerka, sprzątaczka i manager w jednym. Tak, naprawdę jeden człowiek. Barber Shop otworzyłam w 2023 roku z prostym planem: robić ludziom ładne głowy i przy tym nie wariować.
            </p>
            <p className="text-body-sm" style={{ fontStyle: 'italic', color: 'var(--ink-fade)', margin: '0 0 1rem' }}>
              Plan jakoś działa. Każdy klient dostaje tu sto procent mojej uwagi — bo innych pracowników po prostu nie ma.
            </p>
            <p className="text-body-sm" style={{ color: 'var(--ink-lt)', margin: 0 }}>
              Specjalizuję się w klasycznym barberstwie, goleniu brzytwą i udawaniu, że zaraz dokonam rewolucji w twoim wyglądzie. Spoiler: zazwyczaj tak jest.
            </p>
          </div>

          {/* Column 2 — kodeks zakładu */}
          <div style={{ padding: '2rem', background: 'var(--paper)' }}>
            <h3 className="text-subheading">
              Kodeks Zakładu
            </h3>
            <ul style={{ fontFamily: '"IM Fell English", serif', fontSize: '0.9rem', lineHeight: 1.75, color: 'var(--ink-lt)', margin: '0 0 1.5rem', padding: 0, listStyle: 'none' }}>
              {[
                'Brzytwą ci nie zetrę ucha (w granicach możliwości)',
                'Zawsze gorący ręcznik, nigdy zimny prysznic',
                'Nożyczki w rękach, nie w kieszeni',
                'Twoja broda — moje zasady',
              ].map((val) => (
                <li key={val} style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
                  <span style={{ color: 'var(--gold)', flexShrink: 0 }} aria-hidden="true">✦</span>
                  <span>{val}</span>
                </li>
              ))}
            </ul>
            <div style={{ borderTop: '1px solid var(--ink-lt)', paddingTop: '1rem' }}>
              <p className="text-caption" style={{ letterSpacing: '0.15em', margin: '0 0 0.25rem' }}>
                ADRES
              </p>
              <p className="text-body-sm" style={{ color: 'var(--ink)', margin: 0 }}>
                Tychów Nowy 137
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
