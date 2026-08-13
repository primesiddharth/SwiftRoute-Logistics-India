'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Phone, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { fadeUp, stagger } from '@/lib/motion';

export function CTA() {
  return (
    <section className="relative py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="relative overflow-hidden rounded-[2rem] border border-brand-blue/20 bg-gradient-to-br from-brand-blue via-brand-blue to-brand-sky p-10 text-center text-white shadow-glow sm:p-16"
        >
          <div className="absolute inset-0 bg-grid opacity-15" />
          <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

          <div className="relative">
            <motion.h2
              variants={fadeUp}
              className="mx-auto max-w-2xl font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl text-balance"
            >
              Ready to Move Your Business Forward?
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="mx-auto mt-5 max-w-xl text-lg text-white/85"
            >
              Get a tailored logistics quote today, or speak directly with our
              team. Your next reliable route starts here.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-9 flex flex-wrap items-center justify-center gap-4"
            >
              <Button
                asChild
                size="lg"
                className="group rounded-full bg-white text-brand-blue hover:bg-white/90 shadow-lg"
              >
                <Link href="#contact">
                  Get a Quote
                  <ArrowRight className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="group rounded-full border-white/40 bg-white/10 text-white backdrop-blur hover:bg-white/20"
              >
                <a href="tel:9845072631">
                  <Phone className="mr-1.5 h-4 w-4" />
                  Call 98450 72631
                </a>
              </Button>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="mt-8 flex items-center justify-center gap-2 text-sm text-white/80"
            >
              <MapPin className="h-4 w-4" />
              44, Transport Nagar, Bengaluru – 560022
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
