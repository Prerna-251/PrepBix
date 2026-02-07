export function Logo() {
  return (
    <svg
      width="160"
      height="42"
      viewBox="0 0 160 42"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="PrepBIX Logo"
    >
      <defs>
        <linearGradient id="purple-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E1C4FF" />
          <stop offset="100%" stopColor="#CEA2FD" />
        </linearGradient>
        <linearGradient id="orange-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFAC4D" />
          <stop offset="100%" stopColor="#FF7900" />
        </linearGradient>
        <filter id="soft-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0.5" dy="1" stdDeviation="1.5" floodColor="#B386DD" floodOpacity="0.2" />
        </filter>
      </defs>
      
      {/* Icon Group */}
      <g transform="translate(5, 4)" filter="url(#soft-shadow)">
        {/* Book shape */}
        <path d="M21 35C13.8203 35 8 31.0191 8 26.5V10.5H34V26.5C34 31.0191 28.1797 35 21 35Z" fill="#B386DD"/>
        <path d="M21 33C13.8203 33 8 29.0191 8 24.5V8.5H34V24.5C34 29.0191 28.1797 33 21 33Z" fill="url(#purple-grad)"/>
        <line x1="21" y1="8.5" x2="21" y2="33" stroke="white" strokeOpacity="0.6" strokeWidth="1.5"/>
        
        {/* Checkmark */}
        <path d="M15 20L19 24L27 16" stroke="white" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
        
        {/* Growth Arrow */}
        <path d="M21 9L21 3M18 6L21 3L24 6" stroke="#D96700" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M21 8L21 2M18 5L21 2L24 5" stroke="url(#orange-grad)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
      </g>
      
      {/* Typography Group */}
      <g transform="translate(50, 29)">
        {/* Text Extrusion */}
        <text x="1" y="1" fontFamily="sans-serif" fontSize="22" fontWeight="bold" fill="#A477D3">Prep</text>
        <text x="69" y="1" fontFamily="sans-serif" fontSize="22" fontWeight="bold" fill="#D96700">BIX</text>
        
        {/* Main Text */}
        <text x="0" y="0" fontFamily="sans-serif" fontSize="22" fontWeight="bold" fill="#CEA2FD">Prep</text>
        <text x="68" y="0" fontFamily="sans-serif" fontSize="22" fontWeight="bold" fill="#FF7900">BIX</text>
      </g>
    </svg>
  );
}
