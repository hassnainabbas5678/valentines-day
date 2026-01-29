import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";

export default function PolaroidCard({ src, caption, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18, rotate: (index % 2 ? 1 : -1) * 2 }}
      animate={{ opacity: 1, y: 0, rotate: (index % 2 ? 1 : -1) * 2 }}
      transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.06 }}
    >
      <Tilt
        className="polaroid"
        tiltMaxAngleX={10}
        tiltMaxAngleY={12}
        perspective={900}
        glareEnable
        glareMaxOpacity={0.18}
        glareColor="white"
        glarePosition="all"
        scale={1.02}
        transitionSpeed={1200}
      >
        <div className="polaroid-tape t1" aria-hidden="true" />
        <div className="polaroid-tape t2" aria-hidden="true" />

        <div className="polaroid-frame">
          <div className="polaroid-photo" role="img" aria-label="Memory photo">
            <img
              src={src}
              alt="Memory"
              onError={(e) => {
                e.currentTarget.style.display = "none";
                e.currentTarget.parentElement.classList.add("photo-missing");
              }}
            />
          </div>

          <div className="polaroid-caption">
            <span className="caption-heart" aria-hidden="true">♥</span>
            <p>{caption}</p>
          </div>
        </div>
      </Tilt>
    </motion.div>
  );
}
