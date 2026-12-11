
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import {
  Heart,
  Sparkles,
  Palette,
  X,
  ArrowRight,
  ImagePlus,
} from "lucide-react";

// Add your drawing photos here whenever you want.

const drawings: {
  id: number;
  url: string;
  caption: string;
  date: string;
  rotation: number;
}[] = [
  { id: 1, url: "/IMG_20261016_102823.jpg", caption: "your angelic eyes❤️", date: "My Diary", rotation: -3 },
  { id: 2, url: "/IMG_20261016_102831.jpg", caption: "A little piece of my heart💗", date: "My Diary", rotation: 2 },
  { id: 3, url: "/14.png", caption: "Written with Love🌷", date: "My Diary", rotation: -2 },
  { id: 4, url: "/13.jpg", caption: "Written with Love❤️", date: "My Diary", rotation: 3 },
  { id: 5, url: "/12.jpg", caption: "Written with Love", date: "My Diary", rotation: -2 },
  { id: 6, url: "/11.jpg", caption: "From my heart💓", date: "My Diary", rotation: 2 },
  { id: 7, url: "/10.jpg", caption: "US When?❤️", date: "My Diary", rotation: -3 },
  { id: 8, url: "/9.jpg", caption: "You mean The World To Me💗", date: "My Diary", rotation: 2 },
  { id: 9, url: "/8.jpg", caption: "Ribbon For UR Angelic Hair🌷", date: "My Diary", rotation: -2 },
  { id: 10, url: "/1.png", caption: "Made with Love🎂", date: "My Diary", rotation: -2 },
  { id: 11, url: "/7.jpg", caption: "To Protect You From Sunlight❤️", date: "My Diary", rotation: 3 },
  { id: 12, url: "/6.jpg", caption: "IT Have Crystal But Not Beautiful Than Your eyes💠", date: "My Diary", rotation: -2 },
  { id: 13, url: "/5.jpg", caption: "From my heart💓", date: "My Diary", rotation: 2 },
  { id: 14, url: "/4.jpg", caption: "Earring For U🌷", date: "My Diary", rotation: -2 },
  { id: 15, url: "/3.jpg", caption: "Another One❤️", date: "My Diary", rotation: 3 },
  { id: 16, url: "/2.jpg", caption: "FOR uhmm💠", date: "My Diary", rotation: -2 },
];

