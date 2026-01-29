import { useEffect, useRef, useState } from "react";

export default function useFirstInteraction() {
  const [hasInteracted, setHasInteracted] = useState(false);
  const onceRef = useRef(false);

  useEffect(() => {
    const handler = () => {
      if (onceRef.current) return;
      onceRef.current = true;
      setHasInteracted(true);

      window.removeEventListener("pointerdown", handler);
      window.removeEventListener("keydown", handler);
      window.removeEventListener("touchstart", handler);
    };

    window.addEventListener("pointerdown", handler, { passive: true });
    window.addEventListener("touchstart", handler, { passive: true });
    window.addEventListener("keydown", handler);

    return () => {
      window.removeEventListener("pointerdown", handler);
      window.removeEventListener("keydown", handler);
      window.removeEventListener("touchstart", handler);
    };
  }, []);

  return hasInteracted;
}
