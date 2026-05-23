import { useState } from 'react'
import { format } from 'date-fns'
import Toast from '../Toast.jsx'

const PL_PHONE = /^(\+48)?[\s-]?[0-9]{3}[\s-]?[0-9]{3}[\s-]?[0-9]{3}$/

/**
 * @param {{ service: object, date: Date, time: string, onSubmit: function, onBack: function }} props
 */
export default function BookingForm({ service, date, time, onSubmit, onBack }) {
  const [form, setForm] = useState({ name: '', phone: '', email: '', notes: '' })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [booking, setBooking] = useState(null)
  const [showToast, setShowToast] = useState(false)

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Imię i nazwisko jest wymagane'
    if (!form.phone.trim()) e.phone = 'Numer telefonu jest wymagany'
    else if (!PL_PHONE.test(form.phone.replace(/\s/g, ''))) e.phone = 'Podaj prawidłowy numer telefonu (PL)'
    return e
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    const entry = onSubmit({
      service: service.label,
      serviceId: service.id,
      price: service.price,
      date: format(date, 'yyyy-MM-dd'),
      time,
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      notes: form.notes.trim(),
    })
    setBooking(entry)
    setSubmitted(true)
    setShowToast(true)
  }

  const downloadIcs = () => {
    const dtStart = `${format(date, 'yyyyMMdd')}T${time.replace(':', '')}00`
    const [h, m] = time.split(':').map(Number)
    const endMin = m + service.duration
    const endH = h + Math.floor(endMin / 60)
    const endMf = endMin % 60
    const dtEnd = `${format(date, 'yyyyMMdd')}T${String(endH).padStart(2, '0')}${String(endMf).padStart(2, '0')}00`
    const ics = [
      'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Barber Shop Monika Małek//PL',
      'BEGIN:VEVENT',
      `DTSTART:${dtStart}`,
      `DTEND:${dtEnd}`,
      `SUMMARY:${service.label} — Barber Shop Monika Małek`,
      `DESCRIPTION:Rezerwacja w Barber Shop Monika Małek\\nTychów Nowy 137\\nTel. 663 156 807`,
      'LOCATION:Tychów Nowy 137',
      `UID:${booking?.id || Date.now()}@barbershop-monika`,
      'END:VEVENT', 'END:VCALENDAR',
    ].join('\r\n')
    const blob = new Blob([ics], { type: 'text/calendar' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'rezerwacja_barber_monika.ics'
    a.click()
    URL.revokeObjectURL(url)
  }

  if (submitted && booking) {
    return (
      <>
        {showToast && (
          <Toast
            message="✦ Rezerwacja została zapisana ✦"
            onClose={() => setShowToast(false)}
          />
        )}
        <div style={{ maxWidth: '500px', margin: '0 auto' }} role="status" aria-live="polite">
        {/* Confirmation card */}
        <div style={{
          border: '3px solid var(--ink)',
          borderRadius: '2px',
          padding: '2rem',
          textAlign: 'center',
          background: 'var(--paper)',
          position: 'relative',
        }}>
          <div style={{ border: '1px solid var(--ink-lt)', borderRadius: '1px', padding: '1.5rem' }}>
            <p className="text-eyebrow">✦ BARBER SHOP MONIKA MAŁEK ✦</p>
            <h3 className="text-display" style={{
              fontWeight: 900,
              fontSize: '1.5rem',
              letterSpacing: '0.1em',
              color: 'var(--ink)',
              textShadow: 'var(--ink-bleed)',
              margin: '0 0 1.5rem',
            }}>
              POTWIERDZENIE REZERWACJI
            </h3>

            <div style={{
              border: '1px solid var(--ink-lt)',
              borderRadius: '2px',
              padding: '1rem',
              background: 'var(--paper-dk)',
              marginBottom: '1.5rem',
            }}>
              {[
                { label: 'Usługa', value: booking.service },
                { label: 'Data', value: format(date, 'dd.MM.yyyy') },
                { label: 'Godzina', value: time },
                { label: 'Klient', value: booking.name },
              ].map(({ label, value }) => (
                <div key={label} style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  padding: '0.35rem 0',
                  borderBottom: '1px dotted var(--paper)',
                  fontFamily: '"IM Fell English", serif',
                  fontSize: '0.9rem',
                }}>
                  <span style={{ color: 'var(--ink-fade)' }}>{label}</span>
                  <strong>{value}</strong>
                </div>
              ))}
            </div>

            <p className="text-body-sm" style={{
              fontStyle: 'italic',
              color: 'var(--ink-fade)',
              margin: '0 0 0.5rem',
            }}>
              lub zadzwoń:{' '}
              <a href="tel:663156807" className="tel-link" aria-label="Zadzwoń: 663 156 807" style={{ fontStyle: 'normal', fontFamily: 'Cinzel, serif' }}>
                663 156 807
              </a>
            </p>

            <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button type="button" className="btn-ghost" onClick={downloadIcs} style={{ fontSize: '0.75rem' }} aria-label="Pobierz plik kalendarza ICS">
                ↓ Pobierz .ics
              </button>
              <button type="button" className="btn-ghost" onClick={() => window.location.reload()} style={{ fontSize: '0.75rem' }} aria-label="Rozpocznij nową rezerwację">
                Nowa rezerwacja
              </button>
            </div>
          </div>
        </div>
      </div>
      </>
    )
  }

  const field = (id, label, required, type = 'text', placeholder = '') => {
    const errorId = `${id}-error`
    return (
      <div style={{ marginBottom: '1rem' }}>
        <label
          htmlFor={id}
          style={{
            display: 'block',
            fontFamily: 'Cinzel, serif',
            fontSize: '0.65rem',
            letterSpacing: '0.2em',
            color: errors[id] ? 'var(--red)' : 'var(--ink-fade)',
            marginBottom: '0.35rem',
            textTransform: 'uppercase',
          }}
        >
          {label} {required && <span style={{ color: 'var(--red)' }} aria-hidden="true">*</span>}
          {required && <span className="sr-only"> (wymagane)</span>}
        </label>
        {id === 'notes' ? (
          <textarea
            id={id}
            className="input-vintage"
            value={form[id]}
            onChange={e => { setForm(f => ({ ...f, [id]: e.target.value })); setErrors(err => ({ ...err, [id]: '' })) }}
            placeholder={placeholder}
            rows={3}
            style={{ resize: 'vertical' }}
            aria-invalid={errors[id] ? 'true' : undefined}
            aria-describedby={errors[id] ? errorId : undefined}
          />
        ) : (
          <input
            id={id}
            type={type}
            className="input-vintage"
            value={form[id]}
            onChange={e => { setForm(f => ({ ...f, [id]: e.target.value })); setErrors(err => ({ ...err, [id]: '' })) }}
            placeholder={placeholder}
            aria-invalid={errors[id] ? 'true' : undefined}
            aria-describedby={errors[id] ? errorId : undefined}
            autoComplete={id === 'name' ? 'name' : id === 'phone' ? 'tel' : id === 'email' ? 'email' : undefined}
          />
        )}
        {errors[id] && (
          <p id={errorId} role="alert" style={{ fontFamily: '"IM Fell English", serif', fontStyle: 'italic', fontSize: '0.8rem', color: 'var(--red)', margin: '0.25rem 0 0' }}>
            {errors[id]}
          </p>
        )}
      </div>
    )
  }

  return (
    <div style={{ maxWidth: '500px', margin: '0 auto' }}>
      {/* Booking summary */}
      <div style={{
        border: '1px solid var(--ink-lt)',
        borderRadius: '2px',
        padding: '1rem',
        background: 'var(--paper-dk)',
        marginBottom: '1.5rem',
        fontFamily: '"IM Fell English", serif',
        fontSize: '0.9rem',
      }} aria-label="Podsumowanie rezerwacji">
        <p className="text-caption" style={{ letterSpacing: '0.2em', color: 'var(--gold)', margin: '0 0 0.5rem' }}>
          ✦ PODSUMOWANIE ✦
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
          <span style={{ color: 'var(--ink-fade)' }}>Usługa:</span><strong>{service.label}</strong>
          <span style={{ color: 'var(--ink-fade)' }}>Data:</span><strong>{format(date, 'dd.MM.yyyy')}</strong>
          <span style={{ color: 'var(--ink-fade)' }}>Godzina:</span><strong style={{ fontFamily: 'Cinzel, serif' }}>{time}</strong>
          <span style={{ color: 'var(--ink-fade)' }}>Cena:</span><strong style={{ color: 'var(--red)', fontFamily: '"Abril Fatface", cursive' }}>{service.price} zł</strong>
        </div>
      </div>

      <form onSubmit={handleSubmit} aria-label="Formularz rezerwacji">
        {field('name', 'Imię i Nazwisko', true, 'text', 'Jan Kowalski')}
        {field('phone', 'Telefon', true, 'tel', '600 000 000')}
        {field('email', 'E-mail', false, 'email', 'jan@example.com')}
        {field('notes', 'Uwagi', false, 'text', 'Np. preferowana długość, alergie...')}

        <div className="booking-actions" style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem', justifyContent: 'space-between' }}>
          <button type="button" className="btn-ghost" onClick={onBack} style={{ fontSize: '0.75rem' }} aria-label="Wróć do wyboru terminu">
            ← WRÓĆ
          </button>
          <button type="submit" className="btn-vintage" style={{ fontSize: '0.8rem', flex: 1 }} aria-label="Potwierdź rezerwację">
            ★ POTWIERDŹ REZERWACJĘ ★
          </button>
        </div>
      </form>
    </div>
  )
}
