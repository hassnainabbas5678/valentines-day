import { motion } from "framer-motion";
import { useState } from "react";

export default function EnvelopeLetter({ message }) {
  const [open, setOpen] = useState(false);

  return (
    <div className={`envelope-wrap ${open ? "open" : ""}`}>
      <motion.div
        className="envelope"
        onClick={() => setOpen((v) => !v)}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <div className="env-back" />
        <div className="env-paper">
          <div className="letter-paper">
            <p className="letter-hand">
              {message}
            </p>
          </div>
        </div>
        <div className="env-front" />
        <div className="env-flap" />
      </motion.div>

      <div className="env-hint">
        {open ? "tap to close ✉️" : "tap to open 💌"}
      </div>
    </div>
  );
}
