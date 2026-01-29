import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { pageMotion, revealUp } from "../utils/motionPresets";
import LilyBouquet from "../components/LilyBouquet";
import SparkleBurst from "../components/SparkleBurst";

export default function Lilies() {
  const nav = useNavigate();

  return (
    <motion.main className="app-shell" {...pageMotion}>
      <header className="top-nav">
        <div className="brand">
          <div className="brand-badge"><span>✿</span></div>
          <div>
            <div style={{ fontWeight: 900 }}>Lilies</div>
            <div style={{ fontSize: 12, color: "var(--muted)", fontWeight: 800 }}>
              just for you
            </div>
          </div>
        </div>

        <div className="nav-actions">
          <button className="btn btn-ghost" onClick={() => nav("/surprise")}>
            Next: Surprise →
          </button>
        </div>
      </header>

      <div className="container">
        <motion.section className="card soft stack lily-stage" {...revealUp}>
          <div className="card-header">
            <h1 className="h1">
              Here are lilies for you 💐
            </h1>
            <p className="subtitle">
              Because you love them.
            </p>
          </div>

          <SparkleBurst>
            <LilyBouquet />
          </SparkleBurst>

          <div className="row">
            <button className="btn btn-ghost" onClick={() => nav("/letter")}>
              ← Back
            </button>
            <button className="btn btn-primary" onClick={() => nav("/surprise")}>
              Final Surprise ✨
            </button>
          </div>
        </motion.section>
      </div>
    </motion.main>
  );
}
