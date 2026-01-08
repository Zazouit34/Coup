/* Floating birds background with gentle rise-in */
"use client";

import { motion } from "framer-motion";

export default function BirdsBackground() {
  return (
    <motion.div
      className="pointer-events-none absolute inset-0 z-0 flex justify-center"
      initial={{ y: 120, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 120, damping: 22, delay: 0.8 }}
    >
      <motion.div
        className="h-full w-[75vw] bg-center bg-contain"
        style={{
          backgroundImage: 'url("/images/birds.png")',
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
          transform: "translateY(10%)",
        }}
      />
    </motion.div>
  );
}

