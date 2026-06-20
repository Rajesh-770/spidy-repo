export function WebOverlay() {
  return (
    <svg
      className="pointer-events-none absolute -top-10 left-0 z-0 opacity-30"
      width="320"
      height="280"
      viewBox="0 0 320 280"
      fill="none"
    >
      <g stroke="oklch(0.97 0.01 60)" strokeWidth="0.8" opacity="0.6">
        <line x1="0" y1="0" x2="320" y2="280" />
        <line x1="80" y1="0" x2="160" y2="280" />
        <line x1="160" y1="0" x2="80" y2="280" />
        <line x1="240" y1="0" x2="0" y2="280" />
        <line x1="320" y1="0" x2="0" y2="200" />
        <path d="M 0 60 Q 100 80 200 60 T 320 60" fill="none" />
        <path d="M 0 120 Q 100 140 200 120 T 320 120" fill="none" />
        <path d="M 0 180 Q 100 200 200 180 T 320 180" fill="none" />
        <path d="M 0 240 Q 100 260 200 240 T 320 240" fill="none" />
      </g>
    </svg>
  );
}
