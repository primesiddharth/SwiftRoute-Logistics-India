'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Award, Package, Truck, Headset } from 'lucide-react';
import { fadeUp, stagger } from '@/lib/motion';

const stats = [
  { icon: Award, value: 10, suffix: '+', label: 'Years Experience' },
  { icon: Package, value: 500, suffix: '+', label: 'Deliveries Completed' },
  { icon: Truck, value: 50, suffix: '+', label: 'Fleet Vehicles' },
  { icon: Headset, value: 24, suffix: '/7', label: 'Support Available' },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const duration = 1600;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(Math.round(eased * value));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export function Stats() {
  return (
    <section className="relative -mt-6 pb-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-2 gap-4 rounded-3xl border border-border bg-white p-6 shadow-premium sm:gap-6 lg:grid-cols-4 lg:p-8"
        >
          {stats.map((s) => (
            <motion.div
              key={s.label}
              variants={fadeUp}
              className="group relative flex flex-col items-center gap-2 rounded-2xl px-3 py-6 text-center transition-colors hover:bg-accent/40 lg:flex-row lg:gap-4 lg:text-left"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-blue/10 to-brand-sky/10 text-brand-blue transition-transform duration-300 group-hover:scale-110">
                <s.icon className="h-6 w-6" />
              </span>
              <div>
                <div className="font-display text-3xl font-bold tracking-tight text-brand-deep sm:text-4xl">
                  <Counter value={s.value} suffix={s.suffix} />
                </div>
                <div className="mt-0.5 text-sm font-medium text-muted-foreground">
                  {s.label}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
