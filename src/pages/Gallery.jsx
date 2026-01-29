import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { pageMotion, revealUp } from "../utils/motionPresets";
import PolaroidCard from "../components/PolaroidCard";
import VideoMontage from "../components/VideoMontage";

const memories = [
  { src: "/src/assets/images/memory-1.jpg", caption: "That day felt like a soft sunrise." },
  { src: "/src/assets/images/memory-2.jpg", caption: "Laughs that stayed with me." },
  { src: "/src/assets/images/memory-3.jpg", caption: "A moment I replay in my head." },
  { src: "/src/assets/images/memory-4.jpg", caption: "Even the silence was sweet." },
  { src: "/src/assets/images/memory-5.jpg", caption: "Tiny details, big feelings." }
];

export default function Gallery() {
  const nav = useNavigate();

  return (
    <motion.main className="app-shell" {...pageMotion}>
      <header className="top-nav">
        <div className="brand">
          <div className="brand-badge"><span>✿</span></div>
          <div>
            <div style={{ fontWeight: 900 }}>Memories</div>
            <div style={{ fontSize: 12, color: "var(--muted)", fontWeight: 800 }}>
              scrapbook moments
            </div>
          </div>
        </div>

        <div className="nav-actions">
          <button className="btn btn-ghost" onClick={() => nav("/letter")}>
            Next: Letter →
          </button>
        </div>
      </header>

      <div className="container">
        <motion.section className="card soft stack" {...revealUp}>
          <div className="card-header">
            <h1 className="h1">Our tiny gallery 📷</h1>
            <p className="subtitle">
              Add photos in <code>src/assets/images</code> (memory-1.jpg, memory-2.jpg…)
            </p>
          </div>

          <div className="polaroid-grid">
            {memories.map((m, idx) => (
              <PolaroidCard key={idx} src={m.src} caption={m.caption} index={idx} />
            ))}
          </div>

          {/* NEW: Video montage section */}
          <VideoMontage
            src="/videos/montage.mp4"
            title="A little edit I made for you 🎞️"
            caption="Short clips, sweet moments — all in one place."
          />

          <div className="row">
            <button className="btn btn-ghost" onClick={() => nav("/")}>← Back</button>
            <button className="btn btn-primary" onClick={() => nav("/letter")}>
              Open the Letter ✉️
            </button>
          </div>
        </motion.section>
      </div>
    </motion.main>
  );
}
