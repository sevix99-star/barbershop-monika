import { useState } from 'react'
import { format } from 'date-fns'
import { useBookings } from '../hooks/useBookings.js'
import { useFadeIn } from '../hooks/useFadeIn.js'
import ServiceSelector from './booking/ServiceSelector.jsx'
import Calendar from './booking/Calendar.jsx'
import TimeSlots from './booking/TimeSlots.jsx'
import BookingForm from './booking/BookingForm.jsx'

const STEPS = [
  { label: 'Zabieg', desc: 'Wybierz usługę' },
  { label: 'Termin', desc: 'Data i godzina' },
  { label: 'Dane', desc: 'Formularz' },
]

/** Ornamental progress dots */
function ProgressDots({ step }) {
  return (
    <div
      className="progress-dots"
      role="list"
      aria-label="Postęp rezerwacji"
      style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '1.5rem', marginBottom: '2rem' }}
    >
      {STEPS.map((s, i) => {
        const active = i === step
        const done = i < step
        return (
          <div key={s.label} role="listitem" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <div style={{ textAlign: 'center' }} aria-current={active ? 'step' : undefined}>
              <div
                aria-label={`Krok ${i + 1}: ${s.label}${done ? ' — ukończony' : active ? ' — aktywny' : ''}`}
                style={{
                  width: '28px', height: '28px',
                  border: `2px solid ${active ? 'var(--ink)' : done ? 'var(--gold)' : 'var(--ink-lt)'}`,
                  borderRadius: '50%',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: active ? 'var(--ink)' : done ? 'var(--gold)' : 'transparent',
                  color: active || done ? 'var(--paper)' : 'var(--ink-fade)',
                  fontFamily: 'Cinzel, serif',
                  fontSize: '0.75rem',
                  fontWeight: '700',
                  margin: '0 auto 0.25rem',
                }}
              >
                {done ? '✓' : i + 1}
              </div>
              <p className="text-caption" style={{
                letterSpacing: '0.15em',
                color: active ? 'var(--ink)' : 'var(--ink-fade)',
                margin: 0,
                textTransform: 'uppercase',
              }}>
                {s.label}
              </p>
            </div>
            {i < STEPS.length - 1 && (
              <div
                className="progress-dots-connector"
                aria-hidden="true"
                style={{ width: '40px', height: '1px', background: i < step ? 'var(--gold)' : 'var(--ink-lt)' }}
              />
            )}
          </div>
        )
      })}
    </div>
  )
}

export default function BookingSection() {
  const fadeRef = useFadeIn()
  const [step, setStep] = useState(0)
  const [selectedService, setSelectedService] = useState(null)
  const [selectedDate, setSelectedDate] = useState(null)
  const [selectedTime, setSelectedTime] = useState(null)

  const { addBooking, isDateFullyBooked, getBookedSlotsForDate } = useBookings()

  const bookedSlots = selectedDate ? getBookedSlotsForDate(selectedDate) : []

  const handleSubmit = (formData) => {
    const entry = addBooking(formData)
    return entry
  }

  return (
    <section
      ref={fadeRef}
      id="rezerwacja"
      aria-labelledby="booking-heading"
      className="section-padding fade-in-section"
      style={{ background: 'var(--paper-lt)', borderBottom: '2px solid var(--ink)' }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        {/* Section header */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <p className="text-eyebrow">✦ SYSTEM REZERWACJI ✦</p>
          <h2 id="booking-heading" className="text-section-title">
            ZAREZERWUJ WIZYTĘ
          </h2>
          <hr className="rule-double" style={{ maxWidth: '300px', margin: '1rem auto' }} />
        </div>

        {/* Wizard container */}
        <div style={{
          border: '2px solid var(--ink)',
          borderRadius: '2px',
          background: 'var(--paper)',
          maxWidth: '900px',
          margin: '0 auto',
          overflow: 'hidden',
        }}>
          {/* Wizard header */}
          <div
            className="wizard-header-bar"
            role="status"
            aria-live="polite"
            style={{
              background: 'var(--ink)',
              color: 'var(--paper)',
              padding: '1rem 2rem',
              fontFamily: 'Cinzel, serif',
              fontSize: '0.65rem',
              letterSpacing: '0.3em',
              textAlign: 'center',
            }}
          >
            ✦ KROK {step + 1} Z 3 — {STEPS[step].desc.toUpperCase()} ✦
          </div>

          <div className="wizard-inner" style={{ padding: '2rem' }}>
            <ProgressDots step={step} />

            {step === 0 && (
              <ServiceSelector
                selected={selectedService}
                onSelect={svc => { setSelectedService(svc); setSelectedDate(null); setSelectedTime(null) }}
                onNext={() => setStep(1)}
              />
            )}

            {step === 1 && (
              <div>
                <div className="grid-booking-datetime">
                  <div>
                    <Calendar
                      selected={selectedDate}
                      onSelect={d => { setSelectedDate(d); setSelectedTime(null) }}
                      isDateFullyBooked={isDateFullyBooked}
                    />
                  </div>
                  <div>
                    {selectedDate ? (
                      <TimeSlots
                        date={selectedDate}
                        selectedTime={selectedTime}
                        bookedSlots={bookedSlots}
                        onSelect={setSelectedTime}
                      />
                    ) : (
                      <div style={{
                        height: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--ink-fade)',
                        fontFamily: '"IM Fell English", serif',
                        fontStyle: 'italic',
                        textAlign: 'center',
                        padding: '2rem',
                        border: '1px dashed var(--ink-lt)',
                        borderRadius: '2px',
                      }} role="status">
                        Najpierw wybierz datę z kalendarza
                      </div>
                    )}
                  </div>
                </div>

                {selectedDate && (
                  <div style={{
                    padding: '0.75rem 1rem',
                    background: 'var(--paper-dk)',
                    border: '1px solid var(--ink-lt)',
                    borderRadius: '2px',
                    fontFamily: '"IM Fell English", serif',
                    fontSize: '0.85rem',
                    color: 'var(--ink-fade)',
                    marginBottom: '1rem',
                    textAlign: 'center',
                  }} role="status" aria-live="polite">
                    {selectedTime
                      ? <span>Wybrany termin: <strong style={{ color: 'var(--ink)', fontFamily: 'Cinzel, serif' }}>{format(selectedDate, 'dd.MM.yyyy')} o {selectedTime}</strong></span>
                      : 'Wybierz godzinę z listy po prawej'}
                  </div>
                )}

                <div className="booking-actions" style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <button className="btn-ghost" onClick={() => setStep(0)} style={{ fontSize: '0.75rem' }} aria-label="Wróć do wyboru zabiegu">
                    ← WRÓĆ
                  </button>
                  <button
                    className="btn-vintage"
                    onClick={() => setStep(2)}
                    disabled={!selectedDate || !selectedTime}
                    style={{ fontSize: '0.8rem' }}
                    aria-label="Przejdź do formularza danych kontaktowych"
                  >
                    DALEJ →
                  </button>
                </div>
              </div>
            )}

            {step === 2 && (
              <BookingForm
                service={selectedService}
                date={selectedDate}
                time={selectedTime}
                onSubmit={handleSubmit}
                onBack={() => setStep(1)}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
