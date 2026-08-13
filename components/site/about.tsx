'use client';

import { motion } from 'framer-motion';
import { ShieldCheck, Clock, Truck, HeartHandshake } from 'lucide-react';
import { fadeUp, stagger, scaleIn } from '@/lib/motion';

const ABOUT_IMG =
  'https://images.pexels.com/photos/4483556/pexels-photo-4483556.jpeg?auto=compress&cs=tinysrgb&w=1200';

const pillars = [
  {
    icon: ShieldCheck,
    title: 'Reliability',
    desc: 'Every shipment handled with documented accountability and real-time status visibility.',
  },
  {
    icon: Clock,
    title: 'On-Time Delivery',
    desc: 'Route optimisation and disciplined scheduling keep your commitments on track.',
  },
  {
    icon: Truck,
    title: 'Professional Fleet',
    desc: 'A maintained, diversified fleet ready for cargo of every size and sensitivity.',
  },
  {
    icon: HeartHandshake,
    title: 'Customer Focus',
    desc: 'Dedicated coordinators who treat your business goals as their own.',
  },
];

export function About() {
  return (
    <section id="about" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          {/* Image */}
          <motion.div
            variants={scaleIn}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-3xl border border-border shadow-premium">
              <img
                src={ABOUT_IMG}
                alt="SwiftRoute logistics team coordinating in warehouse"
                className="aspect-[5/4] w-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-deep/20 to-transparent" />
            </div>

            <div className="absolute -bottom-6 -right-4 hidden rounded-2xl border border-border bg-white p-5 shadow-premium sm:block">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand-blue to-brand-sky text-white">
                  <ShieldCheck className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-display text-2xl font-bold text-brand-deep">99.4%</p>
                  <p className="text-xs text-muted-foreground">On-time rate</p>
                </div>
              </div>
            </div>

            <div className="absolute -left-4 -top-4 hidden rounded-2xl border border-border bg-white/90 px-4 py-3 shadow-premium backdrop-blur sm:block">
              <p className="text-xs font-medium text-muted-foreground">Since</p>
              <p className="font-display text-xl font-bold text-brand-blue">2014</p>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            variants={stagger(0.1)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
          >
            <motion.span
              variants={fadeUp}
              className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-blue"
            >
              About SwiftRoute
            </motion.span>
            <motion.h2
              variants={fadeUp}
              className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-brand-deep sm:text-4xl text-balance"
            >
              Logistics Built Around Reliability
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="mt-5 text-lg leading-relaxed text-muted-foreground"
            >
              Headquartered in Bengaluru, SwiftRoute Logistics India has spent
              over a decade engineering transport solutions that businesses can
              stake their reputation on. We combine a disciplined fleet
              operations team with modern coordination tools to move goods
              across India — safely, on time, and transparently.
            </motion.p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {pillars.map((p) => (
                <motion.div
                  key={p.title}
                  variants={fadeUp}
                  className="group rounded-2xl border border-border bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-brand-blue/30 hover:shadow-premium"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue transition-colors duration-300 group-hover:bg-brand-blue group-hover:text-white">
                    <p.icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-semibold text-brand-deep">
                    {p.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {p.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
