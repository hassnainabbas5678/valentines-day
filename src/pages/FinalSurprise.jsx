import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { pageMotion, revealUp } from "../utils/motionPresets";

export default function FinalSurprise() {
  const nav = useNavigate();

  return (
    <motion.main className="app-shell" {...pageMotion}>
      <header className="top-nav">
        <div className="brand">
          <div className="brand-badge"><span>✦</span></div>
          <div>
            <div style={{ fontWeight: 900 }}>Final Surprise</div>
            <div style={{ fontSize: 12, color: "var(--muted)", fontWeight: 800 }}>
              just one more thing
            </div>
          </div>
        </div>
      </header>

      <div className="container">
        <motion.section className="card soft stack" {...revealUp}>
          <h1 className="h1">You are loved 💖</h1>
          <p className="subtitle">
            This was made just for you.
          </p>

          <button className="btn btn-primary" onClick={() => nav("/")}>
            Start Again ↻
          </button>
        </motion.section>
      </div>
    </motion.main>
  );
}
