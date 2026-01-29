import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import useFirstInteraction from "../utils/useFirstInteraction";

function MusicIcon({ muted }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M10 5v10.2a2.8 2.8 0 1 1-1.6-2.55V7.1l10-2.1v8.2a2.8 2.8 0 1 1-1.6-2.55V3.8L10 5Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      {muted && (
        <path
          d="M4.5 4.5l15 15"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
}

export default function MusicPlayer() {
  const audioRef = useRef(null);
  const hasInteracted = useFirstInteraction();

  const [muted, setMuted] = useState(true);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!audioRef.current) return;
    audioRef.current.loop = true;
    audioRef.current.volume = 0.7;
    setReady(true);
  }, []);

  // Start after first interaction
  useEffect(() => {
    const a = audioRef.current;
    if (!a || !ready) return;

    if (hasInteracted) {
      a.muted = muted;
      a.play().catch(() => {});
    }
  }, [hasInteracted, ready, muted]);

  const toggle = async () => {
    const a = audioRef.current;
    if (!a) return;

    const next = !muted;
    setMuted(next);
    a.muted = next;

    if (!next) {
      try {
        await a.play();
      } catch {}
    }
  };

  return (
    <>
      {/* Put your mp3 here: public/music/love.mp3 */}
      <audio ref={audioRef} src="/music/love.mp3" preload="auto" />
      <motion.button
        className="music-fab"
        onClick={toggle}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.98 }}
        aria-label={muted ? "Unmute music" : "Mute music"}
        title={muted ? "Unmute" : "Mute"}
      >
        <span className="music-dot" aria-hidden="true" />
        <MusicIcon muted={muted} />
        <span className="music-label">{muted ? "Muted" : "Music"}</span>
      </motion.button>
    </>
  );
}
