/** Newspaper-style footer */
export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer style={{ background: 'var(--ink)', color: 'var(--paper)', padding: '0' }} aria-label="Stopka strony">
      {/* Main footer */}
      <div className="grid-footer-main">
        <div>
          <p className="text-caption" style={{
            letterSpacing: '0.25em',
            color: 'var(--gold)',
            margin: 0,
          }}>
            ★ VOL. III · NO. CCLVII ★
          </p>
        </div>

        <div style={{ textAlign: 'center' }}>
          <p className="text-display" style={{
            fontWeight: 700,
            fontSize: '1.3rem',
            letterSpacing: '0.1em',
            color: 'var(--paper)',
            margin: '0 0 0.25rem',
            textShadow: 'var(--ink-bleed)',
          }}>
            BARBER SHOP MONIKA MAŁEK
          </p>
          <p className="text-script" style={{
            fontSize: '1.2rem',
            color: 'var(--red)',
            margin: 0,
          }}>
            — le journal du barbier —
          </p>
        </div>

        <div style={{ textAlign: 'right' }}>
          <p className="text-caption" style={{
            letterSpacing: '0.25em',
            color: 'var(--gold)',
            margin: 0,
          }}>
            ★ IMPRIMÉ À TYCHÓW NOWY ★
          </p>
        </div>
      </div>

      {/* Stats bar */}
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        gap: '3rem',
        padding: '1rem 2rem',
        borderBottom: '1px solid var(--ink-lt)',
        flexWrap: 'wrap',
      }} aria-label="Statystyki salonu">
        {[
          { val: 'VI', label: 'Lat' },
          { val: 'III', label: 'Mistrzów' },
          { val: '4.8', label: 'Ocena' },
          { val: '1×1', label: 'Obsługa' },
        ].map(({ val, label }) => (
          <div key={label} style={{ textAlign: 'center' }}>
            <span className="text-numeral" style={{ fontSize: '1.4rem', color: 'var(--gold)' }}>{val}</span>
            <span className="text-caption" style={{ letterSpacing: '0.2em', display: 'block' }}>{label}</span>
          </div>
        ))}
      </div>

      {/* Copyright */}
      <div style={{
        textAlign: 'center',
        padding: '0.75rem 2rem',
        fontFamily: 'Cinzel, serif',
        fontSize: '0.55rem',
        letterSpacing: '0.2em',
        color: 'var(--ink-fade)',
      }}>
        © {year} BARBER SHOP MONIKA MAŁEK · TYCHÓW NOWY 137 ·{' '}
        <a href="tel:663156807" className="tel-link" style={{ color: 'var(--ink-fade)' }} aria-label="Zadzwoń: 663 156 807">
          TEL. 663 156 807
        </a>
      </div>
    </footer>
  )
}
