import { useFadeIn } from '../hooks/useFadeIn.js'

/** Full-width newspaper front page hero */
export default function Hero() {
  const fadeRef = useFadeIn()

  return (
    <section
      ref={fadeRef}
      id="main-content"
      aria-labelledby="hero-heading"
      className="section-padding fade-in-section"
      style={{ background: 'var(--paper)', borderBottom: '2px solid var(--ink)' }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        {/* Big headline row */}
        <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
          <h2
            id="hero-heading"
            style={{
              fontFamily: '"Big Shoulders Display", sans-serif',
              fontWeight: 900,
              fontSize: 'clamp(2rem, 6vw, 4rem)',
              lineHeight: 1.05,
              color: 'var(--ink)',
              textShadow: 'var(--ink-bleed)',
              margin: '0 0 0.5rem',
              textTransform: 'uppercase',
              letterSpacing: '0.03em',
            }}
          >
            Sztuka Prawdziwego<br />
            <span style={{ color: 'var(--red)' }}>Fryzjerstwa</span>
          </h2>
          <p className="text-script" style={{
            fontSize: 'clamp(1.4rem, 3.5vw, 2.2rem)',
            color: 'var(--gold)',
            margin: 0,
          }}>
            tradycja od 2023 roku
          </p>
        </div>

        <hr className="rule-double" />

        {/* 3-column newspaper layout */}
        <div className="grid-hero">
          {/* Col 1 */}
          <div style={{ padding: '1.5rem' }}>
            <h3 className="text-subheading" style={{ letterSpacing: '0.3em', margin: '0 0 0.75rem' }}>
              Mistrzostwo Rzemiosła
            </h3>
            <p className="text-body" style={{ margin: 0 }}>
              W naszym zakładzie każde cięcie to dzieło sztuki. Łączymy klasyczne techniki z nowoczesną precyzją, by każdy klient wychodził z uczuciem doskonałości.
            </p>
          </div>

          {/* Col 2 — main visual placeholder */}
          <div style={{
            padding: '1.5rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '200px',
          }}>
            <div style={{
              border: '2px solid var(--ink)',
              borderRadius: '2px',
              padding: '2rem',
              textAlign: 'center',
              background: 'var(--paper-dk)',
              width: '100%',
            }}>
              <p className="text-numeral" style={{
                fontSize: 'clamp(2.5rem, 10vw, 4rem)',
                color: 'var(--ink)',
                margin: '0 0 0.5rem',
                lineHeight: 1,
              }} aria-hidden="true">✂</p>
              <p className="text-caption" style={{ color: 'var(--gold)', letterSpacing: '0.25em', margin: 0 }}>
                TYCHÓW NOWY 137
              </p>
            </div>
          </div>

          {/* Col 3 */}
          <div style={{ padding: '1.5rem' }}>
            <h3 className="text-subheading" style={{ letterSpacing: '0.3em', margin: '0 0 0.75rem' }}>
              Godziny Przyjęć
            </h3>
            <div className="text-body-sm" style={{ lineHeight: 2 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Pn – Pt</span><span style={{ fontFamily: 'Cinzel, serif', color: 'var(--ink)' }}>09:00 – 18:00</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Sobota</span><span style={{ fontFamily: 'Cinzel, serif', color: 'var(--ink)' }}>09:00 – 14:00</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--red)' }}>
                <span style={{ fontStyle: 'italic' }}>Niedziela</span><span style={{ fontFamily: 'Cinzel, serif', fontStyle: 'italic' }}>Zamknięte</span>
              </div>
              <div style={{ marginTop: '0.75rem', borderTop: '1px solid var(--ink-lt)', paddingTop: '0.75rem' }}>
                <p style={{ margin: 0, fontStyle: 'italic', fontSize: '0.85rem' }}>
                  <a href="tel:663156807" className="tel-link" aria-label="Zadzwoń: 663 156 807">☎ 663 156 807</a>
                </p>
              </div>
            </div>
          </div>
        </div>

        <hr className="rule-double" />

        {/* Stats row */}
        <div
          className="hero-stats"
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '3rem',
            padding: '1rem 0',
            flexWrap: 'wrap',
          }}
          aria-label="Statystyki salonu"
        >
          {[
            { num: 'VI', label: 'Lat doświadczenia' },
            { num: 'III', label: 'Mistrzów rzemiosła' },
            { num: '4.8', label: 'Ocena Google' },
            { num: '1×1', label: 'Indywidualna obsługa' },
          ].map(({ num, label }) => (
            <div key={label} style={{ textAlign: 'center' }}>
              <p className="text-numeral" style={{
                fontSize: 'clamp(1.5rem, 5vw, 2rem)',
                color: 'var(--ink)',
                margin: '0',
                lineHeight: 1,
                textShadow: 'var(--ink-bleed)',
              }}>{num}</p>
              <p className="text-caption" style={{
                letterSpacing: '0.2em',
                margin: '0.25rem 0 0',
                textTransform: 'uppercase',
              }}>{label}</p>
            </div>
          ))}
        </div>

        <hr className="rule-single" />

        {/* CTA */}
        <div style={{ textAlign: 'center', padding: '1.5rem 0 0.5rem' }}>
          <button
            className="btn-vintage"
            onClick={() => document.getElementById('rezerwacja')?.scrollIntoView({ behavior: 'smooth' })}
            style={{ fontSize: '0.85rem' }}
            aria-label="Przejdź do formularza rezerwacji wizyty"
          >
            ★ ZAREZERWUJ WYBRANY ZABIEG ★
          </button>
        </div>
      </div>
    </section>
  )
}
