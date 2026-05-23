import { getDay, format } from 'date-fns'

function generateSlots(date) {
  const day = getDay(date)
  if (day === 0) return [] // Sunday closed
  const [startH, endH] = day === 6 ? [9, 14] : [9, 18]
  const slots = []
  for (let h = startH; h < endH; h++) {
    slots.push(`${String(h).padStart(2, '0')}:00`)
    slots.push(`${String(h).padStart(2, '0')}:30`)
  }
  return slots
}

/**
 * @param {{ date: Date, selectedTime: string|null, bookedSlots: string[], onSelect: function }} props
 */
export default function TimeSlots({ date, selectedTime, bookedSlots, onSelect }) {
  const slots = generateSlots(date)

  if (slots.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--red)', fontFamily: '"IM Fell English", serif', fontStyle: 'italic' }} role="status">
        Niedziela — salon zamknięty
      </div>
    )
  }

  return (
    <div>
      <p className="text-caption" style={{
        letterSpacing: '0.2em',
        margin: '0 0 1rem',
        textAlign: 'center',
        textTransform: 'uppercase',
      }} id="timeslots-label">
        Dostępne godziny — {format(date, 'dd.MM.yyyy')}
      </p>

      <div
        className="grid-time-slots"
        role="listbox"
        aria-labelledby="timeslots-label"
      >
        {slots.map(slot => {
          const booked = bookedSlots.includes(slot)
          const selected = selectedTime === slot

          let bg = 'var(--paper)'
          let color = 'var(--ink)'
          let border = '1px solid var(--ink-lt)'

          if (booked) { bg = 'var(--paper-dk)'; color = 'var(--red)'; border = '1px solid var(--red)' }
          else if (selected) { bg = 'var(--ink)'; color = 'var(--paper)'; border = '1px solid var(--ink)' }

          return (
            <button
              key={slot}
              type="button"
              role="option"
              disabled={booked}
              aria-selected={selected}
              aria-label={booked ? `${slot} — zajęty` : `Wybierz godzinę ${slot}`}
              onClick={() => !booked && onSelect(slot)}
              className={`time-slot-btn${selected ? ' time-slot-btn--selected' : ''}`}
              style={{
                border,
                borderRadius: '2px',
                padding: '0.5rem',
                background: bg,
                color,
                cursor: booked ? 'default' : 'pointer',
                fontFamily: 'Cinzel, serif',
                fontSize: '0.75rem',
                letterSpacing: '0.1em',
                transition: 'all 0.1s',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.25rem',
              }}
            >
              {booked ? <span aria-hidden="true">×</span> : null}
              {slot}
            </button>
          )
        })}
      </div>

      {selectedTime && (
        <div style={{
          marginTop: '1rem',
          padding: '0.75rem',
          border: '1px solid var(--ink-lt)',
          borderRadius: '2px',
          background: 'var(--paper-dk)',
          fontFamily: '"IM Fell English", serif',
          fontSize: '0.9rem',
          textAlign: 'center',
        }} role="status" aria-live="polite">
          <span style={{ color: 'var(--ink-fade)' }}>Wybrany termin: </span>
          <strong>{format(date, 'dd.MM.yyyy')}</strong>
          <span style={{ color: 'var(--ink-fade)' }}> o godzinie </span>
          <strong style={{ fontFamily: 'Cinzel, serif' }}>{selectedTime}</strong>
        </div>
      )}
    </div>
  )
}
