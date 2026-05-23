import MapSVG from './MapSVG.jsx'
import { useFadeIn } from '../hooks/useFadeIn.js'

/** Contact + map section */
export default function MapSection() {
  const fadeRef = useFadeIn()

  return (
    <section
      ref={fadeRef}
      id="kontakt"
      aria-labelledby="contact-heading"
      className="section-padding fade-in-section"
      style={{ background: 'var(--paper)', borderBottom: '2px solid var(--ink)' }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <p className="text-eyebrow">✦ ZNAJDŹ NAS ✦</p>
          <h2 id="contact-heading" className="text-section-title">
            KONTAKT
          </h2>
          <hr className="rule-double" style={{ maxWidth: '300px', margin: '1rem auto' }} />
        </div>

        <div className="grid-map">
          {/* Map */}
          <div style={{ border: '2px solid var(--ink)', borderRadius: '2px', overflow: 'hidden' }} aria-label="Mapa lokalizacji salonu">
            <MapSVG />
          </div>

          {/* Contact info */}
          <div>
            <div className="ad-box" style={{ marginBottom: '1.5rem' }}>
              <div className="ad-box-inner">
                <h3 className="text-display" style={{
                  fontWeight: 700,
                  fontSize: '1.1rem',
                  letterSpacing: '0.1em',
                  color: 'var(--ink)',
                  margin: '0 0 1rem',
                  textAlign: 'center',
                }}>
                  BARBER SHOP MONIKA MAŁEK
                </h3>

                <dl style={{ fontFamily: '"IM Fell English", serif', fontSize: '0.95rem', lineHeight: 2, margin: 0 }}>
                  {[
                    { label: 'Adres', value: 'Tychów Nowy 137' },
                    { label: 'Telefon', value: '663 156 807', href: 'tel:663156807' },
                    { label: 'Pn–Pt', value: '09:00 – 18:00' },
                    { label: 'Sobota', value: '09:00 – 14:00' },
                    { label: 'Niedziela', value: 'Zamknięte', red: true },
                  ].map(({ label, value, href, red }) => (
                    <div key={label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', borderBottom: '1px dotted var(--paper-dk)', paddingBottom: '0.25rem' }}>
                      <dt style={{ color: 'var(--ink-fade)', margin: 0 }}>{label}</dt>
                      <dd style={{ fontFamily: 'Cinzel, serif', fontSize: '0.8rem', letterSpacing: '0.05em', color: red ? 'var(--red)' : 'var(--ink)', margin: 0 }}>
                        {href ? (
                          <a href={href} className="tel-link" aria-label={`Zadzwoń: ${value}`}>{value}</a>
                        ) : value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <div style={{ textAlign: 'center' }}>
              <a
                href="tel:663156807"
                className="btn-vintage"
                style={{ display: 'inline-block', textDecoration: 'none', fontSize: '0.8rem' }}
                aria-label="Zadzwoń teraz pod numer 663 156 807"
              >
                ☎ ZADZWOŃ TERAZ
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
