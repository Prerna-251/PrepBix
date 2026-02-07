export function Logo() {
  return (
    <svg
      width="132"
      height="32"
      viewBox="0 0 132 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="PrepBIX Logo"
    >
      <g>
        {/* Icon: Abstract combo of book, cap, and growth chart */}
        {/* Book shape */}
        <path
          d="M13.913 28C20.0238 28 25 25.3137 25 22V7H3V22C3 25.3137 7.97616 28 13.913 28Z"
          fill="#CEA2FD"
        />
        {/* Page line */}
        <line x1="14" y1="7" x2="14" y2="28" stroke="white" strokeWidth="1.5" />
        {/* Graduation Cap shape */}
        <path d="M14 1L28 8L14 15L0 8L14 1Z" fill="#CEA2FD" />
        {/* Growth chart arrow (as tassel) */}
        <path
          d="M23 8V12.5L25 10.5"
          stroke="#FF7900"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <text
        x="36"
        y="23"
        fontFamily="sans-serif"
        fontSize="18"
        fontWeight="bold"
        fill="#CEA2FD"
      >
        Prep
      </text>
      <text
        x="84"
        y="23"
        fontFamily="sans-serif"
        fontSize="18"
        fontWeight="bold"
        fill="#FF7900"
      >
        BIX
      </text>
    </svg>
  );
}
