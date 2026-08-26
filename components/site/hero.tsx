'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Play, MapPin, Package, Truck, ShieldCheck, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { fadeUp, stagger, easeOut } from '@/lib/motion';

const HERO_IMG =
  'https://images.pexels.com/photos/28264496/pexels-photo-28264496.jpeg?auto=compress&cs=tinysrgb&w=1400';

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden pt-32 pb-20 sm:pt-36 lg:pt-24 lg:pb-28"
    >
      {/* Background layers */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-sky-50/60 via-white to-white" />
      <div className="absolute inset-0 -z-10 bg-grid mask-fade-b opacity-60" />
      <div className="absolute -left-32 top-10 -z-10 h-96 w-96 rounded-full bg-brand-sky/20 blur-3xl" />
      <div className="absolute -right-24 top-40 -z-10 h-80 w-80 rounded-full bg-brand-blue/15 blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-8">
          {/* Left: copy */}
          <motion.div
            variants={stagger(0.12, 0.1)}
            initial="hidden"
            animate="show"
            className="relative"
          >
            <motion.div variants={fadeUp}>
              <span className="inline-flex items-center gap-2 rounded-full border border-brand-blue/20 bg-white/70 px-4 py-1.5 text-xs font-semibold text-brand-blue shadow-sm backdrop-blur">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-sky opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-blue" />
                </span>
                Trusted Logistics Partner Across India
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-tight text-brand-deep text-balance sm:text-5xl lg:text-6xl"
            >
              Moving Business Forward,{' '}
              <span className="gradient-text">One Route at a Time.</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground"
            >
              SwiftRoute Logistics India delivers end-to-end transport and
              supply chain solutions engineered for speed, safety and
              reliability — connecting every corner of India with precision and
              care.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-8 flex flex-wrap items-center gap-3">
              <Button asChild size="lg" className="group rounded-full shadow-glow">
                <Link href="#contact">
                  Get a Quote
                  <ArrowRight className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="group rounded-full border-border bg-white/60 backdrop-blur">
                <Link href="#services">
                  <Play className="mr-1.5 h-4 w-4 text-brand-blue transition-transform group-hover:scale-110" />
                  Explore Services
                </Link>
              </Button>
            </motion.div>

            <motion.div variants={fadeUp} className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
              {[
                { icon: ShieldCheck, label: 'ISO-grade Safety' },
                { icon: Star, label: '4.9/5 Client Rating' },
                { icon: Truck, label: 'Pan-India Network' },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-2 text-sm font-medium text-brand-ink">
                  <item.icon className="h-4 w-4 text-brand-blue" />
                  {item.label}
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: easeOut, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-3xl border border-white/60 bg-white/40 p-2 shadow-premium backdrop-blur">
              <div className="relative overflow-hidden rounded-2xl">
                <img
                  src={HERO_IMG}
                  alt="SwiftRoute logistics truck on highway"
                  className="aspect-[4/3] w-full object-cover"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-brand-deep/30 via-transparent to-transparent" />
              </div>

              {/* Animated route overlay */}
              <svg
                className="pointer-events-none absolute inset-2 h-[calc(100%-1rem)] w-[calc(100%-1rem)]"
                viewBox="0 0 400 300"
                fill="none"
                preserveAspectRatio="none"
              >
                <path
                  d="M30 240 C 120 200, 140 80, 230 90 S 360 160, 370 70"
                  stroke="white"
                  strokeWidth="2.5"
                  strokeDasharray="8 6"
                  strokeLinecap="round"
                  style={{ animation: 'route-dash 12s linear infinite' }}
                  opacity="0.9"
                />
                <circle cx="30" cy="240" r="5" fill="white" />
                <circle cx="370" cy="70" r="5" fill="white" />
              </svg>
            </div>

            {/* Floating card: live tracking */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6, ease: easeOut }}
              className="absolute -left-4 bottom-10 hidden w-56 rounded-2xl border border-border bg-white/90 p-4 shadow-premium backdrop-blur sm:block animate-float-slow"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-medium text-muted-foreground">Live Tracking</p>
                  <p className="text-sm font-semibold text-brand-deep">On route · Bengaluru</p>
                </div>
              </div>
              <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-muted">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: '72%' }}
                  transition={{ delay: 1, duration: 1.4, ease: easeOut }}
                  className="h-full rounded-full bg-gradient-to-r from-brand-blue to-brand-sky"
                />
              </div>
              <p className="mt-1.5 text-[11px] text-muted-foreground">ETA · 2h 14m</p>
            </motion.div>

            {/* Floating card: delivered */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.6, ease: easeOut }}
              className="absolute -right-3 top-8 hidden w-48 rounded-2xl border border-border bg-white/90 p-4 shadow-premium backdrop-blur sm:block"
              style={{ animation: 'float-slow 7s ease-in-out infinite', animationDelay: '1s' }}
            >
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-100 text-emerald-600">
                  <Package className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-brand-deep">Delivered</p>
                  <p className="text-[11px] text-muted-foreground">+128 this week</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
