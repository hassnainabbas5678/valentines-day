import { useRef } from "react";
import { motion } from "framer-motion";

export default function MagneticButton({ className = "", children, ...props }) {
  const ref = useRef(null);

  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    el.style.setProperty("--mx", `${dx * 0.12}px`);
    el.style.setProperty("--my", `${dy * 0.14}px`);
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--mx", `0px`);
    el.style.setProperty("--my", `0px`);
  };

  return (
    <motion.button
      ref={ref}
      className={`magnetic ${className}`}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      whileTap={{ scale: 0.98 }}
      {...props}
    >
      <span className="magnetic-inner">{children}</span>
    </motion.button>
  );
}
