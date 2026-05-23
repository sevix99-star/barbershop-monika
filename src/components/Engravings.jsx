/** SVG engraving icons in vintage woodcut style */

export function ScissorsEngraving({ size = 48, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="36" r="5" />
      <line x1="16.5" y1="15" x2="36" y2="34" />
      <line x1="16.5" y1="33" x2="36" y2="14" />
      <line x1="36" y1="14" x2="36" y2="34" />
      <path d="M12 17 L28 24" />
      <path d="M12 31 L28 24" />
    </svg>
  )
}

export function RazorEngraving({ size = 48, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="6" y="8" width="28" height="14" rx="2" />
      <path d="M34 15 L44 18 L44 26 L34 29 Z" />
      <line x1="6" y1="15" x2="34" y2="15" />
      <line x1="10" y1="11" x2="10" y2="19" />
      <line x1="14" y1="11" x2="14" y2="19" />
      <line x1="18" y1="11" x2="18" y2="19" />
    </svg>
  )
}

export function BeardEngraving({ size = 48, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 16 Q10 8 24 8 Q38 8 38 16" />
      <path d="M10 16 Q8 28 12 36 Q16 42 24 42 Q32 42 36 36 Q40 28 38 16" />
      <path d="M18 20 Q20 24 24 24 Q28 24 30 20" />
      <path d="M16 28 Q20 34 24 34 Q28 34 32 28" />
    </svg>
  )
}

export function CombEngraving({ size = 48, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="6" width="40" height="10" rx="1" />
      <line x1="8"  y1="16" x2="8"  y2="34" />
      <line x1="13" y1="16" x2="13" y2="34" />
      <line x1="18" y1="16" x2="18" y2="34" />
      <line x1="23" y1="16" x2="23" y2="34" />
      <line x1="28" y1="16" x2="28" y2="34" />
      <line x1="33" y1="16" x2="33" y2="34" />
      <line x1="38" y1="16" x2="38" y2="34" />
    </svg>
  )
}

export function MustacheEngraving({ size = 48, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 24 Q8 16 16 18 Q22 20 24 24" />
      <path d="M44 24 Q40 16 32 18 Q26 20 24 24" />
      <path d="M10 22 Q14 28 20 26" />
      <path d="M38 22 Q34 28 28 26" />
    </svg>
  )
}

export function WashEngraving({ size = 48, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 14 Q12 6 20 8 Q24 10 28 8 Q36 6 40 14" />
      <path d="M8 14 L6 38 Q6 42 12 42 L36 42 Q42 42 42 38 L40 14" />
      <path d="M14 24 Q18 20 22 24 Q26 28 30 24 Q34 20 36 24" />
    </svg>
  )
}

export function SERVICES() {
  return [
    { id: 'strzyzenie', label: 'Strzyżenie klasyczne', price: 50, duration: 30, Icon: ScissorsEngraving, description: 'Klasyk. Bo po co naprawiać, co działa?' },
    { id: 'strzyzenie-broda', label: 'Strzyżenie + broda', price: 80, duration: 60, Icon: BeardEngraving, description: 'Jedno krzesło. Dwa zabiegi. Pełna satysfakcja.' },
    { id: 'golenie', label: 'Golenie brzytwą', price: 60, duration: 45, Icon: RazorEngraving, description: 'Brzytwa w rękach Moniki to sztuka — nie wypadek.' },
    { id: 'broda', label: 'Modelowanie brody', price: 40, duration: 30, Icon: CombEngraving, description: 'Każda broda coś mówi. Zadbaj, żeby mówiła dobrze.' },
    { id: 'strzyzenie-mycie', label: 'Strzyżenie + mycie', price: 65, duration: 45, Icon: WashEngraving, description: 'Ze świeżą głową przez życie idzie się lżej.' },
    { id: 'wasy', label: 'Pielęgnacja wąsów', price: 30, duration: 20, Icon: MustacheEngraving, description: 'Wąsy to poważna sprawa. Serio.' },
  ]
}
