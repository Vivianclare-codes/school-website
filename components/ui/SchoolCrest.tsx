type SchoolCrestProps = {
  className?: string;
};

export default function SchoolCrest({
  className = "h-12 w-11 shrink-0 sm:h-14 sm:w-12",
}: SchoolCrestProps) {
  return (
    <svg
      viewBox="0 0 64 72"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M32 2L58 11V34C58 50 47 62 32 69C17 62 6 50 6 34V11L32 2Z"
        fill="#005B3B"
      />
      <path
        d="M32 7L53 14V34C53 47 44 57 32 63C20 57 11 47 11 34V14L32 7Z"
        fill="#FFCC24"
      />
      <path
        d="M32 11L49 17V34C49 44 42 53 32 58C22 53 15 44 15 34V17L32 11Z"
        fill="#005B3B"
      />
      <path
        d="M20 27C24 24 28 24 32 27C36 24 40 24 44 27V42C40 39 36 39 32 42C28 39 24 39 20 42V27Z"
        fill="#FFFFFF"
      />
      <path d="M32 27V42" stroke="#FFCC24" strokeWidth="1.5" />
      <path
        d="M24 19H40"
        stroke="#FFCC24"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M27 48H37"
        stroke="#FFCC24"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
