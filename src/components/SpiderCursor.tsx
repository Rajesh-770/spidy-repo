import { useEffect, useState } from "react";

export function SpiderCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [clicking, setClicking] = useState(false);
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      setHidden(false);
    };
    const down = () => setClicking(true);
    const up = () => setClicking(false);
    const leave = () => setHidden(true);
    window.addEventListener("mousemove", move);
    window.addEventListener("mousedown", down);
    window.addEventListener("mouseup", up);
    document.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousedown", down);
      window.removeEventListener("mouseup", up);
      document.removeEventListener("mouseleave", leave);
    };
  }, []);

  if (hidden) return null;

  return (
    <>
      <div
        className="pointer-events-none fixed z-[100] -translate-x-1/2 -translate-y-1/2 transition-transform duration-100"
        style={{ left: pos.x, top: pos.y, transform: `translate(-50%,-50%) scale(${clicking ? 0.6 : 1})` }}
      >
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
          <circle cx="18" cy="18" r="3" fill="oklch(0.62 0.24 27)" />
          <circle cx="18" cy="18" r="12" stroke="oklch(0.62 0.24 27)" strokeWidth="1.5" fill="none" opacity="0.6" />
          <line x1="18" y1="6" x2="18" y2="14" stroke="oklch(0.62 0.24 27)" strokeWidth="1" opacity="0.5" />
          <line x1="18" y1="22" x2="18" y2="30" stroke="oklch(0.62 0.24 27)" strokeWidth="1" opacity="0.5" />
          <line x1="6" y1="18" x2="14" y2="18" stroke="oklch(0.62 0.24 27)" strokeWidth="1" opacity="0.5" />
          <line x1="22" y1="18" x2="30" y2="18" stroke="oklch(0.62 0.24 27)" strokeWidth="1" opacity="0.5" />
        </svg>
      </div>
      <div
        className="pointer-events-none fixed z-[99] h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/60 blur-sm"
        style={{ left: pos.x, top: pos.y }}
      />
    </>
  );
}
