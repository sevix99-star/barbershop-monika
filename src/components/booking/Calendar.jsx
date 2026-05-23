import { useState } from 'react'
import {
  format, startOfMonth, endOfMonth, eachDayOfInterval,
  startOfWeek, endOfWeek, isSameDay, isSameMonth,
  isPast, isToday, addMonths, subMonths, getDay, isSameWeek,
} from 'date-fns'
import { pl } from 'date-fns/locale'

const DAY_LABELS = ['PON', 'WTO', 'ŚRO', 'CZW', 'PIĄ', 'SOB', 'NIE']

/**
 * @param {{ selected: Date|null, onSelect: function, isDateFullyBooked: function }} props
 */
export default function Calendar({ selected, onSelect, isDateFullyBooked }) {
  const [viewDate, setViewDate] = useState(new Date())

  const monthStart = startOfMonth(viewDate)
  const monthEnd = endOfMonth(viewDate)
  const calStart = startOfWeek(monthStart, { weekStartsOn: 1 })
  const calEnd = endOfWeek(monthEnd, { weekStartsOn: 1 })
  const days = eachDayOfInterval({ start: calStart, end: calEnd })

  const isSunday = (d) => getDay(d) === 0
  const isDisabled = (d) => (isPast(d) && !isToday(d)) || isSunday(d) || !isSameMonth(d, viewDate)
  const isFullyBooked = (d) => !isDisabled(d) && isDateFullyBooked(d)

  const monthLabel = format(viewDate, 'LLLL yyyy', { locale: pl }).toUpperCase()

  const getDayLabel = (day) => {
    const sunday = isSunday(day)
    const fullyBooked = isFullyBooked(day)
    const past = isPast(day) && !isToday(day)
    if (sunday) return `${format(day, 'd MMMM yyyy', { locale: pl })} — niedziela, zamknięte`
    if (fullyBooked) return `${format(day, 'd MMMM yyyy', { locale: pl })} — brak wolnych terminów`
    if (past) return `${format(day, 'd MMMM yyyy', { locale: pl })} — data miniona`
    return `Wybierz ${format(day, 'd MMMM yyyy', { locale: pl })}`
  }

  return (
    <div style={{ fontFamily: 'Cinzel, serif', userSelect: 'none' }}>
      {/* Month navigation */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '0.75rem 0',
        borderBottom: '2px double var(--ink)',
        marginBottom: '0.75rem',
      }}>
        <button
          type="button"
          onClick={() => setViewDate(subMonths(viewDate, 1))}
          className="btn-ghost"
          style={{ padding: '0.3rem 0.75rem', fontSize: '0.8rem' }}
          aria-label="Poprzedni miesiąc"
        >
          ← WSTECZ
        </button>
        <div style={{ textAlign: 'center' }}>
          <p className="text-display" style={{
            fontWeight: 700,
            fontSize: '1.1rem',
            letterSpacing: '0.15em',
            color: 'var(--ink)',
            margin: 0,
            textShadow: 'var(--ink-bleed)',
          }} id="calendar-month-label">
            ✦ {monthLabel} ✦
          </p>
        </div>
        <button
          type="button"
          onClick={() => setViewDate(addMonths(viewDate, 1))}
          className="btn-ghost"
          style={{ padding: '0.3rem 0.75rem', fontSize: '0.8rem' }}
          aria-label="Następny miesiąc"
        >
          NAPRZÓD →
        </button>
      </div>

      {/* Day labels */}
      <div
        role="row"
        aria-hidden="true"
        style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '2px', marginBottom: '4px' }}
      >
        {DAY_LABELS.map((d, i) => (
          <div
            key={d}
            style={{
              textAlign: 'center',
              fontFamily: 'Cinzel, serif',
              fontSize: '0.55rem',
              letterSpacing: '0.15em',
              padding: '0.25rem',
              color: i === 6 ? 'var(--red)' : 'var(--ink-fade)',
              fontWeight: i === 6 ? '700' : '400',
            }}
          >
            {d}
          </div>
        ))}
      </div>

      {/* Day cells */}
      <div
        role="grid"
        aria-labelledby="calendar-month-label"
        style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '2px' }}
      >
        {days.map(day => {
          const sunday = isSunday(day)
          const outOfMonth = !isSameMonth(day, viewDate)
          const past = isPast(day) && !isToday(day)
          const disabled = outOfMonth || past || sunday
          const fullyBooked = isFullyBooked(day)
          const isSelected = selected && isSameDay(day, selected)
          const today = isToday(day)
          const inCurrentWeek = isSameWeek(day, new Date(), { weekStartsOn: 1 })

          let bg = 'transparent'
          let color = 'var(--ink)'
          let opacity = 1
          let border = '1px solid transparent'

          if (outOfMonth) { opacity = 0 }
          else if (past) { opacity = 0.4 }
          else if (sunday) { color = 'var(--red)' }
          else if (fullyBooked) { color = 'var(--red)' }
          else if (isSelected) { bg = 'var(--ink)'; color = 'var(--paper)'; border = '1px solid var(--ink)' }
          else if (today) { border = '2px solid var(--gold)' }
          else if (inCurrentWeek) { bg = 'var(--paper-dk)' }

          const btnClass = [
            'cal-day-btn',
            isSelected ? 'cal-day-btn--selected' : '',
          ].filter(Boolean).join(' ')

          return (
            <button
              key={day.toISOString()}
              type="button"
              role="gridcell"
              disabled={disabled || fullyBooked || outOfMonth}
              aria-label={getDayLabel(day)}
              aria-selected={isSelected || undefined}
              aria-current={today ? 'date' : undefined}
              onClick={() => !disabled && !fullyBooked && onSelect(day)}
              className={btnClass}
              style={{
                background: bg,
                color,
                opacity,
                border,
                fontFamily: sunday ? '"IM Fell English", serif' : 'Cinzel, serif',
                fontStyle: sunday ? 'italic' : 'normal',
              }}
            >
              {fullyBooked && !sunday && !outOfMonth ? (
                <span style={{ fontSize: '0.9rem', fontWeight: 'bold' }} aria-hidden="true">×</span>
              ) : (
                format(day, 'd')
              )}
            </button>
          )
        })}
      </div>

      {/* Legend */}
      <div style={{
        display: 'flex',
        gap: '1rem',
        marginTop: '0.75rem',
        paddingTop: '0.75rem',
        borderTop: '1px solid var(--ink-lt)',
        flexWrap: 'wrap',
        fontFamily: 'Cinzel, serif',
        fontSize: '0.55rem',
        letterSpacing: '0.1em',
        color: 'var(--ink-fade)',
      }} aria-hidden="true">
        {[
          { bg: 'var(--ink)', color: 'var(--paper)', label: 'Wybrany' },
          { bg: 'transparent', border: '2px solid var(--gold)', label: 'Dziś' },
          { color: 'var(--red)', label: '× Pełne / zamknięte' },
          { opacity: '0.4', label: 'Minione' },
        ].map(({ bg, color, border, opacity, label }) => (
          <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <div style={{
              width: '14px', height: '14px',
              background: bg || 'transparent',
              border: border || '1px solid var(--ink-lt)',
              borderRadius: '1px',
              color: color || 'var(--ink)',
              opacity: opacity || 1,
              fontSize: '0.6rem',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }} />
            <span>{label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
