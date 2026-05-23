import { useState, useEffect } from 'react'
import { format } from 'date-fns'
import { useBookings } from '../hooks/useBookings.js'

const PASSWORD = 'monika2024'

export default function AdminPanel() {
  const [authed, setAuthed] = useState(false)
  const [pw, setPw] = useState('')
  const [pwErr, setPwErr] = useState(false)
  const [sortField, setSortField] = useState('date')
  const [sortDir, setSortDir] = useState('desc')

  const { bookings, cancelBooking, exportAsJSON, exportAsCSV, refresh } = useBookings()

  useEffect(() => { refresh() }, [refresh])

  const handleLogin = (e) => {
    e.preventDefault()
    if (pw === PASSWORD) { setAuthed(true); setPwErr(false) }
    else { setPwErr(true) }
  }

  const sorted = [...bookings].sort((a, b) => {
    const va = a[sortField] || ''
    const vb = b[sortField] || ''
    return sortDir === 'asc' ? va.localeCompare(vb) : vb.localeCompare(va)
  })

  const totalRevenue = bookings.reduce((sum, b) => sum + (b.price || 0), 0)

  const toggleSort = (field) => {
    if (sortField === field) setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    else { setSortField(field); setSortDir('desc') }
  }

  const SortBtn = ({ field, label }) => (
    <button
      type="button"
      className="sort-btn"
      onClick={() => toggleSort(field)}
      aria-label={`Sortuj według: ${label}${sortField === field ? `, kolejność ${sortDir === 'asc' ? 'rosnąca' : 'malejąca'}` : ''}`}
    >
      {label}
      {sortField === field && <span style={{ opacity: 0.7 }} aria-hidden="true">{sortDir === 'asc' ? '↑' : '↓'}</span>}
    </button>
  )

  if (!authed) {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'var(--paper)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
      }}>
        <div style={{ width: '100%', maxWidth: '360px' }}>
          <div className="ad-box">
            <div className="ad-box-inner" style={{ textAlign: 'center' }}>
              <p className="text-eyebrow">✦ PANEL ADMINISTRATORA ✦</p>
              <h1 className="text-display" style={{
                fontWeight: 900,
                fontSize: '1.5rem',
                letterSpacing: '0.1em',
                color: 'var(--ink)',
                textShadow: 'var(--ink-bleed)',
                margin: '0 0 0.5rem',
              }}>
                BARBER SHOP
              </h1>
              <p className="text-script" style={{ fontSize: '1.2rem', color: 'var(--red)', margin: '0 0 2rem' }}>
                Monika Małek
              </p>

              <form onSubmit={handleLogin} aria-label="Logowanie do panelu administratora">
                <label htmlFor="admin-password" style={{ fontFamily: 'Cinzel, serif', fontSize: '0.6rem', letterSpacing: '0.2em', color: 'var(--ink-fade)', display: 'block', marginBottom: '0.35rem', textAlign: 'left' }}>
                  HASŁO DOSTĘPU
                </label>
                <input
                  id="admin-password"
                  type="password"
                  className="input-vintage"
                  value={pw}
                  onChange={e => { setPw(e.target.value); setPwErr(false) }}
                  placeholder="••••••••••"
                  style={{ marginBottom: pwErr ? '0.25rem' : '1.25rem' }}
                  aria-invalid={pwErr ? 'true' : undefined}
                  aria-describedby={pwErr ? 'admin-password-error' : undefined}
                  autoComplete="current-password"
                />
                {pwErr && (
                  <p id="admin-password-error" role="alert" style={{ fontFamily: '"IM Fell English", serif', fontStyle: 'italic', fontSize: '0.8rem', color: 'var(--red)', margin: '0.25rem 0 1rem', textAlign: 'left' }}>
                    Nieprawidłowe hasło
                  </p>
                )}
                <button type="submit" className="btn-vintage" style={{ width: '100%', fontSize: '0.8rem' }}>
                  ZALOGUJ
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--paper)', padding: '2rem' }}>
      {/* Header */}
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          borderBottom: '3px double var(--ink)', paddingBottom: '1rem', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem',
        }}>
          <div>
            <p className="text-caption" style={{ letterSpacing: '0.3em', color: 'var(--gold)', margin: '0 0 0.25rem' }}>
              ✦ PANEL ADMINISTRATORA ✦
            </p>
            <h1 className="text-section-title" style={{ fontSize: '1.8rem' }}>
              BARBER SHOP MONIKA MAŁEK
            </h1>
          </div>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <button type="button" className="btn-ghost" onClick={exportAsJSON} style={{ fontSize: '0.75rem' }} aria-label="Eksportuj rezerwacje jako JSON">
              ↓ JSON
            </button>
            <button type="button" className="btn-ghost" onClick={exportAsCSV} style={{ fontSize: '0.75rem' }} aria-label="Eksportuj rezerwacje jako CSV">
              ↓ CSV
            </button>
            <button type="button" className="btn-ghost" onClick={() => window.location.href = '/'} style={{ fontSize: '0.75rem' }} aria-label="Wróć na stronę główną">
              ← Strona główna
            </button>
          </div>
        </div>

        {/* Stats */}
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '1rem', marginBottom: '2rem',
        }} aria-label="Statystyki rezerwacji">
          {[
            { label: 'Wszystkich rezerwacji', val: bookings.length, accent: false },
            { label: 'Szacowany przychód', val: `${totalRevenue} zł`, accent: true },
            { label: 'Dziś rezerwacje', val: bookings.filter(b => b.date === format(new Date(), 'yyyy-MM-dd')).length, accent: false },
          ].map(({ label, val, accent }) => (
            <div key={label} className="ad-box" style={{ textAlign: 'center' }}>
              <p className="text-numeral" style={{ fontSize: '2rem', color: accent ? 'var(--red)' : 'var(--ink)', margin: '0 0 0.25rem', lineHeight: 1 }}>
                {val}
              </p>
              <p className="text-caption" style={{ letterSpacing: '0.15em', margin: 0, textTransform: 'uppercase' }}>
                {label}
              </p>
            </div>
          ))}
        </div>

        {/* Bookings table */}
        {bookings.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem', border: '1px dashed var(--ink-lt)', borderRadius: '2px', color: 'var(--ink-fade)', fontFamily: '"IM Fell English", serif', fontStyle: 'italic' }} role="status">
            Brak rezerwacji
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: '"IM Fell English", serif', fontSize: '0.9rem' }} aria-label="Lista rezerwacji">
              <thead>
                <tr style={{ background: 'var(--ink)', color: 'var(--paper)' }}>
                  {[
                    { f: 'date', l: 'Data' },
                    { f: 'time', l: 'Godzina' },
                    { f: 'service', l: 'Usługa' },
                    { f: 'name', l: 'Imię' },
                    { f: 'phone', l: 'Telefon' },
                    { f: 'email', l: 'E-mail' },
                    { f: 'notes', l: 'Uwagi' },
                    { f: null, l: 'Akcja' },
                  ].map(({ f, l }) => (
                    <th key={l} scope="col" style={{
                      padding: '0.75rem 1rem', textAlign: 'left',
                      fontFamily: 'Cinzel, serif', fontSize: '0.6rem', letterSpacing: '0.15em',
                      fontWeight: 700, borderRight: '1px solid var(--ink-lt)',
                    }}>
                      {f ? <SortBtn field={f} label={l} /> : l}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {sorted.map((b, i) => (
                  <tr key={b.id} style={{ background: i % 2 === 0 ? 'var(--paper)' : 'var(--paper-dk)', borderBottom: '1px solid var(--ink-lt)' }}>
                    <td style={{ padding: '0.6rem 1rem', fontFamily: 'Cinzel, serif', fontSize: '0.8rem', whiteSpace: 'nowrap' }}>{b.date}</td>
                    <td style={{ padding: '0.6rem 1rem', fontFamily: 'Cinzel, serif', fontSize: '0.8rem', whiteSpace: 'nowrap' }}>{b.time}</td>
                    <td style={{ padding: '0.6rem 1rem' }}>{b.service}</td>
                    <td style={{ padding: '0.6rem 1rem', whiteSpace: 'nowrap' }}>{b.name}</td>
                    <td style={{ padding: '0.6rem 1rem', whiteSpace: 'nowrap' }}>
                      <a href={`tel:${b.phone}`} className="tel-link" aria-label={`Zadzwoń do ${b.name}: ${b.phone}`}>{b.phone}</a>
                    </td>
                    <td style={{ padding: '0.6rem 1rem' }}>{b.email || '—'}</td>
                    <td style={{ padding: '0.6rem 1rem', maxWidth: '160px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {b.notes || '—'}
                    </td>
                    <td style={{ padding: '0.6rem 1rem' }}>
                      <button
                        type="button"
                        className="btn-cancel"
                        onClick={() => { if (window.confirm(`Anulować rezerwację ${b.name}?`)) cancelBooking(b.id) }}
                        aria-label={`Anuluj rezerwację klienta ${b.name}`}
                      >
                        Anuluj
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
