export function Logo() {
  return (
    <svg
      width="160"
      height="42"
      viewBox="0 0 160 42"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="PrepBix Logo"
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
          <feDropShadow dx="1" dy="2" stdDeviation="2" floodColor="#A477D3" floodOpacity="0.25" />
        </filter>
      </defs>
      
      {/* Icon Group */}
      <g transform="translate(5, 2)" filter="url(#soft-shadow)">
        {/* Extrusion Layer for 3D effect */}
        <path d="M20 38 L4 30 V 10 L20 18 V 38 Z" fill="#A477D3" opacity="0.8" />
        <path d="M20 38 L36 30 V 10 L20 18 V 38 Z" fill="#A477D3" opacity="0.8" />
        <path d="M20 18 L4 10 L20 2 L36 10 L20 18 Z" fill="#A477D3" opacity="0.8"/>

        {/* Main Icon: Book that forms code brackets </> */}
        <path d="M20 36 L4 28 V 8 L20 16 V 36 Z" fill="url(#purple-grad)" />
        <path d="M20 36 L36 28 V 8 L20 16 V 36 Z" fill="url(#purple-grad)" />
        <path d="M20 16 L4 8 L20 0 L36 8 L20 16 Z" fill="white"/>

        {/* Growth Arrow */}
        <path d="M20 26 L20 10 M17 13 L20 10 L23 13" stroke="url(#orange-grad)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      
      {/* Typography Group */}
      <g transform="translate(50, 29)">
        {/* Text Extrusion/Shadow for depth */}
        <text x="1" y="1" fontFamily="sans-serif" fontSize="22" fontWeight="bold" fill="#A477D3">Prep</text>
        <text x="69" y="1" fontFamily="sans-serif" fontSize="22" fontWeight="bold" fill="#D96700">Bix</text>
        
        {/* Main Text */}
        <text x="0" y="0" fontFamily="sans-serif" fontSize="22" fontWeight="bold" fill="#CEA2FD">Prep</text>
        <text x="68" y="0" fontFamily="sans-serif" fontSize="22" fontWeight="bold" fill="#FF7900">Bix</text>
      </g>
    </svg>
  );
}
