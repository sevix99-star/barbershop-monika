import { SERVICES } from '../Engravings.jsx'

/**
 * @param {{ selected: object|null, onSelect: function, onNext: function }} props
 */
export default function ServiceSelector({ selected, onSelect, onNext }) {
  const services = SERVICES()

  return (
    <div>
      <p className="text-caption" style={{
        letterSpacing: '0.3em',
        margin: '0 0 1.5rem',
        textAlign: 'center',
        textTransform: 'uppercase',
      }}>
        Wybierz zabieg, który chcesz zarezerwować
      </p>

      <div
        role="listbox"
        aria-label="Lista dostępnych zabiegów"
        className="service-select-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '1rem',
          marginBottom: '1.5rem',
        }}
      >
        {services.map(svc => {
          const isSelected = selected?.id === svc.id
          return (
            <button
              key={svc.id}
              type="button"
              role="option"
              aria-selected={isSelected}
              aria-label={`${svc.label}, ${svc.price} złotych, ${svc.duration} minut`}
              onClick={() => onSelect(svc)}
              className={`service-select-btn${isSelected ? ' service-select-btn--selected' : ''}`}
              style={{
                border: `2px solid ${isSelected ? 'var(--ink)' : 'var(--ink-lt)'}`,
                background: isSelected ? 'var(--ink)' : 'var(--paper)',
                color: isSelected ? 'var(--paper)' : 'var(--ink)',
              }}
            >
              <div style={{ marginBottom: '0.5rem' }} aria-hidden="true">
                <svc.Icon size={36} color={isSelected ? 'var(--paper)' : 'var(--ink-lt)'} />
              </div>
              <p className="text-display" style={{
                fontWeight: 700,
                fontSize: '0.95rem',
                letterSpacing: '0.05em',
                margin: '0 0 0.25rem',
                textShadow: isSelected ? 'none' : 'var(--ink-bleed)',
              }}>
                {svc.label.toUpperCase()}
              </p>
              <p className="text-body-sm" style={{
                fontStyle: 'italic',
                fontSize: '0.75rem',
                margin: '0 0 0.75rem',
                opacity: 0.8,
              }}>
                {svc.description}
              </p>
              <div style={{
                borderTop: `1px solid ${isSelected ? 'rgba(232,213,176,0.3)' : 'var(--ink-lt)'}`,
                paddingTop: '0.5rem',
                display: 'flex',
                justifyContent: 'center',
                gap: '1rem',
                fontFamily: 'Cinzel, serif',
                fontSize: '0.7rem',
                letterSpacing: '0.1em',
              }}>
                <span style={{ color: isSelected ? 'var(--paper)' : 'var(--red)', fontFamily: '"Abril Fatface", cursive', fontSize: '1rem' }}>
                  {svc.price} zł
                </span>
                <span style={{ opacity: 0.7 }} aria-hidden="true">·</span>
                <span style={{ opacity: 0.8 }}>{svc.duration} min</span>
              </div>
            </button>
          )
        })}
      </div>

      {selected && (
        <div style={{
          border: '1px solid var(--ink-lt)',
          borderRadius: '2px',
          padding: '0.75rem 1.25rem',
          background: 'var(--paper-dk)',
          marginBottom: '1.5rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '0.5rem',
          fontFamily: '"IM Fell English", serif',
          fontSize: '0.9rem',
        }} role="status" aria-live="polite">
          <span>
            <span style={{ color: 'var(--ink-fade)' }}>Wybrany zabieg: </span>
            <strong>{selected.label}</strong>
          </span>
          <span>
            <span style={{ color: 'var(--ink-fade)' }}>Cena: </span>
            <strong style={{ color: 'var(--red)', fontFamily: '"Abril Fatface", cursive' }}>{selected.price} zł</strong>
          </span>
          <span>
            <span style={{ color: 'var(--ink-fade)' }}>Czas: </span>
            <strong>{selected.duration} min</strong>
          </span>
        </div>
      )}

      <div style={{ textAlign: 'center' }}>
        <button
          className="btn-vintage"
          onClick={onNext}
          disabled={!selected}
          style={{ fontSize: '0.8rem' }}
          aria-label="Przejdź do wyboru terminu"
        >
          DALEJ →
        </button>
      </div>
    </div>
  )
}
