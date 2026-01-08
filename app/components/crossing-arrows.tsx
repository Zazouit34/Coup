"use client";

import { motion } from "framer-motion";

const duration = 3.8;
const delay = 1.2;
const OFFSCREEN_X = "60vw";

export default function CrossingArrows() {
  return (
    <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">

      {/* Left → Right */}
      <motion.img
        src="/images/go-left.png"
        className="absolute left-1/2 top-[65%] h-14 w-auto"
        initial={{ x: OFFSCREEN_X, y: 200, opacity: 0 }} // ✅ FIX
        animate={{
          x: [OFFSCREEN_X, "0vw", `-${OFFSCREEN_X}`],
          y: [200, -40, -160],
          opacity: 1,
        }}
        transition={{
          duration,
          delay,
          ease: "linear",
        }}
      />

      {/* Right → Left */}
      <motion.img
        src="/images/go-right.png"
        className="absolute left-1/2 top-[65%] h-14 w-auto"
        initial={{ x: `-${OFFSCREEN_X}`, y: 200, opacity: 0 }} // ✅ FIX
        animate={{
          x: [`-${OFFSCREEN_X}`, "0vw", OFFSCREEN_X],
          y: [200, 40, -120],
          opacity: 1,
        }}
        transition={{
          duration,
          delay,
          ease: "linear",
        }}
      />

    </div>
  );
}
