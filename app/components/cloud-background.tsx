/* Cloud footer background with rise-in animation */
"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function CloudBackground() {
  return (
    <motion.div
      className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center"
      initial={{ y: 140, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 110, damping: 20, delay: 0.8 }}
    >
      <motion.div
        className="relative w-[110vw] max-w-[1600px] max-h-[650px] h-[50vh] min-h-[280px] bg-bottom bg-cover"
        style={{
          backgroundImage: 'url("/images/clouds.png")',
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center bottom",
          transform: "translateY(20%)",
        }}
      >
        <div className="pointer-events-auto absolute bottom-20 left-1/2 -translate-x-1/2 flex flex-col items-center justify-end gap-2 pb-14">
          <span className="text-sm">scroll to learn more</span>
          <Image
            src="/images/arrow-down-04.png"
            alt="Scroll down arrow"
            width={22}
            height={22}
            priority
          />
        </div>
      </motion.div>
    </motion.div>
  );
}

