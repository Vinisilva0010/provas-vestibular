"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

const curtain = {
  closed: { clipPath: "inset(-10% -10% 110% -10%)" },
  open: { clipPath: "inset(-10% -10% -10% -10%)" },
};

/**
 * Opens content from top to bottom like a curtain, once.
 * The final inset is negative so hard shadows and tilted cards are not clipped.
 *
 * The outer element is never clipped and is the one watched for entering the
 * screen: a fully clipped element is never seen as visible by the browser, so
 * watching the clipped element itself left the content hidden forever.
 */
export function CurtainReveal({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div className={className} initial="closed" whileInView="open" viewport={{ once: true, amount: 0.15 }}>
      <motion.div variants={curtain} transition={{ duration: 0.8, ease: [0.65, 0, 0.35, 1] }}>
        {children}
      </motion.div>
    </motion.div>
  );
}
