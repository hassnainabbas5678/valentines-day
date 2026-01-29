import { useEffect } from "react";
import AnimatedRoutes from "./routes/AnimatedRoutes";
import AmbientBackground from "./components/AmbientBackground";
import FloatingHearts from "./components/FloatingHearts";
import MusicPlayer from "./components/MusicPlayer";
import PageProgress from "./components/PageProgress";

import Lenis from "@studio-freight/lenis";
import { isTouchDevice, prefersReducedMotion } from "./utils/perf";

export default function App() {
  useEffect(() => {
    document.body.style.overflowX = "hidden";

    // Premium scroll on desktop only
    const shouldUseLenis = !isTouchDevice() && !prefersReducedMotion();
    if (!shouldUseLenis) return;

    const lenis = new Lenis({
      duration: 0.95,
      smoothWheel: true,
      smoothTouch: false
    });

    let rafId;
    const raf = (t) => {
      lenis.raf(t);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    const onVisibility = () => {
      if (document.hidden) cancelAnimationFrame(rafId);
      else rafId = requestAnimationFrame(raf);
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener("visibilitychange", onVisibility);
      lenis.destroy();
    };
  }, []);

  return (
    <>
      <AmbientBackground />
      <FloatingHearts />
      <PageProgress />
      <MusicPlayer />
      <AnimatedRoutes />
    </>
  );
}
