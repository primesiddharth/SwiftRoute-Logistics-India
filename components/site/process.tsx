'use client';

import { motion } from 'framer-motion';
import { ClipboardList, Route, Send, Radar, PackageCheck } from 'lucide-react';
import { fadeUp, stagger } from '@/lib/motion';

const steps = [
  {
    icon: ClipboardList,
    title: 'Requirement',
    desc: 'We capture your cargo, timeline and constraints to scope the right solution.',
  },
  {
    icon: Route,
    title: 'Route Planning',
    desc: 'Optimal lanes, vehicle selection and scheduling are mapped for efficiency.',
  },
  {
    icon: Send,
    title: 'Dispatch',
    desc: 'The right vehicle and crew are assigned and rolled out on schedule.',
  },
  {
    icon: Radar,
    title: 'Tracking',
    desc: 'Live coordination and status visibility from origin through transit.',
  },
  {
    icon: PackageCheck,
    title: 'Delivery',
    desc: 'Safe, confirmed handover with proof of delivery and closure reporting.',
  },
];

export function Process() {
  return (
    <section className="relative py-24 lg:py-32">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-white via-sky-50/30 to-white" />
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
            How We Work
          </motion.span>
          <motion.h2
            variants={fadeUp}
            className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-brand-deep sm:text-4xl text-balance"
          >
            A Clear Process from Request to Delivery
          </motion.h2>
        </motion.div>

        <div className="relative mt-16">
          {/* Connecting line */}
          <div className="absolute left-0 right-0 top-8 hidden h-px bg-gradient-to-r from-transparent via-brand-blue/30 to-transparent lg:block" />

          <motion.div
            variants={stagger(0.12)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
            className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4"
          >
            {steps.map((s, i) => (
              <motion.div
                key={s.title}
                variants={fadeUp}
                className="relative flex flex-col items-center text-center"
              >
                <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl border border-border bg-white text-brand-blue shadow-premium transition-transform duration-300 hover:scale-110">
                  <s.icon className="h-7 w-7" />
                  <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-brand-blue to-brand-sky text-[11px] font-bold text-white shadow-glow">
                    {i + 1}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-base font-semibold text-brand-deep">
                  {s.title}
                </h3>
                <p className="mt-2 max-w-[14rem] text-sm leading-relaxed text-muted-foreground">
                  {s.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
