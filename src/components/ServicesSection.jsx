import { SERVICES } from './Engravings.jsx'
import { useFadeIn } from '../hooks/useFadeIn.js'

/** Newspaper-style services grid with ad boxes */
export default function ServicesSection() {
  const services = SERVICES()
  const fadeRef = useFadeIn()

  return (
    <section
      ref={fadeRef}
      id="usługi"
      aria-labelledby="services-heading"
      className="section-padding fade-in-section"
      style={{ background: 'var(--paper)', borderBottom: '2px solid var(--ink)' }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        {/* Section header */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <p className="text-eyebrow">✦ CENNIK ZABIEGÓW ✦</p>
          <h2 id="services-heading" className="text-section-title">
            NASZE USŁUGI
          </h2>
          <hr className="rule-double" style={{ maxWidth: '300px', margin: '1rem auto' }} />
        </div>

        {/* Services grid */}
        <div className="grid-services">
          {services.map(({ id, label, price, duration, Icon, description }, idx) => (
            <article
              key={id}
              className={`ad-box-frame ad-box-interactive ${idx % 2 === 0 ? 'clipping-tilt-l' : 'clipping-tilt-r'}`}
              aria-label={`${label}, ${price} złotych, ${duration} minut`}
            >
              <div style={{ textAlign: 'center' }}>
                {/* Icon */}
                <div style={{ color: 'var(--ink-lt)', marginBottom: '0.75rem' }} aria-hidden="true">
                  <Icon size={44} color="var(--ink-lt)" />
                </div>

                {/* Label */}
                <h3 className="text-display" style={{
                  fontWeight: 700,
                  fontSize: '1.2rem',
                  letterSpacing: '0.05em',
                  color: 'var(--ink)',
                  margin: '0 0 0.5rem',
                  textShadow: 'var(--ink-bleed)',
                }}>
                  {label.toUpperCase()}
                </h3>

                <p className="text-body-sm" style={{
                  fontStyle: 'italic',
                  color: 'var(--ink-fade)',
                  margin: '0 0 1rem',
                  lineHeight: 1.5,
                }}>
                  {description}
                </p>

                {/* Price / duration */}
                <div style={{
                  display: 'flex',
                  justifyContent: 'center',
                  gap: '1.5rem',
                  borderTop: '1px solid var(--ink-lt)',
                  paddingTop: '0.75rem',
                }}>
                  <div>
                    <span className="font-numeral text-3xl" style={{ color: 'var(--red)', lineHeight: 1 }}>
                      {price} zł
                    </span>
                    <p className="text-caption" style={{ letterSpacing: '0.2em', margin: '0.2rem 0 0' }}>
                      CENA
                    </p>
                  </div>
                  <div style={{ width: '1px', background: 'var(--ink-lt)' }} aria-hidden="true" />
                  <div>
                    <p className="text-numeral" style={{ fontSize: '1.5rem', color: 'var(--ink-lt)', margin: 0, lineHeight: 1 }}>
                      {duration}
                    </p>
                    <p className="text-caption" style={{ letterSpacing: '0.2em', margin: '0.2rem 0 0' }}>
                      MINUT
                    </p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
