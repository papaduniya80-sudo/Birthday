
import { motion } from "framer-motion";

const stickers = [
  { emoji: "🌷", top: "15%", left: "4%", delay: 0 },
  { emoji: "🐈", top: "35%", right: "4%", delay: 1 },
  { emoji: "💗", top: "65%", left: "3%", delay: 2 },
  { emoji: "👑", top: "80%", right: "5%", delay: 0.5 },
  { emoji: "🍦", top: "45%", left: "7%", delay: 1.5 },
  { emoji: "💕", top: "20%", right: "8%", delay: 2.5 },
];

export function FloatingCuteStickers() {
  return (
    <div className="fixed inset-0 pointer-events-none z-40 overflow-hidden">
      {stickers.map((sticker, index) => (
        <motion.div
          key={index}
          className="absolute text-3xl sm:text-4xl"
          style={{
            top: sticker.top,
            left: sticker.left,
            right: sticker.right,
          }}
          animate={{
            y: [0, -18, 0],
            rotate: [0, 12, -12, 0],
            scale: [1, 1.15, 1],
          }}
          transition={{
            duration: 4 + index,
            repeat: Infinity,
            delay: sticker.delay,
            ease: "easeInOut",
          }}
        >
          {sticker.emoji}
        </motion.div>
      ))}
    </div>
  );
}
