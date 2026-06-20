"use client";

import { motion } from "framer-motion";
import { fadeUp } from "@/lib/animations/variants";

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  trigger?: "mount" | "inView";
  className?: string;
}

export function Reveal({ children, delay = 0, trigger = "inView", className }: RevealProps) {
  const transition = {
    duration: 0.5,
    ease: [0.22, 1, 0.36, 1] as const,
    delay,
  };

  if (trigger === "mount") {
    return (
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        transition={transition}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-96px 0px -40px 0px" }}
      variants={fadeUp}
      transition={transition}
      className={className}
    >
      {children}
    </motion.div>
  );
}
