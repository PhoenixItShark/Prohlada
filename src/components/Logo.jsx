export default function Logo({ className = 'h-7 w-auto' }) {
  return (
    <a href="#top" aria-label="PROHLADA home" className={`flex items-center gap-2.5 ${className}`}>
      <svg
        viewBox="0 0 32 32"
        className="h-7 w-7"
        aria-hidden="true"
      >
        <rect width="32" height="32" rx="3" fill="#1E3A5F" />
        <path
          d="M9 7h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2z"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1.5"
        />
        <line x1="7" y1="13" x2="25" y2="13" stroke="#FFFFFF" strokeWidth="1.5" />
        <line x1="7" y1="19" x2="25" y2="19" stroke="#FFFFFF" strokeWidth="1.5" />
        <line x1="16" y1="7" x2="16" y2="25" stroke="#FFFFFF" strokeWidth="1.5" />
      </svg>
      <span className="font-semibold text-[15px] tracking-[0.18em] text-steel-900">
        PROHLADA
      </span>
    </a>
  )
}
