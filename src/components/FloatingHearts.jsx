import { useEffect, useMemo, useState } from "react";
import { isLowPowerDevice, prefersReducedMotion } from "../utils/perf";

export default function FloatingHearts() {
  const [low, setLow] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setLow(isLowPowerDevice());
    setReduced(prefersReducedMotion());
  }, []);

  const hearts = useMemo(() => {
    const count = reduced ? 0 : low ? 10 : 18;
    return Array.from({ length: count }).map((_, i) => {
      const left = Math.random() * 100;
      const delay = Math.random() * 5;
      const dur = 12 + Math.random() * 10;
      const size = 10 + Math.random() * 16;
      const drift = (Math.random() * 120 - 60).toFixed(0) + "px";
      const opacity = 0.12 + Math.random() * 0.18;

      return {
        id: i,
        style: {
          left: `${left}%`,
          animationDelay: `${delay}s`,
          animationDuration: `${dur}s`,
          width: `${size}px`,
          height: `${size}px`,
          "--drift": drift,
          opacity
        }
      };
    });
  }, [low, reduced]);

  if (reduced) return null;

  return (
    <div className="heart-layer" aria-hidden="true">
      {hearts.map((h) => (
        <div key={h.id} className="heart" style={h.style}>
          <span />
        </div>
      ))}
    </div>
  );
}
