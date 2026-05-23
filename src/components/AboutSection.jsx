import { useFadeIn } from '../hooks/useFadeIn.js'

/** About section in newspaper editorial style */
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

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <p className="text-eyebrow">✦ NASZA HISTORIA ✦</p>
          <h2 id="about-heading" className="text-section-title">
            O BARBER SHOP
          </h2>
          <hr className="rule-double" style={{ maxWidth: '300px', margin: '1rem auto' }} />
        </div>

        {/* Editorial columns */}
        <div className="grid-about">
          {/* Portrait box */}
          <div style={{
            padding: '2rem',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'var(--paper)',
          }}>
            <div style={{
              width: '120px',
              height: '120px',
              border: '3px solid var(--ink)',
              borderRadius: '2px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'var(--paper-dk)',
              marginBottom: '1rem',
              fontSize: '3rem',
            }} aria-hidden="true">
              ✂
            </div>
            <p className="text-display" style={{
              fontWeight: 700,
              fontSize: '1rem',
              letterSpacing: '0.1em',
              color: 'var(--ink)',
              margin: '0 0 0.25rem',
              textAlign: 'center',
            }}>
              MONIKA MAŁEK
            </p>
            <p className="text-script" style={{
              fontSize: '1.1rem',
              color: 'var(--red)',
              margin: 0,
              textAlign: 'center',
            }}>
              Mistrz Fryzjerstwa
            </p>
          </div>

          {/* Text col 1 */}
          <div style={{ padding: '2rem', background: 'var(--paper)' }}>
            <h3 className="text-subheading">
              Rzemiosło z pasją
            </h3>
            <p className="text-body" style={{ margin: '0 0 1rem' }}>
              Barber Shop Monika Małek to miejsce, gdzie tradycyjne fryzjerstwo spotyka się z nowoczesnym stylem. Od 2023 roku obsługujemy klientów w sercu Tychów Nowy.
            </p>
            <p className="text-body-sm" style={{ fontStyle: 'italic', color: 'var(--ink-fade)', margin: 0 }}>
              Każdy klient jest dla nas wyjątkowy — dlatego poświęcamy mu całą naszą uwagę i rzemieślnicze umiejętności.
            </p>
          </div>

          {/* Text col 2 */}
          <div style={{ padding: '2rem', background: 'var(--paper)' }}>
            <h3 className="text-subheading">
              Nasze wartości
            </h3>
            <ul style={{ fontFamily: '"IM Fell English", serif', fontSize: '0.9rem', lineHeight: 1.75, color: 'var(--ink-lt)', margin: 0, padding: 0, listStyle: 'none' }}>
              {[
                'Precyzja i dbałość o każdy detal',
                'Tradycyjne techniki, nowoczesny styl',
                'Indywidualne podejście do klienta',
                'Profesjonalne narzędzia i produkty',
              ].map((val) => (
                <li key={val} style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
                  <span style={{ color: 'var(--gold)', flexShrink: 0 }} aria-hidden="true">✦</span>
                  <span>{val}</span>
                </li>
              ))}
            </ul>
            <div style={{
              marginTop: '1.5rem',
              borderTop: '1px solid var(--ink-lt)',
              paddingTop: '1rem',
            }}>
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
