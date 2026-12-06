export function HeroIllustration() {
  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      aria-hidden="true"
      className="mx-auto w-full max-w-md"
    >
      <circle cx="200" cy="200" r="175" className="fill-brand-light" />
      <circle
        cx="200"
        cy="200"
        r="125"
        className="stroke-brand/30"
        strokeWidth="1.5"
      />
      <circle
        cx="200"
        cy="200"
        r="75"
        className="stroke-brand/30"
        strokeWidth="1.5"
      />

      {/* route */}
      <path
        d="M55 290 C 130 130, 250 350, 340 120"
        className="stroke-brand"
        strokeWidth="2.5"
        strokeDasharray="6 9"
        strokeLinecap="round"
      />

      {/* compass needle */}
      <polygon points="200,140 214,200 200,260 186,200" className="fill-white" />
      <polygon points="200,140 214,200 186,200" className="fill-brand" />
      <circle cx="200" cy="200" r="6" className="fill-ink" />

      {/* destination pin */}
      <path
        d="M340 82c-16 0-28 12-28 28 0 21 28 50 28 50s28-29 28-50c0-16-12-28-28-28z"
        className="fill-brand"
      />
      <circle cx="340" cy="110" r="10" className="fill-white" />

      {/* leaf accent */}
      <path
        d="M70 250c20-30 50-34 70-26-6 28-36 44-70 26z"
        className="fill-accent-green"
      />
    </svg>
  );
}
