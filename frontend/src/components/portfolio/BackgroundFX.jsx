import { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function BackgroundFX() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 30, stiffness: 150 };
  const glowX = useSpring(mouseX, springConfig);
  const glowY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e) => {
      // Position the 300px glow center at the mouse coordinates
      mouseX.set(e.clientX - 150);
      mouseY.set(e.clientY - 150);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {/* subtle grid */}
      <div className="absolute inset-0 grid-bg opacity-70" />

      {/* Interactive Cursor Glow */}
      <motion.div
        className="absolute w-[300px] h-[300px] rounded-full opacity-20 filter blur-[80px]"
        style={{
          left: glowX,
          top: glowY,
          background: "radial-gradient(circle, #3B82F6 0%, transparent 70%)",
        }}
      />

      {/* floating blobs */}
      <motion.div
        aria-hidden
        className="blob"
        style={{
          width: 520,
          height: 520,
          top: "-120px",
          left: "-140px",
          background: "radial-gradient(circle at 30% 30%, #3B82F6, transparent 60%)",
        }}
        animate={{
          x: [0, 30, -20, 0],
          y: [0, -40, 20, 0],
          scale: [1, 1.05, 0.95, 1],
        }}
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        aria-hidden
        className="blob"
        style={{
          width: 600,
          height: 600,
          bottom: "-150px",
          right: "-150px",
          background: "radial-gradient(circle at 70% 70%, #6366F1, transparent 60%)",
        }}
        animate={{
          x: [0, -40, 30, 0],
          y: [0, 30, -30, 0],
          scale: [1, 0.95, 1.05, 1],
        }}
        transition={{
          duration: 16,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        aria-hidden
        className="blob"
        style={{
          width: 400,
          height: 400,
          top: "40%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          background: "radial-gradient(circle at 50% 50%, #06B6D4, transparent 60%)",
        }}
        animate={{
          x: [0, 20, -30, 0],
          y: [0, 30, -10, 0],
          scale: [1, 1.02, 0.98, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </div>
  );
}

