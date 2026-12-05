
"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface ShinyTextProps {
  children: ReactNode;
  className?: string;
}

export default function ShinyText({
  children,
  className = "",
}: ShinyTextProps) {
  return (
    <motion.span
      className={`shiny-text inline-block bg-clip-text text-transparent ${className}`}
      animate={{
        backgroundPosition: ["200% 0%", "-200% 0%"],
      }}
      transition={{
        duration: 3,
        ease: "linear",
        repeat: Infinity,
        repeatType: "loop",
      }}
    >
      {children}
    </motion.span>
  );
}
