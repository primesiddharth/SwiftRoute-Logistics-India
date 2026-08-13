'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { fadeUp, stagger } from '@/lib/motion';

const fleet = [
  {
    name: 'Heavy Trucks',
    desc: '32ft & 40ft heavy-duty trailers for full-load, long-haul freight across India.',
    img: 'https://images.pexels.com/photos/14214416/pexels-photo-14214416.jpeg?auto=compress&cs=tinysrgb&w=1000',
    specs: ['Up to 40ft', '30+ ton payload', 'Long-haul ready'],
  },
  {
    name: 'Medium Commercial Vehicles',
    desc: 'Versatile 14ft–20ft trucks ideal for mid-volume intercity and regional routes.',
    img: 'https://images.pexels.com/photos/29057949/pexels-photo-29057949.jpeg?auto=compress&cs=tinysrgb&w=1000',
    specs: ['14ft–20ft', '6–12 ton payload', 'Regional routes'],
  },
  {
    name: 'Cargo Vehicles',
    desc: 'Compact 9ft–12ft carriers for dense urban delivery and part-load consolidation.',
    img: 'https://images.pexels.com/photos/18434074/pexels-photo-18434074.jpeg?auto=compress&cs=tinysrgb&w=1000',
    specs: ['9ft–12ft', '1–3 ton payload', 'Urban delivery'],
  },
  {
    name: 'Specialized Transport',
    desc: 'Temperature-controlled, oversized and high-value cargo with custom handling.',
    img: 'https://images.pexels.com/photos/38559056/pexels-photo-38559056.jpeg?auto=compress&cs=tinysrgb&w=1000',
    specs: ['Reefer options', 'Oversize permits', 'High-value care'],
  },
];

export function Fleet() {
  return (
    <section id="fleet" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="flex flex-col items-end justify-between gap-6 sm:flex-row sm:items-end"
        >
          <div className="max-w-2xl">
            <motion.span
              variants={fadeUp}
              className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-blue"
            >
              Our Fleet
            </motion.span>
            <motion.h2
              variants={fadeUp}
              className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-brand-deep sm:text-4xl text-balance"
            >
              The Right Vehicle for Every Shipment
            </motion.h2>
          </div>
          <motion.p variants={fadeUp} className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            A diversified, well-maintained fleet means we fit the vehicle to
            your cargo — not the other way around.
          </motion.p>
        </motion.div>

        <motion.div
          variants={stagger(0.1, 0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {fleet.map((f) => (
            <motion.article
              key={f.name}
              variants={fadeUp}
              className="group relative overflow-hidden rounded-3xl border border-border bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-premium"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={f.img}
                  alt={f.name}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-deep/70 via-brand-deep/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <h3 className="font-display text-lg font-semibold leading-tight">
                    {f.name}
                  </h3>
                </div>
                <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-brand-blue opacity-0 transition-all duration-300 group-hover:opacity-100">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>

              <div className="p-5">
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {f.desc}
                </p>
                <ul className="mt-4 space-y-2">
                  {f.specs.map((spec) => (
                    <li key={spec} className="flex items-center gap-2 text-sm font-medium text-brand-ink">
                      <CheckCircle2 className="h-4 w-4 text-brand-blue" />
                      {spec}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
