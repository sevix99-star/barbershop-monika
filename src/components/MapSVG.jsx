/** Hand-drawn SVG map of Tychów Nowy area in vintage style */
export default function MapSVG() {
  const handleClick = () => {
    window.open('https://maps.google.com/?q=Tychów+Nowy+137', '_blank', 'noopener,noreferrer')
  }

  return (
    <div
      onClick={handleClick}
      style={{ cursor: 'pointer', display: 'inline-block', width: '100%', maxWidth: '480px' }}
      title="Kliknij aby otworzyć w Google Maps"
    >
      <svg
        viewBox="0 0 400 300"
        style={{ width: '100%', height: 'auto', filter: 'sepia(0.3)', display: 'block' }}
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Paper background */}
        <rect width="400" height="300" fill="#E8D5B0" rx="2" />

        {/* Aged border */}
        <rect x="4" y="4" width="392" height="292" fill="none" stroke="#1A1208" strokeWidth="1.5" rx="1" />
        <rect x="8" y="8" width="384" height="284" fill="none" stroke="#3A2E22" strokeWidth="0.5" rx="1" />

        {/* Background fields / terrain */}
        <path d="M50 180 Q120 160 200 170 Q280 180 350 160" fill="none" stroke="#8B6914" strokeWidth="0.5" strokeDasharray="3,3" opacity="0.5" />
        <path d="M30 200 Q100 185 180 195 Q260 205 370 185" fill="none" stroke="#8B6914" strokeWidth="0.5" strokeDasharray="3,3" opacity="0.4" />

        {/* Main road — horizontal */}
        <path d="M20 150 Q80 145 150 148 Q220 151 280 148 Q330 146 385 150" fill="none" stroke="#1A1208" strokeWidth="3" strokeLinecap="round" />
        <path d="M20 150 Q80 145 150 148 Q220 151 280 148 Q330 146 385 150" fill="none" stroke="#E8D5B0" strokeWidth="1" strokeLinecap="round" strokeDasharray="8,6" />

        {/* Secondary road — vertical through location */}
        <path d="M195 20 Q197 80 198 148 Q199 200 197 280" fill="none" stroke="#3A2E22" strokeWidth="2" strokeLinecap="round" />

        {/* Side road NW */}
        <path d="M80 148 Q60 120 40 90" fill="none" stroke="#3A2E22" strokeWidth="1.5" strokeLinecap="round" />

        {/* Side road NE */}
        <path d="M310 148 Q330 110 360 70" fill="none" stroke="#3A2E22" strokeWidth="1.5" strokeLinecap="round" />

        {/* Side road SW */}
        <path d="M120 152 Q100 190 80 240" fill="none" stroke="#3A2E22" strokeWidth="1" strokeLinecap="round" strokeDasharray="4,3" />

        {/* Dashed circle around location */}
        <circle cx="198" cy="148" r="40" fill="none" stroke="#8B2015" strokeWidth="1" strokeDasharray="5,4" opacity="0.7" />

        {/* Location marker */}
        <circle cx="198" cy="148" r="6" fill="#8B2015" stroke="#1A1208" strokeWidth="1" />
        <circle cx="198" cy="148" r="3" fill="#E8D5B0" />

        {/* Location label "137" */}
        <rect x="170" y="118" width="56" height="18" fill="#1A1208" rx="1" />
        <text x="198" y="131" textAnchor="middle" fill="#E8D5B0" fontFamily="Cinzel, serif" fontSize="9" fontWeight="700" letterSpacing="1">
          NR 137
        </text>

        {/* "BARBER SHOP" label */}
        <text x="198" y="108" textAnchor="middle" fill="#8B2015" fontFamily="'Big Shoulders Display', sans-serif" fontSize="8" fontWeight="900" letterSpacing="2">
          BARBER SHOP
        </text>

        {/* Town label */}
        <text x="198" y="248" textAnchor="middle" fill="#1A1208" fontFamily="Cinzel, serif" fontSize="8" letterSpacing="3" opacity="0.8">
          TYCHÓW NOWY
        </text>
        <line x1="140" y1="252" x2="165" y2="252" stroke="#1A1208" strokeWidth="0.5" opacity="0.5" />
        <line x1="231" y1="252" x2="256" y2="252" stroke="#1A1208" strokeWidth="0.5" opacity="0.5" />

        {/* Road label */}
        <text x="100" y="143" fill="#1A1208" fontFamily="'IM Fell English', serif" fontSize="7" fontStyle="italic" opacity="0.7">
          droga główna
        </text>

        {/* Compass rose — top right */}
        <g transform="translate(352, 36)">
          {/* N */}
          <line x1="0" y1="-16" x2="0" y2="16" stroke="#1A1208" strokeWidth="1" />
          <line x1="-16" y1="0" x2="16" y2="0" stroke="#1A1208" strokeWidth="1" />
          <polygon points="0,-16 -4,-6 4,-6" fill="#1A1208" />
          <polygon points="0,16 -4,6 4,6" fill="#1A1208" opacity="0.3" />
          <text x="0" y="-20" textAnchor="middle" fill="#1A1208" fontFamily="Cinzel, serif" fontSize="9" fontWeight="700">N</text>
          <circle cx="0" cy="0" r="3" fill="#1A1208" />
          <circle cx="0" cy="0" r="18" fill="none" stroke="#1A1208" strokeWidth="0.75" strokeDasharray="2,3" />
        </g>

        {/* Scale indicator */}
        <g transform="translate(22, 270)">
          <line x1="0" y1="0" x2="60" y2="0" stroke="#1A1208" strokeWidth="1" />
          <line x1="0" y1="-4" x2="0" y2="4" stroke="#1A1208" strokeWidth="1" />
          <line x1="60" y1="-4" x2="60" y2="4" stroke="#1A1208" strokeWidth="1" />
          <text x="30" y="-6" textAnchor="middle" fill="#1A1208" fontFamily="Cinzel, serif" fontSize="6" opacity="0.7">~200m</text>
        </g>

        {/* "Click for maps" hint */}
        <text x="198" y="272" textAnchor="middle" fill="#8B6914" fontFamily="'IM Fell English', serif" fontSize="7" fontStyle="italic" opacity="0.8">
          kliknij aby otworzyć w Google Maps
        </text>

        {/* Decorative corner flourishes */}
        <text x="14" y="26" fill="#8B6914" fontFamily="Cinzel, serif" fontSize="14" opacity="0.5">✦</text>
        <text x="370" y="26" fill="#8B6914" fontFamily="Cinzel, serif" fontSize="14" opacity="0.5">✦</text>
        <text x="14" y="290" fill="#8B6914" fontFamily="Cinzel, serif" fontSize="14" opacity="0.5">✦</text>
        <text x="370" y="290" fill="#8B6914" fontFamily="Cinzel, serif" fontSize="14" opacity="0.5">✦</text>
      </svg>
    </div>
  )
}
