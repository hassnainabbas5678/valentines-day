import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { pageMotion, revealUp } from "../utils/motionPresets";
import EnvelopeLetter from "../components/EnvelopeLetter";

export default function Letter() {
  const nav = useNavigate();

  return (
    <motion.main className="app-shell" {...pageMotion}>
      <header className="top-nav">
        <div className="brand">
          <div className="brand-badge"><span>✉</span></div>
          <div>
            <div style={{ fontWeight: 900 }}>A Letter</div>
            <div style={{ fontSize: 12, color: "var(--muted)", fontWeight: 800 }}>
              just from me to you
            </div>
          </div>
        </div>

        <div className="nav-actions">
          <button className="btn btn-ghost" onClick={() => nav("/lilies")}>
            Next: Lilies →
          </button>
        </div>
      </header>

      <div className="container">
        <motion.section className="card soft stack letter-stage" {...revealUp}>
          <div className="card-header">
            <h1 className="h1">
              A letter sealed with <span className="doodle-underline">love</span> 💌
            </h1>
            <p className="subtitle">
              Tap the envelope to open it.
            </p>
          </div>

          <EnvelopeLetter
            message={`Hey you,

I don’t know how to say everything perfectly,
but I know this:

You make ordinary moments feel special.
You make me smile without trying.
And you matter to me — more than words on a screen.

This little site is just a tiny reflection
of how much you mean to me. 💗`}
          />

          <div className="row">
            <button className="btn btn-ghost" onClick={() => nav("/gallery")}>
              ← Back
            </button>
            <button className="btn btn-primary" onClick={() => nav("/lilies")}>
              Flowers for you 💐
            </button>
          </div>
        </motion.section>
      </div>
    </motion.main>
  );
}