export default function Drawings() {
  const [selectedDrawing, setSelectedDrawing] =
    useState<(typeof drawings)[number] | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-purple-50 relative overflow-hidden">

      {/* Soft background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-pink-200/20 via-transparent to-transparent pointer-events-none" />

      <motion.div
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.1, 0.18, 0.1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[500px] sm:w-[700px] sm:h-[700px] bg-gradient-to-r from-pink-300/25 to-purple-300/25 rounded-full blur-[100px]"
      />

      {/* Floating decorations */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-pink-300/50"
            style={{
              left: `${10 + i * 16}%`,
              top: `${12 + (i % 3) * 25}%`,
            }}
            animate={{
              y: [0, -15, 0],
              rotate: [0, 15, -15, 0],
              opacity: [0.25, 0.6, 0.25],
            }}
            transition={{
              duration: 3 + i,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <Heart size={16 + (i % 3) * 5} fill="currentColor" />
          </motion.div>
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">

        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12 sm:mb-16 lg:mb-20"
        >
          <div className="flex items-center justify-center gap-3 mb-7">
            <Sparkles className="text-pink-400 w-5 h-5" />
            <div className="h-px w-12 bg-pink-300" />
            <Heart className="text-rose-500 fill-rose-400 w-5 h-5" />
            <div className="h-px w-12 bg-pink-300" />
            <Sparkles className="text-pink-400 w-5 h-5" />
          </div>

          <motion.h1
            animate={{
              textShadow: [
                "0 0 15px rgba(244,114,182,0.1)",
                "0 0 22px rgba(244,114,182,0.2)",
                "0 0 15px rgba(244,114,182,0.1)",
              ],
            }}
            transition={{ duration: 3, repeat: Infinity }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-handwriting text-transparent bg-clip-text bg-gradient-to-r from-rose-600 via-pink-600 to-purple-600 leading-tight px-4"
          >
            My Little Art Gallery
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-sm sm:text-base md:text-lg text-gray-600 font-serif italic max-w-2xl mx-auto mt-5 px-4"
          >
            Every little drawing holds a piece of my heart. 
            Made with love, just for you.
          </motion.p>

          <div className="flex justify-center gap-2 mt-7">
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                animate={{ y: [0, -7, 0], opacity: [0.3, 0.7, 0.3] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.3,
                }}
              >
                <Heart className="w-3 h-3 text-pink-400 fill-pink-300" />
              </motion.div>
            ))}
          </div>
        </motion.header>

        {/* Gallery */}
        {drawings.length > 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 mb-20"
          >
            {drawings.map((drawing, index) => (
              <motion.button
                type="button"
                key={drawing.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -8, rotate: 0, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setSelectedDrawing(drawing)}
                className="bg-white p-3 pb-6 shadow-xl shadow-pink-200/40 cursor-pointer text-center"
                style={{ rotate: drawing.rotation }}
              >
                <img
                  src={drawing.url}
                  alt={drawing.caption}
                  className="w-full aspect-[4/5] object-contain bg-rose-50"
                  loading="lazy"
                />
                <p className="font-handwriting text-xl sm:text-2xl text-gray-800 mt-4">
                  {drawing.caption}
                </p>
                <p className="font-serif italic text-sm text-gray-400 mt-1">
                  {drawing.date}
                </p>
              </motion.button>
            ))}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="max-w-xl mx-auto text-center py-12 sm:py-16 px-6 bg-white/50 backdrop-blur-sm rounded-3xl border border-pink-100 shadow-lg shadow-pink-100/40 mb-16"
          >
            <motion.div
              animate={{ rotate: [0, -8, 8, 0], scale: [1, 1.08, 1] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="inline-flex p-5 rounded-full bg-pink-100 mb-5"
            >
              <Palette className="w-10 h-10 text-pink-500" />
            </motion.div>

            <h2 className="font-handwriting text-3xl sm:text-4xl text-rose-600 mb-3">
              A little space for your art
            </h2>

            <p className="font-serif italic text-gray-500 leading-relaxed">
              My beautiful Drawings Will Live For You.
              Every sketch, every little detail, every bit of love.
            </p>

            <div className="flex items-center justify-center gap-2 mt-6 text-pink-400">
              <ImagePlus size={18} />
              <span className="text-sm font-handwriting">
                Gallery waiting for your drawings
              </span>
            </div>
          </motion.div>
        )}

        {/* Bottom message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center py-10"
        >
          <p className="font-handwriting text-xl sm:text-2xl text-pink-600 mb-7">
            Every line is drawn with love. ❤️
          </p>

          <Link href="/surprise">
            <motion.button
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-rose-500 via-pink-500 to-purple-500 text-white rounded-full font-serif shadow-xl shadow-pink-300/40"
            >
              Let's see the surprise
              <ArrowRight size={19} />
            </motion.button>
          </Link>
        </motion.div>
      </div>

      {/* Full size drawing preview */}
      <AnimatePresence>
        {selectedDrawing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedDrawing(null)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.8, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="relative bg-white p-3 pb-6 rounded-sm shadow-2xl max-w-lg w-full"
            >
              <button
                type="button"
                onClick={() => setSelectedDrawing(null)}
                aria-label="Close drawing"
                className="absolute -top-3 -right-3 rounded-full bg-rose-500 text-white p-2 shadow-lg"
              >
                <X size={20} />
              </button>

              <img
                src={selectedDrawing.url}
                alt={selectedDrawing.caption}
                className="w-full max-h-[70vh] object-contain bg-rose-50"
              />

              <p className="font-handwriting text-2xl text-center text-gray-800 mt-4">
                {selectedDrawing.caption}
              </p>
              <p className="font-serif italic text-center text-gray-400 text-sm">
                {selectedDrawing.date}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
