import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { pageMotion, revealUp } from "../utils/motionPresets";
import MagneticButton from "../components/MagneticButton";

export default function Cover() {
  const nav = useNavigate();

  return (
    <motion.main className="app-shell" {...pageMotion}>
      <header className="top-nav">
        <div className="brand">
          <div className="brand-badge"><span>♡</span></div>
          <div>
            <div style={{ fontWeight: 900 }}>My Love Gift</div>
            <div style={{ fontSize: 12, color: "var(--muted)", fontWeight: 800 }}>
              a tiny story, just for you
            </div>
          </div>
        </div>

        <div className="nav-actions">
          <div className="pill"><small>tap anywhere → music starts</small></div>
        </div>
      </header>

      <div className="container">
        <motion.section className="hero-card card soft" {...revealUp}>
          <div className="hero-sheen" aria-hidden="true" />
          <div className="hero-content">
            <h1 className="h1">
              A little <span className="doodle-underline">love story</span> for you 💗
            </h1>
            <p className="subtitle">
              Soft pages, floating hearts, and a sweet surprise at the end.
            </p>

            <div className="row" style={{ marginTop: 10 }}>
              <MagneticButton className="btn btn-primary" onClick={() => nav("/gallery")}>
                Open Gift <span aria-hidden="true">→</span>
              </MagneticButton>

              <MagneticButton className="btn btn-ghost" onClick={() => nav("/letter")}>
                Read Letter ✉️
              </MagneticButton>
            </div>

            <div className="badge" style={{ marginTop: 10 }}>
              ✨ scrapbook vibes • premium motion • original design
            </div>
          </div>
        </motion.section>
      </div>
    </motion.main>
  );
}
