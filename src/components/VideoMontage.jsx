import { motion } from "framer-motion";

export default function VideoMontage({
  src = "/videos/montage.mp4",
  title = "A little edit I made for you 🎞️",
  caption = "Tiny clips, big feelings. Play it whenever you miss a smile."
}) {
  return (
    <motion.section
      className="montage card soft stack"
      initial={{ opacity: 0, y: 18, filter: "blur(10px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
      transition={{ duration: 0.7, ease: "easeOut" }}
    >
      <div className="card-header">
        <h2 className="h2">{title}</h2>
        <p className="subtitle">{caption}</p>
      </div>

      <div className="montage-frame">
        <video
          className="montage-video"
          src={src}
          controls
          playsInline
          preload="metadata"
        />
        <div className="montage-glow" aria-hidden="true" />
      </div>

      <div className="montage-note">
        Tip: Export in <strong>1080p</strong> if possible for crisp quality.
      </div>
    </motion.section>
  );
}
