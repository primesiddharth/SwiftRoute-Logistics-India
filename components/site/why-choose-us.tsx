'use client';

import { motion } from 'framer-motion';
import {
  PackageCheck,
  Users,
  Radio,
  ShieldCheck,
  SlidersHorizontal,
  MessagesSquare,
} from 'lucide-react';
import { fadeUp, stagger } from '@/lib/motion';

const reasons = [
  {
    icon: PackageCheck,
    title: 'Reliable Delivery',
    desc: 'Documented handling and strict SLAs keep your shipments predictable, shipment after shipment.',
  },
  {
    icon: Users,
    title: 'Experienced Team',
    desc: 'A decade of operational know-how behind every route plan, dispatch and delivery.',
  },
  {
    icon: Radio,
    title: 'Real-Time Coordination',
    desc: 'Live status updates and proactive intervention keep goods moving without surprises.',
  },
  {
    icon: ShieldCheck,
    title: 'Safety First',
    desc: 'Sealed cargo, trained crews and insured handling protect what matters most to you.',
  },
  {
    icon: SlidersHorizontal,
    title: 'Flexible Solutions',
    desc: 'Vehicle type, routing and scheduling shaped around your operational reality.',
  },
  {
    icon: MessagesSquare,
    title: 'Transparent Communication',
    desc: 'A single point of contact and clear reporting — no black boxes, no runaround.',
  },
];

export function WhyChooseUs() {
  return (
    <section id="why-us" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          {/* Left intro */}
          <motion.div
            variants={stagger(0.1)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
            className="lg:sticky lg:top-28 lg:self-start"
          >
            <motion.span
              variants={fadeUp}
              className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-blue"
            >
              Why Choose Us
            </motion.span>
            <motion.h2
              variants={fadeUp}
              className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-brand-deep sm:text-4xl text-balance"
            >
              The Partner Businesses Trust to Keep Moving
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="mt-5 text-lg leading-relaxed text-muted-foreground"
            >
              We earn repeat business the hard way — by showing up on time,
              communicating honestly, and treating every consignment as if our
              own reputation rides on it. Because it does.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-8 rounded-3xl border border-border bg-gradient-to-br from-brand-blue to-brand-sky p-7 text-white shadow-glow"
            >
              <p className="font-display text-2xl font-bold leading-snug">
                &ldquo;SwiftRoute turned our logistics from a risk into a
                competitive advantage.&rdquo;
              </p>
              <p className="mt-3 text-sm text-white/80">
                — Operations Head, Manufacturing Client
              </p>
            </motion.div>
          </motion.div>

          {/* Right grid */}
          <motion.div
            variants={stagger(0.08)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
            className="grid gap-5 sm:grid-cols-2"
          >
            {reasons.map((r, i) => (
              <motion.div
                key={r.title}
                variants={fadeUp}
                className="group relative overflow-hidden rounded-3xl border border-border bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-premium"
              >
                <span className="absolute left-0 top-0 h-1 w-0 rounded-br-full bg-gradient-to-r from-brand-blue to-brand-sky transition-all duration-500 group-hover:w-full" />
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-blue/10 text-brand-blue transition-all duration-300 group-hover:bg-brand-blue group-hover:text-white">
                  <r.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold text-brand-deep">
                  {r.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {r.desc}
                </p>
                <span className="absolute right-5 top-5 font-display text-5xl font-bold text-brand-blue/5 transition-colors duration-300 group-hover:text-brand-blue/10">
                  0{i + 1}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
