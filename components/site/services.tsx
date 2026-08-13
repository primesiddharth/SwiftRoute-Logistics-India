'use client';

import { motion } from 'framer-motion';
import {
  Truck,
  Boxes,
  Zap,
  Ship,
  Bike,
  Workflow,
  ArrowUpRight,
} from 'lucide-react';
import { fadeUp, stagger } from '@/lib/motion';

const services = [
  {
    icon: Truck,
    title: 'Full Truck Load',
    desc: 'Dedicated end-to-end transport for high-volume consignments with direct, non-stop routing and sealed cargo security.',
    tag: 'FTL',
  },
  {
    icon: Boxes,
    title: 'Part Load Transportation',
    desc: 'Cost-efficient shared-load shipping for smaller consignments, consolidated across our live route network.',
    tag: 'PTL',
  },
  {
    icon: Zap,
    title: 'Express Delivery',
    desc: 'Time-critical freight moved on priority lanes with expedited handling and guaranteed delivery windows.',
    tag: 'Priority',
  },
  {
    icon: Ship,
    title: 'Freight Transportation',
    desc: 'Heavy and oversized cargo managed with specialised equipment, permits and multi-modal coordination.',
    tag: 'Freight',
  },
  {
    icon: Bike,
    title: 'Last-Mile Delivery',
    desc: 'Reliable urban distribution that connects your goods to the final doorstep with live proof of delivery.',
    tag: 'Last Mile',
  },
  {
    icon: Workflow,
    title: 'Supply Chain Support',
    desc: 'End-to-end coordination, warehousing liaison and inventory flow management that keeps your chain moving.',
    tag: 'SCM',
  },
];

export function Services() {
  return (
    <section id="services" className="relative py-24 lg:py-32">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-white via-sky-50/40 to-white" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={stagger(0.08)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="mx-auto max-w-2xl text-center"
        >
          <motion.span
            variants={fadeUp}
            className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-blue"
          >
            Our Services
          </motion.span>
          <motion.h2
            variants={fadeUp}
            className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-brand-deep sm:text-4xl text-balance"
          >
            End-to-End Transport, Engineered for Every Load
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="mt-4 text-lg leading-relaxed text-muted-foreground"
          >
            From a single pallet to a full fleet movement, our service suite
            covers the full spectrum of modern logistics.
          </motion.p>
        </motion.div>

        <motion.div
          variants={stagger(0.08, 0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {services.map((s) => (
            <motion.article
              key={s.title}
              variants={fadeUp}
              className="group relative overflow-hidden rounded-3xl border border-border bg-white p-7 transition-all duration-500 hover:-translate-y-2 hover:border-brand-blue/30 hover:shadow-premium"
            >
              <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-gradient-to-br from-brand-blue/10 to-brand-sky/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />

              <div className="relative flex items-center justify-between">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-blue to-brand-sky text-white shadow-glow transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
                  <s.icon className="h-7 w-7" />
                </span>
                <span className="rounded-full border border-border bg-accent/50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-brand-ink">
                  {s.tag}
                </span>
              </div>

              <h3 className="relative mt-6 font-display text-xl font-semibold text-brand-deep">
                {s.title}
              </h3>
              <p className="relative mt-2.5 text-sm leading-relaxed text-muted-foreground">
                {s.desc}
              </p>

              <div className="relative mt-6 flex items-center gap-1.5 text-sm font-semibold text-brand-blue opacity-0 transition-all duration-300 group-hover:opacity-100">
                Learn more
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
