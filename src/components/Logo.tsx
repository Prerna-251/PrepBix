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
        {/* Icon: Minimalist combination of an open book, checkmark, and growth arrow. */}
        
        {/* Book shape */}
        <path
          d="M14 28C21 28 25 25.3137 25 22V7H3V22C3 25.3137 7 28 14 28Z"
          fill="#CEA2FD"
        />
        <path d="M14 7V28" stroke="white" strokeWidth="1.5" />

        {/* Checkmark inside the book */}
        <path
          d="M8 16L12 20L20 12"
          stroke="white"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        
        {/* Upward Growth Arrow */}
        <path
          d="M14 7L14 1"
          stroke="#FF7900"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M11 4L14 1L17 4"
          stroke="#FF7900"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      
      {/* Typography */}
      <text
        x="40"
        y="23"
        fontFamily="sans-serif"
        fontSize="18"
        fontWeight="bold"
        fill="#CEA2FD"
      >
        Prep
      </text>
      <text
        x="90"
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
