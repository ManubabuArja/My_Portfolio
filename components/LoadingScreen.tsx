"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LoadingScreen() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 900);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-base"
          aria-hidden="true"
        >
          <div className="font-mono text-sm text-ink-muted">
            <span className="text-accent-cyan">$</span> booting_portfolio
            <span className="animate-blink">_</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
