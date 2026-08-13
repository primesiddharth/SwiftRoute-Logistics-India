'use client';

import { motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

export function ScrollToTop() {
  return (
    <motion.a
      href="#home"
      aria-label="Scroll to top"
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: false }}
      className="group fixed bottom-6 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-border bg-white/90 text-brand-blue shadow-premium backdrop-blur transition-all duration-300 hover:scale-110 hover:shadow-glow"
    >
      <ArrowUp className="h-5 w-5 transition-transform group-hover:-translate-y-0.5" />
    </motion.a>
  );
}
