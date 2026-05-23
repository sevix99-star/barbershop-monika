import { useFadeIn } from '../hooks/useFadeIn.js'
import { SERVICES } from './Engravings.jsx'

/** Full-width newspaper front page hero — 2-column layout */
export default function Hero() {
  const fadeRef = useFadeIn()
  const topServices = SERVICES().slice(0, 3)

  return (
    <section
      ref={fadeRef}
      id="main-content"
      aria-labelledby="hero-heading"
      className="py-8 px-8 fade-in-section"
      style={{ background: 'var(--paper)', borderBottom: '2px solid var(--ink)' }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Newspaper front-page masthead */}
        <div className="newspaper-masthead">
          <p className="newspaper-masthead-title">Kurier Barbierski</p>
          <p className="newspaper-masthead-meta">
            Tychów Nowy · Rok MMXXIII · Jedyny Zakład w Okolicy · Cena: Twój Wygląd
          </p>
        </div>

        <div className="grid-hero-new">

          {/* Left column — title, script, CTA */}
          <div>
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
              margin: '0 0 1.25rem',
            }}>
              tradycja od 2023 roku
            </p>
            <div className="ad-box" style={{ display: 'inline-block', padding: '0.5rem' }}>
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

          {/* Right column — mini service ads */}
          <div>
            {topServices.map(({ id, label, price, duration }) => (
              <div key={id} className="ad-box-frame" style={{ marginBottom: '0.75rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <p className="text-caption" style={{ letterSpacing: '0.2em', margin: '0 0 0.25rem' }}>
                      OFERTA
                    </p>
                    <h3 className="text-display" style={{
                      fontWeight: 700,
                      fontSize: '0.95rem',
                      letterSpacing: '0.05em',
                      color: 'var(--ink)',
                      margin: 0,
                      textShadow: 'var(--ink-bleed)',
                    }}>
                      {label.toUpperCase()}
                    </h3>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span className="font-numeral text-3xl" style={{ color: 'var(--red)', lineHeight: 1 }}>
                      {price} zł
                    </span>
                    <p className="text-caption" style={{ letterSpacing: '0.15em', margin: '0.15rem 0 0' }}>
                      {duration} MIN
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}
