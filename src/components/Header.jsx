/** Newspaper masthead header */
export default function Header() {
  const today = new Date()
  const dateStr = today.toLocaleDateString('pl-PL', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })

  const navItems = [
    { label: 'USŁUGI', href: '#usługi' },
    { label: 'O NAS', href: '#o-nas' },
    { label: 'REZERWACJA', href: '#rezerwacja' },
    { label: 'KONTAKT', href: '#kontakt' },
  ]

  return (
    <header style={{ background: 'var(--paper)', borderBottom: '4px solid var(--ink)', paddingBottom: '0' }}>
      {/* Top info bar */}
      <div
        className="header-top-bar"
        style={{
          background: 'var(--ink)',
          color: 'var(--paper)',
          fontFamily: 'Cinzel, serif',
          fontSize: '0.65rem',
          letterSpacing: '0.2em',
          padding: '0.3rem 2rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <span>TYCHÓW NOWY 137</span>
        <a href="tel:663156807" className="tel-link" style={{ color: 'var(--paper)' }} aria-label="Zadzwoń: 663 156 807">
          ☎ 663 156 807
        </a>
        <span style={{ textTransform: 'capitalize' }}>{dateStr}</span>
      </div>

      {/* Masthead */}
      <div className="header-masthead" style={{ padding: '1.5rem 2rem 0', textAlign: 'center' }}>
        <div style={{ borderTop: '3px double var(--ink)', paddingTop: '1rem' }}>
          <p className="text-eyebrow" style={{ textShadow: 'var(--ink-bleed)' }}>
            ✦ SALON FRYZJERSKI ✦
          </p>

          <h1 style={{
            fontFamily: '"Big Shoulders Display", sans-serif',
            fontWeight: 900,
            fontSize: 'clamp(2rem, 8vw, 5rem)',
            letterSpacing: '0.05em',
            lineHeight: 1,
            margin: '0.25rem 0',
            color: 'var(--ink)',
            textShadow: 'var(--ink-bleed)',
          }}>
            MONIKA MAŁEK
          </h1>

          <p className="text-script" style={{
            fontSize: 'clamp(1.2rem, 3vw, 1.8rem)',
            color: 'var(--red)',
            margin: '0.25rem 0 0.75rem',
          }}>
            — le journal du barbier —
          </p>

          <div style={{ borderBottom: '3px double var(--ink)', paddingBottom: '1rem' }}>
            <div
              className="header-meta-row"
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontFamily: 'Cinzel, serif',
                fontSize: '0.65rem',
                letterSpacing: '0.15em',
                color: 'var(--ink-lt)',
              }}
            >
              <span>EST. MMXXIII</span>
              <span style={{ color: 'var(--gold)' }}>✦ SZTUKA FRYZJERSTWA ✦</span>
              <span>VOL. VI · NO. III</span>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav
          className="nav-main"
          aria-label="Nawigacja główna"
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '2.5rem',
            padding: '0.6rem 0',
            fontFamily: 'Cinzel, serif',
            fontSize: '0.7rem',
            letterSpacing: '0.2em',
            borderBottom: '1px solid var(--ink-lt)',
          }}
        >
          {navItems.map(item => (
            <a
              key={item.label}
              href={item.href}
              className="nav-link"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
