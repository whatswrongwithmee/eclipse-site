"use client";

import { motion } from "framer-motion";

/**
 * App-Router template: re-mounts on every route change, so framer-motion
 * `initial` runs and we get a fade/slide-up on navigation.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
