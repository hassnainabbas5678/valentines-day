import { useEffect, useState } from "react";
import { isLowPowerDevice, prefersReducedMotion } from "../utils/perf";

export default function AmbientBackground() {
  const [low, setLow] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setLow(isLowPowerDevice());
    setReduced(prefersReducedMotion());
  }, []);

  return (
    <>
      <div className="bg-mesh" aria-hidden="true" />
      {!reduced && (
        <div className={`bg-blobs ${low ? "lite" : ""}`} aria-hidden="true">
          <span className="blob b1" />
          <span className="blob b2" />
          {!low && <span className="blob b3" />}
        </div>
      )}
      <div className="bg-grain" aria-hidden="true" />
      <div className="bg-vignette" aria-hidden="true" />
      <div className="garland" aria-hidden="true">
        <span className="g-heart h1" />
        <span className="g-heart h2" />
        <span className="g-heart h3" />
        <span className="g-heart h4" />
        <span className="g-heart h5" />
      </div>
    </>
  );
}
