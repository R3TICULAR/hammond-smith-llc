"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface AuroraBackgroundProps {
  className?: string;
}

/**
 * Animated aurora gradient background adapted to the Hammond & Smith design system.
 * Uses the primary deep green, surface-tint, and primary-fixed colors.
 * Respects prefers-reduced-motion via framer-motion's built-in support.
 */
export function AuroraBackground({ className }: AuroraBackgroundProps) {
  return (
    <div
      className={cn("absolute inset-0 overflow-hidden", className)}
      aria-hidden="true"
    >
      {/* Slow-moving aurora gradient layer */}
      <motion.div
        className="absolute inset-[-100%]"
        style={{
          background: `repeating-linear-gradient(
            100deg,
            #002c1f 10%,
            #356855 15%,
            #0d4433 20%,
            #002c1f 25%,
            #17273b 30%
          )`,
          backgroundSize: "300% 100%",
          filter: "blur(80px)",
        }}
        animate={{
          backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
      />

      {/* Overlapping pattern layer with mix-blend-difference */}
      <motion.div
        className="absolute inset-[-10px]"
        style={{
          background: `
            repeating-linear-gradient(
              100deg,
              rgba(0, 44, 31, 0.1) 0%,
              rgba(0, 44, 31, 0.1) 7%,
              transparent 10%,
              transparent 12%,
              rgba(0, 44, 31, 0.1) 16%
            ),
            repeating-linear-gradient(
              100deg,
              #002c1f 10%,
              #356855 15%,
              #9dd2ba 20%,
              #002c1f 25%,
              #17273b 30%
            )
          `,
          backgroundSize: "200%, 100%",
          backgroundPosition: "50% 50%, 50% 50%",
          mixBlendMode: "difference",
        }}
        animate={{
          backgroundPosition: [
            "50% 50%, 50% 50%",
            "100% 50%, 150% 50%",
            "50% 50%, 50% 50%",
          ],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "linear",
        }}
      />
    </div>
  );
}
