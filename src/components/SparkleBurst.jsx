import confetti from "canvas-confetti";

export default function SparkleBurst({ children }) {
  const fire = () => {
    confetti({
      particleCount: 70,
      spread: 90,
      origin: { y: 0.6 },
      colors: ["#ff4d88", "#ff7aa8", "#ffffff"]
    });
  };

  return (
    <div onClick={fire} style={{ cursor: "pointer" }}>
      {children}
    </div>
  );
}
