'use client';

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { fadeUp, stagger } from '@/lib/motion';

const testimonials = [
  {
    name: 'Rajesh Menon',
    role: 'Supply Chain Head, Nexus Manufacturing',
    avatar:
      'https://images.pexels.com/photos/7580763/pexels-photo-7580763.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    rating: 5,
    quote:
      'SwiftRoute has been our logistics backbone for three years. Their on-time rate is the best we have seen from any Indian transporter. The team treats our commitments as their own.',
  },
  {
    name: 'Priya Sharma',
    role: 'Operations Director, Velox Retail',
    avatar:
      'https://images.pexels.com/photos/14208763/pexels-photo-14208763.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    rating: 5,
    quote:
      'Their last-mile delivery transformed our store replenishment cycle. Real-time coordination and transparent communication meant we always knew where our stock was. Genuinely a premium service.',
  },
  {
    name: 'Aditya Verma',
    role: 'Founder, Verma Industrials',
    avatar:
      'https://images.pexels.com/photos/7580994/pexels-photo-7580994.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    rating: 5,
    quote:
      'We moved our full truck load business to SwiftRoute and never looked back. Professional fleet, careful handling, and a team that picks up the phone. They simply deliver.',
  },
  {
    name: 'Anjali Reddy',
    role: 'Procurement Lead, Lumen Pharma',
    avatar:
      'https://images.pexels.com/photos/7752788/pexels-photo-7752788.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    rating: 5,
    quote:
      'Temperature-sensitive cargo is high-risk for us, and SwiftRoute handled it flawlessly. Safety-first approach, documented proof of delivery, and zero complaints from our warehouse teams.',
  },
];

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);

  const go = useCallback((next: number) => {
    setIndex((prev) => {
      setDir(next > prev ? 1 : -1);
      return (next + testimonials.length) % testimonials.length;
    });
  }, []);

  const t = testimonials[index];

  return (
    <section className="relative py-24 lg:py-32">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-white via-sky-50/40 to-white" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="mx-auto max-w-2xl text-center"
        >
          <motion.span
            variants={fadeUp}
            className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-blue"
          >
            Testimonials
          </motion.span>
          <motion.h2
            variants={fadeUp}
            className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-brand-deep sm:text-4xl text-balance"
          >
            Trusted by Businesses Across India
          </motion.h2>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="relative mx-auto mt-14 max-w-4xl"
        >
          <div className="relative overflow-hidden rounded-3xl border border-border bg-white p-8 shadow-premium sm:p-12">
            <Quote className="absolute right-8 top-8 h-16 w-16 text-brand-blue/8" />

            <AnimatePresence mode="wait" custom={dir}>
              <motion.div
                key={index}
                custom={dir}
                initial={{ opacity: 0, x: dir * 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: dir * -40 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="relative"
              >
                <div className="flex gap-1">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="mt-6 font-display text-xl font-medium leading-relaxed text-brand-deep sm:text-2xl">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-8 flex items-center gap-4">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="h-12 w-12 rounded-full object-cover ring-2 ring-brand-blue/20"
                    loading="lazy"
                  />
                  <div>
                    <p className="font-semibold text-brand-deep">{t.name}</p>
                    <p className="text-sm text-muted-foreground">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-8 flex items-center justify-between">
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => go(i)}
                    aria-label={`Go to testimonial ${i + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      i === index ? 'w-8 bg-brand-blue' : 'w-2 bg-border hover:bg-brand-blue/40'
                    }`}
                  />
                ))}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => go(index - 1)}
                  aria-label="Previous testimonial"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-brand-ink transition-colors hover:bg-accent hover:text-brand-blue"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  onClick={() => go(index + 1)}
                  aria-label="Next testimonial"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-brand-ink transition-colors hover:bg-accent hover:text-brand-blue"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
